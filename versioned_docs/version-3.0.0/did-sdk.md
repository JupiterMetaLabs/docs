---
id: did-sdk
title: DID SDK for dApps
sidebar_label: DID SDK for dApps
description: Add did:jmdt identifiers to a dApp in Python, Go or JavaScript. Create a wallet with its DID, build a DID from an existing wallet address, and look a DID up on a JMDT node, with tested code.
keywords: [did:jmdt SDK, JMDT DID SDK, DID generation, dApp identity, jmdt_getDID, Python DID, Go DID, JavaScript DID]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# DID SDK for dApps

Your dApp can give every user a `did:jmdt` identifier, with no registration call. The DID is the user's wallet address with a prefix, so your code builds it. A JMDN node writes its own record for the address when that address first receives JMDT.

The SDK is one small source file per language: copy it into your project. There is no package to install yet.

| Your dApp can | Your dApp can't |
|---|---|
| Create a wallet together with its DID, or restore one from its phrase | Register a DID on a node. The node's `RegisterDID` call is retired |
| Build the DID for an address the user already has | Make a DID with its own provider name resolve on a node |
| Look up a DID, or find the DID an address already has | Issue `did:jmdt:superj:` DIDs. Those belong to SuperJ |

## Choose the provider

A DID has the form `did:jmdt:<provider>:<address>`. The provider is the part that the [method specification](/docs/did-jmdt-method) calls the issuer: 1 to 32 lowercase letters and digits in this SDK.

**Use `metamask`.** It is the value a node writes for every new account, whichever wallet made it, so it is the only one that resolves for a new address. With any other provider you get a well-formed identifier that your own app can store and compare, but a node answers `null` for it, even after the address receives JMDT.

This applies to new `did:jmdt:superj:` DIDs too. SuperJ registers them in its own contract, which `jmdt_getDID` does not read today (checked 29 December 2026). A `superj` DID resolves only where the node already holds an account record with that DID.

## How it works

```mermaid
flowchart TD
    A["Wallet address"] --> B["Find DID on node"]
    B -->|record found| C["Use stored DID"]
    B -->|no record| D["Build metamask DID"]
    B -.->|RPC error| E["Retry later"]
    D --> F["First JMDT arrives"]
    F --> G["Node writes record"]
    G --> H["DID resolves"]
```

**For an address that already exists, look first, then build.** An address keeps the DID it was first given, and many existing accounts have a `superj` DID or a legacy `did:jmdn` one. A `metamask` DID for one of those never resolves. A wallet you have just created needs no lookup.

An RPC error is not the same as "no record". Retry it, and don't build a DID from it.

## Install

<Tabs groupId="language">
<TabItem value="python" label="Python">

```bash
pip install eth-account
```

The authors of `eth-account` mark its phrase features as unaudited, which is why the file has to switch them on.

Save this as `jmdt_did.py`:

