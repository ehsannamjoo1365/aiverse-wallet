# AIVerse Wallet — Multi-chain Read-only Connectivity Design

Date: 2026-12-15
Status: architecture proposal; no live chain integration has been deployed or tested.

## Product boundary

AIVerse Wallet remains a **watch-only public-address monitor**, not a signing wallet.
It may read public blockchain data for addresses explicitly entered by the user:
- balances and token holdings where supported;
- native-asset and token transfer history where supported;
- transaction status and timestamps;
- optional price valuation only when a separately validated free data source is available.

It must never request, import, store, derive, or transmit private keys, seed phrases, wallet passwords, exchange credentials, or signing permissions. No wallet-connect flow, transaction construction, signing, sending, custody, deposits, withdrawals, or swaps.

The current browser app is a local address-book prototype. Existing network labels in the UI are not evidence of live chain support.

## Networks in the current address book

| Network | Address family | Proposed read-only adapter | Initial status |
|---|---|---|---|
| Bitcoin (BTC) | UTXO | BTC explorer / Esplora-compatible API; verify endpoint, rate limits and terms | Not connected |
| Bitcoin Cash (BCH) | UTXO | BCH-specific public node/explorer API; do not assume BTC Esplora compatibility | Not connected |
| XRP Ledger (XRP) | Account ledger | Public XRPL JSON-RPC/WebSocket methods such as account_info and account_tx | Not connected |
| Cardano (ADA) | UTXO/eUTXO | Koios or another documented Cardano read API; verify free quota and endpoint coverage | Not connected |
| TRON (TRX/TRC-20) | Account / TVM | TRON-compatible read API; verify API-key requirements, rate limits and token endpoints | Not connected |
| Ethereum (ETH/ERC-20) | EVM | Zerion candidate for normalized portfolio data; validate chain IDs and endpoint support | Not connected |
| BNB Smart Chain (BNB/BEP-20) | EVM | Zerion candidate or public BSC JSON-RPC for native data; validate token indexing | Not connected |
| Solana (SOL/SPL) | Account / programs | Zerion candidate for normalized portfolio data or Solana JSON-RPC; validate token-account coverage | Not connected |

Do not mark any network as supported until an integration test has passed for that exact network and endpoint. If a provider does not support a network, display **Not monitored by current provider**, never a zero balance.

## Architecture

1. **Browser UI**: address entry, labels, tags/memos, network selector, read-only portfolio display. It never contains provider secrets.
2. **API gateway / server adapter**: a Cloudflare Worker is the preferred low-cost candidate, subject to checking current free limits and account eligibility. If not available at zero cost, keep the app in local-only mode.
3. **Provider adapters**: one interface per network/provider family. Avoid binding the product to a single aggregator.
4. **Normalizer**: convert provider responses into a stable internal schema while preserving raw units and decimals.
5. **Cache and request control**: cache by network + normalized public address + endpoint; deduplicate concurrent requests; apply strict per-address and global quotas.
6. **UI freshness and errors**: every value carries provider, network, retrieved_at, data age, and status (fresh/stale/partial/unavailable/error).
7. **Audit and privacy**: do not log full addresses by default; redact or hash identifiers in operational logs where practical. Never log API keys or user secrets.

## Provider interface (conceptual)

Each adapter should implement:
- validateAddress(address) — network-specific checksum/format validation;
- getNativeBalance(address);
- getTokenBalances(address) — only if supported and complete enough to label;
- getTransactions(address, cursor);
- getTransactionStatus(txid);
- getHealth().

Return typed results with:
- network, address, provider, retrievedAt;
- status: ok | partial | stale | unsupported | rate_limited | provider_error;
- amountRaw, decimals, symbol (where relevant);
- pagination cursor and source reference;
- warnings and missing fields.

Never coerce missing, unsupported, or failed values to numeric zero.

## Zerion decision

Zerion is the selected provider candidate for the first evaluation, and the user reports that an API key has been created. The key has **not** been supplied to this repository and must not be pasted into chat, source code, issues, or browser bundles.

Before wiring it:
- verify current account tier, exact chain list, endpoint coverage, quota and commercial-use terms;
- verify whether portfolio, token, transaction and price endpoints are included in the free quota;
- confirm that use remains within the user's zero-cost rule;
- store the key only as a server-side secret named ZERION_API_KEY after a server runtime exists;
- do not create paid usage, overages, or automatic upgrades.

The current static GitHub Pages app cannot safely use a server-only secret by itself. No production Zerion call should be made from browser JavaScript.

## Free-first fallback policy

- Prefer public read-only node APIs or free tiers with clearly documented quotas and no payment requirement.
- Do not depend on a free trial, expiring credits, or a payment card that may trigger charges.
- If a free quota is exhausted, return rate_limited/unavailable, pause refreshes, and preserve local address-book functionality.
- No paid fallback, auto-upgrade, overage, or billing activation.
- Recheck official terms and quotas before enabling any provider; do not assume published limits remain unchanged.

## Validation and acceptance tests

For each network separately:
1. Confirm address format and checksum where applicable.
2. Query a known public test address with no secrets exposed.
3. Compare native balance and at least one transaction against an independent block explorer/node.
4. Verify token balances and decimals where applicable.
5. Test empty history, unsupported address, malformed address, provider timeout, HTTP error, rate limit, stale cache, pagination and duplicate events.
6. Verify no false zero on missing or unsupported data.
7. Inspect built browser assets to prove no API key is present.
8. Confirm the app remains usable in local-only mode if every external provider is unavailable.

## Release gates

- No deploy or merge to main as part of this design-only change.
- No paid service, paid API plan, billing activation, or automatic upgrade.
- No production API key is stored in GitHub or committed files.
- Do not claim a chain is live until its tests pass and runtime evidence is recorded.
- Any later signing or transaction feature is explicitly out of scope and would require a separate product/security decision.

## Current verified state

- AIVerse Wallet UI supports address-book labels for BTC, BCH, XRP, ADA, TRON, Ethereum, BNB Smart Chain and Solana.
- Current app is a static UI prototype; on-chain balance and transaction retrieval are not implemented.
- PR #5 remains open and unmerged.
- This document is an architecture plan, not proof of live blockchain connectivity.
