/**
 * Pyxis team room — pure, deterministic team-worker logic for the demo.
 *
 * Every department has one realm worker. A worker answers a request from an
 * employee, names the next owner when the work crosses a department, and
 * stops for a named reviewer when a request needs approval. Routines are the
 * scheduled jobs a department teaches its worker. No network, no model call
 * and no writes: the demo uses this module to show how the team works.
 */
import type { ProofCrewName, SuiteCrewName } from "../components/gwg/proofCrew";
import { WORKER_FOUNDATIONS } from "../convex/workerPersonalizationPolicy";
import { SUITE_CREW_AT_WORK } from "../data/wildworkSuite";
import { realmFor } from "../data/workerWorlds";

export type DepartmentRouteKind = "answer" | "handoff" | "approval";

export type DepartmentRoute = {
  workerId: ProofCrewName;
  workerName: string;
  department: string;
  realm: string;
  kind: DepartmentRouteKind;
  reply: string;
  handoffTo: string | null;
  steps: readonly string[];
  compliance: string;
};

export type TeamRoutine = {
  id: string;
  departmentId: ProofCrewName;
  title: string;
  schedule: string;
  summary: string;
  handoffTo: string | null;
  needsApproval: boolean;
};

/** Scheduled routines each department teaches its realm worker. */
export const TEAM_ROUTINES: readonly TeamRoutine[] = [
  {
    id: "ld-lesson",
    departmentId: "dub",
    title: "Draft a lesson from a written procedure",
    schedule: "On request",
    summary: "Reads the approved procedure, drafts a short lesson and a practice check, then sends both to a named expert for review.",
    handoffTo: "Legal & Compliance",
    needsApproval: true,
  },
  {
    id: "ops-queue",
    departmentId: "doer",
    title: "Triage the morning work queue",
    schedule: "Weekdays · 07:30",
    summary: "Sorts open work orders by owner and due time, flags blocked handoffs and posts one status list for the team.",
    handoffTo: "Customer Success",
    needsApproval: false,
  },
  {
    id: "sales-followup",
    departmentId: "coach",
    title: "Chase the quiet opportunities",
    schedule: "Weekdays · 08:00",
    summary: "Finds open opportunities with no reply, drafts a follow-up in the account owner's voice and updates the CRM after approval.",
    handoffTo: "Finance & Accounting",
    needsApproval: false,
  },
  {
    id: "hr-onboarding",
    departmentId: "gapz",
    title: "Prepare Monday onboarding",
    schedule: "Fridays · 15:00",
    summary: "Builds the first-week plan, asks IT & Support for access and sends the manager a short checklist with owners.",
    handoffTo: "IT & Support",
    needsApproval: false,
  },
  {
    id: "legal-contract",
    departmentId: "stan",
    title: "Summarize a contract before signature",
    schedule: "On request",
    summary: "Marks the changed clauses, the obligations and the risk owner, then sends the summary to a named reviewer to approve or reject.",
    handoffTo: "Named reviewer",
    needsApproval: true,
  },
  {
    id: "it-tickets",
    departmentId: "proofer",
    title: "Triage the overnight ticket queue",
    schedule: "Weekdays · 07:15",
    summary: "Matches tickets to known fixes, routes access requests with the right form and escalates anything blocked to the owner.",
    handoffTo: "People & HR",
    needsApproval: false,
  },
  {
    id: "procurement-quotes",
    departmentId: "sig",
    title: "Compare three vendor quotes",
    schedule: "Mondays · 09:00",
    summary: "Puts price, term and policy fit side by side, recommends one option and sends the package to an authorized approver.",
    handoffTo: "Finance & Accounting",
    needsApproval: true,
  },
  {
    id: "cs-risk",
    departmentId: "handy",
    title: "Flag at-risk customer accounts",
    schedule: "Weekdays · 07:45",
    summary: "Finds open customer requests that passed their reply time, drafts an update and tells the account owner what changed.",
    handoffTo: "Operations",
    needsApproval: false,
  },
  {
    id: "finance-close",
    departmentId: "tally",
    title: "Prepare the month-end close checklist",
    schedule: "Last workday · 16:00",
    summary: "Checks open invoices and expenses, names the cost owner for each item and leaves every entry ready for a person to approve.",
    handoffTo: "Finance & Accounting",
    needsApproval: true,
  },
  {
    id: "marketing-plan",
    departmentId: "scout",
    title: "Draft next week's content plan",
    schedule: "Thursdays · 14:00",
    summary: "Builds the plan from approved themes, asks Sales for customer proof and sends the draft to the brand owner for approval.",
    handoffTo: "Sales",
    needsApproval: true,
  },
];

