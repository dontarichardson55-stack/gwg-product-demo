import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ArrowRight, BookOpen, Check, Route, ShieldCheck } from "lucide-react";
import { CleanFace } from "./CleanFace";
import { ComplianceScene } from "./ComplianceStory";
import { WildworkAtWorkScene } from "./WildworkAtWorkScene";
import { compliance } from "../../data/gwgLandingData";
import {
  LANDING_STACK,
  LANDING_TRUST,
  LANDING_WHY,
  PILLAR_EXAMPLES,
  PILLARS_STORY,
  TRUST,
} from "../../data/pyxis";

/**
 * The four landing-only sections of the short landing:
 *
 * - PyxisPillars     the three pillars, each with one Wild Worker finishing a task
 * - PyxisWhy         what Pyxis does differently from assistants, learning
 *                    platforms and agent builders
 * - PyxisStack       the platform and the build layer in one band
 * - PyxisTrustCompact  three trust cards, the rule and the note
 *
 * Used by src/pages/Landing.tsx and by the demo landing
 * (demo/src/pages/GwgLanding.tsx). The full sections stay in PyxisKit.tsx for
 * /wild-workers.
 */

const PILLAR_ICONS = {
  workforce: BookOpen,
  workflow: Route,
  compliance: ShieldCheck,
} as const;

const STACK_FACES = ["companion", "forge", "steward"] as const;

/** The landing pillar section: one Wild Worker finishing a real task per pillar. */
export function PyxisPillars() {
  const [activeId, setActiveId] = useState<(typeof PILLAR_EXAMPLES)[number]["id"]>("workforce");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = PILLAR_EXAMPLES.find((item) => item.id === activeId) ?? PILLAR_EXAMPLES[0]!;
  const Icon = PILLAR_ICONS[active.id];
  const c = compliance;

  function onTabKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % PILLAR_EXAMPLES.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + PILLAR_EXAMPLES.length) % PILLAR_EXAMPLES.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = PILLAR_EXAMPLES.length - 1;
    else return;
    event.preventDefault();
    const item = PILLAR_EXAMPLES[next]!;
    setActiveId(item.id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="at-work" className="px-band px-pillars" aria-labelledby="px-pillars-title" data-reveal>
      <div className="px-shell">
        <div className="px-sechead px-sechead--center">
          <p className="px-kicker">{PILLARS_STORY.eyebrow}</p>
          <h2 id="px-pillars-title" className="px-h2">
            {PILLARS_STORY.title}
          </h2>
          <p className="px-lead">{PILLARS_STORY.lead}</p>
        </div>

        <div className="px-pillars__tabs" role="tablist" aria-label="The three pillars">
          {PILLAR_EXAMPLES.map((item, index) => {
            const on = item.id === active.id;
            const TabIcon = PILLAR_ICONS[item.id];
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`px-pillar-tab-${item.id}`}
                aria-selected={on}
                aria-controls="px-pillar-panel"
                tabIndex={on ? 0 : -1}
                className={`px-pillar-tab${on ? " is-on" : ""}`}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                <span className="px-pillar-tab__top">
                  <span className="px-pillar-tab__n">{item.n}</span>
                  <span className="px-pillar-tab__icon" aria-hidden="true">
                    <TabIcon size={17} strokeWidth={2} />
                  </span>
                </span>
                <b>{item.pillar}</b>
                <small>
                  {item.workerName} · {item.useCase}
                </small>
              </button>
            );
          })}
        </div>

        <p className="px-pillars__line">
          <ShieldCheck size={15} strokeWidth={2.2} aria-hidden="true" />
          <span>{PILLARS_STORY.complianceLine}</span>
        </p>

        <div
          key={active.id}
          id="px-pillar-panel"
          className={`px-comp px-pillar-panel px-pillar-panel--${active.id}`}
          role="tabpanel"
          aria-labelledby={`px-pillar-tab-${active.id}`}
        >
          {active.worker === "steward" ? (
            <>
              <figure className="px-comp__stage">
                <ComplianceScene />
                <figcaption className="px-comp__cap">
                  <span className="px-comp__capicon" aria-hidden="true">
                    <Icon size={17} strokeWidth={2} />
                  </span>
                  <span className="px-comp__captext">
                    <b>{active.sceneTitle}</b>
                    <small>{active.sceneNote}</small>
                  </span>
                  <span className="px-comp__count">
                    <Check size={13} strokeWidth={2.6} aria-hidden="true" />5 of 5 records
                  </span>
                </figcaption>
              </figure>
              <div className="px-comp__copy">
                <div className="px-comp__intro">
                  <p className="px-comp__eyebrow">
                    <ShieldCheck size={15} strokeWidth={2.2} aria-hidden="true" />
                    What we do for compliance
                  </p>
                  <h3 className="px-comp__title">
                    {c.title} <span>{c.titleAccent}</span>
                  </h3>
                  <p className="px-comp__lead">{c.lead}</p>
                </div>
                <ul className="px-comp__points" aria-label="What we do for compliance">
                  {c.points.map((point) => (
                    <li key={point.title} className="px-comp__point">
                      <span className="px-comp__tag">{point.tag}</span>
                      <h4>{point.title}</h4>
                      <p>{point.body}</p>
                    </li>
                  ))}
                </ul>
                <p className="px-comp__note">{c.note}</p>
              </div>
            </>
          ) : (
            <>
              <figure className="px-comp__stage">
                <div className="px-pillar-panel__art">
                  <WildworkAtWorkScene id={active.worker} />
                </div>
                <figcaption className="px-comp__cap">
                  <span className="px-comp__capicon" aria-hidden="true">
                    <Icon size={17} strokeWidth={2} />
                  </span>
                  <span className="px-comp__captext">
                    <b>{active.sceneTitle}</b>
                    <small>{active.sceneNote}</small>
                  </span>
                  <span className="px-comp__count">
                    <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                    {active.n} · {active.pillar}
                  </span>
                </figcaption>
              </figure>
              <div className="px-comp__copy px-pillar-panel__copy">
                <div className="px-comp__intro">
                  <p className="px-comp__eyebrow">
                    <Icon size={15} strokeWidth={2.2} aria-hidden="true" />
                    {active.pillar} · {active.workerName}
                  </p>
                  <h3 className="px-comp__title">{active.title}</h3>
                  <p className="px-comp__lead">{active.body}</p>
                </div>
                <ul className="px-pillar-panel__facts">
                  <li>
                    <span>Worker</span>
                    <b>{active.workerName}</b>
                    <small>{active.workerNote}</small>
                  </li>
                  <li>
                    <span>You get</span>
                    <b>{active.result}</b>
                  </li>
                </ul>
                <p className="px-comp__note">Draft, approve, sign. A named person always decides.</p>
              </div>
            </>
          )}
        </div>

      </div>
    </section>
  );
}

