/**
 * Open-source bridges for the Pyxis platform.
 *
 * Clean-room adapters that translate the concepts of four open-source projects
 * into Pyxis' approval-first model. No third-party source code is copied here:
 *
 *  - AutoGPT (MIT outside its platform folder; PolyForm Shield inside it):
 *    turn a goal and plan into Pyxis steps where every write or draft waits for
 *    a named reviewer.
 *  - n8n (Sustainable Use License, fair-code, not OSI-approved): parse an
 *    exported workflow and map its nodes to Pyxis blocks. Pyxis never runs n8n
 *    code; a person imports the plan.
 *  - Twenty (mostly AGPLv3, some commercial parts): read-only lookups against
 *    CRM objects, plus draft notes that a person approves.
 *  - Huginn (MIT): turn a monitor agent into a dated Pyxis event record.
 *
 * Every function is pure. Nothing is sent over a network and nothing is
 * executed. A named reviewer approves any draft or change.
 */

export type BridgeSource = "AutoGPT" | "n8n" | "Twenty" | "check-if-email-exists" | "Huginn";

export type BridgeApproval = "read_only" | "draft_for_review" | "blocked";

export type BridgeStep = {
  order: number;
  sourceType: string;
  title: string;
  gwgBlock: string;
  approval: BridgeApproval;
  note: string;
};

export type BridgePlan = {
  source: BridgeSource;
  title: string;
  summary: string;
  steps: BridgeStep[];
  requiresReview: boolean;
  executesThirdPartyCode: false;
};

export type ParseResult<T> = { ok: true; value: T } | { ok: false; error: string };

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/* -------------------------------------------------------------------------- */
/* n8n                                                                        */
/* -------------------------------------------------------------------------- */

const N8N_BLOCKS: { match: RegExp; gwgBlock: string; approval: BridgeApproval; title: string; note: string }[] = [
  {
    match: /webhook|schedule|cron|interval|trigger/i,
    gwgBlock: "Approved task intake",
    approval: "read_only",
    title: "Start from an approved trigger",
    note: "The trigger becomes a task from an approved source. It never opens a live third-party endpoint.",
  },
  {
    match: /httprequest|graphql|http/i,
    gwgBlock: "Read-only system lookup",
    approval: "read_only",
    title: "Look up approved data",
    note: "Only read-only lookups against connected systems; no free-form requests.",
  },
  {
    match: /\.if$|\.switch$|\.filter$|compare|merge/i,
    gwgBlock: "Rule check",
    approval: "read_only",
    title: "Check the rule",
    note: "The branch is shown as a written rule a person can read and test.",
  },
  {
    match: /gpt|openai|langchain|ai|agent|llm/i,
    gwgBlock: "Draft with named reviewer",
    approval: "draft_for_review",
    title: "Draft a response",
    note: "Model steps may draft only. A named reviewer approves before anything is sent.",
  },
  {
    match: /email|slack|discord|telegram|mattermost|message|notification|send/i,
    gwgBlock: "Draft message",
    approval: "draft_for_review",
    title: "Draft the message",
    note: "Outbound messages are drafted for a person to approve, never sent by the workflow.",
  },
  {
    match: /postgres|mysql|mongo|airtable|notion|googlesheets|spreadsheet|database|insert|update|delete/i,
    gwgBlock: "Draft record change",
    approval: "draft_for_review",
    title: "Prepare a record change",
    note: "Writes become a proposed change. A second person approves and the change is recorded.",
  },
  {
    match: /\.code$|function|executecommand|ssh|shell|bash|python/i,
    gwgBlock: "Human review required",
    approval: "blocked",
    title: "Custom code is not imported",
    note: "Code nodes and shell steps are blocked. Rewrite the job with approved Pyxis blocks.",
  },
];

const N8N_DEFAULT = {
  gwgBlock: "Human review required",
  approval: "blocked" as BridgeApproval,
  title: "Unrecognized step",
  note: "Pyxis cannot map this node type. A person reviews it before it joins a build.",
};

export function mapN8nNodeType(nodeType: string): { gwgBlock: string; approval: BridgeApproval; title: string; note: string } {
  const clean = nodeType.trim();
  const hit = N8N_BLOCKS.find((entry) => entry.match.test(clean));
  return hit ? { gwgBlock: hit.gwgBlock, approval: hit.approval, title: hit.title, note: hit.note } : N8N_DEFAULT;
}

/**
 * Parse an exported n8n workflow (name, nodes, connections) into a Pyxis plan.
 * Works with the common export shape: { name, nodes: [{ name, type }], connections }.
 */
