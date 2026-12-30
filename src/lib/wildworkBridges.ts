/**
 * Wildwork plug-in kits — the Wildwork-facing names for the GWG open-source
 * bridges that already exist in `sourceBridges.ts` and `emailDeliverability.ts`.
 *
 * The functions here do not reimplement parsing or checks. They reuse the
 * clean-room GWG adapters under one shape the Wildwork builder can queue as a
 * company worker draft:
 *
 *   buildWildworkWorkerDraft({ source, ... }) -> WildworkWorkerDraft
 *
 * Sources and licence position:
 *   - AutoGPT (Significant-Gravitas/AutoGPT): goal and plan parsing from the
 *     MIT-licensed parts; no AutoGPT code is executed. PolyForm Shield code in
 *     `autogpt_platform` is never used.
 *   - n8n (n8n-io/n8n): exported workflow JSON is mapped as data only. No n8n
 *     source code or runtime is copied or run.
 *   - Twenty (twentyhq/twenty): read-only CRM lookup shapes. No AGPLv3 code is
 *     copied and nothing is written back.
 *   - check-if-email-exists (reacherhq/check-if-email-exists): MIT, clean-room
 *     TypeScript adaptation in `emailDeliverability.ts`.
 *   - Huginn (huginn/huginn): MIT, monitor export becomes one dated event
 *     record. Command and script agents stay blocked.
 *
 * Every source keeps the same rule: read or draft only, block unsafe steps, and
 * stop for a named person before release. Attribution is in
 * THIRD-PARTY-NOTICES.md and the licence texts are in docs/third-party/.
 */
import type { ProofCrewName } from "../components/gwg/proofCrew";
import {
  DEFAULT_HUGINN_SAMPLE,
  DEFAULT_N8N_SAMPLE,
  buildTwentyLookup,
  parseAutoGptPlan,
  parseHuginnMonitor,
  parseN8nWorkflow,
  twentyDraftNote,
  type BridgeApproval,
} from "./sourceBridges";
import {
  checkEmailDeliverability,
  type EmailCheckResult,
  type MailRecordResolver,
} from "./emailDeliverability";

export type WildworkImportSource = "autogpt" | "n8n" | "twenty" | "huginn" | "email";

export type WildworkWorkerStep = {
  order: number;
  title: string;
  block: string;
  approval: BridgeApproval;
  note: string;
};

export type WildworkWorkerDraft = {
  source: WildworkImportSource;
  sourceLabel: string;
  repo: string;
  license: string;
  adaptation: "clean-room adapter" | "import as data" | "read-only connector";
  title: string;
  summary: string;
  steps: WildworkWorkerStep[];
  blocked: number;
  drafts: number;
  requiresReview: boolean;
  /** True only when no step is blocked. A blocked draft cannot join the company list. */
  canQueue: boolean;
  foundationKey: string;
  workerId: ProofCrewName;
  nextStop: string;
};

export type WildworkImportInput = {
  source: WildworkImportSource;
  /** Plan text for AutoGPT, workflow or monitor JSON for n8n and Huginn, email for the mail check. */
  payload: string;
  /** AutoGPT goal. */
  goal?: string;
  /** Twenty CRM object: people, companies or opportunities. */
  object?: string;
  /** Twenty lookup query. */
  query?: string;
  /** Optional mail-record lookup; omitted means the check never guesses. */
  resolveMailRecords?: MailRecordResolver;
};

export type WildworkImportResult =
  | { ok: true; value: WildworkWorkerDraft }
  | { ok: false; error: string };

export type WildworkPluginSourceInfo = {
  id: WildworkImportSource;
  label: string;
  repo: string;
  license: string;
  adaptation: WildworkWorkerDraft["adaptation"];
  blurb: string;
  inputLabel: string;
  inputHint: string;
  samplePayload: string;
  sampleGoal?: string;
  sampleObject?: "people" | "companies" | "opportunities";
  /** The GWG foundation the draft starts from. The job stays fixed on that foundation. */
  foundationKey: string;
  workerId: ProofCrewName;
};

