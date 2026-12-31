import { useMemo, useState } from "react";
import { Check, FileUp, ShieldCheck, Sparkles } from "lucide-react";

type Draft = {
  id: string;
  title: string;
  role: string;
  task: string;
  status: "draft" | "approved";
};

type IntakeItem = {
  id: string;
  title: string;
  href: string;
  task: string;
};

const EXAMPLE_DRAFT = {
  title: "Quality check on a request pack",
  role: "Quality reviewer",
  task: "Decide whether a request can move forward and record the reason.",
  prompt:
    "Read the request pack. Write the decision, the source you checked and the note you would leave for the next team.",
  source: "Quality check standard · v1.4",
  rubric: [
    ["Decision quality", "Names the rule and the evidence."],
    ["Next step", "Leaves one next action with an owner."],
  ] as [string, string][],
};

const DEMO_BUILDER_PRESETS = [
  {
    id: "knowledge-guide",
    label: "SOP knowledge guide",
    role: "Knowledge assistant",
    outcome: "A cited answer from approved knowledge only. No draft, write or external call.",
    tools: ["Read approved SOP", "Read aggregate task evidence"],
    modelProfile: "economy",
    gate: "0.85+ over 3 cases",
    dual: false,
    botKind: "custom",
  },
  {
    id: "lesson-drafter",
    label: "SOP lesson drafter",
    role: "Learning designer",
    outcome: "A lesson outline and curriculum draft, tied to one approved SOP, awaiting human approval.",
    tools: ["Read approved SOP", "Draft lesson outline"],
    modelProfile: "balanced",
    gate: "0.85+ over 3 cases",
    dual: false,
    botKind: "sop_curriculum",
  },
  {
    id: "practice-drafter",
    label: "Task practice drafter",
    role: "Practice designer",
    outcome: "A practice draft tied to a real mined task, awaiting approval.",
    tools: ["Read aggregate task evidence", "Draft practice activity"],
    modelProfile: "balanced",
    gate: "0.80+ over 3 cases",
    dual: false,
    botKind: "task_miner",
  },
  {
    id: "evidence-reviewer",
    label: "Evidence reviewer",
    role: "Evidence reviewer",
    outcome: "An evidence packet with a recorded dual review gate.",
    tools: ["Build reviewer packet", "Read recent audit events"],
    modelProfile: "quality",
    gate: "0.90+ over 3 cases + two reviewers",
    dual: true,
    botKind: "reviewer",
  },
  {
    id: "request-triage",
    label: "Request triage flow",
    role: "Request intake coordinator",
    outcome: "A reviewed reply draft marked Draft Ready or Escalated, with a cited source. Nothing sends itself.",
    tools: ["Review the grounded triage draft", "List the flow catalog", "Read the flow playbook", "Draft the workflow plan"],
    modelProfile: "balanced",
    gate: "0.85+ over 3 cases",
    dual: false,
    botKind: "custom",
  },
  {
    id: "ops-reporting",
    label: "Ops digest flow",
    role: "Operations reporting analyst",
    outcome: "A deterministic digest verdict with status, missing signals, alert candidate and a safe summary. A person decides whether to alert.",
    tools: ["Evaluate structured digest signals"],
    modelProfile: "balanced",
    gate: "0.85+ over 3 cases",
    dual: false,
    botKind: "custom",
  },
];

const DEMO_FLOW_LIBRARY = [
  ["Pyxis Dispatch", "Request triage · review result (Draft Ready or Escalated) plus a workflow plan draft"],
  ["Pyxis Sentinel", "Incident triage · trigger rule and four-section runbook check plus a workflow plan draft"],
  ["Pyxis Relay", "Access onboarding · trigger rule check and least-privilege checklist plus a workflow plan draft"],
  ["Pyxis Steward", "Document intake · trigger rule check and required-field checklist plus a workflow plan draft"],
  ["Pyxis Meter", "Ops digest · unavailable sources reported, age threshold, throttled alert candidate"],
  ["Pyxis Warden", "Vendor review · trigger rule check and evidence checklist plus a workflow plan draft"],
] as const;

const DEMO_BUILDER_STEPS = [
  ["Start from one approved source", "One role, one task and one SOP. Structured fields only; no raw prompts."],
  ["Pick a preset, not a blank page", "Load the preset that matches the job; keep only the tools the job needs."],
  ["Read the manifest before you create", "Check tools, model profile, approval policy, limits and eval gate."],
  ["Keep a short runbook for people", "Purpose, inputs, tools, step order, boundaries and eval. Never loaded as a prompt."],
  ["Test in drafts, then record the score", "Meet the case count and score gate. The evaluator cannot approve the same version."],
  ["Second admin, activate, then watch runs", "No draft or bot signs, approves or publishes. Every run and approval is recorded."],
] as const;