```python title="jmdt_did.py"
import json
import re
import urllib.request
from dataclasses import dataclass, field

from eth_account import Account
from eth_keys import keys
from eth_utils import to_checksum_address

Account.enable_unaudited_hdwallet_features()

MAINNET_RPC = "https://mainnetrpc.jmdt.io"
TESTNET_RPC = "https://testnetrpc.jmdt.io"

PATH = "m/44'/60'/0'/0/0"
PHRASE = re.compile(r"[a-z]+( [a-z]+)*")
PROVIDER = re.compile(r"[a-z0-9]{1,32}")
ADDRESS = re.compile(r"0x[0-9a-fA-F]{40}")
DID = re.compile(r"did:(?:jmdt:([a-z0-9]+)|jmdn):(0x[0-9a-fA-F]{40})")


@dataclass(frozen=True)
class Wallet:
    """A wallet and its DID. repr() leaves out the two secrets."""

    did: str
    address: str
    public_key: str
    public_key_compressed: str
    derivation_path: str
    mnemonic: str = field(repr=False)
    private_key: str = field(repr=False)


def generate_wallet(provider, words=12):
    """Create a wallet from a new 12 or 24 word phrase, with its DID."""
    check_provider(provider)
    if words not in (12, 24):
        raise ValueError("words must be 12 or 24")
    _, mnemonic = Account.create_with_mnemonic(num_words=words)
    return wallet_from_mnemonic(mnemonic, provider)


def wallet_from_mnemonic(mnemonic, provider):
    """Return the same wallet for an existing BIP-39 English phrase."""
    check_provider(provider)
    account = None
    if isinstance(mnemonic, str) and PHRASE.fullmatch(mnemonic):
        try:
            account = Account.from_mnemonic(mnemonic, account_path=PATH)
        except Exception:
            pass
    if account is None:
        raise ValueError("invalid mnemonic")
    public_key = keys.PrivateKey(bytes(account.key)).public_key
    return Wallet(
        did=did_for_address(account.address, provider),
        address=account.address,
        public_key="0x04" + public_key.to_bytes().hex(),
        public_key_compressed="0x" + public_key.to_compressed_bytes().hex(),
        derivation_path=PATH,
        mnemonic=mnemonic,
        private_key="0x" + bytes(account.key).hex(),
    )


def seal_wallet(wallet, encrypt):
    """Return a storable dict. encrypt(bytes) is your own KMS-backed function."""
    return {
        "did": wallet.did,
        "address": wallet.address,
        "publicKey": wallet.public_key,
        "publicKeyCompressed": wallet.public_key_compressed,
        "derivationPath": wallet.derivation_path,
        "encryptedMnemonic": encrypt(wallet.mnemonic.encode()),
        "encryptedPrivateKey": encrypt(wallet.private_key.encode()),
    }


def check_provider(provider):
    if not isinstance(provider, str) or not PROVIDER.fullmatch(provider):
        raise ValueError("provider must be 1 to 32 lowercase letters or digits")


def checksum_address(address):
    """Return the EIP-55 form. Raise ValueError if the address is not valid."""
    if not isinstance(address, str) or not ADDRESS.fullmatch(address):
        raise ValueError("address must be 0x followed by 40 hex digits")
    digits = address[2:]
    checksummed = to_checksum_address(address.lower())
    one_case = digits in (digits.lower(), digits.upper())
    if not one_case and address != checksummed:
        raise ValueError("address checksum does not match: check for a typo")
    return checksummed


def did_for_address(address, provider):
    """Build the DID for a wallet address. No network call."""
    check_provider(provider)
    return f"did:jmdt:{provider}:{checksum_address(address)}"


def parse_did(did):
    """Split a DID into method, issuer and address. Raise ValueError if invalid."""
    match = DID.fullmatch(did) if isinstance(did, str) else None
    if not match:
        raise ValueError("expected did:jmdt:<issuer>:<address>")
    issuer, address = match.groups()
    return {
        "method": "jmdt" if issuer else "jmdn",
        "issuer": issuer,
        "address": to_checksum_address(address.lower()),
    }


def resolve_did(did, rpc_url=MAINNET_RPC):
    """Return the node's record for a DID, or None if no account has that DID."""
    parse_did(did)
    body = {"jsonrpc": "2.0", "id": 1, "method": "jmdt_getDID", "params": [did]}
    request = urllib.request.Request(
        rpc_url,
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "User-Agent": "jmdt-did"},
    )
    with urllib.request.urlopen(request, timeout=10) as response:
        reply = json.load(response)
    if reply.get("error"):
        raise RuntimeError("jmdt_getDID failed: " + reply["error"]["message"])
    return reply["result"]


def find_did(address, rpc_url=MAINNET_RPC):
    """Return the record an address already has, under any issuer, or None."""
    account = checksum_address(address)
    for prefix in ("did:jmdt:metamask:", "did:jmdt:superj:", "did:jmdn:"):
        record = resolve_did(prefix + account, rpc_url)
        if record:
            return record
    return None
```

</TabItem>
<TabItem value="go" label="Go">

```bash
go get github.com/ethereum/go-ethereum github.com/tyler-smith/go-bip39 github.com/tyler-smith/go-bip32
```

Save this as `jmdtdid/jmdtdid.go` in your module. The examples import it as `example.com/dapp/jmdtdid`, so change `example.com/dapp` to your own module path:

