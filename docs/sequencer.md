---
id: sequencer
title: Sequencer Module (JMDN)
sidebar_label: Sequencer Module
description: Reference for the Sequencer module inside the JMDN node — consensus orchestration for AVC, committee seating, vote collection and BFT execution. Block building itself is done by Ordo.
keywords: [JMDT sequencer module, consensus orchestration, AVC, BFT, committee, JMDN]
---

# Sequencer Module (JMDN)

The **Sequencer module** is the part of the **JMDN** node that drives an AVC consensus round for a block it receives: it seats the committee, opens the consensus channel, collects votes and runs the BFT phases.

:::info Not the block builder
This module does not build blocks or order transactions. Blocks are built off chain by **[Ordo](/docs/ordo)** (formerly called the Orchestrator), which submits each block to JMDN over gRPC (`BlockService.ProcessBlock`). External ordering through the Espresso sequencer is retired. Proofs are produced by [Auspex](/docs/zk) and attached by Ordo before the block reaches this module.
:::

---

## Overview

The Sequencer module enables:

- Consensus orchestration for the block submitted by Ordo
- Committee seating for the round (up to 7 nodes; see [Committee selection](/docs/node-selection))
- Vote collection from committee members
- BFT consensus execution (PREPARE and COMMIT, quorum ⌈2n/3⌉)
- PubSub channel management for consensus
- The locking rule with timeout certificates across periods

In the node's source code, committee members are called **buddy nodes**; the two terms mean the same thing on this page.

See [Transaction & Block Lifecycle →](/docs/transaction-lifecycle) for the full end-to-end flow and [AVC Consensus →](/docs/bft) for the protocol.

---

## Key Components

### 1. Consensus

Main consensus orchestration:

- `NewConsensus` — Create a new consensus instance
- `Start` — Begin the consensus process for a block
- `QueryBuddyNodes` — Seat the committee (buddy nodes) for the current round
- `RequestSubscriptionPermission` — Request subscription from selected buddy nodes
- `CreatePubSubChannel` — Create the private PubSub channel for consensus

### 2. Communication

Communication with buddy nodes:

- `AskForSubscription` — Ask buddy nodes to subscribe to the consensus channel
- `RequestVoteResultsFromBuddies` — Collect vote results from the buddy committee
- `StartBFTConsensus` — Trigger the BFT consensus phase

### 3. Router

Routing for consensus operations:

- Message routing across JMDN peers
- Vote aggregation and tallying
- Response handling

### 4. Metadata

Consensus metadata management:

- Block metadata
- Vote metadata
- Consensus state tracking

### 5. Triggers

Consensus triggers:

- Trigger management for consensus phases
- Vote result maps

---

## Key Functions

### Start Consensus

```go
// Start consensus process for a block
func (c *Consensus) Start(block *config.ZKBlock) error {
    // Seat the committee (buddy nodes)
    // Create PubSub channel
    // Request subscriptions from selected buddies
    // Collect BuddyVotes
    // Execute BFT consensus
}
```

### Query Buddy Nodes

```go
// Seat the committee for this round
func (c *Consensus) QueryBuddyNodes() error {
    // Derive the committee from the signed snapshot and the round seed
    // Connect to selected peers
    // Populate main and backup peer lists
}
```

### Request Vote Results

```go
// Collect votes from the current buddy committee
func RequestVoteResultsFromBuddies() error {
    // Request votes from all buddy nodes
    // Collect vote results
    // Aggregate with quorum check: q = ⌈2n/3⌉
}
```

---

## Usage

### Create Consensus Instance

```go
import "JMDN/Sequencer"

// Initialise peer list
peerList := Sequencer.PeerList{
    MainPeers:   []peer.ID{},
    BackupPeers: []peer.ID{},
}

// Create consensus instance
consensus := Sequencer.NewConsensus(peerList, host)
```

### Start Consensus

```go
// Start consensus for a block
err := consensus.Start(block)
if err != nil {
    log.Error(err)
}
```

---

## Integration Points

- **AVC Module** — Uses BFT for consensus execution; see [AVC Module →](/docs/avc)
- **PubSub** — Uses PubSub for consensus messaging and private channel management
- **Messaging** — Uses the messaging layer for vote collection
- **Block Module** — Initiates consensus for each new block; receives consensus results
- **Ordo** — Submits each block, with its Auspex proof attached, for consensus; see [Ordo →](/docs/ordo)

---

## Configuration

Key protocol configuration constants (`config/constants.go`, JMDN v3.0.0-beta.8):

| Constant | Default | Description |
|---|---|---|
| `MaxMainPeers` | 7 | Committee size (voting set) per round |
| `MaxBackupPeers` | 5 | Backup peers to handle failures of main nodes |
| `ConsensusTimeout` | 90s | Consensus timeout |
| `PubSub_ConsensusChannel` | — | Consensus channel name |
| `Pubsub_CRDTSync` | — | CRDT sync channel name |

---

## Error Handling

The module includes comprehensive error handling for:

- Buddy node selection failures
- Subscription errors
- Vote collection timeouts
- BFT consensus errors

---

## Security

- Buddy node authentication via BLS signatures
- Vote signature verification before aggregation
- BFT consensus guarantees safety under Byzantine failures
- Private PubSub channel access control per consensus round

---

## Performance

- Deterministic committee derivation: every node computes the same committee locally
- Concurrent vote collection from the full committee
- Rounds use fixed waits today; measured finality and throughput figures will be published once rounds are event-driven (see the [roadmap](/docs/roadmap))
- PubSub channel lifecycle management per block

---

## Testing

Each module ships with unit, integration, and consensus-simulation tests in the JMDN repository.
