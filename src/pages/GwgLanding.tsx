import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Check, Menu, X } from "lucide-react";
import { GwgLogo } from "../components/gwg/bits";
import {
  buyerQuestions,
  comparisonRows,
  evidenceStages,
  faqs,
  marketNotes,
  roleViews,
  scopeGroups,
  scorecardFields,
  sources,
  type EvidenceStageId,
  type RoleViewId,
} from "../data/gwgLandingData";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/archivo";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "../gwg-landing.css";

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
      <span className="gwl-sr"> (opens in a new tab)</span>
      <ArrowUpRight size={12} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero model                                                                 */
/* -------------------------------------------------------------------------- */

function HeroModel() {
  return (
    <div
      className="gwl-model"
      role="group"
      aria-label="Product model of the GWG capability record"
    >
      <div className="gwl-model__bar">
        <span className="gwl-model__bar-label">
          <i aria-hidden="true" />
          Product model
        </span>
        <span>No customer data</span>
      </div>

      <div className="gwl-model__head">
        <span className="gwl-label">One person · one route</span>
        <p className="gwl-model__title">One record, from baseline to proof.</p>
        <p className="gwl-model__copy">
          Every stage produces an artifact the next stage can use. The end of
          the chain is a dated scorecard the customer owns and can verify.
        </p>
      </div>

      <ol className="gwl-model__steps">
        {evidenceStages.map((stage) => (
          <li key={stage.id}>
            <span className="gwl-model__n">{stage.n}</span>
            <span className="gwl-model__step">
              <b>{stage.label}</b>
              <small>{stage.artifact}</small>
            </span>
            <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
          </li>
        ))}
      </ol>

      <div className="gwl-model__foot">
        <span>Customer-owned</span>
        <span>Exportable</span>
        <span>Verifiable</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Evidence chain                                                             */
/* -------------------------------------------------------------------------- */

function EvidenceChain() {
  const [active, setActive] = useState<EvidenceStageId>(evidenceStages[0].id);
  const stage =
    evidenceStages.find((item) => item.id === active) ?? evidenceStages[0];

  return (
    <div className="gwl-chain">
      <div
        className="gwl-chain__tabs"
        role="group"
        aria-label="Evidence chain stages"
      >
        {evidenceStages.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === active ? "is-active" : ""}
            aria-pressed={item.id === active}
            aria-controls="chain-panel"
            onClick={() => setActive(item.id)}
          >
            <span>{item.n}</span>
            {item.label}
          </button>
        ))}
      </div>

      <div className="gwl-chain__panel" id="chain-panel" aria-live="polite">
        <div className="gwl-chain__head">
          <span className="gwl-label">
            Stage {stage.n} / {stage.label}
          </span>
          <span className="gwl-chain__artifact">{stage.artifact}</span>
        </div>
        <h3>{stage.title}</h3>
        <p className="gwl-chain__copy">{stage.copy}</p>
        <div className="gwl-chain__handoff">
          <span>Hands to the next stage</span>
          <p>{stage.handoff}</p>
        </div>
      </div>

      <ol className="gwl-chain__map" aria-label="Artifacts in the chain">
        {evidenceStages.map((item) => (
          <li key={item.id} className={item.id === active ? "is-active" : ""}>
            <span>{item.n}</span>
            <b>{item.artifact}</b>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Role views                                                                 */
/* -------------------------------------------------------------------------- */

function RoleViews() {
  const [active, setActive] = useState<RoleViewId>(roleViews[0].id);
  const view = roleViews.find((item) => item.id === active) ?? roleViews[0];

  return (
    <div className="gwl-roles">
      <div className="gwl-roles__tabs" role="group" aria-label="Record views">
        {roleViews.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === active ? "is-active" : ""}
            aria-pressed={item.id === active}
            aria-controls="record-view-panel"
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="gwl-roles__panel" id="record-view-panel" aria-live="polite">
        <div className="gwl-roles__head">
          <span className="gwl-label">{view.label} view</span>
          <span className="gwl-roles__chip">
            {view.id === "organization" ? "Aggregate" : "Private"}
          </span>
        </div>
        <h3>{view.title}</h3>
        <p className="gwl-roles__copy">{view.copy}</p>

        <dl className="gwl-roles__facts">
          <div>
            <dt>Sees</dt>
            <dd>{view.sees}</dd>
          </div>
          <div>
            <dt>Can</dt>
            <dd>{view.can}</dd>
          </div>
          <div>
            <dt>Owns</dt>
            <dd>{view.owns}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scorecard anatomy + verification                                           */
/* -------------------------------------------------------------------------- */

function ScorecardAnatomy() {
  return (
    <div className="gwl-anatomy">
      <div className="gwl-anatomy__bar">
        <span>Sealed scorecard / anatomy</span>
        <span>Customer-owned</span>
      </div>
      <div className="gwl-anatomy__body">
        <span className="gwl-label">Product model / no values</span>
        <p className="gwl-anatomy__title">What the record holds.</p>
        <dl className="gwl-anatomy__fields">
          {scorecardFields.map((field) => (
            <div key={field.label}>
              <dt>{field.label}</dt>
              <dd>{field.detail}</dd>
            </div>
          ))}
        </dl>
        <div className="gwl-anatomy__foot">
          <span>Read-only when sealed</span>
          <span>Exportable</span>
          <span>Verifiable</span>
        </div>
      </div>
    </div>
  );
}

function VerificationMap() {
  return (
    <div className="gwl-verify-map">
      <div className="gwl-verify-map__col is-confirm">
        <span className="gwl-label">What a verifier confirms</span>
        <ul>
          <li>
            <Check size={14} strokeWidth={2.2} aria-hidden="true" />
            Validity
          </li>
          <li>
            <Check size={14} strokeWidth={2.2} aria-hidden="true" />
            Standard
          </li>
          <li>
            <Check size={14} strokeWidth={2.2} aria-hidden="true" />
            Issue date
          </li>
          <li>
            <Check size={14} strokeWidth={2.2} aria-hidden="true" />
            Current status
          </li>
        </ul>
      </div>
      <div className="gwl-verify-map__col is-protect">
        <span className="gwl-label">What it does not expose</span>
        <ul>
          <li>
            <X size={14} strokeWidth={2.2} aria-hidden="true" />
            The learner's private profile
          </li>
          <li>
            <X size={14} strokeWidth={2.2} aria-hidden="true" />
            Practice evidence
          </li>
          <li>
            <X size={14} strokeWidth={2.2} aria-hidden="true" />
            The underlying customer data
          </li>
        </ul>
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
            <a href="#gap">The problem</a>
            <a href="#chain">The evidence</a>
            <a href="#record">The record</a>
            <a href="#scope">Scope</a>
            <a href="#questions">Questions</a>
          </nav>

          <div className="gwl-header__actions">
            <Link to="/walkthrough" className="gwl-textlink">
              Interactive sample
            </Link>
            <a href="#chain" className="gwl-btn gwl-btn--small">
              See how it works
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
                The problem
              </a>
              <a href="#chain" onClick={closeMenu}>
                The evidence
              </a>
              <a href="#record" onClick={closeMenu}>
                The record
              </a>
              <a href="#evidence" onClick={closeMenu}>
                Verification
              </a>
              <a href="#scope" onClick={closeMenu}>
                Scope
              </a>
              <a href="#questions" onClick={closeMenu}>
                Questions
              </a>
            </nav>
            <div className="gwl-mobile__actions">
              <a href="#chain" className="gwl-btn gwl-btn--signal" onClick={closeMenu}>
                See how it works
                <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
              <Link to="/walkthrough" className="gwl-textlink" onClick={closeMenu}>
                Interactive sample (logistics)
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="main" tabIndex={-1}>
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
                GWG is workforce development infrastructure. It measures a
                person's starting capability, builds a private learner profile,
                personalizes the path, reinforces recall in the flow of work,
                measures the change against the recorded starting point, and
                produces a dated scorecard the customer owns and can verify.
              </p>
              <div className="gwl-hero__actions">
                <a href="#chain" className="gwl-btn">
                  See the evidence chain
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a href="#scope" className="gwl-btn gwl-btn--ghost">
                  What GWG covers
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
              <p className="gwl-hero__fine">
                Workforce development, measured. The product model, not a
                customer record.
              </p>
            </div>

            <div className="gwl-hero__model">
              <HeroModel />
              <p className="gwl-model__hint">
                A product model, not a customer record. The linked interactive
                sample is an illustrative logistics walkthrough.
              </p>
            </div>
          </div>

          <div className="gwl-shell gwl-lifecycle">
            <p>One record, from first day to next role.</p>
            <div className="gwl-lifecycle__items">
              {evidenceStages.map((stage) => (
                <div key={stage.id}>
                  <span>{stage.n}</span>
                  <b>{stage.label}</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem ---------------------------------------------------------- */}
        <section className="gwl-gap" id="gap" aria-labelledby="gwl-gap-title">
          <div className="gwl-shell gwl-gap__grid">
            <div>
              <Kicker index="01" light>
                The problem
              </Kicker>
              <h2 className="gwl-h2 gwl-h2--light" id="gwl-gap-title">
                Training reports activity. <em>Buyers need proof.</em>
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

              <div className="gwl-gap__questions">
                <span className="gwl-label">The questions a buyer asks</span>
                <ol>
                  {buyerQuestions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Evidence chain --------------------------------------------------- */}
        <section className="gwl-chain-section" id="chain" aria-labelledby="gwl-chain-title">
          <div className="gwl-shell">
            <div className="gwl-section-intro">
              <div>
                <Kicker index="02">The answer</Kicker>
                <h2 className="gwl-h2" id="gwl-chain-title">
                  An evidence chain, not another completion report.
                </h2>
              </div>
              <p>
                Every stage produces an artifact the next stage can use. The
                chain ends in a dated, exportable, verifiable scorecard.
              </p>
            </div>
            <EvidenceChain />
          </div>
        </section>

        {/* Record views ----------------------------------------------------- */}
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
                A record is only useful if the people around it can act. GWG
                keeps one source of truth and changes the view, not the truth.
                Individual evidence stays private; the organization sees the
                pattern.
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
                  The organization sees the pattern.
                </li>
              </ul>
            </div>
            <RoleViews />
          </div>
        </section>

        {/* Evidence and verification ---------------------------------------- */}
        <section
          className="gwl-evidence"
          id="evidence"
          aria-labelledby="gwl-evidence-title"
        >
          <div className="gwl-shell">
            <div className="gwl-section-intro">
              <div>
                <Kicker index="04">Evidence</Kicker>
                <h2 className="gwl-h2" id="gwl-evidence-title">
                  A record you can defend.
                </h2>
              </div>
              <p>
                The scorecard captures the baseline, the evidence, the standard
                and the decision. When it is sealed, it is read-only,
                exportable and owned by the customer.
              </p>
            </div>

            <div className="gwl-evidence__grid">
              <ScorecardAnatomy />
              <div>
                <span className="gwl-label">Public verification</span>
                <h3 className="gwl-evidence__subtitle">
                  Proof without exposure.
                </h3>
                <p className="gwl-evidence__copy">
                  A third party can confirm that a record is valid and current
                  without seeing the learner's private evidence. Verification
                  is a property of the record, not a dashboard screen the
                  customer has to keep open.
                </p>
                <VerificationMap />
              </div>
            </div>
          </div>
        </section>

        {/* Scope + market --------------------------------------------------- */}
        <section className="gwl-scope" id="scope" aria-labelledby="gwl-scope-title">
          <div className="gwl-shell">
            <div className="gwl-section-intro">
              <div>
                <Kicker index="05">The scope</Kicker>
                <h2 className="gwl-h2" id="gwl-scope-title">
                  The workforce-development layer, without the HR system you
                  already own.
                </h2>
              </div>
              <p>
                GWG covers the full workforce-development scope: learning,
                skills, compliance, practice, manager review, measurement and
                proof. Payroll, recruiting and HR remain in the customer's
                system of record.
              </p>
            </div>

            <div className="gwl-scope__promise">
              <span className="gwl-label">The scope promise</span>
              <p>
                GWG does everything a comprehensive suite does, <em>except
                payroll, recruiting and HR</em>. It adds the capability record.
              </p>
            </div>

            <div className="gwl-scope__grid">
              {scopeGroups.map((group, index) => (
                <div
                  className={`gwl-scope__card${index === 1 ? " is-gwg" : ""}`}
                  key={group.label}
                >
                  <span className="gwl-label">{group.label}</span>
                  <p>{group.note}</p>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="gwl-market">
              <div className="gwl-market__intro">
                <div>
                  <span className="gwl-label">Market context</span>
                  <h3>What the category already does. What it still leaves open.</h3>
                </div>
                <p>
                  Learning platforms are strong at content, delivery and
                  compliance. Enterprise suites connect HR, payroll and service
                  data. GWG covers the workforce-development layer end to end,
                  with one capability record as the outcome. Some platforms now
                  report capability impact. GWG's design requirement is more
                  specific: a recorded starting point, inspectable evidence and
                  a verifiable record the customer owns.
                </p>
              </div>

              <div className="gwl-market__lesson">
                <span className="gwl-label">The lesson from the category</span>
                <p>
                  KnowledgeCity shows the breadth of a modern platform: library,
                  LMS, compliance, skills and performance. GWG treats that
                  breadth as the entry point, then makes the capability record
                  the unit of delivery: a recorded starting point, practice
                  evidence, manager review and a dated scorecard the customer
                  can verify.
                </p>
                <ExternalLink href="https://www.knowledgecity.com/">
                  KnowledgeCity, platform overview
                </ExternalLink>
              </div>

              <div className="gwl-market__notes">
                {marketNotes.map((note) => (
                  <div key={note.name}>
                    <b>{note.name}</b>
                    <p>{note.what}</p>
                    <ExternalLink href={note.href}>Public source</ExternalLink>
                  </div>
                ))}
              </div>

              <div
                className="gwl-compare-wrap"
                tabIndex={0}
                role="region"
                aria-label="Category comparison of learning platforms, enterprise suites and GWG"
              >
                <table className="gwl-compare">
                  <caption className="gwl-sr">
                    Category comparison, not a feature audit
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Dimension</th>
                      <th scope="col">Learning platform</th>
                      <th scope="col">Enterprise suite</th>
                      <th scope="col">GWG</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row) => (
                      <tr key={row.dimension}>
                        <th scope="row">{row.dimension}</th>
                        <td data-label="Learning platform">{row.learning}</td>
                        <td data-label="Enterprise suite">{row.suite}</td>
                        <td className="is-gwg" data-label="GWG">
                          {row.gwg}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="gwl-market__note">
                Category comparison, not a feature audit. Vendor capabilities
                vary by module, contract and packaging. Names are used for
                context only; no customer, partner or endorsement relationship
                is implied. No vendor logos are displayed.
              </p>
            </div>
          </div>
        </section>

        {/* First cohort ----------------------------------------------------- */}
        <section className="gwl-pilot" id="start" aria-labelledby="gwl-pilot-title">
          <div className="gwl-shell gwl-pilot__grid">
            <div className="gwl-pilot__copy">
              <Kicker index="06">Start small</Kicker>
              <h2 className="gwl-h2" id="gwl-pilot-title">
                Start with one role. <em>Prove the change.</em>
              </h2>
              <p>
                A first cohort is scoped around one role family, not a catalog.
                The pilot runs for <strong>4–6 weeks — about two months</strong> —
                from baseline to sealed record. The route is built from the work,
                the standard and the evidence the manager needs to make a
                decision.
              </p>
              <ul className="gwl-pilot__points">
                <li>Baseline the role.</li>
                <li>Practice the work, not the slides.</li>
                <li>Review the evidence with the manager.</li>
                <li>Seal the record and decide what is next.</li>
              </ul>
            </div>

            <div className="gwl-pilot__card">
              <div className="gwl-pilot__card-head">
                <span className="gwl-label">First record · 4–6 weeks</span>
                <span>Product model</span>
              </div>
              <h3>Four artifacts. One record.</h3>
              <ol>
                {evidenceStages.map((stage) => (
                  <li key={stage.id}>
                    <span>{stage.n}</span>
                    <span>
                      <b>{stage.label}</b>
                      <small>{stage.artifact}</small>
                    </span>
                  </li>
                ))}
              </ol>
              <Link to="/walkthrough" className="gwl-btn gwl-btn--signal">
                Open the sample walkthrough
                <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </Link>
              <p className="gwl-pilot__card-note">
                Illustrative logistics sample. Invented records, no customer
                data.
              </p>
            </div>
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
              <Kicker index="07">Questions</Kicker>
              <h2 className="gwl-h2" id="gwl-faq-title">
                Before the first call.
              </h2>
              <p>
                The short answers. If your question is about a specific role,
                bring the role standard to the conversation.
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
                Workforce development infrastructure for organizations that
                need to prove the work changed. This page describes the product
                model and cited market context; no customer data is shown.
              </p>
            </div>

            <div className="gwl-footer__col">
              <span className="gwl-label">Platform</span>
              <a href="#gap">The problem</a>
              <a href="#chain">The evidence chain</a>
              <a href="#record">The record</a>
              <a href="#evidence">Verification</a>
              <a href="#scope">Scope</a>
              <a href="#questions">Questions</a>
            </div>

            <div className="gwl-footer__col">
              <span className="gwl-label">Product</span>
              <Link to="/walkthrough">Interactive sample (logistics)</Link>
              <Link to="/guest">Classroom sample</Link>
              <a href="#start">Start a first cohort</a>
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
            <span>© 2026 GWG. Workforce development, measured.</span>
            <span>
              Vendor names are market context only. No partnership or customer
              relationship is implied.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
