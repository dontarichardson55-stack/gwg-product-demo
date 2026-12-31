import { useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { Check, Play, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";

type ProcessTab = "learning" | "pattern" | "automation" | "draft" | "improve";

const TABS: [ProcessTab, string][] = [
  ["learning", "Learning engine"],
  ["pattern", "Pattern review"],
  ["automation", "Approved automations"],
  ["draft", "Standard to practice"],
  ["improve", "Improvement loop"],
];

const LEARNING_STAGES = [
  {
    n: "01",
    title: "Fixed start",
    body: "Record what the person can do before practice begins. The start does not move.",
  },
  {
    n: "02",
    title: "Practice",
    body: "The next task follows the role, the evidence and the time available.",
  },
  {
    n: "03",
    title: "Hint",
    body: "The coach widens a hint from approved sources. It cannot sign or publish.",
  },
  {
    n: "04",
    title: "Prove",
    body: "A named reviewer tests evidence against the standard and signs a dated record.",
  },
];

const VISIBILITY = {
  learner: {
    label: "Learner view",
    sees: [
      "Next task and why it was chosen",
      "Private practice attempts and coach hints",
      "Due review and progress",
    ],
    keeps: "Private practice stays out of the manager record.",
  },
  manager: {
    label: "Manager view",
    sees: [
      "Evidence and decisions for each team",
      "Reviews due and pending sign-offs",
      "Aggregated practice progress",
    ],
    keeps: "The private notes and chat stay private.",
  },
  reviewer: {
    label: "Reviewer view",
    sees: [
      "The written standard and the evidence packet",
      "The proposed decision and task context",
      "A named-reviewer signature block",
    ],
    keeps: "An automation may prepare a packet; only a person can sign.",
  },
} as const;

const MINED_TASKS = [
  {
    id: "scan-request",
    title: "Check the request pack at intake",
    team: "Team A · 5 tasks",
    signal: "4 repeats · 1 success",
    proposal: "practice",
    action: "Draft task practice from the approved written standard.",
  },
  {
    id: "check-record",
    title: "Check the supporting record before review",
    team: "Quality team · 9 tasks",
    signal: "5 stop conditions missed",
    proposal: "standard",
    action: "Draft a fix to the written standard and a short hint for the hard step.",
  },
  {
    id: "handoff-review",
    title: "Hand off a review to the named reviewer",
    team: "Site B · 4 tasks",
    signal: "3 reviews passed on with no owner",
    proposal: "watch",
    action: "Refresh the practice path once more work activity arrives.",
  },
];

const DRAFT_STEPS = [
  { n: "01", title: "Measure", body: "Fixed-start check against the quality check standard." },
  { n: "02", title: "Practice", body: "Two request-pack decisions at the quality team." },
  { n: "03", title: "Review", body: "Reviewer sign-off against the same standard." },
  { n: "04", title: "Prove", body: "Named reviewer signs the dated record." },
];

const FDE_STEPS = [
  {
    label: "Proposed",
    detail: "A repeated task is linked to the active quality check helper as a tested change proposal.",
  },
  {
    label: "Tested",
    detail: "The proposal has a test result and the evidence is attached.",
  },
  {
    label: "Approved",
    detail: "A second person approves. The next helper version is created and becomes active.",
  },
];

export function ProcessToolsDemo() {
  const [tab, setTab] = useState<ProcessTab>("learning");
  const [visibility, setVisibility] = useState<keyof typeof VISIBILITY>("learner");
  const [minerRun, setMinerRun] = useState(false);
  const [gatewayStep, setGatewayStep] = useState(0);
  const [callRows, setCallRows] = useState<
    { id: string; tool: string; state: string; detail: string }[]
  >([]);
  const [draftStep, setDraftStep] = useState(0);
  const [fdeStep, setFdeStep] = useState(0);
  const [fdeStale, setFdeStale] = useState(false);

  const currentVisibility = VISIBILITY[visibility];
  const gatewayStatus =
    gatewayStep === 0 ? "Draft" : gatewayStep === 1 ? "Approved by second administrator" : "Active v1";
  const draftStatus = ["Source approved", "Pending approval", "Approved", "Published"][draftStep];

  function resetGateway() {
    setGatewayStep(0);
    setCallRows([]);
  }

  function addCallRow(tool: string, allowed: boolean) {
    if (gatewayStep < 2) return;
    const id = `action-${callRows.length + 1}`;
    setCallRows((rows) => [
      ...rows,
      allowed
        ? {
            id,
            tool,
            state: "allowed",
            detail: "Approved lookup · task type recorded · no private answers stored",
          }
        : {
            id,
            tool,
            state: "denied",
            detail: "Write actions are blocked · recorded · nothing changed",
          },
    ]);
  }

  function resetFde() {
    setFdeStep(0);
    setFdeStale(false);
  }

  function focusTab(key: ProcessTab) {
    setTab(key);
    requestAnimationFrame(() => {
      document.getElementById(`process-tab-${key}`)?.focus();
    });
  }

  function onTabKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, key: ProcessTab) {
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

  return (
    <div className="fw-panel fw-platform fw-process">
      <div className="fw-studio__title fw-panel__title">
        <div>
          <p className="fw-kicker">Work tools</p>
          <h1>
            From real work
            <br />
            <em>to better practice.</em>
          </h1>
          <p>
            Working views of how Pyxis connects real work to practice: repeated
            tasks, approved automations, written standards turned into practice
            drafts, improvement loops and the limits around coaching and proof.
            Every figure and record is illustrative.
          </p>
        </div>
        <span className="fw-panel__tag">Demo only</span>
      </div>

      <div className="fw-platform__tabs" role="tablist" aria-label="Work tools">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            id={`process-tab-${key}`}
            type="button"
            role="tab"
            aria-selected={tab === key}
            aria-controls={`process-panel-${key}`}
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
        id={`process-panel-${tab}`}
        aria-labelledby={`process-tab-${tab}`}
        className="fw-process__panel"
      >
      {tab === "learning" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Start</span>
              <b>Fixed</b>
              <small>Agreed up front</small>
            </div>
            <div className="fw-panel__stat">
              <span>Practice</span>
              <b>Private</b>
              <small>Shapes practice</small>
            </div>
            <div className="fw-panel__stat">
              <span>Coach</span>
              <b>Hints</b>
              <small>May not sign or publish</small>
            </div>
            <div className="fw-panel__stat">
              <span>Proof</span>
              <b>Signed</b>
              <small>Named reviewer only</small>
            </div>
          </div>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Four stages, one standard</span>
                <h2>Measure, practice, hint, prove.</h2>
              </div>
              <span className="fw-panel__demo">Try it</span>
            </div>
            <div className="fw-process__steps">
              {LEARNING_STAGES.map((stage) => (
                <article className="fw-process__step" key={stage.n}>
                  <span>{stage.n}</span>
                  <b>{stage.title}</b>
                  <p>{stage.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Who sees what</span>
                <h2>Privacy is built into practice.</h2>
              </div>
              <span className="fw-panel__demo">Switch view</span>
            </div>
            <div className="fw-process__switch" role="group" aria-label="Choose a view">
              {(Object.keys(VISIBILITY) as (keyof typeof VISIBILITY)[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={visibility === key}
                  className={visibility === key ? "is-active" : ""}
                  onClick={() => setVisibility(key)}
                >
                  {VISIBILITY[key].label}
                </button>
              ))}
            </div>
            <div className="fw-process__split">
              <div>
                <span className="fw-mono">What this view sees</span>
                <ul>
                  {currentVisibility.sees.map((item) => (
                    <li key={item}>
                      <Check /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="fw-mono">Rule</span>
                <p>{currentVisibility.keeps}</p>
              </div>
            </div>
          </section>
        </>
      ) : null}

      {tab === "pattern" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Approved tasks</span>
              <b>18</b>
              <small>No private answers</small>
            </div>
            <div className="fw-panel__stat">
              <span>Suggested tasks</span>
              <b>{minerRun ? "03" : "—"}</b>
              <small>Ideas to review</small>
            </div>
            <div className="fw-panel__stat">
              <span>Auto-published</span>
              <b>0</b>
              <small>Human approval required</small>
            </div>
            <div className="fw-panel__stat">
              <span>Private answers kept</span>
              <b>0</b>
              <small>Action type only</small>
            </div>
          </div>

          <div className="fw-panel__actions">
            <button className="fw-button" type="button" onClick={() => setMinerRun(true)}>
              Review work tasks <Play />
            </button>
            <span className="fw-mono fw-platform__hint">
              {minerRun
                ? "Suggested tasks found. Each one needs a reviewer and an approved change."
                : "Read approved work tasks, group repeated work and suggest a next step."}
            </span>
          </div>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Suggested tasks</span>
                <h2>Ideas to review, not commands.</h2>
              </div>
              <span className="fw-panel__demo">Illustrative</span>
            </div>
            {!minerRun ? (
              <p className="fw-panel__note">
                Run the review to see suggested tasks from approved work activity.
              </p>
            ) : (
              <div className="fw-platform__list">
                {MINED_TASKS.map((task) => (
                  <article className="fw-process__row" key={task.id}>
                    <div>
                      <b>{task.title}</b>
                      <span>
                        {task.team} · {task.signal}
                      </span>
                      <em>{task.action}</em>
                    </div>
                    <span className="fw-platform__pill is-approved">{task.proposal}</span>
                    {task.id === "check-record" ? (
                      <button
                        className="fw-button fw-button--ghost"
                        type="button"
                        onClick={() => {
                          resetFde();
                          setTab("improve");
                        }}
                      >
                        Open proposal
                      </button>
                    ) : (
                      <span className="fw-mono fw-platform__hint">
                        {task.proposal === "watch" ? "Watch only" : "Needs a practice draft"}
                      </span>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
          <p className="fw-panel__note">
            Pyxis keeps the kind of task, action and outcome, never the learner's private answers.
          </p>
        </>
      ) : null}

      {tab === "automation" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Helper</span>
              <b>Quality check</b>
              <small>Practice helper</small>
            </div>
            <div className="fw-panel__stat">
              <span>Version</span>
              <b>{gatewayStep === 0 ? "Draft" : gatewayStep === 1 ? "Approved" : "Active"}</b>
              <small>{gatewayStatus}</small>
            </div>
            <div className="fw-panel__stat">
              <span>Activity records</span>
              <b>{callRows.length}</b>
              <small>One record per action</small>
            </div>
            <div className="fw-panel__stat">
              <span>Record changes</span>
              <b>0</b>
              <small>Not allowed</small>
            </div>
          </div>

          <div className="fw-panel__actions">
            {gatewayStep === 0 ? (
                              <button className="fw-button" type="button" onClick={() => setGatewayStep(1)}>
                Approve version <Check />
              </button>
            ) : null}
            {gatewayStep === 1 ? (
              <button className="fw-button" type="button" onClick={() => setGatewayStep(2)}>
                Turn on version <Sparkles />
              </button>
            ) : null}
            {gatewayStep >= 2 ? (
              <>
                <button
                  className="fw-button"
                  type="button"
                  onClick={() => addCallRow("Look up approved information", true)}
                >
                  Try a lookup <Play />
                </button>
                <button
                  className="fw-button fw-button--ghost"
                  type="button"
                  onClick={() => addCallRow("Write or publish a record", false)}
                >
                  Try a write action
                </button>
              </>
            ) : null}
            <button className="fw-button fw-button--ghost" type="button" onClick={resetGateway}>
              Reset <RefreshCw />
            </button>
          </div>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Activity record</span>
                <h2>Every action leaves one record.</h2>
              </div>
              <span className="fw-panel__demo">Try it</span>
            </div>
            {callRows.length === 0 ? (
              <p className="fw-panel__note">
                A second administrator approves the version, turns it on, then you can
                try an action.
              </p>
            ) : (
              <div className="fw-platform__list">
                {[...callRows].reverse().map((row) => (
                  <div className="fw-platform__row fw-process__call" key={row.id}>
                    <div>
                      <b>
                        Action {row.id.replace("action-", "")} · {row.tool}
                      </b>
                      <span>{row.detail}</span>
                    </div>
                    <span
                      className={`fw-platform__pill${row.state === "allowed" ? " is-approved" : ""}`}
                    >
                      {row.state}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
          <p className="fw-panel__note">
            Connection keys are protected, and repeated requests are not counted twice. Every allowed
            or denied action is recorded. An automation cannot write, sign, approve or publish.
          </p>
        </>
      ) : null}

      {tab === "draft" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Source</span>
              <b>Quality check standard</b>
              <small>v1.4 · approved</small>
            </div>
            <div className="fw-panel__stat">
              <span>Practice path</span>
              <b>4 steps</b>
              <small>Fixed-start draft</small>
            </div>
            <div className="fw-panel__stat">
              <span>State</span>
              <b>{draftStatus}</b>
              <small>Human decision</small>
            </div>
            <div className="fw-panel__stat">
              <span>Source attached</span>
              <b>Yes</b>
              <small>Every step cites it</small>
            </div>
          </div>

          <div className="fw-panel__actions">
            {draftStep === 0 ? (
              <button className="fw-button" type="button" onClick={() => setDraftStep(1)}>
                Draft from standard <Sparkles />
              </button>
            ) : null}
            {draftStep === 1 ? (
              <button className="fw-button" type="button" onClick={() => setDraftStep(2)}>
                Approve draft <Check />
              </button>
            ) : null}
            {draftStep === 2 ? (
              <button className="fw-button" type="button" onClick={() => setDraftStep(3)}>
                Publish draft <ShieldCheck />
              </button>
            ) : null}
            {draftStep > 0 ? (
              <button
                className="fw-button fw-button--ghost"
                type="button"
                onClick={() => setDraftStep(0)}
              >
                Reset <RefreshCw />
              </button>
            ) : null}
            <span className="fw-mono fw-platform__hint">
              {draftStep === 0
                ? "An approved written standard is the only input."
                : draftStep === 1
                  ? "Pending approval. A draft is not evidence and is not live."
                  : draftStep === 2
                    ? "Approved by a person. Publish the draft when ready."
                    : "Draft published. Making it live for learners stays a separate administrator action."}
            </span>
          </div>

          {draftStep > 0 ? (
            <section className="fw-panel__block">
              <div className="fw-panel__block-head">
                <div>
                  <span className="fw-mono">Quality check standard · v1.4</span>
                  <h2>Fixed-start practice draft.</h2>
                </div>
                <span className="fw-panel__demo">Illustrative</span>
              </div>
              <div className="fw-process__steps">
                {DRAFT_STEPS.map((step) => (
                  <article className="fw-process__step" key={step.n}>
                    <span>{step.n}</span>
                    <b>{step.title}</b>
                    <p>{step.body}</p>
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <section className="fw-panel__block">
              <div className="fw-panel__block-head">
                <div>
                  <span className="fw-mono">Approved source</span>
                  <h2>Quality check standard · v1.4</h2>
                </div>
                <span className="fw-panel__demo">Approved</span>
              </div>
              <p className="fw-panel__note">
                STOP conditions: missing request reference, unsigned request detail, supporting
                record that does not match. The draft keeps this source attached and never
                publishes without a person.
              </p>
            </section>
          )}
        </>
      ) : null}

      {tab === "improve" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Proposal</span>
              <b>Quality hint</b>
              <small>Target: quality check helper</small>
            </div>
            <div className="fw-panel__stat">
              <span>State</span>
              <b>{fdeStale ? "Out of date" : ["Proposed", "Tested", "Approved"][fdeStep]}</b>
              <small>{fdeStale ? "Work changed" : "Human decision"}</small>
            </div>
            <div className="fw-panel__stat">
              <span>Active version</span>
              <b>{!fdeStale && fdeStep === 2 ? "v2" : "v1"}</b>
              <small>Next action uses active</small>
            </div>
            <div className="fw-panel__stat">
              <span>Approver</span>
              <b>{!fdeStale && fdeStep === 2 ? "Second administrator" : "—"}</b>
              <small>Required for change</small>
            </div>
          </div>

          <div className="fw-panel__actions">
            {!fdeStale && fdeStep < 2 ? (
              <button className="fw-button" type="button" onClick={() => setFdeStep(fdeStep + 1)}>
                {fdeStep === 0 ? "Record test result" : "Approve as second administrator"}{" "}
                <Check />
              </button>
            ) : null}
            {!fdeStale && fdeStep < 2 ? (
              <button
                className="fw-button fw-button--ghost"
                type="button"
                onClick={() => setFdeStale(true)}
              >
                Show changed work
              </button>
            ) : null}
            {fdeStale || fdeStep === 2 ? (
              <button className="fw-button fw-button--ghost" type="button" onClick={resetFde}>
                Start new proposal <RefreshCw />
              </button>
            ) : null}
            <span className="fw-mono fw-platform__hint">
              {fdeStale
                ? "The latest work changed. Start a new proposal from current work."
                : fdeStep === 2
                  ? "New version active. The next action uses it."
                  : "A proposal needs a passed evaluation and a second person."}
            </span>
          </div>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Change proposal</span>
                <h2>Suggested task to active helper version.</h2>
              </div>
              <span className="fw-panel__demo">Try it</span>
            </div>
            <div className="fw-process__steps fw-process__steps--three">
              {FDE_STEPS.map((step, index) => {
                const done = !fdeStale && fdeStep >= index;
                return (
                  <article
                    className={`fw-process__step${done ? " is-done" : ""}`}
                    key={step.label}
                  >
                    <span>{done ? <Check /> : `0${index + 1}`}</span>
                    <b>{step.label}</b>
                    <p>{step.detail}</p>
                  </article>
                );
              })}
            </div>
          </section>
          <p className="fw-panel__note">
            Source task: Check the supporting record before review. Proposal: add a short hint for
            the quality check stop conditions. The helper suggests; a named reviewer remains the
            only person who can sign.
          </p>
        </>
      ) : null}
      </div>

      <p className="fw-panel__note">
        Demo only. In the live product, each company sees only its own data, every action is
        recorded and people approve each change.
      </p>
    </div>
  );
}
