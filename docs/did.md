---
id: did
title: Decentralised Identity
sidebar_label: Decentralized Identity
description: Every JMDT account has a decentralised identifier of the form did:jmdt:<issuer>:<address>. How identifiers are created and looked up, what they do and do not carry, and where identity verification happens.
keywords: [Decentralized Identity, DID, did:jmdt, W3C DID, JMDT DID, blockchain identity, SuperJ]
---

# Decentralised Identity (DID)

Every JMDT account has a decentralised identifier (DID) derived from its Ethereum-style address. — **LIVE**

```
did:jmdt:<issuer>:<address>
```

The **issuer** names how the account was introduced:

| Issuer | Meaning |
|---|---|
| `metamask` | Accounts created by an ordinary wallet transfer |
| `superj` | Accounts registered through the SuperJ application |

Accounts seeded at genesis carry legacy identifiers of the form `did:jmdn:<address>`.

## How a DID is created

A node creates the DID record **when an account first receives a transfer**. There is no separate registration transaction, and the node's former registration call is retired.

## Looking up a DID

Each node exposes a gRPC DID service for looking up a DID by identifier or address, listing DIDs and reporting statistics. See the [DID module reference](/docs/did-module).

## What a DID is and is not

- The identifier is a **pseudonymous handle bound to a key pair**.
- It does **not** by itself carry personal data or credentials.
- **Identity verification** — establishing that an account belongs to a unique, real person — is performed today by applications such as SuperJ, which keep their own registry contracts. It is not performed by the protocol.
- **Update and deactivation are not supported today.**

## The `did:jmdt` method

The `did:jmdt` method is registered with the W3C. The [method specification](/docs/did-jmdt-method) defines the syntax, the issuers, how identifiers are created and resolved, and their security and privacy properties.

## Add DIDs to your dApp

The [DID SDK for dApps](/docs/did-sdk) has tested Python, Go and JavaScript code that creates a wallet with its DID, builds a DID from a wallet address and looks a DID up on a node.

## Related

- [`did:jmdt` method specification](/docs/did-jmdt-method)
- [DID module reference](/docs/did-module)
- [Applications & ecosystem](/docs/use-cases)
