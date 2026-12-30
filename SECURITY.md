# Security Policy

## Current security status

AIVerse Wallet is a Persian-first, watch-only UI prototype. It is a demonstration interface only and is not suitable for storing, receiving, or sending real cryptocurrency. The dashboard does not fetch live balances and shows that blockchain connectivity is inactive. The app does not generate or store private keys, manage seed phrases, sign transactions, or broadcast transactions.

## Do not submit secrets

Never open an issue or pull request that contains private keys, seed or recovery phrases, wallet backups, passwords, API tokens, or personal financial information. Redact any such material before sharing it.

## Reporting a vulnerability

Please do not publish exploitable vulnerability details in a public issue. Report them privately to the repository owner through GitHub's private vulnerability reporting (Security, then Report a vulnerability).

## Release requirement: independent audit gate

No release may be described as safe for real funds until the wallet's cryptographic design, key lifecycle, signing flow, transaction construction, network integrations, recovery process, and threat model have been independently reviewed, tested, and audited. Until then, the project must remain a watch-only, non-custodial prototype.
