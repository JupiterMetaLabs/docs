---
id: jmdt-node
title: JMDN — JMDT Decentralised Node
sidebar_label: JMDN Node
description: The JMDT Decentralised Node (JMDN) — peer-to-peer communication, blockchain synchronisation, AVC consensus, and resilient messaging for the JMDT Layer 2 network.
keywords: [JMDN, JMDT node, P2P communication, blockchain sync, libp2p, ThebeDB, FastSync, AVC consensus, JMDT Layer 2]
---

# JMDN — JMDT Decentralised Node

**JMDN** (JMDT Decentralised Node) is the primary network binary for the JMDT Layer 2. It serves the Ethereum JSON-RPC interface, executes transactions in an embedded EVM (go-ethereum v1.17.5, forks up to Shanghai), and combines peer-to-peer communication, AVC consensus participation, blockchain synchronisation via FastSync, and the embedded ThebeDB immutable ledger — all in a single, cross-platform binary (PostgreSQL holds ThebeDB’s SQL projection).

For build and deployment instructions, see [Running a JMDN Node →](/docs/running-a-node).

---

## Architecture

JMDN is built on a modular architecture combining several advanced distributed systems concepts:

- **Libp2p Network Layer** — Foundation for peer discovery, connection management, and direct messaging
- **ThebeDB Integration** — Tamper-proof immutable database backing the local ledger
- **FastSync Protocol** — Efficient blockchain state synchronisation between nodes
- **Gossip Protocol** — Reliable information dissemination across the JMDT network
- **CRDT Engine** — Conflict-free replicated data types used inside the node for vote records and sync bookkeeping; block finality is decided by the AVC quorum, not by a CRDT merge
- **AVC Consensus** — Asynchronous Validation Consensus: a committee of up to 7 nodes, two-phase BFT (PREPARE and COMMIT), aggregated BLS signatures and a ⌈2n/3⌉ quorum
- **Bloom Filter Optimisation** — Memory-efficient set membership testing to prevent redundant data transfers

---

## Features

- **Decentralised Communication** — Direct peer-to-peer messaging without central servers
- **Blockchain Synchronisation** — Efficiently sync chain state between nodes using FastSync
- **Bloom Filter Optimisation** — Reduces network traffic by identifying missing blocks
- **Web Explorer & API** — Browser-based block explorer and REST API
- **Heartbeat Monitoring** — Automatic health checks and peer status tracking
- **Yggdrasil Integration** — Alternative encrypted mesh networking for improved privacy and connectivity
- **Metrics & Monitoring** — Prometheus-compatible metrics for system performance
- **Seed Node Discovery** — Bootstrap mechanism for network peer joining

---

## System Requirements

| Component | Minimum |
|---|---|
| OS | Ubuntu 18.04+, Debian 10+, macOS, FreeBSD |
| Architecture | x86_64, ARM64, or ARMv7 |
| RAM | 2 GB |
| Storage | 10 GB free |
| Network | Internet connection |

---

## Running a Node

Basic node startup after installation:

```bash
./jmdn
```

### Configuration Flags

| Flag | Description | Default |
|---|---|---|
| `-seed` | Run as a seed node | `false` |
| `-connect <multiaddr>` | Connect to a seed node | — |
| `-heartbeat <seconds>` | Heartbeat interval | `120` |
| `-metrics <port>` | Prometheus metrics port | `"8080"` |
| `-logdir <path>` | Log directory | `"./logs"` |
| `-console` | Log to console | `false` |
| `-ygg` | Enable Yggdrasil messaging | `true` |
| `-explorer <port>` | Run block explorer (0=disabled) | `0` |
| `-api <port>` | Run Explorer API on the specified port (0=disabled) | `0` |

---

## Node Commands

Once running, the JMDN interactive console supports:

| Command | Description |
|---|---|
| `msg <peer_multiaddr> <message>` | Send a message via libp2p |
| `ygg <peer_multiaddr\|ygg_ipv6> <message>` | Send a message via Yggdrasil |
| `file <peer_multiaddr> <filepath>` | Send a file to a peer |
| `addpeer <peer_multiaddr>` | Add a peer to managed nodes |
| `removepeer <peer_id>` | Remove a peer from managed list |
| `listpeers` | Show all managed peers |
| `peers` | Request updated peer list from seed |
| `stats` | Show messaging statistics |
| `broadcast <message>` | Broadcast to all connected peers |
| `fastsync <peer_multiaddr>` | Fast sync blockchain data with a peer |
| `dbstate` | Show current ThebeDB state (Postgres): latest block number, hash, gas used |
| `exit` | Exit the node |

---

## Architecture Deep Dive

### JMDN-FastSync Protocol

New nodes bootstrap using **JMDN-FastSync**, a suite of 8 libp2p protocols that run in sequence to bring a node from genesis to chain tip:

1. **Availability Handshake** — Confirms which sync protocols a peer supports before sync begins
2. **PriorSync Merkle Bisection** — Narrows down the sync range using Merkle root comparison and bisection, avoiding a full linear scan
3. **HeaderSync** — Transfers block headers using concurrent workers for parallel throughput; uses **streaming heartbeats** so large sync ranges don't hit connection timeouts
4. **DataSync** — Transfers full block bodies for the synced header range
5. **PoTS (Proof of Time Sync)** — Handles blocks produced *during* the sync itself, so a node doesn't fall behind the tip while it's still catching up
6. **AccountSync** — Synchronises accounts that have made zero transactions, which would otherwise be invisible to a transaction-range-based sync
7. **On-Demand Merkle Sub-Range Requests** — Lets a syncing node request a narrower Merkle sub-range on demand if a discrepancy is found
8. **GossipSub Block Announcements** — Once caught up, the node subscribes to GossipSub for new block announcements to stay at tip

After sync completes, account balances are reconciled using **delta-based replay** — only accounts that changed within the synced range are replayed, rather than recomputing state for the entire chain.

### CRDT Implementation

JMDN uses Conflict-free Replicated Data Types (CRDTs) internally, for example to record consensus votes. They are an implementation detail of the node; which block is final is decided by the [AVC](/docs/bft) quorum. The module provides:

- **Last-Writer-Wins Sets** — For handling user data with timestamps
- **Counters** — For metrics and statistics requiring eventual consistency
- **Vector Clocks** — For causality tracking between distributed events

### P2P Network Features

- **Automatic Node Discovery** — Find and connect to other JMDN peers
- **NAT Traversal** — Connect to peers behind NATs and firewalls
- **Transport Layer Security** — Encrypted communication between all peers
- **Multi-Protocol Support** — Both libp2p and Yggdrasil messaging

---

## Web Explorer & API

When enabled, JMDN provides:

- **Block Explorer** — Web interface for viewing chain data at the configured port
- **RESTful API** — HTTP endpoints for programmatic chain-data access (Explorer API)
- **Metrics Dashboard** — Prometheus-compatible performance and health monitoring

---

## Related

- [Running a JMDN Node →](/docs/running-a-node) — Full build, install, and deployment guide
- [Running JMDN with Docker →](/docs/docker) — Container-based deployment via `docker run` / `docker compose`
- [AVC Module →](/docs/avc) — Consensus internals
- [Ordo →](/docs/ordo) — the block builder that submits blocks to JMDN
- [Sequencer module →](/docs/sequencer) — consensus orchestration inside the node
