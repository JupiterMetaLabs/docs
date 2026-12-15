---
id: tokenomics
title: The JMDT Coin
sidebar_label: Tokenomics
description: JMDT coin economics — fixed supply of 1,000,000,000 JMDT with no issuance, allocation across nine pools, the canonical vesting schedule, unlocks so far, custody and utility.
keywords: [JMDT tokenomics, JMDT supply, token allocation, vesting, 1 billion JMDT, JMDT utility, signer rewards, Foundation Treasury]
---

# The JMDT Coin

Figures on this page follow the JMDT Whitepaper v3.0 (December 2026).

## Supply

JMDT is the **native coin** of the network, not an ERC-20 token. The supply rule is:

> A fixed supply of **1,000,000,000 JMDT**. The protocol issues no new tokens, and validator rewards come only from transaction fees.

- JMDN has no minting, block-reward or inflation code: the node never mints or burns native coin, and balances only move between accounts.
- The supply therefore equals the genesis allocation (and the [October 2026 re-initialisation](/docs/chain-upgrade-2026)), and any change to it would require a protocol change.
- Payouts to participants beyond fees, where they exist, come from existing allocation pools, not from issuance.
- JML has checked that the account balances on mainnet sum to exactly 1,000,000,000 JMDT (December 2026).

## Allocation

| Pool | Share | JMDT |
|---|---|---|
| Ecosystem Incentive | 27% | 270M |
| Foundation Treasury | 15% | 150M |
| Strategic Investors | 15% | 150M |
| Community Distribution | 11% | 110M |
| R&D and Public Goods | 10% | 100M |
| Founding Team & Early Contributors | 10% | 100M |
| Founders | 5% | 50M |
| Liquidity & Market Operations | 5% | 50M |
| Advisory Board | 2% | 20M |
| **Total** | **100%** | **1,000M** |

Investor tokens come from the Strategic Investors pool.

## Vesting

Each pool's canonical vesting schedule: how much is unlocked at the token generation event (TGE), how much is locked at TGE, and how the locked part is released.

| Pool | TGE unlock | Locked at TGE | Schedule |
|---|---|---|---|
| Ecosystem Incentive | 90M | 180M | 12-month cliff + 120 months linear |
| Foundation Treasury | 5M | 145M | 12-month cliff + 120 months linear |
| Strategic Investors | 75M | 75M | 12-month cliff + 36 months linear |
| Community Distribution | 25M | 85M | 12-month cliff + 120 months linear |
| R&D and Public Goods | 5M | 95M | 12-month cliff + 120 months linear |
| Founding Team & Early Contributors | 0 | 100M | 12-month cliff + 60 months linear |
| Founders | 0 | 50M | 12-month cliff + 120 months linear |
| Liquidity & Market Operations | 50M | 0 | No vesting |
| Advisory Board | 0 | 20M | 12-month cliff + 60 months linear |
| **Total** | **250M** | **750M** | |

### Unlocks so far

- The TGE took place on **21 October 2025** and unlocked 250M JMDT (25% of supply) across the pools, as in the table above.
- The 12-month cliffs ended in October 2026, and linear release of the locked pools began then.
- As of **14 December 2026**, about **267.4M JMDT (26.74%)** is unlocked and about **732.6M JMDT (73.26%)** is locked.

### Custody

The Foundation Treasury is held by the **JMDT Safe**, a 2-of-3 multisig on JMDT mainnet at [`0x76eBD7d610413F84c7AE87443B724E4a16b70139`](https://explorer.jmdt.io/address/0x76eBD7d610413F84c7AE87443B724E4a16b70139).

## Utility

| Use | Status | Detail |
|---|---|---|
| **Fees** | **LIVE** | JMDT pays for gas. Half of each fee goes to the zkVM account and the rest to the signers of the parent block's certificate |
| **Signer rewards** | **LIVE** | On mainnet, fees are split among the signers of the parent block's certificate, weighted by `1 + min(10⁶, balance in JMDT)`. Because it is balance-weighted without any lock-up, it is not staking |
| **Staking and slashing** | **OPT-IN** | Built; not enabled yet. Enabling them on mainnet is targeted for Q4 2027 |
| **Governance** | **PLANNED** | Not yet implemented. Today the Jupiter Meta Labs Foundation governs the protocol; on-chain governance by JMDT holders is targeted for Q1 2028 |

### How fees are computed

JMDT charges a fixed base price of **35 gwei** per unit of gas; a type-2 transaction pays `min(maxFeePerGas, 35 gwei + tip)`. The fee is the transaction's gas **limit** multiplied by its effective gas price, and unused gas is not refunded. See [Architecture → Fees](/docs/architecture#fees).

## JMDT on BNB Smart Chain

A bridge locks native JMDT in a vault on JMDT and issues a BEP-20 representation on BNB Smart Chain. The BEP-20 supply is backed by the JMDT locked in the vault; it is not additional supply. See [Get JMDT](/docs/get-jmdt).

## Related

- [Get JMDT](/docs/get-jmdt)
- [Roadmap](/docs/roadmap)
- [Chain upgrade & state migration — October 2026](/docs/chain-upgrade-2026)
