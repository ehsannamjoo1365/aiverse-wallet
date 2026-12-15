const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store, max-age=0",
  "x-content-type-options": "nosniff",
};

function json(data, status, corsHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...JSON_HEADERS, ...corsHeaders },
  });
}

function corsFor(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = env.ALLOWED_ORIGIN;
  if (!origin) return {};
  if (!allowed || origin !== allowed) return null;
  return {
    "access-control-allow-origin": allowed,
    "access-control-allow-methods": "GET, OPTIONS",
    "access-control-allow-headers": "content-type",
    "access-control-max-age": "86400",
    "vary": "Origin",
  };
}

function isEvmAddress(value) {
  return /^0x[0-9a-fA-F]{40}$/.test(value);
}

function isSolanaAddress(value) {
  return value.length >= 32 && value.length <= 44 &&
    /^[1-9A-HJ-NP-Za-km-z]+$/.test(value);
}

function validAddress(value) {
  return typeof value === "string" && (isEvmAddress(value) || isSolanaAddress(value));
}

export default {
  async fetch(request, env) {
    const cors = corsFor(request, env);
    if (cors === null) return json({ error: "origin_not_allowed" }, 403);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors || {} });
    }
    if (request.method !== "GET") {
      return json({ error: "method_not_allowed" }, 405, cors || {});
    }

    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return json({ status: "ok", mode: "read-only" }, 200, cors || {});
    }

    const endpoint = url.pathname === "/api/portfolio"
      ? "portfolio"
      : url.pathname === "/api/positions"
        ? "positions"
        : null;
    if (!endpoint) return json({ error: "not_found" }, 404, cors || {});

    const address = (url.searchParams.get("address") || "").trim();
    if (!validAddress(address)) {
      return json({
        error: "invalid_address",
        supported_address_types: ["EVM", "Solana"],
      }, 400, cors || {});
    }
    if (!env.ZERION_API_KEY) {
      return json({ error: "provider_not_configured" }, 503, cors || {});
    }

    const upstreamUrl = new URL(
      `https://api.zerion.io/v1/wallets/${encodeURIComponent(address)}/${endpoint === "positions" ? "positions/" : "portfolio"}`
    );
    upstreamUrl.searchParams.set("currency", "usd");

    const authorization = "Basic " + btoa(env.ZERION_API_KEY + ":");
    let upstream;
    try {
      upstream = await fetch(upstreamUrl, {
        method: "GET",
        headers: {
          "accept": "application/json",
          "authorization": authorization,
        },
        signal: AbortSignal.timeout(10000),
      });
    } catch (_) {
      return json({ error: "provider_unavailable" }, 502, cors || {});
    }

    const body = await upstream.text();
    if (!upstream.ok) {
      return json({
        error: upstream.status === 429 ? "provider_rate_limited" : "provider_request_failed",
        provider_status: upstream.status,
      }, upstream.status === 429 ? 429 : 502, cors || {});
    }

    let payload;
    try {
      payload = JSON.parse(body);
    } catch (_) {
      return json({ error: "invalid_provider_response" }, 502, cors || {});
    }

    return json(payload, 200, cors || {});
  },
};