```go title="jmdtdid/jmdtdid.go"
// Package jmdtdid creates wallets with did:jmdt identifiers and looks DIDs up.
package jmdtdid

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/ethereum/go-ethereum/common"
	"github.com/ethereum/go-ethereum/common/hexutil"
	"github.com/ethereum/go-ethereum/crypto"
	"github.com/tyler-smith/go-bip32"
	"github.com/tyler-smith/go-bip39"
)

const (
	MainnetRPC = "https://mainnetrpc.jmdt.io"
	TestnetRPC = "https://testnetrpc.jmdt.io"

	derivationPath = "m/44'/60'/0'/0/0"
)

var (
	phraseRe   = regexp.MustCompile(`^[a-z]+( [a-z]+)*$`)
	providerRe = regexp.MustCompile(`^[a-z0-9]{1,32}$`)
	addressRe  = regexp.MustCompile(`^0x[0-9a-fA-F]{40}$`)
	didRe      = regexp.MustCompile(`^did:(?:jmdt:([a-z0-9]+)|jmdn):(0x[0-9a-fA-F]{40})$`)
	client     = &http.Client{Timeout: 10 * time.Second}
)

// Wallet is a wallet and its DID. Printing it or encoding it as JSON leaves out
// the two secrets.
type Wallet struct {
	DID                 string `json:"did"`
	Address             string `json:"address"`
	PublicKey           string `json:"publicKey"`
	PublicKeyCompressed string `json:"publicKeyCompressed"`
	DerivationPath      string `json:"derivationPath"`
	Mnemonic            string `json:"-"`
	PrivateKey          string `json:"-"`
}

func (w Wallet) String() string   { return w.DID }
func (w Wallet) GoString() string { return w.DID }

// SealedWallet is the form to store.
type SealedWallet struct {
	Wallet
	EncryptedMnemonic   []byte `json:"encryptedMnemonic"`
	EncryptedPrivateKey []byte `json:"encryptedPrivateKey"`
}

// Parts are the parts of a DID. Issuer is empty for a legacy did:jmdn.
type Parts struct{ Method, Issuer, Address string }

// Record is what a JMDN node returns for a DID.
type Record struct {
	DID         string `json:"did"`
	Address     string `json:"address"`
	AccountType string `json:"accountType"`
	Created     string `json:"created"`
	Updated     string `json:"updated"`
}

// GenerateWallet creates a wallet from a new 12 or 24 word phrase, with its DID.
func GenerateWallet(provider string, words int) (Wallet, error) {
	if err := checkProvider(provider); err != nil {
		return Wallet{}, err
	}
	if words != 12 && words != 24 {
		return Wallet{}, errors.New("words must be 12 or 24")
	}
	entropy, err := bip39.NewEntropy(words / 3 * 32)
	if err != nil {
		return Wallet{}, err
	}
	mnemonic, err := bip39.NewMnemonic(entropy)
	if err != nil {
		return Wallet{}, err
	}
	return WalletFromMnemonic(mnemonic, provider)
}

// WalletFromMnemonic returns the same wallet for an existing BIP-39 English
// phrase.
func WalletFromMnemonic(mnemonic, provider string) (Wallet, error) {
	if err := checkProvider(provider); err != nil {
		return Wallet{}, err
	}
	if !phraseRe.MatchString(mnemonic) {
		return Wallet{}, errors.New("invalid mnemonic")
	}
	seed, err := bip39.NewSeedWithErrorChecking(mnemonic, "")
	if err != nil {
		return Wallet{}, errors.New("invalid mnemonic")
	}
	node, err := bip32.NewMasterKey(seed)
	if err != nil {
		return Wallet{}, errors.New("key derivation failed")
	}
	const hard = bip32.FirstHardenedChild
	for _, index := range []uint32{hard + 44, hard + 60, hard, 0, 0} {
		if node, err = node.NewChildKey(index); err != nil {
			return Wallet{}, errors.New("key derivation failed")
		}
	}
	key, err := crypto.ToECDSA(node.Key)
	if err != nil {
		return Wallet{}, errors.New("key derivation failed")
	}
	address := crypto.PubkeyToAddress(key.PublicKey).Hex()
	return Wallet{
		DID:                 "did:jmdt:" + provider + ":" + address,
		Address:             address,
		PublicKey:           hexutil.Encode(crypto.FromECDSAPub(&key.PublicKey)),
		PublicKeyCompressed: hexutil.Encode(crypto.CompressPubkey(&key.PublicKey)),
		DerivationPath:      derivationPath,
		Mnemonic:            mnemonic,
		PrivateKey:          hexutil.Encode(crypto.FromECDSA(key)),
	}, nil
}

// Seal returns the form to store. encrypt is your own KMS-backed function.
func Seal(w Wallet, encrypt func([]byte) ([]byte, error)) (SealedWallet, error) {
	mnemonic, err := encrypt([]byte(w.Mnemonic))
	if err != nil {
		return SealedWallet{}, err
	}
	privateKey, err := encrypt([]byte(w.PrivateKey))
	if err != nil {
		return SealedWallet{}, err
	}
	w.Mnemonic, w.PrivateKey = "", ""
	return SealedWallet{w, mnemonic, privateKey}, nil
}

func checkProvider(provider string) error {
	if !providerRe.MatchString(provider) {
		return errors.New("provider must be 1 to 32 lowercase letters or digits")
	}
	return nil
}

// ChecksumAddress returns the EIP-55 form, or an error for an invalid address.
func ChecksumAddress(address string) (string, error) {
	if !addressRe.MatchString(address) {
		return "", errors.New("address must be 0x followed by 40 hex digits")
	}
	digits := address[2:]
	checksummed := common.HexToAddress(address).Hex()
	oneCase := digits == strings.ToLower(digits) || digits == strings.ToUpper(digits)
	if !oneCase && address != checksummed {
		return "", errors.New("address checksum does not match: check for a typo")
	}
	return checksummed, nil
}

// ForAddress builds the DID for a wallet address. It makes no network call.
func ForAddress(address, provider string) (string, error) {
	if err := checkProvider(provider); err != nil {
		return "", err
	}
	checksummed, err := ChecksumAddress(address)
	if err != nil {
		return "", err
	}
	return "did:jmdt:" + provider + ":" + checksummed, nil
}

// Parse splits a DID into method, issuer and address.
func Parse(did string) (Parts, error) {
	match := didRe.FindStringSubmatch(did)
	if match == nil {
		return Parts{}, errors.New("expected did:jmdt:<issuer>:<address>")
	}
	parts := Parts{Method: "jmdt", Issuer: match[1], Address: common.HexToAddress(match[2]).Hex()}
	if parts.Issuer == "" {
		parts.Method = "jmdn"
	}
	return parts, nil
}

// Resolve returns the node's record for a DID, or nil if no account has that DID.
func Resolve(ctx context.Context, rpcURL, did string) (*Record, error) {
	if _, err := Parse(did); err != nil {
		return nil, err
	}
	body, err := json.Marshal(map[string]any{
		"jsonrpc": "2.0", "id": 1, "method": "jmdt_getDID", "params": []string{did},
	})
	if err != nil {
		return nil, err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, rpcURL, bytes.NewReader(body))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/json")
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("RPC answered HTTP %d", resp.StatusCode)
	}
	var reply struct {
		Result *Record
		Error  *struct{ Message string }
	}
	if err := json.NewDecoder(resp.Body).Decode(&reply); err != nil {
		return nil, err
	}
	if reply.Error != nil {
		return nil, fmt.Errorf("jmdt_getDID failed: %s", reply.Error.Message)
	}
	return reply.Result, nil
}

// Find returns the record an address already has, under any issuer, or nil.
func Find(ctx context.Context, rpcURL, address string) (*Record, error) {
	account, err := ChecksumAddress(address)
	if err != nil {
		return nil, err
	}
	for _, prefix := range []string{"did:jmdt:metamask:", "did:jmdt:superj:", "did:jmdn:"} {
		record, err := Resolve(ctx, rpcURL, prefix+account)
		if err != nil || record != nil {
			return record, err
		}
	}
	return nil, nil
}
```

