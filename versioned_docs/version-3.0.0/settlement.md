---
id: settlement
title: Settlement on Ethereum
sidebar_label: Settlement on Ethereum
description: How JMDT settles to Ethereum — the JMDTSettlement contract records committed ranges of JMDT blocks when three of four committee attesters sign. What the contract checks, what it does not check, and how it is administered.
keywords: [JMDTSettlement, JMDT settlement, Ethereum Layer 1, settleBatch, attestation, committee, BatchSettled]
---

# Settlement on Ethereum

**`JMDTSettlement`** is the Ethereum contract that records committed ranges of JMDT blocks. — **LIVE**

| Fact | Value |
|---|---|
| Network | Ethereum mainnet (chain ID 1) |
| Address | [`0x486d8485990166744dfF45A5d0dAce82C0894275`](https://etherscan.io/address/0x486d8485990166744dfF45A5d0dAce82C0894275) |
| Source code | Verified on Etherscan |
| Active since | `settleBatch` calls since late November 2026 |
| Owner | `0x7b6d0f267e869355d46d3407102429e260c8f7df` |
| Replaces | The previous contract at `0x6c75cb8da88c58c3022f89a1628e1234c53596ab` |
| Testnet | The JMDT testnet settles to Ethereum Sepolia |

:::info Settlement is by attestation
The contract accepts a batch when enough committee attesters sign it. **It does not receive or verify the Auspex STARK**; the proof stays off chain. Verifying proofs on Ethereum is on the [roadmap](/docs/roadmap) (target Q4 2027).
:::

## Settlement path

Scope: from a range of final JMDT blocks to a recorded batch on Ethereum. The dashed arrow shows what stays off chain.

```mermaid
flowchart LR
    A["Range of final blocks"] --> B["Auspex range proof"]
    B --> C["Ordo verifies proof"]
    C -->|envelope digest| D["Committee signs digest"]
    D -->|"≥ ⌊2n/3⌋ + 1 signatures"| E["settleBatch (Ethereum)"]
    E --> F["BatchSettled event"]
    B -.-> G["Proof kept off chain"]
```

## When Ordo commits

[Ordo](/docs/ordo) decides when to commit a range of finalised blocks:

| Rule | Default |
|---|---|
| Monitoring tick | Every 120 s |
| Commit when | At least 50 new blocks **and** 50 transactions have accumulated |
| Maximum per commitment | 360 transactions |
| Forced commitment | Every six hours, if there is at least one new transaction |
| Range start | The block after the last one recorded by the settlement contract |

## What the contract checks

A batch is submitted with `settleBatch`. The contract accepts it only if all of the following hold:

1. the contract is not paused, and the batch names the right JMDT chain ID;
2. the batch index is the next one, the block range starts immediately after the last settled block, and it spans no more than a set maximum (1,000 blocks by default);
3. the batch links to the previous settlement's hash;
4. the proof system and program identifiers are on the contract's allow-list;
5. at least **⌊2n/3⌋ + 1** members of the current committee of n have signed the batch's attestation digest with secp256k1 ECDSA (low-s signatures, ordered by a bitmap), where the digest binds the committee epoch.

Each accepted batch emits a `BatchSettled` event. Settling a batch costs roughly 105,000–140,000 gas with a 3-of-4 committee in local tests.

## What the contract does not check

- `JMDTSettlement` v1 **does not verify the Auspex STARK**. The contract trusts the committee's signatures that the proof was checked.
- The batch's state-root field is recorded but is **not an authenticated state root**.
- Binding the settlement header itself into a proof is on the roadmap (target Q1 2027).

The committee signs with ECDSA rather than with JMDN's BLS keys because JMDN's BN256 curve differs from the `alt_bn128` curve that Ethereum's precompiles support. ECDSA costs about 3,000 gas per signer; the design is to revisit BLS above roughly 40 committee members.

## Administration of the contract

- The contract is **not upgradeable**; a format change means a new deployment.
- Administrative actions (changing the committee, the allow-list or the maximum span) follow a propose–confirm–execute flow needing **two of three admins** and a **two-day timelock**, and expire after fourteen days.
- Any admin can pause the contract; unpausing needs two.
- On Ethereum mainnet (chain ID 1) the contract refuses to run unless the committee has at least four members, there are three distinct admins, and no admin sits on the committee.

## Committee today

On Ethereum mainnet the contract enforces its production policy: a committee of at least **four attesters with a quorum of three**, three distinct admins, and no admin on the committee.

- The attesters are operated by JML.
- Their signing keys are held on the attesting machines, not in a hardware security module or key-management service.
- The address that submits batches is the address that deployed the contract.

For the JMDT testnet, the deployment guide sets up the contract on Ethereum Sepolia with a single test key as committee and admin.

## Related

- [Proofs: Auspex](/docs/zk)
- [Ordo](/docs/ordo)
- [Roadmap](/docs/roadmap)
