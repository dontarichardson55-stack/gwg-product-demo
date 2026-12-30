import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  ChevronDown,
  Database,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { GwgLogo } from "../components/gwg/bits";
import { WildworkHeroScene } from "../components/gwg/WildworkHeroScene";
import { HeroBackdrop } from "../components/gwg/HeroBackdrop";
import { SecurityWatch } from "../components/gwg/SecurityWatch";
import {
  BuildGuides,
  ComplianceGuides,
  SectionGuide,
  WorkerPuck,
} from "../components/gwg/LandingGuides";
import {
  DEMO_GUIDE,
  FOOTER_CREW,
  GUEST_GUIDE,
  HERO_CREW,
  HERO_CREW_LABELS,
  wildworkerMeta,
} from "../data/landingGuides";
import DemoRequestForm from "../components/DemoRequestForm";
import { GUEST_TOUR_OPTIONS } from "../lib/guestTours";
import { WorldOfWorkersSection } from "../components/gwg/ProofCrewLanding";
import {
  BuildStudioVisual,
  ComplianceVisual,
  GovernanceVisual,
} from "../components/gwg/LandingVisuals";
import {
  buildOnGwg,
  compliance,
  governance,
  navGroups,
  platformOverview,
  type NavLink,
} from "../data/gwgLandingData";
import "@fontsource-variable/archivo";
import "../gwg-next.css";
import "../gwg-workforce.css";
import "../gwg-fieldguide.css";

const doorIcons = [Sparkles, Database, Blocks];

// The demo has no guest portal, so each guest walkthrough entry opens the
// matching public demo surface instead of the platform's /guest?tour= links.
const demoTourHref: Record<string, string> = {
  classroom: "/guest",
  learner: "/walkthrough?view=learning",
  manager: "/walkthrough?view=people",
  evidence: "/walkthrough?view=evidence",
};

function MegaMenu({
  group,
  onFollow,
  onClose,
}: {
  group: (typeof navGroups)[number];
  onFollow: (link: NavLink) => void;
  onClose: () => void;
}) {
  return (
    <div className="gx2-mega" id="gx2-mega" onMouseLeave={onClose}>
      <div className="gx2-shell gx2-mega__in">
        <div>
          <p className="gx2-mega__label">{group.label}</p>
          <div className="gx2-mega__grid">
            {group.links.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  className="gx2-mega__link"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <b>
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </b>
                  {link.note && <small>{link.note}</small>}
                </a>
              ) : (
                <a
                  key={link.label}
                  className="gx2-mega__link"
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    onFollow(link);
                  }}
                >
                  <b>
                    {link.label}
                    <ArrowRight
                      size={13}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </b>
                  {link.note && <small>{link.note}</small>}
                </a>
              ),
            )}
          </div>
        </div>

        <a
          className="gx2-mega__feat"
          href={group.featured.href}
          onClick={(event) => {
            event.preventDefault();
            onFollow({
              label: group.featured.cta,
              href: group.featured.href,
            });
          }}
        >
          <span>{group.featured.kicker}</span>
          <h3>{group.featured.title}</h3>
          <p>{group.featured.body}</p>
          <b>
            {group.featured.cta}
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </b>
        </a>
      </div>
    </div>
  );
}

