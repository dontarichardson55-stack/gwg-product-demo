import { useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ArrowRight, Check, Lock, Play, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";

type BuildTab = "gateway" | "read" | "copilot" | "network" | "private";

const TABS: [BuildTab, string][] = [
  ["gateway", "Tools and helpers"],
  ["read", "Records in your systems"],
  ["copilot", "Build with blocks"],
  ["network", "Partner directory"],
  ["private", "Your own network"],
];

const CORE_STEPS = ["Fixed start", "Private practice", "Hint & review", "Named signature", "Portable record"];

const GATEWAY_TOOLS = [
  { id: "gwg_get_standard", label: "Look up an approved standard", kind: "read" as const },
  { id: "gwg_draft_practice", label: "Draft practice from a task", kind: "draft" as const },
  { id: "gwg_draft_hint", label: "Draft a coach hint", kind: "draft" as const },
];

const READ_TOOLS = [
  { id: "skills", label: "Skills list", surface: "Lookup tool", needs: "admin", flag: "Skills" },
  { id: "role-targets", label: "Role targets", surface: "Lookup tool", needs: "admin", flag: "Role targets" },
  { id: "gap-summary", label: "Gap summary", surface: "Lookup tool", needs: "admin", flag: "Role targets" },
  { id: "activity-records", label: "Activity records", surface: "Lookup tool", needs: "admin", flag: "Activity log" },
  { id: "succession", label: "Succession pool", surface: "Lookup tool", needs: "leader", flag: "Succession" },
] as const;

type ReadScope = "admin" | "manager" | "leader" | "off";

const SCOPE_LABELS: Record<ReadScope, string> = {
  admin: "Administrator access",
  manager: "Manager access",
  leader: "Leader access",
  off: "Turned off",
};

const BLOCKS = [
  { id: "fixed-start", title: "Fixed start", proof: false },
  { id: "standard-to-practice", title: "Written standard to practice", proof: false },
  { id: "scaffolded-practice", title: "Guided practice", proof: false },
  { id: "task-review", title: "Task review", proof: false },
  { id: "improvement-loop", title: "Improvement loop", proof: false },
  { id: "reviewer-checkpoint", title: "Named reviewer review", proof: true },
  { id: "signed-record", title: "Signed record", proof: true },
];

const DEFAULT_BLOCKS = [
  "fixed-start",
  "standard-to-practice",
  "scaffolded-practice",
  "reviewer-checkpoint",
  "signed-record",
];

const LISTING_KINDS = ["Template", "Practice path", "Helper", "App"];
const LISTING_STAGES = ["Draft", "In review", "Published"];

const SERVICES = [
  {
    id: "web",
    name: "Web access",
    zone: "Public",
    reach: "Reached by your team through a secure connection",
    detail: "Runs the app. Nothing else is open to the internet.",
  },
  {
    id: "backend",
    name: "Pyxis application",
    zone: "Public",
    reach: "Approved app actions only",
    detail: "Runs the app, company access checks, activity records and approved connections.",
  },
  {
    id: "retrieval",
    name: "Search service",
    zone: "Private",
    reach: "No public access",
    detail: "Searches only this company's data. Only the app can search it.",
  },
  {
    id: "inference",
    name: "AI model service",
    zone: "Private",
    reach: "No public access",
    detail: "The only path to the AI model. The model address stays private.",
  },
  {
    id: "orchestrator",
    name: "Service coordinator",
    zone: "Private",
    reach: "No public access",
    detail: "Coordinates private services with secure access.",
  },
  {
    id: "db",
    name: "Company records",
    zone: "Private",
    reach: "No public access",
    detail: "Backed up with the rest of the company's data.",
  },
];

export function BuildOnGwgDemo({
  onOpenWalkthrough,
}: { onOpenWalkthrough?: () => void } = {}) {
  const [tab, setTab] = useState<BuildTab>("gateway");

  // Gateway local state
  const [botStep, setBotStep] = useState(0);
  const [calls, setCalls] = useState<
    { id: string; tool: string; state: "allowed" | "denied" | "queued"; detail: string }[]
  >([]);

  // Read surface local state
  const [access, setAccess] = useState<ReadScope>("admin");
  const [readCheck, setReadCheck] = useState<
    { tool: string; state: "allowed" | "denied"; detail: string } | null
  >(null);

  // Copilot local state
  const [blocks, setBlocks] = useState<string[]>(DEFAULT_BLOCKS);
  const [unknownTried, setUnknownTried] = useState(false);

  // Partner directory local state
  const [listingKind, setListingKind] = useState("Practice path");
  const [pricing, setPricing] = useState<"per_record" | "revenue_share">("per_record");
  const [fee, setFee] = useState("120");
  const [listingStage, setListingStage] = useState(0);

  // Own-network local state
  const [service, setService] = useState("retrieval");

  const activeBlocks = BLOCKS.filter((block) => blocks.includes(block.id));
  const proofBlockSelected = activeBlocks.some((block) => block.proof);
  const selectedService = SERVICES.find((item) => item.id === service) ?? SERVICES[0]!;

  const feeNumber = Number(fee);
  const feeValid =
    Number.isFinite(feeNumber) &&
    feeNumber >= 0 &&
    (pricing === "per_record" ? feeNumber <= 1000 : feeNumber <= 50);
  const sampleFee =
    pricing === "per_record" ? feeNumber : Math.round((2000 * feeNumber) / 100);
  const feeMessage = !Number.isFinite(feeNumber) || feeNumber < 0
    ? "Enter a fee of zero or more."
    : feeValid
      ? pricing === "per_record"
        ? `Within the limit: $${sampleFee.toLocaleString()} per shared record. The limit is $1,000.`
        : `At a $2,000 sample list price this is $${sampleFee.toLocaleString()}. The fee limit is $1,000, so share of sales stops at 50%.`
      : pricing === "per_record"
        ? "Refused at listing: the fee limit is $1,000 per record in both pricing modes."
        : "Refused at listing: at a $2,000 sample list price this exceeds the $1,000 per-record limit (50% maximum).";

  function focusTab(key: BuildTab) {
    setTab(key);
    requestAnimationFrame(() => {
      document.getElementById(`build-tab-${key}`)?.focus();
    });
  }

  function onTabKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, key: BuildTab) {
    const index = TABS.findIndex(([id]) => id === key);
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusTab(TABS[(index + 1) % TABS.length][0]);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusTab(TABS[(index - 1 + TABS.length) % TABS.length][0]);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(TABS[0][0]);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(TABS[TABS.length - 1][0]);
    }
  }

  function resetGateway() {
    setBotStep(0);
    setCalls([]);
  }

  function callTool(toolId: string, kind: "read" | "draft" | "write") {
    const id = `Action ${calls.length + 1}`;
    if (kind === "write") {
      setCalls((rows) => [
        ...rows,
        {
          id,
          tool: "Write or sign a record",
          state: "denied",
          detail: "Write actions are blocked · recorded · nothing changed",
        },
      ]);
      return;
    }
    if (botStep < 2) {
      setCalls((rows) => [
        ...rows,
        {
          id,
          tool: toolId,
          state: "denied",
          detail: "Helper version is not active · action recorded",
        },
      ]);
      return;
    }
    setCalls((rows) => [
      ...rows,
      kind === "read"
        ? {
            id,
            tool: toolId,
            state: "allowed",
            detail: "one work record · task type only · no private answers stored",
          }
        : {
            id,
            tool: toolId,
            state: "queued",
            detail: "draft waits for a person · not published · helper cannot sign",
          },
    ]);
  }

  function checkRead(tool: (typeof READ_TOOLS)[number]) {
    if (access === "off") {
      setReadCheck({
        tool: tool.label,
        state: "denied",
        detail: "This feature is turned off, so the tool is not available.",
      });
      return;
    }
    if (tool.needs === "admin") {
      if (access === "admin") {
        setReadCheck({
          tool: tool.label,
          state: "allowed",
          detail: "Company matched to the access level · own data only · one activity record.",
        });
      } else {
        setReadCheck({
          tool: tool.label,
          state: "denied",
          detail: "Refused: this tool needs administrator access.",
        });
      }
      return;
    }
    if (access === "admin" || access === "leader") {
      setReadCheck({
        tool: tool.label,
        state: "allowed",
        detail: "Leader access confirmed · company matched · recorded.",
      });
    } else {
      setReadCheck({
        tool: tool.label,
        state: "denied",
        detail: "Refused: this tool needs leader access.",
      });
    }
  }

  function toggleBlock(id: string) {
    setUnknownTried(false);
    setBlocks((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function submitListing() {
    if (!feeValid) return;
    setListingStage((stage) => Math.min(2, stage + 1));
  }

  function resetListing() {
    setListingStage(0);
    setFee(pricing === "per_record" ? "120" : "20");
  }

  return (
    <div className="fw-panel fw-platform fw-build">
      <div className="fw-studio__title fw-panel__title">
        <div>
          <p className="fw-kicker">Build on Pyxis</p>
          <h1>
            A foundation to build on.
            <br />
            <em>Room to make it yours.</em>
          </h1>
          <p>
            Pyxis keeps its original purpose while your company builds on top. These
            working views show the options: connect your own tools and helpers, use
            approved records in your systems, build with approved blocks, share in a
            reviewed partner directory and run Pyxis in your own network. Every figure
            is illustrative.
          </p>
        </div>
        <span className="fw-panel__tag">Demo only</span>
      </div>

      <div className="fw-build__core" aria-label="Core purpose preserved">
        <div className="fw-build__core-head">
          <ShieldCheck />
          <span>Core purpose preserved — unchanged by anything you build on top</span>
        </div>
        <div className="fw-build__core-steps">
          {CORE_STEPS.map((step) => (
            <span key={step}>{step}</span>
          ))}
        </div>
      </div>

      <div className="fw-panel__stats">
        <div className="fw-panel__stat">
          <span>Core purpose</span>
          <b>Fixed</b>
          <small>Stays the same for every builder</small>
        </div>
        <div className="fw-panel__stat">
          <span>Helper tools</span>
          <b>07</b>
          <small>Look up or draft only</small>
        </div>
        <div className="fw-panel__stat">
          <span>Lookup tools in your systems</span>
          <b>04</b>
          <small>Own company data only</small>
        </div>
        <div className="fw-panel__stat">
          <span>Record changes</span>
          <b>18</b>
          <small>Off until an administrator turns them on</small>
        </div>
      </div>

      <div className="fw-tour-cta">
        <div>
          <span className="fw-mono">Guided walkthrough</span>
          <b>See what your teams can build, step by step.</b>
          <p>
            Five tracks, four steps each and the release gates behind every launch. Limited,
            read-only demo with no live runs.
          </p>
        </div>
        <button className="fw-button" type="button" onClick={onOpenWalkthrough}>
          Open the walkthrough <ArrowRight />
        </button>
      </div>

      <div className="fw-platform__tabs" role="tablist" aria-label="Build on Pyxis">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            id={`build-tab-${key}`}
            type="button"
            role="tab"
            aria-selected={tab === key}
            aria-controls={`build-panel-${key}`}
            tabIndex={tab === key ? 0 : -1}
            className={tab === key ? "is-active" : ""}
            onClick={() => setTab(key)}
            onKeyDown={(event) => onTabKeyDown(event, key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`build-panel-${tab}`}
        aria-labelledby={`build-tab-${tab}`}
        className="fw-process__panel"
      >
        {tab === "gateway" ? (
          <>
            <div className="fw-panel__actions">
              {botStep < 2 ? (
                <button
                  className="fw-button"
                  type="button"
                  onClick={() => setBotStep((step) => Math.min(2, step + 1))}
                >
                  {botStep === 0 ? "Second administrator approves" : "Turn on version 1"}
                  <Play />
                </button>
              ) : (
                <button className="fw-button fw-button--ghost" type="button" onClick={resetGateway}>
                  Reset demo <RefreshCw />
                </button>
              )}
              <span className="fw-mono fw-platform__hint">
                Helper: quality check assistant · version:{" "}
                {botStep === 0
                  ? "Draft"
                  : botStep === 1
                    ? "Approved by second administrator"
                    : "Active"}
              </span>
            </div>

            <div className="fw-process__steps">
              {["Draft", "Second administrator approves", "Active"].map((label, index) => (
                <article
                  className={`fw-process__step${botStep >= index ? " is-done" : ""}`}
                  key={label}
                >
                  <span>{botStep > index ? <Check /> : `0${index + 1}`}</span>
                  <b>{label}</b>
                  <p>
                    {index === 0
                      ? "Tools chosen from the approved list. Daily call budget set."
                      : index === 1
                        ? "A second person approves; the person who created it cannot."
                        : "Only now can the helper look up information or draft."}
                  </p>
                </article>
              ))}
            </div>

            <section className="fw-panel__block">
              <div className="fw-panel__block-head">
                <div>
                  <span className="fw-mono">Try an action</span>
                  <h2>Read or draft. Never write or sign.</h2>
                </div>
                <span className="fw-panel__demo">Try it</span>
              </div>
              <div className="fw-build__actions">
                {GATEWAY_TOOLS.map((tool) => (
                  <button
                    key={tool.id}
                    className="fw-button fw-button--ghost"
                    type="button"
                    onClick={() => callTool(tool.label, tool.kind)}
                  >
                    {tool.label} <Play />
                  </button>
                ))}
                <button
                  className="fw-button fw-button--ghost fw-build__danger"
                  type="button"
                  onClick={() => callTool("write", "write")}
                >
                  <Lock /> Try to write or sign a record
                </button>
              </div>
              <div className="fw-build__log">
                {calls.length === 0 ? (
                  <p className="fw-mono">
                    No actions yet. Approve and turn on the version, then try a tool. An
                    action before approval is refused and still recorded.
                  </p>
                ) : (
                  calls.map((call) => (
                    <div className="fw-process__row fw-process__call" key={call.id}>
                      <div>
                        <b>{call.tool}</b>
                        <span>{call.detail}</span>
                      </div>
                      <span className={`fw-platform__pill${call.state !== "denied" ? " is-approved" : ""}`}>
                        {call.state}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </section>

            <p className="fw-panel__note">
              Demo only: one helper, one connection key shown once, and one activity
              record plus one work record per approved action. Only the task type and outcome
              are kept, never private answers. No live helper is connected.
            </p>
          </>
        ) : null}

        {tab === "read" ? (
          <>
            <div className="fw-panel__block">
              <div className="fw-panel__block-head">
                <div>
                  <span className="fw-mono">One company, one access level</span>
                  <h2>Pick an access level, then check a lookup tool.</h2>
                </div>
                <span className="fw-panel__demo">Switch access</span>
              </div>
              <div className="fw-process__switch" role="group" aria-label="Choose an access level">
                {(Object.keys(SCOPE_LABELS) as ReadScope[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={access === key}
                    className={access === key ? "is-active" : ""}
                    onClick={() => {
                      setAccess(key);
                      setReadCheck(null);
                    }}
                  >
                    {SCOPE_LABELS[key]}
                  </button>
                ))}
              </div>
              <div className="fw-build__tools">
                {READ_TOOLS.map((tool) => (
                  <button
                    key={tool.id}
                    type="button"
                    className="fw-build__tool"
                    onClick={() => checkRead(tool)}
                  >
                    <span>
                      <b>{tool.label}</b>
                      <em>
                        {tool.surface} · needs{" "}
                        {tool.needs === "admin" ? "administrator access" : "leader access"} ·{" "}
                        {tool.flag}
                      </em>
                    </span>
                    <span className="fw-platform__pill">Check access</span>
                  </button>
                ))}
              </div>
              {readCheck ? (
                <div
                  className={`fw-build__result${readCheck.state === "denied" ? " is-denied" : ""}`}
                  role="status"
                >
                  <b>
                    {readCheck.tool}: {readCheck.state === "allowed" ? "Allowed" : "Refused"}
                  </b>
                  <span>{readCheck.detail}</span>
                </div>
              ) : (
                <p className="fw-mono fw-platform__hint">
                  Every lookup tool uses approved company data. No extra access is added, and
                  no private learner profile is returned.
                </p>
              )}
            </div>

            <section className="fw-panel__block">
              <div className="fw-panel__block-head">
                <div>
                  <span className="fw-mono">Two ways in</span>
                  <h2>Same rules and access behind both.</h2>
                </div>
                <span className="fw-panel__demo">Illustrative</span>
              </div>
              <div className="fw-process__split">
                <div>
                  <span className="fw-mono">Lookup tools</span>
                  <ul>
                    <li>
                      <Check /> Four built-in lookup tools: skills, role targets, gaps and
                      activity records.
                    </li>
                    <li>
                      <Check /> Eighteen approved changes for HR, skills, plans and
                      activity.
                    </li>
                    <li>
                      <Check /> The connection key sets the company. A helper cannot choose
                      another company.
                    </li>
                  </ul>
                </div>
                <div>
                  <span className="fw-mono">Rule</span>
                  <p>
                    Administrator access covers the lookup tools. Leader access adds succession
                    and partner listings. Manager access cannot read company-wide gaps or
                    plans. Features stay off until an administrator turns them on.
                  </p>
                </div>
              </div>
            </section>
          </>
        ) : null}

        {tab === "copilot" ? (
          <>
            <div className="fw-panel__block">
              <div className="fw-panel__block-head">
                <div>
                  <span className="fw-mono">Path builder</span>
                  <h2>Build only from approved blocks.</h2>
                </div>
                <span className="fw-panel__demo">Try it</span>
              </div>
              <div className="fw-process__switch" role="group" aria-label="Approved blocks">
                {BLOCKS.map((block) => (
                  <button
                    key={block.id}
                    type="button"
                    aria-pressed={blocks.includes(block.id)}
                    className={blocks.includes(block.id) ? "is-active" : ""}
                    onClick={() => toggleBlock(block.id)}
                  >
                    {block.title}
                  </button>
                ))}
                <button
                  type="button"
                  className={unknownTried ? "is-active" : ""}
                  onClick={() => setUnknownTried(true)}
                >
                  Add an unapproved block
                </button>
              </div>

              {unknownTried ? (
                <div className="fw-build__result is-denied" role="status">
                  <b>Unapproved block refused</b>
                  <span>The path builder uses only the seven approved blocks.</span>
                </div>
              ) : null}

              <div className="fw-platform__output">
                <div className="fw-build__plan">
                  <span>
                    <b>Blocks:</b>{" "}
                    {activeBlocks.length === 0
                      ? "none selected"
                      : activeBlocks.map((block) => block.title).join(" → ")}
                  </span>
                  <span>
                    <b>Approval required:</b> yes · <b>Published:</b> no
                  </span>
                  <span>
                    <b>Named reviewer required:</b>{" "}
                    {proofBlockSelected ? "yes (a review or signed-record block is included)" : "no"}
                  </span>
                  <span>
                    <b>Automation may publish:</b> no · <b>Automation may sign:</b> no
                  </span>
                </div>
              </div>
              {activeBlocks.length === 0 ? (
                <p className="fw-mono fw-platform__hint">
                  A plan needs at least one approved block. Nothing is published from here.
                </p>
              ) : null}
            </div>

            <section className="fw-panel__block">
              <div className="fw-panel__block-head">
                <div>
                  <span className="fw-mono">Builder kit</span>
                  <h2>Start from a simple kit, not a blank page.</h2>
                </div>
                <span className="fw-panel__demo">Ready to use</span>
              </div>
              <div className="fw-build__kit">
                <pre className="fw-platform__output fw-build__code">{`const kit = new GwgPathKit({
  host: "https://your-gwg-host.example",
  accessKey: "from your secure store",
});

await kit.draftPractice(standardId, "quality check");
// -> a draft waits for a person to approve`}</pre>
                <div className="fw-process__split">
                  <div>
                    <span className="fw-mono">What ships with it</span>
                    <ul>
                      <li>
                        <Check /> Ready-made tool names and result formats
                      </li>
                      <li>
                        <Check /> Safe repeats that do not double-count
                      </li>
                      <li>
                        <Check /> Helpers for practice drafts
                      </li>
                    </ul>
                  </div>
                  <div>
                    <span className="fw-mono">Rule</span>
                    <p>
                      The connection key stays in your secure storage. A helper can look up
                      information or draft; a person approves each draft and a named
                      reviewer signs proof.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : null}

        {tab === "network" ? (
          <>
            <div className="fw-panel__block">
              <div className="fw-panel__block-head">
                <div>
                  <span className="fw-mono">Partner directory</span>
                  <h2>Publish a listing. Human review, clear fee limits.</h2>
                </div>
                <span className="fw-panel__demo">Try it</span>
              </div>
              <div className="fw-process__split">
                <div>
                  <span className="fw-mono">Listing kind</span>
                  <div className="fw-process__switch" role="group" aria-label="Listing kind">
                    {LISTING_KINDS.map((kind) => (
                      <button
                        key={kind}
                        type="button"
                        aria-pressed={listingKind === kind}
                        className={listingKind === kind ? "is-active" : ""}
                        onClick={() => setListingKind(kind)}
                      >
                        {kind}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="fw-mono">Pricing mode</span>
                  <div className="fw-process__switch" role="group" aria-label="Pricing mode">
                    <button
                      type="button"
                      aria-pressed={pricing === "per_record"}
                      className={pricing === "per_record" ? "is-active" : ""}
                      onClick={() => {
                        setPricing("per_record");
                        setFee("120");
                        setListingStage(0);
                      }}
                    >
                      Per record
                    </button>
                    <button
                      type="button"
                      aria-pressed={pricing === "revenue_share"}
                      className={pricing === "revenue_share" ? "is-active" : ""}
                      onClick={() => {
                        setPricing("revenue_share");
                        setFee("20");
                        setListingStage(0);
                      }}
                    >
                      Share of sales
                    </button>
                  </div>
                </div>
              </div>

              <div className="fw-platform__row fw-build__fee">
                <div>
                  <b>{pricing === "per_record" ? "Fee per record (USD)" : "Share of sales (%)"}</b>
                  <span>
                    {pricing === "per_record"
                      ? "Whole dollars, up to $1,000 per shared record."
                      : "Percentage of list price, limited so the fee never passes $1,000 per record."}
                  </span>
                </div>
                <label className="fw-build__fee-input">
                  <span className="fw-mono">{pricing === "per_record" ? "$" : "%"}</span>
                  <input
                    type="number"
                    min={0}
                    max={pricing === "per_record" ? 1000 : 50}
                    value={fee}
                    onChange={(event) => setFee(event.target.value)}
                  />
                </label>
                <span className={`fw-platform__pill${feeValid ? " is-approved" : ""}`}>
                  {feeValid ? "Within limit" : "Over limit"}
                </span>
              </div>
              <div
                className={`fw-build__result${feeValid ? "" : " is-denied"}`}
                role="status"
              >
                <b>{feeValid ? "Fee is within the limit" : "Fee refused at listing"}</b>
                <span>{feeMessage}</span>
              </div>
              <div className="fw-panel__actions">
                {listingStage === 0 ? (
                  <button
                    className="fw-button"
                    type="button"
                    disabled={!feeValid}
                    onClick={submitListing}
                  >
                    Submit for platform review <Play />
                  </button>
                ) : listingStage === 1 ? (
                  <button className="fw-button" type="button" disabled={!feeValid} onClick={submitListing}>
                    Platform review approves <Play />
                  </button>
                ) : (
                  <button className="fw-button fw-button--ghost" type="button" onClick={resetListing}>
                    Delist and reset <RefreshCw />
                  </button>
                )}
                <span className="fw-mono fw-platform__hint">
                  {listingKind} · {pricing === "per_record" ? "per record" : "share of sales"} ·
                  stage: {LISTING_STAGES[listingStage]}
                </span>
              </div>
              <div className="fw-process__steps">
                {LISTING_STAGES.map((label, index) => (
                  <article
                    className={`fw-process__step${listingStage >= index ? " is-done" : ""}`}
                    key={label}
                  >
                    <span>{listingStage > index ? <Check /> : `0${index + 1}`}</span>
                    <b>{label}</b>
                    <p>
                      {index === 0
                        ? "The lister sets the kind and price within the fee limits."
                        : index === 1
                          ? "Platform review checks the listing before it is visible."
                          : "Published listings create anonymous records only."}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <p className="fw-panel__note">
              Demo only: shared records carry an anonymous learner reference, never a name or
              company content, and each one uses one credit. No learner data leaves the
              company.
            </p>
          </>
        ) : null}

        {tab === "private" ? (
          <>
            <div className="fw-panel__block">
              <div className="fw-panel__block-head">
                <div>
                  <span className="fw-mono">Your own network</span>
                  <h2>Run Pyxis inside your own network.</h2>
                </div>
                <span className="fw-panel__demo">Select a service</span>
              </div>
              <div className="fw-build__services" role="group" aria-label="Private network services">
                {SERVICES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={service === item.id}
                    className={`fw-build__service${service === item.id ? " is-active" : ""}`}
                    onClick={() => setService(item.id)}
                  >
                    <span>{item.zone}</span>
                    <b>{item.name}</b>
                    <em>{item.reach}</em>
                  </button>
                ))}
              </div>
              <div className="fw-build__result" role="status">
                <b>
                  {selectedService.name} · {selectedService.zone} network
                </b>
                <span>{selectedService.detail}</span>
              </div>
              <div className="fw-process__split">
                <div>
                  <span className="fw-mono">What your team controls</span>
                  <ul>
                    <li>
                      <Check /> Secure access and which services are public
                    </li>
                    <li>
                      <Check /> Private AI model in the same network
                    </li>
                    <li>
                      <Check /> Backup and restore for company data
                    </li>
                  </ul>
                </div>
                <div>
                  <span className="fw-mono">Rule</span>
                  <p>
                    Private services have no public access. No private learner data goes to a
                    public model by default. The same proof rules apply inside your own
                    network.
                  </p>
                </div>
              </div>
            </div>
            <p className="fw-panel__note">
              Demo only: running Pyxis in your own network is infrastructure, not a managed
              service. Each setup needs an operator for access, secure connections, the AI
              model and backups. No third-party certification is claimed.
            </p>
          </>
        ) : null}
      </div>

      <div className="fw-build__footer">
        <Sparkles />
        <p>
          <b>Core purpose preserved:</b> fixed start, private practice, a hint at the hard
          step, timely review, a named reviewer's signature and a portable record. Build on
          top; nothing you add can bypass the proof.
        </p>
      </div>
    </div>
  );
}
