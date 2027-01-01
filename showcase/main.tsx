/* Customer-facing showcase for the Pyxis platform.
   It renders the real Pyxis landing page and Wild Workers page, then the
   Starwood-themed dashboard, workspace pages and public pages, so the whole
   platform can be viewed without a Convex deployment. It builds to /platform/
   on the public product demo. No internal consoles and no customer records.
   LOCKED: the landing view is the real Pyxis Landing page. Do not replace it
   unless the owner asks. */
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import {
  StarwoodGuide,
  StarwoodGuideDock,
  StarwoodPageGuide,
  StarwoodPublicGuide,
} from "../src/components/gwg/StarwoodGuides";
import Landing from "../src/pages/Landing";
import WildWorkers from "../src/pages/WildWorkers";
import { StarwoodSky } from "../src/components/gwg/StarwoodSky";
import {
  DASHBOARD_CREW,
  workspaceGuideFor,
  type StarwoodGuideContent,
} from "../src/data/starwoodGuides";
import { WORKSPACE_PAGES, guestTourQueryFor, showcaseQueryFor } from "../shared/showcaseRoutes.js";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  FlaskConical,
  GraduationCap,
  Hand,
  LayoutDashboard,
  Lock,
  Map as MapIcon,
  Menu,
  MonitorPlay,
  Palette,
  Plus,
  Radar,
  Scale,
  ScanSearch,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  User,
  Users,
  X,
} from "lucide-react";
import "../src/index.css";
import "../src/gwg-starwood.css";
import "./showcase.css";

const query = () => new URLSearchParams(location.search);
const rawView = query().get("view");
const view =
  rawView === "page"
    ? "workspace"
    : rawView === "dashboard" ||
        rawView === "workspace" ||
        rawView === "public" ||
        rawView === "landing" ||
        rawView === "wildworkers"
      ? rawView
      : "landing";

const workspacePages = WORKSPACE_PAGES;

