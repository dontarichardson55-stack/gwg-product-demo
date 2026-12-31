import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { WildworkerName } from "./proofCrew";
import { PyxisPortrait } from "./PyxisPortraits";
import { StarwoodGuideDock, starwoodWorkerMeta } from "./StarwoodGuides";
import { StarwoodSky } from "./StarwoodSky";
import {
  DASHBOARD_CREW,
  GESTURE_LABELS,
  WORKER_GESTURES,
} from "../../data/starwoodGuides";
import "./StarwoodLanding.css";

/**
 * Starwood landing — the public home page of the Pyxis platform demo.
 *
 * Every link is a clean app path (or a hash on this page), so the showcase
 * click mapper and the real platform route the same link to the same page.
 * The page stays customer-facing: no internal consoles, no staff detail.
 */

const HERO_CREW: readonly WildworkerName[] = ["dub", "forge", "steward"];

const CREW_SHORT: Partial<Record<WildworkerName, string>> = {
  dub: "Learning",
  forge: "Curriculum",
  steward: "Controls",
};

const PILLARS: readonly {
  worker: WildworkerName;
  eyebrow: string;
  title: string;
  body: string;
  linkLabel: string;
  href: string;
}[] = [
  {
    worker: "gauge",
    eyebrow: "01 · Measure",
    title: "Start from a fixed baseline.",
    body: "Every learner records the same applied tasks before practice begins. Later growth compares against one fair, dated starting point.",
    linkLabel: "Open the learning path",
    href: "/learning",
  },
  {
    worker: "forge",
    eyebrow: "02 · Practice",
    title: "Practice together in a live classroom.",
    body: "A shared board, a class pulse and one clear next step turn your written standard into short lessons, drills and real work.",
    linkLabel: "Open the virtual classroom",
    href: "/classroom",
  },
  {
    worker: "verifier",
    eyebrow: "03 · Prove",
    title: "Seal a dated, verifiable record.",
    body: "Two different approvers sign a scorecard. Anyone can check the result with a verification ID, without seeing private learner notes.",
    linkLabel: "Open scorecards",
    href: "/scorecards",
  },
];

const STEPS: readonly { n: string; title: string; body: string }[] = [
  { n: "01", title: "Starting trace", body: "Record the same short task set for every learner before training starts." },
  { n: "02", title: "Learn and practice", body: "Short lessons, live classroom drills and coaching hints in the flow of work." },
  { n: "03", title: "Measure again", body: "Re-run the same tasks. The change from baseline becomes visible and dated." },
  { n: "04", title: "Seal and verify", body: "Two named approvers sign the scorecard. Share the verification ID, not private notes." },
];

const TRUST: readonly string[] = [
  "Private notes, chat messages and learner answers stay private.",
  "Each record is dated and tied to a named owner or approver.",
  "People see only the workspace that matches their role.",
  "No shared passwords. Access is tied to a real person.",
];

