---
id: bft
title: AVC Consensus
sidebar_label: AVC Consensus
description: Asynchronous Validation Consensus (AVC) — JMDT's committee-based two-phase BFT protocol with a committee of up to seven JMDN nodes, aggregated BLS signatures on BN256 and a ⌈2n/3⌉ quorum.
keywords: [AVC consensus, Asynchronous Validation Consensus, JMDT consensus, BFT, BLS, BN256, committee, quorum, JMDN, finality]
---

# AVC Consensus

JMDT finalises blocks with **Asynchronous Validation Consensus (AVC)**, JML's committee-based Byzantine fault tolerant (BFT) protocol, run by JMDN nodes. AVC has two parts, both running on mainnet: the BFT engine described here, and a validation library that re-validates blocks.

## One consensus round

Scope: one round of AVC's default BFT engine, from the block Ordo submits to a finalised block. Dashed arrows are the failure path.

```mermaid
flowchart LR
    A["Block from Ordo"] --> B["Committee seated (n ≤ 7)"]
    B --> C["PREPARE (≥ q votes)"]
    C --> D["COMMIT (≥ q votes)"]
    D --> E["Aggregate BLS certificate"]
    E -->|finalise| F["ThebeDB"]
    C -.->|no quorum by timeout| R["Round fails: period + 1"]
    D -.->|no quorum by timeout| R
    R -.->|retry| B
```

Quorum is q = ⌈2n/3⌉. With n = 7, q = 5.

## Committee — **LIVE**

For each block a committee of up to **n = 7** nodes is seated. A seed authority publishes a signed snapshot of eligible nodes, and each node derives the same committee from that snapshot and a seed built from an entropy epoch (RANDAO and VDF output), the previous block hash, the block height and the round's period. If fewer than n nodes are eligible, all of them are seated.

Selection weights are **uniform** today: every eligible node has weight 1. A reputation score per node is recorded and observed, but it does not influence selection or vote counting. See [Committee selection](/docs/node-selection).

## Voting — **LIVE**

The committee runs two phases, **PREPARE** and **COMMIT**, on the proposed block. A phase succeeds when at least

**q = ⌈2n/3⌉**

committee members have signed it. With n = 7 this is q = 5, which tolerates f = 2 Byzantine members.

| Committee size n | Quorum q = ⌈2n/3⌉ |
|---|---|
| 4 | 3 |
| 5 | 4 |
| 6 | 4 |
| 7 | 5 |

- Votes are **BLS signatures on the BN256 pairing curve** (signatures in G1, public keys in G2), using the DEDIS Kyber library.
- The votes for a block are **aggregated into one certificate**.
- Each key in the committee snapshot must be registered with a **proof of possession**, which prevents rogue-key attacks on the aggregate.
- A finalised block is written to ThebeDB with its certificate, and its finality can be read through the `jmdt_getCertifiedBlock` RPC method.

If a round does not reach quorum within its timeout, the block's **period** is incremented and the round is retried with a fresh committee derived from the new period.

## Locking, validation and rewards

| Feature | Status | Notes |
|---|---|---|
| Locking rule with timeout certificates | **LIVE** | Prevents two conflicting blocks from both gathering quorum across periods. On for mainnet and testnet |
| AVC validation library | **LIVE** | Re-validates blocks; runs on mainnet |
| Signer rewards | **LIVE** | Signers of the parent block's certificate receive a share of fees, weighted by their balance. See [Tokenomics](/docs/tokenomics) |
| Staking and slashing | **OPT-IN** | Built; not enabled yet |

## Network layer — **LIVE**

Nodes communicate over libp2p with TCP and QUIC transports secured by TLS 1.3. Blocks and consensus messages travel over GossipSub topics and direct streams; peers are discovered via mDNS and the seed-node registry, which also tracks liveness and serves the committee snapshot.

## What AVC does not do yet

These are on the [roadmap](/docs/roadmap), not in the running network:

- Committee members do not verify each block's Auspex proof before voting (proofs in consensus, target Q3 2027).
- Reputation does not influence selection (reputation-weighted selection, target Q1 2027).
- Rounds use fixed waits rather than event-driven triggers; measured finality and throughput figures will be published after that change (target Q1 2027).
- BLS on BN256 is not post-quantum; a post-quantum signature upgrade is targeted for completion by Q2 2027.

## Related

- [Committee selection](/docs/node-selection)
- [AVC module reference](/docs/avc)
- [Ordo](/docs/ordo)
- [Transaction & block lifecycle](/docs/transaction-lifecycle)
