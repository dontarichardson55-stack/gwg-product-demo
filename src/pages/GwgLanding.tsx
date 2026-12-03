import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Menu,
  X,
} from "lucide-react";
import { GwgLogo } from "../components/gwg/bits";
import {
  coachAnswers,
  faqs,
  levelLabels,
  pilotRoles,
  routeSteps,
  samplePeople,
  sources,
  type Person,
  type Phase,
  type PilotRole,
} from "../data/gwgLandingData";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/archivo";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "../gwg-landing.css";

const phases: { id: Phase; n: string; label: string }[] = [
  { id: "baseline", n: "01", label: "Baseline" },
  { id: "practice", n: "02", label: "Practice" },
  { id: "review", n: "03", label: "Review" },
  { id: "proof", n: "04", label: "Proof" },
];

const lifecycle = ["Onboard", "Train", "Sustain", "Prove"];

const comparisonRows = [
  ["Where does it start?", "An enrollment date", "A recorded baseline"],
  ["What is the unit?", "A completed course", "Demonstrated capability"],
  ["Who is involved?", "A dashboard login", "A manager review"],
  ["What is kept?", "Completion dates", "Dated, sealed scorecards"],
  ["What is reviewed?", "A participation summary", "Results against a baseline"],
  ["What comes next?", "Another course", "The next capability decision"],
];

function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function recordText(person: Person) {
  return [
    "GWG / SAMPLE CAPABILITY RECORD",
    "Illustrative only. This is not a customer record.",
    "",
    `Name: ${person.name}`,
    `Role: ${person.role}`,
    `Context: ${person.context}`,
    `Record: ${person.recordId}`,
    `Standard: ${person.standard}`,
    `Issued: ${person.issued}`,
    "",
    `Baseline: ${person.baseline}`,
    `Measured: ${person.measured}`,
    `Delta: +${person.measured - person.baseline}`,
    "",
    "Competencies",
    ...person.competencies.map(
      (item) =>
        `- ${item.name}: ${levelLabels[item.baseline]} → ${levelLabels[item.measured]}`,
    ),
    "",
    `Reviewer: ${person.review.reviewer}, ${person.review.reviewerRole}`,
    `Review date: ${person.review.date}`,
    `Decision: ${person.review.decision}`,
    `Review note: "${person.review.quote}"`,
    "",
    `Verification ID: ${person.verificationId}`,
    "Method: GWG-SCORE-1.0",
    "",
    "A sealed record is read-only. A correction creates a new revision.",
  ].join("\n");
}

function recordSummaryText() {
  const person = samplePeople[0];
  return [
    "GWG / SAMPLE SUMMARY",
    "Illustrative only. This is not a customer record.",
    "",
    `${person.name} · ${person.role}`,
    `Baseline ${person.baseline} → measured ${person.measured} (+${person.measured - person.baseline})`,
    `Record ${person.recordId} · issued ${person.issued}`,
    `Reviewer ${person.review.reviewer} · ${person.review.decision}`,
    `Verification ${person.verificationId}`,
    "",
    "gwg.example / workforce development, measured",
  ].join("\n");
}