const APPROVAL_PATTERN = /\b(approve|approval|sign|signature|sign-off|contract|renewal|discount|write-off|purchase|waive|override|exception)\b/i;
const HANDOFF_PATTERN = /\b(hand|route|escalat|transfer|introduc|update|ask|need|chase|blocked|status|request)\b/i;

const DEPARTMENT_RULES: Readonly<
  Record<ProofCrewName, { defaultHandoff: string | null; reply: string; compliance: string }>
> = {
  dub: {
    defaultHandoff: "Legal & Compliance",
    reply: "I turned the approved procedure into a short lesson and two practice checks. Every claim links back to the procedure. I sent the draft to the named expert for review before it reaches a learner.",
    compliance: "Expert approval is required before anything publishes.",
  },
  doer: {
    defaultHandoff: "Customer Success",
    reply: "I read the open work queue, sorted each item by owner and due time, and marked the one blocked handoff. The next owner has the work order, the brief and the confirmation request.",
    compliance: "Nothing changes hands without a confirmed handoff.",
  },
  coach: {
    defaultHandoff: "Finance & Accounting",
    reply: "I found the quiet opportunities and drafted a follow-up in the account owner's voice. The CRM note is ready to update. Any pricing or contract change goes to Finance & Legal for approval.",
    compliance: "The account owner approves the message before it sends.",
  },
  gapz: {
    defaultHandoff: "IT & Support",
    reply: "I checked the approved people policy and answered with the source attached. The new starter's access request is with IT & Support and the first-week plan is ready for the manager.",
    compliance: "Policy answers keep their source and date.",
  },
  stan: {
    defaultHandoff: "Named reviewer",
    reply: "I marked the changed clauses, the obligations and the risk owner in a one-page summary. I cannot sign it. A named reviewer reads the summary and approves or rejects it.",
    compliance: "A named person signs. Agents never sign or approve.",
  },
  proofer: {
    defaultHandoff: "People & HR",
    reply: "I matched the tickets to known fixes and prepared the access bundle. The fix is confirmed and the record is closed. The one blocked request is with the specialist owner.",
    compliance: "Access follows the role and stays inside the company space.",
  },
  sig: {
    defaultHandoff: "Finance & Accounting",
    reply: "I put three vendor quotes side by side on price, term and policy fit, and marked the one that meets the purchasing policy. The recommendation is ready for an authorized approver.",
    compliance: "An authorized person approves the purchase.",
  },
  handy: {
    defaultHandoff: "Operations",
    reply: "I found the customer requests that passed their reply time, drafted a status note in the account owner's voice, and sent Operations the exact customer context.",
    compliance: "The account owner approves the note before it reaches the customer.",
  },
  tally: {
    defaultHandoff: "Finance & Accounting",
    reply: "I checked the ledger, matched the invoice to its cost owner and prepared the entry. The query is ready for Finance to approve. If a record is missing, I mark it missing.",
    compliance: "A person approves every entry and write-off.",
  },
  scout: {
    defaultHandoff: "Sales",
    reply: "I drafted the campaign brief and content plan against the brand standard. I asked Sales for the customer proof and sent the plan to the brand owner for approval.",
    compliance: "The brand owner approves the plan before release.",
  },
};

