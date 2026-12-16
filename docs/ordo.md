---
id: ordo
title: Ordo — Block Builder
sidebar_label: Ordo (Block Builder)
description: Ordo is JML's off-chain block builder for JMDT, formerly called the Orchestrator. It takes pending transactions from the Mempool Routing Engine, forms blocks, obtains Auspex proofs, submits blocks to JMDN and commits ranges of blocks to Ethereum.
keywords: [Ordo, JMDT block builder, Orchestrator, block production, Mempool Routing Engine, Auspex, settleBatch, JMDTSettlement]
---

# Ordo — Block Builder

**Ordo** is JML's block builder for JMDT. — **LIVE**

:::note Renamed
Ordo was formerly called the **Orchestrator** (also "Sequencer Orchestrator"). Older pages, logs, configuration keys and the source repository name (`jmdt-sequencer-orchestrator`) may still use the old name. They refer to the same service.
:::

Ordo is a single Go service operated by JML. It runs off chain and does four things:

1. takes pending transactions from the Mempool Routing Engine (MRE);
2. forms blocks and obtains a proof of each block from Auspex;
3. submits blocks to JMDN, which runs consensus on them;
4. commits ranges of finalised blocks to Ethereum.

## Where Ordo sits

Scope: Ordo's four connections. The dashed arrow is the periodic commitment to Ethereum.

```mermaid
flowchart LR
    MRE["Mempool Routing Engine"] -->|pending txs| ORDO["Ordo"]
    ORDO -->|prove| AUS["Auspex"]
    AUS -->|proof| ORDO
    ORDO -->|ProcessBlock| JMDN["JMDN committee"]
    ORDO -.->|settleBatch| L1["JMDTSettlement (Ethereum)"]
```

## Block production — **LIVE**

On each cycle Ordo:

1. pulls pending transactions from the MRE (by default up to **100 per block**);
2. validates them and, for each sender, keeps only the run of transactions whose nonces follow on contiguously from that sender's current on-chain nonce, so that no block contains a nonce gap;
3. forms a block, preserving the arrival order of the remaining transactions;
4. obtains a proof of the block from [Auspex](/docs/zk) and attaches it;
5. submits the block to JMDN over gRPC (`BlockService.ProcessBlock`), which runs [AVC consensus](/docs/bft) on it.

Things to know:

- Ordo does **not** read the mempool shards directly. It asks the MRE for pending transactions, and the MRE fetches them from the shards.
- Ordo does **not** reorder transactions by fee.
- Earlier designs routed ordering through the Espresso shared sequencer. That path is retired and disabled by default.

## Proofs

Ordo calls Auspex over an authenticated gRPC connection and verifies every returned proof itself before using it, so the prover service is not trusted. Proofs of committed ranges are kept by Ordo as the only copies. Mainnet runs the `auspex` backend.

## Commitment to Ethereum — **LIVE**

Ordo also decides when to commit a range of finalised blocks to [`JMDTSettlement`](/docs/settlement):

| Rule | Default |
|---|---|
| Monitoring tick | Every 120 s |
| Commit when | At least 50 new blocks **and** 50 transactions have accumulated |
| Maximum per commitment | 360 transactions |
| Forced commitment | Every six hours, if there is at least one new transaction |
| Range start | The block after the last one recorded by the settlement contract |

## Decentralisation

Block building is centralised today: Ordo is one service run by JML. Moving block building from Ordo to rotating proposers among JMDN nodes is **PLANNED** for Q4 2027. See the [roadmap](/docs/roadmap).

## Related

- [Transaction & block lifecycle](/docs/transaction-lifecycle)
- [Proofs: Auspex](/docs/zk)
- [Settlement on Ethereum](/docs/settlement)
- [Sequencer module (JMDN)](/docs/sequencer) — the consensus-orchestration module inside the node
