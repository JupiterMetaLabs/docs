---
id: zk
title: "Proofs: Auspex"
sidebar_label: "Proofs: Auspex"
description: Auspex is JMDT's in-house FRI-based STARK prover. It produces data-integrity proofs — that committed blocks are correctly hash-linked and built from exactly their transactions. What it proves, what it does not prove, its parameters and measured cost.
keywords: [Auspex, STARK, FRI, data integrity proof, JMDT proofs, Goldilocks, keccak256, LogUp, DEEP, no trusted setup]
---

# Proofs: Auspex

**Auspex** is a STARK prover written by JML in Rust. For each block, and for each range of blocks committed to Ethereum, JMDT produces an Auspex proof.

:::info What these proofs are
Auspex proofs today are **data-integrity proofs**. They are not validity proofs of execution, and they do not hide any data. Extending Auspex to validity proofs is on the [roadmap](/docs/roadmap).
:::

## What Auspex proves — **LIVE**

An Auspex statement covers a contiguous range of blocks. For every block in the range it proves that:

- the block number, transaction count, block hash and parent hash are as declared;
- the block hash equals keccak256 of the concatenated transaction hashes (and, from the [header-binding height](/docs/chain-upgrade-2026#network-upgrade-at-block-24800) onward, also commits to the coinbase, the zkVM address and the timestamp under a domain separator);
- each block's parent hash equals the previous block's hash, and block numbers are consecutive;
- each transaction hash is the keccak256 of that transaction's RLP encoding, and the top-level RLP structure is well formed, with selected fields exposed.

Anyone holding the proof and the public commitment can check that the committed blocks form a correctly hash-linked chain built from exactly these transactions. The rule for the block hash has been tested against real mainnet blocks 19,160–19,177.

## What Auspex does not prove

- that transaction signatures are valid (no ECDSA sender recovery);
- that balances, nonces or contract storage changed correctly (no state-transition or EVM execution proof);
- anything about the state root, which is not an authenticated state commitment today (see [Architecture](/docs/architecture#state-commitment));
- canonical RLP encoding or the inner structure of nested RLP lists;
- a range made up only of empty blocks (a statement needs at least one transaction).

## Construction

| Parameter | Value |
|---|---|
| Proof system | FRI-based STARK with DEEP composition; multi-table AIR with LogUp lookups |
| Field | Goldilocks, p = 2⁶⁴ − 2³² + 1; challenges drawn from the cubic extension F<sub>p</sub>[X]/(X³ − 7) |
| Hash | keccak256 for Merkle commitments and the Fiat–Shamir transcript |
| Production parameters | Blowup factor 8, 40 FRI queries, 20 bits of grinding |
| Security | 128 bits conjectured; 53 bits provable under current FRI bounds |
| Trusted setup | None |

Auspex parameters (format ASTM v3).

The gap between conjectured and provable security is stated deliberately. Raising the provable bound to 80–128 bits would need roughly 1.6–3.3 times as many FRI queries and larger proofs. The parameters will not change until a target is chosen, benchmarked and reviewed externally.

## Measured cost

Measured on a two-vCPU cloud machine with production parameters and the current proof format:

| Workload | Result |
|---|---|
| One real mainnet block with RLP checks | Proof of 1.59 MB |
| Eighteen real blocks with RLP checks | Proof of 1.78 MB |
| Twenty-two testnet-like blocks | Proof of 1.74 MB, proved in 26.2 s, peak memory 2.66 GiB |
| Verification | 38–63 ms |

Proof size grows slowly with the number of blocks because the FRI layers dominate. Proofs of this size are far too large to post to Ethereum, which is one reason [settlement](/docs/settlement) uses attestation today.

## Integration

Scope: how a proof is produced and where it is kept.

```mermaid
sequenceDiagram
    participant O as Ordo
    participant A as Auspex
    participant N as JMDN
    O->>A: Prove block (authenticated gRPC)
    A-->>O: Proof
    O->>O: Verify proof
    O->>N: Block + proof + keccak256(proof)
    N->>N: Store block and proof
```

- Ordo calls Auspex over an authenticated gRPC connection and **verifies every returned proof itself** before using it, so the prover service is not trusted.
- Each block carries its proof and keccak256 of the proof, and JMDN stores both.
- Proofs of committed ranges are kept by Ordo as the only copies.
- Mainnet runs the `auspex` backend: blocks are proved by Auspex and ranges are committed through `settleBatch` on [`JMDTSettlement`](/docs/settlement).

## Post-quantum note

Auspex proofs rest only on hash functions and the FRI protocol, so the prover needs no change of assumption for a post-quantum upgrade. The signature schemes used elsewhere — BLS on BN256 in consensus and secp256k1 ECDSA for settlement attesters — are not post-quantum; replacing them is targeted for completion by Q2 2027. See the [roadmap](/docs/roadmap).

## Roadmap: from integrity proofs to validity proofs — **PLANNED**

| Item | Target |
|---|---|
| Bind the settlement header in a dedicated Auspex program, first checked by attesters off chain | Q1 2027 |
| Committee members verify each block's proof before voting | Q3 2027 |
| Authenticated state root, so balances can be proven to light clients | Q3 2027 |
| Verify proofs on Ethereum (a Solidity verifier for Auspex, or Auspex proofs wrapped in a SNARK; any trusted setup will be disclosed) | Q4 2027 |
| Validity proofs: ECDSA sender recovery, state-transition rules and, eventually, EVM execution, with recursion | Q2 2028 |

## Related

- [Settlement on Ethereum](/docs/settlement)
- [Ordo](/docs/ordo)
- [Transaction & block lifecycle](/docs/transaction-lifecycle)
