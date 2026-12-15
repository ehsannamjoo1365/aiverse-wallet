# AIVerse Wallet — Read-only Zerion API

This Worker is a server-side proxy for **read-only** Zerion portfolio data. It never signs or broadcasts transactions and has no endpoints for transfers, withdrawals, swaps, approvals, or key management.

## Supported address families in this adapter

- EVM-compatible addresses (Ethereum and EVM networks supported by Zerion)
- Solana addresses

This adapter does **not** provide BTC, BCH, XRP Ledger, or Cardano data. Those networks require separate data providers/adapters and must not be reported as connected through Zerion.

## Deploy on Cloudflare Workers (Free plan)

1. Create a new Worker named `aiverse-wallet-readonly-api`; do not reuse the unrelated `esi3729` Worker.
2. Deploy the contents of `worker.js`.
3. In Worker Settings → Variables and Secrets, add:
   - Secret: `ZERION_API_KEY` (enter the Zerion key directly in Cloudflare; never commit it or send it in chat).
   - Variable: `ALLOWED_ORIGIN` (the exact HTTPS origin serving the AIVerse Wallet frontend, with no path or trailing slash).
4. Deploy again after setting the secret and origin.
5. Verify `GET /health` returns `{"status":"ok","mode":"read-only"}`.
6. Verify `GET /api/portfolio?address=<EVM-or-Solana-address>` returns a Zerion response. Do not use a private key or seed phrase.

## Endpoints

- `GET /health` — health check; does not disclose whether a secret exists.
- `GET /api/portfolio?address=...` — portfolio overview in USD.
- `GET /api/positions?address=...` — token and position details in USD.

Browser requests are restricted to the exact `ALLOWED_ORIGIN`. Responses are not cached. The Zerion API key is used only server-side via HTTP Basic authentication.

## Important limitations

- The frontend has not yet been connected to this Worker. This folder is the backend integration source, not proof of a deployed API.
- Configure `ZERION_API_KEY` as a Cloudflare Secret, never as a plain text variable, repository file, URL parameter, or browser setting.
- Set `ALLOWED_ORIGIN` only after the final frontend origin is known.
- This Worker currently validates address shape, not blockchain checksum or ownership.
- Add provider-specific adapters for BTC, BCH, XRP, and ADA before claiming full multi-chain coverage.
- Apply Cloudflare rate limiting and monitor Zerion quota before public launch. The Worker itself does not implement durable per-user rate limiting or authentication; do not expose it as a public multi-user finance service until those controls are added.
- The Zerion Developer plan is documented as free to start with 2,000 requests/day and a 3 requests/second limit; check the live dashboard for current terms and quota.
