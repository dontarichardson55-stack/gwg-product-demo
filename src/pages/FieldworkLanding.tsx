import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Brand } from "./FieldworkBrand";

type Screen = "classroom" | "studio";

/* The four stages every customer runs, whatever the industry. */
const lifecycle = [
  {
    code: "01",
    mode: "Onboard",
    meta: "Day one",
    title: "A measured start",
    detail: "Every hire, team and site",
  },
  {
    code: "02",
    mode: "Train",
    meta: "Built for the role",
    title: "Training that lands",
    detail: "Practice the real work",
  },
  {
    code: "03",
    mode: "Sustain",
    meta: "Between programs",
    title: "Learning that continues",
    detail: "Follow-up and support",
  },
  {
    code: "04",
    mode: "Prove",
    meta: "Dated records",
    title: "Evidence that holds up",
    detail: "Scorecards and review",
  },
];

const routeSteps = [
  {
    num: "01 / Baseline",
    title: "Start where each person is.",
    body: "A short, work-shaped diagnostic. Not a personality quiz, and not a course catalogue.",
    artifact: "Outcome / a personal baseline",
  },
  {
    num: "02 / Practice",
    title: "Do the difficult part.",
    body: "Scenarios, documents and decisions from the actual role. Mistakes stay in the practice record.",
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

const valueCards = [
  {
    num: "01 / Fit",
    title: "Built around the learner",
    body: "Start from what each person can do and how they learn best — not from a fixed sequence of modules.",
    artifact: "Outcome / a personal route",
  },
  {
    num: "02 / Transfer",
    title: "Training that transfers",
    body: "Give people room to practise, ask questions and apply what they learn to real work — the same week.",
    artifact: "Outcome / practice, not theory",
  },
  {
    num: "03 / Coaching",
    title: "Managers equipped to coach",
    body: "Give leaders and operations managers a clearer view of progress, so their conversations and follow-up land.",
    artifact: "Outcome / better conversations",
  },
  {
    num: "04 / Evidence",
    title: "Evidence for every review",
    body: "Use dated records to show what changed, and where the next investment should go.",
    artifact: "Outcome / defensible decisions",
  },
];

export function LandingStudy({ onScreen }: { onScreen: (next: Screen) => void }) {
  return (
    <div className="fw-landing">
      <header className="fw-shell fw-nav">
        <Link to="/" aria-label="Pyxis home">
          <Brand size={34} />
        </Link>
        <nav className="fw-nav__links" aria-label="Landing sections">
          <a href="#route">The route</a>
          <a href="#people">Who it serves</a>
          <a href="#why">Why Pyxis</a>
          <a href="#proof">The evidence</a>
        </nav>
        <div className="fw-nav__actions">
          <Link to="/guest" className="fw-textlink">
            See the demo <ArrowUpRight />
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
              <p className="fw-kicker">Workforce development infrastructure / for every organization</p>
              <h1>
                Learning that fits.
                <br />
                <em>Progress</em> you can prove.
              </h1>
              <p className="fw-hero__lead">
                Pyxis starts with the learner: a <strong>path that fits their role</strong>,
                their starting point and the way they learn best — from onboarding through
                role-based training and continuous learning, with dated evidence of what
                changed.
              </p>
              <div className="fw-hero__actions">
                <button
                  className="fw-button"
                  type="button"
                  onClick={() => onScreen("studio")}
                >
                  Explore the demo <ArrowRight />
                </button>
                <a href="#route" className="fw-textlink">
                  See the method <ArrowRight />
                </a>
              </div>
              <div className="fw-hero__proof" aria-label="Platform principles">
                <span>
                  <b>04</b> lifecycle stages
                </span>
                <span>
                  <b>01</b> learner record
                </span>
                <span>
                  <b>01</b> role family
                </span>
                <span>Measure · Prove · Improve</span>
              </div>
            </div>

            <div className="fw-docket-wrap">
              <article className="fw-docket" aria-label="Illustrative learner record">
                <div className="fw-docket__head">
                  <div>
                    <span className="fw-mono">Learner record / DEMO-2041</span>
                    <b>Operations · multi-site team</b>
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
                  <span>Day 01</span>
                  <span className="fw-docket__line" />
                  <span>Review</span>
                </div>

                <h2>
                  Onboarding
                  <br />
                  <em>to proven.</em>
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
                    <b>Manager · 18 Nov</b>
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

        <section className="fw-mode-band" aria-label="Workforce development lifecycle">
          <div className="fw-shell">
            <div className="fw-mode-band__inner">
              {lifecycle.map((item) => (
                <article className="fw-mode" key={item.code}>
                  <div className="fw-mode__top">
                    <span>
                      {item.code} / {item.mode}
                    </span>
                    <b>{item.meta}</b>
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
                Most learning systems report activity. Pyxis reports what people can do,
                and gives each person who needs it a clear view of the same record.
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
                    The learner knows what to practise next, and why it matters in their
                    role.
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
                  <td>Leadership</td>
                  <td>Dated proof, not completion.</td>
                  <td>
                    Auditable records show the standard, the measurement and the person
                    accountable.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="fw-section" id="why">
          <div className="fw-shell">
            <div className="fw-section__head">
              <p className="fw-section__label">04 / Why Pyxis</p>
              <h2>
                Built around people.
                <br />
                <em>Focused on progress.</em>
              </h2>
              <p className="fw-section__note">
                Most platforms break the SOP into tools and walk every learner down one
                linear path. Pyxis starts with the person, uses today's technology to
                expand what they can do, and shapes the route around how they learn.
              </p>
            </div>
            <div className="fw-route-grid">
              {valueCards.map((card) => (
                <article className="fw-route-step" key={card.num}>
                  <span className="fw-route-step__num">{card.num}</span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  <span className="fw-route-step__artifact">{card.artifact}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fw-room" id="room">
          <div className="fw-shell fw-room__inner">
            <div>
              <p className="fw-section__label">05 / The room</p>
              <h2>
                The room is where learning becomes <em>judgement.</em>
              </h2>
              <p className="fw-room__copy">
                The classroom is a working room, not a video call with slides. A route
                holds the session. A briefing sets the decision. Four cases, all built on
                the same quality check example, each run end to end. Ori sits beside the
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
                  <span>Worked example / customer escalation</span>
                  <span>Session · 5 min</span>
                </div>
                <h3>
                  The judgement
                  <br />
                  <em>call.</em>
                </h3>
                <p>
                  A workplace decision, not a quiz. The learner finds the standard,
                  weighs the evidence and defends the call in the room.
                </p>
                <div className="fw-room-frame__lanes">
                  <span>Brief</span>
                  <i />
                  <b>Customer escalation · 3 sources</b>
                  <span>Decide</span>
                </div>
                <div className="fw-room-frame__checks">
                  <span className="fw-room-frame__check fw-room-frame__check--on">
                    <b>✓</b> Brief read
                  </span>
                  <span className="fw-room-frame__check fw-room-frame__check--on">
                    <b>✓</b> Policy located
                  </span>
                  <span className="fw-room-frame__check">
                    <b />
                    Decision drafted
                  </span>
                  <span className="fw-room-frame__check">
                    <b />
                    Manager review
                  </span>
                </div>
                <div className="fw-room-frame__foot">
                  <span>Ori / 4 sources connected</span>
                  <span>Evidence 2 / 4</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="fw-section" id="proof">
          <div className="fw-shell fw-proof">
            <div className="fw-proof__intro">
              <p className="fw-section__label">06 / The evidence</p>
              <h2>
                Evidence that survives the <em>Monday review.</em>
              </h2>
              <p>
                Completion is a milestone. Development is the goal. A scorecard is useful
                only if someone can defend it, so Pyxis records the standard, the task and
                the person who signed it off — then seals it, ready to review and export.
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
                    Role readiness
                    <br />
                    Operations team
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
                  Covered <b>28 learners</b> · 3 role families
                </span>
                <span>
                  Standard <b>Role standard · v4.2</b>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="fw-close" id="deployment">
          <div className="fw-shell fw-close__inner">
            <div>
              <p className="fw-section__label">07 / Start small</p>
              <h2>
                Start with one team.
                <br />
                <em>Prove the rest.</em>
              </h2>
            </div>
            <div className="fw-close__side">
              <p>
                One role family. One manager cohort. One standard the record
                can prove — before you move the whole organization.
              </p>
              <button
                className="fw-button"
                type="button"
                onClick={() => onScreen("studio")}
              >
                Explore the demo workspace <ArrowRight />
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
              <Brand size={26} />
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
              <span className="fw-mono">For every workforce</span>
              <span>Onboarding</span>
              <span>Role-based training</span>
              <span>Continuous learning</span>
              <span>Dated evidence</span>
            </div>
          </div>
          <div className="fw-footer__legal">
            <span>© 2026 Pyxis · Fieldwork</span>
            <span>Illustrative demo · No customer data</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
