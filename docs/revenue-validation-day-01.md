# AIVerse Wallet — Revenue Validation (Day 01)

## Product boundary

AIVerse Wallet is a watch-only public-address organizer prototype. It currently stores public addresses, labels, and optional tags/memos in the current browser. It performs basic format checks only. It does not fetch blockchain balances or transaction history, verify address checksums, or provide live alerts.

This project must not claim or implement private-key or seed handling, transaction signing, custody, asset transfers, deposits, or withdrawals.

## Day 01 action: validate paid demand before building integrations

**Goal:** obtain evidence that users will pay for read-only wallet monitoring and reporting before adding recurring infrastructure costs.

1. Interview 10 self-custody users, analysts, or small crypto teams who monitor multiple public addresses.
2. Show a clickable concept for a read-only watchlist with address labels, portfolio snapshots, exportable reports, and configurable activity/price alerts.
3. Ask each participant to rank these paid outcomes: scheduled portfolio PDF/CSV reports; multi-address watchlists; alert rules and delivery; team/shared watchlists.
4. Ask for a concrete willingness-to-pay range and whether they would join a paid pilot. Do not collect seed phrases, private keys, exchange credentials, or wallet connection permissions.
5. Record conversion evidence: interviews completed, qualified leads, pilot commitments, and stated monthly budget.

**Pass condition:** at least 3 qualified pilot commitments from 10 interviews, with a specific paid feature and monthly price range recorded. If this is not met, revise the offer before building.

## Competitor evidence (research snapshot: 2026-12-15)

- CoinStats markets wallet/address portfolio tracking, analytics, custom alerts, and paid Premium options.
- Zerion advertises unlimited watch-only addresses and cross-chain portfolio insights.
- Octav is described in current market coverage as read-only, with paid tiers adding history, snapshots, and reporting.
- CoinTracking differentiates with extensive portfolio and tax reports.

These products validate category demand, not demand for AIVerse Wallet. Do not copy claims about chain coverage, live balances, alerts, or reports until implemented and tested.

## Lowest-cost product sequence

1. Validate willingness to pay with a manual concierge pilot using user-supplied public addresses only.
2. Build local-first watchlist export/import and a clear privacy disclosure.
3. Add a read-only data provider only after comparing API cost, coverage, rate limits, terms, and data retention.
4. Offer paid scheduled reports/alert quotas only after reliability and delivery tests.
5. Keep payment processing separate from wallet functionality; no custody or asset movement.

## Landing page and SEO acceptance criteria

- H1: "Watch-only crypto address tracker"
- Explain above the fold: "Organize public wallet addresses. No private keys. No custody. No transaction signing."
- Separate current functionality from planned features; do not imply live blockchain data or working alerts.
- Add a concise FAQ covering local browser storage, supported address formats, checksum limitations, and the absence of live on-chain data.
- Add a pilot waitlist CTA with an explicit privacy notice; measure unique visits, CTA clicks, qualified sign-ups, and pilot conversions.
- Add unique title/meta description, canonical URL, Open Graph metadata, and valid SoftwareApplication structured data only for features that actually exist.

## Current limitations and release gate

The current README states that addresses are stored locally in browser local storage and are not encrypted or synced. Format checks do not prove ownership or query a blockchain. GitHub Pages deployment is static and cannot safely hold private API credentials. Do not enable a paid provider, collect sensitive credentials, or deploy new functionality as part of this validation step.

## Daily evidence log

- Date: 2026-12-15
- Step: Day 01 — paid-demand validation
- Status: documentation proposal only; interviews and paid demand not yet verified
- Success metrics: 10 interviews; 3 qualified pilot commitments; stated feature/price; landing CTA conversion