function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <img
      src="/logo.svg"
      alt=""
      width={size}
      height={size}
      className="shrink-0 rounded-[9px]"
      style={{ boxShadow: "0 8px 18px -12px rgb(12 34 35 / 55%)" }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Demo navigation (hidden on the landing page, which has its own header)     */
/* -------------------------------------------------------------------------- */

const previewLinks = [
  ["landing", "Home", "?view=landing"],
  ["wildworkers", "Wild Workers", "?view=wildworkers"],
  ["dashboard", "Dashboard", "?view=dashboard"],
  ["classroom", "Classroom", "?view=workspace&path=%2Fclassroom"],
  ["learning", "Learning path", "?view=workspace&path=%2Flearning"],
  ["scorecards", "Scorecards", "?view=workspace&path=%2Fscorecards"],
  ["guest", "Guest", "?view=public&page=guest"],
  ["verify", "Verify", "?view=public&page=verify"],
] as const;

function PreviewNav() {
  const params = query();
  const workspacePath = params.get("path") ?? "/programs";
  const publicPage = params.get("page") ?? "guest";
  const activeKey =
    view === "landing" || view === "wildworkers"
      ? view
      : view === "dashboard"
        ? "dashboard"
        : view === "workspace"
          ? workspacePath === "/classroom"
            ? "classroom"
            : workspacePath === "/learning"
              ? "learning"
              : workspacePath === "/scorecards"
                ? "scorecards"
                : ""
          : publicPage === "guest"
            ? "guest"
            : publicPage === "verify"
              ? "verify"
              : "";
  const pill = (active: boolean) =>
    `inline-flex shrink-0 items-center rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors ${
      active
        ? "border-[#efbf3e] bg-[#efbf3e] text-[#102b2a]"
        : "border-white/15 bg-white/5 text-[#efe9d9] hover:bg-white/10"
    }`;
  return (
    <header className="border-b border-[#efbf3e]/25 bg-[#0c2425] text-[#f4efe2]" data-testid="demo-nav">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6">
        <a href="?view=landing" className="flex items-center gap-2.5" aria-label="Pyxis — World of Workers home">
          <BrandMark size={26} />
          <span>
            <span className="block font-display text-sm font-semibold tracking-[0.12em]">Pyxis</span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
              World of Workers · Platform demo
            </span>
          </span>
        </a>
        <nav
          aria-label="Demo pages"
          className="order-3 flex w-full flex-wrap items-center gap-1.5 lg:order-none lg:ml-auto lg:w-auto"
        >
          {previewLinks.map(([key, label, href]) => (
            <a key={key} href={href} aria-current={activeKey === key ? "page" : undefined} className={pill(activeKey === key)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/* Workspace shell                                                            */
/* -------------------------------------------------------------------------- */

type IconType = typeof Target;
type NavEntry = readonly [label: string, step: string, Icon: IconType, href: string, match: string];

const navGroups: readonly { label: string; items: readonly NavEntry[] }[] = [
  {
    label: "Learn",
    items: [
      ["Dashboard", "01", LayoutDashboard, "?view=dashboard", ""],
      ["Profile", "02", User, "?view=workspace&path=%2Fprofile", "/profile"],
      ["Learning path", "03", GraduationCap, "?view=workspace&path=%2Flearning", "/learning"],
      ["Virtual Classroom", "04", MonitorPlay, "?view=workspace&path=%2Fclassroom", "/classroom"],
      ["Learning Coach", "05", Bot, "?view=workspace&path=%2Fcoach", "/coach"],
      ["Pretest", "06", ClipboardCheck, "?view=workspace&path=%2Fpretest", "/pretest"],
    ],
  },
  {
    label: "Measure & prove",
    items: [
      ["Programs", "07", Target, "?view=workspace&path=%2Fprograms", "/programs"],
      ["Scorecards", "08", Award, "?view=workspace&path=%2Fscorecards", "/scorecards"],
      ["Evidence & Proof", "09", FileCheck2, "?view=workspace&path=%2Fproof", "/proof"],
      ["Credentials", "10", ShieldCheck, "?view=workspace&path=%2Fcredentials", "/credentials"],
      ["Instruments", "11", FileText, "?view=workspace&path=%2Finstruments", "/instruments"],
      ["Evaluation", "12", FlaskConical, "?view=workspace&path=%2Fevaluation", "/evaluation"],
      ["Compliance", "13", Scale, "?view=workspace&path=%2Fcompliance", "/compliance"],
    ],
  },
  {
    label: "Team & insights",
    items: [
      ["Team", "14", Users, "?view=workspace&path=%2Fteam", "/team"],
      ["Activity", "15", Activity, "?view=workspace&path=%2Factivity", "/activity"],
      ["My Workers", "MW", Palette, "?view=workspace&path=%2Fmy-workers", "/my-workers"],
      ["Workforce Map", "WM", MapIcon, "?view=workspace&path=%2Fworkforce-map", "/workforce-map"],
      ["Workforce Intel", "WI", Radar, "?view=workspace&path=%2Fworkforce-intelligence", "/workforce-intelligence"],
      ["Compare", "CP", Scale, "?view=workspace&path=%2Fcompare-learning", "/compare-learning"],
    ],
  },
  {
    label: "Workspace",
    items: [
      ["Integrations", "ST", Settings, "?view=workspace&path=%2Fadmin%2Fintegrations", "/admin/integrations"],
      ["Workspace admin", "AD", Settings, "?view=workspace&path=%2Fadmin", "/admin"],
    ],
  },
];

function NavItem({
  label,
  step,
  active,
  Icon,
  href,
  onNavigate,
}: {
  label: string;
  step: string;
  active?: boolean;
  Icon: IconType;
  href: string;
  onNavigate?: () => void;
}) {
  return (
    <a
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`group flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
        active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground"
      }`}
    >
      <Icon className="size-4" />
      <span className="font-medium">{label}</span>
      <span className="ml-auto font-mono text-[9px] tracking-[0.14em]">{step}</span>
    </a>
  );
}

function NavLinks({
  activePath,
  onNavigate,
}: {
  activePath?: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="workspace-nav flex flex-col gap-1" aria-label="Workspace pages">
      {navGroups.map((group, groupIndex) => (
        <React.Fragment key={group.label}>
          <p
            className={`workspace-nav-label mb-1 px-3 ${
              groupIndex === 0 ? "pt-2" : "mt-5 border-t border-border/50 pt-4"
            }`}
          >
            {group.label}
          </p>
          {group.items.map(([label, step, Icon, href, match]) => (
            <NavItem
              key={label}
              label={label}
              step={step}
              Icon={Icon}
              href={href}
              active={match === "" ? activePath === "dashboard" : activePath === match}
              onNavigate={onNavigate}
            />
          ))}
        </React.Fragment>
      ))}
    </nav>
  );
}

function Shell({
  children,
  viewName,
  pathname,
  pageTitle = "Overview",
  guide,
}: {
  children: React.ReactNode;
  viewName: string;
  pathname?: string;
  pageTitle?: string;
  guide?: StarwoodGuideContent;
}) {
  const [navOpen, setNavOpen] = useState(false);
  const [navBox, setNavBox] = useState({ top: 64, maxHeight: 600 });
  const topbarRef = useRef<HTMLElement>(null);
  const navButtonRef = useRef<HTMLButtonElement>(null);
  const navPanelRef = useRef<HTMLDivElement>(null);
  const dashboard = viewName === "dashboard";
  const activePath = dashboard ? "dashboard" : pathname;

  const measureNavBox = () => {
    const bottom = topbarRef.current?.getBoundingClientRect().bottom ?? 56;
    const top = Math.max(0, Math.round(bottom + 4));
    return { top, maxHeight: Math.max(160, Math.round(window.innerHeight - top - 16)) };
  };

  useEffect(() => {
    if (!navOpen) return;
    const sync = () => {
      const next = measureNavBox();
      setNavBox((current) =>
        current.top === next.top && current.maxHeight === next.maxHeight ? current : next,
      );
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setNavOpen(false);
      navButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (navPanelRef.current?.contains(target) || navButtonRef.current?.contains(target)) return;
      setNavOpen(false);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [navOpen]);

  const toggleNav = () => {
    if (!navOpen) setNavBox(measureNavBox());
    setNavOpen((open) => !open);
  };
  return (
    <div className="gwg-workspace-v2 min-h-screen bg-background" data-workspace-view={viewName}>
      <StarwoodSky tone="paper" variant="page" className="workspace-canopy" />
      <header ref={topbarRef} className="workspace-topbar sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="workspace-topbar__inner mx-auto flex h-14 w-full max-w-7xl items-center gap-3 px-4">
          <button
            ref={navButtonRef}
            type="button"
            onClick={toggleNav}
            className="inline-flex size-9 items-center justify-center rounded-md lg:hidden"
            aria-label={navOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={navOpen}
            aria-controls="workspace-mobile-nav"
          >
            {navOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <a href="?view=landing" className="workspace-brand flex items-center gap-2" aria-label="Pyxis — World of Workers home">
            <BrandMark />
            <span className="font-display text-[15px] font-semibold tracking-[0.16em]">Pyxis</span>
            <span className="workspace-brand__star" aria-hidden="true" />
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground sm:inline">
              Workforce development, measured.
            </span>
          </a>
          <div className="ml-auto flex items-center gap-2">
            <div className="workspace-identity hidden items-center gap-2 rounded-full border border-border/70 bg-card px-3.5 py-2 md:flex">
              <span className="inline-block size-2 rounded-full bg-gold" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Guest preview · sample data
              </span>
            </div>
            <a
              href="?view=landing"
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-xs text-muted-foreground hover:text-foreground sm:inline-flex"
            >
              <ArrowLeft className="size-3.5" />Home
            </a>
            <span className="workspace-avatar flex size-8 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-gold-ink">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </header>
      <div className="relative z-10 mx-auto flex w-full max-w-[90rem] gap-5 px-4 py-5 xl:gap-7 xl:px-6">
        <aside className="workspace-sidebar hidden w-60 shrink-0 lg:block">
          <div className="workspace-sidebar__panel sticky top-20">
            <div className="workspace-sidebar__head mb-3 px-3 pt-1">
              <p className="workspace-sidebar__eyebrow font-mono text-[9px] uppercase tracking-[0.22em]">Workspace</p>
              <p className="workspace-sidebar__user mt-1 truncate text-sm font-semibold">Guest preview</p>
            </div>
            <NavLinks activePath={activePath} />
            <div className="workspace-method card-tech mt-5 rounded-2xl p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em]">Method</p>
              <p className="mt-2 text-xs leading-5">
                Fixed start → practice → dated evidence → sealed scorecard.
              </p>
              <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
                Read-only demo with sample data only.
              </p>
            </div>
          </div>
        </aside>
        {navOpen && (
          <div
            ref={navPanelRef}
            id="workspace-mobile-nav"
            style={{ top: navBox.top, maxHeight: navBox.maxHeight }}
            className="workspace-mobile-nav fixed inset-x-4 z-40 overflow-y-auto rounded-2xl border border-border bg-card p-4 shadow-xl lg:hidden"
          >
            <NavLinks activePath={activePath} onNavigate={() => setNavOpen(false)} />
          </div>
        )}
        <main className="workspace-main min-w-0 flex-1">
          <div className="workspace-breadcrumb mb-4 hidden items-center justify-between border-b border-border/60 pb-3 sm:flex">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="workspace-crumb-root">Workspace</span>
              <span className="text-border">/</span>
              <span className="font-medium capitalize text-foreground">{pageTitle}</span>
            </div>
            <span className="workspace-breadcrumb__motto font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              Measure · Prove · Improve
            </span>
          </div>
          {pathname &&
            (guide ? (
              <StarwoodGuide guide={guide} className="sw-page-guide workspace-guide" />
            ) : (
              <StarwoodPageGuide pathname={pathname} className="workspace-guide" />
            ))}
          <div className="workspace-page">{children}</div>
        </main>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Shared workspace pieces                                                    */
/* -------------------------------------------------------------------------- */

function PageHead({
  overline,
  title,
  blurb,
  action,
}: {
  overline: string;
  title: string;
  blurb: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="workspace-overline">{overline}</p>
        <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">{blurb}</p>
      </div>
      {action}
    </div>
  );
}

function DemoActionButton({ label }: { label: string }) {
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(false), 6000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return (
    <>
      <button
        type="button"
        data-slot="button"
        data-variant="default"
        className="rounded-md px-4 py-2 text-sm"
        onClick={() => setNotice(true)}
      >
        {label}
      </button>
      {createPortal(
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className={
            notice
              ? "fixed bottom-4 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-3 rounded-xl border border-[#efbf3e]/40 bg-[#0c2425] px-4 py-3 text-sm leading-5 text-[#f4efe2] shadow-xl sm:w-max sm:max-w-lg"
              : "sr-only"
          }
        >
          {notice ? (
            <>
              <span>
                <strong className="font-semibold">{label}</strong> is not available in this public demo. Use the sample data on this page to explore the workflow.
              </span>
              <button
                type="button"
                onClick={() => setNotice(false)}
                className="shrink-0 rounded-md px-2 py-0.5 text-xs text-white/70 hover:bg-white/10 hover:text-white"
              >
                Close
              </button>
            </>
          ) : null}
        </div>,
        document.body,
      )}
    </>
  );
}

function Metric({
  label,
  value,
  detail,
  Icon,
  accent,
}: {
  label: string;
  value: string;
  detail: string;
  Icon: IconType;
  accent?: boolean;
}) {
  return (
    <div className={`workspace-metric ${accent ? "workspace-metric-accent" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="workspace-overline">{label}</p>
          <p className="mt-3 font-display text-2xl font-semibold tracking-tight tabular-nums sm:text-[1.8rem]">{value}</p>
        </div>
        <span className="workspace-metric-icon">
          <Icon className="size-[18px]" />
        </span>
      </div>
      <p className="mt-2 text-[11px] leading-5 text-muted-foreground">{detail}</p>
    </div>
  );
}

function Panel({
  overline,
  title,
  caption,
  Icon,
  children,
}: {
  overline: string;
  title: string;
  caption: string;
  Icon: IconType;
  children: React.ReactNode;
}) {
  return (
    <div className="workspace-panel rounded-2xl p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="workspace-overline">{overline}</p>
          <h2 className="mt-1 font-display text-lg font-semibold">{title}</h2>
          <p className="mt-1 text-xs text-muted-foreground">{caption}</p>
        </div>
        <span className="workspace-panel-icon">
          <Icon className="size-4" />
        </span>
      </div>
      {children}
    </div>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="font-medium">{label}</span>
        <span className="font-mono tabular-nums text-muted-foreground">{value}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Dashboard                                                                  */
/* -------------------------------------------------------------------------- */

const DASHBOARD_PROGRAMS: readonly [name: string, phase: string, learners: string, progress: number][] = [
  ["Onboarding · Customer care", "Baseline", "42", 64],
  ["Field safety · Line crew", "Measured", "31", 78],
  ["Coaching · Team leads", "Sealed", "18", 92],
];

function Dashboard() {
  return (
    <Shell viewName="dashboard" pageTitle="Overview">
      <div className="dashboard-page flex flex-col gap-6 lg:gap-7">
        <section className="dashboard-welcome relative overflow-hidden rounded-2xl px-5 py-6 text-white sm:px-8 sm:py-9">
          <StarwoodSky tone="night" variant="band" className="dashboard-welcome__sky" />
          <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="workspace-welcome-eyebrow">
                  <span className="size-1.5 rounded-full bg-gold" /> LEARNING WORKSPACE
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">DEMO · SAMPLE DATA</span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Welcome to your learning workspace.
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/70 sm:text-[15px]">
                See where programs stand and what evidence is taking shape.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-[10px] text-white/65">
                {["Starting trace", "Practice", "Spaced retrieval", "Dated evidence"].map((stage, index) => (
                  <span key={stage} className="flex items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-1 ${
                        index === 0 ? "border-gold/50 bg-gold/10 text-gold" : "border-white/15 bg-white/5"
                      }`}
                    >
                      {stage}
                    </span>
                    {index < 3 && <span className="text-white/30">·</span>}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="?view=workspace&path=%2Fclassroom"
                data-slot="button"
                data-variant="outline"
                className="inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm"
              >
                <MonitorPlay className="size-4" />Open classroom
              </a>
              <a
                href="?view=workspace&path=%2Fprograms"
                data-slot="button"
                data-variant="default"
                className="dashboard-welcome__cta inline-flex items-center gap-2 px-4 py-2 text-sm"
              >
                <Plus className="size-4" />New program
              </a>
            </div>
          </div>
          <div className="dashboard-welcome-index absolute bottom-4 right-6 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 xl:block">
            Pyxis · MEASURE / PROVE / IMPROVE
          </div>
        </section>

        <section className="dashboard-crew" aria-label="Your Wild Worker guides">
          <div className="dashboard-crew__head">
            <div>
              <p className="workspace-overline">Your Wild Workers</p>
              <h2 className="dashboard-crew__title">With you, one at a time.</h2>
            </div>
            <p className="dashboard-crew__note">
              Each guide pops in with its favorite trick and one real example. Choose another any time. They
              read or draft only; a named person reviews and signs.
            </p>
          </div>
          <StarwoodGuideDock guides={DASHBOARD_CREW} />
        </section>

        <section aria-label="At a glance" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <Metric label="Completion" value="68%" detail="Recorded baseline coverage" Icon={ClipboardCheck} />
          <Metric label="Proficiency" value="72%" detail="Measured on the 4.0 scale" Icon={Radar} />
          <Metric label="Measured progress" value="+0.62" detail="Change from recorded baseline" Icon={TrendingUp} accent />
          <Metric label="Sealed scorecards" value="12" detail="Dated and ready to verify" Icon={Award} />
        </section>

        <section className="grid gap-3 sm:grid-cols-3" aria-label="Quick actions">
          {(
            [
              ["Join the virtual classroom", "Live practice, shared board and class pulse", MonitorPlay, "?view=workspace&path=%2Fclassroom"],
              ["Continue your learning path", "Next lesson, drill and applied task", GraduationCap, "?view=workspace&path=%2Flearning"],
              ["Open scorecards & evidence", "Dated records ready to verify", Award, "?view=workspace&path=%2Fscorecards"],
            ] as const
          ).map(([label, detail, Icon, href]) => (
            <a
              key={label}
              href={href}
              className="workspace-panel group flex items-center gap-3 rounded-2xl p-4 transition-all hover:-translate-y-0.5"
            >
              <span className="workspace-metric-icon">
                <Icon className="size-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{label}</span>
                <span className="block text-[11px] leading-4 text-muted-foreground">{detail}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
            </a>
          ))}
        </section>

        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="workspace-overline">Portfolio</p>
              <h2 className="mt-1 font-display text-xl font-semibold">Programs</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Each program moves from a recorded starting trace to measurable evidence.
              </p>
            </div>
            <a
              href="?view=workspace&path=%2Fprograms"
              data-slot="button"
              data-variant="outline"
              className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs"
            >
              View portfolio <ArrowRight className="size-3.5" />
            </a>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {DASHBOARD_PROGRAMS.map(([name, phase, learners, progress]) => (
              <a
                key={name}
                href="?view=workspace&path=%2Fprograms"
                className="workspace-program-card group rounded-2xl border border-border/70 bg-card p-4 transition-all hover:-translate-y-0.5 sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="workspace-overline">Program</p>
                    <h3 className="mt-1 truncate font-display text-base font-semibold">{name}</h3>
                  </div>
                  <span className="workspace-phase-badge inline-flex items-center gap-1 border border-border/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                    {phase}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between text-[10px] text-muted-foreground">
                  <span>{learners} learners</span>
                  <span className="font-mono tabular-nums">{progress}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3 text-xs">
                  <span className="text-muted-foreground">Open program</span>
                  <span className="flex size-7 items-center justify-center rounded-full border border-border/70 text-primary">
                    <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <a
          href="?view=workspace&path=%2Fscorecards"
          className="workspace-scorecard-callout group flex flex-col gap-4 rounded-2xl border border-gold/25 bg-gold/5 p-5 transition-colors hover:border-gold/45 sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          <div className="flex items-center gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-ink">
              <Award className="size-5" />
            </span>
            <div>
              <p className="workspace-overline text-gold-ink">Latest sealed scorecard · SC-DEMO-014</p>
              <p className="mt-1 font-display font-semibold">Measured progress of +0.62 points</p>
              <p className="mt-1 text-xs text-muted-foreground">Sealed Dec 18, 2026 · 31 learners covered</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Baseline → measured</p>
              <p className="mt-1 font-mono text-sm font-semibold tabular-nums">
                2.04 <span className="text-muted-foreground">→</span> 2.66
              </p>
            </div>
            <span className="flex size-8 items-center justify-center rounded-full border border-gold/30 text-gold-ink">
              <ArrowRight className="size-4" />
            </span>
          </div>
        </a>
      </div>
    </Shell>
  );
}

/* -------------------------------------------------------------------------- */
/* Virtual Classroom                                                          */
/* -------------------------------------------------------------------------- */

const CLASSROOM_OPTIONS: readonly [string, string][] = [
  ["A", "Check the refund policy for exceptions"],
  ["B", "Approve the refund right away"],
  ["C", "Ask the customer to call back later"],
  ["D", "Close the chat without a reply"],
];

const classroomGuide: StarwoodGuideContent = {
  ...workspaceGuideFor("/classroom"),
  action: { label: "Open the learning path", to: "/learning" },
};

function ClassroomView() {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  return (
    <Shell viewName="classroom" pathname="/classroom" pageTitle="Virtual Classroom" guide={classroomGuide}>
      <div className="flex flex-col gap-5">
        <PageHead
          overline="Live practice · sample session"
          title="Virtual Classroom"
          blurb="A live room for practice with a shared board, class pulse and a dated journal."
          action={
            <button
              type="button"
              data-slot="button"
              data-variant={handRaised ? "default" : "outline"}
              aria-pressed={handRaised}
              onClick={() => setHandRaised((value) => !value)}
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm"
            >
              <Hand className="size-4" />
              {handRaised ? "Hand raised" : "Raise hand"}
            </button>
          }
        />

        <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
          <section className="workspace-panel rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-primary">
                <span className="size-1.5 animate-pulse rounded-full bg-primary" /> Live session
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                Quality check · case 01 · slide 2 of 5
              </span>
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold leading-snug sm:text-2xl">
              A customer asks for a refund without a receipt. What is the first step?
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">Host: Demo host · 24 seats · sample session</p>
            <div className="mt-5 grid gap-2" role="group" aria-label="Answer choices">
              {CLASSROOM_OPTIONS.map(([key, text]) => {
                const isSelected = selected === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelected(key);
                      setSubmitted(false);
                    }}
                    className={`sc-option flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-colors ${
                      isSelected
                        ? "border-primary bg-primary/10 font-medium"
                        : "border-border bg-background/45 hover:bg-background/80"
                    }`}
                  >
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-semibold ${
                        isSelected ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"
                      }`}
                    >
                      {key}
                    </span>
                    <span>{text}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/60 pt-4">
              <button
                type="button"
                data-slot="button"
                data-variant="default"
                disabled={!selected || submitted}
                onClick={() => setSubmitted(true)}
                className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm"
              >
                {submitted ? <CheckCircle2 className="size-4" /> : <Send className="size-4" />}
                {submitted ? "Answer saved to your journal" : "Submit answer"}
              </button>
              <span className="text-[11px] text-muted-foreground">
                {handRaised
                  ? "Your hand is raised. The host sees a quiet prompt."
                  : "Answers stay private to you and the host."}
              </span>
            </div>
          </section>

          <div className="flex flex-col gap-4">
            <section className="workspace-panel rounded-2xl p-5 sm:p-6">
              <p className="workspace-overline">Class pulse</p>
              <h2 className="mt-1 font-display text-lg font-semibold">Where the room stands</h2>
              <div className="mt-4 space-y-3.5">
                <Meter label="Responses" value={75} />
                <Meter label="Average score" value={78} />
                <Meter label="Pass rate" value={83} />
              </div>
              <p className="mt-3 text-[11px] leading-5 text-muted-foreground">
                Sample session figures. A live room updates the pulse after each answer.
              </p>
            </section>
            <section className="workspace-panel rounded-2xl p-5 sm:p-6">
              <p className="workspace-overline">Shared board</p>
              <h2 className="mt-1 font-display text-lg font-semibold">Today&rsquo;s notes</h2>
              <ul className="mt-3 space-y-2">
                {(
                  [
                    ["01", "Check the policy first", "Team A"],
                    ["02", "Name the exception", "Host"],
                    ["03", "Record the next step", "Team B"],
                  ] as const
                ).map(([n, note, by]) => (
                  <li
                    key={n}
                    className="flex items-start gap-2.5 rounded-xl border border-border/60 bg-background/45 px-3 py-2.5"
                  >
                    <span className="font-mono text-[9px] text-primary">{n}</span>
                    <span className="text-xs leading-5">
                      <strong className="block font-medium text-foreground">{note}</strong>
                      <span className="text-muted-foreground">{by}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="workspace-panel rounded-2xl p-5 sm:p-6">
              <p className="workspace-overline">In the room</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {["Demo host", "Learner A", "Learner B", "Learner C", "+ 20 more"].map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center rounded-full border border-border/70 bg-background/50 px-3 py-1.5 text-[11px]"
                  >
                    {name}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-5 text-muted-foreground">
                Sample participants only. Names are placeholders.
              </p>
            </section>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* -------------------------------------------------------------------------- */
/* Learning path                                                              */
/* -------------------------------------------------------------------------- */

const PATH_STEPS: readonly {
  n: string;
  title: string;
  state: "done" | "now" | "next" | "locked";
  detail: string;
  href: string;
}[] = [
  { n: "01", title: "Starting trace", state: "done", detail: "Five applied tasks recorded Dec 2. Baseline 2.04.", href: "/pretest" },
  { n: "02", title: "Short lesson", state: "now", detail: "Lesson 1 of 3 · 6 min · one practice drill follows.", href: "/learning" },
  { n: "03", title: "Practice drill", state: "next", detail: "Refund exceptions drill · 10 min in the classroom.", href: "/classroom" },
  { n: "04", title: "Applied task", state: "next", detail: "Record a real refund review with your coach.", href: "/activity" },
  { n: "05", title: "Sealed scorecard", state: "locked", detail: "Two named approvers sign and date your record.", href: "/scorecards" },
];

const PATH_LESSONS: readonly [title: string, kind: string, minutes: string, status: string][] = [
  ["Handling a refund request", "Lesson", "6 min", "Ready"],
  ["Refund exceptions drill", "Practice", "10 min", "Next"],
  ["Escalation handoff", "Applied task", "15 min", "Locked"],
];

function LearningPathView() {
  const current = PATH_STEPS.find((step) => step.state === "now") ?? PATH_STEPS[0];
  return (
    <Shell viewName="learning" pathname="/learning" pageTitle="Learning path">
      <div className="flex flex-col gap-5">
        <PageHead
          overline="Your learning path"
          title="Learning path"
          blurb="A clear path from your first check to a sealed scorecard."
          action={
            <a
              href="?view=workspace&path=%2Fclassroom"
              data-slot="button"
              data-variant="default"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm"
            >
              <MonitorPlay className="size-4" />Open the classroom
            </a>
          }
        />

        <div className="grid gap-4 xl:grid-cols-[1.15fr_1fr]">
          <section className="workspace-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="workspace-overline">Your path</p>
                <h2 className="mt-1 font-display text-lg font-semibold">Five steps, one measured standard</h2>
              </div>
              <span className="workspace-panel-icon">
                <GraduationCap className="size-4" />
              </span>
            </div>
            <ol className="mt-5 flex flex-col gap-2.5">
              {PATH_STEPS.map((step) => (
                <li key={step.n}>
                  <a
                    href={step.href}
                    data-state={step.state}
                    className="sc-path-step group flex items-start gap-3.5"
                    aria-current={step.state === "now" ? "step" : undefined}
                  >
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-semibold ${
                        step.state === "done"
                          ? "border-primary/40 bg-primary/10 text-primary"
                          : step.state === "now"
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border/70 text-muted-foreground"
                      }`}
                    >
                      {step.state === "done" ? (
                        <CheckCircle2 className="size-4" />
                      ) : step.state === "locked" ? (
                        <Lock className="size-4" />
                      ) : (
                        step.n
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <strong className="font-display text-sm font-semibold">{step.title}</strong>
                        <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                          {step.state === "done"
                            ? "Complete"
                            : step.state === "now"
                              ? "In progress"
                              : step.state === "locked"
                                ? "Locked"
                                : "Next"}
                        </span>
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">{step.detail}</span>
                    </span>
                    <ArrowRight className="mt-2 size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex flex-col gap-4">
            <section className="workspace-panel rounded-2xl p-5 sm:p-6">
              <p className="workspace-overline">Next up</p>
              <h2 className="mt-1 font-display text-xl font-semibold">{current.title === "Short lesson" ? "Handling a refund request" : current.title}</h2>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{current.detail}</p>
              <div className="mt-5 space-y-1.5">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium">Lesson progress</span>
                  <span className="font-mono tabular-nums text-muted-foreground">60%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[60%] rounded-full bg-primary" />
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href="?view=workspace&path=%2Fclassroom"
                  data-slot="button"
                  data-variant="default"
                  className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs"
                >
                  Practice in the classroom <ArrowRight className="size-3.5" />
                </a>
                <a
                  href="?view=workspace&path=%2Fcoach"
                  data-slot="button"
                  data-variant="outline"
                  className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs"
                >
                  Ask the Learning Coach
                </a>
              </div>
            </section>

            <Panel overline="Path lessons" title="What comes next" caption="Sample lessons for one role path." Icon={FileText}>
              <ul className="mt-5 space-y-2.5">
                {PATH_LESSONS.map(([title, kind, minutes, status]) => (
                  <li
                    key={title}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/60 bg-background/40 px-3 py-2.5"
                  >
                    <span>
                      <strong className="block text-xs font-semibold">{title}</strong>
                      <span className="text-[11px] text-muted-foreground">
                        {kind} · {minutes}
                      </span>
                    </span>
                    <span className="rounded-md border border-border bg-muted px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em]">
                      {status}
                    </span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* -------------------------------------------------------------------------- */
/* Programs                                                                   */
/* -------------------------------------------------------------------------- */

const PROGRAM_CARDS: readonly [name: string, phase: string, learners: number, progress: number][] = [
  ["Onboarding · Customer care", "Baseline", 18, 58],
  ["Field safety · Line crew", "Measured", 27, 71],
  ["Coaching · Team leads", "Sealed", 36, 95],
];

function ProgramsView({ label, blurb, action }: { label: string; blurb: string; action: string }) {
  return (
    <Shell viewName="programs" pathname="/programs" pageTitle={label}>
      <div className="flex flex-col gap-5">
        <PageHead
          overline="Workspace / Programs"
          title={label}
          blurb={blurb}
          action={<DemoActionButton label={action} />}
        />
        <div className="grid gap-3 sm:grid-cols-3">
          <Metric label="Active programs" value="3" detail="in this sample workspace" Icon={Target} />
          <Metric label="Measured progress" value="+0.62" detail="mean change since baseline" Icon={TrendingUp} accent />
          <Metric label="Sealed scorecards" value="12" detail="dated and ready to verify" Icon={FileCheck2} />
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {PROGRAM_CARDS.map(([name, phase, learners, progress]) => (
            <section key={name} className="workspace-program-card rounded-2xl border border-border/70 bg-card p-5">
              <p className="workspace-overline">Program</p>
              <h2 className="mt-1 font-display text-base font-semibold">{name}</h2>
              <p className="mt-3 text-xs text-muted-foreground">
                {phase} · {learners} learners
              </p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-2 text-right font-mono text-[10px] tabular-nums text-muted-foreground">{progress}%</p>
            </section>
          ))}
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          <Panel overline="Sample records" title="Program status at a glance" caption="Sample records for this page. No customer data." Icon={Activity}>
            <ul className="mt-5 space-y-2.5">
              {(
                [
                  ["Programs · Sample cohort A", "Recorded"],
                  ["Programs · Sample cohort B", "In review"],
                  ["Programs · Sample cohort C", "Due this week"],
                ] as const
              ).map(([item, status]) => (
                <li
                  key={item}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/60 bg-background/40 px-3 py-2.5"
                >
                  <span className="text-xs">{item}</span>
                  <span className="rounded-md border border-border bg-muted px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em]">
                    {status}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel overline="How this page helps" title="One standard, visible to the team" caption="The page reads recorded evidence and keeps the next step clear." Icon={Target}>
            <ul className="mt-5 space-y-3 text-xs leading-5 text-muted-foreground">
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                Shows the current state from dated records, not guesses.
              </li>
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                Names the owner and the next review step.
              </li>
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                Keeps learner details private while the evidence stays verifiable.
              </li>
            </ul>
            <a href="?view=workspace&path=%2Fscorecards" className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-primary">
              Open scorecards <ArrowRight className="size-3.5" />
            </a>
          </Panel>
        </div>
      </div>
    </Shell>
  );
}

/* -------------------------------------------------------------------------- */
/* Scorecards                                                                 */
/* -------------------------------------------------------------------------- */

const SCORECARDS: readonly {
  id: string;
  name: string;
  date: string;
  baseline: string;
  measured: string;
  change: string;
  status: string;
  note: string;
}[] = [
  {
    id: "SC-DEMO-014",
    name: "Customer care · Cohort A",
    date: "Dec 18, 2026",
    baseline: "2.04",
    measured: "2.66",
    change: "+0.62",
    status: "Sealed",
    note: "31 learners covered",
  },
  {
    id: "SC-DEMO-011",
    name: "Field safety · Line crew",
    date: "Nov 30, 2026",
    baseline: "2.30",
    measured: "2.71",
    change: "+0.41",
    status: "Sealed",
    note: "18 learners covered",
  },
  {
    id: "SC-DEMO-009",
    name: "Team lead coaching",
    date: "Dec 20, 2026",
    baseline: "2.15",
    measured: "—",
    change: "In review",
    status: "Awaiting review",
    note: "1 of 2 signatures",
  },
];

function ScorecardsView() {
  return (
    <Shell viewName="scorecards" pathname="/scorecards" pageTitle="Scorecards">
      <div className="flex flex-col gap-5">
        <PageHead
          overline="Evidence & scorecards"
          title="Scorecards"
          blurb="Dated, sealed records held for two different approvers."
          action={
            <a
              href="/verify"
              data-slot="button"
              data-variant="default"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm"
            >
              <ScanSearch className="size-4" />Verify a scorecard
            </a>
          }
        />
        <div className="grid gap-3 sm:grid-cols-3">
          <Metric label="Sealed scorecards" value="12" detail="dated and immutable" Icon={Award} />
          <Metric label="Measured progress" value="+0.62" detail="latest sealed record" Icon={TrendingUp} accent />
          <Metric label="Awaiting review" value="2" detail="one more signature needed" Icon={ClipboardCheck} />
        </div>

        <section className="workspace-panel rounded-2xl p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="workspace-overline">Records in this sample</p>
              <h2 className="mt-1 font-display text-lg font-semibold">Sealed and in-review scorecards</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Sample records only. No learner names or private notes are shown.
              </p>
            </div>
            <span className="workspace-panel-icon">
              <Award className="size-4" />
            </span>
          </div>
          <ul className="mt-5 flex flex-col gap-2.5">
            {SCORECARDS.map((card) => (
              <li
                key={card.id}
                className="sc-record-row flex flex-col gap-3 rounded-2xl border border-border/70 bg-card/70 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-gold/30 bg-gold/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-gold-ink">
                      {card.id}
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] ${
                        card.status === "Sealed"
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-border bg-muted text-muted-foreground"
                      }`}
                    >
                      {card.status}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold">{card.name}</h3>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {card.date} · {card.note}
                  </p>
                </div>
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="text-right">
                    <p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                      Baseline → measured
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold tabular-nums">
                      {card.baseline} <span className="text-muted-foreground">→</span> {card.measured}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-primary">{card.change}</p>
                  </div>
                  {card.status === "Sealed" ? (
                    <a
                      href="/verify"
                      className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10"
                    >
                      Verify <ArrowRight className="size-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
                      <Lock className="size-3.5" />Pending
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-4 xl:grid-cols-2">
          <Panel overline="What a sealed record holds" title="Built for two named signatures" caption="A scorecard is not final until two different approvers sign it." Icon={ShieldCheck}>
            <ul className="mt-5 space-y-3 text-xs leading-5 text-muted-foreground">
              {[
                "The fixed starting trace and its date.",
                "The practice record and the later measured task.",
                "Two different approver signatures with a review date.",
                "A verification ID anyone can check, without learner details.",
              ].map((line) => (
                <li key={line} className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  {line}
                </li>
              ))}
            </ul>
          </Panel>
          <Panel overline="Proof without private notes" title="Share the result, keep details private" caption="Verification checks the sealed record against its integrity digest." Icon={ScanSearch}>
            <p className="mt-5 text-xs leading-5 text-muted-foreground">
              A verification ID shows the date, the baseline and the measured result. It never shows learner
              names, chat messages, answers or private notes.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="/verify"
                data-slot="button"
                data-variant="default"
                className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs"
              >
                <ScanSearch className="size-3.5" />Verify a scorecard
              </a>
              <a
                href="?view=workspace&path=%2Fproof"
                data-slot="button"
                data-variant="outline"
                className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs"
              >
                Open the evidence pack
              </a>
            </div>
          </Panel>
        </div>
      </div>
    </Shell>
  );
}

/* -------------------------------------------------------------------------- */
/* Evidence & Proof                                                           */
/* -------------------------------------------------------------------------- */

const EVIDENCE_ITEMS: readonly [title: string, detail: string][] = [
  ["Written standard and source", "Source v1.4 · recorded Dec 1"],
  ["Starting trace", "Five applied tasks · recorded Dec 2"],
  ["Practice record", "Lesson and drill notes · recorded Dec 9"],
  ["Measured task", "Same five tasks · recorded Dec 17"],
  ["Two approver signatures", "Team lead and second reviewer · signed Dec 18"],
];

function ProofView() {
  return (
    <Shell viewName="proof" pathname="/proof" pageTitle="Evidence & Proof">
      <div className="flex flex-col gap-5">
        <PageHead
          overline="Evidence & proof center"
          title="Evidence & Proof"
          blurb="Every claim traces to a dated record. Share the proof, never private learner notes."
          action={
            <a
              href="?view=workspace&path=%2Fcredentials"
              data-slot="button"
              data-variant="default"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm"
            >
              <Award className="size-4" />Open credentials
            </a>
          }
        />

        <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
          <section className="workspace-panel rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="workspace-overline">Evidence pack · SC-DEMO-014</p>
                <h2 className="mt-1 font-display text-lg font-semibold">Customer care · Cohort A</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  One pack holds every dated record behind the claim.
                </p>
              </div>
              <span className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-primary">
                Sample pack
              </span>
            </div>
            <ol className="mt-5 flex flex-col gap-2.5">
              {EVIDENCE_ITEMS.map(([title, detail], index) => (
                <li
                  key={title}
                  className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/40 px-3.5 py-3"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-mono text-[10px] font-semibold text-primary">
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <strong className="block text-xs font-semibold">{title}</strong>
                    <span className="text-[11px] text-muted-foreground">{detail}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.1em] text-primary">
                    <CheckCircle2 className="size-3.5" />Recorded
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex flex-col gap-4">
            <section className="workspace-panel rounded-2xl p-5 sm:p-6">
              <p className="workspace-overline">Share proof safely</p>
              <h2 className="mt-1 font-display text-lg font-semibold">Verification ID</h2>
              <div className="mt-4 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-center">
                <span className="font-mono text-lg font-semibold tracking-[0.14em] text-gold-ink">PX-DEMO-0142</span>
              </div>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                A verification ID shows the date, baseline, measured result and signatures. It never shows
                learner names, answers or private notes.
              </p>
              <a
                href="/verify"
                data-slot="button"
                data-variant="default"
                className="mt-4 inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs"
              >
                <ScanSearch className="size-3.5" />Verify a scorecard
              </a>
            </section>
            <section className="workspace-panel rounded-2xl p-5 sm:p-6">
              <p className="workspace-overline">What stays private</p>
              <ul className="mt-4 space-y-2.5 text-xs leading-5 text-muted-foreground">
                {["Private learner notes", "Chat messages and practice answers", "Individual learner records"].map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <Lock className="mt-0.5 size-3.5 shrink-0 text-gold-ink" />
                    {line}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* -------------------------------------------------------------------------- */
/* Generic customer workspace page                                            */
/* -------------------------------------------------------------------------- */

function GenericWorkspacePage({
  path,
  label,
  blurb,
  action,
}: {
  path: string;
  label: string;
  blurb: string;
  action: string;
}) {
  const index = Math.max(0, workspacePages.findIndex(([item]) => item === path));
  return (
    <Shell viewName={path.split("/")[1] || "workspace"} pathname={path} pageTitle={label}>
      <div className="flex flex-col gap-5">
        <PageHead
          overline={`Workspace / ${label}`}
          title={label}
          blurb={blurb}
          action={<DemoActionButton label={action} />}
        />

        <div className="grid gap-3 sm:grid-cols-3">
          <Metric label="Sample records" value={String(12 + index * 3)} detail="in this sample view" Icon={FileText} />
          <Metric label="Evidence complete" value={`${60 + (index % 18) * 2}%`} detail="of current records" Icon={CheckCircle2} />
          <Metric label="Reviewer queue" value={String((index % 4) + 1)} detail="next 7 days" Icon={ClipboardCheck} accent />
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <Panel overline="Sample records" title={`${label} at a glance`} caption="Sample records for this page. No customer data." Icon={Activity}>
            <ul className="mt-5 space-y-2.5">
              {(
                [
                  [`${label} · Sample cohort A`, "Recorded"],
                  [`${label} · Sample cohort B`, "In review"],
                  [`${label} · Sample cohort C`, "Due this week"],
                ] as const
              ).map(([item, status]) => (
                <li
                  key={item}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/60 bg-background/40 px-3 py-2.5"
                >
                  <span className="text-xs">{item}</span>
                  <span className="rounded-md border border-border bg-muted px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em]">
                    {status}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel overline="How this page helps" title="One standard, visible to the team" caption="The page reads recorded evidence and keeps the next step clear." Icon={Target}>
            <ul className="mt-5 space-y-3 text-xs leading-5 text-muted-foreground">
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                Shows the current state from dated records, not guesses.
              </li>
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                Names the owner and the next review step.
              </li>
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                Keeps learner details private while the evidence stays verifiable.
              </li>
            </ul>
            <a href="?view=workspace&path=%2Fprograms" className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-primary">
              Open the program portfolio <ArrowRight className="size-3.5" />
            </a>
          </Panel>
        </div>
      </div>
    </Shell>
  );
}

function WorkspacePageMock() {
  const params = query();
  const pathname = params.get("path") ?? "/programs";
  const page = workspacePages.find(([path]) => path === pathname) ?? workspacePages[4];
  const [path, label, blurb, action] = page;
  if (path === "/classroom") return <ClassroomView />;
  if (path === "/learning") return <LearningPathView />;
  if (path === "/programs") return <ProgramsView label={label} blurb={blurb} action={action} />;
  if (path === "/scorecards") return <ScorecardsView />;
  if (path === "/proof") return <ProofView />;
  return <GenericWorkspacePage path={path} label={label} blurb={blurb} action={action} />;
}

/* -------------------------------------------------------------------------- */
/* Public entry pages                                                         */
/* -------------------------------------------------------------------------- */

const publicPages = [
  ["auth", "Sign in"],
  ["verify", "Verify a scorecard"],
  ["notFound", "Page not found"],
  ["guest", "Guest workspace"],
] as const;

type PublicPageKey = (typeof publicPages)[number][0];

function PublicHeader() {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4 sm:px-4">
      <a href="?view=landing" className="flex items-center gap-2.5" aria-label="Pyxis — World of Workers home">
        <BrandMark size={30} />
        <span className="font-display text-sm font-bold tracking-[0.22em] text-[var(--sw-ink)]">Pyxis</span>
      </a>
      <a
        href="?view=landing"
        className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to home
      </a>
    </header>
  );
}

const SAMPLE_VERIFY_CODES: Readonly<Record<string, string>> = {
  "SC-DEMO-014": "SC-DEMO-014",
  "SC-DEMO-011": "SC-DEMO-011",
  "SC-DEMO-009": "SC-DEMO-009",
  "PX-DEMO-0142": "SC-DEMO-014",
};
const SEALED_SAMPLE_CODES = Object.entries(SAMPLE_VERIFY_CODES)
  .filter(([, recordId]) => SCORECARDS.some((item) => item.id === recordId && item.status === "Sealed"))
  .map(([code]) => code);
const SAMPLE_VERIFY_HELP =
  SEALED_SAMPLE_CODES.length > 1
    ? `${SEALED_SAMPLE_CODES.slice(0, -1).join(", ")} or ${SEALED_SAMPLE_CODES[SEALED_SAMPLE_CODES.length - 1]}`
    : (SEALED_SAMPLE_CODES[0] ?? "");

type VerifyOutcome =
  | { kind: "empty" }
  | { kind: "missing"; code: string }
  | { kind: "pending"; card: (typeof SCORECARDS)[number] }
  | { kind: "match"; card: (typeof SCORECARDS)[number]; code: string };

function DemoSignInForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <form
      className="mt-6 space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div>
        <label htmlFor="demo-email" className="text-xs font-medium">
          Work email
        </label>
        <input
          id="demo-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setSent(false);
          }}
          placeholder="you@company.com"
          className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
        />
      </div>
      <button type="submit" data-slot="button" data-variant="default" className="h-10 w-full rounded-md text-sm font-medium">
        Send sign-in code
      </button>
      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={
          sent
            ? "rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs leading-5 text-foreground"
            : "sr-only"
        }
      >
        {sent ? "This is a read-only demo. Open the guest sample workspace to look around." : ""}
      </p>
      <a
        href="?view=public&page=guest"
        className="block text-center text-xs text-primary underline-offset-2 hover:underline"
      >
        Open the guest sample workspace
      </a>
    </form>
  );
}

function DemoVerifyForm() {
  const [code, setCode] = useState("");
  const [outcome, setOutcome] = useState<VerifyOutcome | null>(null);
  const errorId = outcome?.kind === "empty" || outcome?.kind === "missing" ? "verify-demo-error" : undefined;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      setOutcome({ kind: "empty" });
      return;
    }
    const recordId = SAMPLE_VERIFY_CODES[normalized];
    const card = SCORECARDS.find((item) => item.id === recordId);
    if (!card) {
      setOutcome({ kind: "missing", code: normalized });
      return;
    }
    setOutcome(card.status === "Sealed" ? { kind: "match", card, code: normalized } : { kind: "pending", card });
  }

  return (
    <>
      <form className="mt-6 flex flex-col gap-2 sm:flex-row" onSubmit={handleSubmit}>
        <input
          aria-label="Scorecard code"
          aria-invalid={errorId ? true : undefined}
          aria-describedby={errorId ? `verify-demo-help ${errorId}` : "verify-demo-help"}
          placeholder="e.g. SC-DEMO-014"
          autoComplete="off"
          spellCheck={false}
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            if (outcome) setOutcome(null);
          }}
          className="h-11 min-w-0 flex-1 rounded-md border border-input bg-background px-3 font-mono text-sm tracking-[0.12em]"
        />
        <button type="submit" data-slot="button" data-variant="default" className="h-11 rounded-md px-4 text-sm font-medium">
          Verify
        </button>
      </form>
      <p id="verify-demo-help" className="mt-2 text-[11px] leading-5 text-muted-foreground">
        Demo sample codes: {SAMPLE_VERIFY_HELP}.
      </p>
      {outcome?.kind === "empty" || outcome?.kind === "missing" ? (
        <p
          id="verify-demo-error"
          role="alert"
          className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive"
        >
          {outcome.kind === "empty"
            ? "Enter a scorecard code."
            : `No sealed sample scorecard matches ${outcome.code}. Try ${SAMPLE_VERIFY_HELP}.`}
        </p>
      ) : null}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={outcome?.kind === "match" || outcome?.kind === "pending" ? "mt-4" : "sr-only"}
      >
        {outcome?.kind === "pending" ? (
          <p className="rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs leading-5 text-muted-foreground">
            {outcome.card.id} is awaiting review and is not sealed yet. This demo verifies sealed sample records only.
          </p>
        ) : null}
        {outcome?.kind === "match" ? (
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                Sample sealed record
              </span>
              <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-primary">
                Verified · sample
              </span>
            </div>
            <h2 className="mt-2 font-display text-lg font-semibold">
              {outcome.card.id} · {outcome.card.name}
            </h2>
            {outcome.code !== outcome.card.id ? (
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Matched from {outcome.code}
              </p>
            ) : null}
            <p className="mt-1 text-xs text-muted-foreground">
              {outcome.card.date} · {outcome.card.note}
            </p>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Baseline</dt>
                <dd className="mt-1 font-mono font-semibold tabular-nums">{outcome.card.baseline}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Measured</dt>
                <dd className="mt-1 font-mono font-semibold tabular-nums">{outcome.card.measured}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Change</dt>
                <dd className="mt-1 font-mono font-semibold tabular-nums text-primary">{outcome.card.change}</dd>
              </div>
            </dl>
            <p className="mt-3 border-t border-border/50 pt-3 text-[11px] leading-5 text-muted-foreground">
              Illustrative sample record only. This public demo does not connect to a live workspace.
            </p>
          </div>
        ) : null}
      </div>
    </>
  );
}

function PublicPageMock() {
  const page = (publicPages.find(([key]) => key === query().get("page"))?.[0] ?? "auth") as PublicPageKey;

  if (page === "auth") {
    return (
      <div className="starwood-page starwood-page--paper starwood-auth relative flex min-h-screen flex-col overflow-hidden">
        <StarwoodSky tone="paper" variant="page" className="starwood-page__sky" />
        <PublicHeader />
        <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
          <div className="grid w-full max-w-4xl items-center gap-10 lg:grid-cols-[1fr_400px]">
            <div className="hidden lg:block">
              <div className="starwood-auth__promise">
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
                  Workforce development, measured.
                </span>
                <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight">
                  One workspace.
                  <br />
                  Every program, proven.
                </h1>
                <ul className="mt-8 space-y-4">
                  {[
                    ["01", "Record the pre-training behavior baseline"],
                    ["02", "Practice and re-measure the same workers"],
                    ["03", "Seal and export a dated, verifiable scorecard"],
                  ].map(([n, t]) => (
                    <li key={n} className="flex items-center gap-4">
                      <span className="flex size-9 items-center justify-center rounded-md border border-primary/30 bg-primary/10 font-mono text-xs text-primary">
                        {n}
                      </span>
                      <span className="text-sm text-muted-foreground">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5">
                <StarwoodPublicGuide page="auth" className="sw-guide--auth" />
              </div>
            </div>
            <div className="w-full max-w-[400px] justify-self-center">
              <div className="starwood-auth__card card-tech corner-tick relative rounded-xl p-6 sm:p-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">Pyxis workspace</span>
                <h2 className="mt-3 font-display text-2xl font-semibold">Sign in to your workspace</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Use the email code from your company admin, or join a guest sample workspace.
                </p>
                <DemoSignInForm />
                <p className="mt-6 border-t border-border/50 pt-4 text-[11px] leading-5 text-muted-foreground">
                  No default or shared password. This demo form does not send a code.
                </p>
              </div>
              <div className="mt-4 lg:hidden">
                <StarwoodPublicGuide page="auth" className="sw-guide--auth" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (page === "verify") {
    return (
      <div className="starwood-page starwood-page--paper starwood-verify relative flex min-h-screen flex-col overflow-hidden">
        <StarwoodSky tone="paper" variant="page" className="starwood-page__sky" />
        <PublicHeader />
        <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-12">
          <div className="starwood-verify__card card-tech corner-tick rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <ScanSearch className="size-4 text-primary" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Public verification · no account needed
              </span>
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">Verify a scorecard</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Enter a sample scorecard code. This public demo matches sample codes only and does not connect to a
              live workspace.
            </p>
            <DemoVerifyForm />
            <p className="mt-6 border-t border-border/50 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Share only the Verification ID, never learner details.
            </p>
          </div>
          <div className="mt-5">
            <StarwoodPublicGuide page="verify" />
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            <FileCheck2 className="size-3.5" />
            Scorecards are immutable once sealed
          </div>
        </main>
      </div>
    );
  }

  if (page === "notFound") {
    return (
      <div className="starwood-page starwood-page--paper starwood-404 relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-10">
        <StarwoodSky tone="paper" variant="page" className="starwood-page__sky" />
        <div className="starwood-404__panel relative z-10 text-center">
          <a href="?view=landing" aria-label="Pyxis — World of Workers home" className="inline-flex">
            <BrandMark size={44} />
          </a>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-primary">Signal lost</p>
          <h1 className="mt-3 font-display text-6xl font-bold tracking-tight">404</h1>
          <p className="mt-3 text-muted-foreground">This route isn&rsquo;t on the scorecard.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="?view=landing"
              data-slot="button"
              data-variant="default"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium"
            >
              <ArrowLeft className="size-4" />
              Back to home
            </a>
            <a
              href="?view=dashboard"
              data-slot="button"
              data-variant="outline"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium"
            >
              Open dashboard
            </a>
            <a
              href="?view=public&page=verify"
              data-slot="button"
              data-variant="outline"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium"
            >
              <ScanSearch className="size-4" />
              Verify a scorecard
            </a>
          </div>
        </div>
        <div className="relative z-10 mt-8 w-full max-w-3xl">
          <StarwoodPublicGuide page="notFound" />
        </div>
      </div>
    );
  }

  return (
    <div className="starwood-page starwood-page--paper relative flex min-h-screen flex-col overflow-hidden">
      <StarwoodSky tone="paper" variant="page" className="starwood-page__sky" />
      <PublicHeader />
      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-4 py-10">
        <div className="starwood-gate rounded-3xl border border-border p-6 sm:p-9">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
            Guest workspace · sample data only
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">
            See how people, practice and proof fit together.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            This read-only sample workspace shows a live classroom, a learning path and the scorecard evidence
            they produce. It never shows customer records.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {(
              [
                ["Virtual classroom", "Quality check · case 01", MonitorPlay, "?view=workspace&path=%2Fclassroom"],
                ["Learning path", "From baseline to sealed proof", GraduationCap, "?view=workspace&path=%2Flearning"],
                ["Scorecards", "12 dated records", Award, "?view=workspace&path=%2Fscorecards"],
              ] as const
            ).map(([title, detail, Icon, href]) => (
              <a
                key={title}
                href={href}
                className="group rounded-2xl border border-border bg-card/90 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/35"
              >
                <Icon className="size-4 text-primary" />
                <p className="mt-3 text-sm font-semibold">{title}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{detail}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-primary">
                  Open <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
          <div className="mt-6">
            <StarwoodPublicGuide page="guest" />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href="?view=dashboard"
              data-slot="button"
              data-variant="default"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium"
            >
              Open the dashboard <ArrowRight className="size-4" />
            </a>
            <a
              href="?view=landing"
              data-slot="button"
              data-variant="outline"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium"
            >
              <ArrowLeft className="size-4" />Back to home
            </a>
            <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              Sample data only
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* App                                                                        */
/* -------------------------------------------------------------------------- */

/* Real public links use clean app paths such as /guest, /wild-workers,
   /dashboard, /classroom and /verify. This showcase keeps every page on the
   /platform/ index, so it maps each clean path to its showcase view with the
   same shared route table the demo Worker uses. In-page hash links such as
   #demo and #platform keep their normal scroll behaviour, and the prebuilt
   /agent-catalog.html page opens as its own static page. */

document.addEventListener(
  "click",
  (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!anchor || anchor.hasAttribute("download")) return;
    if (anchor.target && anchor.target !== "_self") return;
    const url = new URL(anchor.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/fonts/") || url.pathname.startsWith("/audio/") || url.pathname.startsWith("/api/")) return;
    if (
      url.pathname === "/agent-catalog.html" ||
      url.pathname === "/agent-catalog" ||
      url.pathname === "/platform/agent-catalog.html" ||
      url.pathname === "/platform/agent-catalog"
    ) {
      return;
    }

    // Hash-only links on the current page, such as #demo or #platform, scroll normally.
    if (url.hash && url.pathname === location.pathname && url.search === location.search) return;

    // Links that already point at a showcase URL keep their normal navigation.
    if (url.pathname === "/platform" || url.pathname === "/platform/") {
      if (url.search || !url.hash) return;
      // "/platform/#platform" lands on the showcase landing page section.
      event.preventDefault();
      event.stopPropagation();
      if (view === "landing") {
        document.getElementById(url.hash.slice(1))?.scrollIntoView({ block: "start" });
      } else {
        location.assign(`?view=landing${url.hash}`);
      }
      return;
    }
    if (url.pathname.startsWith("/platform/")) {
      const inner = url.pathname.slice("/platform".length);
      if (!inner || inner === "/index.html") return;
      // A clean path under /platform/ (for example /platform/classroom) maps like the Worker.
      event.preventDefault();
      event.stopPropagation();
      location.assign(showcaseQueryFor(inner) + url.hash);
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    if (url.pathname === "/" || url.pathname === "/index.html") {
      if (!url.hash && view === "landing") {
        history.replaceState(null, "", location.pathname + location.search);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      location.assign(`?view=landing${url.hash}`);
      return;
    }
    if (url.pathname === "/guest") {
      const tour = guestTourQueryFor(url.searchParams.get("tour") ?? "");
      location.assign(tour ?? showcaseQueryFor("/guest"));
      return;
    }
    location.assign(showcaseQueryFor(url.pathname) + url.hash);
  },
  true,
);

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    {view === "landing" ? (
      <Landing />
    ) : view === "wildworkers" ? (
      <WildWorkers />
    ) : (
      <>
        <PreviewNav />
        {view === "workspace" ? <WorkspacePageMock /> : view === "public" ? <PublicPageMock /> : <Dashboard />}
      </>
    )}
  </BrowserRouter>,
);
