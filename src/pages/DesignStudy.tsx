import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Play,
  Search,
  X,
} from "lucide-react";
import { GwgLogo } from "@/components/gwg/bits";
import { ClassroomStudy } from "./FieldworkClassroom";
import { LandingStudy } from "./FieldworkLanding";
import { StudioStudy } from "./FieldworkStudio";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "../design-study.css";

export { ClassroomStudy, LandingStudy, StudioStudy };

type Screen = "landing" | "classroom" | "studio";

const screens: { id: Screen; index: string; label: string }[] = [
  { id: "landing", index: "01", label: "Landing" },
  { id: "classroom", index: "02", label: "Classroom" },
  { id: "studio", index: "03", label: "Studio" },
];

export function Brand({ size = 32 }: { size?: number }) {
  return (
    <div className="fw-brand">
      <GwgLogo size={size} />
      <span className="fw-brand__type">
        <span className="fw-brand__name">Pyxis</span>
        <span className="fw-brand__descriptor">Workforce development infrastructure</span>
      </span>
    </div>
  );
}

function StudyBar({
  screen,
  onScreen,
}: {
  screen: Screen;
  onScreen: (next: Screen) => void;
}) {
  return (
    <div className="fw-studybar">
      <div className="fw-studybar__brand">
        <GwgLogo size={16} />
        <strong>
          Pyxis<span className="fw-studybar__brand-long"> / Fieldwork</span>
        </strong>
      </div>
      <nav className="fw-studybar__nav" aria-label="Design study screens">
        {screens.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-current={screen === item.id ? "true" : undefined}
            onClick={() => onScreen(item.id)}
          >
            <span>{item.index} / </span>
            {item.label}
          </button>
        ))}
      </nav>
      <Link className="fw-studybar__exit" to="/">
        Current site <ArrowUpRight />
      </Link>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Landing                                                                    */
/* -------------------------------------------------------------------------- */

const modes = [
  {
    code: "01",
    mode: "Air",
    desks: "28 desks",
    title: "DG acceptance",
    detail: "Basel · export desk",
  },
  {
    code: "02",
    mode: "Ocean",
    desks: "34 desks",
    title: "NVOCC documentation",
    detail: "Hamburg · import desk",
  },
  {
    code: "03",
    mode: "Road",
    desks: "22 desks",
    title: "Incoterms & quoting",
    detail: "Basel · commercial desk",
  },
  {
    code: "04",
    mode: "Rail",
    desks: "12 desks",
    title: "Project rail",
    detail: "Houston · project desk",
  },
];

const routeSteps = [
  {
    num: "01 / Baseline",
    title: "Start where the desk is.",
    body: "A short, work-shaped diagnostic. Not a personality quiz, and not a course catalogue.",
    artifact: "Outcome / a personal baseline",
  },
  {
    num: "02 / Practice",
    title: "Do the difficult part.",
    body: "Scenarios, documents and calls from the actual desk. Mistakes stay in the practice record.",
    artifact: "Outcome / a marked attempt",
  },
  {
    num: "03 / Review",
    title: "Put a manager in the loop.",
    body: "A structured conversation about the evidence. The manager sees a decision, not a completion badge.",
    artifact: "Outcome / a signed review",
  },
  {
    num: "04 / Proof",
    title: "Seal what changed.",
    body: "A dated scorecard: what was measured, by whom, against which standard. Read-only when it matters.",
    artifact: "Outcome / a sealed record",
  },
];