/** Landing: what Pyxis does differently from personal assistants, learning platforms and agent builders. */
export function PyxisWhy() {
  return (
    <section id="why" className="px-band px-why" aria-labelledby="px-why-title" data-reveal>
      <div className="px-shell">
        <div className="px-sechead px-sechead--center">
          <p className="px-kicker">{LANDING_WHY.eyebrow}</p>
          <h2 id="px-why-title" className="px-h2">
            {LANDING_WHY.title}
          </h2>
          <p className="px-lead">{LANDING_WHY.lead}</p>
        </div>
        <ul className="px-outcomes__grid">
          {LANDING_WHY.cards.map((card) => (
            <li key={card.title} className="px-outcome">
              <div className="px-outcome__top">
                <span className="px-outcome__tag">{card.tag}</span>
              </div>
              <h3 className="px-h3">{card.title}</h3>
              <p>{card.body}</p>
            </li>
          ))}
        </ul>
        <ul className="px-why__results" aria-label="What changes">
          {LANDING_WHY.results.map((item) => (
            <li key={item}>
              <Check size={14} strokeWidth={2.6} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <p className="px-fine px-why__note">{LANDING_WHY.note}</p>
      </div>
    </section>
  );
}

/** Landing: one compact band for the platform and the build layer. */
export function PyxisStack() {
  return (
    <section id="platform" className="px-band px-build px-stack" aria-labelledby="px-stack-title" data-reveal>
      <span id="build" className="px-anchor" aria-hidden="true" />
      <div className="px-shell">
        <div className="px-sechead px-sechead--center">
          <p className="px-kicker">{LANDING_STACK.eyebrow}</p>
          <h2 id="px-stack-title" className="px-h2">
            {LANDING_STACK.title}
          </h2>
          <p className="px-lead">{LANDING_STACK.lead}</p>
        </div>
        <ul className="px-doors px-stack__grid">
          {LANDING_STACK.items.map((item, index) => (
            <li key={item.title} className="px-door">
              <div className="px-door__top">
                <span className="px-door__n">{String(index + 1).padStart(2, "0")}</span>
                <CleanFace id={STACK_FACES[index]!} size={52} />
              </div>
              <b>{item.title}</b>
              <small>{item.body}</small>
            </li>
          ))}
        </ul>
        <p className="px-stack__links">
          {LANDING_STACK.links.map((link) => (
            <a key={link.label} href={link.href} className="px-btn px-btn--ghost">
              {link.label}
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
          ))}
        </p>
      </div>
    </section>
  );
}

/** Landing: compact trust band (three cards, the rule and the note). */
export function PyxisTrustCompact() {
  return (
    <section id="governance" className="px-trust-sec" aria-labelledby="px-trustc-title" data-reveal>
      <div className="px-trust">
        <div className="px-shell">
          <div className="px-sechead px-sechead--center px-sechead--cream">
            <p className="px-kicker">{TRUST.eyebrow}</p>
            <h2 id="px-trustc-title" className="px-h2">
              {TRUST.title}
            </h2>
          </div>
          <ul className="px-trust__grid px-trust__grid--3">
            {LANDING_TRUST.cards.map((card, index) => (
              <li key={card.title} className="px-trust__card">
                <span className="px-trust__n" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </li>
            ))}
          </ul>
          <p className="px-trust__rule">
            <ShieldCheck size={17} strokeWidth={2} aria-hidden="true" />
            {TRUST.rule}
          </p>
          <p className="px-trust__note">{TRUST.note}</p>
        </div>
      </div>
    </section>
  );
}
