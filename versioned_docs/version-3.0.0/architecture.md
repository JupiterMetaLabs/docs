---
id: architecture
title: System Architecture
sidebar_label: Architecture
description: JMDT system architecture — the JMDT Layer 2 network (JMDN, Mempool Routing Engine, Ordo, AVC, ThebeDB, Auspex) settling to Ethereum through JMDTSettlement, with SuperJ and Hercules as Layer 3 applications.
keywords: [JMDT architecture, Ethereum Layer 2, Ordo, AVC consensus, Auspex, ThebeDB, JMDTSettlement, Mempool Routing Engine, Layer 3]
---

# System Architecture

JMDT has **two network layers in production**: the JMDT Layer 2 network and Ethereum as Layer 1. Above them, SuperJ and Hercules are the Layer 3 applications. They share a data lake, which is work in progress and is the starting point of the Layer 3 DAG. The DAG itself is not built and is described in the [roadmap](/docs/roadmap) only.

## The three layers

| Layer | What runs there | Status |
|---|---|---|
| **L3** | SuperJ and Hercules, sharing a data lake | Applications **LIVE**; shared data lake **PARTIAL**; Layer 3 DAG **PLANNED** |
| **L2** | The JMDT network running AVC consensus | **LIVE** |
| **L1** | Settlement on Ethereum mainnet (`JMDTSettlement`) | **LIVE** |

## Components and data flow

Scope: the path of a transaction from a wallet to Ethereum. Dashed arrows are the settlement path; the dashed box is work in progress.

```mermaid
flowchart TD
    W["Wallet / dApp"] -->|signed tx| RPC["JMDN RPC"]
    RPC -->|submit| MRE["Mempool Routing Engine"]
    MRE -->|store by sender| SH["Mempool shards"]
    MRE -->|pending txs| ORDO["Ordo (block builder)"]
    ORDO -->|prove| AUS["Auspex prover"]
    ORDO -->|ProcessBlock| COM["JMDN committee (n ≤ 7)"]
    SEED["Seed nodes"] -->|committee snapshot| COM
    COM -->|commit| DB["ThebeDB"]
    ORDO -.->|settleBatch| L1["JMDTSettlement (Ethereum L1)"]
    L3["SuperJ · Hercules + shared data lake"] -->|SuperJ txs| MRE
    style L3 stroke-dasharray: 5 5
```

JML operates the Mempool Routing Engine, the mempool shards, Ordo, Auspex and the seed nodes today.

### JMDN node — **LIVE**

The JMDT node, written in Go. It serves the Ethereum JSON-RPC interface, executes transactions in an embedded EVM, takes part in consensus when seated on a committee, and stores state in ThebeDB. The Whitepaper v3.0 was written against **v3.0.0-beta.7** (10 December 2026); mainnet runs v3.0.0-beta.8 as of 15 December 2026. See [JMDN](/docs/jmdt-node).

### Mempool Routing Engine and mempool shards — **LIVE**

An external service that assigns each incoming transaction to a mempool shard by its sender, so that one sender's transactions stay together and in nonce order. See [Transaction lifecycle](/docs/transaction-lifecycle).

### Ordo — **LIVE**

JML's block builder, formerly called the Orchestrator. A Go service that takes pending transactions from the MRE, forms blocks, requests proofs from Auspex, submits blocks to JMDN, and commits ranges of blocks to Ethereum. See [Ordo](/docs/ordo).

### Auspex — **LIVE**

JML's STARK prover. It proves that blocks are correctly formed and hash-linked. See [Proofs: Auspex](/docs/zk).

### Seed nodes — **LIVE**

A registry of JMDN peers that also publishes the signed committee snapshot from which committees are drawn. See [Committee selection](/docs/node-selection).

### JMDTSettlement — **LIVE**

The Ethereum mainnet contract that records committed ranges of JMDT blocks. See [Settlement on Ethereum](/docs/settlement).

### Shared data lake — **PARTIAL**

A data lake shared by SuperJ and Hercules, the Layer 3 applications. It is work in progress, and it is the starting point of the Layer 3 DAG. See [Use cases](/docs/use-cases).

## Execution and EVM compatibility

### Accounts and transactions — **LIVE**

JMDT uses Ethereum's account model. Transactions are signed with secp256k1 ECDSA and accepted in the legacy, EIP-2930 and EIP-1559 formats with EIP-155 replay protection. The native coin is JMDT. There is no in-protocol issuance: the node never mints or burns the native coin, and balances only move between accounts.

