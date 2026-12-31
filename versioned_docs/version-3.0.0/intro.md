---
id: intro
title: JMDT Docs
sidebar_label: Introduction
description: Introduction to JMDT — an EVM-compatible Layer 2 network that settles to Ethereum, with Asynchronous Validation Consensus (AVC), the Ordo block builder, ThebeDB storage and Auspex STARK data-integrity proofs.
keywords: [JMDT, Jupiter Meta Data Token, Ethereum Layer 2, EVM, AVC, Ordo, Auspex, STARK, ThebeDB, Decentralized Identity, DID, JMDN]
---

# Introduction

JMDT is an EVM-compatible Layer 2 network operated by Jupiter Meta Labs (JML). Applications use it to record identity and consent transactions. JMDT is also the name of the native coin used to pay network fees.

[Try a test transaction](#send-a-test-transaction) or [check which features are live](#status-labels). This guide follows the December 2026 JMDT Whitepaper v3.0.

## What is JMDT?

The network supports Ethereum JSON-RPC and the EVM through Shanghai. You can use MetaMask, ethers, viem, Foundry or Hardhat. Set your compiler’s EVM target to `shanghai`.

```mermaid
flowchart TD
  W[Wallet] -->|Signed transaction| M[Sharded mempool]
  M --> O[Ordo block builder]
  O --> V[AVC committee]
  V -->|Final block and certificate| D[ThebeDB]
  D --> B[Batch of final blocks]
  B --> P[Auspex integrity proof]
  B --> A[Attesters sign the batch]
  A -->|Commitment and signatures| E[JMDTSettlement on Ethereum]
```

[Ordo](/docs/ordo) builds blocks from pending transactions. A committee of up to seven JMDN nodes votes in two rounds under [AVC](/docs/bft). Finality requires two thirds of the committee, rounded up. Nodes store final blocks and certificates in ThebeDB.

The [Ethereum contract](/docs/settlement) checks batch signatures separately from block finality. For a four-member attester committee, it requires three signatures.

## Send a test transaction

Use Python 3.11 or later and install Web3.py with `python -m pip install "web3>=7,<8"`. Save the example as `first_tx.py` and run `python first_tx.py`.

The script creates a temporary account in memory. Keep it running while you use the [faucet](https://faucet.jmdt.io) to send **testnet tJMDT only** to the printed address. The script sends one base unit back to the same account and spends testnet gas. Closing the process discards the key.

```python
from web3 import Web3

rpc = Web3(Web3.HTTPProvider("https://testnetrpc.jmdt.io", request_kwargs={"timeout": 15}))
if rpc.eth.chain_id != 8000800:
    raise SystemExit("Check the testnet RPC URL before signing.")

account = rpc.eth.account.create()
print("Testnet faucet address:", account.address)
input("Press Enter once the faucet transfer has arrived. ")
balance = rpc.eth.get_balance(account.address)
if not balance:
    raise SystemExit("No tJMDT received. Check the faucet transfer.")
tx = {
    "chainId": 8000800,
    "nonce": rpc.eth.get_transaction_count(account.address, "pending"),
    "to": account.address,
    "value": 1,
    "gasPrice": rpc.eth.gas_price,
}
tx["gas"] = rpc.eth.estimate_gas({**tx, "from": account.address})
if balance < tx["gas"] * tx["gasPrice"] + 1:
    raise SystemExit("Insufficient tJMDT for the transfer and gas.")

signed = account.sign_transaction(tx)
tx_hash = rpc.eth.send_raw_transaction(signed.raw_transaction)
print("Transaction:", Web3.to_hex(tx_hash))
receipt = rpc.eth.wait_for_transaction_receipt(tx_hash, timeout=120)
print("Block:", receipt.blockNumber, "Status:", receipt.status)
```

A receipt status of `1` means execution succeeded. A status of `0` means it failed. If the receipt times out, search for the printed hash in the [testnet explorer](https://explorer.jmdt.io/testnet) before trying again. A timeout alone doesn’t mean the transaction failed.

## What the proofs do and do not show

[Auspex](/docs/zk) proofs today establish **data integrity**: that a range of blocks is correctly hash-linked and that each block's hash is computed from its transactions.

They do **not** yet prove signature validity, state transitions or EVM execution, and the settlement contract does **not** verify the STARK on chain. Validity proofs verified on Ethereum are on the [roadmap](/docs/roadmap).

## Status labels

Every component in these docs carries one of four labels, the same ones the whitepaper uses:

| Label | Meaning |
|---|---|
| **LIVE** | Running on JMDT mainnet in the default configuration |
| **OPT-IN** | Built and shipped, but off by default or enabled per deployment |
| **PARTIAL** | Built in part; the gap is stated next to the label |
| **PLANNED** | Designed or intended, not built. Planned items appear only in the [roadmap](/docs/roadmap) |

## JMDT at a glance

| Component | Status | What it is |
|---|---|---|
| JMDN node | **LIVE** | The JMDT node, written in Go. The Whitepaper v3.0 was written against v3.0.0-beta.7 (10 December 2026); mainnet runs v3.0.0-beta.8 as of 15 December 2026 |
| Mempool Routing Engine and mempool shards | **LIVE** | Routes each transaction to a shard by its sender |
| Ordo | **LIVE** | JML's block builder |
| AVC consensus | **LIVE** | Two-phase BFT with a committee of up to 7 |
| ThebeDB | **LIVE** | The node's only storage backend |
| Auspex | **LIVE** | STARK data-integrity proofs |
| JMDTSettlement | **LIVE** | Records committed block ranges on Ethereum mainnet |
| Decentralised identifiers (`did:jmdt`) | **LIVE** | A DID for every account |
| Bridge to BNB Smart Chain | **LIVE** | Native JMDT locked on JMDT, BEP-20 issued on BNB Smart Chain |
| State commitment | **PARTIAL** | The state root is a chained commitment to block history, not an authenticated commitment to account state |
| Shared data lake (SuperJ, Hercules) | **PARTIAL** | Work in progress; the starting point of the Layer 3 DAG |
| Staking and slashing | **OPT-IN** | Built, not enabled yet |
| Layer 3 DAG, on-chain governance, validity proofs | **PLANNED** | See the [roadmap](/docs/roadmap) |

## Where to go next

- [Architecture](/docs/architecture)
- [Transaction & block lifecycle](/docs/transaction-lifecycle)
- [AVC consensus](/docs/bft)
- [Proofs: Auspex](/docs/zk)
- [Settlement on Ethereum](/docs/settlement)
- [Network parameters — Mainnet](/docs/mainnet/mainnet-overview)
- [Get JMDT](/docs/get-jmdt)