</TabItem>
<TabItem value="js" label="JavaScript">

```bash
npm install ethers
```

Save this as `jmdt-did.mjs` (Node.js 18 or later):

```js title="jmdt-did.mjs"
import { getAddress, HDNodeWallet, Mnemonic, randomBytes, SigningKey } from 'ethers';

export const MAINNET_RPC = 'https://mainnetrpc.jmdt.io';
export const TESTNET_RPC = 'https://testnetrpc.jmdt.io';

const PATH = "m/44'/60'/0'/0/0";
const PHRASE = /^[a-z]+( [a-z]+)*$/;
const PROVIDER = /^[a-z0-9]{1,32}$/;
const ADDRESS = /^0x[0-9a-fA-F]{40}$/;
const DID = /^did:(?:jmdt:([a-z0-9]+)|jmdn):(0x[0-9a-fA-F]{40})$/;

/** Create a wallet from a new 12 or 24 word phrase, with its DID. */
export function generateWallet(provider, { words = 12 } = {}) {
  checkProvider(provider);
  if (words !== 12 && words !== 24) throw new Error('words must be 12 or 24');
  const entropy = randomBytes(words === 12 ? 16 : 32);
  return walletFromMnemonic(Mnemonic.fromEntropy(entropy).phrase, provider);
}

/** Return the same wallet for an existing BIP-39 English phrase. */
export function walletFromMnemonic(mnemonic, provider) {
  checkProvider(provider);
  let node = null;
  if (typeof mnemonic === 'string' && PHRASE.test(mnemonic)) {
    try {
      node = HDNodeWallet.fromPhrase(mnemonic, '', PATH);
    } catch {}
  }
  if (!node) throw new Error('invalid mnemonic');
  const wallet = {
    did: didForAddress(node.address, provider),
    address: node.address,
    publicKey: new SigningKey(node.privateKey).publicKey,
    publicKeyCompressed: node.publicKey,
    derivationPath: PATH,
  };
  // Not enumerable: console.log and JSON.stringify leave the two secrets out.
  Object.defineProperty(wallet, 'mnemonic', { value: mnemonic });
  Object.defineProperty(wallet, 'privateKey', { value: node.privateKey });
  return wallet;
}

/** Return a storable object. encrypt(bytes) is your own KMS-backed function. */
export async function sealWallet(wallet, encrypt) {
  const bytes = (text) => new TextEncoder().encode(text);
  return {
    ...wallet,
    encryptedMnemonic: await encrypt(bytes(wallet.mnemonic)),
    encryptedPrivateKey: await encrypt(bytes(wallet.privateKey)),
  };
}

function checkProvider(provider) {
  if (typeof provider !== 'string' || !PROVIDER.test(provider)) {
    throw new Error('provider must be 1 to 32 lowercase letters or digits');
  }
}

/** Return the EIP-55 form. Throw if the address is not valid. */
export function checksumAddress(address) {
  if (typeof address !== 'string' || !ADDRESS.test(address)) {
    throw new Error('address must be 0x followed by 40 hex digits');
  }
  const digits = address.slice(2);
  const checksummed = getAddress(address.toLowerCase());
  const oneCase = digits === digits.toLowerCase() || digits === digits.toUpperCase();
  if (!oneCase && address !== checksummed) {
    throw new Error('address checksum does not match: check for a typo');
  }
  return checksummed;
}

/** Build the DID for a wallet address. No network call. */
export function didForAddress(address, provider) {
  checkProvider(provider);
  return `did:jmdt:${provider}:${checksumAddress(address)}`;
}

/** Split a DID into method, issuer and address. Throw if it is not valid. */
export function parseDid(did) {
  const match = typeof did === 'string' ? DID.exec(did) : null;
  if (!match) throw new Error('expected did:jmdt:<issuer>:<address>');
  const [, issuer = null, address] = match;
  return {
    method: issuer ? 'jmdt' : 'jmdn',
    issuer,
    address: getAddress(address.toLowerCase()),
  };
}

/** Return the node's record for a DID, or null if no account has that DID. */
export async function resolveDid(did, rpcUrl = MAINNET_RPC) {
  parseDid(did);
  const response = await fetch(rpcUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'jmdt_getDID', params: [did] }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`RPC answered HTTP ${response.status}`);
  const reply = await response.json();
  if (reply.error) throw new Error(`jmdt_getDID failed: ${reply.error.message}`);
  return reply.result;
}

/** Return the record an address already has, under any issuer, or null. */
export async function findDid(address, rpcUrl = MAINNET_RPC) {
  const account = checksumAddress(address);
  for (const prefix of ['did:jmdt:metamask:', 'did:jmdt:superj:', 'did:jmdn:']) {
    const record = await resolveDid(prefix + account, rpcUrl);
    if (record) return record;
  }
  return null;
}
```

