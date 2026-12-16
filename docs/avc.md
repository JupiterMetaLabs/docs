---
id: avc
title: AVC Module — Asynchronous Validation Consensus
sidebar_label: AVC Module
description: Technical reference for the AVC module inside the JMDN node — two-phase BFT, BLS signatures on BN256, committee (buddy node) seating and vote aggregation.
keywords: [AVC module, JMDT consensus, BFT, BLS signatures, committee selection, buddy nodes, JMDN, AVC consensus]
---

# AVC Module

The **AVC (Asynchronous Validation Consensus)** module is the consensus core of the JMDT network, running inside the **JMDN** node. It implements the two-phase BFT engine (PREPARE and COMMIT), committee seating, BLS signing on the BN256 curve with aggregated certificates, and vote handling.

See [AVC Consensus →](/docs/bft) for the protocol-level description; that page is the authoritative one. This page maps the protocol to the node's source layout.

:::note Terminology
In the source code, committee members are called **buddy nodes**. A "buddy committee" is the AVC committee of up to 7 nodes.
:::

---

## Overview

The AVC module ensures secure, distributed consensus by:

- Implementing BFT consensus protocols for block validation
- Selecting and managing buddy nodes for consensus participation
- Providing BLS cryptographic signing and verification
- Managing voting mechanisms for network decisions
- Recording votes so that conflicting votes from one member (equivocation) are detected

---

## Submodules

### 1. BFT (Byzantine Fault Tolerance)

Implements a Byzantine Fault Tolerant consensus protocol for validating blocks and reaching agreement among network participants.

**Key Features:**
- PREPARE and COMMIT phases for consensus
- Byzantine fault detection and handling
- GossipSub-based message passing
- gRPC communication with the Sequencer module

---

### 2. BLS (Boneh-Lynn-Shacham) Signatures

Provides BLS signature generation and verification for all cryptographic consensus operations.

**Key Features:**
- BLS signature generation and aggregation on the BN256 pairing curve (DEDIS Kyber); each committee key needs a proof of possession
- Signature verification across buddy committees
- Router for signature routing

---

### 3. BuddyNodes

Manages buddy node selection, communication, and consensus participation within each AVC round.

**Key Features:**
- Buddy node selection and management
- Message passing between buddy nodes
- CRDT synchronisation for buddy node state
- PubSub integration for consensus messaging
- BLS signing and verification for buddy messages

**Key Components:**
- `MessagePassing/` — Communication between buddy nodes
- `CRDTSync/` — CRDT synchronisation for buddy node state
- `ServiceLayer/` — Service layer for buddy node operations
- `DataLayer/` — Data layer for buddy node storage

---

### 4. NodeSelection

Seats the committee for each consensus round. Every node derives the same committee from the signed snapshot of eligible nodes and a seed built from an entropy epoch (RANDAO and VDF output), the previous block hash, the block height and the round's period. See [Committee selection](/docs/node-selection).

**Key Features:**
- Deterministic committee derivation over the signed snapshot; uniform weights (every eligible node has weight 1)
- Node filtering and validation
- Selection service for buddy node committees
- Router for selection operations

---

### 5. VoteModule

Handles the BuddyVote mechanism — validation, aggregation, and quorum calculation.

**Key Features:**
- Vote validation
- Vote aggregation
- Consensus quorum logic: `q = ⌈2n/3⌉` (5 of 7)

---

## Usage

### Initializing BFT Consensus

```go
import "JMDN/AVC/BFT/bft"

// Create BFT instance
bftInstance := bft.NewBFT(config)

// Start consensus round
err := bftInstance.StartConsensus(blockData)
```

### Using Buddy Nodes

```go
import "JMDN/AVC/BuddyNodes/MessagePassing"

// Create buddy node
buddyNode := MessagePassing.NewBuddyNode(host, buddies, responseHandler, pubsub)

// Handle buddy messages
buddyNode.HandleBuddyNodesMessageStream(host, stream)
```

### Node Selection

```go
import "JMDN/AVC/NodeSelection/pkg/selection"

// Create selection service
service := selection.NewSelectionService()

// Select buddy nodes for current round
buddies, err := service.SelectBuddies(count)
```

---

## Integration Points

- **Sequencer module** — Uses AVC for consensus on each block submitted by [Ordo](/docs/ordo); see [Sequencer module →](/docs/sequencer)
- **PubSub** — AVC uses PubSub for message propagation across JMDN nodes
- **Messaging** — AVC integrates with the messaging module for peer communication
- **Config** — AVC uses configuration constants for consensus parameters

---

## Configuration

Key protocol configuration constants (`config/constants.go`, JMDN v3.0.0-beta.8):

| Constant | Default | Description |
|---|---|---|
| `MaxMainPeers` | 7 | Committee size (voting set) per round |
| `MaxBackupPeers` | 5 | Backup peers to handle failures of main nodes |
| `ConsensusTimeout` | 90s | Timeout for consensus operations |

---

## Security Considerations

- BFT protocol tolerates up to ⌊(n−1)/3⌋ Byzantine members (2 of 7)
- BLS signatures provide cryptographic security for all consensus messages
- A locking rule with timeout certificates prevents two conflicting blocks from both gathering quorum across periods
- Staking and slashing are built and opt-in; they are not enabled yet
- Byzantine fault detection prevents malicious validator behaviour

---

## Performance

- Each phase needs a ⌈2n/3⌉ quorum over the seated committee of size `n`
- Committee derivation is local and deterministic
- Message passing optimised for low latency
- Rounds use fixed waits today; event-driven rounds are on the [roadmap](/docs/roadmap)

---

## Testing

Each module ships with unit, integration, and consensus-simulation tests in the JMDN repository.
