---
id: get-jmdt
title: How to Get JMDT
sidebar_label: Get JMDT
description: How to acquire JMDT tokens — purchase on Coinstore (JMDT/USDT) or trade on PancakeSwap v3 on BNB Chain, or claim testnet tokens from the JMDT faucet.
keywords: [get JMDT, buy JMDT, JMDT token, Coinstore JMDT, PancakeSwap JMDT, JMDT BNB Chain, JMDT USDT, JMDT faucet, testnet tokens, JMDT mainnet, acquire JMDT]
---

# How to Get JMDT

> *The Truth Layer for Verifiable Information — JMDT is the native token powering the JMDT Layer 2 network.*

JMDT is the utility token of the JMDT Layer 2 — used for gas fees, L2 commitments, and accessing enterprise data services. You can acquire JMDT on mainnet via a centralised exchange, or claim testnet tokens from the faucet.

:::warning Official listing notice
JMDT is listed on **[Coinstore](https://www.coinstore.com/spot/JMDTUSDT)** (JMDT/USDT) and trades on **[PancakeSwap v3](https://pancake.xyz/swap?inputCurrency=0x55d398326f99059fF775485246999027B3197955&outputCurrency=0x9597CbD05f0c3A15D322F66b7D036D561e5dD76d&chainId=56)** on BNB Chain, where the only JMDT token is `0x9597CbD05f0c3A15D322F66b7D036D561e5dD76d`. Treat any other exchange listing, token address, liquidity pool, presale, or airdrop claiming to be JMDT as a scam.
:::

---

## Mainnet — Buy on Coinstore

JMDT trades as the **JMDT/USDT** pair on the centralised exchange **[Coinstore](https://www.coinstore.com/spot/JMDTUSDT)**, which supports spot purchases and withdrawals to self-custodial wallets.

### Steps to Purchase

1. **Create a Coinstore account** at [coinstore.com](https://www.coinstore.com) if you don't already have one
2. **Complete KYC** (identity verification) as required by Coinstore
3. **Deposit funds** — use supported fiat on-ramps or deposit USDT
4. **Open the [JMDT/USDT pair](https://www.coinstore.com/spot/JMDTUSDT)** in the Coinstore spot trading interface
5. **Place a buy order** — market or limit, depending on your preference
6. **Withdraw to your wallet** — send your JMDT to a self-custodial EVM-compatible wallet (e.g., MetaMask) for use on the JMDT network

> **Tip:** JMDT is an ERC-20 compatible token. Ensure your wallet supports EVM networks and that you are sending to the correct network address.

---

## BNB Chain — Trade on PancakeSwap

JMDT is also available on BNB Chain and trades on **PancakeSwap v3** against USDT (0.25% fee tier). JMDT on BNB Chain is backed 1:1 by native JMDT locked in the bridge vault on the JMDT network: every token on BNB Chain exists only because the same amount of native JMDT is locked there.

| | Address |
|---|---|
| JMDT token (BNB Chain, BEP-20, 18 decimals) | `0x9597CbD05f0c3A15D322F66b7D036D561e5dD76d` |
| PancakeSwap v3 pool JMDT/USDT (0.25%) | `0xa917E31902f539f2072A4a10C47028626DBa4751` |
| USDT (BNB Chain) | `0x55d398326f99059fF775485246999027B3197955` |
| Bridge vault (JMDT network) | `0x128a3E8dc39CF378FdF808ac5887fE9aCE538D3e` |

1. **[Open the swap on PancakeSwap](https://pancake.xyz/swap?inputCurrency=0x55d398326f99059fF775485246999027B3197955&outputCurrency=0x9597CbD05f0c3A15D322F66b7D036D561e5dD76d&chainId=56)** with USDT → JMDT pre-filled, on BNB Chain
2. PancakeSwap shows an **"Import token"** warning because JMDT is not on its default token list yet. Check that the address is `0x9597CbD05f0c3A15D322F66b7D036D561e5dD76d`, then import
3. Swap, and confirm in your wallet

PancakeSwap is an independent third-party protocol; Jupiter Meta Labs does not control it. Trading digital assets involves risk, and nothing here is investment advice.

---

## Testnet — Faucet

If you are a developer building on JMDT or testing node operations, you can claim **free testnet JMDT** from the official faucet at **[faucet.jmdt.io](https://faucet.jmdt.io)**:

1. Connect your EVM-compatible wallet
2. Request a testnet JMDT allocation
3. Start testing smart contracts, DID flows, and enterprise DAG integrations on the JMDT testnet

---

## Token Utility

Once you have JMDT, here is what you can do with it:

| Use Case | Description |
|---|---|
| **Gas fees** | Pay for transactions on the JMDT Layer 2 |
| **Enterprise access** | Pay for enterprise DAG node allocations and data services |
| **DeFi** | Use JMDT in DeFi protocols built on the JMDT L2 |

For full token economics, see [Tokenomics →](/docs/tokenomics).

---

## Security Reminders

- Only purchase JMDT from the official venues — the **JMDT/USDT pair on Coinstore**, or **PancakeSwap v3 on BNB Chain** — and always verify you are on the official [jmdt.io](https://jmdt.io) site, [coinstore.com](https://www.coinstore.com/spot/JMDTUSDT) or [pancake.xyz](https://pancake.xyz)
- On BNB Chain, the only JMDT token is `0x9597CbD05f0c3A15D322F66b7D036D561e5dD76d`, trading on PancakeSwap v3 against USDT. Copy the address; never trust a token by its name
- Any other exchange listing, token address, liquidity pool, presale, or airdrop claiming to be JMDT is fraudulent
- The JMDT team will never ask for your seed phrase or private key
- Be cautious of phishing sites or unofficial "JMDT faucet" pages — the only faucet is [faucet.jmdt.io](https://faucet.jmdt.io)
- Never share your private keys or seed phrase with anyone

---

## Related

- [Tokenomics →](/docs/tokenomics) — Full token supply, allocation, and vesting details
- [Use Cases →](/docs/use-cases) — How JMDT powers real-world applications
- [Running a Node →](/docs/running-a-node) — Set up a JMDN node to participate in the network