</TabItem>
</Tabs>

## Get the DID of a connected wallet

Use this when the user brings their own wallet. Your server then holds no key. Run it on your server with the address the wallet gave you.

<Tabs groupId="language">
<TabItem value="python" label="Python">

```python title="connect.py"
from jmdt_did import did_for_address, find_did

address = "0x930bb547d78d08114732977e80763b2e145f0e39"

record = find_did(address)
did = record["did"] if record else did_for_address(address, "metamask")
print(did, "resolves:", "true" if record else "false")
```

</TabItem>
<TabItem value="go" label="Go">

```go title="main.go"
package main

import (
	"context"
	"fmt"
	"log"

	"example.com/dapp/jmdtdid"
)

func main() {
	address := "0x930bb547d78d08114732977e80763b2e145f0e39"

	record, err := jmdtdid.Find(context.Background(), jmdtdid.MainnetRPC, address)
	if err != nil {
		log.Fatal(err)
	}
	did, err := jmdtdid.ForAddress(address, "metamask")
	if err != nil {
		log.Fatal(err)
	}
	if record != nil {
		did = record.DID
	}
	fmt.Println(did, "resolves:", record != nil)
}
```

</TabItem>
<TabItem value="js" label="JavaScript">

```js title="connect.mjs"
import { didForAddress, findDid } from './jmdt-did.mjs';

const address = '0x930bb547d78d08114732977e80763b2e145f0e39';

const record = await findDid(address);
const did = record ? record.did : didForAddress(address, 'metamask');
console.log(did, 'resolves:', record !== null);
```

