// Static site Worker for the public GWG product demo. Every request is served
// from the uploaded build output (SPA fallback is configured by the manifest),
// with the baseline hardening headers. Two API routes exist: the demo request
// endpoint stores a work email, company, role family and optional note in D1 so
// a GWG lead can reply (it never receives learner data), and the read-only
// build walkthrough endpoint returns a small curated payload so the demo can
// show how companies build on GWG. The walkthrough reads no database, accepts
// no free text and answers only GET for five fixed tracks.
const SECURITY_HEADERS = {
  "content-security-policy": [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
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

// Curated content for the read-only build walkthrough. Every track has four
// steps with an approval gate. The figures match the platform release: 12
// presets (6 shown in the demo), 17 approved read-or-draft tools, 6 ready
// flows and 0 write tools. Keep in step with demo/src/data/buildWalkthrough.ts.
const WALKTHROUGH_TRACKS = [
  {
    id: "overview",
    label: "Overview",
    summary:
      "How one written standard becomes an approved agent, flow, classroom or practice path, and what never changes.",
    steps: [
      {
        title: "Start from real work",
        detail: "One role, one task and one written standard. No blank page and no raw prompts.",
        gate: "Draft only",
      },
      {
        title: "Pick a preset",
        detail: "Agents, flows and classrooms start from reviewed presets and approved tools.",
        gate: "Approved tools",
      },
      {
        title: "Test and review",
        detail: "Cases and a score gate come first, then a second administrator reviews the release.",
        gate: "Second administrator",
      },
      {
        title: "Release and record",
        detail: "A dated version goes live. Every run keeps its version, evidence and named signature.",
        gate: "Named reviewer",
      },
    ],
  },
  {
    id: "agents",
    label: "Agents & assistants",
    summary:
      "Focused helpers that look up approved standards and draft lessons, practice, hints or answers.",
    steps: [
      {
        title: "Choose the job",
        detail: "A curriculum drafter, practice coach, path finder, knowledge assistant or team companion role.",
        gate: "One job per agent",
      },
      {
        title: "Keep tools tight",
        detail: "Each preset carries only the read and draft tools the job needs, never a write or sign tool.",
        gate: "Read or draft only",
      },
      {
        title: "Test against cases",
        detail: "Name the outcome, run the cases and meet the score gate before anyone reviews the release.",
        gate: "Score gate",
      },
      {
        title: "Approve and watch",
        detail: "A second administrator activates the version. Every run stays visible and every draft waits for a person.",
        gate: "Second administrator",
      },
    ],
  },
  {
    id: "flows",
    label: "Ready flows",
    summary:
      "Six ready flows pair an agent, a step order and a companion so common requests arrive already structured.",
    steps: [
      {
        title: "Pick the flow",
        detail: "Dispatch, Sentinel, Relay, Steward, Meter or Warden, each matched to a common request type.",
        gate: "Reviewed preset",
      },
      {
        title: "Bind one source",
        detail: "Attach the standard, playbook or checklist the flow works from. Nothing else is in scope.",
        gate: "One source",
      },
      {
        title: "Review the draft",
        detail: "The flow returns a structured draft with a status: ready, needs info or escalated to a person.",
        gate: "Person decides",
      },
      {
        title: "Record the outcome",
        detail: "The version, the draft and the person who acted stay linked for a later review or export.",
        gate: "Dated version",
      },
    ],
  },
  {
    id: "classrooms",
    label: "Curriculum",
    summary:
      "Bring one written standard. GWG drafts video, audio, text, drills and team projects for experts to approve.",
    steps: [
      {
        title: "Bring the standard",
        detail: "One written standard, one role and the tasks people must be able to do.",
        gate: "Your source",
      },
      {
        title: "Draft the formats",
        detail: "Captioned video, short text lessons, narrated audio, applied drills and team projects.",
        gate: "Draft only",
      },
      {
        title: "Experts approve",
        detail: "Named experts check accuracy and tone, then a second person approves the release.",
        gate: "Named reviewer",
      },
      {
        title: "Publish to a cohort",
        detail: "Release the approved lessons to a team and keep the standard's version on every record.",
        gate: "Dated version",
      },
    ],
  },
  {
    id: "practice",
    label: "Practice & records",
    summary:
      "Fit practice to each person, then use the signed record in the systems your teams already run.",
    steps: [
      {
        title: "Set the fixed start",
        detail: "A baseline check shows what someone knows and how they learn best before practice begins.",
        gate: "Fixed start",
      },
      {
        title: "Fit the next task",
        detail: "Tasks adapt to the role, the time available and what the person has already shown.",
        gate: "Private notes",
      },
      {
        title: "Add help at the hard step",
        detail: "Hints, examples and review arrive while someone works, not after the task is over.",
        gate: "Learner stays private",
      },
      {
        title: "Sign and share",
        detail: "A named reviewer signs the record. Approved exports carry a verification ID into your systems.",
        gate: "Named reviewer",
      },
    ],
  },
];

const WALKTHROUGH_STATS = [
  { label: "Presets", value: "12", note: "6 shown in this demo" },
  { label: "Ready flows", value: "6", note: "Intake, triage and review" },
  { label: "Approved tools", value: "17", note: "Read or draft only" },
  { label: "Write tools", value: "0", note: "People approve writes" },
];

const WALKTHROUGH_BUILDS = [
  {
    id: "agents",
    title: "AI agents and assistants",
    summary:
      "Focused helpers that look up approved standards, draft lessons and answer from approved sources.",
    meta: "12 presets · 17 approved tools",
    gate: "Second administrator approves; a named reviewer signs.",
    view: "Build on GWG - Tools and helpers",
  },
  {
    id: "flows",
    title: "Ready flows",
    summary:
      "Six ready flows for intake, triage, document review, incident checks, access onboarding and operations.",
    meta: "6 flows · 6 companions",
    gate: "Every result arrives as a draft for a person.",
    view: "Platform additions",
  },
  {
    id: "classrooms",
    title: "Curriculum and classrooms",
    summary: "One standard becomes captioned video, text, audio, drills and team projects.",
    meta: "5 formats · 1 review path",
    gate: "Named experts review, approve and sign off.",
    view: "Classroom Studio",
  },
  {
    id: "practice",
    title: "Practice paths",
    summary: "A fixed start, fitted tasks, a hint at the hard step and a signed record.",
    meta: "Fixed start · fitted tasks · signed record",
    gate: "Private notes never become the record.",
    view: "Work tools",
  },
  {
    id: "records",
    title: "Review tools and records",
    summary:
      "Signed records and approved lookups in your systems, with a dated version and a verification ID.",
    meta: "4 lookup tools · 0 write tools",
    gate: "Read or draft only. People approve writes.",
    view: "Build on GWG - Records in your systems",
  },
];

const WALKTHROUGH_RELEASE = [
  { n: "01", label: "Draft", detail: "Built from an approved preset and approved tools." },
  { n: "02", label: "Test", detail: "Named cases and a score gate before review." },
  { n: "03", label: "Second admin", detail: "A second administrator reviews the release." },
  { n: "04", label: "Active", detail: "Released at a dated version to the chosen team." },
  { n: "05", label: "Recorded", detail: "Every run keeps its version, evidence and signature." },
];

const WALKTHROUGH_LIMITS = [
  "Curated, read-only examples: five fixed tracks and no free-text input.",
  "No account sign-in, no live agent runs and no tool calls.",
  "No writes, publishes, approvals or signatures.",
  "No company, learner or customer records.",
  "Sample figures are illustrative and describe the platform, not a live workspace.",
];

function walkthroughPayload(trackId) {
  const track = WALKTHROUGH_TRACKS.find((item) => item.id === trackId) ?? WALKTHROUGH_TRACKS[0];
  return {
    demo: true,
    service: "demo-worker",
    version: "2026.12",
    title: "Build on GWG",
    subtitle: "Guided walkthrough",
    notice:
      "Limited read-only demo. Curated examples only; no live runs, no account data and no customer records.",
    track: track.id,
    trackLabel: track.label,
    trackSummary: track.summary,
    tracks: WALKTHROUGH_TRACKS.map(({ id, label, summary }) => ({ id, label, summary })),
    steps: track.steps.map((step, index) => ({
      n: String(index + 1).padStart(2, "0"),
      title: step.title,
      detail: step.detail,
      gate: step.gate,
    })),
    stats: WALKTHROUGH_STATS,
    builds: WALKTHROUGH_BUILDS,
    release: WALKTHROUGH_RELEASE,
    limits: WALKTHROUGH_LIMITS,
  };
}

function handleBuildWalkthrough(request, url) {
  if (request.method !== "GET") {
    return json({ error: "Method not allowed." }, 405, { allow: "GET" });
  }
  const requested = (url.searchParams.get("track") ?? "").toLowerCase();
  const trackId = WALKTHROUGH_TRACKS.some((item) => item.id === requested) ? requested : "overview";
  return new Response(JSON.stringify(walkthroughPayload(trackId)), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=300",
      "x-content-type-options": "nosniff",
    },
  });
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
