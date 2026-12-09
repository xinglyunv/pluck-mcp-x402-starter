// pluck-preview.mjs — calls Pluck's FREE /api/v1/* preview endpoints.
// No wallet, no payment, no API key needed. Uses only Node's built-in fetch.
// Run: node examples/pluck-preview.mjs
// Targets are public demo pages (example.com), so nothing here is made up.

const BASE = "https://plucklive.com/api/v1";

const calls = [
  {
    name: "url-markdown",
    url: `${BASE}/url-markdown?url=${encodeURIComponent("https://example.com")}`,
  },
  {
    name: "email-verify",
    url: `${BASE}/email-verify?email=${encodeURIComponent("test@example.com")}`,
  },
  {
    name: "domain-intel",
    url: `${BASE}/domain-intel?domain=example.com`,
  },
  {
    name: "seo-meta-audit",
    url: `${BASE}/seo-meta-audit?url=${encodeURIComponent("https://example.com")}`,
  },
];

const out = {};

for (const call of calls) {
  try {
    const res = await fetch(call.url, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) {
      out[call.name] = { error: `HTTP ${res.status}` };
      continue;
    }
    const data = await res.json();
    // Trim only the long free-text fields; keep every real value intact.
    if (call.name === "url-markdown" && typeof data.markdown === "string") {
      data.markdown = data.markdown.slice(0, 300);
    }
    out[call.name] = data;
  } catch (err) {
    out[call.name] = { error: String(err) };
  }
}

console.log(JSON.stringify(out, null, 2));
