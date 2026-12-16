---
id: intro
title: JMDT Docs
sidebar_label: Introduction
description: Introduction to JMDT — an EVM-compatible Layer 2 network that settles to Ethereum, with Asynchronous Validation Consensus (AVC), the Ordo block builder, ThebeDB storage and Auspex STARK data-integrity proofs.
keywords: [JMDT, Jupiter Meta Data Token, Ethereum Layer 2, EVM, AVC, Ordo, Auspex, STARK, ThebeDB, Decentralized Identity, DID, JMDN]
---

# Introduction

> **Building the truth layer for human intelligence:** verified humans own their data, enterprises access verified insights, and privacy is preserved by design.

This documentation follows the **JMDT Whitepaper v3.0 (December 2026)**. It describes the network as it is built and running. Features that are designed but not built are kept to the [roadmap](/docs/roadmap).

## What is JMDT?

**JMDT (Jupiter Meta Data Token)** is the native coin and the name of a **Layer 2 network that settles to Ethereum**, operated by Jupiter Meta Labs (JML). Its purpose is to give applications that handle identity and personal data a ledger with low transaction costs, compatible with Ethereum tooling, and anchored to Ethereum for public auditability.

In short:

- **EVM-compatible.** JMDT runs an EVM (all forks up to Shanghai) behind a standard Ethereum JSON-RPC interface, so MetaMask, ethers, viem, Foundry and Hardhat work without changes.
- **Blocks built by Ordo.** [Ordo](/docs/ordo) is JML's block builder (formerly called the Orchestrator). It takes pending transactions from the Mempool Routing Engine, which fronts a sharded mempool.
- **Finalised by AVC.** A committee of up to seven JMDN nodes finalises each block with [Asynchronous Validation Consensus (AVC)](/docs/bft): a two-phase BFT protocol with aggregated BLS signatures and a ⌈2n/3⌉ quorum.
- **Stored in ThebeDB.** An append-only BadgerDB log projected into PostgreSQL.
- **Proved by Auspex.** [Auspex](/docs/zk), an in-house FRI-based STARK prover, produces a proof for each block and for each range of blocks committed to Ethereum.
- **Settled on Ethereum.** The [`JMDTSettlement`](/docs/settlement) contract on Ethereum mainnet accepts a batch when three of four committee attesters sign it.

## What the proofs do and do not show

Auspex proofs today establish **data integrity**: that a range of blocks is correctly hash-linked and that each block's hash is computed from its transactions.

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

→ [Architecture](/docs/architecture)
→ [Transaction & block lifecycle](/docs/transaction-lifecycle)
→ [AVC consensus](/docs/bft)
→ [Proofs: Auspex](/docs/zk)
→ [Settlement on Ethereum](/docs/settlement)
→ [Network parameters — Mainnet](/docs/mainnet/mainnet-overview)
→ [Get JMDT](/docs/get-jmdt)
