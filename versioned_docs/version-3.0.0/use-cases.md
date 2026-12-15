---
id: use-cases
title: Applications & Ecosystem
sidebar_label: Applications & Ecosystem
description: What runs on JMDT today — SuperJ and Hercules as Layer 3 applications sharing a data lake, the Safe v1.4.1 multisig contracts, the block explorer, EVM wallets and tools, and the bridge to BNB Smart Chain.
keywords: [JMDT applications, SuperJ, Hercules, Layer 3, shared data lake, Safe multisig, JMDT bridge, BNB Smart Chain, PancakeSwap]
---

# Applications & Ecosystem

**SuperJ** and **Hercules** are the Layer 3 applications of JMDT. They have their own data lake, which the two applications share. The shared data lake is work in progress, and it is the start of the Layer 3 DAG.

## Layer 3 applications

### SuperJ

A Layer 3 consumer application in which users verify that they are real people, share data with consent and are rewarded for it. SuperJ runs its own contracts on JMDT, including an identity registry that issues `did:jmdt:superj:` identifiers. See [Decentralised identity](/docs/did).

Identity verification — establishing that an account belongs to a unique, real person — is performed by SuperJ, not by the JMDT protocol.

### Hercules

A Layer 3 application: a research assistant for data-backed decision making, built by a JML group company. Hercules uses JMDT on chain.

### Shared data lake — **PARTIAL**

A data lake that SuperJ and Hercules share. Work in progress; it is the starting point of the Layer 3 DAG.

### Layer 3 DAG — **PLANNED**

Growing the shared data lake into the Layer 3 DAG — per-organisation networks for private, high-volume data operations that commit to JMDT, with consent contracts and cross-organisation access controls — is targeted for Q3 2027. This is a design direction; no design document is final. See the [roadmap](/docs/roadmap).

## Infrastructure on JMDT

### Safe — **LIVE**

JML deployed the Safe v1.4.1 multisig contracts on JMDT mainnet itself (chain ID 7000700). The JMDT Safe is a 2-of-3 Safe built on them and holds the Foundation Treasury.

| Contract | Address |
|---|---|
| Singleton (SafeL2 1.4.1) | `0xab6a85628172e7798E64f35e96B01ADa8827783E` |
| SafeProxyFactory | `0x85eB82E9EDE1b267468333339d4ED72Fe9d2B988` |
| MultiSend | `0xd353E08D541285ce33922402524a6ab48bdFc3E2` |
| MultiSendCallOnly | `0x916Fb83D7f74E2CD94325B05150E995d153711ff` |
| CompatibilityFallbackHandler | `0xe61E8a98096e91dC0Cba1BE7FaF67f5F05d0415f` |
| JMDT Safe (2-of-3) | `0x76eBD7d610413F84c7AE87443B724E4a16b70139` |

### Explorer

A block explorer for mainnet and testnet: [explorer.jmdt.io](https://explorer.jmdt.io) and [explorer.jmdt.io/testnet](https://explorer.jmdt.io/testnet). See [Explorer](/docs/explorer).

### Wallets and tools

Any EVM wallet or developer tool that accepts a custom network works, using the parameters on the [Mainnet](/docs/mainnet/mainnet-overview) and [Testnet](/docs/testnet/testnet-overview) pages. Contracts should be compiled for the `shanghai` EVM target; Cancun features are not available.

### Bridge to BNB Smart Chain — **LIVE**

A bridge that locks native JMDT in a vault on JMDT and issues a BEP-20 representation on BNB Smart Chain, traded in a PancakeSwap v3 JMDT/USDT pool. Release v1.0.5 is deployed. The contracts on each chain are owned by a 2-of-3 Safe.

| Chain | Contract | Address |
|---|---|---|
| JMDT (chain ID 7000700) | Vault | `0x128a3E8dc39CF378FdF808ac5887fE9aCE538D3e` |
| BNB Smart Chain (chain ID 56) | Token (BEP-20) | [`0x9597CbD05f0c3A15D322F66b7D036D561e5dD76d`](https://bscscan.com/token/0x9597CbD05f0c3A15D322F66b7D036D561e5dD76d) |
| BNB Smart Chain (chain ID 56) | Bridge | [`0x7C58cB4AAd557551159376FA7203E37Ba5e25004`](https://bscscan.com/address/0x7C58cB4AAd557551159376FA7203E37Ba5e25004) |
| BNB Smart Chain (chain ID 56) | PancakeSwap v3 pool | [`0xa917E31902f539f2072A4a10C47028626DBa4751`](https://bscscan.com/address/0xa917E31902f539f2072A4a10C47028626DBa4751) |

:::warning BNB Smart Chain addresses are not JMDT addresses
The token, bridge and pool addresses exist on **BNB Smart Chain only**. Do not send JMDT to them on the JMDT chain; it would be lost there.
:::

See [Get JMDT](/docs/get-jmdt) for how to buy and bridge.

## Building on JMDT

- Deploy Solidity contracts with your usual tooling — see [Smart contracts](/docs/smart-contract) and the [JSON-RPC reference](/docs/gETH).
- Every account has a pseudonymous `did:jmdt` identifier — see [Decentralised identity](/docs/did).
- What the network proves and does not prove today — see [Proofs: Auspex](/docs/zk).
