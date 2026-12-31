import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  BookOpen,
  Check,
  CircleAlert,
  Clock3,
  Menu,
  Route,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { GwgLogo } from "./bits";
import type { ProofCrewName } from "./proofCrew";
import { PyxisRoutinesScene, PyxisWorld } from "./PyxisWorld";
import { WildworkSpotlight } from "./WildworkSpotlight";
import { CleanFace } from "./CleanFace";
import { SecurityWatch } from "./SecurityWatch";
import { BuildGuides, SectionGuide } from "./LandingGuides";
import DemoRequestForm from "./DemoRequestForm";
import { BuildStudioVisual } from "./LandingVisuals";
import { TeamRoom } from "./TeamRoom";
import type { PublicSession } from "../../hooks/use-auth";
import { GUEST_TOUR_OPTIONS, guestTourHref } from "../../lib/guestTours";
import { buildOnGwg, platformOverview } from "../../data/gwgLandingData";
import { CREW_AT_WORK } from "../../data/gwgWorkforceCharacters";
import { SUITE_CREW_AT_WORK, SUITE_GROUPS } from "../../data/wildworkSuite";
import {
  DEMO_GUIDE,
  GUEST_GUIDE,
  wildworkerMeta,
} from "../../data/landingGuides";
import {
  AT_WORK,
  CREW_ROSTER,
  DEMO,
  FEATURED_CAST,
  FOOTER_FACES,
  GUEST,
  MODEL_NEUTRAL,
  OUTCOMES,
  PYXIS,
  PYXIS_FOR,
  PYXIS_HERO,
  ROUTINES,
  STORY_LINES,
  STORY_NOTE,
  TEAM,
  TRUST,
  type PyxisForTab,
} from "../../data/pyxis";

/* --------------------------------------------------------------------------
   Shared small pieces
   -------------------------------------------------------------------------- */

function Brand({ onClick, foot = false }: { onClick?: () => void; foot?: boolean }) {
  return (
    <Link
      to="/"
      className={`px-brand${foot ? " px-brand--foot" : ""}`}
      onClick={onClick}
      aria-label="Pyxis — World of Workers, home"
    >
      <GwgLogo size={foot ? 44 : 38} />
      <span className="px-brand__type">
        <strong>Pyxis</strong>
        <small>World of Workers</small>
      </span>
    </Link>
  );
}

function isInternal(href: string) {
  return href.startsWith("/");
}