function Kicker({
  index,
  children,
  light = false,
}: {
  index: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p className={`gwl-kicker${light ? " gwl-kicker--light" : ""}`}>
      <span>{index}</span>
      {children}
    </p>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="gwl-ext" href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={12} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Record card                                                                 */
/* -------------------------------------------------------------------------- */

function RecordCard() {
  const [personId, setPersonId] = useState(samplePeople[0].id);
  const [phase, setPhase] = useState<Phase>("baseline");
  const person = samplePeople.find((item) => item.id === personId) ?? samplePeople[0];
  const delta = person.measured - person.baseline;
  const practiceDone = person.practice.filter((task) => task.state === "done").length;
  const practiceTotal = person.practice.length;
  const practicePercent = Math.round((practiceDone / practiceTotal) * 100);

  function choosePerson(id: string) {
    setPersonId(id);
    setPhase("baseline");
  }

  return (
    <div
      className="gwl-record"
      role="group"
      aria-label="Interactive sample capability record"
    >
      <div className="gwl-record__bar">
        <span className="gwl-record__bar-label">
          <i aria-hidden="true" />
          Sample record
        </span>
        <span>Illustrative data</span>
      </div>

      <div
        className="gwl-record__people"
        role="group"
        aria-label="Choose a sample record"
      >
        {samplePeople.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`gwl-record__person${item.id === personId ? " is-active" : ""}`}
            aria-pressed={item.id === personId}
            onClick={() => choosePerson(item.id)}
          >
            <span className="gwl-record__initials">{item.initials}</span>
            <span className="gwl-record__person-name">{item.name}</span>
            <span className="gwl-record__person-role">
              {item.role.split(" · ")[0]}
            </span>
          </button>
        ))}
      </div>

      <div className="gwl-record__identity">
        <div>
          <span className="gwl-label">{person.recordId}</span>
          <p className="gwl-record__name">{person.name}</p>
          <p>{person.role}</p>
        </div>
        <span className="gwl-record__context">{person.context}</span>
      </div>

      <div
        className="gwl-record__score"
        role="group"
        aria-label={`Baseline ${person.baseline}, measured ${person.measured}, plus ${delta} points`}
      >
        <div>
          <span className="gwl-label">Baseline → measured</span>
          <div className="gwl-record__score-value">
            <span>{person.baseline}</span>
            <i aria-hidden="true">→</i>
            <span>{person.measured}</span>
          </div>
        </div>
        <span className="gwl-record__delta">
          +{delta}
          <small>points</small>
        </span>
      </div>

      <div className="gwl-record__phases" role="group" aria-label="Record phase">
        {phases.map((item) => (
          <button
            key={item.id}
            type="button"
            className={phase === item.id ? "is-active" : ""}
            aria-pressed={phase === item.id}
            onClick={() => setPhase(item.id)}
          >
            <span>{item.n}</span>
            {item.label}
          </button>
        ))}
      </div>

      <div className="gwl-record__panel" aria-live="polite">
        {phase === "baseline" && (
          <>
            <div className="gwl-record__panel-head">
              <span className="gwl-label">Starting point / {person.baselineDate}</span>
              <span className="gwl-record__tag">Baseline</span>
            </div>
            <p className="gwl-record__panel-title">What the work showed.</p>
            <div className="gwl-levels">
              {person.competencies.map((item) => (
                <div className="gwl-level" key={item.name}>
                  <span className="gwl-level__name">{item.name}</span>
                  <span
                    className="gwl-level__bars"
                    aria-label={`${levelLabels[item.baseline]}, level ${item.baseline} of 4`}
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <i key={n} className={n <= item.baseline ? "is-on" : ""} />
                    ))}
                  </span>
                  <span className="gwl-level__value">
                    {levelLabels[item.baseline]}
                  </span>
                </div>
              ))}
            </div>
            <p className="gwl-record__note">
              A 15-minute work sample, recorded before training began. The
              starting point is signed and dated.
            </p>
          </>
        )}

        {phase === "practice" && (
          <>
            <div className="gwl-record__panel-head">
              <span className="gwl-label">Practice / {person.practiceDate}</span>
              <span className="gwl-record__tag">
                {practiceDone}/{practiceTotal} practice complete
              </span>
            </div>
            <p className="gwl-record__panel-title">The difficult part, recorded.</p>
            <div className="gwl-tasks">
              {person.practice.map((task) => (
                <div className="gwl-task" key={task.title}>
                  <span className={`gwl-task__mark is-${task.state}`} aria-hidden="true">
                    {task.state === "done" ? "✓" : task.state === "review" ? "→" : "·"}
                  </span>
                  <span className="gwl-task__copy">
                    <b>{task.title}</b>
                    <small>{task.meta}</small>
                  </span>
                  <span className="gwl-task__state">
                    {task.state === "done"
                      ? "Complete"
                      : task.state === "review"
                        ? "In review"
                        : "Due"}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="gwl-meter"
              role="img"
              aria-label={`${practiceDone} of ${practiceTotal} practice tasks complete`}
            >
              <i style={{ width: `${practicePercent}%` }} />
            </div>
            <p className="gwl-record__note">
              Mistakes stay in the practice record. A retry is scheduled, not
              hidden.
            </p>
          </>
        )}

        {phase === "review" && (
          <>
            <div className="gwl-record__panel-head">
              <span className="gwl-label">Manager review / {person.review.date}</span>
              <span className="gwl-record__tag">Signed</span>
            </div>
            <blockquote className="gwl-record__quote">
              “{person.review.quote}”
            </blockquote>
            <div className="gwl-reviewer">
              <span className="gwl-reviewer__mark" aria-hidden="true">
                {person.review.reviewer
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </span>
              <span className="gwl-reviewer__copy">
                <b>{person.review.reviewer}</b>
                <small>
                  {person.review.reviewerRole} · {person.review.date}
                </small>
              </span>
              <span className="gwl-reviewer__decision">{person.review.decision}</span>
            </div>
            <p className="gwl-record__note">
              The manager sees a decision, not a completion badge.
            </p>
          </>
        )}

        {phase === "proof" && (
          <>
            <div className="gwl-record__panel-head">
              <span className="gwl-label">Sealed record / {person.issued}</span>
              <span className="gwl-record__tag">Read-only</span>
            </div>
            <div className="gwl-proof">
              <div>
                <span>Baseline</span>
                <b>{person.baseline}</b>
              </div>
              <div>
                <span>Measured</span>
                <b>{person.measured}</b>
              </div>
              <div>
                <span>Delta</span>
                <b>+{delta}</b>
              </div>
            </div>
            <div className="gwl-proof__meta">
              <span>
                Standard <b>{person.standard}</b>
              </span>
              <span>
                Method <b>GWG-SCORE-1.0</b>
              </span>
              <span>
                Verification <b>{person.verificationId}</b>
              </span>
            </div>
            <button
              type="button"
              className="gwl-linkbtn"
              onClick={() => downloadText(`${person.recordId}.txt`, recordText(person))}
            >
              Download sample record
              <Download size={14} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </>
                  )}

        <div className="gwl-record__chain" aria-label="Evidence chain">
          <span className="gwl-record__chain-label">Evidence chain</span>
          {["Work sample", "Attempt", "Review", "Seal"].map((item, index) => (
            <span
              key={item}
              className={
                index <= phases.findIndex((entry) => entry.id === phase)
                  ? "is-on"
                  : ""
              }
            >
              {index > 0 && <i aria-hidden="true">→</i>}
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="gwl-record__foot">
        <span>Illustrative sample · no customer data</span>
        <span>Updated {person.issued}</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Route explorer                                                             */
/* -------------------------------------------------------------------------- */

function RouteExplorer() {
  const [active, setActive] = useState(0);
  const step = routeSteps[active];

  return (
    <div className="gwl-route__body">
      <div className="gwl-route__steps" role="group" aria-label="Stages of the route">
        {routeSteps.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`gwl-step${index === active ? " is-active" : ""}`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            <span className="gwl-step__n">{item.n}</span>
            <span className="gwl-step__label">{item.label}</span>
            <span className="gwl-step__arrow" aria-hidden="true">
              {index === active ? "—" : "↗"}
            </span>
          </button>
        ))}
      </div>

      <div className="gwl-route__panel" aria-live="polite">
        <div className="gwl-route__panel-head">
          <span className="gwl-label">
            Step {step.n} / {step.label}
          </span>
          <span className="gwl-route__artifact">{step.artifact}</span>
        </div>
        <h3>{step.title}</h3>
        <p className="gwl-route__copy">{step.copy}</p>
        <dl className="gwl-lanes">
          <div>
            <dt>Learner</dt>
            <dd>{step.learner}</dd>
          </div>
          <div>
            <dt>Manager</dt>
            <dd>{step.manager}</dd>
          </div>
          <div>
            <dt>Record</dt>
            <dd>{step.record}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Three views                                                                */
/* -------------------------------------------------------------------------- */

type View = "learner" | "manager" | "leadership";

const viewLabels: { id: View; label: string }[] = [
  { id: "learner", label: "Learner" },
  { id: "manager", label: "Manager" },
  { id: "leadership", label: "Leadership" },
];

function ViewPanel() {
  const [view, setView] = useState<View>("learner");

  return (
    <div className="gwl-view">
      <div className="gwl-view__bar">
        <span>Sample workspace / Operations</span>
        <span className="gwl-view__live">
          <i aria-hidden="true" />
          Live sample
        </span>
      </div>

      <div className="gwl-view__tabs" role="group" aria-label="Choose a record view">
        {viewLabels.map((item) => (
          <button
            key={item.id}
            type="button"
            className={view === item.id ? "is-active" : ""}
            aria-pressed={view === item.id}
            onClick={() => setView(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {view === "learner" && (
        <div className="gwl-view__content" aria-live="polite">
          <div className="gwl-view__title-row">
            <div>
              <span className="gwl-label">Learner / Week 06</span>
              <h3>Maya Chen</h3>
              <p>Customer operations · Basel</p>
            </div>
            <span className="gwl-view__chip">6 of 8 weekly tasks</span>
          </div>

          <div className="gwl-view__stats">
            <div>
              <span>Next review</span>
              <b>Thu 10:00</b>
            </div>
            <div>
              <span>Manager</span>
              <b>R. Patel</b>
            </div>
            <div>
              <span>Coach</span>
              <b>Ready</b>
            </div>
          </div>

          <ul className="gwl-view__list">
            <li>
              <span className="gwl-view__mark is-now" aria-hidden="true">
                →
              </span>
              <span>
                <b>Handover practice</b>
                <small>15 min · due today</small>
              </span>
              <span className="gwl-view__action">Due</span>
            </li>
            <li>
              <span className="gwl-view__mark is-done" aria-hidden="true">
                ✓
              </span>
              <span>
                <b>Escalation call</b>
                <small>18 min · complete</small>
              </span>
              <span className="gwl-view__action">Done</span>
            </li>
            <li>
              <span className="gwl-view__mark" aria-hidden="true">
                ·
              </span>
              <span>
                <b>Manager review</b>
                <small>R. Patel · Thursday 10:00</small>
              </span>
              <span className="gwl-view__action">Prep</span>
            </li>
          </ul>

          <Link to="/walkthrough" className="gwl-view__link">
            Open the Fracht sample workspace
            <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
      )}

      {view === "manager" && (
        <div className="gwl-view__content" aria-live="polite">
          <div className="gwl-view__title-row">
            <div>
              <span className="gwl-label">Manager / Monday review</span>
              <h3>R. Patel</h3>
              <p>Team lead · 6 people</p>
            </div>
            <span className="gwl-view__chip">4 ready</span>
          </div>

          <div className="gwl-view__stats">
            <div>
              <span>Ready</span>
              <b>4</b>
            </div>
            <div>
              <span>Watch</span>
              <b>2</b>
            </div>
            <div>
              <span>Evidence</span>
              <b>84%</b>
            </div>
          </div>

          <div
            className="gwl-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Manager review table"
          >
            <table className="gwl-mini-table">
              <thead>
                <tr>
                  <th>Person</th>
                  <th>Signal</th>
                  <th>Next</th>
                  <th>State</th>
                </tr>
              </thead>
              <tbody>
                <tr className="is-focus">
                  <td>Maya Chen</td>
                  <td>6/8 weekly tasks</td>
                  <td>Review Thu</td>
                  <td>
                    <span className="gwl-state is-ready">Ready</span>
                  </td>
                </tr>
                <tr>
                  <td>Daniel Okafor</td>
                  <td>Documentation gap</td>
                  <td>Coach today</td>
                  <td>
                    <span className="gwl-state is-watch">Watch</span>
                  </td>
                </tr>
                <tr>
                  <td>Priya Raman</td>
                  <td>Audit pack</td>
                  <td>Sealed 24 Nov</td>
                  <td>
                    <span className="gwl-state is-clear">Clear</span>
                  </td>
                </tr>
                <tr>
                  <td>Sam Osei</td>
                  <td>2 tasks open</td>
                  <td>Review Fri</td>
                  <td>
                    <span className="gwl-state is-ready">Ready</span>
                  </td>
                </tr>
                <tr>
                  <td>Lena Fischer</td>
                  <td>3/3 tasks</td>
                  <td>Review Mon</td>
                  <td>
                    <span className="gwl-state is-ready">Ready</span>
                  </td>
                </tr>
                <tr>
                  <td>Noah Brandt</td>
                  <td>Baseline due</td>
                  <td>Coach Tue</td>
                  <td>
                    <span className="gwl-state is-watch">Watch</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <Link to="/walkthrough" className="gwl-view__link">
            Open the Fracht sample workspace
            <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
      )}

      {view === "leadership" && (
        <div className="gwl-view__content" aria-live="polite">
          <div className="gwl-view__title-row">
            <div>
              <span className="gwl-label">Leadership / November</span>
              <h3>Capability by team</h3>
              <p>Operations · 3 teams</p>
            </div>
            <span className="gwl-view__chip">84% sealed</span>
          </div>

          <div className="gwl-view__stats">
            <div>
              <span>Baseline</span>
              <b>60</b>
            </div>
            <div>
              <span>Measured</span>
              <b>85</b>
            </div>
            <div>
              <span>Delta</span>
              <b>+25</b>
            </div>
          </div>

          <div
            className="gwl-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Capability by team table"
          >
            <table className="gwl-mini-table">
              <thead>
                <tr>
                  <th>Team</th>
                  <th>Base</th>
                  <th>Measured</th>
                  <th>Delta</th>
                  <th>Sealed</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Customer ops</td>
                  <td>48</td>
                  <td>81</td>
                  <td className="is-delta">+33</td>
                  <td>18</td>
                </tr>
                <tr>
                  <td>Field ops</td>
                  <td>62</td>
                  <td>84</td>
                  <td className="is-delta">+22</td>
                  <td>14</td>
                </tr>
                <tr>
                  <td>Regulated work</td>
                  <td>71</td>
                  <td>89</td>
                  <td className="is-delta">+18</td>
                  <td>12</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Link to="/walkthrough" className="gwl-view__link">
            Open the Fracht sample workspace
            <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Evidence                                                                   */
/* -------------------------------------------------------------------------- */

const SAMPLE_VERIFY_ID = samplePeople[0].verificationId;

function Scorecard() {
  const person = samplePeople[0];
  return (
    <div className="gwl-scorecard">
      <div className="gwl-scorecard__bar">
        <span>Sealed record / {person.recordId}</span>
        <span className="gwl-scorecard__seal">
          <Check size={12} strokeWidth={2.2} aria-hidden="true" />
          Valid
        </span>
      </div>
      <div className="gwl-scorecard__body">
        <span className="gwl-label">{person.standard}</span>
        <h3>{person.name}</h3>
        <p>{person.role}</p>

        <div className="gwl-scorecard__score">
          <b>{person.measured}</b>
          <span>
            +{person.measured - person.baseline} from baseline
            <small>Baseline {person.baseline} / measured {person.measured}</small>
          </span>
        </div>

        <div className="gwl-scorecard__grid">
          <div>
            <span>Reviewer</span>
            <b>{person.review.reviewer}</b>
          </div>
          <div>
            <span>Decision</span>
            <b>{person.review.decision}</b>
          </div>
          <div>
            <span>Issued</span>
            <b>{person.issued}</b>
          </div>
          <div>
            <span>Verification</span>
            <b>{person.verificationId}</b>
          </div>
        </div>

        <div className="gwl-scorecard__meta">
          <span>Method / GWG-SCORE-1.0</span>
          <span>Read-only · exportable</span>
        </div>

        <div className="gwl-scorecard__foot">
          <span>Illustrative sample · not a customer record</span>
          <button
            type="button"
            className="gwl-linkbtn"
            onClick={() =>
              downloadText("gwg-sample-scorecard.txt", recordSummaryText())
            }
          >
            Download sample
            <Download size={13} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

function VerifyRecord() {
  const [verifyId, setVerifyId] = useState(SAMPLE_VERIFY_ID);
  const [result, setResult] = useState<Person | "missing" | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = verifyId.trim().toUpperCase();
    setResult(
      samplePeople.find((person) => person.verificationId === normalized) ?? "missing",
    );
  }

  return (
    <div className="gwl-verify">
      <span className="gwl-label">Public verification</span>
      <h3>Verify a record.</h3>
      <p>
        A sealed record can be checked without exposing the learner&apos;s
        private evidence. Enter the sample ID to see the public result.
      </p>

      <form className="gwl-verify__form" onSubmit={submit}>
        <label htmlFor="gwl-verify-id">Verification ID</label>
        <div className="gwl-verify__row">
          <input
            id="gwl-verify-id"
            value={verifyId}
            onChange={(event) => {
              setVerifyId(event.target.value);
              setResult(null);
            }}
            placeholder="GWG-VC-XXXX"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="submit" className="gwl-btn">
            Verify
            <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </form>

      <button
        type="button"
        className="gwl-verify__sample"
        onClick={() => {
          setVerifyId(SAMPLE_VERIFY_ID);
          setResult(null);
        }}
      >
        Use the sample ID: {SAMPLE_VERIFY_ID}
      </button>

      {result && result !== "missing" && (
        <div className="gwl-verify__result is-valid" role="status">
          <span className="gwl-verify__result-icon">
            <Check size={16} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <div>
            <b>Valid record</b>
            <p>
              Issued {result.issued} · {result.standard} · Method
              GWG-SCORE-1.0 · Name withheld
            </p>
          </div>
        </div>
      )}

      {result === "missing" && (
        <div className="gwl-verify__result is-missing" role="status">
          <span className="gwl-verify__result-icon">!</span>
          <div>
            <b>No record matches that ID in this demo.</b>
            <p>
              The sample verification ID is {SAMPLE_VERIFY_ID}. Nothing was
              queried beyond this page.
            </p>
          </div>
        </div>
      )}

      <p className="gwl-verify__note">
        The public result confirms validity, standard and date. It does not
        expose the evidence behind the score.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Coach                                                                      */
/* -------------------------------------------------------------------------- */

function CoachChat() {
  const [active, setActive] = useState(0);
  const answer = coachAnswers[active];

  return (
    <div className="gwl-chat">
      <div className="gwl-chat__bar">
        <span className="gwl-chat__title">
          <i aria-hidden="true" />
          Ori / learning coach
        </span>
        <span>Scripted sample</span>
      </div>

      <div className="gwl-chat__prompts" role="group" aria-label="Sample questions">
        {coachAnswers.map((item, index) => (
          <button
            key={item.question}
            type="button"
            className={index === active ? "is-active" : ""}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {item.question}
            <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="gwl-chat__answer" aria-live="polite">
        <div className="gwl-chat__bubble">
          <span className="gwl-chat__who">Ori</span>
          <p>{answer.answer}</p>
        </div>
        <div className="gwl-chat__sources">
          <span>Sources</span>
          {answer.sources.map((source) => (
            <span key={source} className="gwl-source-chip">
              {source}
            </span>
          ))}
        </div>
      </div>

      <div className="gwl-chat__foot">
        <span>A scripted sample of the classroom coach.</span>
        <Link to="/guest">
          Open the Fracht classroom
          <ArrowUpRight size={12} strokeWidth={1.8} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Pilot planner                                                              */
/* -------------------------------------------------------------------------- */

function PilotPlanner() {
  const [size, setSize] = useState(24);
  const [role, setRole] = useState<PilotRole>(pilotRoles[0]);
  const [includeReviews, setIncludeReviews] = useState(true);

  const cohorts = Math.max(1, Math.ceil(size / 24));
  const sessions = cohorts * 4;
  const reviews = includeReviews ? size : 0;
  const packs = cohorts;

  function downloadBrief() {
    const lines = [
      "GWG / 90-DAY PILOT BRIEF",
      "Illustrative planning estimate. Not a quote.",
      "",
      `Role family: ${role}`,
      `People in the first cohort: ${size}`,
      `Cohorts: ${cohorts}`,
      `Live sessions: ${sessions}`,
      `Manager reviews: ${includeReviews ? `${reviews} (included)` : "Not included"}`,
      `Sealed evidence packs: ${packs}`,
      "Duration: 90 days (12 weeks)",
      "",
      "The shape of the pilot",
      "1. Baseline the first cohort against the role standard.",
      "2. Run role-shaped practice with manager checkpoints.",
      "3. Review the evidence with the manager cohort.",
      "4. Seal the scorecards and agree the next capability decision.",
      "",
      "Scope, content and commercial terms are agreed with the GWG team.",
    ];
    downloadText("gwg-90-day-pilot-brief.txt", lines.join("\n"));
  }

  return (
    <div className="gwl-planner">
      <div className="gwl-planner__head">
        <span className="gwl-label">Pilot planner</span>
        <span>90 days</span>
      </div>

      <div className="gwl-planner__field">
        <label htmlFor="gwl-pilot-size">
          People in the first cohort
          <output htmlFor="gwl-pilot-size">{size}</output>
        </label>
        <input
          id="gwl-pilot-size"
          type="range"
          min={12}
          max={120}
          step={4}
          value={size}
          onChange={(event) => setSize(Number(event.target.value))}
        />
        <div className="gwl-planner__range">
          <span>12</span>
          <span>120</span>
        </div>
      </div>

      <fieldset className="gwl-planner__fieldset">
        <legend>Role family</legend>
        <div className="gwl-planner__roles">
          {pilotRoles.map((item) => (
            <button
              key={item}
              type="button"
              className={item === role ? "is-active" : ""}
              aria-pressed={item === role}
              onClick={() => setRole(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="gwl-check">
        <input
          type="checkbox"
          checked={includeReviews}
          onChange={(event) => setIncludeReviews(event.target.checked)}
        />
        <span>
          Include manager reviews
          <small>One structured conversation per learner.</small>
        </span>
      </label>

      <div className="gwl-planner__output" aria-live="polite">
        <div>
          <b>{cohorts}</b>
          <span>{cohorts === 1 ? "Cohort" : "Cohorts"}</span>
        </div>
        <div>
          <b>{sessions}</b>
          <span>Live sessions</span>
        </div>
        <div>
          <b>{reviews}</b>
          <span>Manager reviews</span>
        </div>
        <div>
          <b>{packs}</b>
          <span>Sealed packs</span>
        </div>
      </div>

      <p className="gwl-planner__note">
        A planning estimate, not a quote. The pilot is scoped with your team.
      </p>

      <div className="gwl-planner__actions">
        <button type="button" className="gwl-btn" onClick={downloadBrief}>
          Download the pilot brief
          <Download size={14} strokeWidth={1.8} aria-hidden="true" />
        </button>
        <Link to="/walkthrough" className="gwl-btn gwl-btn--ghost">
          Open the Fracht sample workspace
          <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function GwgLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="gwg26" id="top">
      <a className="gwl-skip" href="#main">
        Skip to content
      </a>

      <header className="gwl-header">
        <div className="gwl-shell gwl-header__inner">
          <Link to="/" className="gwl-brand" aria-label="GWG home">
            <GwgLogo size={30} className="gwl-brand__mark" />
            <span className="gwl-brand__type">
              <strong>GWG</strong>
              <small>Workforce development infrastructure</small>
            </span>
          </Link>

          <nav className="gwl-nav" aria-label="Primary">
            <a href="#gap">The gap</a>
            <a href="#route">The route</a>
            <a href="#record">The record</a>
            <a href="#evidence">Evidence</a>
            <a href="#pilot">Pilot</a>
          </nav>

          <div className="gwl-header__actions">
            <Link to="/walkthrough" className="gwl-textlink">
              Sample walkthrough
            </Link>
            <a href="#record" className="gwl-btn gwl-btn--small">
              Explore the record
              <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="gwl-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="gwl-mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X size={22} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Menu size={22} strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="gwl-mobile" id="gwl-mobile-nav">
            <nav aria-label="Mobile">
              <a href="#gap" onClick={closeMenu}>
                The gap
              </a>
              <a href="#route" onClick={closeMenu}>
                The route
              </a>
              <a href="#record" onClick={closeMenu}>
                The record
              </a>
              <a href="#evidence" onClick={closeMenu}>
                Evidence
              </a>
              <a href="#room" onClick={closeMenu}>
                The classroom
              </a>
              <a href="#pilot" onClick={closeMenu}>
                Pilot
              </a>
            </nav>
            <div className="gwl-mobile__actions">
              <a href="#record" className="gwl-btn gwl-btn--signal" onClick={closeMenu}>
                Explore the record
                <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
              <Link to="/walkthrough" className="gwl-textlink" onClick={closeMenu}>
                Sample walkthrough
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="main">
        {/* Hero ------------------------------------------------------------- */}
        <section className="gwl-hero" aria-labelledby="gwl-hero-title">
          <div className="gwl-shell gwl-hero__grid">
            <div className="gwl-hero__copy">
              <Kicker index="00">Workforce development, measured</Kicker>
              <h1 id="gwl-hero-title">
                Learning that
                <br />
                changes the work.
                <br />
                <em>Evidence</em> that
                <br />
                proves it.
              </h1>
              <p className="gwl-hero__lead">
                GWG gives every person a route from their real starting point to
                demonstrated capability. It gives managers, L&amp;D and
                leadership a dated record they can defend.
              </p>
              <div className="gwl-hero__actions">
                <a href="#record" className="gwl-btn">
                  Explore the live record
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a href="#route" className="gwl-btn gwl-btn--ghost">
                  See the evidence model
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
              <p className="gwl-hero__fine">
                Built for onboarding, role-based training, continuous learning
                and the proof that follows. The full sample walkthrough opens an
                illustrative logistics workspace with sample data.
              </p>
            </div>

            <div className="gwl-hero__record">
              <RecordCard />
              <p className="gwl-record__hint">
                Move through the record. Every name, score and date is
                illustrative.
              </p>
            </div>
          </div>

          <div className="gwl-shell gwl-lifecycle">
            <p>One record, from first day to next role.</p>
            <div className="gwl-lifecycle__items">
              {lifecycle.map((item, index) => (
                <div key={item}>
                  <span>0{index + 1}</span>
                  <b>{item}</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gap -------------------------------------------------------------- */}
        <section className="gwl-gap" id="gap" aria-labelledby="gwl-gap-title">
          <div className="gwl-shell gwl-gap__grid">
            <div>
              <Kicker index="01" light>
                The gap
              </Kicker>
              <h2 className="gwl-h2 gwl-h2--light" id="gwl-gap-title">
                Most training is measured by how it felt.{" "}
                <em>GWG measures what changed.</em>
              </h2>
            </div>

            <div className="gwl-gap__evidence">
              <blockquote>
                <p>
                  “In 2025, the most common training program outcome measured
                  was employee satisfaction with training.”
                </p>
                <footer>
                  <span>ATD</span>
                  <ExternalLink href={sources[0].href}>
                    2026 State of the Industry
                  </ExternalLink>
                </footer>
              </blockquote>

              <p className="gwl-gap__body">
                Satisfaction tells you how a course felt. It does not tell you
                whether the handover was safer, the escalation was cleaner, or
                the new hire could run the desk. GWG was built for the second
                question.
              </p>

              <div className="gwl-gap__minor">
                <span>86%</span>
                <p>
                  of employees say they pick up new skills by figuring things
                  out on the job.
                  <ExternalLink href={sources[1].href}>
                    TalentLMS, 2026 L&amp;D Report
                  </ExternalLink>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Route ------------------------------------------------------------ */}
        <section className="gwl-route" id="route" aria-labelledby="gwl-route-title">
          <div className="gwl-shell">
            <div className="gwl-section-head">
              <Kicker index="02">The route</Kicker>
              <div>
                <h2 className="gwl-h2" id="gwl-route-title">
                  A route, not a catalogue.
                </h2>
                <p className="gwl-lede">
                  The path starts with what a person can do today, then moves
                  through practice, a manager conversation and dated evidence.
                  Every step belongs to the same record.
                </p>
              </div>
            </div>
            <RouteExplorer />
          </div>
        </section>

        {/* Record ----------------------------------------------------------- */}
        <section className="gwl-views" id="record" aria-labelledby="gwl-views-title">
          <div className="gwl-shell gwl-views__grid">
            <div className="gwl-views__copy">
              <Kicker index="03" light>
                One record
              </Kicker>
              <h2 className="gwl-h2 gwl-h2--light" id="gwl-views-title">
                One record. Three useful views.
              </h2>
              <p>
                A record is only useful if the people around it can act. This is
                Maya Chen&apos;s record, seen by the learner, her manager and
                leadership. GWG keeps one source of truth and changes the view,
                not the truth.
              </p>
              <ul className="gwl-views__list">
                <li>
                  <span>01</span>
                  The learner sees what is next.
                </li>
                <li>
                  <span>02</span>
                  The manager sees the decision.
                </li>
                <li>
                  <span>03</span>
                  Leadership sees the pattern.
                </li>
              </ul>
            </div>
            <ViewPanel />
          </div>
        </section>

        {/* Evidence --------------------------------------------------------- */}
        <section
          className="gwl-evidence"
          id="evidence"
          aria-labelledby="gwl-evidence-title"
        >
          <div className="gwl-shell gwl-section-head">
            <Kicker index="04">Evidence</Kicker>
            <div>
              <h2 className="gwl-h2" id="gwl-evidence-title">
                Evidence that survives the Monday review.
              </h2>
              <p className="gwl-lede">
                A scorecard is useful only if someone can defend it. GWG records
                the baseline, the evidence, the reviewer and the standard. When
                it is sealed, it is read-only and exportable.
              </p>
            </div>
          </div>

          <div className="gwl-shell gwl-evidence__grid">
            <Scorecard />
            <VerifyRecord />
          </div>
        </section>

        {/* Room ------------------------------------------------------------- */}
        <section className="gwl-room" id="room" aria-labelledby="gwl-room-title">
          <div className="gwl-shell gwl-room__grid">
            <div>
              <Kicker index="05" light>
                The room
              </Kicker>
              <h2 className="gwl-h2 gwl-h2--light" id="gwl-room-title">
                The room is where learning becomes <em>judgment.</em>
              </h2>
              <p>
                A case, a decision and a coach that shows its source. Ori works
                from the same written material as the learner, so the answer can
                be checked instead of taken on trust.
              </p>
              <Link to="/guest" className="gwl-btn gwl-btn--signal">
                Open the Fracht classroom
                <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </div>
            <CoachChat />
          </div>
        </section>

        {/* Why -------------------------------------------------------------- */}
        <section className="gwl-why" id="why" aria-labelledby="gwl-why-title">
          <div className="gwl-shell">
            <div className="gwl-section-head">
              <Kicker index="06">Why GWG</Kicker>
              <div>
                <h2 className="gwl-h2" id="gwl-why-title">
                  Built around people. Focused on progress.
                </h2>
                <p className="gwl-lede">
                  For any organization that needs to onboard, train, keep
                  learning and prove it, without another disconnected reporting
                  process.
                </p>
              </div>
            </div>

            <div
              className="gwl-compare-wrap"
              tabIndex={0}
              role="region"
              aria-label="Comparison of completion-only reporting and GWG"
            >
              <table className="gwl-compare">
                <caption className="gwl-sr">
                  How GWG differs from completion-only reporting
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Question</th>
                    <th scope="col">Completion-only reporting</th>
                    <th scope="col" className="gwl-compare__gwg-head">
                      GWG
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map(([question, old, gwg]) => (
                    <tr key={question}>
                      <th scope="row">{question}</th>
                      <td>{old}</td>
                      <td className="gwl-compare__gwg">{gwg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="gwl-why__foot">
              <p>
                Onboarding, role-based training, continuous learning and the
                proof that follows. One system, one record.
              </p>
              <Link to="/walkthrough" className="gwl-btn">
                Open the Fracht sample workspace
                <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Pilot ------------------------------------------------------------ */}
        <section className="gwl-pilot" id="pilot" aria-labelledby="gwl-pilot-title">
          <div className="gwl-shell gwl-pilot__grid">
            <div className="gwl-pilot__copy">
              <Kicker index="07">Start small</Kicker>
              <h2 className="gwl-h2" id="gwl-pilot-title">
                Start with one team. <em>Prove the rest.</em>
              </h2>
              <p>
                Ninety days. Start with one role family; add up to three after
                proof. A manager cohort. Evidence that can survive your next
                audit conversation before you move the whole organization.
              </p>
              <ul className="gwl-pilot__points">
                <li>Baseline the first cohort.</li>
                <li>Practice the work, not the slides.</li>
                <li>Review the evidence with managers.</li>
                <li>Seal the record and decide what is next.</li>
              </ul>
              <ul className="gwl-pilot__assurances">
                <li>No LMS migration</li>
                <li>Manager-led</li>
                <li>Browser-based</li>
              </ul>
            </div>
            <PilotPlanner />
          </div>
        </section>

        {/* Questions -------------------------------------------------------- */}
        <section
          className="gwl-faq"
          id="questions"
          aria-labelledby="gwl-faq-title"
        >
          <div className="gwl-shell gwl-faq__grid">
            <div className="gwl-faq__intro">
              <Kicker index="08">Questions</Kicker>
              <h2 className="gwl-h2" id="gwl-faq-title">
                Before the first call.
              </h2>
              <p>
                The short answers. If your question is about a specific role,
                bring it to the demo.
              </p>
            </div>
            <div className="gwl-faq__list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="gwl-footer">
        <div className="gwl-shell">
          <div className="gwl-footer__top">
            <div className="gwl-footer__brand">
              <div className="gwl-footer__wordmark" aria-label="GWG">
                GWG<span>.</span>
              </div>
              <p className="gwl-footer__promise">
                Workforce development, measured.
              </p>
              <p className="gwl-footer__small">
                A learning and workforce development platform for organizations
                that need to prove the work changed.
              </p>
            </div>

            <div className="gwl-footer__col">
              <span className="gwl-label">Platform</span>
              <a href="#gap">The gap</a>
              <a href="#route">The route</a>
              <a href="#record">The record</a>
              <a href="#evidence">Evidence</a>
              <a href="#room">The classroom</a>
              <a href="#pilot">Pilot</a>
            </div>

            <div className="gwl-footer__col">
              <span className="gwl-label">Demo</span>
              <Link to="/guest">Fracht classroom</Link>
              <Link to="/walkthrough">Fracht workspace</Link>
              <a href="#questions">Questions</a>
              <a href="#pilot">Design a pilot</a>
              <a href="#top">Back to top</a>
            </div>

            <div className="gwl-footer__col gwl-footer__col--sources">
              <span className="gwl-label">Research</span>
              {sources.map((source) => (
                <ExternalLink key={source.href} href={source.href}>
                  {source.label}
                </ExternalLink>
              ))}
            </div>
          </div>

          <div className="gwl-footer__bottom">
            <span>© 2026 GWG. Illustrative demo; all sample data is fictional.</span>
            <span>Measure. Prove. Improve.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
