---
id: did-jmdt-method
title: The did:jmdt method
sidebar_label: did:jmdt method
description: Specification of the did:jmdt DID method on JMDT, covering syntax, issuers, how identifiers are created and resolved, and security and privacy considerations.
keywords: [did:jmdt, DID method, W3C DID, JMDT DID, decentralized identifier]
---

# The `did:jmdt` method

Status: December 2026. Describes what JMDN v3.0 does today. The `did:jmdt` method is registered with the W3C.

## 1. Method name

The method name is `jmdt`. A DID using this method starts with `did:jmdt:`.

## 2. Syntax

```
did-jmdt   = "did:jmdt:" issuer ":" address
issuer     = 1*( %x61-7A / DIGIT )          ; lowercase letters and digits
address    = "0x" 40HEXDIG                  ; a JMDT (Ethereum-style) account address
```

The issuer names how the account was introduced to the network. Issuers:

| Issuer | Meaning |
|---|---|
| `metamask` | Created by the JMDN node when the address first receives a transfer from any standard EVM wallet. The node writes the address in EIP-55 checksum form. |
| `superj` | Issued by the SuperJ application's identity registry for users who have completed SuperJ's verification. |

New issuers are added by amending this table.

Comparison: the `address` part is compared case-insensitively. Two DIDs with the same issuer and the same address, differing only in letter case, identify the same subject.

### Legacy identifiers

Accounts written by the genesis seed carry identifiers of the form `did:jmdn:<address>`, with the address in lowercase. These are legacy identifiers. They are resolved like `did:jmdt` identifiers but are not issued for new accounts.

## 3. Operations

### Create

There is no registration transaction. A JMDN node creates the DID record when an account first receives a transfer. The node's former `RegisterDID` gRPC call is retired and returns `Unimplemented`. SuperJ issues `did:jmdt:superj:` identifiers through its own registry contracts.

### Read (resolve)

Any JMDN node resolves a DID through its JSON-RPC method `jmdt_getDID(did)`, which returns the account the DID names (for example on `https://mainnetrpc.jmdt.io`), and through its `DIDService` gRPC interface:

- `GetDID(did)` returns whether the DID exists and, if so, the account's public key, creation and update times, balance, nonce, metadata and account type.
- `ListDIDs(limit, offset)` pages through known DIDs.
- `GetDIDStats()` returns the total number of DIDs.

Built and available: the Universal Resolver driver [`uni-resolver-driver-did-jmdt`](https://github.com/JupiterMetaLabs/uni-resolver-driver-did-jmdt) builds a DID document from `jmdt_getDID`. The document's verification method is the account's secp256k1 key, expressed as its address (`EcdsaSecp256k1RecoveryMethod2020`, `blockchainAccountId` in CAIP-10 form `eip155:7000700:<address>` on mainnet).

### Update

Not supported. The controlling key is the account's key and cannot be rotated.

### Deactivate

Not supported.

## 4. Security considerations

- Control of a DID is control of the account's private key. Losing the key loses the DID, since there is no key rotation or recovery.
- A `did:jmdt:metamask:` identifier says only that the address has received a transfer. It makes no claim about the person behind it.
- A `did:jmdt:superj:` identifier relies on SuperJ's verification process, not on the JMDT protocol.

## 5. Privacy considerations

- A DID is derived from a public address, so every transaction of that address is linked to the DID.
- The DID record holds no personal data. Applications that verify identity keep personal data off chain.

## 6. Not yet specified

This version does not specify DID documents with service endpoints, key rotation or verifiable credentials.
