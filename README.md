# pluck-mcp-x402-starter

A minimal, zero-dependency starter for building ecommerce / TikTok Shop agents
with [Pluck](https://plucklive.com) — MCP tools plus pay-per-call x402 APIs
on Base USDC.

Built as an open-source example for a Pluck Taskmarket bounty.

## MCP one-click install

```bash
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Or add it to your MCP config directly:

```json
{
  "mcpServers": {
    "pluck": {
      "type": "http",
      "url": "https://plucklive.com/api/mcp"
    }
  }
}
```

Pluck is listed in the MCP registry as `com.plucklive/pluck`.
See the developer docs at <https://plucklive.com/agents>.

## Quick start

Requires Node.js 18+ (uses the built-in `fetch`; no dependencies to install).

```bash
node examples/pluck-preview.mjs
# or
npm run demo
```

This calls Pluck's free preview endpoints and prints trimmed JSON.
Real output from a run on 2026-12-09 is saved in
[`examples/sample-output.json`](examples/sample-output.json).

To see the x402 paywall in action (no payment attempted):

```bash
bash examples/x402-challenge.sh
```

## Endpoints

Free preview endpoints (`/api/v1/*`) — no wallet, no API key, no payment.
Verified live on 2026-12-09 against `example.com`:

| Endpoint | What it does |
| --- | --- |
| `GET /api/v1/url-markdown?url=...` | Page title, description, price, headings, markdown, JSON-LD |
| `GET /api/v1/email-verify?email=...` | Syntax, MX records, deliverability verdict and score |
| `GET /api/v1/domain-intel?domain=...` | DNS, SPF/DMARC, HTTPS reachability, security score |
| `GET /api/v1/seo-meta-audit?url=...` | Title/description checks, Open Graph, llms.txt, fix list |

Paid x402 endpoints (`/api/x402/*`) — pay per call in Base USDC, typically
$0.002–$0.05 per call. Unpaid requests return HTTP 402 with the payment
challenge in the `Payment-Required` header.

| Endpoint | Price per call |
| --- | --- |
| `GET /api/x402/shopify-extract?url=...` | $0.005 (verified from the 402 challenge) |

## Sample output

```json
{
  "url-markdown": {
    "url": "https://example.com/",
    "title": "Example Domain",
    "markdown": "Example Domain \n \nThis domain is for use in documentation examples...",
    "wordCount": 27,
    "latencyMs": 50
  },
  "email-verify": {
    "email": "test@example.com",
    "validSyntax": true,
    "deliverableLikely": false,
    "verdict": "undeliverable_null_mx",
    "score": 5
  },
  "domain-intel": {
    "domain": "example.com",
    "httpsReachable": true,
    "httpStatus": 200,
    "dnsProvider": "Cloudflare",
    "securityScore": 100
  },
  "seo-meta-audit": {
    "url": "https://example.com/",
    "seoGeoScore": 0,
    "grade": "F",
    "h1Count": 0,
    "hasOpenGraph": false
  }
}
```

## Honest notes

- The free `/api/v1/*` preview endpoints need no wallet and no payment.
  Everything in `examples/pluck-preview.mjs` runs for free.
- The `/api/x402/*` endpoints are pay-per-call in Base USDC. An unpaid call
  returns HTTP 402 — see `examples/x402-challenge.sh`. This repo never calls
  a paid endpoint and never attempts an x402 payment.
- The paid tier adds deterministic structured extraction (e.g. Shopify
  product price, variants, stock, images) that the free preview endpoints
  do not return.

## Links

- Pluck: <https://plucklive.com>
- Developers / agents: <https://plucklive.com/agents>

## License

MIT — see [LICENSE](LICENSE).
