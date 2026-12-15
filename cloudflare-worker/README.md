# AIVerse Wallet — Cloudflare read-only API

This Worker is a separate backend for AIVerse Wallet. It must not share resources with Telegram Hub.

## Current scope

- `GET /health`: reports Worker health and whether the server-side Zerion secret is configured.
- `GET /v1/portfolio?family=evm&address=0x...`: reads a wallet portfolio from Zerion for an EVM address.
- `GET /v1/portfolio?family=solana&address=...`: reads a wallet portfolio from Zerion for a Solana address.
- No private keys, seed phrases, wallet connection, signing, custody, transfers, deposits, or withdrawals.
- Unsupported families (BTC, BCH, XRP, ADA, TRON) are rejected by this initial Zerion adapter rather than shown as zero.

## Required Cloudflare configuration

1. Deploy this Worker as `aiverse-wallet-api` on the Free plan.
2. Add `ZERION_API_KEY` as a **Secret** under Worker Settings → Variables and Secrets. Never put it in GitHub, source code, browser code, or chat.
3. Set `APP_ORIGIN` to the exact deployed frontend origin (scheme + hostname only).
4. Verify `GET /health` returns `status: "ok"` and `provider: "configured"`.
5. Test one controlled public address against Zerion and an independent explorer before marking any network connected.

## Security note

The origin check and CORS policy are browser-origin controls, not user authentication; non-browser clients can spoof an Origin header. Do not treat this endpoint as a private-user API or expose sensitive wallet metadata through it. Add authenticated access and robust rate limiting before public multi-user release.

## Deploy

From this directory, with Wrangler authenticated to the correct Cloudflare account:

```sh
npx wrangler deploy
npx wrangler secret put ZERION_API_KEY
```

Do not run these commands against any other Worker. Never pass the secret as a command-line argument or commit it.
