// Static site Worker for the public GWG product demo. Every request is served
// from the uploaded build output (SPA fallback is configured by the manifest),
// with the baseline hardening headers. Two API routes exist: the demo request
// endpoint stores a work email, company, role family and optional note in D1 so
// a GWG lead can reply (it never receives learner data), and the read-only
// build walkthrough endpoint returns a small curated payload so the demo can
// show how companies build on GWG. The walkthrough reads no database, accepts
// no free text and answers only GET for five fixed tracks.
import { walkthroughPayload } from "./shared/buildWalkthrough.js";

const SECURITY_HEADERS = {
  "content-security-policy": [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "media-src 'self' blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; "),
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
};

// 101/204/205/304 responses must not carry a body.
const NULL_BODY_STATUS = new Set([101, 204, 205, 304]);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...extraHeaders,
    },
  });
}

function clean(value, max) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, max) : "";
}

async function handleDemoRequest(request, env, url) {
  if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);
  if (!env.DB) return json({ error: "The request service is unavailable." }, 500);

  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) {
    return json({ error: "Cross-origin requests are not accepted." }, 403);
  }
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > 8_192) {
    return json({ error: "The request is too large." }, 413);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Send a JSON request." }, 400);
  }
  if (!body || typeof body !== "object") return json({ error: "Send a request body." }, 400);

  const email = clean(body.email, 200).toLowerCase();
  const orgLabel = clean(body.orgLabel, 120);
  const roleFamily = clean(body.roleFamily, 120);
  const problem = clean(body.problem, 600);
  const seats = Number(body.seats);

  if (!EMAIL_PATTERN.test(email)) return json({ error: "Enter a valid work email." }, 400);
  if (orgLabel.length < 2) return json({ error: "Enter your company." }, 400);
  if (roleFamily.length < 2) return json({ error: "Enter one role family." }, 400);
  if (!Number.isInteger(seats) || seats < 1 || seats > 10000) {
    return json({ error: "Team size must be a whole number from 1 to 10,000." }, 400);
  }

  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS demo_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      org_label TEXT NOT NULL,
      email TEXT NOT NULL,
      role_family TEXT NOT NULL,
      seats INTEGER NOT NULL,
      problem TEXT,
      source TEXT NOT NULL DEFAULT 'demo'
    )`,
  ).run();

  await env.DB.prepare(
    "CREATE UNIQUE INDEX IF NOT EXISTS demo_requests_dedupe ON demo_requests(email, org_label, role_family)",
  ).run();

  const existing = await env.DB.prepare(
    "SELECT id FROM demo_requests WHERE email = ? AND org_label = ? AND role_family = ? LIMIT 1",
  )
    .bind(email, orgLabel, roleFamily)
    .first();

  if (existing) return json({ ok: true, duplicate: true });

  await env.DB.prepare(
    "INSERT INTO demo_requests (created_at, org_label, email, role_family, seats, problem, source) VALUES (?, ?, ?, ?, ?, ?, 'demo')",
  )
    .bind(new Date().toISOString(), orgLabel, email, roleFamily, seats, problem || null)
    .run();

  return json({ ok: true }, 201);
}

function handleBuildWalkthrough(request, url) {
  if (request.method !== "GET") {
    return json({ error: "Method not allowed." }, 405, { allow: "GET" });
  }
  // One shared content module (shared/buildWalkthrough.js) serves the Worker
  // and the walkthrough view. It normalizes the track and falls back to overview.
  const trackId = (url.searchParams.get("track") ?? "").toLowerCase();
  return new Response(JSON.stringify(walkthroughPayload(trackId)), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=300",
      "x-content-type-options": "nosniff",
    },
  });
}

const WORKSPACE_CLEAN_PATHS = new Set([
  "/profile", "/learning", "/coach", "/programs", "/scorecards",
  "/workforce-intelligence", "/workforce-map", "/my-workers", "/team",
  "/activity", "/compare-learning", "/admin/integrations", "/instruments",
  "/compliance", "/evaluation", "/pretest", "/credentials", "/proof", "/admin",
]);
const BACKEND_CLEAN_PATHS = [
  "/admin/engineering", "/admin/engineering/finops", "/admin/engineering/mli",
  "/admin/engineering/deployment-delivery", "/admin/engineering/pipeline",
  "/admin/engineering/compliance", "/admin/engineering/notifications",
  "/admin/engineering/reliability", "/admin/engineering/platform",
];
const OWNER_TABS = new Set([
  "overview", "companies", "admissions", "billing", "bots", "services",
  "staff", "approvals", "audit", "config",
]);

// Every page-like path resolves to the Starwood platform showcase. This keeps
// clean app links, old standalone paths and unknown URLs on the themed pages
// instead of the retired cream/navy standalone screens.
function platformShowcaseUrl(pathname, searchParams) {
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  const query = (view, extra = {}) => {
    const next = new URLSearchParams({ view, ...extra });
    return `/platform/?${next.toString()}`;
  };
  if (cleaned === "/" || cleaned === "/dashboard" || cleaned === "/walkthrough") {
    return query("dashboard");
  }
  if (cleaned === "/owner/sign-in" || cleaned === "/owner-signin") {
    return query("public", { page: "ownerSignIn" });
  }
  if (cleaned === "/owner") {
    const tab = searchParams.get("tab") ?? "overview";
    return query("owner", { tab: OWNER_TABS.has(tab) ? tab : "overview" });
  }
  if (cleaned.startsWith("/owner/")) {
    const tab = cleaned.slice("/owner/".length);
    return query("owner", { tab: OWNER_TABS.has(tab) ? tab : "overview" });
  }
  if (cleaned.startsWith("/admin/engineering")) {
    const backend = [...BACKEND_CLEAN_PATHS]
      .sort((a, b) => b.length - a.length)
      .find((path) => cleaned === path || cleaned.startsWith(`${path}/`)) ?? "/admin/engineering";
    return query("backend", { path: backend });
  }
  if (WORKSPACE_CLEAN_PATHS.has(cleaned)) return query("workspace", { path: cleaned });
  if (cleaned === "/guest" || cleaned === "/studio") return query("public", { page: "guest" });
  if (cleaned === "/verify") return query("public", { page: "verify" });
  if (cleaned === "/auth" || cleaned === "/signin" || cleaned === "/login") return query("public", { page: "auth" });
  return query("public", { page: "notFound" });
}

function redirectTo(location) {
  const headers = new Headers(SECURITY_HEADERS);
  headers.set("location", location);
  headers.set("cache-control", "no-store");
  return new Response(null, { status: 302, headers });
}

function isStaticAssetPath(pathname) {
  if (pathname === "/logo.svg" || pathname === "/favicon.ico") return true;
  return pathname.startsWith("/fonts/") || pathname.startsWith("/assets/") || pathname.startsWith("/audio/");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/demo-request") {
      try {
        return await handleDemoRequest(request, env, url);
      } catch {
        return json({ error: "The request could not be saved. Try again." }, 500);
      }
    }
    if (url.pathname === "/api/build-walkthrough") {
      try {
        return handleBuildWalkthrough(request, url);
      } catch {
        return json({ error: "The walkthrough is unavailable. Try again." }, 500);
      }
    }

    // The public demo link opens the Starwood platform showcase. Clean app
    // paths redirect to the matching showcase view, and every other page-like
    // path lands on the themed not-found view. API routes and static assets
    // keep their existing behaviour.
    if (request.method === "GET" || request.method === "HEAD") {
      if (url.pathname === "/" || url.pathname === "/index.html") {
        return redirectTo(`/platform/${url.search}`);
      }
      if (url.pathname === "/platform") {
        return redirectTo(`/platform/${url.search}`);
      }
      if (url.pathname.startsWith("/platform/")) {
        const inner = url.pathname.slice("/platform".length);
        if (inner === "/index.html") return redirectTo(`/platform/${url.search}`);
        if (inner !== "/" && !inner.startsWith("/assets/")) {
          return redirectTo(platformShowcaseUrl(inner, url.searchParams));
        }
      } else if (!isStaticAssetPath(url.pathname)) {
        return redirectTo(platformShowcaseUrl(url.pathname, url.searchParams));
      }
    }

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      headers.set(name, value);
    }
    return new Response(NULL_BODY_STATUS.has(response.status) ? null : response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