/** The five bridge sources shown in the Wildwork builder, with safe samples. */
export const WILDWORK_PLUGIN_SOURCES: readonly WildworkPluginSourceInfo[] = [
  {
    id: "n8n",
    label: "n8n workflow",
    repo: "n8n-io/n8n",
    license: "Sustainable Use License · import as data only",
    adaptation: "import as data",
    blurb: "Paste an exported workflow. Each node becomes a GWG block. Code and shell nodes stay blocked.",
    inputLabel: "n8n workflow JSON",
    inputHint: "Export the workflow from n8n, paste the JSON text, then test the import. GWG never runs the workflow.",
    samplePayload: DEFAULT_N8N_SAMPLE,
    foundationKey: "operations-dispatch",
    workerId: "doer",
  },
  {
    id: "autogpt",
    label: "AutoGPT plan",
    repo: "Significant-Gravitas/AutoGPT",
    license: "MIT outside autogpt_platform · PolyForm Shield never used",
    adaptation: "clean-room adapter",
    blurb: "Turn a goal and a plain-text plan into ordered steps. Reads stay read-only; writes become drafts.",
    inputLabel: "AutoGPT plan, one step per line",
    inputHint: "Paste the goal and plan steps. Shell, payment and deploy steps are blocked and need a safe rewrite.",
    samplePayload: [
      "Read open supplier requests from the shared queue",
      "Draft a follow-up email to each supplier",
      "Run shell command to update the ERP record",
      "Summarize the replies for the quality reviewer",
    ].join("\n"),
    sampleGoal: "Chase open supplier checks before the daily review",
    foundationKey: "operations-dispatch",
    workerId: "doer",
  },
  {
    id: "twenty",
    label: "Twenty CRM lookup",
    repo: "twentyhq/twenty",
    license: "AGPLv3 · read-only lookup, no code copied",
    adaptation: "read-only connector",
    blurb: "Choose a CRM object and a search term. The worker reads the fields and drafts a note for a person.",
    inputLabel: "Lookup query",
    inputHint: "Type at least two characters. GWG reads standard objects only and never writes back to Twenty.",
    samplePayload: "Northwind",
    sampleObject: "companies",
    foundationKey: "sales-pitch",
    workerId: "coach",
  },
  {
    id: "huginn",
    label: "Huginn monitor",
    repo: "huginn/huginn",
    license: "MIT · clean-room adapter",
    adaptation: "clean-room adapter",
    blurb: "Turn a read-only watcher into one dated event record for a person to review. Script agents are blocked.",
    inputLabel: "Huginn agent export JSON",
    inputHint: "Paste a Website, RSS, weather, digest or mailbox monitor export. Command and script agents stay blocked.",
    samplePayload: DEFAULT_HUGINN_SAMPLE,
    foundationKey: "it-trace",
    workerId: "proofer",
  },
  {
    id: "email",
    label: "Check-if-email-exists check",
    repo: "reacherhq/check-if-email-exists",
    license: "MIT · clean-room adapter",
    adaptation: "clean-room adapter",
    blurb: "Run the four-step contact check: syntax, role account, disposable domain and mail records.",
    inputLabel: "Work email to check",
    inputHint: "Enter one work email. A role or personal mailbox is marked risky; a throwaway domain is refused.",
    samplePayload: "m.okafor@acme.com",
    foundationKey: "marketing-spark",
    workerId: "scout",
  },
];

export function pluginSourceInfo(source: WildworkImportSource): WildworkPluginSourceInfo {
  const info = WILDWORK_PLUGIN_SOURCES.find((row) => row.id === source);
  if (!info) throw new Error(`Unsupported Wildwork import source: ${source}`);
  return info;
}

function fromBridgeSteps(
  steps: readonly { order: number; title: string; gwgBlock: string; approval: BridgeApproval; note: string }[],
): WildworkWorkerStep[] {
  return steps.map((step) => ({
    order: step.order,
    title: step.title,
    block: step.gwgBlock,
    approval: step.approval,
    note: step.note,
  }));
}

function finish(
  info: WildworkPluginSourceInfo,
  draft: Pick<WildworkWorkerDraft, "title" | "summary" | "steps">,
  nextStop: string,
): WildworkImportResult {
  const blocked = draft.steps.filter((step) => step.approval === "blocked").length;
  const drafts = draft.steps.filter((step) => step.approval === "draft_for_review").length;
  return {
    ok: true,
    value: {
      source: info.id,
      sourceLabel: info.label,
      repo: info.repo,
      license: info.license,
      adaptation: info.adaptation,
      title: draft.title,
      summary: draft.summary,
      steps: draft.steps,
      blocked,
      drafts,
      requiresReview: drafts > 0 || blocked > 0,
      canQueue: blocked === 0 && draft.steps.length > 0,
      foundationKey: info.foundationKey,
      workerId: info.workerId,
      nextStop,
    },
  };
}

function emailDraft(result: EmailCheckResult): WildworkImportResult {
  const info = pluginSourceInfo("email");
  if (result.reasons.includes("invalid_syntax")) {
    return { ok: false, error: "Enter a valid work email, for example name@company.com." };
  }
  const ok = result.verdict === "deliverable";
  const steps: WildworkWorkerStep[] = [
    {
      order: 1,
      title: `Check contact: ${result.normalized}`,
      block: "Read-only contact check",
      approval: "read_only",
      note: result.summary,
    },
    {
      order: 2,
      title: ok ? "Draft the first message for review" : "Choose a different address before any outreach",
      block: ok ? "Draft with named reviewer" : "Blocked: contact check did not pass",
      approval: ok ? "draft_for_review" : "blocked",
      note: ok
        ? "The worker may draft. A named person approves before anything sends."
        : "Role, personal or unreachable mailboxes need a named person to choose another route.",
    },
  ];
  const title = `Contact check: ${result.normalized}`;
  return finish(
    info,
    {
      title,
      summary: `${result.summary} Verdict: ${result.verdict}.`,
      steps,
    },
    "A named person approves any message before it sends.",
  );
}