/** Ask a department worker. The reply names any cross-department handoff or approval stop. */
export function routeDepartmentMessage(
  workerId: ProofCrewName,
  message: string,
): DepartmentRoute {
  const realm = realmFor(workerId);
  const foundation = WORKER_FOUNDATIONS.find((row) => row.defaultCharacter === workerId) ?? null;
  const rules = DEPARTMENT_RULES[workerId];
  const text = message.trim() || "Please give me a status update.";
  const asksApproval = APPROVAL_PATTERN.test(text);
  const asksHandoff = HANDOFF_PATTERN.test(text);

  let kind: DepartmentRouteKind = "answer";
  let handoffTo: string | null = null;

  if (asksApproval) {
    kind = "approval";
    handoffTo = "Named reviewer";
  } else if (asksHandoff) {
    kind = "handoff";
    handoffTo = rules.defaultHandoff;
  }

  const reply = `${realm.workerName}: ${rules.reply} You asked: “${text.slice(0, 140)}${text.length > 140 ? "…" : ""}”`;

  return {
    workerId,
    workerName: realm.workerName,
    department: realm.department,
    realm: realm.realm,
    kind,
    reply,
    handoffTo,
    steps: foundation?.workflow ?? [],
    compliance: rules.compliance,
  };
}

/** Ask an external agent or bot plugged into Pyxis. It gets the same approval stops. */
export function routeExternalWorker(workerName: string, message: string): DepartmentRoute {
  const name = workerName.trim() || "Connected worker";
  const text = message.trim() || "Please give me a status update.";
  const asksApproval = APPROVAL_PATTERN.test(text);
  const asksHandoff = HANDOFF_PATTERN.test(text);
  const kind: DepartmentRouteKind = asksApproval ? "approval" : asksHandoff ? "handoff" : "answer";
  const handoffTo = kind === "approval" ? "Named reviewer" : kind === "handoff" ? "Company team" : null;
  const action =
    kind === "approval"
      ? "I prepared the package and stopped for a named reviewer."
      : kind === "handoff"
        ? "I routed the request to the company team with the context attached."
        : "I answered from approved company context and drafted the next step for a person to approve.";
  return {
    workerId: "handy",
    workerName: name,
    department: "Connected worker",
    realm: "External app",
    kind,
    reply: `${name}: I am connected from another app. ${action} You asked: “${text.slice(0, 140)}${text.length > 140 ? "…" : ""}”`,
    handoffTo,
    steps: [
      "Receive the request through the connected app",
      "Read approved company context only",
      "Draft or route for a person to approve",
    ],
    compliance: "Connected workers follow the same role access and human approval rules.",
  };
}

/** Ask a worker imported from another tool. It stays a draft and stops for a named reviewer. */
export function routeImportedWorker(
  workerId: ProofCrewName,
  workerName: string,
  sourceLabel: string,
  message: string,
): DepartmentRoute {
  const base = routeDepartmentMessage(workerId, message);
  const name = workerName.trim() || "Imported worker";
  const text = message.trim() || "Please give me a status update.";
  return {
    ...base,
    workerName: name,
    department: "Imported draft",
    realm: "Imported plan",
    kind: "approval",
    reply: `${name}: I am imported from ${sourceLabel} as a Pyxis draft. I prepared the next step and stopped for a named reviewer. No third-party code runs. You asked: “${text.slice(0, 140)}${text.length > 140 ? "…" : ""}”`,
    handoffTo: "Named reviewer",
    steps: [
      "Read the imported plan as Pyxis blocks",
      "Draft the next step for review",
      "Stop for a named reviewer before release",
    ],
    compliance: "Imported plans run as Pyxis blocks only. A named reviewer approves before release.",
  };
}

/** Run one scheduled routine and return the outcome the team sees. */
export function runTeamRoutine(routineId: string): {
  routine: TeamRoutine;
  workerName: string;
  department: string;
  status: "completed" | "needs_approval";
  message: string;
  handoffTo: string | null;
  compliance: string;
} | null {
  const routine = TEAM_ROUTINES.find((row) => row.id === routineId);
  if (!routine) return null;
  const realm = realmFor(routine.departmentId);
  const rules = DEPARTMENT_RULES[routine.departmentId];
  const workerName = realm.workerName;
  return {
    routine,
    workerName,
    department: realm.department,
    status: routine.needsApproval ? "needs_approval" : "completed",
    message: `${workerName} ran “${routine.title}”. ${routine.summary}`,
    handoffTo: routine.handoffTo,
    compliance: rules.compliance,
  };
}