function GuestWalkthroughSection() {
  return (
    <section
      className="gx2-band gx2-lean__guest"
      id="guest-walkthrough"
      aria-labelledby="gx2-guest-title"
      data-reveal
    >
      <div className="gx2-shell">
        <div className="gx2-guest__head">
          <div>
            <p className="gx2-sec-eyebrow">Guest preview</p>
            <h2 id="gx2-guest-title">
              See the work
              <br />
              <span>before you sign in.</span>
            </h2>
          </div>
          <SectionGuide worker={GUEST_GUIDE.worker} line={GUEST_GUIDE.line} />
        </div>
        <p className="gx2-guest__fine">
          No account needed · No customer records · No credentials or configuration shown
        </p>
        <div className="gx2-lean__guestgrid">
          {GUEST_TOUR_OPTIONS.map((tour) => (
            <Link
              key={tour.id}
              className="gx2-lean__guestlink"
              to={demoTourHref[tour.id] ?? "/walkthrough"}
              aria-label={`Start the guest walkthrough: ${tour.label}`}
            >
              {tour.label}
              <span className="gx2-lean__guestarrow" aria-hidden="true">
                <ArrowRight size={14} strokeWidth={2} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openNav, setOpenNav] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenuRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuWasOpen = useRef(false);

  const startHref = "#demo";
  const startLabel = "Request a demo";
  const demoHref = "/walkthrough";
  const demoLabel = "See the sample workspace";

  useLayoutEffect(() => {
    // The app shell sets smooth scrolling. A shared #section link would then
    // animate for a second and can be overridden by the browser's own fragment
    // scroll, so the landing lands instantly and deterministically.
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    const previousRestoration = window.history.scrollRestoration;
    root.style.scrollBehavior = "auto";
    window.history.scrollRestoration = "manual";

    const hash = window.location.hash;
    if (!hash) {
      window.scrollTo(0, 0);
      return () => {
        root.style.scrollBehavior = previousBehavior;
        window.history.scrollRestoration = previousRestoration;
      };
    }
    // React mounts after the browser's own fragment scroll, so a shared
    // /#platform link would otherwise land at the top of the page.
    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      // A malformed fragment such as "#%" is not an id; keep it literal.
    }
    const target = () => document.getElementById(id);
    const land = () =>
      target()?.scrollIntoView({ block: "start", behavior: "instant" });
    land();
    const landedY = window.scrollY;

    // Web fonts can settle after that first scroll and shift the section. Land
    // once more only if the reader has not moved the page since.
    let settled = false;
    void document.fonts.ready.then(() => {
      requestAnimationFrame(() => {
        if (settled || window.location.hash !== hash) return;
        if (Math.abs(window.scrollY - landedY) > 2) return;
        land();
      });
    });
    return () => {
      settled = true;
      root.style.scrollBehavior = previousBehavior;
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !openNav) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (openNav) {
        const trigger = document.querySelector<HTMLElement>(
          `[data-nav="${openNav}"]`,
        );
        setOpenNav(null);
        requestAnimationFrame(() => trigger?.focus());
      }
      setMenuOpen(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setOpenNav(null);
    }
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen, openNav]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      menuWasOpen.current = true;
      closeMenuRef.current?.focus();
      return;
    }
    if (menuWasOpen.current) {
      menuWasOpen.current = false;
      menuButtonRef.current?.focus();
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    function onTab(event: KeyboardEvent) {
      if (event.key !== "Tab") return;
      const drawer = drawerRef.current;
      if (!drawer) return;
      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!drawer.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
        return;
      }
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", onTab);
    return () => window.removeEventListener("keydown", onTab);
  }, [menuOpen]);

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>(".gx2 [data-reveal]"),
    );
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  function jumpTo(id: string) {
    window.history.replaceState(null, "", `#${id}`);
    const land = () =>
      document
        .getElementById(id)
        ?.scrollIntoView({ block: "start", behavior: "instant" });
    land();
    requestAnimationFrame(land);
  }

  function jump(event: MouseEvent<HTMLAnchorElement>) {
    const id = event.currentTarget.getAttribute("href")?.slice(1);
    if (!id) return;
    event.preventDefault();
    jumpTo(id);
  }

  function follow(link: NavLink) {
    const trigger = openNav
      ? document.querySelector<HTMLElement>(`[data-nav="${openNav}"]`)
      : null;
    setOpenNav(null);
    setMenuOpen(false);
    if (link.href.startsWith("#")) jumpTo(link.href.slice(1));
    else if (link.href.startsWith("/")) navigate(link.href);
    if (trigger)
      requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
  }

  const openGroup = navGroups.find((group) => group.id === openNav);

  return (
    <div className="gx2 gx2-lite" id="top">
      <a className="gx2-skip" href="#gx2-main">
        Skip to content
      </a>

      <header
        className={`gx2-head${scrolled ? " is-scrolled" : ""}`}
        ref={headerRef}
        onMouseLeave={() => setOpenNav(null)}
      >
        <div className="gx2-shell gx2-head__in">
          <Link to="/" className="gx2-brand">
            <GwgLogo size={34} />
            <span className="gx2-brand__type">
              <strong>Wild Work Galaxy</strong>
              <small>Workforce development</small>
            </span>
          </Link>

          <nav className="gx2-nav" aria-label="Primary">
            {navGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                className={`gx2-nav__btn${openNav === group.id ? " is-open" : ""}`}
                aria-expanded={openNav === group.id}
                aria-controls="gx2-mega"
                data-nav={group.id}
                onClick={() => setOpenNav(group.id)}
                onMouseEnter={() => setOpenNav(group.id)}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowDown") return;
                  event.preventDefault();
                  setOpenNav(group.id);
                  requestAnimationFrame(() => {
                    document
                      .querySelector<HTMLElement>("#gx2-mega .gx2-mega__link")
                      ?.focus();
                  });
                }}
              >
                {group.label}
                <ChevronDown size={14} strokeWidth={1.9} aria-hidden="true" />
              </button>
            ))}
          </nav>

          <div className="gx2-head__act">
            <Link to="/guest" className="gx2-head__text gx2-textlink">
              Demo classroom
            </Link>
            <Link
              to={startHref}
              onClick={() => jumpTo("demo")}
              className="gx2-btn gx2-btn--signal gx2-btn--sm"
            >
              {startLabel}
              <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="gx2-burger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              ref={menuButtonRef}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
        </div>

        {openGroup && (
          <MegaMenu
            group={openGroup}
            onFollow={follow}
            onClose={() => setOpenNav(null)}
          />
        )}
      </header>

      {menuOpen && (
        <div
          className="gx2-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          ref={drawerRef}
        >
          <div className="gx2-drawer__bar">
            <Link
              to="/"
              className="gx2-brand"
              onClick={() => setMenuOpen(false)}
            >
              <GwgLogo size={30} />
              <span className="gx2-brand__type">
                <strong>Wild Work Galaxy</strong>
                <small>Workforce development</small>
              </span>
            </Link>
            <button
              type="button"
              className="gx2-burger"
              aria-label="Close menu"
              ref={closeMenuRef}
              onClick={() => setMenuOpen(false)}
            >
              <X size={20} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
          <div className="gx2-drawer__body">
            {navGroups.map((group) => (
              <div className="gx2-drawer__group" key={group.id}>
                <p>{group.label}</p>
                {group.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      className="gx2-drawer__link"
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>
                        {link.label}
                        {link.note && <small>{link.note}</small>}
                      </span>
                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <a
                      key={link.label}
                      className="gx2-drawer__link"
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault();
                        follow(link);
                      }}
                    >
                      <span>
                        {link.label}
                        {link.note && <small>{link.note}</small>}
                      </span>
                      <ArrowRight
                        size={15}
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </a>
                  ),
                )}
              </div>
            ))}
            <div className="gx2-drawer__act">
              <Link
                to={startHref}
                onClick={() => {
                  jumpTo("demo");
                  setMenuOpen(false);
                }}
                className="gx2-btn gx2-btn--signal"
              >
                {startLabel}
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link
                to={demoHref}
                className="gx2-textlink"
                onClick={() => setMenuOpen(false)}
              >
                {demoLabel}
              </Link>
              <Link
                to="/guest"
                className="gx2-textlink"
                onClick={() => setMenuOpen(false)}
              >
                Demo classroom
              </Link>
            </div>
          </div>
        </div>
      )}

      <main id="gx2-main" tabIndex={-1}>
        <section className="gx2-hero" aria-labelledby="gx2-hero-title">
          <div className="gx2-shell">
            <figure className="gx2-hero__world">
              <WildworkHeroScene />
            </figure>
          </div>
          <div className="gx2-shell gx2-hero__grid">
            <HeroBackdrop />
            <div className="gx2-hero__copy">
              <p className="gx2-hero__eyebrow">
                <span aria-hidden="true">✦</span> Wild Work Galaxy · Workforce development
              </p>
              <h1 id="gx2-hero-title" className="gx2-hero__statement">
                Workforce development, from <span className="gx2-hero__mark">onboarding to proof</span>.
              </h1>
              <p className="gx2-hero__lead">
                Wild Work Galaxy is a workforce development platform for onboarding, training and
                continuous learning. Wildworkers are AI teammates inside Wildwork that help
                departments communicate, complete tasks and keep work moving. Compliance is built
                in: every step leaves evidence and a named sign-off.
              </p>
              <p className="gx2-hero__lead gx2-hero__lead--sub">
                Build your own agents, bots, curriculum and LMS on our foundation, or plug in what your
                team builds elsewhere.
              </p>
              <div className="gx2-hero__actions">
                <Link to={startHref} onClick={() => jumpTo("demo")} className="gx2-btn gx2-btn--signal">
                  {startLabel}
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </Link>
                <a
                  href="#crew"
                  className="gx2-btn gx2-btn--outline"
                  onClick={(event) => {
                    event.preventDefault();
                    jumpTo("crew");
                  }}
                >
                  Explore Wildwork
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
              <p className="gx2-hero__fine">Demo note: illustrative view.</p>
            </div>
            <aside className="gx2-hero__crew" aria-label="Meet your Wildworkers">
              <p className="gx2-hero__crew-kicker">Meet your Wildworkers</p>
              <ul className="gx2-hero__crewlist">
                {HERO_CREW.map((id) => (
                  <li key={id}>
                    <WorkerPuck id={id} size={46} />
                    <span>
                      <b>{wildworkerMeta(id).name}</b>
                      <small>{HERO_CREW_LABELS[id]}</small>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="gx2-hero__crewfoot">
                <b>24</b> Wildworkers · <b>10</b> realm · <b>14</b> suite
              </p>
            </aside>
          </div>
        </section>

        <WorldOfWorkersSection />

        <section id="build" className="gx2-band gx2-band--dark gx2-band--build" data-reveal>
          <div className="gx2-shell">
            <p className="gx2-sec-eyebrow">Build on Wild Work Galaxy</p>
            <div className="gx2-lean__split gx2-lean__split--even gx2-lean__split--center gx2-build__grid">
              <div className="gx2-lean__copy">
                <h2>
                  {buildOnGwg.title}
                  <br />
                  <span>{buildOnGwg.titleAccent}</span>
                </h2>
                <p>{buildOnGwg.lead}</p>
                <p className="gx2-build__fixed">One purpose · Two engines · One record</p>
                <div className="gx2-build__boundary">
                  <ShieldCheck size={17} strokeWidth={1.9} aria-hidden="true" />
                  <p>{buildOnGwg.boundary}</p>
                </div>
              </div>
              <div className="gx2-build__visual">
                <BuildStudioVisual />
              </div>
            </div>
            <BuildGuides />
            <ul className="gx2-lv-doors gx2-lv-doors--three">
              {buildOnGwg.doors.map((door, index) => {
                const Icon = doorIcons[index] ?? Sparkles;
                return (
                  <li key={door.n}>
                    <div className="gx2-lv-doors__top">
                      <span className="gx2-lv-doors__icon">
                        <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <WorkerPuck id={door.worker} size={42} />
                    </div>
                    <b>{door.title}</b>
                    <small>{door.body}</small>
                  </li>
                );
              })}
            </ul>
            <Link to="/walkthrough?view=build" className="gx2-btn gx2-btn--outline gx2-lv-doors__cta">
              Build options
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section id="platform" className="gx2-band gx2-band--platform" data-reveal>
          <div className="gx2-shell">
            <div className="gx2-platform__head">
              <p className="gx2-sec-eyebrow">The platform</p>
              <h2>
                {platformOverview.title}
                <br />
                <span>{platformOverview.titleAccent}</span>
              </h2>
              <p>{platformOverview.lead}</p>
            </div>
            <ul className="gx2-offers">
              {platformOverview.offers.map((offer) => (
                <li key={offer.title}>
                  <span className="gx2-offers__who">
                    <WorkerPuck id={offer.worker} size={44} />
                    <b>{offer.title}</b>
                  </span>
                  <small>{offer.body}</small>
                </li>
              ))}
            </ul>
            <p className="gx2-agents__more">
              <a href="/agent-catalog.html" className="gx2-link">
                {platformOverview.catalogCta}
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </p>
          </div>
        </section>

        <section id="governance" className="gx2-band gx2-band--governance" data-reveal>
          <div className="gx2-shell">
            <div className="gx2-governance__head">
              <div className="gx2-governance__copy">
                <p className="gx2-sec-eyebrow">Compliance and trust</p>
                <h2>
                  {compliance.title}
                  <br />
                  <span>{compliance.titleAccent}</span>
                </h2>
                <p className="gx2-band__lead">{compliance.lead}</p>
              </div>
              <ComplianceGuides />
            </div>
            <ul className="gx2-governance__points" aria-label="Compliance at work">
              {compliance.points.map((point) => (
                <li key={point.title}>
                  <span>{point.tag}</span>
                  {point.title}
                </li>
              ))}
            </ul>
            <div className="gx2-lean__minis gx2-lv-govgrid gx2-governance__grid">
              <div className="gx2-governance__card">
                <GovernanceVisual items={governance} compact />
              </div>
              <div className="gx2-governance__card">
                <ComplianceVisual pack={compliance.pack} compact />
              </div>
            </div>
          </div>
        </section>

        <SecurityWatch />

        <section className="gx2-demo" id="demo" aria-labelledby="gx2-demo-title">
          <div className="gx2-shell">
            <div className="gx2-demo__panel" data-reveal>
              <div className="gx2-demo__intro">
                <SectionGuide worker={DEMO_GUIDE.worker} line={DEMO_GUIDE.line} />
                <p className="gx2-sec-eyebrow">Request a demo</p>
                <h2 id="gx2-demo-title">
                  Bring one role.
                  <br />
                  <span>Extend across teams.</span>
                </h2>
                <p className="gx2-demo__lead">
                  Tell us the role family and the standard that matters most.
                </p>
              </div>
              <DemoRequestForm />
            </div>
          </div>
        </section>

        <GuestWalkthroughSection />
      </main>

      <footer className="gx2-foot">
        <div className="gx2-shell">
          <div className="gx2-foot__brandrow">
            <Link to="/" className="gx2-brand gx2-brand--foot" aria-label="Wild Work Galaxy home">
              <GwgLogo size={40} />
              <span className="gx2-brand__type">
                <strong>Wild Work Galaxy</strong>
              </span>
            </Link>
            <ul className="gx2-foot__crew" aria-label="Wildworkers">
              {FOOTER_CREW.map((id) => (
                <li key={id}>
                  <WorkerPuck id={id} size={38} />
                </li>
              ))}
            </ul>
          </div>
          <div className="gx2-lean__footrow">
            <div className="gx2-lean__footlinks">
              <a href="#crew" onClick={jump}>World of Workers</a>
              <a href="#build" onClick={jump}>Build your own LMS</a>
              <a href="#platform" onClick={jump}>Platform</a>
              <a href="#governance" onClick={jump}>Compliance</a>
              <Link to="/my-workers">My Workers</Link>
              <Link to="/workforce-map">Workforce Map</Link>
              <Link to={demoHref}>Sample workspace</Link>
              <Link to={startHref} onClick={() => jumpTo("demo")}>{startLabel}</Link>
            </div>
            <p className="gx2-lean__fine">© 2026 Wild Work Galaxy.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