/**
 * Run one existing bridge adapter and return a Wildwork worker draft.
 * This is the single entry point the Wildwork builder calls. It adds no
 * execution, no network call and no write.
 */
export async function buildWildworkWorkerDraft(input: WildworkImportInput): Promise<WildworkImportResult> {
  const info = WILDWORK_PLUGIN_SOURCES.find((row) => row.id === input.source);
  if (!info) return { ok: false, error: "Choose a supported import source." };
  const payload = input.payload ?? "";

  if (input.source === "autogpt") {
    const parsed = parseAutoGptPlan(input.goal ?? "", payload);
    if (!parsed.ok) return { ok: false, error: parsed.error };
    const steps: WildworkWorkerStep[] = parsed.value.steps.map((step) => ({
      order: step.order,
      title: step.instruction,
      block: step.gwgBlock,
      approval: step.mode,
      note:
        step.mode === "blocked"
          ? "Shell, payment and deploy steps are blocked. Rewrite this step with approved GWG blocks."
          : step.mode === "draft_for_review"
            ? "Draft only. A named reviewer approves before anything sends or changes."
            : "Reads approved data only.",
    }));
    return finish(
      info,
      {
        title: `AutoGPT plan: ${parsed.value.goal}`,
        summary: parsed.value.summary,
        steps,
      },
      "A named reviewer approves each draft before release.",
    );
  }

  if (input.source === "n8n") {
    const parsed = parseN8nWorkflow(payload);
    if (!parsed.ok) return { ok: false, error: parsed.error };
    return finish(
      info,
      {
        title: parsed.value.title,
        summary: parsed.value.summary,
        steps: fromBridgeSteps(parsed.value.steps),
      },
      "A person imports the plan. GWG never runs n8n and never runs the workflow.",
    );
  }

  if (input.source === "twenty") {
    const parsed = buildTwentyLookup(input.object ?? "companies", input.query ?? payload);
    if (!parsed.ok) return { ok: false, error: parsed.error };
    const plan = parsed.value;
    const note = twentyDraftNote(
      `${plan.object} "${plan.query}"`,
      "Read the approved fields and prepare the next step for the account owner.",
    );
    const steps: WildworkWorkerStep[] = [
      {
        order: 1,
        title: `Read ${plan.object} in the CRM`,
        block: "Read-only system lookup",
        approval: "read_only",
        note: `${plan.summary} Fields: ${plan.fields.join(", ")}.`,
      },
      {
        order: 2,
        title: "Draft a note for the account owner",
        block: "Draft with named reviewer",
        approval: "draft_for_review",
        note: `${note.body} A person approves before the note is saved.`,
      },
    ];
    return finish(
      info,
      {
        title: `CRM lookup: ${plan.object} · ${plan.query}`,
        summary: `${plan.summary} ${note.body}`,
        steps,
      },
      "The account owner approves any draft note. Nothing is written back to Twenty.",
    );
  }

  if (input.source === "huginn") {
    const parsed = parseHuginnMonitor(payload);
    if (!parsed.ok) return { ok: false, error: parsed.error };
    const record = parsed.value;
    if (record.status === "blocked") {
      return finish(
        info,
        {
          title: `Huginn monitor: ${record.agentName}`,
          summary: record.summary,
          steps: [
            {
              order: 1,
              title: `Blocked agent type: ${record.agentType}`,
              block: "Blocked: command and script agents are not imported",
              approval: "blocked",
              note: "Use a read-only Website, RSS, weather, digest or mailbox watcher instead.",
            },
          ],
        },
        "A person must replace this monitor with a read-only watcher before it can join the company list.",
      );
    }
    const event = record.event!;
    return finish(
      info,
      {
        title: `Huginn monitor: ${record.agentName}`,
        summary: record.summary,
        steps: [
          {
            order: 1,
            title: `Watch ${record.agentName} on schedule ${record.schedule}`,
            block: "Read-only monitor",
            approval: "read_only",
            note: `Agent type ${record.agentType}. The watcher observes only; it never runs commands.`,
          },
          {
            order: 2,
            title: `Review finding dated ${event.observedAt}`,
            block: "Dated event record",
            approval: "draft_for_review",
            note: `${event.finding} Source: ${event.sourceLabel}. No named approver is attached yet.`,
          },
        ],
      },
      "A person reviews the dated finding before any action.",
    );
  }

  const checked = await checkEmailDeliverability(payload, {
    ...(input.resolveMailRecords ? { resolveMailRecords: input.resolveMailRecords } : {}),
  });
  return emailDraft(checked);
}