/** Sample requests an employee can send in the team room. */
export const TEAM_PROMPTS: readonly { label: string; workerId: ProofCrewName; text: string }[] = [
  { label: "Ask Finance about an unpaid invoice", workerId: "tally", text: "Invoice INV-2048 is still unpaid. Which department owns it and what happens next?" },
  { label: "Ask Sales to prep a call", workerId: "coach", text: "Prep tomorrow's call with the Harbor account and draft the follow-up." },
  { label: "Ask Legal to check a contract", workerId: "stan", text: "Can you approve the renewal contract and summarize the changed clauses?" },
  { label: "Ask IT for a new starter's access", workerId: "proofer", text: "The new starter begins Monday. Please set up access and confirm the fix." },
  { label: "Ask People about parental leave", workerId: "gapz", text: "What is our parental leave policy? Answer from the approved policy." },
  { label: "Ask Marketing for a campaign brief", workerId: "scout", text: "Draft next week's campaign brief and ask Sales for customer proof." },
];

/** External apps a company can connect to a Wild Worker. */
export const EXTERNAL_CONNECTIONS: readonly { name: string; kind: string; note: string }[] = [
  { name: "Email and calendar", kind: "Channel", note: "Workers read an approved thread and draft a reply for a person to send." },
  { name: "CRM", kind: "Record", note: "Workers read the account and prepare updates for the account owner." },
  { name: "Customer support", kind: "Record", note: "Workers route requests and keep the customer timeline current." },
  { name: "Finance and procurement", kind: "Record", note: "Workers prepare entries and purchases for an authorized approver." },
  { name: "Team chat", kind: "Channel", note: "Workers answer from approved sources and hand off with context." },
  { name: "External agent or bot", kind: "Worker", note: "A worker built in another app can plug in with the same access and approval rules." },
];

/* -------------------------------------------------------------------------- */
/* Suite specialists — fourteen Pyxis-owned guides                              */
/* -------------------------------------------------------------------------- */

export type SuiteRoute = {
  workerId: SuiteCrewName;
  workerName: string;
  department: string;
  realm: string;
  kind: DepartmentRouteKind;
  reply: string;
  handoffTo: string | null;
  steps: readonly string[];
  compliance: string;
};

const SUITE_RULES: Readonly<
  Record<SuiteCrewName, { defaultHandoff: string | null; reply: string; compliance: string }>
> = {
  gauge: {
    defaultHandoff: "Tutor · Learning & Development",
    reply: "I fixed the starting point from real tasks and recorded what the learner already knows and how they learn best. Tutor gets the baseline and the next step.",
    compliance: "The baseline is recorded before practice starts.",
  },
  compass: {
    defaultHandoff: "Tutor · Learning & Development",
    reply: "I drafted the role path from the fixed start and the standard. Each step names the evidence the learner will produce for a named reviewer.",
    compliance: "A named expert approves the path before it reaches the learner.",
  },
  forge: {
    defaultHandoff: "Named reviewer",
    reply: "I drafted the classroom from your written standard: a briefing, an applied drill and a short review, each tied to its source. Your expert shapes and publishes it.",
    compliance: "Nothing publishes until a named expert approves it.",
  },
  sage: {
    defaultHandoff: "Tutor · Learning & Development",
    reply: "I read the attempt and offered one hint and the source, not the answer. The learner tries again and the hint stays in the record.",
    compliance: "The coach gives hints only and cannot sign.",
  },
  recall: {
    defaultHandoff: "Tutor · Learning & Development",
    reply: "I scheduled one short review at the right moment and brought back the exact step the learner missed last week.",
    compliance: "Reviews stay short enough to fit inside the working day.",
  },
  atlas: {
    defaultHandoff: null,
    reply: "I answered from the approved policy only and cited the section. No approved source, no answer.",
    compliance: "Answers cite approved sources and stay read-only.",
  },
  signal: {
    defaultHandoff: "Workforce Map",
    reply: "I grouped the repeated errors and stalled steps and named the one training fix with the highest value.",
    compliance: "Work evidence is read in aggregate; no individual is singled out.",
  },
  weaver: {
    defaultHandoff: "Department owner",
    reply: "I laid the work out by department and owner so every handoff is visible in one read-only view.",
    compliance: "The Workforce Map is read-only; every change happens at the owner.",
  },
  sentinel: {
    defaultHandoff: "Named reviewer",
    reply: "I checked that every worker stayed on task and that information stayed inside its access rules. I also prepared the incident plan with an owner and a due time. It waits for a person to approve.",
    compliance: "Workers stay on task and information stays protected; a named person approves every action.",
  },
  meter: {
    defaultHandoff: "Named reviewer",
    reply: "I compared the operations signals and wrote one verdict with the evidence beside it. The decision stays with a named reviewer.",
    compliance: "Verdicts are proposed; named people decide.",
  },
  verifier: {
    defaultHandoff: "Named reviewer",
    reply: "I checked the evidence packet and the scorecards and brought the record to the two-person gate. A named reviewer signs.",
    compliance: "Two named people sign before a credential is issued.",
  },
  steward: {
    defaultHandoff: "Named reviewer",
    reply: "I checked the roles, the required approvals and the dated record. Every entry names the person who decided and when.",
    compliance: "A named person approves; corrections are new entries.",
  },
  companion: {
    defaultHandoff: "Named reviewer",
    reply: "I drafted a build plan from approved blocks and a ready flow. Your team builds it and a named expert approves the release.",
    compliance: "Your team builds; the record stays.",
  },
  bridge: {
    defaultHandoff: "Named reviewer",
    reply: "I mapped the directory, work tasks and signed records so approved work moves in and signed records move out.",
    compliance: "Connected systems follow the same role access and human approval rules.",
  },
};

