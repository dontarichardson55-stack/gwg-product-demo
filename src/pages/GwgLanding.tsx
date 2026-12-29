import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Blocks,
  Check,
  ChevronDown,
  Database,
  Menu,
  Server,
  Share2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { GwgLogo } from "../components/gwg/bits";
import DemoRequestForm from "../components/DemoRequestForm";
import { GUEST_TOUR_OPTIONS } from "../lib/guestTours";
import {
  SecondWorkforceSection,
  TwoChartsSection,
  WorldOfWorkersSection,
} from "../components/gwg/ProofCrewLanding";
import {
  ApiClip,
  BaselineVisual,
  BuildStudioVisual,
  ClassroomClip,
  CompareVisual,
  ComplianceVisual,
  GovernanceVisual,
  IntegrationsVisual,
  LoopVisual,
  MomentumVisual,
  RecordVisual,
  StarterSuiteVisual,
  StudioVisual,
} from "../components/gwg/LandingVisuals";
import {
  buildOnGwg,
  compareLine,
  compliance,
  faqs,
  governance,
  integrations,
  navGroups,
  pillars,
  principles,
  flowBuilder,
  flowCategories,
  starterFoundation,
  type NavLink,
} from "../data/gwgLandingData";
import "@fontsource-variable/archivo";
import "../gwg-next.css";
import "../gwg-workforce.css";