export function LegacyLandingStudy({ onScreen }: { onScreen: (next: Screen) => void }) {
  return (
    <div className="fw-landing">
      <header className="fw-shell fw-nav">
        <Link to="/" aria-label="Pyxis home">
          <Brand size={34} />
        </Link>
        <nav className="fw-nav__links" aria-label="Landing sections">
          <a href="#route">The route</a>
          <a href="#people">Who it serves</a>
          <a href="#room">The room</a>
          <a href="#proof">The evidence</a>
        </nav>
        <div className="fw-nav__actions">
          <Link to="/guest" className="fw-textlink">
            Sample classroom <ArrowUpRight />
          </Link>
          <a href="#deployment" className="fw-button">
            Start a deployment <ArrowRight />
          </a>
        </div>
      </header>

      <main>
        <section className="fw-shell fw-hero">
          <div className="fw-hero__grid">
            <div className="fw-hero__copy">
              <p className="fw-kicker">Workforce development / for regulated work</p>
              <h1>
                Build the path.
                <br />
                <em>Prove</em> the progress.
              </h1>
              <p className="fw-hero__lead">
                Pyxis gives every desk a <strong>personal route</strong> from baseline to
                demonstrated capability — the practice, the manager context and the dated
                evidence to show what changed.
              </p>
              <div className="fw-hero__actions">
                <button
                  className="fw-button"
                  type="button"
                  onClick={() => onScreen("classroom")}
                >
                  Enter the classroom <ArrowRight />
                </button>
                <a href="#route" className="fw-textlink">
                  See the method <ArrowRight />
                </a>
              </div>
              <div className="fw-hero__proof" aria-label="Programme principles">
                <span>
                  <b>04</b> service lines
                </span>
                <span>
                  <b>01</b> learner record
                </span>
                <span>
                  <b>01</b> role family
                </span>
                <span>Built for Fracht Group</span>
              </div>
            </div>

            <div className="fw-docket-wrap">
              <article className="fw-docket" aria-label="Illustrative learner manifest">
                <div className="fw-docket__head">
                  <div>
                    <span className="fw-mono">Learner manifest / DEMO-4412</span>
                    <b>Air export · Basel DG desk</b>
                  </div>
                  <div className="fw-seal">
                    <span>
                      Pyxis
                      <br />
                      record
                    </span>
                    <b>82</b>
                  </div>
                </div>

                <div className="fw-docket__route">
                  <span>FRA</span>
                  <span className="fw-docket__line" />
                  <span>IAH</span>
                </div>

                <h2>
                  DG acceptance
                  <br />
                  <em>Basel</em>
                </h2>

                <div className="fw-docket__meta">
                  <div>
                    <span>Baseline</span>
                    <b>46 / aware</b>
                  </div>
                  <div>
                    <span>Target</span>
                    <b>82 / applied</b>
                  </div>
                  <div>
                    <span>Practice</span>
                    <b>6 of 8 tasks</b>
                  </div>
                  <div>
                    <span>Review</span>
                    <b>M. Keller · 18 Nov</b>
                  </div>
                </div>

                <div className="fw-docket__result">
                  <span>
                    Measured
                    <br />
                    capability
                  </span>
                  <strong>
                    46 <em>→</em> 82
                  </strong>
                  <div className="fw-docket__track">
                    <i />
                  </div>
                </div>

                <div className="fw-docket__foot">
                  <span>
                    DEMO-SC-001
                    <br />
                    18 Nov 2026
                  </span>
                  <span>
                    Evidence <b>sealed</b>
                    <br />
                    Read-only
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="fw-mode-band" aria-label="Service line coverage">
          <div className="fw-shell">
            <div className="fw-mode-band__inner">
              {modes.map((item) => (
                <article className="fw-mode" key={item.code}>
                  <div className="fw-mode__top">
                    <span>
                      {item.code} / {item.mode}
                    </span>
                    <b>{item.desks}</b>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  <span className="fw-mode__line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fw-section" id="route">
          <div className="fw-shell">
            <div className="fw-section__head">
              <p className="fw-section__label">02 / The route</p>
              <h2>
                A learning route,
                <br />
                <em>not a course catalogue.</em>
              </h2>
              <p className="fw-section__note">
                The path starts with what a person can do today, then moves through
                practice, a manager conversation and dated evidence. Every step belongs
                to the same record.
              </p>
            </div>
            <div className="fw-route-grid">
              {routeSteps.map((step) => (
                <article className="fw-route-step" key={step.num}>
                  <span className="fw-route-step__num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  <span className="fw-route-step__artifact">{step.artifact}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fw-section" id="people">
          <div className="fw-shell fw-people">
            <div className="fw-people__quote">
              <p className="fw-section__label">03 / The people</p>
              <blockquote>
                One record.
                <br />
                <em>Three useful views.</em>
              </blockquote>
              <p>
                Most learning systems report activity. Pyxis reports capability — and gives
                each person who needs it a different, defensible view of the same truth.
              </p>
            </div>
            <table className="fw-people__table">
              <thead>
                <tr>
                  <th>View</th>
                  <th>What they see</th>
                  <th>What changes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Learner</td>
                  <td>A next step that fits the work.</td>
                  <td>
                    The learner knows what to practise next, and why it matters on the
                    desk.
                  </td>
                </tr>
                <tr>
                  <td>Manager</td>
                  <td>A Monday list, not a dashboard.</td>
                  <td>
                    Reviews, evidence and overdue conversations surface in the order they
                    need attention.
                  </td>
                </tr>
                <tr>
                  <td>Business</td>
                  <td>Dated proof, not completion.</td>
                  <td>
                    Audit-ready records show the standard, the measurement and the person
                    accountable.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="fw-room" id="room">
          <div className="fw-shell fw-room__inner">
            <div>
              <p className="fw-section__label">04 / The room</p>
              <h2>
                The room is where learning becomes <em>judgement.</em>
              </h2>
              <p className="fw-room__copy">
                The classroom is a working room, not a video call with slides. A route
                holds the session. A briefing sets the decision. Ori sits beside the
                learner with the source open.
              </p>
              <button
                className="fw-room__cta"
                type="button"
                onClick={() => onScreen("classroom")}
              >
                Open the classroom <ArrowRight />
              </button>
            </div>

            <div className="fw-room-frame">
              <div className="fw-room-frame__bar">
                <span>Virtual classroom / live view</span>
                <span>Live / briefing</span>
              </div>
              <div className="fw-room-frame__body">
                <div className="fw-room-frame__kicker">
                  <span>FRA / IAH · DEMO-AIR-DG-014</span>
                  <span>Briefing · 5 min</span>
                </div>
                <h3>
                  The 24-month
                  <br />
                  <em>clock.</em>
                </h3>
                <p>
                  Recurrent training is due within 24 months. Records are kept for 36.
                  The difference is where most desks lose the thread.
                </p>
                <div className="fw-room-frame__lanes">
                  <span>FRA</span>
                  <i />
                  <b>Charter / 100 kg – 100 t</b>
                  <span>IAH</span>
                </div>
                <div className="fw-room-frame__checks">
                  <span className="fw-room-frame__check fw-room-frame__check--on">
                    <b>✓</b> UN number verified
                  </span>
                  <span className="fw-room-frame__check fw-room-frame__check--on">
                    <b>✓</b> Shipper declaration
                  </span>
                  <span className="fw-room-frame__check">
                    <b />
                    Packing instruction
                  </span>
                  <span className="fw-room-frame__check">
                    <b />
                    Acceptance check
                  </span>
                </div>
                <div className="fw-room-frame__foot">
                  <span>Ori / 4 sources connected</span>
                  <span>Marked 2 / 6</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="fw-section" id="proof">
          <div className="fw-shell fw-proof">
            <div className="fw-proof__intro">
              <p className="fw-section__label">05 / The evidence</p>
              <h2>
                Evidence that survives the <em>Monday review.</em>
              </h2>
              <p>
                A scorecard is useful only if someone can defend it. Pyxis records the
                standard, the task and the person who signed it off — then seals it.
              </p>
              <a href="#deployment" className="fw-proof__link">
                See how a deployment starts <ArrowUpRight />
              </a>
            </div>

            <div className="fw-score">
              <div className="fw-score__head">
                <div>
                  <span className="fw-mono">Sealed scorecard / DEMO-SC-001</span>
                  <h3>
                    DG acceptance
                    <br />
                    Basel DG desk
                  </h3>
                </div>
                <div className="fw-seal">
                  <span>
                    Pyxis
                    <br />
                    record
                  </span>
                  <b>82</b>
                </div>
              </div>
                            <div className="fw-score__body">
                <div className="fw-score__metrics">
                  <div className="fw-score__metric">
                    <span>Baseline</span>
                    <b>46</b>
                  </div>
                  <div className="fw-score__metric">
                    <span>Measured</span>
                    <b>82</b>
                  </div>
                  <div className="fw-score__metric">
                    <span>Delta</span>
                    <b>
                      +<em>36</em>
                    </b>
                  </div>
                  <div className="fw-score__metric">
                    <span>Evidence items</span>
                    <b>03</b>
                  </div>
                </div>
              </div>
              <div className="fw-score__foot">
                <span>
                  Covered <b>28 learners</b> · 4 service lines
                </span>
                <span>
                  Standard <b>IATA DGR 1.5</b>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="fw-close" id="deployment">
          <div className="fw-shell fw-close__inner">
            <div>
              <p className="fw-section__label">06 / Start small</p>
              <h2>
                Start with one operating company.
                <br />
                <em>Prove the rest.</em>
              </h2>
            </div>
            <div className="fw-close__side">
              <p>
                One role family. One manager cohort. One standard the record
                can prove — before you move the whole organisation.
              </p>
              <button
                className="fw-button"
                type="button"
                onClick={() => onScreen("studio")}
              >
                Open the studio <ArrowRight />
              </button>
              <div className="fw-close__meta">
                <span>No LMS migration</span>
                <span>Manager-led</span>
                <span>Browser-based</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="fw-footer">
        <div className="fw-shell">
          <div className="fw-footer__inner">
            <div className="fw-footer__brand">
              <GwgLogo size={26} />
              <span className="fw-brand__type">
                <span className="fw-brand__name">Pyxis</span>
                <span className="fw-brand__descriptor">
                  Workforce development infrastructure
                </span>
              </span>
            </div>
            <div className="fw-footer__col">
              <span className="fw-mono">The platform</span>
              <a href="#route">The route</a>
              <Link to="/guest">The classroom</Link>
              <a href="#proof">The evidence</a>
            </div>
            <div className="fw-footer__col">
              <span className="fw-mono">See it</span>
              <Link to="/guest">Sample classroom</Link>
              <Link to="/walkthrough">Full walkthrough</Link>
              <a href="#deployment">Start a deployment</a>
            </div>
            <div className="fw-footer__col">
              <span className="fw-mono">For Fracht Group</span>
              <span>Air · Ocean · Road · Rail</span>
              <span>Illustrative records only</span>
              <a href="#deployment">Start a deployment</a>
            </div>
          </div>
          <div className="fw-footer__legal">
            <span>© 2026 Pyxis · Fieldwork</span>
            <span>No Fracht system connected · Sample data</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Classroom                                                                  */
/* -------------------------------------------------------------------------- */

const practiceItems = [
  {
    id: "un",
    title: "UN number verified",
    meta: "Shipper declaration · line 04",
  },
  {
    id: "sds",
    title: "Safety data sheet on file",
    meta: "Current revision · 2026",
  },
  {
    id: "pack",
    title: "Packing instruction matched",
    meta: "PI 620 · combination packaging",
  },
  {
    id: "weight",
    title: "Gross weight within limit",
    meta: "100 kg – 100 t · charter",
  },
  {
    id: "accept",
    title: "Acceptance checklist signed",
    meta: "DG desk · two-person rule",
  },
  {
    id: "decl",
    title: "Shipper declaration complete",
    meta: "Signature and date present",
  },
];

type AnswerId = "stop" | "clock" | "record";

const oriAnswers: Record<
  AnswerId,
  {
    label: string;
    title: string;
    body: string;
    sources: { id: string; title: string; meta: string }[];
  }
> = {
  stop: {
    label: "Stop conditions",
    title: "Two stop conditions.",
    body: "An unverified UN number or an incomplete shipper declaration stops the acceptance. Everything else is a correction, not a refusal.",
    sources: [
      { id: "01", title: "Illustrative DG desk guide", meta: "§4.2 · acceptance gate" },
      { id: "02", title: "IATA DGR", meta: "1.5 · shipper responsibilities" },
      { id: "03", title: "Forwarding system record", meta: "DEMO-AIR-DG-014 · 12 Nov" },
    ],
  },
  clock: {
    label: "The clock",
    title: "24 months to train. 36 to keep.",
    body: "Recurrent training is due within 24 months. The record is retained for 36. The gap is the audit window, not a grace period.",
    sources: [
      { id: "01", title: "Illustrative DG desk guide", meta: "§2.1 · recurrence" },
      { id: "02", title: "IATA DGR", meta: "1.5 · training records" },
      { id: "03", title: "Last approved decision", meta: "18 Nov 2026 · M. Keller" },
    ],
  },
  record: {
    label: "The record",
    title: "Three things stay.",
    body: "The standard, the task and the person accountable. Ori can read anything; it writes only after a second confirmation.",
    sources: [
      { id: "01", title: "Sealed scorecard", meta: "DEMO-SC-001 · 18 Nov" },
      { id: "02", title: "Manager review", meta: "M. Keller · 18 Nov" },
      { id: "03", title: "Evidence index", meta: "03 items · read-only" },
    ],
  },
};

export function LegacyClassroomStudy() {
  const [marked, setMarked] = useState<Set<string>>(new Set(["un", "decl"]));
  const [answer, setAnswer] = useState<AnswerId | null>(null);
  const [traceOpen, setTraceOpen] = useState(false);
  const current = answer ? oriAnswers[answer] : null;

  const toggleMark = (id: string) => {
    setMarked((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="fw-app fw-classroom">
      <header className="fw-appbar">
        <div className="fw-appbar__left">
          <Link to="/" className="fw-appbar__brand" aria-label="Pyxis home">
            <Brand size={25} />
          </Link>
          <div className="fw-appbar__context">
            <b>Fracht Group</b>
            <i />
            <span>Workspace · demo data</span>
          </div>
          <nav className="fw-appbar__nav" aria-label="Workspace">
            <a href="#briefing" aria-current="page">
              Classroom
            </a>
          </nav>
        </div>
        <div className="fw-appbar__right">
          <span className="fw-appbar__session">Session 02 / 03</span>
          <Link className="fw-appbar__exit" to="/">
            Exit <X />
          </Link>
        </div>
      </header>

      <div className="fw-classroom__head">
        <div className="fw-classroom__title">
          <p className="fw-kicker">Virtual classroom / 04</p>
          <h1>
            DG acceptance <em>— session two</em>
          </h1>
        </div>
        <div className="fw-classroom__meta">
          <div>
            <span>Desk</span>
            <b>Air export · Basel</b>
          </div>
          <div>
            <span>Format</span>
            <b>Briefing · 5 min</b>
          </div>
          <div>
            <span>Cohort</span>
            <b>28 learners</b>
          </div>
        </div>
      </div>

      <div className="fw-classroom__layout">
        <aside className="fw-spine" aria-label="Session route">
          <div className="fw-spine__label">Session route / 04</div>
          <ol className="fw-spine__list">
            <li className="fw-spine__item fw-spine__item--active">
              <b>01</b>
              <div>
                <span>Briefing</span>
                <small>5 min · active</small>
              </div>
            </li>
            <li className="fw-spine__item">
              <b>02</b>
              <div>
                <span>Drill</span>
                <small>15 min · locked</small>
              </div>
            </li>
            <li className="fw-spine__item">
              <b>03</b>
              <div>
                <span>Checkpoint</span>
                <small>10 min · locked</small>
              </div>
            </li>
            <li className="fw-spine__item">
              <b>04</b>
              <div>
                <span>Seal</span>
                <small>5 min · locked</small>
              </div>
            </li>
          </ol>
          <div className="fw-spine__progress">
            <span>
              <span>Session progress</span>
              <span>25%</span>
            </span>
            <div className="fw-spine__bar">
              <i />
            </div>
          </div>
        </aside>

        <section className="fw-briefing" id="briefing">
          <div className="fw-briefing__top">
            <span className="fw-mono">FRA / IAH · DEMO-AIR-DG-014</span>
            <div className="fw-slide-count">
              <b>05</b>
              <span>min briefing</span>
            </div>
          </div>

          <div className="fw-briefing__title">
            <h2>
              The 24-month
              <br />
              <em>clock.</em>
            </h2>
            <p>
              Recurrent training is due within 24 months. Records are kept for 36. The
              difference is where most desks lose the thread.
            </p>
          </div>

          <div className="fw-route-visual">
            <div className="fw-route-visual__top">
              <span>Worked example / air export</span>
              <b>DG acceptance</b>
            </div>
            <div className="fw-route-diagram">
              <span className="fw-route-point">FRA</span>
              <span className="fw-route-track" />
              <span className="fw-route-point fw-route-point--empty">IAH</span>
            </div>
            <div className="fw-route-names">
              <span>Frankfurt / origin</span>
              <span>Houston / destination</span>
            </div>
            <div className="fw-route-visual__foot">
              <span>
                Charter <b>100 kg – 100 t</b>
              </span>
              <span>
                UN <b>3480</b>
              </span>
              <span>
                Class <b>9</b>
              </span>
              <span>
                Packing <b>II</b>
              </span>
            </div>
          </div>

          <div className="fw-practice">
            <div className="fw-practice__head">
              <h3>Mark the two stop conditions.</h3>
              <div className="fw-practice__count">
                <b>{marked.size} / 6</b>
                <span>marked</span>
                <button
                  className="fw-practice__clear"
                  type="button"
                  disabled={marked.size === 0}
                  onClick={() => setMarked(new Set())}
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="fw-practice__grid">
              {practiceItems.map((item) => {
                const isMarked = marked.has(item.id);
                return (
                  <button
                    className={`fw-practice__item${isMarked ? " fw-practice__item--on" : ""}`}
                    key={item.id}
                    type="button"
                    aria-pressed={isMarked}
                    onClick={() => toggleMark(item.id)}
                  >
                    <span className="fw-practice__tick" aria-hidden="true">
                      {isMarked ? <Check /> : ""}
                    </span>
                    <span>
                      <b>{item.title}</b>
                      <span>{item.meta}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="fw-practice__note">
              <span>Click to mark / quick check, not the drill</span>
              <span>Ori can explain any line</span>
            </div>
          </div>

        </section>

        <aside className="fw-ori" aria-label="Ori field notes">
          <div className="fw-ori__head">
            <div className="fw-ori__name">Ori</div>
            <div className="fw-ori__status">
              <i />
              4 sources
            </div>
          </div>
          <div className="fw-ori__body">
            <div className="fw-ori__intro">
              <span className="fw-mono">Field notes / read-only</span>
              <h3>
                Ask the work.
                <br />
                <em>Keep the source.</em>
              </h3>
              <p>
                Ori reads the guide, the tariff and the last approved decision. It answers
                with a citation, not a paragraph.
              </p>
            </div>

            <div className="fw-ori__prompts">
              {(Object.keys(oriAnswers) as AnswerId[]).map((id) => (
                <button
                  className="fw-ori__prompt"
                  key={id}
                  type="button"
                  onClick={() => setAnswer((value) => (value === id ? null : id))}
                >
                  <span>{oriAnswers[id].label}</span>
                  <ChevronRight />
                </button>
              ))}
            </div>

            {current ? (
              <div className="fw-ori__answer">
                <div className="fw-ori__answer-head">
                  <span className="fw-mono">Answer / {current.label}</span>
                  <button type="button" onClick={() => setAnswer(null)}>
                    Close
                  </button>
                </div>
                <h4>{current.title}</h4>
                <p>{current.body}</p>
                <div className="fw-ori__sources">
                  {current.sources.map((source) => (
                    <div className="fw-ori__source" key={source.id}>
                      <b>{source.id}</b>
                      <span>
                        {source.title}
                        <small>{source.meta}</small>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="fw-trace">
              <button
                className="fw-trace__toggle"
                type="button"
                aria-expanded={traceOpen}
                onClick={() => setTraceOpen((value) => !value)}
              >
                <span>Show the sources</span>
                <ChevronDown />
              </button>
              {traceOpen ? (
                <div className="fw-trace__list">
                  <div className="fw-trace__row">
                    <div>
                      <b>Source / DG guide</b>
                      <span>Guide §4.2 · IATA DGR 1.5</span>
                    </div>
                    <i>Cited</i>
                  </div>
                  <div className="fw-trace__row">
                    <div>
                      <b>Source / training record</b>
                      <span>DEMO-AIR-DG-014 · read-only</span>
                    </div>
                    <i>Read-only</i>
                  </div>
                  <div className="fw-trace__row">
                    <div>
                      <b>Answer / cited</b>
                      <span>3 sources cited</span>
                    </div>
                    <i>Ready</i>
                  </div>
                  <p className="fw-trace__note">
                    Illustrative source view. No live retrieval or customer data.
                  </p>
                </div>
              ) : null}
            </div>

          </div>
          <div className="fw-ori__foot">
            <span className="fw-mono">Permission / read by default</span>
            Anything that writes to the record asks for a second confirmation.
          </div>
        </aside>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Studio                                                                     */
/* -------------------------------------------------------------------------- */

const studioPlan: {
  n: string;
  title: string;
  meta: string;
  time: string;
  headline: string;
  accent: string;
  copy: string;
  facts: { label: string; value: string; em?: string }[];
}[] = [
  {
    n: "01",
    title: "What this session covers",
    meta: "Briefing · 5 min",
    time: "00:00",
    headline: "What this session",
    accent: "covers.",
    copy: "Three decisions, one route. The room starts with what the learner can already do, not with a definition.",
    facts: [
      { label: "Route", value: "04 scenes" },
      { label: "Evidence", value: "03 items" },
      { label: "Time", value: "35 min" },
    ],
  },
  {
    n: "02",
    title: "The 24-month clock",
    meta: "Briefing · 5 min",
    time: "00:05",
    headline: "The 24-month",
    accent: "clock.",
    copy: "Recurrent training is due within 24 months. Records are kept for 36. The gap is where desks lose the thread.",
    facts: [
      { label: "Recurrence", value: "24 months" },
      { label: "Retention", value: "36 months" },
      { label: "Stop conditions", value: "02", em: " / 06" },
    ],
  },
  {
    n: "03",
    title: "Mark the stop conditions",
    meta: "Practice · 15 min",
    time: "00:10",
    headline: "Mark the",
    accent: "stop conditions.",
    copy: "Two conditions stop an acceptance. The rest are corrections. Read the declaration before reaching for the checklist.",
    facts: [
      { label: "Stop", value: "02" },
      { label: "Corrections", value: "04" },
      { label: "Practice", value: "15 min" },
    ],
  },
  {
    n: "04",
    title: "A sealed decision",
    meta: "Checkpoint · 10 min",
    time: "00:25",
    headline: "Defend the",
    accent: "decision.",
    copy: "One acceptance, three sources, a manager who disagrees. The record shows the reasoning, not just the outcome.",
    facts: [
      { label: "Sources", value: "03" },
      { label: "Reviewer", value: "M. Keller" },
      { label: "Seal", value: "18 Nov" },
    ],
  },
];

const studioTeam = [
  { initials: "MK", name: "Mira Keller", role: "Learning director", cue: "Leads" },
  { initials: "PV", name: "Pieter Voss", role: "DG subject lead", cue: "Queues" },
  { initials: "IA", name: "Ines Aebi", role: "Classroom producer", cue: "Records" },
  { initials: "OR", name: "Ori", role: "Learning coach", cue: "Cites" },
];

export function LegacyStudioStudy({ onScreen }: { onScreen: (next: Screen) => void }) {
  const [tab, setTab] = useState<"run" | "build">("run");
  const [activePlan, setActivePlan] = useState(0);
  const [mode, setMode] = useState<"socratic" | "direct">("socratic");
  const [sealed, setSealed] = useState(false);
  const current = studioPlan[activePlan] ?? studioPlan[0];

  return (
    <div className="fw-studio">
      <aside className="fw-studio__rail">
        <Link to="/" aria-label="Pyxis home">
          <Brand size={27} />
        </Link>
        <div className="fw-studio__context">
          <b>Fracht Group</b>
          <span>Air · ocean · road · rail</span>
          <span>Guest workspace</span>
        </div>
        <nav className="fw-studio__nav" aria-label="Workspace">
          <span className="fw-mono">Workspace</span>
          <a href="#studio">
            <span className="fw-studio__nav-label">Overview</span>
          </a>
          <a href="#studio">
            <span className="fw-studio__nav-label">People</span>
            <span className="fw-studio__nav-count">128</span>
          </a>
          <a href="#studio">
            <span className="fw-studio__nav-label">Programs</span>
            <span className="fw-studio__nav-count">12</span>
          </a>
          <a href="#studio">
            <span className="fw-studio__nav-label">Learning</span>
          </a>
          <a href="#studio">
            <span className="fw-studio__nav-label">Evidence</span>
          </a>
          <span className="fw-mono">Build</span>
          <a href="#studio" aria-current="page">
            <span className="fw-studio__nav-label">Classroom Studio</span>
            <span className="fw-studio__nav-count">04</span>
          </a>
          <a href="#studio">
            <span className="fw-studio__nav-label">Learning coach</span>
          </a>
          <a href="#studio">
            <span className="fw-studio__nav-label">Documents &amp; guides</span>
          </a>
          <span className="fw-mono">Organization</span>
          <a href="#studio">
            <span className="fw-studio__nav-label">Workforce</span>
          </a>
          <a href="#studio">
            <span className="fw-studio__nav-label">Administration</span>
          </a>
        </nav>
      </aside>

      <main className="fw-studio__main" id="studio">
        <div className="fw-studio__topline">
          <div className="fw-breadcrumb">
            <span>Fracht Group</span>
            <ChevronRight />
            <span>Classroom Studio</span>
            <ChevronRight />
            <b>DG acceptance</b>
          </div>
          <div className="fw-studio__tools">
            <div className="fw-search" role="search">
              <Search />
              <span>Search workspace</span>
              <kbd>⌘K</kbd>
            </div>
            <button
              className="fw-button fw-button--ghost"
              type="button"
              onClick={() => onScreen("classroom")}
            >
              Preview room <Play />
            </button>
            <div className="fw-identity">
              <span className="fw-identity__avatar">LV</span>
              <span>
                <b>Lena Vogt</b>
                <span>Admin</span>
              </span>
            </div>
          </div>
        </div>

        <div className="fw-studio__title">
          <div>
            <p className="fw-kicker">Classroom studio / 03</p>
            <h1>
              A session, <em>composed.</em>
            </h1>
            <p>
              Run the room from one page: the scene, the route, the teaching team and the
              evidence it captures. Built from the desk's own documents.
            </p>
          </div>
          <div className="fw-studio__title-actions">
            <button
              className={`fw-button${sealed ? " fw-button--sealed" : ""}`}
              type="button"
              disabled={sealed}
              onClick={() => setSealed(true)}
            >
              {sealed ? "Session sealed" : "Publish session"}
              {sealed ? <Check /> : <ArrowUpRight />}
            </button>
          </div>
        </div>

        <div className="fw-studio__tabs">
          <button
            type="button"
            aria-pressed={tab === "run"}
            onClick={() => setTab("run")}
          >
            Run / demo room
          </button>
          <button
            type="button"
            aria-pressed={tab === "build"}
            onClick={() => setTab("build")}
          >
            Build from guide
          </button>
        </div>

        <div className="fw-studio__metaline">
          <div>
            <span>Programme</span>
            <b>DG acceptance · Air export</b>
          </div>
          <div>
            <span>Audience</span>
            <b>Basel DG desk · 28 learners</b>
          </div>
          <div>
            <span>Route</span>
            <b>
              04 scenes · <em>35 min</em>
            </b>
          </div>
          <div>
            <span>Evidence</span>
            <b>{sealed ? "03 items · sealed" : "03 items · in draft"}</b>
          </div>
        </div>

        <div className="fw-studio__grid">
          <aside className="fw-studio__col">
            <div className="fw-col-label">
              <span>Session plan</span>
              <b>04 scenes</b>
            </div>
            <div className="fw-plan">
              {studioPlan.map((item, index) => (
                <button
                  className={`fw-plan__item${activePlan === index ? " fw-plan__item--active" : ""}`}
                  key={item.n}
                  type="button"
                  onClick={() => setActivePlan(index)}
                >
                  <b>{item.n}</b>
                  <span>
                    {item.title}
                    <small>{item.meta}</small>
                  </span>
                  <em>{item.time}</em>
                </button>
              ))}
            </div>
            <div className="fw-plan__foot">
              <span className="fw-mono">Session progress / {current.n} of 04</span>
              <div className="fw-plan__bar">
                <i style={{ width: `${((activePlan + 1) / studioPlan.length) * 100}%` }} />
              </div>
            </div>
          </aside>

          <section className="fw-stage">
            <div className="fw-stage__top">
              <span>
                {tab === "run" ? `Scene / ${current.n} · demo` : "Build / source to scene"}
              </span>
              <span className="fw-state-pill">
                {tab === "build" ? "Guide linked" : sealed ? "Sealed" : "On air"}
              </span>
            </div>
            <div className="fw-stage__count">
              <b>{tab === "run" ? current.n : "03"}</b>
              <span>
                {tab === "run"
                  ? `/ 04 · ${current.meta.split(" · ")[0].toLowerCase()}`
                  : "sources · 1 scene"}
              </span>
            </div>
            {tab === "run" ? (
              <>
                <h2>
                  {current.headline}
                  <br />
                  <em>{current.accent}</em>
                </h2>
                <p>{current.copy}</p>
                <div className="fw-stage__facts">
                  {current.facts.map((fact) => (
                    <div className="fw-stage__fact" key={fact.label}>
                      <span>{fact.label}</span>
                      <b>
                        {fact.value}
                        {fact.em ? <em>{fact.em}</em> : null}
                      </b>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h2>
                  From guide to
                  <br />
                  <em>scene.</em>
                </h2>
                <p>
                  The scene is assembled from the desk's own guide, the current tariff and
                  the last approved decision. Every claim keeps its source.
                </p>
                <div className="fw-stage__facts">
                  <div className="fw-stage__fact">
                    <span>Desk guide</span>
                    <b>§4.2</b>
                  </div>
                  <div className="fw-stage__fact">
                    <span>Standard</span>
                    <b>IATA 1.5</b>
                  </div>
                  <div className="fw-stage__fact">
                    <span>Last approved</span>
                    <b>18 Nov</b>
                  </div>
                </div>
              </>
            )}
            <div className="fw-stage__foot">
              <span>
                Scene <b>{current.n} / 04</b>
              </span>
              <span>
                Role <b>Director</b>
              </span>
              <span>
                Ori <b>cites 3 sources</b>
              </span>
            </div>
          </section>

          <aside className="fw-studio__col">
            <div className="fw-col-label">
              <span>Teaching team</span>
              <b>4 roles</b>
            </div>
            <div className="fw-team">
              {studioTeam.map((member) => (
                <div className="fw-team__member" key={member.initials}>
                  <span className="fw-team__avatar">{member.initials}</span>
                  <span>
                    <b>{member.name}</b>
                    <span>{member.role}</span>
                  </span>
                  <i>{member.cue}</i>
                </div>
              ))}
            </div>
            <div className="fw-mode-toggle" aria-label="Direction">
              <button
                type="button"
                aria-pressed={mode === "socratic"}
                onClick={() => setMode("socratic")}
              >
                Socratic
              </button>
              <button
                type="button"
                aria-pressed={mode === "direct"}
                onClick={() => setMode("direct")}
              >
                Direct
              </button>
            </div>
            <div className="fw-evidence-mini">
              <div className="fw-evidence-mini__head">
                <span>Evidence capture</span>
                <b>62 / 100</b>
              </div>
              <div className="fw-evidence-mini__track" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, index) => (
                  <i key={index} />
                ))}
              </div>
              <p>2 of 4 scenes mapped to evidence. The seal is not ready yet.</p>
            </div>
          </aside>
        </div>

      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

export default function DesignStudy() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("screen");
  const screen: Screen =
    query === "classroom" || query === "studio" ? query : "landing";

  const changeScreen = (next: Screen) => {
    setSearchParams(next === "landing" ? {} : { screen: next });
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="fieldwork">
      <StudyBar screen={screen} onScreen={changeScreen} />
      {screen === "landing" ? <LandingStudy onScreen={changeScreen} /> : null}
      {screen === "classroom" ? <ClassroomStudy /> : null}
      {screen === "studio" ? <StudioStudy onScreen={changeScreen} /> : null}
    </div>
  );
}