/** Ask a Pyxis-owned suite specialist. Same stops: draft, hand off, stop for a named reviewer. */
export function routeSuiteMessage(
  workerId: SuiteCrewName,
  message: string,
): SuiteRoute {
  const crew = SUITE_CREW_AT_WORK.find((row) => row.id === workerId);
  if (!crew) throw new Error(`No suite specialist exists for ${workerId}.`);
  const rules = SUITE_RULES[workerId];
  const text = message.trim() || "Please give me a status update.";
  const asksApproval = APPROVAL_PATTERN.test(text);
  const asksHandoff = HANDOFF_PATTERN.test(text);

  let kind: DepartmentRouteKind = "answer";
  let handoffTo: string | null = null;

  if (asksApproval) {
    kind = "approval";
    handoffTo = "Named reviewer";
  } else if (asksHandoff) {
    kind = "handoff";
    handoffTo = rules.defaultHandoff ?? "Named reviewer";
  }

  return {
    workerId,
    workerName: crew.name,
    department: crew.role,
    realm: crew.groupLabel,
    kind,
    reply: `${crew.name}: ${rules.reply} You asked: “${text.slice(0, 140)}${text.length > 140 ? "…" : ""}”`,
    handoffTo,
    steps: [
      `${crew.windowTitle} · ${crew.windowMeta}`,
      ...crew.rows.map((row) => `${row.label} — ${row.meta}`),
      crew.footer,
    ],
    compliance: rules.compliance,
  };
}

/** Sample requests an employee can send to a suite specialist in the team room. */
export const SUITE_PROMPTS: readonly { label: string; workerId: SuiteCrewName; text: string }[] = [
  { label: "Ask Forge for a lesson draft", workerId: "forge", text: "Draft a classroom lesson from the quality standard and send it for expert approval." },
  { label: "Ask Gauge for a baseline", workerId: "gauge", text: "Build a starting check for a new quality reviewer from real tasks." },
  { label: "Ask Weaver for the map", workerId: "weaver", text: "Show the handoff from Sales to Legal in the Workforce Map." },
  { label: "Ask Steward about the record", workerId: "steward", text: "Who approved the vendor review and when? Show the dated record." },
  { label: "Ask Verifier for the two-person gate", workerId: "verifier", text: "Check the evidence packet and prepare the credential for sign-off." },
  { label: "Ask Companion for a build plan", workerId: "companion", text: "Draft a service desk flow build plan from approved blocks." },
];
