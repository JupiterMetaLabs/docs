---
id: changelog
title: Documentation Changelog
sidebar_label: Changelog
description: Dated record of significant changes to the JMDT documentation — content corrections, new pages, and versioning events.
keywords: [JMDT docs changelog, documentation updates, docs versions]
---

# Documentation Changelog

Significant changes to this documentation site, most recent first. Pages that make
status claims (roadmap, network overviews) carry their own dates.

---

## 2026-12-29 — DID SDK for dApps

New page: [DID SDK for dApps](/docs/did-sdk). Python, Go and JavaScript code to create a
wallet with its `did:jmdt` identifier, build a DID from an existing wallet address and look
a DID up with `jmdt_getDID`.

---

## 2026-12-15 — Aligned with Whitepaper v3.0; Orchestrator renamed to Ordo

The documentation now follows the **JMDT Whitepaper v3.0 (December 2026)**, which describes
the network as it is built and running. Every component carries a status label: **LIVE**,
**OPT-IN**, **PARTIAL** or **PLANNED**.

- **Ordo** — the block builder formerly called the Orchestrator is now named **Ordo**. New
  page: [Ordo — Block Builder](/docs/ordo). External ordering through Espresso is retired.
- **Settlement** — new page: [Settlement on Ethereum](/docs/settlement). The `JMDTSettlement`
  contract records block ranges by committee attestation (three of four attesters); it does
  not verify the STARK on chain.
- **Proofs** — [Proofs: Auspex](/docs/zk) now states what the proofs show (data integrity)
  and what they do not (signatures, state transitions, EVM execution), with parameters and
  measured cost.
- **Consensus** — [AVC Consensus](/docs/bft) and [Committee Selection](/docs/node-selection)
  rewritten: committee of up to 7, two-phase BFT, BLS on BN256, ⌈2n/3⌉ quorum, uniform
  selection weights. Descriptions of VRF buddy sets weighted by reputation and of CRDT merge
  as part of consensus are removed.
- **Execution and fees** — EVM forks up to Shanghai (Cancun not enabled); fixed base price of
  35 gwei; fee charged on the gas limit.
- **Tokenomics** — allocation across nine pools, the canonical vesting schedule and unlocks
  to date replace the earlier four-pool table.
- **Roadmap** — replaced by the whitepaper roadmap with target quarters. Earlier phase and
  product items, throughput targets and the verified-user figure are removed.
- **Applications** — SuperJ and Hercules described as Layer 3 applications sharing a data
  lake (work in progress); the Layer 3 DAG, staking, slashing and governance are marked as
  not live.
- **Design choices** — the comparison table against other networks is removed, because its
  JMDT column rested on unmeasured figures.

---

## 2026-11-12 — Docs version 3.0.0

Version **3.0.0** cut as the default documentation set, capturing the ThebeDB
storage era (PostgreSQL projection, embedded canonical log), the Auspex proof
system, the rewritten node-operation runbooks, and the October 2026 chain
state-migration page. Version 2.0.x remains available from the version
dropdown as an archive.

---

## 2026-11-12 — Proof system and storage naming

- **Proof system** — **Auspex**, JMDT's in-house FRI STARK prover (Goldilocks field,
  keccak-256), replaces the RISC Zero zkVM across the proof-pipeline documentation
- **Storage** — **ThebeDB** replaces immudb as the node's immutable ledger across
  architecture pages and all node-operation runbooks: ThebeDB's log is embedded in
  `jmdn`, PostgreSQL 15+ is the external dependency (SQL projection, logical
  replication for CDC), and Redis remains the optional account-sync queue
- **Retired** — the Database Operations page (`db_ops`): it documented the old
  ImmuDB client module, which is no longer an operator-facing surface

---

## 2026-08-09 — Docs 2.0 baseline

Knowledge-base synchronisation pass across the site:

- **Architecture accuracy** — the shipped system is described as L2 + Ethereum L1
  settlement; the L3 Enterprise DAG is presented as a planned roadmap phase throughout
- **Consensus** — quorum documented uniformly as `(2n+2)/3` (≥⅔ supermajority over the
  authenticated committee); committee selection described at the protocol level
- **ZK proof system** — wording aligned to what ships: RISC Zero zkVM, block commitments
  anchored to Ethereum via the ZK rollup contract, full state-transition proving being
  completed
- **Token utility** — current utility stated as transaction fees, network validation,
  DID operations, and L2 commitments; staking presented as a planned roadmap item
- **Transaction lifecycle** — documented price-and-nonce selection (per-sender strict
  nonce order, cross-sender fee priority, nonce gap-hold), sender-affinity mempool
  routing, and the Espresso Sequencer (namespace 7000700) as an external ordering
  dependency
- **Performance figures** — throughput and finality numbers labelled as design targets
- **Housekeeping** — retired legacy branding, removed stale/internal orphan pages,
  refreshed `llms.txt`, dated status-bearing pages
- **Versioning introduced** — docs are now versioned; 2.0.x is current and 1.x is
  deprecated (v1.x nodes no longer participate in the network as of 1 August 2026 —
  see the migration guide)

---

## Earlier

Pre-2.0 documentation was unversioned. For the v1 → v2 operator upgrade path, see the
migration guide.
