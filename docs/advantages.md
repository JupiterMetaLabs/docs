---
id: advantages
title: Design Choices
sidebar_label: Design Choices
description: The design choices behind JMDT as it runs today — EVM compatibility, committee BFT finality, an in-house STARK prover with no trusted setup, a purpose-built storage engine and settlement to Ethereum — with the current limits stated plainly.
keywords: [JMDT design, EVM compatible Layer 2, AVC consensus, Auspex, ThebeDB, JMDTSettlement, trust assumptions]
---

# Design Choices

This page summarises what JMDT offers today and where its current limits are. It follows the JMDT Whitepaper v3.0 (December 2026).

:::note Comparison table removed
Earlier versions of this page compared JMDT with other networks on throughput and finality. The JMDT column rested on unmeasured figures, so the table has been removed. Measured finality and throughput will be published once consensus rounds are event-driven (see the [roadmap](/docs/roadmap)).
:::

## What JMDT offers today

| Choice | What it gives you | Status |
|---|---|---|
| **EVM behind standard JSON-RPC** | Existing wallets and Solidity tooling (MetaMask, ethers, viem, Foundry, Hardhat) work unchanged, for contracts compiled up to the Shanghai fork | **LIVE** |
| **Fixed gas price rule** | A fixed base price of 35 gwei per unit of gas rather than a market base fee, so fees are predictable | **LIVE** |
| **AVC committee BFT** | Blocks are finalised by a committee of up to seven nodes with a ⌈2n/3⌉ quorum and one aggregated BLS certificate per block | **LIVE** |
| **Sender-affine mempool** | Each sender's transactions stay on one shard, in nonce order; payloads are encrypted at rest | **LIVE** |
| **ThebeDB** | One storage engine serving both the append-only log and rich queries, without a separate indexer | **LIVE** |
| **Auspex STARK proofs** | Committed block data is tamper-evident; hash-based, no trusted setup | **LIVE** |
| **Settlement on Ethereum** | Ranges of blocks are recorded on Ethereum mainnet in a verified, non-upgradeable contract | **LIVE** |
| **A DID for every account** | A pseudonymous `did:jmdt` identifier, created when an account first receives a transfer | **LIVE** |
| **Fixed supply** | 1,000,000,000 JMDT with no issuance; rewards come only from fees | **LIVE** |

## Current limits

Stated plainly, so you can judge the trust assumptions:

- **Block building is centralised.** [Ordo](/docs/ordo) is a single service operated by JML.
- **Proofs show data integrity only.** Auspex does not prove signature validity, state transitions or EVM execution.
- **Settlement is by attestation.** `JMDTSettlement` accepts a batch when three of four attesters, operated by JML, sign it. It does not verify the STARK on chain.
- **State is not authenticated.** The state root is a chained commitment to block history, so balances cannot yet be proven to light clients.
- **Signatures are not post-quantum.** Consensus uses BLS on BN256 and settlement attesters use secp256k1 ECDSA. Auspex itself rests only on hash functions.
- **Cancun is not enabled.** Transient storage and blob transactions are not available.
- **Staking, slashing and governance are not active.** Staking and slashing are built and opt-in; on-chain governance is not implemented, and the Jupiter Meta Labs Foundation governs the protocol today.
- **The Layer 3 DAG is not built.** SuperJ and Hercules share a data lake that is work in progress.

Each of these has a target quarter on the [roadmap](/docs/roadmap).

## Why an in-house prover

Auspex replaced the earlier RISC Zero proving path. It is a FRI-based STARK over the Goldilocks field with keccak256 hashing and no trusted setup. Its security level is stated as 128 bits conjectured and 53 bits provable under current FRI bounds; the gap is disclosed deliberately. See [Proofs: Auspex](/docs/zk).

## For developers

- **EVM compatibility** — deploy existing Solidity contracts compiled for the `shanghai` target.
- **Standard RPC** — `https://rpc.jmdt.io` and the other endpoints on the [Mainnet](/docs/mainnet/mainnet-overview) page.
- **JMDT-specific RPC methods** — `jmdt_getBlockHashes`, `jmdt_getCertifiedBlock` and `jmdt_getTransactionStatus`.
- **Run a node** — see [JMDN](/docs/jmdt-node).

→ [Smart contracts](/docs/smart-contract)
→ [Architecture](/docs/architecture)
→ [Roadmap](/docs/roadmap)