const doorIcons = [Sparkles, Database, Blocks, Share2, Server];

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
        <h2 id="gx2-guest-title">
          See the work
          <br />
          <span>before you sign in.</span>
        </h2>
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
              <strong>GWG</strong>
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
                <strong>GWG</strong>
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
          <div className="gx2-shell gx2-hero__grid">
            <div className="gx2-hero__copy">
              <h1 id="gx2-hero-title" className="gx2-hero__statement">
                GWG turns real work into <span>proof</span> of what people can do.
              </h1>
              <p className="gx2-hero__lead">
                We are a learning-first agent platform for workforce performance: a complete suite
                and a foundation to build on. Two connected engines turn your written standards into
                practice and signed records.
              </p>
              <p className="gx2-hero__lead gx2-hero__lead--sub">
                Fixed start. Not a fixed course. Adopt our agents, extend them, or build your own on
                the same platform. We are workforce development infrastructure — not a course catalog
                or a replacement for your systems.
              </p>
              <div className="gx2-hero__actions">
                <Link to={startHref} onClick={() => jumpTo("demo")} className="gx2-btn gx2-btn--signal">
                  {startLabel}
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </Link>
                <a
                  href="#suite"
                  className="gx2-btn gx2-btn--outline"
                  onClick={(event) => {
                    event.preventDefault();
                    jumpTo("suite");
                  }}
                >
                  See the platform
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
              <p className="gx2-hero__fine">Demo note: illustrative view only.</p>
            </div>
            <figure className="gx2-hero__media">
              <div className="gx2-hero__photo">
                <img
                  src="/gwg/team.jpg"
                  alt="A team member reviews a tablet at work while colleagues work behind her."
                  width={1392}
                  height={752}
                  fetchPriority="high"
                  decoding="async"
                />
                <span className="gx2-hero__photo-tag">Quality check</span>
                <span className="gx2-hero__photo-rule" aria-hidden="true" />
              </div>
              <figcaption className="gx2-hero__proof">
                <div className="gx2-hero__proof-top">
                  <span className="gx2-hero__proof-kicker">
                    <BadgeCheck size={14} strokeWidth={2} aria-hidden="true" />
                    Signed record
                  </span>
                  <span className="gx2-hero__proof-verified">
                    <Check size={11} strokeWidth={2.8} aria-hidden="true" />
                    Verified
                  </span>
                </div>
                <div className="gx2-hero__proof-score">
                  <div>
                    <small>Baseline</small>
                    <span>42</span>
                  </div>
                  <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                  <div>
                    <small>After</small>
                    <b>96</b>
                  </div>
                  <span className="gx2-hero__proof-bars" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="gx2-hero__proof-foot">
                  <span className="gx2-hero__proof-avatar" aria-hidden="true">
                    <UserCheck size={14} strokeWidth={2} />
                  </span>
                  <span>
                    <b>M. Okafor</b>
                    <small>Reviewer</small>
                  </span>
                  <code>GWG-7K2M</code>
                </div>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="compare" className="gx2-band" data-reveal>
          <div className="gx2-shell gx2-lean__split gx2-lean__split--center">
            <div className="gx2-lean__copy">
              <h2>
                What the record
                <br />
                <span>actually shows.</span>
              </h2>
              <p>{compareLine}</p>
            </div>
            <CompareVisual compact />
          </div>
        </section>

        <WorldOfWorkersSection />

        <SecondWorkforceSection />

        <TwoChartsSection />

        <section id="suite" className="gx2-band" data-reveal>
          <div className="gx2-shell gx2-lean__split gx2-lean__split--wide gx2-lean__split--center">
            <div className="gx2-lean__copy">
              <h2>
                Your standards.
                <br />
                <span>Proven at work.</span>
              </h2>
              <p>Ready agents, one standard, proof you own.</p>
            </div>
            <LoopVisual items={pillars} compact />
          </div>
        </section>

        <section id="agents" className="gx2-band" data-reveal>
          <div className="gx2-shell">
            <h2 id="gx2-agents-title">
              {starterFoundation.title}
              <br />
              <span>{starterFoundation.titleAccent}</span>
            </h2>
            <p>{starterFoundation.lead}</p>
            <p className="gx2-agents__more">
              <a href="/agent-catalog.html" className="gx2-link">
                Full agent, bot and tool catalog
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </p>
            <StarterSuiteVisual
              categories={flowCategories}
              builder={flowBuilder}
            />
          </div>
        </section>

        <section id="studio" className="gx2-band" data-reveal>
          <div className="gx2-shell gx2-lean__split gx2-lean__split--even gx2-lean__split--center">
            <div className="gx2-lean__copy">
              <h2>
                From written standard
                <br />
                <span>to your classroom.</span>
              </h2>
              <p>
                We turn your procedure into video, audio, text, drills and projects,
                source-linked. Your named experts review, approve and sign off.
              </p>
              <StudioVisual compact />
            </div>
            <ClassroomClip />
          </div>
        </section>

        <section id="integrations" className="gx2-band" data-reveal>
          <div className="gx2-shell gx2-lean__split gx2-lean__split--center">
            <div className="gx2-lean__copy">
              <h2>
                Built on APIs.
                <br />
                <span>Ready to connect.</span>
              </h2>
              <p>
                Documented APIs and open standards move approved tasks in and signed records
                out.
              </p>
              <p className="gx2-lean__note">Example connections.</p>
            </div>
            <div className="gx2-lean__visualstack">
              <IntegrationsVisual items={integrations} compact />
              <ApiClip />
            </div>
          </div>
        </section>

        <section id="build" className="gx2-band gx2-band--dark" data-reveal>
          <div className="gx2-shell">
            <div className="gx2-lean__split gx2-lean__split--even gx2-lean__split--center">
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
              <BuildStudioVisual />
            </div>
            <ul className="gx2-lv-doors">
              {buildOnGwg.doors.map((door, index) => {
                const Icon = doorIcons[index] ?? Sparkles;
                return (
                  <li key={door.n}>
                    <span className="gx2-lv-doors__icon">
                      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    </span>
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

        <section id="learner" className="gx2-band" data-reveal>
          <div className="gx2-shell gx2-lean__split gx2-lean__split--center">
            <div className="gx2-lean__copy">
              <h2>
                Built around
                <br />
                <span>each person.</span>
              </h2>
              <p>
                We measure what each person knows and how they learn best. Tasks adapt; one signed
                record tracks progress.
              </p>
            </div>
            <BaselineVisual compact />
          </div>
        </section>

        <section id="momentum" className="gx2-band" data-reveal>
          <div className="gx2-shell gx2-lean__split gx2-lean__split--center">
            <div className="gx2-lean__copy">
              <h2>
                Practice in
                <br />
                <span>the workday.</span>
              </h2>
              <p>
                We bring practice into your team's tools — not another tab.
              </p>
            </div>
            <MomentumVisual compact />
          </div>
        </section>

        <section id="why" className="gx2-band" data-reveal>
          <div className="gx2-shell gx2-lean__split gx2-lean__split--even gx2-lean__split--center">
            <div className="gx2-lean__copy">
              <h2>
                Why GWG
                <br />
                <span>works differently.</span>
              </h2>
              <p>Ready on day one. Proof, not completion.</p>
              <ul className="gx2-lv-principles">
                {principles.map((principle) => (
                  <li key={principle.n}>{principle.title}</li>
                ))}
              </ul>
            </div>
            <RecordVisual compact />
          </div>
        </section>

        <section id="governance" className="gx2-band" data-reveal>
          <div className="gx2-shell">
            <h2>
              Enterprise controls
              <br />
              <span>and evidence.</span>
            </h2>
            <p>
              Data stays separate; access follows roles. Automation looks up or drafts — never
              signs or approves. Each record keeps its standard, evidence and signature.
            </p>
            <div className="gx2-lean__minis gx2-lv-govgrid">
              <GovernanceVisual items={governance} compact />
              <ComplianceVisual pack={compliance.pack} compact />
            </div>
          </div>
        </section>

        <section className="gx2-demo" id="demo" aria-labelledby="gx2-demo-title">
          <div className="gx2-shell">
            <div className="gx2-demo__panel" data-reveal>
              <div className="gx2-demo__intro">
                <h2 id="gx2-demo-title">
                  Bring one role.
                  <br />
                  <span>Extend across teams.</span>
                </h2>
              </div>
              <DemoRequestForm />
            </div>
          </div>
        </section>

        <section id="questions" className="gx2-band" data-reveal>
          <div className="gx2-shell">
            <h2>
              Before
              <br />
              <span>we talk.</span>
            </h2>
            <div className="gx2-lean__faq">
              {faqs.map((faq) => (
                <p key={faq.question}>
                  <strong>{faq.question}</strong> {faq.answer}
                </p>
              ))}
            </div>
          </div>
        </section>
        <GuestWalkthroughSection />
      </main>

      <footer className="gx2-foot">
        <div className="gx2-shell">
          <div className="gx2-lean__footrow">
            <strong>GWG</strong>
            <div className="gx2-lean__footlinks">
              <a href="#crew" onClick={jump}>World of Workers</a>
              <a href="#second" onClick={jump}>Second workforce</a>
              <a href="#workforce" onClick={jump}>Two charts</a>
              <a href="#suite" onClick={jump}>Suite</a>
              <a href="#studio" onClick={jump}>Studio</a>
              <a href="#integrations" onClick={jump}>Connections</a>
              <a href="#build" onClick={jump}>Build on GWG</a>
              <a href="#governance" onClick={jump}>Controls</a>
              <Link to="/my-workers">My Workers</Link>
              <Link to="/workforce-map">Workforce Map</Link>
              <Link to={demoHref}>Sample workspace</Link>
              <Link to={startHref} onClick={() => jumpTo("demo")}>{startLabel}</Link>
            </div>
            <p className="gx2-lean__fine">© 2026 GWG.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
