---
id: migration-v2-to-v3
title: Migrating a JMDN node from v2 to v3
sidebar_label: v2 → v3 Migration
description: Plan the transition to ThebeDB, check node synchronization and validate application integrations.
---

:::danger Support for v2 has ended
Since **1 December 2026**, the network supports **only v3 nodes**.
:::

Use this guide to move an existing operator setup to the stack described in the v3 documentation. The documentation version is not a binary release tag. Confirm the approved JMDN build for your network before changing a running node.

## What changes

| Area | Operator action |
| --- | --- |
| Storage | Replace the legacy ImmuDB setup with ThebeDB’s embedded log and a PostgreSQL 15+ projection. Provision a new data directory. |
| Account updates | Configure Redis for the account queue or set `database.redis.url` to an empty string for synchronous writes. |
| Proof reporting | Update integrations that assume RISC Zero receipts. [Auspex](./zk.md) proves block data integrity and hash linkage. Check [Ethereum settlement](./settlement.md) separately. |
| Block production | Update monitoring that expects Espresso ordering. [Ordo](./ordo.md) builds blocks on demand. |

## Prepare a replacement node

1. Record your network, chain ID, RPC endpoint, peer configuration, last synced height and block hash. Save the existing binary version and service configuration.
2. Back up node identity material and storage using your deployment’s backup procedure. Test restoration in isolation. Keep private keys out of tickets and logs.
3. Stage the approved build on a separate host or in isolated directories. Keep the existing node serving reads during validation. Never run two signing instances with the same validator identity.
4. Follow the [native setup guide](./running-a-node.md) or the [Docker guide](./docker.md). Initialize PostgreSQL with logical replication and configure `thebe.sql_dsn` before starting JMDN. Compare the new configuration template with your saved settings instead of copying the entire v2 configuration.
5. Bootstrap using the documented network setup. Do not point ThebeDB at an ImmuDB directory. If you need an in-place import, confirm the release-specific procedure with the node maintainers before proceeding.

## Verify before switching traffic

- Compare `eth_chainId` and `eth_blockNumber` with a known-good RPC on the same network. At a shared finalized height compare the hash from `eth_getBlockByNumber`. A quiet network can have an unchanged height.
- Check a known receipt and compare `eth_getBalance` and `eth_getTransactionCount` at the same block. For older accounts, review the separate [October state migration](./chain-upgrade-2026.md) before reconciling historical transfers. Do not replay that batch.
- Check service logs for persistent peer, storage or replication errors. Verify the SQL projection has caught up and test application reads before routing production traffic.

## Cut over and recover

Move a small share of read traffic first. Compare errors, latency and returned data before moving the remaining traffic. For a validator, stop the old signer and confirm it is offline before activating its replacement.

If checks fail, stop the rollout and route reads to a verified compatible endpoint. Preserve the new logs and isolated state for diagnosis. Do not start an old binary against the new database or re-enable signing until the operator has confirmed the chain state and release compatibility.