function demoBuilderScaffold(
  preset: (typeof DEMO_BUILDER_PRESETS)[number],
  name: string,
  outcome: string,
  includeBot: boolean,
) {
  const cleanName = name.trim() || preset.label;
  const slug =
    cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 34) || "agent-preset";
  const cleanOutcome = outcome.trim() || preset.outcome;
  const runbook = [
    `# ${cleanName}`,
    "",
    "Draft runbook generated by the Pyxis agent builder guide.",
    "This document is for people; the runtime never loads it as a prompt.",
    "",
    `- Preset: ${preset.label} (${preset.id})`,
    `- Role: ${preset.role}`,
    `- Instructions reference: agent-runbooks/${slug}.md`,
    `- Approval gate: ${preset.gate}`,
    "- Status: draft. Nothing runs until an evaluation passes and a second admin approves.",
    "",
    "## Purpose",
    cleanOutcome,
    "",
    "## Allowed tools (read or draft only)",
    ...preset.tools.map((tool) => `- ${tool}`),
    "",
    "## Boundaries",
    "- Structured input only. External egress off. Raw input retention off.",
    "- Agents read or draft. People approve writes. No agent signs or publishes.",
    "",
    "## Bot gateway draft",
    includeBot
      ? `- ${slug}-bot (${preset.botKind}). Draft only; a second admin approves it separately.`
      : "- Not requested for this preset.",
  ].join("\n");
  const manifest = {
    schemaVersion: "gwg.agent-manifest/1.0",
    instructionsRef: `agent-runbooks/${slug}.md`,
    modelProfile: preset.modelProfile,
    tools: preset.tools,
    guardrails: {
      structuredInputOnly: true,
      requireCitedSources: true,
      allowExternalEgress: false,
      retainRawInput: false,
    },
    approvalPolicy: "before_draft",
    requiresDualApproval: preset.dual,
    evalGate: preset.id === "practice-drafter" ? { minScore: 0.8, minCases: 3 } : preset.id === "evidence-reviewer" ? { minScore: 0.9, minCases: 3 } : { minScore: 0.85, minCases: 3 },
  };
  return { slug, runbook, manifest };
}

const SAMPLE_MANIFEST = `<manifest identifier="QC-2026">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations>
    <organization identifier="ORG-1">
      <title>Quality check — three checks</title>
      <item identifier="I-1" identifierref="R-1"><title>Check the request detail</title></item>
      <item identifier="I-2" identifierref="R-2"><title>Review the supporting record</title></item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="R-1" href="module-1/index.html" adlcp:scormtype="sco" />
    <resource identifier="R-2" href="module-2/index.html" adlcp:scormtype="sco" />
  </resources>
</manifest>`;

function safeDemoHref(value: string): string {
  const href = value.trim().replace(/^\.\//, "");
  if (!href || href.startsWith("/") || href.startsWith("\\")) return "";
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return "";
  if (href.split(/[\\/]/).includes("..")) return "";
  return href.slice(0, 500);
}

function parseManifest(xml: string): IntakeItem[] {
  if (/<!DOCTYPE|<!ENTITY|<\s*script\b/i.test(xml)) return [];
  const resources = new Map<string, string>();
  const resourceRe = /<resource\b([^>]*?)(?:\/>|>[\s\S]*?<\/resource>)/gi;
  let resource = resourceRe.exec(xml);
  while (resource) {
    const identifier = /identifier\s*=\s*"([^"]+)"/i.exec(resource[1])?.[1];
    const href = safeDemoHref(/href\s*=\s*"([^"]+)"/i.exec(resource[1])?.[1] ?? "");
    if (identifier && href) resources.set(identifier, href);
    resource = resourceRe.exec(xml);
  }

  const items: IntakeItem[] = [];
  const itemRe = /<item\b([^>]*)>([\s\S]*?)<\/item>/gi;
  let item = itemRe.exec(xml);
  while (item) {
    const ref = /identifierref\s*=\s*"([^"]+)"/i.exec(item[1])?.[1];
    const title = /<title>([\s\S]*?)<\/title>/i.exec(item[2])?.[1]?.trim();
    if (ref && title && resources.has(ref)) {
      items.push({ id: ref, title, href: resources.get(ref) ?? "", task: "" });
    }
    item = itemRe.exec(xml);
  }
  if (items.length) return items.slice(0, 200);
  return [...resources.entries()].slice(0, 200).map(([id, href]) => ({
    id,
    title: href.split("/").pop()?.replace(/\.[a-z0-9]+$/i, "") ?? id,
    href,
    task: "",
  }));
}

