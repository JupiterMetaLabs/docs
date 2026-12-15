---
id: roadmap
title: Roadmap
sidebar_label: Roadmap
description: JMDT roadmap from the Whitepaper v3.0 — decentralised block production, post-quantum signatures, the path from integrity proofs to validity proofs verified on Ethereum, staking, governance and the Layer 3 DAG, each with a target quarter.
keywords: [JMDT roadmap, validity proofs, post-quantum, decentralised block production, staking, governance, Layer 3 DAG, Cancun]
---

# Roadmap

This page follows Section 14 of the JMDT Whitepaper v3.0 (December 2026).

:::caution Read this first
Everything under **Planned** is **PLANNED** or in progress. None of it should be read as a description of the running network. Each item carries a target quarter, and targets can move. Items move from this page into the rest of the docs only when they run on the network and can be checked in code or by measurement.
:::

## What is live today

For what the network does today, see the [Introduction](/docs/intro) and [Architecture](/docs/architecture). In short: an EVM-compatible Layer 2 with AVC consensus, Ordo building blocks, ThebeDB storage, Auspex data-integrity proofs, and settlement on Ethereum mainnet by committee attestation.

## Planned

### Timeline

| Target | Item | Area |
|---|---|---|
| Q1 2027 | Bind the settlement header | Proofs |
| Q1 2027 | Reputation-weighted selection | Consensus |
| Q1 2027 | Event-driven rounds | Consensus |
| By Q2 2027 | Post-quantum upgrade | Security |
| Q2 2027 | EVM: Cancun and later forks | Execution |
| Q3 2027 | Proofs in consensus | Proofs |
| Q3 2027 | Authenticated state | Proofs |
| Q3 2027 | Layer 3 DAG | Layer 3 |
| Q4 2027 | On-chain verification | Proofs |
| Q4 2027 | Decentralised block production | Block production |
| Q4 2027 | Staking and slashing on mainnet | Economics |
| Q1 2028 | Governance | Governance |
| Q2 2028 | Validity proofs | Proofs |

### Block production

- **Decentralised block production (Q4 2027).** Move block building from [Ordo](/docs/ordo) to rotating proposers among JMDN nodes.

### Post-quantum security

- **Post-quantum upgrade (completed by Q2 2027).** Replace the signature schemes that a quantum computer could break — the BLS signatures on BN256 used in consensus and the secp256k1 ECDSA signatures used by settlement attesters — with post-quantum signature schemes, such as those NIST has standardised. Auspex proofs rest only on hash functions and the FRI protocol, so the prover needs no change of assumption.

### From integrity proofs to validity proofs

- **Bind the settlement header (Q1 2027).** Prove the settlement header (including the block commitment) in a dedicated Auspex program, first checked by attesters off chain.
- **Proofs in consensus (Q3 2027).** Have committee members verify each block's proof before voting.
- **Authenticated state (Q3 2027).** Introduce an authenticated state root so balances can be proven to light clients.
- **On-chain verification (Q4 2027).** Verify proofs on Ethereum, either with a Solidity verifier for Auspex or by wrapping Auspex proofs in a SNARK; any trusted setup will be disclosed. This removes the committee from settlement safety.
- **Validity proofs (Q2 2028).** Extend Auspex to ECDSA sender recovery, state-transition rules and, eventually, EVM execution, with recursion to keep proofs small.

### Consensus and operations

- **Reputation-weighted selection (Q1 2027).** Feed the observed reputation score into committee selection.
- **Event-driven rounds (Q1 2027).** Replace fixed waits in a consensus round with event-driven triggers, then publish measured finality and throughput.
- **EVM (Q2 2027).** Enable the Cancun fork and later forks.

### Economics and governance

- **Staking and slashing on mainnet (Q4 2027).** Enable bonded stake for committee members, with penalties for provable misbehaviour such as double-signing. Both are built and opt-in today.
- **Governance (Q1 2028).** On-chain governance by JMDT holders; today the Jupiter Meta Labs Foundation governs the protocol.

### Layer 3

- **Layer 3 DAG (Q3 2027).** Grow the data lake that SuperJ and Hercules share today, which is work in progress, into the Layer 3 DAG: per-organisation networks for private, high-volume data operations that commit to JMDT, with consent contracts and cross-organisation access controls. This is a design direction; no design document is final.

## Delivered

Dated milestones that can be checked on chain or in these docs.

| Date | Milestone |
|---|---|
| 21 October 2025 | Token generation event; 250M JMDT unlocked |
| October 2026 | JMDT/USDT trading on Coinstore |
| October 2026 | Protocol and security improvement, with a state-migration batch in mainnet blocks 2,360–2,365 — see [Chain upgrade](/docs/chain-upgrade-2026) |
| Late November 2026 | `JMDTSettlement` receiving `settleBatch` calls on Ethereum mainnet — see [Settlement](/docs/settlement) |
| 4 December 2026 | Header binding from mainnet block 24,800 — see [Network upgrade at block 24,800](/docs/chain-upgrade-2026#network-upgrade-at-block-24800) |
| December 2026 | Bridge to BNB Smart Chain (release v1.0.5) and the PancakeSwap v3 JMDT/USDT pool — see [Get JMDT](/docs/get-jmdt) |
| December 2026 | [`did:jmdt` method specification](/docs/did-jmdt-method) published |
| 10 December 2026 | JMDN v3.0.0-beta.7 |
| 14 December 2026 | JMDN v3.0.0-beta.8 |

## Changes from earlier roadmaps

Earlier versions of this page listed phases and product items (for example a verifiable-credential marketplace, a mobile wallet, cross-chain bridges through LayerZero or IBC, a native DEX and AI attestation), together with throughput targets and a verified-user capacity figure. Those are not part of the Whitepaper v3.0 roadmap and have been removed from this page. The whitepaper states no user figure and no throughput target; measured finality and throughput will be published after event-driven rounds ship.