export function parseN8nWorkflow(jsonText: string): ParseResult<BridgePlan> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: "This is not valid JSON. Export the workflow from n8n and paste the file text again." };
  }
  const root = asRecord(parsed);
  if (!root) return { ok: false, error: "A workflow must be a JSON object." };
  const rawNodes = root.nodes;
  if (!Array.isArray(rawNodes) || rawNodes.length === 0) {
    return { ok: false, error: "No nodes were found. An n8n workflow export needs a non-empty nodes list." };
  }
  if (rawNodes.length > 60) {
    return { ok: false, error: "This workflow has more than 60 nodes. Split it into smaller jobs for review." };
  }
  const steps: BridgeStep[] = [];
  rawNodes.forEach((rawNode, index) => {
    const node = asRecord(rawNode);
    if (!node) return;
    const type = text(node.type) || "unknown";
    const label = text(node.name) || type;
    const mapped = mapN8nNodeType(type);
    steps.push({
      order: index + 1,
      sourceType: type,
      title: `${mapped.title}: ${label}`,
      gwgBlock: mapped.gwgBlock,
      approval: mapped.approval,
      note: mapped.note,
    });
  });
  if (steps.length === 0) return { ok: false, error: "No readable nodes were found in this workflow." };
  const title = text(root.name) || "Imported n8n workflow";
  const blocked = steps.filter((step) => step.approval === "blocked").length;
  const drafts = steps.filter((step) => step.approval === "draft_for_review").length;
  const connections = asRecord(root.connections);
  const links = connections ? Object.keys(connections).length : 0;
  const summary =
    `${steps.length} nodes${links ? `, ${links} linked` : ""}. ` +
    `${drafts} step${drafts === 1 ? "" : "s"} draft for a named reviewer` +
    `${blocked ? `; ${blocked} blocked until rewritten with approved blocks` : ""}. ` +
    "Pyxis imports the plan, not the n8n workflow.";
  return {
    ok: true,
    value: {
      source: "n8n",
      title,
      summary,
      steps,
      requiresReview: drafts > 0 || blocked > 0,
      executesThirdPartyCode: false,
    },
  };
}

/* -------------------------------------------------------------------------- */
/* Twenty                                                                     */
/* -------------------------------------------------------------------------- */

export const TWENTY_OBJECTS = ["people", "companies", "opportunities"] as const;
export type TwentyObject = (typeof TWENTY_OBJECTS)[number];

export type TwentyLookupPlan = {
  source: "Twenty";
  mode: "read_only";
  object: TwentyObject;
  query: string;
  fields: string[];
  writeBack: false;
  summary: string;
};

const TWENTY_FIELDS: Record<TwentyObject, string[]> = {
  people: ["name", "jobTitle", "company", "email"],
  companies: ["name", "domainName", "employees"],
  opportunities: ["name", "stage", "company", "amount"],
};

/** Build a read-only Twenty lookup for a CRM object. Never writes back. */
export function buildTwentyLookup(object: string, query: string): ParseResult<TwentyLookupPlan> {
  const key = object.trim().toLowerCase() as TwentyObject;
  if (!(TWENTY_OBJECTS as readonly string[]).includes(key)) {
    return { ok: false, error: "Choose one of the Twenty objects Pyxis reads: people, companies or opportunities." };
  }
  const cleanQuery = query.trim().slice(0, 80);
  if (cleanQuery.length < 2) {
    return { ok: false, error: "Type at least two characters to look up." };
  }
  return {
    ok: true,
    value: {
      source: "Twenty",
      mode: "read_only",
      object: key,
      query: cleanQuery,
      fields: TWENTY_FIELDS[key],
      writeBack: false,
      summary: `Read-only lookup in Twenty ${key} for "${cleanQuery}". No field is written back to Twenty.`,
    },
  };
}

/** Turn a lookup result into a draft note for a named reviewer. */
export function twentyDraftNote(subject: string, body: string): { source: "Twenty"; status: "draft"; requiresApproval: true; body: string } {
  const cleanBody = body.trim().slice(0, 600);
  return {
    source: "Twenty",
    status: "draft",
    requiresApproval: true,
    body: `Draft note about ${subject.trim() || "the record"}: ${cleanBody || "No note written yet."}`,
  };
}

/* -------------------------------------------------------------------------- */
/* Huginn                                                                     */
/* -------------------------------------------------------------------------- */

const HUGINN_SAFE_EVENT_TYPES = /website|rss|weather|twitter|digest|mqtt|email/i;
const HUGINN_BLOCKED_TYPES = /shell|command|ssh|execute|dot|javascript|ruby|python/i;

export type HuginnMonitorRecord = {
  source: "Huginn";
  agentName: string;
  agentType: string;
  schedule: string;
  status: "record" | "blocked";
  summary: string;
  event: {
    observedAt: string;
    finding: string;
    sourceLabel: string;
    approvedBy: null;
  } | null;
};

/**
 * Convert a Huginn monitor agent export into one dated Pyxis event record.
 * Monitoring agents are read-only observers. Command and script agents are blocked.
 */
