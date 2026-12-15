# AIVerse Wallet — Provider Selection (Day 02)

## Decision

Do not purchase an API plan or add a production integration yet. Run a small, read-only proof of concept against a free developer tier only after the account owner creates the provider account and reviews its current terms.

**First provider to evaluate: Zerion API Developer tier.** Its official API page currently advertises a $0 Developer tier with 2,000 requests/day and a 3 requests/second limit. The same page states that DeFi Positions, Wallet Portfolio Chart, and Wallet P&L endpoints are limited to 25% of every plan quota and are not covered by overages. Confirm endpoint eligibility, commercial-use rights, retention, attribution, and rate-limit details in the provider dashboard/terms before using it with external users.

**Secondary technical fallback: Alchemy Free.** Its official pricing page currently advertises 30 million compute units/month, 15 requests/second, and up to 5 apps and 5 webhooks. Alchemy is infrastructure/data API rather than a turnkey normalized multi-chain portfolio product; balances, transfers, token prices, chain coverage, and calculations must be verified endpoint-by-endpoint. Do not treat this tier as a substitute for complete portfolio analytics.

## Current scope and chain gap

The prototype's address-format helper lists BTC, BCH, XRP, ADA, TRON, Ethereum, BNB Smart Chain, and Solana. This is not proof of on-chain integration.

Zerion's API landing page currently describes normalized EVM and Solana data. Therefore, do not claim that a Zerion proof of concept covers BTC, BCH, XRP, ADA, or TRON unless the exact endpoints and networks are confirmed in current documentation and tested. Keep unsupported networks visibly marked as not monitored.

## Cost comparison (published list prices checked 2026-12-15)

| Provider | Entry tier | What it is useful for | Important limitation |
|---|---:|---|---|
| Zerion API | $0 Developer; 2,000 requests/day; 3 RPS | Normalized wallet portfolio, positions and transaction data across supported EVM/Solana networks | Analytics endpoints share a 25% quota cap; verify commercial terms and exact chain coverage |
| Alchemy | $0 Free; 30M CU/month; 15 RPS; 5 webhooks | RPC/data access and event/webhook prototype for supported chains | Not a complete normalized PnL/reporting product; calculate/validate costs by method |
| Moralis | $149/month Starter API plan | Decoded wallet, token, NFT, DeFi and blockchain APIs; Streams | Too expensive before validated paid demand |

Prices and quotas can change. Recheck official pricing and terms before any commitment.

## Safe validation architecture

1. Keep the existing browser-only prototype working without any provider key.
2. Build an isolated server-side adapter only after a provider is selected. Never put provider secrets in browser JavaScript or Git.
3. Accept public addresses only. Never request wallet connection, private keys, seed phrases, exchange credentials, signing permissions, or custody.
4. Label data with provider, network, retrieval time, freshness, and partial/error state.
5. Cache results and deduplicate requests; enforce per-user quotas and a hard spending cap before any paid usage.
6. Treat webhook events as untrusted until signatures are verified; deduplicate events and handle chain reorganizations where supported.
7. For the initial commercial pilot, sell a clearly labeled manual/concierge report using public addresses only, with explicit limitations and no promise of live monitoring.

## Day 02 action

Prepare a local-only proof-of-concept checklist and compare one supported EVM address plus one Solana address against an independent block explorer. Do not deploy, subscribe, create a paid account, or expose a key. The account owner must authorize any provider account creation and key provisioning.

## Acceptance criteria

- Exact endpoint and chain support documented for each test address.
- Values and timestamps cross-checked against an independent explorer.
- Unsupported networks clearly shown as unavailable, not zero.
- API key remains server-side and absent from repository history and browser bundles.
- Rate-limit, timeout, provider-error, stale-data, and missing-data states tested.
- No recurring cost or paid activation without explicit approval.

## Evidence sources

- Zerion API pricing and coverage: https://zerion.io/api
- Alchemy pricing: https://www.alchemy.com/pricing
- Alchemy free-tier quotas: https://support.alchemy.com/articles/5827006872-what-is-included-in-the-free-tier
- Moralis pricing: https://moralis.com/pricing/

## Daily evidence log

- Date: 2026-12-15
- Step: Day 02 — select lowest-cost read-only data provider for a proof of concept
- Status: provider shortlist and architecture decision documented; no provider account created, no API key issued, no integration tested, no payment made