function ActionLink({
  href,
  className,
  children,
  onClick,
}: {
  href: string;
  className: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (isInternal(href)) {
    return (
      <Link to={href} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  );
}

/* --------------------------------------------------------------------------
   Header
   -------------------------------------------------------------------------- */

type NavItem = { label: string; href: string };

const LANDING_NAV: readonly NavItem[] = [
  { label: "The Wild Workers", href: "/wild-workers" },
  { label: "At work", href: "#at-work" },
  { label: "Platform", href: "#platform" },
  { label: "Build", href: "#build" },
  { label: "Trust", href: "#governance" },
];

const WORKERS_NAV: readonly NavItem[] = [
  { label: "At work", href: "#at-work" },
  { label: "Routines", href: "#routines" },
  { label: "The whole crew", href: "#crew" },
  { label: "Teams", href: "#team" },
  { label: "Trust", href: "#trust" },
];

export function PyxisHeader({
  variant = "landing",
  signedIn = false,
}: {
  variant?: "landing" | "workers";
  signedIn?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const nav = variant === "workers" ? WORKERS_NAV : LANDING_NAV;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const root = drawerRef.current;
      if (!root) return;
      const items = Array.from(
        root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((node) => node.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      const current = document.activeElement;
      if (event.shiftKey) {
        if (current === first || !root.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !root.contains(current)) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div className="px-ann">
        <div className="px-shell px-ann__in">
          <p>
            <span className="px-ann__dot" aria-hidden="true" />
            Pyxis · World of Workers
            <span className="px-ann__tail"> · Where people and agents work together.</span>
          </p>
          {variant === "landing" ? (
            <Link to="/wild-workers" className="px-ann__link">
              Meet the Wild Workers
              <ArrowRight size={13} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          ) : (
            <a href="#crew" className="px-ann__link">
              Meet all 24
              <ArrowRight size={13} strokeWidth={2.2} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <header className={`px-head${scrolled ? " is-scrolled" : ""}`}>
        <div className="px-shell px-head__in">
          <Brand />
          <nav className="px-nav" aria-label="Primary">
            {nav.map((item) =>
              isInternal(item.href) ? (
                <Link key={item.label} to={item.href} className="px-nav__link">
                  {item.label}
                </Link>
              ) : (
                <a key={item.label} href={item.href} className="px-nav__link">
                  {item.label}
                </a>
              ),
            )}
          </nav>
          <div className="px-head__act">
            {signedIn ? (
              <Link to="/dashboard" className="px-head__text">
                Workspace
              </Link>
            ) : (
              <Link to="/guest" className="px-head__text">
                Guest preview
              </Link>
            )}
            <a href="#demo" className="px-btn px-btn--ink px-btn--sm">
              Request a demo
              <ArrowRight size={13} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="px-burger"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu size={20} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="px-drawer" role="dialog" aria-modal="true" aria-label="Menu" ref={drawerRef}>
          <div className="px-shell px-drawer__bar">
            <Brand onClick={close} />
            <button
              type="button"
              className="px-burger"
              aria-label="Close menu"
              ref={closeRef}
              onClick={close}
            >
              <X size={20} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
          <nav className="px-shell px-drawer__nav" aria-label="Menu">
            {nav.map((item) =>
              isInternal(item.href) ? (
                <Link key={item.label} to={item.href} className="px-drawer__link" onClick={close}>
                  {item.label}
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
              ) : (
                <a key={item.label} href={item.href} className="px-drawer__link" onClick={close}>
                  {item.label}
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </a>
              ),
            )}
            <div className="px-drawer__act">
              <a href="#demo" className="px-btn px-btn--ink" onClick={close}>
                Request a demo
                <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </a>
              <Link to={signedIn ? "/dashboard" : "/guest"} className="px-textlink" onClick={close}>
                {signedIn ? "Open your workspace" : "Guest preview"}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

/* --------------------------------------------------------------------------
   Hero + cast strip
   -------------------------------------------------------------------------- */

export function PyxisHero({
  variant,
  session,
}: {
  variant: "landing" | "workers";
  session: PublicSession;
}) {
  const hero = PYXIS_HERO[variant];
  return (
    <section className={`px-hero px-hero--${variant}`} aria-labelledby="px-hero-title">
      <div className="px-hero__stage">
        <div className="px-hero__world">
          <PyxisWorld variant={variant} />
        </div>
        <div className="px-shell px-hero__copy">
          <p className="px-eyebrow">{hero.eyebrow}</p>
          <h1 id="px-hero-title" className="px-hero__title">
            {hero.title}
          </h1>
          <p className="px-hero__lead">{hero.lead}</p>
          <div className="px-hero__actions">
            <ActionLink href={hero.primary.href} className="px-btn px-btn--ink px-btn--lg">
              {hero.primary.label}
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </ActionLink>
            <ActionLink href={hero.secondary.href} className="px-btn px-btn--ghost px-btn--lg">
              {hero.secondary.label}
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </ActionLink>
          </div>
          <ul className="px-hero__trust">
            {hero.trust.map((item) => (
              <li key={item}>
                <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          {variant === "landing" &&
            (session.status === "unavailable" ? (
              <p className="px-hero__fine">Workspace sign-in is temporarily unavailable.</p>
            ) : session.status === "signed_in" ? (
              <p className="px-hero__fine">
                Signed in. <Link to="/dashboard">Open your workspace</Link>
              </p>
            ) : (
              <p className="px-hero__fine">Illustrative view only · No account needed to look around.</p>
            ))}
          {variant === "workers" && (
            <p className="px-hero__fine">
              Illustrative view · Ten department workers · Fourteen suite specialists
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export function PyxisCastStrip({ foot = true }: { foot?: boolean }) {
  return (
    <section className="px-cast" aria-label="A few of the Wild Workers">
      <div className="px-shell">
        <div className="px-cast__head">
          <p className="px-kicker">A few of the Wild Workers</p>
          <p className="px-cast__note">
            Six of the twenty-four. Each one has a job, a name your team can make its own and a
            standard it works from.{foot ? " The full crew lives on its own page." : ""}
          </p>
        </div>
        <ul className="px-cast__grid">
          {FEATURED_CAST.map(({ id, label }) => {
            const meta = wildworkerMeta(id);
            return (
              <li key={id} className="px-cast__item">
                <CleanFace id={id} size={108} />
                <b>{meta.name}</b>
                <small>{label}</small>
              </li>
            );
          })}
        </ul>
        {foot && (
          <p className="px-cast__foot">
            <Link to="/wild-workers" className="px-textlink">
              Meet all 24 Wild Workers
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   "Pyxis for" tabs
   -------------------------------------------------------------------------- */

type ForRow = { face: ProofCrewName; title: string; meta: string; state: "ready" | "today" | "person" };

const FOR_CARDS: Record<
  PyxisForTab["id"],
  { label: string; rows: readonly ForRow[]; foot: string }
> = {
  you: {
    label: "Before your day starts · 7:00 AM",
    rows: [
      { face: "dub", title: "Today's lesson is ready", meta: "Built from Quality check standard v4.2", state: "ready" },
      { face: "gapz", title: "One new starter needs a welcome", meta: "Starts Monday · People", state: "today" },
      { face: "stan", title: "A contract is flagged for review", meta: "Payment terms · needs your call", state: "person" },
    ],
    foot: "Drafted for you · Nothing goes out until you approve",
  },
  team: {
    label: "Team thread · New starter, first week",
    rows: [
      { face: "gapz", title: "Harbor answered the leave question", meta: "Linked People policy §3.2", state: "ready" },
      { face: "doer", title: "Dispatch moved the laptop request", meta: "Next owner: IT · confirmed", state: "ready" },
      { face: "dub", title: "Tutor shared the first lesson", meta: "Quality check basics · 12 minutes", state: "today" },
    ],
    foot: "Every reply shows its source and its owner",
  },
  company: {
    label: "Company view · Month end",
    rows: [
      { face: "tally", title: "Close checklist is prepared", meta: "18 of 20 items have evidence", state: "today" },
      { face: "stan", title: "Evidence pack waits for a reviewer", meta: "Named reviewer: R. Patel", state: "person" },
      { face: "proofer", title: "The record is dated and exportable", meta: "One record your company owns", state: "ready" },
    ],
    foot: "One dated record your company owns",
  },
};

const STATE_META: Record<ForRow["state"], { label: string; icon: typeof Check }> = {
  ready: { label: "Ready", icon: Check },
  today: { label: "Today", icon: Clock3 },
  person: { label: "Needs a person", icon: CircleAlert },
};

export function PyxisFor({ anchorBase = "" }: { anchorBase?: string } = {}) {
  const [activeId, setActiveId] = useState<PyxisForTab["id"]>("you");
  const active = PYXIS_FOR.find((tab) => tab.id === activeId) ?? PYXIS_FOR[0]!;
  const card = FOR_CARDS[active.id];
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % PYXIS_FOR.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + PYXIS_FOR.length) % PYXIS_FOR.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = PYXIS_FOR.length - 1;
    else return;
    event.preventDefault();
    const tab = PYXIS_FOR[next]!;
    setActiveId(tab.id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="px-band px-for" aria-label="Pyxis for you, your team and your company" data-reveal>
      <div className="px-shell">
        <div className="px-for__tabs" role="tablist" aria-label="Pyxis for">
          {PYXIS_FOR.map((tab, index) => {
            const selected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`px-for-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls="px-for-panel"
                tabIndex={selected ? 0 : -1}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                className={`px-for__tab${selected ? " is-active" : ""}`}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          key={active.id}
          id="px-for-panel"
          className="px-for__panel"
          role="tabpanel"
          aria-labelledby={`px-for-tab-${active.id}`}
        >
          <div className="px-for__copy">
            <h2 className="px-h2 px-for__title">{active.heading}</h2>
            <p className="px-lead">{active.body}</p>
            <ul className="px-for__points">
              {active.points.map((point) => (
                <li key={point}>
                  <span className="px-tick" aria-hidden="true">
                    <Check size={13} strokeWidth={2.8} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <ActionLink
              href={
                active.cta.href.startsWith("#") ? `${anchorBase}${active.cta.href}` : active.cta.href
              }
              className="px-textlink"
            >
              {active.cta.label}
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </ActionLink>
          </div>

          <div className="px-for__card">
            <div className="px-for__cardbar">
              <span className="px-for__dot" aria-hidden="true" />
              <b>{card.label}</b>
              <small>Illustrative</small>
            </div>
            <ul className="px-for__rows">
              {card.rows.map((row) => {
                const meta = STATE_META[row.state];
                const Icon = meta.icon;
                return (
                  <li key={row.title} className={`is-${row.state}`}>
                    <CleanFace id={row.face} size={44} />
                    <span className="px-for__rowcopy">
                      <b>{row.title}</b>
                      <small>{row.meta}</small>
                    </span>
                    <span className="px-for__state">
                      <Icon size={13} strokeWidth={2.2} aria-hidden="true" />
                      {meta.label}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="px-for__cardfoot">
              <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" />
              {card.foot}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   At work
   -------------------------------------------------------------------------- */

export function PyxisAtWork({ moreLink = true }: { moreLink?: boolean }) {
  return (
    <section id="at-work" className="px-band px-atwork" aria-labelledby="px-atwork-title" data-reveal>
      <div className="px-shell">
        <div className="px-sechead px-sechead--center">
          <p className="px-kicker">{AT_WORK.eyebrow}</p>
          <h2 id="px-atwork-title" className="px-h2">
            {AT_WORK.title}
          </h2>
          <p className="px-lead">{AT_WORK.lead}</p>
        </div>

        <WildworkSpotlight />

        <div className="px-story">
          <p className="px-kicker">Small stories from a working day</p>
          <ul className="px-story__list">
            {STORY_LINES.map((line) => (
              <li key={line.who}>
                <CleanFace id={line.worker} size={46} />
                <p>
                  {line.before} <b>{line.who}</b> {line.after}
                </p>
              </li>
            ))}
          </ul>
          <p className="px-fine">{STORY_NOTE}</p>
        </div>

        {moreLink && (
          <p className="px-atwork__more">
            <Link to="/wild-workers" className="px-btn px-btn--ghost">
              Meet all 24 Wild Workers
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Routines band
   -------------------------------------------------------------------------- */

const ROUTINE_ICONS = {
  users: Users,
  book: BookOpen,
  route: Route,
  shield: ShieldCheck,
  spark: Sparkles,
  ledger: Wallet,
} as const;

const ROUTINE_WHEN = [
  { time: "Every Monday · 7:00 AM", text: "Welcome the new starters and open their path." },
  { time: "Every morning · 8:30 AM", text: "Triage the work queue and name the next owner." },
  { time: "When a request arrives", text: "Answer from the source, or route it to a person." },
  { time: "Last working day · 4:00 PM", text: "Prepare the close checklist and wait for approval." },
] as const;

export function PyxisRoutines({ onWorkersPage = false }: { onWorkersPage?: boolean } = {}) {
  return (
    <section id="routines" className="px-band px-routines" aria-labelledby="px-routines-title" data-reveal>
      <div className="px-shell">
        <div className="px-routines__panel">
          <div className="px-routines__top">
            <div className="px-routines__copy">
              <p className="px-kicker">{ROUTINES.eyebrow}</p>
              <h2 id="px-routines-title" className="px-h2">
                {ROUTINES.title}
              </h2>
              <p className="px-lead">{ROUTINES.lead}</p>
              {onWorkersPage ? (
                <a href="#crew" className="px-textlink">
                  Meet all 24 Wild Workers
                  <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              ) : (
                <Link to={ROUTINES.cta.href} className="px-textlink">
                  {ROUTINES.cta.label}
                  <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                </Link>
              )}
            </div>
            <ul className="px-routines__when" aria-label="When routines run">
              {ROUTINE_WHEN.map((slot) => (
                <li key={slot.time}>
                  <Clock3 size={15} strokeWidth={2} aria-hidden="true" />
                  <span>
                    <b>{slot.time}</b>
                    <small>{slot.text}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="px-routines__scene">
            <PyxisRoutinesScene />
          </div>

          <ul className="px-routines__grid">
            {ROUTINES.groups.map((group) => {
              const Icon = ROUTINE_ICONS[group.icon];
              return (
                <li key={group.id} className={`px-routine px-routine--${group.tone}`}>
                  <div className="px-routine__head">
                    <span className="px-routine__icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={2} />
                    </span>
                    <b>{group.label}</b>
                  </div>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>

          <p className="px-fine px-routines__note">{ROUTINES.note}</p>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Teams section
   -------------------------------------------------------------------------- */

export function PyxisTeam() {
  return (
    <section id="team" className="px-band px-team" aria-labelledby="px-team-title" data-reveal>
      <div className="px-shell">
        <div className="px-sechead px-sechead--center">
          <p className="px-kicker">{TEAM.eyebrow}</p>
          <h2 id="px-team-title" className="px-h2">
            {TEAM.title}
          </h2>
          <p className="px-lead">{TEAM.lead}</p>
        </div>

        <TeamRoom />

        <p className="px-team__closing">{TEAM.closing}</p>
        <p className="px-fine px-team__note">{TEAM.note}</p>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Outcomes + model neutral
   -------------------------------------------------------------------------- */

export function PyxisOutcomes() {
  return (
    <section id="outcomes" className="px-band px-outcomes" aria-labelledby="px-outcomes-title" data-reveal>
      <div className="px-shell">
        <div className="px-sechead px-sechead--center">
          <p className="px-kicker">{OUTCOMES.eyebrow}</p>
          <h2 id="px-outcomes-title" className="px-h2">
            {OUTCOMES.title}
          </h2>
          <p className="px-lead">{OUTCOMES.lead}</p>
        </div>
        <ul className="px-outcomes__grid">
          {OUTCOMES.items.map((item) => (
            <li key={item.tag} className="px-outcome">
              <div className="px-outcome__top">
                <span className="px-outcome__tag">{item.tag}</span>
                <CleanFace id={item.worker} size={54} />
              </div>
              <h3 className="px-h3">{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
        <div className="px-outcomes__act">
          <a href="#demo" className="px-btn px-btn--ink px-btn--lg">
            {OUTCOMES.cta.label}
            <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
          <p className="px-fine">{OUTCOMES.note}</p>
        </div>
      </div>
    </section>
  );
}

export function PyxisModelNeutral() {
  return (
    <section className="px-band px-model" aria-labelledby="px-model-title" data-reveal>
      <div className="px-shell">
        <div className="px-model__panel">
          <h2 id="px-model-title" className="px-h2">
            {MODEL_NEUTRAL.title}
          </h2>
          <p className="px-lead">{MODEL_NEUTRAL.lead}</p>
          <ul className="px-model__chips">
            {MODEL_NEUTRAL.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Trust band
   -------------------------------------------------------------------------- */

export function PyxisTrust({ id = "trust" }: { id?: string }) {
  return (
    <section id={id} className="px-trust-sec" data-reveal>
      <div className="px-trust">
        <div className="px-shell">
          <div className="px-sechead px-sechead--center px-sechead--cream">
            <p className="px-kicker">{TRUST.eyebrow}</p>
            <h2 className="px-h2">{TRUST.title}</h2>
            <p className="px-lead">{TRUST.lead}</p>
          </div>
          <ul className="px-trust__grid">
            {TRUST.cards.map((card, index) => (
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

/* --------------------------------------------------------------------------
   Landing-only platform + build sections (restyled, same shared data)
   -------------------------------------------------------------------------- */

export function PyxisPlatform() {
  return (
    <section id="platform" className="px-band px-platform" aria-labelledby="px-platform-title" data-reveal>
      <div className="px-shell">
        <div className="px-sechead px-sechead--center">
          <p className="px-kicker">The platform</p>
          <h2 id="px-platform-title" className="px-h2">
            {platformOverview.title}
            <br />
            <span>{platformOverview.titleAccent}</span>
          </h2>
          <p className="px-lead">{platformOverview.lead}</p>
        </div>
        <ul className="px-offers">
          {platformOverview.offers.map((offer) => (
            <li key={offer.title} className="px-offer">
              <div className="px-offer__who">
                <CleanFace id={offer.worker} size={58} />
                <b>{offer.title}</b>
              </div>
              <p>{offer.body}</p>
            </li>
          ))}
        </ul>
        <p className="px-platform__more">
          <a href="/agent-catalog.html" className="px-btn px-btn--ghost">
            {platformOverview.catalogCta}
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}

export function PyxisBuild() {
  return (
    <section id="build" className="px-band px-build" aria-labelledby="px-build-title" data-reveal>
      <div className="px-shell">
        <div className="px-build__grid">
          <div className="px-build__copy">
            <p className="px-kicker">Build on Pyxis</p>
            <h2 id="px-build-title" className="px-h2">
              {buildOnGwg.title}
              <br />
              <span>{buildOnGwg.titleAccent}</span>
            </h2>
            <p className="px-lead">{buildOnGwg.lead}</p>
            <p className="px-build__fixed">One purpose · Two engines · One record</p>
            <div className="px-build__boundary gx2-build__boundary">
              <ShieldCheck size={17} strokeWidth={2} aria-hidden="true" />
              <p>{buildOnGwg.boundary}</p>
            </div>
          </div>
          <div className="px-build__visual">
            <BuildStudioVisual />
          </div>
        </div>
        <BuildGuides />
        <ul className="px-doors">
          {buildOnGwg.doors.map((door) => (
            <li key={door.n} className="px-door">
              <div className="px-door__top">
                <span className="px-door__n">{door.n}</span>
                <CleanFace id={door.worker} size={52} />
              </div>
              <b>{door.title}</b>
              <small>{door.body}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   The whole crew roster (Wild Workers page)
   -------------------------------------------------------------------------- */

export function PyxisCrewRoster() {
  return (
    <section id="crew" className="px-band px-crew" aria-labelledby="px-crew-title" data-reveal>
      <div className="px-shell">
        <div className="px-sechead px-sechead--center">
          <p className="px-kicker">{CREW_ROSTER.eyebrow}</p>
          <h2 id="px-crew-title" className="px-h2">
            {CREW_ROSTER.title}
          </h2>
          <p className="px-lead">{CREW_ROSTER.lead}</p>
        </div>

        <div className="px-crew__sub">
          <div>
            <h3 className="px-h3">{CREW_ROSTER.realmTitle}</h3>
            <p>{CREW_ROSTER.realmNote}</p>
          </div>
        </div>
        <ul className="px-roster">
          {CREW_AT_WORK.map((crew) => (
            <li key={crew.id} className="px-roster__card">
              <CleanFace id={crew.id} size={104} />
              <div className="px-roster__id">
                <b>{crew.name}</b>
                <small>{crew.role}</small>
              </div>
              <p>{crew.atWork}</p>
              <Link to="/my-workers" className="px-roster__link">
                Make it yours
                <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="px-crew__sub">
          <div>
            <h3 className="px-h3">{CREW_ROSTER.suiteTitle}</h3>
            <p>{CREW_ROSTER.suiteNote}</p>
          </div>
          <div className="px-crew__act">
            <Link to={CREW_ROSTER.primary.href} className="px-btn px-btn--ink">
              {CREW_ROSTER.primary.label}
              <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <Link to={CREW_ROSTER.secondary.href} className="px-btn px-btn--ghost">
              {CREW_ROSTER.secondary.label}
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <ul className="px-suitegrid">
          {SUITE_GROUPS.map((group) => {
            const members = SUITE_CREW_AT_WORK.filter((worker) => worker.groupId === group.id);
            return (
              <li key={group.id} className="px-suitegroup">
                <div className="px-suitegroup__head">
                  <b>{group.label}</b>
                  <small>{group.summary}</small>
                </div>
                <ul>
                  {members.map((worker) => (
                    <li key={worker.id}>
                      <CleanFace id={worker.id} size={50} />
                      <span>
                        <b>{worker.name}</b>
                        <small>{worker.role}</small>
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Security, demo, guest, footer
   -------------------------------------------------------------------------- */

export function PyxisSecurity() {
  return <SecurityWatch />;
}

export function PyxisDemo({ guideLine = DEMO_GUIDE.line }: { guideLine?: string }) {
  return (
    <section className="px-band px-demo" id="demo" aria-labelledby="px-demo-title" data-reveal>
      <div className="px-shell">
        <div className="px-demo__panel">
          <div className="px-demo__intro">
            <SectionGuide worker={DEMO_GUIDE.worker} line={guideLine} />
            <p className="px-kicker">{DEMO.eyebrow}</p>
            <h2 id="px-demo-title" className="px-h2">
              {DEMO.title}
              <br />
              <span>{DEMO.accent}</span>
            </h2>
            <p className="px-lead">{DEMO.lead}</p>
            <ul className="px-demo__crew" aria-hidden="true">
              {(["dub", "gapz", "doer", "stan"] as const).map((id) => (
                <li key={id}>
                  <CleanFace id={id} size={46} />
                </li>
              ))}
              <li className="px-demo__facenote">A Wild Worker greets every request.</li>
            </ul>
          </div>
          <DemoRequestForm />
        </div>
      </div>
    </section>
  );
}

export function PyxisGuest() {
  return (
    <section className="px-band px-guest" id="guest-walkthrough" aria-labelledby="px-guest-title" data-reveal>
      <div className="px-shell">
        <div className="px-guest__panel">
          <div className="px-guest__head">
            <div>
              <p className="px-kicker">{GUEST.eyebrow}</p>
              <h2 id="px-guest-title" className="px-h2">
                {GUEST.title}
                <br />
                <span>{GUEST.accent}</span>
              </h2>
            </div>
            <SectionGuide worker={GUEST_GUIDE.worker} line={GUEST_GUIDE.line} />
          </div>
          <p className="px-fine">{GUEST.fine}</p>
          <div className="px-guest__grid">
            {GUEST_TOUR_OPTIONS.map((tour) => (
              <Link
                key={tour.id}
                className="px-guest__link"
                to={guestTourHref(tour.id)}
                aria-label={`Start the guest walkthrough: ${tour.label}`}
              >
                {tour.label}
                <span className="px-guest__arrow" aria-hidden="true">
                  <ArrowRight size={14} strokeWidth={2.2} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PyxisFooter({ variant = "landing" }: { variant?: "landing" | "workers" }) {
  return (
    <footer className="px-foot">
      <div className="px-shell">
        <div className="px-foot__top">
          <div className="px-foot__brand">
            <Brand foot />
            <p>{PYXIS.line}</p>
            <ul className="px-foot__faces" aria-label="A few of the Wild Workers">
              {FOOTER_FACES.map((id) => (
                <li key={id}>
                  <CleanFace id={id} size={40} />
                </li>
              ))}
            </ul>
          </div>
          <nav className="px-foot__cols" aria-label="Footer">
            <div>
              <p>Explore</p>
              <Link to="/wild-workers">The Wild Workers</Link>
              {variant === "landing" ? (
                <a href="#at-work">At work</a>
              ) : (
                <a href="#at-work">At work</a>
              )}
              <Link to="/my-workers">My Workers</Link>
              <Link to="/workforce-map">Workforce Map</Link>
              <Link to="/guest">Guest preview</Link>
            </div>
            <div>
              <p>Pyxis · World of Workers</p>
              <a href="/#platform">Platform</a>
              <a href="/#build">Build your own LMS</a>
              <a href="/#governance">Trust and proof</a>
              <a href="#demo">Request a demo</a>
            </div>
          </nav>
        </div>
        <div className="px-foot__bottom">
          <p>© 2026 Pyxis · World of Workers.</p>
          <p>Draft. Approve. Sign. Every step leaves a dated record.</p>
        </div>
      </div>
    </footer>
  );
}