### EVM — **LIVE**

JMDN embeds go-ethereum's EVM (v1.17.5). All forks from Homestead through **Shanghai** are active from genesis; **Cancun is not enabled**. Contracts compiled for the `shanghai` target (including `PUSH0`) run unchanged. Features introduced in Cancun or later, such as transient storage and blob transactions, are not available.

### Fees — **LIVE** {#fees}

JMDT does not use an EIP-1559 market base fee.

| Rule | Value |
|---|---|
| Base price | Fixed at **35 gwei** per unit of gas |
| Type-2 (EIP-1559) effective price | `min(maxFeePerGas, 35 gwei + tip)` |
| Per-transaction gas limit | 30,000,000 |
| Fee charged | Gas **limit** × effective gas price. Unused gas is not refunded; receipts report the gas actually used separately |
| Where the fee goes | Half (rounded down) to the zkVM account. On mainnet the rest goes to the signers of the parent block's certificate; where signer rewards are not enabled, to the block's coinbase |

Example: a transfer sent with a gas limit of 21,000 at the base price costs 21,000 × 35 gwei = 0.000735 JMDT.

:::tip Set the gas limit carefully
Because the fee is charged on the gas limit, not on gas used, set the gas limit close to the `eth_estimateGas` result.
:::

### JSON-RPC interface — **LIVE**

Each node exposes an Ethereum-compatible JSON-RPC endpoint over HTTP and WebSocket. Supported methods include `eth_chainId`, `eth_blockNumber`, `eth_getBalance`, `eth_getTransactionCount`, `eth_getCode`, `eth_getStorageAt`, `eth_call`, `eth_estimateGas`, `eth_gasPrice`, `eth_feeHistory`, `eth_getBlockByNumber` / `ByHash`, `eth_getTransactionByHash`, `eth_getTransactionReceipt`, `eth_getLogs` and `eth_sendRawTransaction`, together with WebSocket subscriptions to new heads, logs and pending transactions.

JMDT-specific methods are `jmdt_getBlockHashes`, `jmdt_getCertifiedBlock` and `jmdt_getTransactionStatus`. Unsupported methods return the standard `-32601` error. See the [JSON-RPC reference](/docs/gETH).

### State commitment — **PARTIAL** {#state-commitment}

Each block carries a transactions root (a SHA-256 binary Merkle tree over the block's transactions) and a state root defined as `keccak256(parentStateRoot ‖ blockHash)`. The node also computes a keccak fingerprint over all account and contract state as a consistency check between nodes.

The state root is therefore a chained commitment to block history, **not an authenticated commitment to account state**. An authenticated state root is on the [roadmap](/docs/roadmap).

## Storage: ThebeDB — **LIVE**

ThebeDB is JML's storage engine and the node's only storage backend. It combines:

- an append-only key–value log in BadgerDB, which is the system of record for blocks, transactions and state changes;
- a projection of that log into PostgreSQL, maintained by two-phase commit, which serves queries such as balances, transaction history and explorer views;
- a change-data-capture event log for downstream consumers.

Separating the write-optimised log from the query store keeps block commitment fast while letting the node answer rich queries without a separate indexer. ThebeDB has run in production on mainnet since JMDN v3.0.0-beta.6; v3.0.0-beta.6 and v3.0.0-beta.7 both use ThebeDB v0.2.0.

**Sync — LIVE.** FastSync, the protocol by which a node catches up from its peers, runs on ThebeDB and is enabled on all nodes.

## Network layer — **LIVE**

Nodes communicate over libp2p with TCP and QUIC transports secured by TLS 1.3. Blocks and consensus messages travel over GossipSub topics and direct streams. Peers are discovered via mDNS and the seed-node registry, which also tracks liveness and serves the committee snapshot.

## Trust model today

| Part | What you rely on |
|---|---|
| **Block production** | Ordo, a single service operated by JML. Decentralised block production is on the roadmap |
| **Finality on JMDT** | At least ⌈2n/3⌉ honest members of each AVC committee (with n = 7: quorum 5, tolerating 2 Byzantine members) |
| **Proofs** | Auspex proofs make committed block data tamper-evident. They do not prove signatures, state transitions or EVM execution |
| **Settlement on Ethereum** | Three of four committee attesters, operated by JML. The contract does not verify the STARK on chain |
| **State** | Not yet provable to light clients; the state root is not an authenticated commitment |
