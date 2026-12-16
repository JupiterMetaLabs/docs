---
id: mainnet-overview
title: Mainnet Overview
sidebar_label: Overview
description: JMDT Mainnet network details — Chain ID, RPC endpoints, seed nodes, and what you need to know before connecting a node or deploying smart contracts on the JMDT Layer 2.
keywords: [JMDT mainnet, chain ID 7000700, JMDT RPC, mainnet node, JMDT Layer 2 mainnet]
---

# JMDT Mainnet

The **JMDT Mainnet** is the production Layer 2 network anchored to Ethereum. Real JMDT, deployed smart contracts and account DIDs live on mainnet. This is the network you connect to for production workloads.

---

## Network Details

| Parameter | Value |
|---|---|
| **Network Name** | JMDT Mainnet |
| **Chain ID** | `7000700` |
| **Native Coin** | JMDT |
| **RPC URLs** | `https://globalrpc.jmdt.io`, `https://mainnetrpc.jmdt.io`, `https://rpc.jmdt.io` |
| **Explorer** | `https://explorer.jmdt.io` |
| **Consensus** | AVC (Asynchronous Validation Consensus) |
| **Settlement layer** | Ethereum mainnet, [`JMDTSettlement`](/docs/settlement) at `0x486d8485990166744dfF45A5d0dAce82C0894275` |
| **Node release** | JMDN v3.0.0-beta.8 (reported by the mainnet RPC on 15 December 2026; the Whitepaper v3.0 was written against v3.0.0-beta.7) |
| **EVM** | Forks up to Shanghai; Cancun not enabled |
| **Gas price** | Fixed base price of 35 gwei |

---

## Add Mainnet to Your Wallet

To connect MetaMask or any EVM-compatible wallet to JMDT Mainnet:

1. Open your wallet → **Settings → Networks → Add Network**
2. Fill in the details:

| Field | Value |
|---|---|
| Network Name | `JMDT Mainnet` |
| RPC URL | `https://mainnetrpc.jmdt.io` |
| Chain ID | `7000700` |
| Currency Symbol | `JMDT` |

3. Save and switch to the JMDT Mainnet network

---

## RPC Endpoints

JMDT Mainnet exposes standard JSON-RPC over HTTPS:

```
https://globalrpc.jmdt.io
https://mainnetrpc.jmdt.io
https://rpc.jmdt.io
```

The endpoints are interchangeable. The `rpc.jmdt.io` alias is recommended for applications that need a stable short URL.

**Example — check latest block:**

```bash
curl -X POST https://mainnetrpc.jmdt.io \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}'
```

---

## Mainnet Seed Node

The mainnet seed node handles peer discovery for new JMDN nodes joining the network:

```
contact JMDT team to setup Mainnet validator
```

This address is configured in your `jmdn.yaml` during node setup. See [Install & Configure →](./install.md) for the full config.

---

## What's on Mainnet

- **JMDT** — the native coin of the network (not an ERC-20 token); see [Get JMDT](/docs/get-jmdt)
- **AVC consensus** — committee of up to 7 nodes, two-phase BFT with a ⌈2n/3⌉ quorum; see [AVC Consensus](/docs/bft)
- **Layer 3 applications** — SuperJ and Hercules; the Layer 3 DAG is planned, not built (see the [roadmap](/docs/roadmap))
- **DIDs** — every account has a `did:jmdt` identifier; see [Decentralised identity](/docs/did)
- **Smart contracts** — EVM-compatible contracts compiled for the `shanghai` target
- **Settlement** — ranges of blocks recorded on Ethereum mainnet; see [Settlement](/docs/settlement)

---

## Before You Begin

Running a mainnet node involves **real JMDT tokens** and connects to the live production network. Make sure you:

- Have a server meeting the [hardware prerequisites](./prerequisites.md)
- Have JMDT for gas fees (acquire via [Coinstore](/docs/get-jmdt))
- Are familiar with the [JMDN build process](/docs/running-a-node)
- Keep your node key and config files secured

Ready? Continue to [Prerequisites →](./prerequisites.md)
