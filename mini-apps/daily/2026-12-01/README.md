# Watch-only Address Privacy Inspector
**Project:** AIVerse Wallet | **Date:** 2026-12-01 | **Status:** Proposal only; not implemented.

## Problem, audience, age
Adults (18+) who manually maintain public wallet addresses can lose labels, create duplicates or expose identifying labels in screenshots. The tool reviews a public-address notebook without wallet connection or blockchain data.

## Market evidence and competitors
Zerion promotes watch-only address tracking across 66 chains: https://zerion.io/crypto-wallet-tracker . CoinStats describes wallet-address and exchange portfolio tracking: https://coinstats.app/news/687c4b3d44f89f3fa31bd7703634c4b1ecfcf39fa45274737d73486d22d01b91_Crypto-Portfolio-Tracker-How-to-Choose-an-App/ . These show a crowded tracking category. Differentiation hypothesis: a minimal, local-only privacy hygiene tool, not live portfolio tracking.

## Value and UX flow
Value: “Review and clean your public-address notebook without connecting a wallet or sending addresses to a server.”
1. Privacy notice: public addresses only; never paste seed phrases or private keys.
2. Add/paste address list with network and user label.
3. Local review: duplicate strings, missing labels and unsupported basic formats.
4. Redacted preview for screenshots.
5. Explicit JSON/CSV export or clear-all action.

## MVP
Browser-only, no network requests; duplicate detection; label completeness; basic format checks only; redaction preview; explicit local export. No checksum/ownership validation, RPC, price feed, chain indexing, cloud sync, key generation, signing, custody, send/receive or AI.

## Architecture / data
Static HTML/CSS/JS module. No API or database in MVP. Do not persist by default; optional browser-local draft with clear control. If later persistence is added, keep it local and disclose that browser storage is not encrypted. Reuse existing validator only after reviewing its exact behavior.

## Monetization hypothesis
Free core; test a one-time €2–€4 export/template add-on only after interviews. Never monetize or transmit address data. Validate with 10–15 interviews before payment work.

## Cost, risks, timeline
3–5 developer days; static hosting; low marginal cost. Risks: confusing public address with secret, screenshot privacy leaks, users assuming live chain features. Earliest revenue hypothesis 4–8 weeks after validation, not guaranteed.

## Privacy / accessibility / metrics
No account or server storage; no analytics payload containing addresses; keyboard, screen reader, contrast, RTL and visible focus support. Metrics: activation, duplicate findings, export completion, 7-day return, privacy comprehension and paid intent.

## Sources
- https://zerion.io/crypto-wallet-tracker
- https://coinstats.app/news/687c4b3d44f89f3fa31bd7703634c4b1ecfcf39fa45274737d73486d22d01b91_Crypto-Portfolio-Tracker-How-to-Choose-an-App/

## Acceptance
Sample addresses can be reviewed and redacted locally; network inspection confirms no address upload. Parent README restrictions remain unchanged.
