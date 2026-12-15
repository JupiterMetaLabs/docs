---
id: transaction-lifecycle
title: Transaction & Block Lifecycle
sidebar_label: Transaction Lifecycle
description: The path a JMDT transaction takes — from wallet submission through JSON-RPC, the Mempool Routing Engine, block building by Ordo, Auspex proof, AVC consensus, ThebeDB and settlement on Ethereum.
keywords: [JMDT transaction lifecycle, block production, Ordo, Mempool Routing Engine, Auspex, AVC consensus, JMDTSettlement, fees, EIP-1559]
---

# Transaction & Block Lifecycle

This page follows one transaction from the moment it is signed in a wallet to the moment the range of blocks containing it is recorded on Ethereum.

## Overview

```mermaid
sequenceDiagram
    participant W as Wallet
    participant RPC as JMDN RPC
    participant MRE as Mempool Routing Engine
    participant SH as Mempool shards
    participant O as Ordo
    participant A as Auspex
    participant C as JMDN committee
    participant DB as ThebeDB
    participant L1 as JMDTSettlement

    W->>RPC: eth_sendRawTransaction
    RPC->>MRE: Forward transaction
    MRE->>SH: Store by sender
    O->>MRE: Ask for pending txs
    MRE->>SH: Fetch
    MRE-->>O: Pending txs
    O->>A: Prove block
    A-->>O: Proof
    O->>C: ProcessBlock (gRPC)
    C->>C: PREPARE, COMMIT
    C->>DB: Finalised block + certificate
    O-->>L1: settleBatch (range of blocks)
```

The last step is asynchronous: Ordo commits ranges of finalised blocks on its own cadence, not per block.

## Step 1 — Submission

A wallet or dApp sends a signed transaction to a JMDN node's JSON-RPC endpoint with `eth_sendRawTransaction`. Transactions are accepted in the legacy, EIP-2930 and EIP-1559 formats with EIP-155 replay protection.

## Step 2 — Mempool routing

The node forwards the transaction to the **Mempool Routing Engine (MRE)**.

- The MRE places each transaction on a mempool shard chosen by **rendezvous hashing of the sender's address**, with three replicas by default.
- Keeping a sender on one shard preserves that sender's nonce order without coordination between shards.
- Each shard stores pending transactions in BadgerDB, encrypts their payloads at rest with AES-256-GCM, and records the fee tier the sender chose.
- Shards do **not** validate signatures, nonces or balances on admission; that happens when the block is built and again when it is executed.

## Step 3 — Block building by Ordo

Blocks are built by **[Ordo](/docs/ordo)**, a single Go service operated by JML. Ordo does not read the shards directly: it asks the MRE for pending transactions, and the MRE fetches them from the shards. On each cycle Ordo:

1. pulls pending transactions from the MRE (by default up to 100 per block);
2. validates them and, for each sender, keeps only the run of transactions whose nonces follow on contiguously from that sender's current on-chain nonce, so that no block contains a nonce gap;
3. forms a block, preserving the arrival order of the remaining transactions.

Ordo does **not** reorder transactions by fee. Earlier designs routed ordering through the Espresso shared sequencer; that path is retired and disabled by default.

## Step 4 — Proof

Ordo obtains a proof of the block from **[Auspex](/docs/zk)** and attaches it. Ordo verifies every returned proof itself before using it. The proof is a data-integrity proof: it shows the block is correctly formed and hash-linked, not that its transactions executed correctly.

## Step 5 — Consensus and storage

Ordo submits the block to JMDN over gRPC (`BlockService.ProcessBlock`), which runs **[AVC consensus](/docs/bft)** on it. A committee of up to seven nodes runs PREPARE and COMMIT; each phase needs ⌈2n/3⌉ BLS signatures. The finalised block is written to **ThebeDB** with its aggregated certificate.

You can read a block's finality through `jmdt_getCertifiedBlock`, and a transaction's stage through `jmdt_getTransactionStatus`.

## Step 6 — Commitment to Ethereum

Ordo commits ranges of finalised blocks to **[`JMDTSettlement`](/docs/settlement)** on Ethereum. On each monitoring tick (every 120 s by default) it commits when at least 50 new blocks and 50 transactions have accumulated, with at most 360 transactions per commitment, and it forces a commitment every six hours if there is at least one new transaction.

The contract accepts the batch when three of four committee attesters have signed it. It does not verify the STARK on chain.

## Fees

JMDT does not use an EIP-1559 market base fee. Type-2 transactions are accepted, but the price is set by a fixed rule:

| Rule | Value |
|---|---|
| Base price | Fixed at 35 gwei per unit of gas |
| Type-2 effective price | `min(maxFeePerGas, 35 gwei + tip)` |
| Per-transaction gas limit | 30,000,000 |
| Fee charged | Gas **limit** × effective gas price; unused gas is not refunded |
| Split | Half (rounded down) to the zkVM account; on mainnet the rest to the signers of the parent block's certificate |

Receipts report the gas actually used separately. See [Architecture → Fees](/docs/architecture#fees) and [Tokenomics](/docs/tokenomics).

## Related

- [Ordo](/docs/ordo)
- [AVC consensus](/docs/bft)
- [Proofs: Auspex](/docs/zk)
- [Settlement on Ethereum](/docs/settlement)
- [JSON-RPC reference](/docs/gETH)
