---
id: node-selection
title: Committee Selection
sidebar_label: Committee Selection
description: How JMDT's AVC consensus seats a committee of up to seven JMDN nodes for each block — from a signed snapshot of eligible nodes and a seed built from an entropy epoch, the previous block hash, the block height and the round's period.
keywords: [committee selection, AVC, JMDT consensus, validator committee, seed nodes, RANDAO, VDF, reputation]
---

# Committee Selection

For each block, AVC seats a committee of up to **n = 7** JMDN nodes. Every node derives the same committee independently, so no message exchange is needed to agree on who votes.

## How selection works — **LIVE**

1. A **seed authority** publishes a signed snapshot of eligible nodes.
2. Each node builds a selection seed from:
   - an entropy epoch (RANDAO and VDF output),
   - the previous block hash,
   - the block height,
   - the round's period.
3. Each node derives the committee from the snapshot and that seed.

If fewer than n nodes are eligible, all of them are seated.

## Committee properties

| Property | Value |
|---|---|
| Committee size | Up to 7 nodes per block |
| Selection weights | Uniform: every eligible node has weight 1 |
| Quorum | ⌈2n/3⌉ of the seated committee (5 of 7) |
| Keys | BLS on BN256; each key in the snapshot must be registered with a proof of possession |
| On a failed round | The period is incremented and a fresh committee is derived from the new period |

## Reputation

A reputation score is kept per node: it starts at 0.5, decays by 0.1 per epoch and is bounded to [0.1, 1.0]. The score is **recorded and observed, but it does not influence selection or vote counting today**.

Feeding the observed reputation score into committee selection is **PLANNED** for Q1 2027; see the [roadmap](/docs/roadmap).

## Related

- [AVC consensus](/docs/bft) — the full protocol and quorum
- [AVC module reference](/docs/avc)
- [Running a node](/docs/running-a-node)