export function PlatformAdditions() {
  const [tab, setTab] = useState<"author" | "intake" | "trust" | "builder">("author");
  const [draft, setDraft] = useState(EXAMPLE_DRAFT);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [manifest, setManifest] = useState(SAMPLE_MANIFEST);
  const [items, setItems] = useState<IntakeItem[]>(() => parseManifest(SAMPLE_MANIFEST));
  const [authorError, setAuthorError] = useState("");
  const [builderPresetId, setBuilderPresetId] = useState("lesson-drafter");
  const [builderName, setBuilderName] = useState("SOP lesson drafter");
  const [builderOutcome, setBuilderOutcome] = useState(DEMO_BUILDER_PRESETS[1]!.outcome);
  const [builderBot, setBuilderBot] = useState(true);
  const [builderDrafts, setBuilderDrafts] = useState<{ id: string; name: string; slug: string }[]>([]);

  const parsedCount = useMemo(() => items.length, [items]);
  const builderPreset =
    DEMO_BUILDER_PRESETS.find((preset) => preset.id === builderPresetId) ?? DEMO_BUILDER_PRESETS[1]!;
  const builderScaffold = useMemo(
    () => demoBuilderScaffold(builderPreset, builderName, builderOutcome, builderBot),
    [builderPreset, builderName, builderOutcome, builderBot],
  );

  function chooseBuilderPreset(id: string) {
    const next = DEMO_BUILDER_PRESETS.find((preset) => preset.id === id);
    if (!next) return;
    setBuilderPresetId(next.id);
    setBuilderName(next.label);
    setBuilderOutcome(next.outcome);
  }

  function createDemoBuilderDraft() {
    if (builderName.trim().length < 3) return;
    const count = builderDrafts.length + 1;
    setBuilderDrafts((current) => [
      { id: `builder-${count}`, name: builderName.trim(), slug: builderScaffold.slug },
      ...current,
    ]);
  }

  function saveDraft() {
    const missing =
      !draft.title.trim() ||
      !draft.role.trim() ||
      !draft.task.trim() ||
      !draft.prompt.trim() ||
      !draft.source.trim() ||
      draft.rubric.some(([label, guidance]) => !label.trim() || !guidance.trim());
    if (missing) {
      setAuthorError("Add a role, source and every criterion before saving.");
      return;
    }
    setAuthorError("");
    setDrafts((current) => [
      { id: `draft-${current.length + 1}`, title: draft.title, role: draft.role, task: draft.task, status: "draft" },
      ...current,
    ]);
  }

  function approveDraft(id: string) {
    setDrafts((current) =>
      current.map((row) => (row.id === id ? { ...row, status: "approved" } : row)),
    );
  }

  function mapItem(id: string, task: string) {
    setItems((current) => current.map((row) => (row.id === id ? { ...row, task } : row)));
  }

  return (
    <div className="fw-panel fw-platform">
      <div className="fw-studio__title fw-panel__title">
        <div>
          <p className="fw-kicker">Build / source and practice</p>
          <h1>
            From source
            <br />
            <em>to practice.</em>
          </h1>
          <p>
            Two work tools for building practice: a practice design studio
            and a content intake tool for existing course packages. Drafts from
            both tools follow the same approval path. All figures and records are
            illustrative.
          </p>
        </div>
        <span className="fw-panel__tag">Demo only</span>
      </div>

      <div className="fw-platform__tabs" role="tablist" aria-label="Platform additions">
        {[
          ["author", "Practice design"],
          ["intake", "Content intake"],
          ["trust", "Trust and governance"],
          ["builder", "Agent builder"],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            className={tab === key ? "is-active" : ""}
            onClick={() => setTab(key as typeof tab)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "author" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Drafts</span>
              <b>{drafts.length}</b>
              <small>Organization-owned</small>
            </div>
            <div className="fw-panel__stat">
              <span>Approved</span>
              <b>{drafts.filter((row) => row.status === "approved").length}</b>
              <small>Admin decision</small>
            </div>
            <div className="fw-panel__stat">
              <span>Criteria</span>
              <b>{draft.rubric.length}</b>
              <small>Learner and manager</small>
            </div>
            <div className="fw-panel__stat">
              <span>Source</span>
              <b>1</b>
              <small>Named standard</small>
            </div>
          </div>

          <div className="fw-platform__grid">
            <label className="fw-platform__field">
              <span>Title</span>
              <input
                value={draft.title}
                onChange={(event) => setDraft({ ...draft, title: event.target.value })}
              />
            </label>
            <label className="fw-platform__field">
              <span>Role</span>
              <input
                value={draft.role}
                onChange={(event) => setDraft({ ...draft, role: event.target.value })}
              />
            </label>
            <label className="fw-platform__field fw-platform__field--wide">
              <span>Work task</span>
              <input
                value={draft.task}
                onChange={(event) => setDraft({ ...draft, task: event.target.value })}
              />
            </label>
            <label className="fw-platform__field fw-platform__field--wide">
              <span>Learner prompt</span>
              <textarea
                rows={3}
                value={draft.prompt}
                onChange={(event) => setDraft({ ...draft, prompt: event.target.value })}
              />
            </label>
            <label className="fw-platform__field">
              <span>Source</span>
              <input
                value={draft.source}
                onChange={(event) => setDraft({ ...draft, source: event.target.value })}
              />
            </label>
            <div className="fw-platform__field">
              <span>Criteria</span>
              <div className="fw-platform__rubric">
                {draft.rubric.map(([label, guidance]) => (
                  <p key={label}>
                    <b>{label}</b> {guidance}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="fw-panel__actions">
            <button className="fw-button" type="button" onClick={saveDraft}>
              Save draft <Sparkles />
            </button>
            <span className="fw-mono fw-platform__hint">
              {authorError || "A draft is not evidence. A person approves every draft."}
            </span>
          </div>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Organization drafts</span>
                <h2>One role, one real task.</h2>
              </div>
              <span className="fw-panel__demo">Demo only</span>
            </div>
            {drafts.length === 0 ? (
              <p className="fw-panel__note">No drafts yet. Save the example to see the approval state.</p>
            ) : (
              <div className="fw-platform__list">
                {drafts.map((row) => (
                  <div key={row.id} className="fw-platform__row">
                    <div>
                      <b>{row.title}</b>
                      <span>
                        {row.role} · {row.task}
                      </span>
                    </div>
                    <span className={`fw-platform__pill ${row.status === "approved" ? "is-approved" : ""}`}>
                      {row.status === "approved" ? <Check /> : null}
                      {row.status}
                    </span>
                    {row.status === "draft" ? (
                      <button className="fw-button fw-button--ghost" type="button" onClick={() => approveDraft(row.id)}>
                        Approve <ShieldCheck />
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      ) : null}

      {tab === "intake" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Format</span>
              <b>1.2</b>
              <small>SCORM package</small>
            </div>
            <div className="fw-panel__stat">
              <span>Items</span>
              <b>{parsedCount}</b>
              <small>Source references</small>
            </div>
            <div className="fw-panel__stat">
              <span>Mapped</span>
              <b>{items.filter((row) => row.task.trim()).length}</b>
              <small>To work tasks</small>
            </div>
            <div className="fw-panel__stat">
              <span>Practice path</span>
              <b>0</b>
              <small>Not created</small>
            </div>
          </div>

          <div className="fw-platform__grid">
            <div className="fw-platform__field fw-platform__field--wide">
              <span>Package file</span>
              <details className="fw-platform__package">
                <summary>View or paste the sample package file</summary>
                <textarea
                  rows={8}
                  aria-label="Sample package file"
                  value={manifest}
                  onChange={(event) => {
                    setManifest(event.target.value);
                    setItems(parseManifest(event.target.value));
                  }}
                />
              </details>
            </div>
            <label className="fw-platform__field">
              <span>Package location</span>
              <input value="https://content.example/quality-check/" readOnly />
            </label>
          </div>

          <div className="fw-panel__actions">
            <button
              className="fw-button"
              type="button"
              onClick={() => setItems(parseManifest(manifest))}
            >
              Read package <FileUp />
            </button>
            <span className="fw-mono fw-platform__hint">Source only. No package files leave your systems.</span>
          </div>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Item mapping</span>
                <h2>Map the source to the work.</h2>
              </div>
              <span className="fw-panel__demo">Illustrative</span>
            </div>
            <div className="fw-platform__list">
              {items.map((row) => (
                <div key={row.id} className="fw-platform__row fw-platform__row--intake">
                  <div>
                    <b>{row.title}</b>
                    <span className="fw-platform__mono">{row.href}</span>
                  </div>
                  <input
                    value={row.task}
                    placeholder="Check the request detail before release."
                    onChange={(event) => mapItem(row.id, event.target.value)}
                  />
                </div>
              ))}
            </div>
          </section>
        </>
      ) : null}

      {tab === "trust" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Questionnaire</span>
              <b>26</b>
              <small>CAIQ-Lite controls</small>
            </div>
            <div className="fw-panel__stat">
              <span>Contract pack</span>
              <b>5</b>
              <small>MSA, DPA, BAA, SLA, NDA</small>
            </div>
            <div className="fw-panel__stat">
              <span>Charter pillars</span>
              <b>4</b>
              <small>Checked live</small>
            </div>
            <div className="fw-panel__stat">
              <span>OWASP readiness</span>
              <b>7/10</b>
              <small>Self-check, not a test</small>
            </div>
          </div>

          <div className="fw-platform__list">
            <div className="fw-platform__row">
              <div>
                <b>Vendor security questionnaire</b>
                <span>
                  26 answers drafted from live state · overrides kept separate with a required note · JSON export
                </span>
              </div>
              <span className="fw-platform__pill is-approved">
                <Check /> acknowledged
              </span>
            </div>
            <div className="fw-platform__row">
              <div>
                <b>Contract pack</b>
                <span>
                  Versioned drafts · legal approval bound to the exact version digest · local sign-off with a SHA-256 chain
                </span>
              </div>
              <span className="fw-platform__pill">local sign-off</span>
            </div>
            <div className="fw-platform__row">
              <div>
                <b>Responsible AI Charter</b>
                <span>Fairness, privacy, transparency and accountability · live sweep against real records</span>
              </div>
              <span className="fw-platform__pill is-approved">
                <Check /> 4 / 4 pass
              </span>
            </div>
            <div className="fw-platform__row">
              <div>
                <b>SLA monitor</b>
                <span>
                  Availability 99.9% · p95 latency 500 ms · error rate 0.5% · data freshness 60 min · credits once per open breach
                </span>
              </div>
              <span className="fw-platform__pill">measured from events</span>
            </div>
            <div className="fw-platform__row">
              <div>
                <b>Tenant controls</b>
                <span>
                  Data-region record · white-label branding · domain tokens stored as hashes · email templates · feature flags with
                  kill switches and stable rollout buckets
                </span>
              </div>
              <span className="fw-platform__pill">per company</span>
            </div>
            <div className="fw-platform__row">
              <div>
                <b>Pen-test readiness</b>
                <span>
                  Pyxis staff only · engagement scope · findings with 24h / 72h / 30d / 90d windows · readiness pack only
                </span>
              </div>
              <span className="fw-platform__pill">staff only</span>
            </div>
          </div>

          <p className="fw-panel__note">
            Demo only. Figures and records are illustrative. In the platform, trust panels live in the Proof Center and read the
            signed-in company&apos;s own live records; the pen-test readiness tab appears only for Pyxis platform staff.
          </p>
        </>
      ) : null}

      {tab === "builder" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Sample presets</span>
              <b>6</b>
              <small>From 12 platform presets</small>
            </div>
            <div className="fw-panel__stat">
              <span>Allowed tools</span>
              <b>17</b>
              <small>Read or draft only</small>
            </div>
            <div className="fw-panel__stat">
              <span>Write tools</span>
              <b>0</b>
              <small>People approve writes</small>
            </div>
            <div className="fw-panel__stat">
              <span>Release gate</span>
              <b>2</b>
              <small>Eval, then a second admin</small>
            </div>
          </div>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Pyxis Flow Library</span>
                <h2>Ready flows: an agent, a workflow and a companion bot.</h2>
              </div>
              <span className="fw-panel__demo">Demo only</span>
            </div>
            <div className="fw-platform__list">
              {DEMO_FLOW_LIBRARY.map(([name, detail]) => (
                <div key={name} className="fw-platform__row">
                  <div>
                    <b>{name}</b>
                    <span>{detail}</span>
                  </div>
                  <span className="fw-platform__pill">agent + workflow + bot</span>
                </div>
              ))}
            </div>
          </section>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">The guide</span>
                <h2>Six steps from source to a governed run.</h2>
              </div>
              <span className="fw-panel__demo">Demo only</span>
            </div>
            <div className="fw-platform__list">
              {DEMO_BUILDER_STEPS.map(([title, detail], index) => (
                <div key={title} className="fw-platform__row">
                  <div>
                    <b>
                      {index + 1}. {title}
                    </b>
                    <span>{detail}</span>
                  </div>
                  <span className="fw-platform__pill">
                    {index === 0 ? "source" : index === 4 ? "eval gate" : index === 5 ? "second admin" : "draft only"}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <div className="fw-platform__grid">
            <label className="fw-platform__field">
              <span>Preset</span>
              <select value={builderPresetId} onChange={(event) => chooseBuilderPreset(event.target.value)}>
                {DEMO_BUILDER_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="fw-platform__field">
              <span>Agent name</span>
              <input value={builderName} maxLength={60} onChange={(event) => setBuilderName(event.target.value)} />
            </label>
            <label className="fw-platform__field fw-platform__field--wide">
              <span>Outcome</span>
              <input value={builderOutcome} maxLength={240} onChange={(event) => setBuilderOutcome(event.target.value)} />
            </label>
            <div className="fw-platform__field fw-platform__field--wide">
              <span>Preset parameters</span>
              <div className="fw-platform__rubric">
                <p>
                  <b>Role</b> {builderPreset.role}
                </p>
                <p>
                  <b>Tools</b> {builderPreset.tools.join(", ")} (read or draft only)
                </p>
                <p>
                  <b>Eval gate</b> {builderPreset.gate}
                </p>
                <p>
                  <b>Slug</b> {builderScaffold.slug}
                </p>
              </div>
            </div>
            <label className="fw-platform__field fw-platform__field--wide">
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input type="checkbox" checked={builderBot} onChange={(event) => setBuilderBot(event.target.checked)} />
                Also create a matching bot gateway draft (never published here)
              </span>
            </label>
          </div>

          <div className="fw-panel__actions">
            <button className="fw-button" type="button" onClick={createDemoBuilderDraft} disabled={builderName.trim().length < 3}>
              Create demo drafts <Sparkles />
            </button>
            <span className="fw-mono fw-platform__hint">
              {builderName.trim().length < 3
                ? "Add an agent name of at least 3 characters."
                : "Draft only. A person evaluates and a second admin approves first."}
            </span>
          </div>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Live preview</span>
                <h2>Manifest and runbook generated from preset parameters.</h2>
              </div>
              <span className="fw-panel__demo">Illustrative</span>
            </div>
            <div className="fw-platform__grid">
              <div className="fw-platform__field fw-platform__field--wide">
                <span>Runbook for people (never loaded as a prompt)</span>
                <pre className="fw-mono" style={{ margin: 0, maxHeight: 220, overflow: "auto", whiteSpace: "pre-wrap", fontSize: 11, lineHeight: 1.5 }}>
                  {builderScaffold.runbook}
                </pre>
              </div>
              <div className="fw-platform__field fw-platform__field--wide">
                <span>Agent manifest</span>
                <pre className="fw-mono" style={{ margin: 0, maxHeight: 220, overflow: "auto", whiteSpace: "pre-wrap", fontSize: 11, lineHeight: 1.5 }}>
                  {JSON.stringify(builderScaffold.manifest, null, 2)}
                </pre>
              </div>
            </div>
          </section>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Demo drafts</span>
                <h2>Created drafts wait for a person.</h2>
              </div>
              <span className="fw-panel__demo">Demo only</span>
            </div>
            {builderDrafts.length === 0 ? (
              <p className="fw-panel__note">No drafts yet. Create the example to see the draft state.</p>
            ) : (
              <div className="fw-platform__list">
                {builderDrafts.map((row) => (
                  <div key={row.id} className="fw-platform__row">
                    <div>
                      <b>{row.name}</b>
                      <span>
                        agent {row.slug} · workflow {row.slug} · runbook stored for people
                      </span>
                    </div>
                    <span className="fw-platform__pill">draft · needs eval</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <p className="fw-panel__note">
            Demo only. In the platform, the full guide and preview open to every approved member under Build agents, and the Pyxis Flow Library installs ready flows and shows the build guide for each one.
            A company admin can create draft agents, workflows, runbooks and optional bot drafts in one step; release
            still needs an evaluation and a second admin.
          </p>
        </>
      ) : null}

      <p className="fw-panel__note">
        Demo only. In the platform, each company's data stays separate, every change needs
        approval, every action is recorded, and drafts stay separate from published practice.
      </p>
    </div>
  );
}