export function StarwoodLanding({ homeHref = "/" }: { homeHref?: string }) {
  return (
    <div className="starwood-page starwood-page--paper sw-landing" data-testid="starwood-landing">
      <StarwoodSky tone="paper" variant="page" className="starwood-page__sky" />

      <header className="sw-landing__header">
        <div className="sw-landing__header-inner">
          <a href={homeHref} className="sw-landing__brand" aria-label="Pyxis — World of Workers home">
            <img src="/logo.svg" alt="" width={36} height={36} className="sw-landing__logo" />
            <span className="sw-landing__word">
              <strong>Pyxis</strong>
              <small>World of Workers</small>
            </span>
          </a>
          <nav aria-label="Landing sections" className="sw-landing__nav">
            <a href="#platform">Platform</a>
            <a href="#crew">Wild Workers</a>
            <a href="#how">How it works</a>
            <a href="#trust">Trust</a>
          </nav>
          <div className="sw-landing__actions">
            <a href="/verify" className="sw-landing__btn sw-landing__btn--ghost">
              Verify a scorecard
            </a>
            <a href="/dashboard" className="sw-landing__btn sw-landing__btn--gold">
              Open dashboard <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="sw-landing__hero" aria-labelledby="sw-landing-title">
          <span className="sw-landing__eyebrow">
            <Sparkles size={13} aria-hidden="true" /> Pyxis · World of Workers
          </span>
          <h1 id="sw-landing-title" className="sw-landing__title">
            The competitive advantage now is how well your people and agents{" "}
            <span className="sw-landing__accent">work together.</span>
          </h1>
          <p className="sw-landing__lead">
            Pyxis helps your agents and employees communicate and complete tasks with
            approval — so work keeps moving without stoppage. One platform for learning,
            practice and dated proof.
          </p>
          <div className="sw-landing__cta-row">
            <a href="/dashboard" className="sw-landing__btn sw-landing__btn--gold sw-landing__btn--lg">
              Open the dashboard <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#crew" className="sw-landing__btn sw-landing__btn--paper sw-landing__btn--lg">
              Meet your Wild Workers
            </a>
          </div>
          <div className="sw-landing__crewstrip">
            <p className="sw-landing__strip-label">Meet your Wild Workers</p>
            <ul className="sw-landing__faces">
              {HERO_CREW.map((worker) => {
                const meta = starwoodWorkerMeta(worker);
                return (
                  <li key={worker}>
                    <span className="sw-landing__face" aria-hidden="true">
                      <PyxisPortrait name={worker} size={38} decorative />
                    </span>
                    <span>
                      <strong>{meta.name}</strong>
                      <small>{CREW_SHORT[worker]}</small>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="sw-landing__strip-count">24 Wild Workers · 10 realms · 14 specialists</p>
          </div>
        </section>

        <section id="crew" className="sw-landing__section sw-landing__crew" aria-labelledby="sw-crew-title">
          <div className="sw-landing__section-head">
            <p className="sw-landing__kicker">Your Wild Workers</p>
            <h2 id="sw-crew-title">With you, one at a time.</h2>
            <p>
              Every guide has a favorite trick. It pops in with its own small move and one
              real example. Choose another any time. Guides read or draft only; a named
              person reviews and signs.
            </p>
          </div>
          <StarwoodGuideDock guides={DASHBOARD_CREW} />
        </section>

        <section id="platform" className="sw-landing__section" aria-labelledby="sw-platform-title">
          <div className="sw-landing__section-head">
            <p className="sw-landing__kicker">The platform</p>
            <h2 id="sw-platform-title">Everything your people learn, practice and prove.</h2>
            <p>
              From the first recorded baseline to a sealed scorecard, every page keeps one
              calm, clear view.
            </p>
          </div>
          <div className="sw-landing__grid3">
            {PILLARS.map((pillar) => {
              const meta = starwoodWorkerMeta(pillar.worker);
              const gesture = WORKER_GESTURES[pillar.worker];
              return (
                <article key={pillar.title} className="sw-landing__pillar">
                  <div className="sw-landing__pillar-top">
                    <span className="sw-landing__puck" aria-hidden="true">
                      <PyxisPortrait name={pillar.worker} size={54} decorative />
                    </span>
                    <span className="sw-landing__pillar-id">
                      <small>{pillar.eyebrow}</small>
                      <strong>{meta.name} · {meta.role}</strong>
                    </span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                  <p className="sw-landing__trick">
                    <Sparkles size={12} aria-hidden="true" /> Favorite trick · {GESTURE_LABELS[gesture]}
                  </p>
                  <a href={pillar.href} className="sw-landing__inline-link">
                    {pillar.linkLabel} <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section id="how" className="sw-landing__section" aria-labelledby="sw-how-title">
          <div className="sw-landing__section-head">
            <p className="sw-landing__kicker">How it works</p>
            <h2 id="sw-how-title">From a fixed start to signed proof.</h2>
          </div>
          <ol className="sw-landing__steps">
            {STEPS.map((step) => (
              <li key={step.n} className="sw-landing__step">
                <small>{step.n}</small>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="trust" className="sw-landing__section" aria-labelledby="sw-trust-title">
          <div className="sw-landing__trust">
            <div className="sw-landing__trust-art">
              <PyxisPortrait name="sentinel" size={104} decorative />
              <span className="sw-landing__trick sw-landing__trick--center">
                <Sparkles size={12} aria-hidden="true" /> Favorite trick · {GESTURE_LABELS[WORKER_GESTURES.sentinel]}
              </span>
            </div>
            <div>
              <p className="sw-landing__kicker">
                <ShieldCheck size={13} aria-hidden="true" /> Trust &amp; security
              </p>
              <h2 id="sw-trust-title">Your people and your records stay yours.</h2>
              <ul>
                {TRUST.map((line) => (
                  <li key={line}>
                    <CheckCircle2 size={15} strokeWidth={2} aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <a href="/verify" className="sw-landing__inline-link">
                <ScanSearch size={14} aria-hidden="true" /> Verify a scorecard
              </a>
            </div>
          </div>
        </section>

        <section className="sw-landing__section" aria-labelledby="sw-cta-title">
          <div className="sw-landing__cta">
            <StarwoodSky tone="night" variant="band" className="sw-landing__cta-sky" />
            <div className="sw-landing__cta-inner">
              <p className="sw-landing__kicker sw-landing__kicker--gold">
                <Sparkles size={13} aria-hidden="true" /> See it in action
              </p>
              <h2 id="sw-cta-title">Walk through the workspace, the classroom and the proof.</h2>
              <p>
                Open the dashboard for the full sample workspace, or step into the guest
                classroom first.
              </p>
              <div className="sw-landing__cta-row">
                <a href="/dashboard" className="sw-landing__btn sw-landing__btn--gold sw-landing__btn--lg">
                  Open the dashboard <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="/guest" className="sw-landing__btn sw-landing__btn--onDark sw-landing__btn--lg">
                  Explore the guest workspace <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
              <p className="sw-landing__note">
                <BadgeCheck size={12} aria-hidden="true" /> Illustrative demo · Sample data only · No
                customer records
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="sw-landing__footer">
        <div className="sw-landing__footer-inner">
          <a href={homeHref} className="sw-landing__brand" aria-label="Pyxis — World of Workers home">
            <img src="/logo.svg" alt="" width={32} height={32} className="sw-landing__logo" />
            <span className="sw-landing__word">
              <strong>Pyxis</strong>
              <small>World of Workers</small>
            </span>
          </a>
          <nav aria-label="Demo pages" className="sw-landing__footer-nav">
            <a href="/dashboard">Dashboard</a>
            <a href="/classroom">Virtual classroom</a>
            <a href="/learning">Learning path</a>
            <a href="/scorecards">Scorecards</a>
            <a href="/guest">Guest workspace</a>
            <a href="/verify">Verify</a>
          </nav>
          <p className="sw-landing__copyright">
            Pyxis · World of Workers — demo note: illustrative view, sample data only.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default StarwoodLanding;