</TabItem>
</Tabs>

All three print:

```text
did:jmdt:metamask:0x930Bb547D78d08114732977e80763B2E145f0E39 resolves: true
```

:::note Browser code
Building a DID works in the browser. Looking one up on mainnet does not: the mainnet RPC sends no CORS headers (checked 29 December 2026), so browsers block the reply. Call `findDid` and `resolveDid` from your server.
:::

In the browser, get the address from the wallet and send it to your server:

```js title="browser.js"
const [address] = await window.ethereum.request({ method: 'eth_requestAccounts' });
await fetch('/api/did', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ address }),
});
```

## Create a wallet with its DID

Use this when your backend makes the wallet for the user. `generateWallet` creates a BIP-39 English phrase of 12 words (or 24), derives the key at the Ethereum path `m/44'/60'/0'/0/0`, and builds the DID from the checksummed address. `walletFromMnemonic` returns the same wallet for an existing phrase.

<Tabs groupId="language">
<TabItem value="python" label="Python">

```python title="create.py"
from jmdt_did import generate_wallet, seal_wallet


def create_user_wallet(encrypt, save):
    """encrypt and save are your own functions: KMS encryption and a database write."""
    wallet = generate_wallet("metamask")
    save(seal_wallet(wallet, encrypt))
    return {"did": wallet.did, "address": wallet.address}
```

</TabItem>
<TabItem value="go" label="Go">

```go title="users/wallet.go"
package users

import "example.com/dapp/jmdtdid"

// CreateWallet returns the user's DID and address. encrypt and save are your own
// functions: KMS encryption and a database write.
func CreateWallet(
	encrypt func([]byte) ([]byte, error),
	save func(jmdtdid.SealedWallet) error,
) (did, address string, err error) {
	wallet, err := jmdtdid.GenerateWallet("metamask", 12)
	if err != nil {
		return "", "", err
	}
	sealed, err := jmdtdid.Seal(wallet, encrypt)
	if err != nil {
		return "", "", err
	}
	if err := save(sealed); err != nil {
		return "", "", err
	}
	return wallet.DID, wallet.Address, nil
}
```

