---
id: migration-v1-to-v2
title: Migrating from v1.x to v2.0
sidebar_label: v1 → v2 Migration
description: Historical changes from v1.x to v2 and current migration guidance for JMDN v3.
keywords: [JMDN upgrade, v1 to v2 migration, JMDT node upgrade, deprecated v1, AVC consensus upgrade]
---

# Migrating from v1.x to v2.0

:::danger Support for v1.x and v2 has ended
Since **1 December 2026**, the network supports **only v3 nodes**. The network has rejected v1.x consensus messages since **1 August 2026**, even when a node connects successfully.

If you run v2, follow the [v2 → v3 migration guide](/docs/migration-v2-to-v3).
If you still run v1.x, review the [current node setup guide](/docs/running-a-node) before changing your configuration.
:::

## What Changed in 2.0

v2.0 is a protocol-level upgrade, not a drop-in binary swap:

- **AVC consensus** — consensus moved to Asynchronous Validation Consensus: VRF-selected
  buddy committees over the authenticated validator set, two-phase BFT (PREPARE/COMMIT)
  with BLS aggregate signatures, and a `(2n+2)/3` (≥⅔ supermajority) quorum. See
  [AVC Consensus →](/docs/bft).
- **Gossip propagation** — transaction, vote, and block dissemination moved to
  GossipSub-based propagation with Bloom-filter deduplication.
- **State-consistency upgrades** — WAL-first block commits (a finalised block is durable
  before it is acknowledged) and Merkle-verified FastSync for nodes joining or catching
  up with the network.
- **Transaction pipeline** — sender-affinity mempool routing, price-and-nonce selection,
  and external ordering via the Espresso Sequencer (namespace 7000700). See
  [Transaction Lifecycle →](/docs/transaction-lifecycle).

Because the consensus message format changed, v1.x and v2.0 nodes do not interoperate.

---

## Historical upgrade procedure

<details>
<summary>Archived v1.x → v2 steps for reference only</summary>

1. **Stop the v1.x node** and take it out of any process supervision (systemd, Docker
   restart policies) so it does not restart mid-upgrade.
2. **Back up your node identity and configuration** — your key material, `jmdn.yaml`,
   and any operator tooling configuration. Keys carry over; configuration does not
   (see below).
3. **Install the v2.0 binary** using the installation instructions available at the time. Current network guides are available here:
   [Mainnet install →](/docs/mainnet/mainnet-install) or
   [Testnet install →](/docs/testnet/testnet-install).
4. **Recreate your configuration from the v2 template** in the install guide rather than
   carrying the v1 file forward — v2 introduces new consensus and networking sections,
   and several v1 settings no longer exist. Verify at minimum: `network`, `chain_id`
   (`7000700` mainnet / `8000800` testnet), and your key paths.
5. **Start with a clean v2 data directory.** On first start the node bootstraps via
   **FastSync**, which Merkle-verifies blocks as it catches up with the network — do not
   point v2 at a v1 data directory.
6. **Verify participation.** The startup log should show the correct network and chain
   ID (e.g. `Network: mainnet | Chain ID: 7000700`), and the node should begin syncing
   blocks. Cross-check progress against the [explorer](https://explorer.jmdt.io).

</details>

## Current guidance

For help with migration, contact the [Telegram community](https://t.me/jmdtblockchain).
Report suspected bugs on [GitHub](https://github.com/JupiterMetaLabs).

## Related

- [Running a Node →](/docs/running-a-node)
- [Mainnet Overview →](/docs/mainnet/mainnet-overview)
- [Documentation Changelog →](/docs/changelog)