export function parseHuginnMonitor(jsonText: string): ParseResult<HuginnMonitorRecord> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: "This is not valid JSON. Paste a Huginn agent export." };
  }
  const root = asRecord(parsed);
  if (!root) return { ok: false, error: "A Huginn agent export must be a JSON object." };
  const agent = asRecord(root.agent) ?? root;
  const agentName = text(agent.name) || "Huginn monitor";
  const agentType = text(agent.type) || "unknown";
  const schedule = text(agent.schedule) || "manual";
  if (HUGINN_BLOCKED_TYPES.test(agentType)) {
    return {
      ok: true,
      value: {
        source: "Huginn",
        agentName,
        agentType,
        schedule,
        status: "blocked",
        summary: "Command and script agents are blocked. Only read-only monitoring agents become Pyxis event records.",
        event: null,
      },
    };
  }
  if (!HUGINN_SAFE_EVENT_TYPES.test(agentType)) {
    return {
      ok: false,
      error: "Pyxis accepts read-only monitoring agents from Huginn: website, RSS, weather, digest or mailbox watchers.",
    };
  }
  const finding =
    text(agent.expected_update) ||
    text(agent.payload) ||
    text(agent.description) ||
    "A watched source changed since the last check.";
  return {
    ok: true,
    value: {
      source: "Huginn",
      agentName,
      agentType,
      schedule,
      status: "record",
      summary: `Huginn monitor "${agentName}" becomes one dated Pyxis event record. A person reviews the finding before any action.`,
      event: {
        observedAt: text(agent.last_check_at) || new Date().toISOString().slice(0, 10),
        finding: finding.slice(0, 240),
        sourceLabel: agentName,
        approvedBy: null,
      },
    },
  };
}

/* -------------------------------------------------------------------------- */
/* AutoGPT                                                                    */
/* -------------------------------------------------------------------------- */

export type AutoGptStep = {
  order: number;
  instruction: string;
  mode: "read_only" | "draft_for_review" | "blocked";
  gwgBlock: string;
};

export type AutoGptBridgePlan = {
  source: "AutoGPT";
  goal: string;
  steps: AutoGptStep[];
  autoApproved: false;
  requiresReview: boolean;
  summary: string;
};

function classifyAutoGptStep(instruction: string): Pick<AutoGptStep, "mode" | "gwgBlock"> {
  const lower = instruction.toLowerCase();
  if (/\b(shell|bash|terminal|delete|drop table|wire|transfer|pay|deploy|install|rm -|curl|exec|chmod|sudo)\b/.test(lower)) {
    return { mode: "blocked", gwgBlock: "Blocked: needs a safe rewrite" };
  }
  if (/\b(send|email|post|message|publish|update|write|create|edit|upload|submit|close|assign)\b/.test(lower)) {
    return { mode: "draft_for_review", gwgBlock: "Draft for named review" };
  }
  return { mode: "read_only", gwgBlock: "Read-only lookup" };
}

/** Parse a plain goal + plan (one step per line) from AutoGPT into Pyxis steps. */
export function parseAutoGptPlan(goalText: string, planText: string): ParseResult<AutoGptBridgePlan> {
  const goal = goalText.trim().slice(0, 200);
  if (goal.length < 4) return { ok: false, error: "Write the goal in a few words so the plan has a purpose." };
  const lines = planText
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*(?:[-*]|\d+[.)])\s*/, "").trim())
    .filter(Boolean);
  if (lines.length === 0) return { ok: false, error: "Add at least one plan step, one per line." };
  if (lines.length > 20) return { ok: false, error: "Keep the plan to 20 steps or fewer for review." };
  const steps: AutoGptStep[] = lines.map((instruction, index) => {
    const classified = classifyAutoGptStep(instruction);
    return {
      order: index + 1,
      instruction: instruction.slice(0, 240),
      mode: classified.mode,
      gwgBlock: classified.gwgBlock,
    };
  });
  const drafts = steps.filter((step) => step.mode === "draft_for_review").length;
  const blocked = steps.filter((step) => step.mode === "blocked").length;
  const summary =
    `${steps.length} step${steps.length === 1 ? "" : "s"} for "${goal}". ` +
    `${drafts} draft for a named reviewer${blocked ? `; ${blocked} blocked and must be rewritten` : ""}. ` +
    "Pyxis never runs the plan automatically.";
  return {
    ok: true,
    value: {
      source: "AutoGPT",
      goal,
      steps,
      autoApproved: false,
      requiresReview: drafts > 0 || blocked > 0,
      summary,
    },
  };
}

export const DEFAULT_N8N_SAMPLE = JSON.stringify(
  {
    name: "Supplier check follow-up",
    nodes: [
      { name: "Daily trigger", type: "n8n-nodes-base.scheduleTrigger" },
      { name: "Open requests", type: "n8n-nodes-base.httpRequest" },
      { name: "Ready to move?", type: "n8n-nodes-base.if" },
      { name: "Draft update", type: "n8n-nodes-base.gmail" },
    ],
    connections: { "Daily trigger": { main: [[{ node: "Open requests" }]] } },
  },
  null,
  2,
);

export const DEFAULT_HUGINN_SAMPLE = JSON.stringify(
  {
    agent: {
      name: "Supplier watch",
      type: "WebsiteAgent",
      schedule: "Every 30m",
      expected_update: "The supplier status page changed since the last check.",
    },
  },
  null,
  2,
);