</TabItem>
<TabItem value="js" label="JavaScript">

```js title="create.mjs"
import { generateWallet, sealWallet } from './jmdt-did.mjs';

// encrypt and save are your own functions: KMS encryption and a database write.
export async function createUserWallet(encrypt, save) {
  const wallet = generateWallet('metamask');
  await save(await sealWallet(wallet, encrypt));
  return { did: wallet.did, address: wallet.address };
}
```

</TabItem>
</Tabs>

A wallet has these fields. Python uses snake_case names.

| Field | Format | Secret |
|---|---|---|
| `did` | `did:jmdt:<provider>:<address>` | No |
| `address` | EIP-55, 42 characters | No |
| `publicKey` | Uncompressed, `0x04` and 128 hex digits | No |
| `publicKeyCompressed` | `0x02` or `0x03` and 64 hex digits | No |
| `derivationPath` | `m/44'/60'/0'/0/0` | No |
| `mnemonic` | 12 or 24 words | **Yes** |
| `privateKey` | `0x` and 64 hex digits | **Yes** |

:::danger Keep the phrase and the private key on your server
- **Encrypt before you store.** `sealWallet` takes your own `encrypt` function. Use envelope encryption: AES-256-GCM with a data key that your KMS protects.
- **Never return either one through an API,** and never log them. Printing a wallet leaves both out, and so does JSON in Go and JavaScript. Reading the fields by name still gives them.
- **Drop the wallet object** as soon as it is sealed.
- **There is no recovery.** Whoever holds the phrase or the key controls the DID, and the key can't be rotated.
:::

## When the DID starts to resolve

A new DID resolves once a node has applied the block in which the address first receives JMDT, whatever the amount. Until then `jmdt_getDID` returns `null` for it. Receiving only an ERC-20 token does not create the record.

If your dApp sends that first transfer, take the gas limit from `eth_estimateGas` rather than fixing it at 21,000. JMDN has a rule, off by default, that asks for more gas when the recipient is new.

The same address has the same DID text on both networks, but each network keeps its own records. The RPC address you pass decides which one answers.

| Network | Chain ID | RPC |
|---|---|---|
| Mainnet | 7000700 | `https://mainnetrpc.jmdt.io` |
| Testnet | 8000800 | `https://testnetrpc.jmdt.io` |

## What a lookup returns

`resolveDid` and `findDid` call the node's `jmdt_getDID` method (JMDN v3.0.0-rc.1 or later) and return its record, or nothing when there is none:

| Field | Meaning |
|---|---|
| `did` | The DID as the node stored it. Keep this value |
| `address` | The account address in EIP-55 form |
| `accountType` | `did`, or `publickey` |
| `created`, `updated` | UTC times. Left out when the node has none |

To compare two DIDs, compare the method and issuer exactly and the address without case. Some stored DIDs have a lowercase address.

## Check your copy

The three versions give the same answer for the same input:

| `didForAddress(input, 'metamask')` | Result |
|---|---|
| `0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed` | `did:jmdt:metamask:0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed` |
| `0x5AAEB6053F3E94C9B9A09F33669435E7EF1BEAED` | `did:jmdt:metamask:0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed` |
| `0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAeD` (wrong checksum) | Error |
| `0x5aaeb6053f3e94c9b9a09f33669435e7ef1bea` (too short) | Error |
| `5aaeb6053f3e94c9b9a09f33669435e7ef1beaed` (no `0x`) | Error |

`walletFromMnemonic` with the public test phrase `test test test test test test test test test test test junk` and the provider `metamask` gives `did:jmdt:metamask:0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`. Never send funds to that address: everyone has its key.

## A DID is not a login

Addresses are public, so anyone can send you someone else's DID. Before you sign a user in, have the wallet sign a fresh message ([Sign-In with Ethereum, EIP-4361](https://eips.ethereum.org/EIPS/eip-4361)) and check that the signer is the address in the DID.

A `metamask` DID says nothing about the person behind it. It also links to every transaction of that address, so store it with the same care as the address.

## Related

- [Decentralised identity](/docs/did)
- [`did:jmdt` method specification](/docs/did-jmdt-method)
- [JSON-RPC reference](/docs/gETH)
