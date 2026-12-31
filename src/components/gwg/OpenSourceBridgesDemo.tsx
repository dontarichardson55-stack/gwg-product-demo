import { useState } from "react";
import {
  ArrowRight,
  Check,
  Code2,
  Database,
  MailCheck,
  Radar,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";
import {
  DEFAULT_HUGINN_SAMPLE,
  DEFAULT_N8N_SAMPLE,
  buildTwentyLookup,
  parseAutoGptPlan,
  parseHuginnMonitor,
  parseN8nWorkflow,
  twentyDraftNote,
  type AutoGptBridgePlan,
  type BridgePlan,
  type HuginnMonitorRecord,
  type ParseResult,
  type TwentyLookupPlan,
} from "../../lib/sourceBridges";
import {
  checkEmailDeliverability,
  type EmailCheckResult,
  type MailRecordResolver,
} from "../../lib/emailDeliverability";

type BridgeTab = "autogpt" | "n8n" | "twenty" | "email" | "huginn";

const TABS: [BridgeTab, string, string, typeof Sparkles][] = [
  ["autogpt", "AutoGPT", "Plan to approved steps", Sparkles],
  ["n8n", "n8n", "Workflow to Pyxis blocks", Workflow],
  ["twenty", "Twenty", "Read-only CRM lookup", Database],
  ["email", "check-if-email-exists", "Deliverability check", MailCheck],
  ["huginn", "Huginn", "Monitor to event record", Radar],
];

const REPO_SUMMARY: Record<
  BridgeTab,
  { repo: string; license: string; used: string; guardrail: string; status: string }
> = {
  autogpt: {
    repo: "Significant-Gravitas/AutoGPT",
    license: "MIT outside autogpt_platform; PolyForm Shield inside the platform folder",
    used: "Goal and plan parsing, step classification and a reviewer gate. No autonomous loop is imported.",
    guardrail: "Every write, send or delete becomes a draft for a named reviewer. Shell and admin steps are blocked.",
    status: "Clean-room adapter",
  },
  n8n: {
    repo: "n8n-io/n8n",
    license: "Sustainable Use License (fair-code, not OSI-approved)",
    used: "Exported workflow JSON is mapped to Pyxis blocks. No n8n source code and no n8n runtime are shipped.",
    guardrail: "Pyxis never executes the workflow. Code, shell and unrecognized nodes are blocked; writes wait for a person.",
    status: "Import bridge only",
  },
  twenty: {
    repo: "twentyhq/twenty",
    license: "Mostly AGPLv3; some folders carry commercial or MIT terms",
    used: "Read-only lookup shapes for people, companies and opportunities, plus draft notes.",
    guardrail: "No AGPL code is copied into Pyxis. Lookups never write back; notes are drafts a person approves.",
    status: "Read-only connector",
  },
  email: {
    repo: "reacherhq/check-if-email-exists",
    license: "MIT",
    used: "The four-step check: syntax, role account, disposable domain, then domain mail records.",
    guardrail: "No network call in this demo. A missing resolver reports unknown instead of guessing.",
    status: "MIT adaptation",
  },
  huginn: {
    repo: "huginn/huginn",
    license: "MIT",
    used: "Monitor agent export converted into one dated Pyxis event record.",
    guardrail: "Only read-only watchers become records. Command, shell and script agents are blocked.",
    status: "MIT adaptation",
  },
};

const DEMO_MAIL_RECORDS: MailRecordResolver = async (domain) => {
  if (domain === "nomail.invalid") return [];
  if (domain === "gmail.com" || domain === "mailinator.com") return ["sample.mx.invalid"];
  return [`mx.${domain}`];
};

function ResultError({ error }: { error: string }) {
  return (
    <p className="fw-bridges__error" role="alert">
      <X /> {error}
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/* AutoGPT                                                                    */
/* -------------------------------------------------------------------------- */

function AutoGptPanel() {
  const [goal, setGoal] = useState("Chase open supplier checks before the daily review");
  const [plan, setPlan] = useState(
    [
      "Read open supplier requests from the shared queue",
      "Draft a follow-up email to each supplier",
      "Run shell command to update the ERP record",
      "Summarize the replies for the quality reviewer",
    ].join("\n"),
  );
  const [result, setResult] = useState<ParseResult<AutoGptBridgePlan> | null>(null);
  const [gate, setGate] = useState(false);

  return (
    <div className="fw-bridges__grid">
      <div className="fw-bridges__form">
        <div className="fw-bridges__field">
          <label htmlFor="fw-ag-goal">Goal</label>
          <input id="fw-ag-goal" value={goal} onChange={(event) => setGoal(event.target.value)} maxLength={200} />
        </div>
        <div className="fw-bridges__field">
          <label htmlFor="fw-ag-plan">Plan — one step per line</label>
          <textarea
            id="fw-ag-plan"
            rows={6}
            value={plan}
            onChange={(event) => setPlan(event.target.value)}
            placeholder={"Read open requests\nDraft a reply\n..."}
          />
        </div>
        <div className="fw-bridges__actions">
          <button
            type="button"
            className="fw-button fw-button--solid"
            onClick={() => {
              setGate(false);
              setResult(parseAutoGptPlan(goal, plan));
            }}
          >
            <ArrowRight /> Map to Pyxis steps
          </button>
          <button
            type="button"
            className="fw-button fw-button--ghost"
            onClick={() => {
              setGoal("Chase open supplier checks before the daily review");
              setPlan(
                [
                  "Read open supplier requests from the shared queue",
                  "Draft a follow-up email to each supplier",
                  "Run shell command to update the ERP record",
                  "Summarize the replies for the quality reviewer",
                ].join("\n"),
              );
              setResult(null);
              setGate(false);
            }}
          >
            <RefreshCw /> Reset sample
          </button>
        </div>
      </div>
      <div className="fw-bridges__output" aria-live="polite">
        {!result ? (
          <div className="fw-bridges__empty">
            <Sparkles />
            <b>Map a plan to see the reviewer gate</b>
            <p>Each plan line becomes a Pyxis step marked read-only, draft for review or blocked.</p>
          </div>
        ) : !result.ok ? (
          <ResultError error={result.error} />
        ) : (
          <>
            <div className="fw-bridges__outhead">
              <div>
                <b>{result.value.goal}</b>
                <small>{result.value.summary}</small>
              </div>
              <span className="fw-pill fw-pill--gold">Auto-approved: no</span>
            </div>
            <ol className="fw-bridges__steps">
              {result.value.steps.map((step) => (
                <li key={step.order} className={`is-${step.mode}`}>
                  <span>{String(step.order).padStart(2, "0")}</span>
                  <div>
                    <b>{step.instruction}</b>
                    <small>{step.gwgBlock}</small>
                  </div>
                  <em>
                    {step.mode === "read_only" ? "Read only" : step.mode === "draft_for_review" ? "Draft · review" : "Blocked"}
                  </em>
                </li>
              ))}
            </ol>
            {result.value.requiresReview ? (
              <div className="fw-bridges__gate">
                <ShieldCheck />
                <div>
                  <b>Named reviewer gate</b>
                  <p>
                    Pyxis does not run this plan automatically. A named reviewer approves each draft; blocked
                    steps must be rewritten with approved blocks before they can be used.
                  </p>
                </div>
                <label className="fw-bridges__check">
                  <input type="checkbox" checked={gate} onChange={(event) => setGate(event.target.checked)} />
                  <span>I reviewed the blocked steps</span>
                </label>
                {gate ? <span className="fw-pill fw-pill--teal"><Check /> Ready for build review</span> : null}
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* n8n                                                                        */
/* -------------------------------------------------------------------------- */

function N8nPanel() {
  const [json, setJson] = useState(DEFAULT_N8N_SAMPLE);
  const [result, setResult] = useState<ParseResult<BridgePlan> | null>(null);
  return (
    <div className="fw-bridges__grid">
      <div className="fw-bridges__form">
        <div className="fw-bridges__field">
          <label htmlFor="fw-n8n-json">n8n workflow export (JSON)</label>
          <textarea
            id="fw-n8n-json"
            rows={11}
            value={json}
            onChange={(event) => setJson(event.target.value)}
            spellCheck={false}
          />
        </div>
        <div className="fw-bridges__actions">
          <button type="button" className="fw-button fw-button--solid" onClick={() => setResult(parseN8nWorkflow(json))}>
            <ArrowRight /> Import as Pyxis blocks
          </button>
          <button type="button" className="fw-button fw-button--ghost" onClick={() => { setJson(DEFAULT_N8N_SAMPLE); setResult(null); }}>
            <RefreshCw /> Reset sample
          </button>
        </div>
        <p className="fw-bridges__hint">
          Try adding a node with type <code>n8n-nodes-base.executeCommand</code> to see it blocked.
        </p>
      </div>
      <div className="fw-bridges__output" aria-live="polite">
        {!result ? (
          <div className="fw-bridges__empty">
            <Workflow />
            <b>Import a workflow to see its Pyxis blocks</b>
            <p>Pyxis reads the export as data. It never runs the n8n workflow or copies n8n code.</p>
          </div>
        ) : !result.ok ? (
          <ResultError error={result.error} />
        ) : (
          <>
            <div className="fw-bridges__outhead">
              <div>
                <b>{result.value.title}</b>
                <small>{result.value.summary}</small>
              </div>
              <span className="fw-pill fw-pill--dark">Runs n8n code: no</span>
            </div>
            <ol className="fw-bridges__steps">
              {result.value.steps.map((step) => (
                <li key={step.order} className={`is-${step.approval === "read_only" ? "read_only" : step.approval === "draft_for_review" ? "draft_for_review" : "blocked"}`}>
                  <span>{String(step.order).padStart(2, "0")}</span>
                  <div>
                    <b>{step.title}</b>
                    <small>{step.gwgBlock} · {step.note}</small>
                  </div>
                  <em>
                    {step.approval === "read_only" ? "Read only" : step.approval === "draft_for_review" ? "Draft · review" : "Blocked"}
                  </em>
                </li>
              ))}
            </ol>
            <p className="fw-bridges__hint">
              Source types are shown for traceability. Pyxis stores the mapped plan, not the n8n workflow.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Twenty                                                                     */
/* -------------------------------------------------------------------------- */

const TWENTY_SAMPLE_ROWS = [
  { name: "Northwind Supplies", domain: "northwind.example", detail: "Active supplier · 2 open checks" },
  { name: "Northwind Labs", domain: "northwind-labs.example", detail: "Prospect · no open checks" },
];

function TwentyPanel() {
  const [object, setObject] = useState("companies");
  const [query, setQuery] = useState("Northwind");
  const [result, setResult] = useState<ParseResult<TwentyLookupPlan> | null>(null);
  const [note, setNote] = useState("Ask for the missing certificate before the next review.");
  const [draft, setDraft] = useState<ReturnType<typeof twentyDraftNote> | null>(null);

  return (
    <div className="fw-bridges__grid">
      <div className="fw-bridges__form">
        <div className="fw-bridges__field">
          <label htmlFor="fw-tw-object">Twenty object</label>
          <select id="fw-tw-object" value={object} onChange={(event) => setObject(event.target.value)}>
            <option value="companies">Companies</option>
            <option value="people">People</option>
            <option value="opportunities">Opportunities</option>
          </select>
        </div>
        <div className="fw-bridges__field">
          <label htmlFor="fw-tw-query">Lookup text</label>
          <input id="fw-tw-query" value={query} onChange={(event) => setQuery(event.target.value)} maxLength={80} />
        </div>
        <div className="fw-bridges__actions">
          <button
            type="button"
            className="fw-button fw-button--solid"
            onClick={() => setResult(buildTwentyLookup(object, query))}
          >
            <ArrowRight /> Run read-only lookup
          </button>
        </div>
        <div className="fw-bridges__field">
          <label htmlFor="fw-tw-note">Draft note for a named reviewer</label>
          <textarea id="fw-tw-note" rows={3} value={note} onChange={(event) => setNote(event.target.value)} maxLength={600} />
        </div>
        <button
          type="button"
          className="fw-button fw-button--ghost"
          onClick={() => setDraft(twentyDraftNote(query || "the company", note))}
        >
          <ShieldCheck /> Create draft note
        </button>
      </div>
      <div className="fw-bridges__output" aria-live="polite">
        {!result ? (
          <div className="fw-bridges__empty">
            <Database />
            <b>Choose a Twenty object and run a read-only lookup</b>
            <p>Pyxis reads the fields it needs and never writes back to Twenty.</p>
          </div>
        ) : !result.ok ? (
          <ResultError error={result.error} />
        ) : (
          <>
            <div className="fw-bridges__outhead">
              <div>
                <b>Twenty · {result.value.object}</b>
                <small>{result.value.summary}</small>
              </div>
              <span className="fw-pill fw-pill--teal">Write back: no</span>
            </div>
            <div className="fw-bridges__fields">
              {result.value.fields.map((field) => (
                <code key={field}>{field}</code>
              ))}
            </div>
            <div className="fw-bridges__rows">
              <small>Illustrative sample records · not customer data</small>
              {TWENTY_SAMPLE_ROWS.map((row) => (
                <div key={row.name}>
                  <b>{row.name}</b>
                  <span>{row.domain}</span>
                  <em>{row.detail}</em>
                </div>
              ))}
            </div>
          </>
        )}
        {draft ? (
          <div className="fw-bridges__draft">
            <span className="fw-pill fw-pill--gold">Draft · needs approval</span>
            <p>{draft.body}</p>
            <small>A person reviews and approves this note before it is saved anywhere.</small>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* check-if-email-exists                                                      */
/* -------------------------------------------------------------------------- */

function EmailPanel() {
  const [email, setEmail] = useState("m.okafor@acme.com");
  const [result, setResult] = useState<EmailCheckResult | null>(null);
  const [busy, setBusy] = useState(false);
  const samples = ["m.okafor@acme.com", "info@acme.com", "person@gmail.com", "test@mailinator.com", "lead@nomail.invalid", "not-an-email"];

  const run = async (value?: string) => {
    const address = value ?? email;
    if (value) setEmail(value);
    setBusy(true);
    const checked = await checkEmailDeliverability(address, { resolveMailRecords: DEMO_MAIL_RECORDS });
    setResult(checked);
    setBusy(false);
  };

  return (
    <div className="fw-bridges__grid">
      <div className="fw-bridges__form">
        <div className="fw-bridges__field">
          <label htmlFor="fw-email-input">Email address to check</label>
          <input
            id="fw-email-input"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@company.com"
          />
        </div>
        <div className="fw-bridges__actions">
          <button type="button" className="fw-button fw-button--solid" disabled={busy} onClick={() => void run()}>
            <MailCheck /> {busy ? "Checking…" : "Check deliverability"}
          </button>
        </div>
        <div className="fw-bridges__samples">
          <span>Try a sample</span>
          <div>
            {samples.map((sample) => (
              <button key={sample} type="button" onClick={() => void run(sample)}>{sample}</button>
            ))}
          </div>
        </div>
        <p className="fw-bridges__hint">
          The demo uses a sample mail-record resolver. In production, Pyxis adds a real domain mail lookup
          inside the intake review screen.
        </p>
      </div>
      <div className="fw-bridges__output" aria-live="polite">
        {!result ? (
          <div className="fw-bridges__empty">
            <MailCheck />
            <b>Check an address before a message is accepted</b>
            <p>Syntax, role account, disposable domain, then domain mail records.</p>
          </div>
        ) : (
          <>
            <div className="fw-bridges__outhead">
              <div>
                <b>{result.normalized || "(empty)"}</b>
                <small>{result.summary}</small>
              </div>
              <span
                className={`fw-pill ${
                  result.verdict === "deliverable"
                    ? "fw-pill--teal"
                    : result.verdict === "undeliverable"
                      ? "fw-pill--red"
                      : "fw-pill--gold"
                }`}
              >
                {result.verdict}
              </span>
            </div>
            <ul className="fw-bridges__checks">
              {[
                ["Syntax", result.reasons.includes("valid_syntax")],
                ["Not a role account", result.reasons.includes("valid_syntax") && !result.reasons.includes("role_account")],
                ["Not a disposable inbox", result.reasons.includes("valid_syntax") && !result.reasons.includes("disposable_domain")],
                ["Not a personal mailbox", !result.reasons.includes("free_mailbox")],
                ["Domain mail records found", result.reasons.includes("mail_records_present")],
              ].map(([label, ok]) => (
                <li key={String(label)} className={ok ? "is-ok" : "is-warn"}>
                  {ok ? <Check /> : <X />} {label}
                </li>
              ))}
            </ul>
            <div className="fw-bridges__fields">
              {result.reasons.map((reason) => (
                <code key={reason}>{reason}</code>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Huginn                                                                     */
/* -------------------------------------------------------------------------- */

const HUGINN_BLOCKED_SAMPLE = JSON.stringify(
  {
    agent: {
      name: "Nightly shell job",
      type: "ShellCommandAgent",
      schedule: "Every night",
    },
  },
  null,
  2,
);

function HuginnPanel() {
  const [json, setJson] = useState(DEFAULT_HUGINN_SAMPLE);
  const [result, setResult] = useState<ParseResult<HuginnMonitorRecord> | null>(null);
  const [approved, setApproved] = useState(false);
  return (
    <div className="fw-bridges__grid">
      <div className="fw-bridges__form">
        <div className="fw-bridges__field">
          <label htmlFor="fw-hg-json">Huginn agent export (JSON)</label>
          <textarea
            id="fw-hg-json"
            rows={10}
            value={json}
            onChange={(event) => setJson(event.target.value)}
            spellCheck={false}
          />
        </div>
        <div className="fw-bridges__chips">
          <button
            type="button"
            className="fw-chip"
            onClick={() => { setJson(DEFAULT_HUGINN_SAMPLE); setResult(null); setApproved(false); }}
          >
            Website monitor
          </button>
          <button
            type="button"
            className="fw-chip"
            onClick={() => { setJson(HUGINN_BLOCKED_SAMPLE); setResult(null); setApproved(false); }}
          >
            Shell command (blocked)
          </button>
        </div>
        <div className="fw-bridges__actions">
          <button type="button" className="fw-button fw-button--solid" onClick={() => { setApproved(false); setResult(parseHuginnMonitor(json)); }}>
            <ArrowRight /> Convert to Pyxis record
          </button>
        </div>
      </div>
      <div className="fw-bridges__output" aria-live="polite">
        {!result ? (
          <div className="fw-bridges__empty">
            <Radar />
            <b>Turn a monitor into a dated record</b>
            <p>Only read-only watchers become records; script agents are blocked.</p>
          </div>
        ) : !result.ok ? (
          <ResultError error={result.error} />
        ) : result.value.status === "blocked" ? (
          <div className="fw-bridges__blockedbox">
            <span className="fw-pill fw-pill--red"><X /> Blocked</span>
            <b>{result.value.agentName} · {result.value.agentType}</b>
            <p>{result.value.summary}</p>
          </div>
        ) : (
          <>
            <div className="fw-bridges__outhead">
              <div>
                <b>{result.value.agentName}</b>
                <small>{result.value.summary}</small>
              </div>
              <span className="fw-pill fw-pill--teal"><Check /> Event record</span>
            </div>
            <div className="fw-bridges__record">
              <div>
                <small>Source</small>
                <b>Huginn · {result.value.agentType}</b>
              </div>
              <div>
                <small>Schedule</small>
                <b>{result.value.schedule}</b>
              </div>
              <div>
                <small>Observed</small>
                <b>{result.value.event?.observedAt}</b>
              </div>
              <div>
                <small>Finding</small>
                <b>{result.value.event?.finding}</b>
              </div>
            </div>
            <div className="fw-bridges__gate">
              <ShieldCheck />
              <div>
                <b>No action without a person</b>
                <p>A named reviewer reads the finding and decides the next step. The agent never signs or acts.</p>
              </div>
              <label className="fw-bridges__check">
                <input type="checkbox" checked={approved} onChange={(event) => setApproved(event.target.checked)} />
                <span>Reviewed by a named person</span>
              </label>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main tab                                                                   */
/* -------------------------------------------------------------------------- */

export function OpenSourceBridgesDemo() {
  const [tab, setTab] = useState<BridgeTab>("autogpt");
  const summary = REPO_SUMMARY[tab];
  const ActiveIcon = TABS.find(([id]) => id === tab)?.[3] ?? Code2;
  return (
    <div className="fw-bridges">
      <header className="fw-bridges__head">
        <p className="fw-bridges__eyebrow">Build on Pyxis · open-source bridges</p>
        <h1 className="fw-bridges__title">Use the best open source. Keep Pyxis&apos;s approval standard.</h1>
        <p className="fw-bridges__lead">
          Pyxis studied five open-source projects that solve real parts of the work: planning, workflow
          automation, customer records, email checks and monitoring. Each bridge below maps the useful idea
          into Pyxis blocks and keeps the rule that automation may read or draft, people approve, and a named
          reviewer signs.
        </p>
        <div className="fw-bridges__principle">
          <ShieldCheck />
          <span>
            <b>What Pyxis extracted:</b> clean-room adapters and workflows, not copied source. Where a license
            does not allow copying (n8n, Twenty, parts of AutoGPT), Pyxis connects by import or read-only lookup
            only.
          </span>
        </div>
      </header>

      <div className="fw-bridges__tabs" role="tablist" aria-label="Open-source bridges">
        {TABS.map(([id, label, hint, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? "is-active" : ""}
            onClick={() => setTab(id)}
          >
            <Icon />
            <span>
              <b>{label}</b>
              <small>{hint}</small>
            </span>
          </button>
        ))}
      </div>

      <section className="fw-bridges__card">
        <div className="fw-bridges__repo">
          <div className="fw-bridges__repo-main">
            <span className="fw-bridges__repoicon"><ActiveIcon /></span>
            <div>
              <p className="fw-bridges__kicker">{summary.repo}</p>
              <h2>{TABS.find(([id]) => id === tab)?.[1]}</h2>
              <p className="fw-bridges__license"><b>License:</b> {summary.license}</p>
            </div>
          </div>
          <div className="fw-bridges__repometa">
            <div>
              <small>What Pyxis uses</small>
              <p>{summary.used}</p>
            </div>
            <div>
              <small>Guardrail</small>
              <p>{summary.guardrail}</p>
            </div>
            <span className="fw-pill fw-pill--gold">{summary.status}</span>
          </div>
        </div>

        <div
          className="fw-bridges__panel"
          role="tabpanel"
          id={`fw-bridge-panel-${tab}`}
          aria-label={`${TABS.find(([id]) => id === tab)?.[1]} bridge preview`}
        >
          {tab === "autogpt" ? <AutoGptPanel /> : null}
          {tab === "n8n" ? <N8nPanel /> : null}
          {tab === "twenty" ? <TwentyPanel /> : null}
          {tab === "email" ? <EmailPanel /> : null}
          {tab === "huginn" ? <HuginnPanel /> : null}
        </div>
      </section>

      <section className="fw-bridges__all">
        <h2>Five bridges, one standard</h2>
        <div className="fw-bridges__allgrid">
          {(Object.keys(REPO_SUMMARY) as BridgeTab[]).map((id) => {
            const row = REPO_SUMMARY[id];
            const label = TABS.find(([key]) => key === id)?.[1] ?? id;
            return (
              <button key={id} type="button" className="fw-bridges__allcard" onClick={() => setTab(id)}>
                <small>{label}</small>
                <b>{row.used.split(".")[0]}.</b>
                <span>{row.status}</span>
              </button>
            );
          })}
        </div>
        <p className="fw-bridges__fine">
          Licenses checked at the repository level: AutoGPT is MIT outside its platform folder and PolyForm
          Shield inside it; n8n uses the Sustainable Use License; Twenty is mostly AGPLv3 with some commercial
          parts; check-if-email-exists and Huginn are MIT. No customer data, credentials or live third-party
          connections are used in this demo.
        </p>
      </section>
    </div>
  );
}
