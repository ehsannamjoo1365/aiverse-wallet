const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
};

function json(body, status = 200, origin = null) {
  const headers = new Headers(JSON_HEADERS);
  if (origin) {
    headers.set("access-control-allow-origin", origin);
    headers.set("access-control-allow-methods", "GET, OPTIONS");
    headers.set("access-control-allow-headers", "Content-Type");
    headers.set("vary", "Origin");
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function validAddress(address, family) {
  if (family === "evm") return /^0x[a-fA-F0-9]{40}$/.test(address);
  if (family === "solana") return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address);
  return false;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const requestOrigin = request.headers.get("Origin");
    const allowedOrigin = env.APP_ORIGIN || "";

    if (request.method === "OPTIONS") {
      if (!requestOrigin || requestOrigin !== allowedOrigin) {
        return new Response(null, { status: 403 });
      }
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": allowedOrigin,
          "access-control-allow-methods": "GET, OPTIONS",
          "access-control-allow-headers": "Content-Type",
          "access-control-max-age": "600",
          "vary": "Origin",
        },
      });
    }

    if (url.pathname === "/health" && request.method === "GET") {
      return json({
        service: "aiverse-wallet-api",
        status: "ok",
        mode: "watch-only",
        provider: env.ZERION_API_KEY ? "configured" : "missing",
        app_origin_configured: Boolean(allowedOrigin),
      });
    }

    if (url.pathname !== "/v1/portfolio" || request.method !== "GET") {
      return json({ error: "not_found" }, 404);
    }

    if (!requestOrigin || !allowedOrigin || requestOrigin !== allowedOrigin) {
      return json({ error: "origin_not_allowed" }, 403);
    }

    if (!env.ZERION_API_KEY) {
      return json({ error: "provider_not_configured" }, 503, allowedOrigin);
    }

    const address = (url.searchParams.get("address") || "").trim();
    const family = (url.searchParams.get("family") || "").trim().toLowerCase();

    if (!validAddress(address, family)) {
      return json({ error: "invalid_address_or_unsupported_family" }, 400, allowedOrigin);
    }

    try {
      const authorization = "Basic " + btoa(env.ZERION_API_KEY + ":");
      const upstream = await fetch(
        "https://api.zerion.io/v1/wallets/" + encodeURIComponent(address) + "/portfolio",
        {
          method: "GET",
          headers: {
            accept: "application/json",
            authorization,
          },
        },
      );

      if (upstream.status === 429) {
        return json({ error: "provider_rate_limited", provider: "zerion" }, 503, allowedOrigin);
      }
      if (upstream.status === 401 || upstream.status === 403) {
        return json({ error: "provider_auth_error", provider: "zerion" }, 502, allowedOrigin);
      }
      if (!upstream.ok) {
        return json({ error: "provider_error", provider: "zerion", provider_status: upstream.status }, 502, allowedOrigin);
      }

      const data = await upstream.json();
      return json({
        status: "ok",
        provider: "zerion",
        family,
        retrieved_at: new Date().toISOString(),
        data,
      }, 200, allowedOrigin);
    } catch {
      return json({ error: "upstream_unavailable", provider: "zerion" }, 502, allowedOrigin);
    }
  },
};
