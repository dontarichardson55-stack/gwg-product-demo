/* Static showcase for the Starwood platform theme and Wild Worker guides.
   It mirrors the real AppShell, Dashboard, OwnerConsole, workspace, backend
   and public entry pages so every surface can be inspected without a Convex
   deployment. It is also built to /platform/ on the public product demo. */
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { StarwoodSky } from "../src/components/gwg/StarwoodSky";
import {
  StarwoodGuideDock,
  StarwoodGuideRail,
  StarwoodPageGuide,
  StarwoodPublicGuide,
} from "../src/components/gwg/StarwoodGuides";
import { PyxisPortrait } from "../src/components/gwg/PyxisPortraits";
import { DASHBOARD_CREW, ownerGuideFor } from "../src/data/starwoodGuides";
import {
  Activity, AlertTriangle, ArrowLeft, ArrowRight, Award, Bell, Bot, Building2,
  CheckCircle2, ClipboardCheck, CreditCard, FileCheck2, FileText, FlaskConical,
  Gauge, GitBranch, GraduationCap, History, KeyRound, LayoutDashboard, LogOut,
  Map as MapIcon, Menu, Palette, Plus, Radar, Scale, ScanSearch, Search, Settings,
  ShieldCheck, Sparkles, Target, TrendingUp, User, UserPlus, Users,
} from "lucide-react";
import "../src/index.css";
import "../src/gwg-starwood.css";

const query = () => new URLSearchParams(location.search);
const view = query().get("view") ?? "dashboard";

function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-[10px] font-display font-bold"
      style={{ width: size, height: size, background: "#102b2a", color: "#efbf3e", fontSize: size * 0.52 }}
    >
      P
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Demo switcher                                                              */
/* -------------------------------------------------------------------------- */

const primaryViews = [
  ["dashboard", "Dashboard dock", "?view=dashboard"],
  ["workspace", "Workspace", "?view=workspace&path=%2Fprograms"],
  ["owner", "Owner console", "?view=owner&tab=overview"],
  ["backend", "Backend rails", "?view=backend&path=%2Fadmin%2Fengineering%2Ffinops"],
  ["public", "Public pages", "?view=public&page=auth"],
] as const;

function PreviewNav() {
  const params = query();
  const activeView = view === "page" ? "workspace" : view;
  const workspacePath = params.get("path") ?? "/programs";
  const publicPage = params.get("page") ?? "auth";
  const workspaceChips = workspacePages.map(([path, label]) => [label, `?view=workspace&path=${encodeURIComponent(path)}`] as const);
  const publicChips = [
    ["Sign in", "auth"], ["Verify a scorecard", "verify"], ["Page not found", "notFound"],
    ["Owner sign-in", "ownerSignIn"], ["Guest workspace", "guest"],
  ] as const;
  const primary = (active: boolean) =>
    `inline-flex shrink-0 items-center rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors ${active ? "border-[#efbf3e] bg-[#efbf3e] text-[#102b2a]" : "border-white/15 bg-white/5 text-[#efe9d9] hover:bg-white/10"}`;
  const chip = (active: boolean) =>
    `inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[10px] transition-colors ${active ? "border-[#efbf3e]/50 bg-[#efbf3e]/15 font-semibold text-[#efbf3e]" : "border-white/10 text-white/60 hover:text-white"}`;
  return (
    <header className="border-b border-[#efbf3e]/25 bg-[#0c2425] text-[#f4efe2]" data-testid="demo-nav">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6">
        <a href="?view=dashboard" className="flex items-center gap-2.5" aria-label="Pyxis platform demo home">
          <BrandMark size={26} />
          <span>
            <span className="block font-display text-sm font-semibold tracking-[0.12em]">Pyxis · Platform demo</span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">Starwood theme · Wild Worker guides</span>
          </span>
        </a>
        <nav aria-label="Demo sections" className="order-3 flex w-full flex-wrap items-center gap-1.5 lg:order-none lg:ml-auto lg:w-auto">
          {primaryViews.map(([key, label, href]) => (
            <a key={key} href={href} aria-current={activeView === key ? "page" : undefined} className={primary(activeView === key)}>{label}</a>
          ))}
        </nav>
      </div>
      {activeView === "workspace" ? (
        <div className="flex gap-1.5 overflow-x-auto border-t border-white/10 px-4 py-2 sm:px-6" aria-label="Workspace pages">
          {workspaceChips.map(([label, href]) => {
            const path = new URL(href, location.origin).searchParams.get("path");
            return <a key={label} href={href} aria-current={path === workspacePath ? "page" : undefined} className={chip(path === workspacePath)}>{label}</a>;
          })}
        </div>
      ) : activeView === "public" ? (
        <div className="flex gap-1.5 overflow-x-auto border-t border-white/10 px-4 py-2 sm:px-6" aria-label="Public pages">
          {publicChips.map(([label, key]) => (
            <a key={key} href={`?view=public&page=${key}`} aria-current={publicPage === key ? "page" : undefined} className={chip(publicPage === key)}>{label}</a>
          ))}
        </div>
      ) : null}
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/* Workspace shell and dashboard                                              */
/* -------------------------------------------------------------------------- */

const workspacePages = [
  ["/profile", "Profile", "Your role path, starting trace and next measured step.", "Set a goal"],
  ["/learning", "Learning", "Short lessons, practice drills and applied tasks built from your written standard.", "Open lesson"],
  ["/coach", "Learning Coach", "A coaching guide that reads your record and asks the next useful question.", "Start a session"],
  ["/programs", "Programs", "Each program moves from a fixed start to dated evidence.", "New program"],
  ["/scorecards", "Scorecards", "Dated, sealed records held for two different approvers.", "Open scorecards"],
  ["/workforce-intelligence", "Workforce Intel", "Recorded evidence shows where skills grow and where gaps stay open.", "Open report"],
  ["/workforce-map", "Workforce Map", "People and agents on one read-only map, with every handoff named.", "Open map"],
  ["/my-workers", "My Workers", "Name your Wild Worker, choose its look and sound, and keep its job clear.", "Build a worker"],
  ["/team", "Team", "Roster, roles, assignments and the evidence each team member holds.", "Manage team"],
  ["/activity", "Activity", "A dated feed of reviews, observations and completed practice.", "Open activity"],
  ["/compare-learning", "Compare", "Compare cohorts on the same measured standard without pooling guesses.", "Compare cohorts"],
  ["/admin/integrations", "Integrations", "Connected services show what is recorded and what is still unknown.", "Open connections"],
  ["/instruments", "Instruments", "Survey instruments and rubrics, with recorded reliability evidence.", "Open instruments"],
  ["/compliance", "Compliance", "Policy evidence lines up with dates, owners and review decisions.", "Open compliance"],
  ["/evaluation", "Evaluation", "Curriculum and assessment quality checks with named reviewers.", "Open evaluation"],
  ["/pretest", "Pretest", "A fixed starting check so every later score compares like with like.", "Open pretest"],
  ["/credentials", "Credentials", "Sealed scorecards and verification IDs ready to share.", "Open credentials"],
  ["/proof", "Proof Center", "Evidence-backed due diligence without learner-level exposure.", "Open proof center"],
  ["/admin", "Admin", "Company roles, approvals and workspace settings stay separate and dated.", "Open admin"],
] as const;

function NavItem({ label, step, active, Icon, href }: { label: string; step: string; active?: boolean; Icon: typeof Target; href: string }) {
  return (
    <a
      href={href}
      aria-current={active ? "page" : undefined}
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

const sidebarWorkspace = [
  ["Dashboard", "01", LayoutDashboard, "?view=dashboard", ""],
  ["Profile", "02", User, "?view=workspace&path=%2Fprofile", "/profile"],
  ["Learning", "03", GraduationCap, "?view=workspace&path=%2Flearning", "/learning"],
  ["Learning Coach", "04", Bot, "?view=workspace&path=%2Fcoach", "/coach"],
  ["Programs", "05", Target, "?view=workspace&path=%2Fprograms", "/programs"],
  ["Scorecards", "06", Award, "?view=workspace&path=%2Fscorecards", "/scorecards"],
  ["Workforce Intel", "07", Radar, "?view=workspace&path=%2Fworkforce-intelligence", "/workforce-intelligence"],
  ["Workforce Map", "WM", MapIcon, "?view=workspace&path=%2Fworkforce-map", "/workforce-map"],
  ["My Workers", "MW", Palette, "?view=workspace&path=%2Fmy-workers", "/my-workers"],
  ["Team", "08", Users, "?view=workspace&path=%2Fteam", "/team"],
  ["Activity", "09", Activity, "?view=workspace&path=%2Factivity", "/activity"],
  ["Compare", "10", Scale, "?view=workspace&path=%2Fcompare-learning", "/compare-learning"],
] as const;

const sidebarPlatform = [
  ["Integrations", "P1", "?view=workspace&path=%2Fadmin%2Fintegrations", "/admin/integrations"],
  ["Instruments", "P2", "?view=workspace&path=%2Finstruments", "/instruments"],
  ["Compliance", "P3", "?view=workspace&path=%2Fcompliance", "/compliance"],
  ["Evaluation", "P4", "?view=workspace&path=%2Fevaluation", "/evaluation"],
  ["Pretest", "P5", "?view=workspace&path=%2Fpretest", "/pretest"],
  ["Credentials", "P6", "?view=workspace&path=%2Fcredentials", "/credentials"],
  ["Proof Center", "P7", "?view=workspace&path=%2Fproof", "/proof"],
] as const;

const sidebarAdmin = [
  ["Admin", "A0", "?view=workspace&path=%2Fadmin", "/admin"],
  ["Owner console", "A4", "?view=owner&tab=overview", "owner"],
  ["Engineering", "A5", "?view=backend&path=%2Fadmin%2Fengineering", "backend"],
] as const;

function NavLinks({ activePath, backend }: { activePath?: string; backend?: boolean }) {
  return (
    <nav className="workspace-nav flex flex-col gap-1">
      <p className="workspace-nav-label mb-1 px-3 pt-2">Your workspace</p>
      {sidebarWorkspace.map(([label, step, Icon, href, match]) => (
        <NavItem key={label} label={label} step={step} Icon={Icon} href={href} active={!backend && (match === "" ? activePath === "dashboard" : activePath === match)} />
      ))}
      <p className="workspace-nav-label mb-1 mt-5 border-t border-border/50 px-3 pt-4">Platform</p>
      {sidebarPlatform.map(([label, step, href, match]) => (
        <NavItem key={label} label={label} step={step} Icon={ShieldCheck} href={href} active={!backend && activePath === match} />
      ))}
      <p className="workspace-nav-label mb-1 mt-5 border-t border-border/50 px-3 pt-4">Administration</p>
      {sidebarAdmin.map(([label, step, href, match]) => (
        <NavItem key={label} label={label} step={step} Icon={Settings} href={href} active={backend ? match === "backend" : activePath === match} />
      ))}
    </nav>
  );
}

function Shell({ children, viewName, pathname, pageTitle = "Overview" }: { children: React.ReactNode; viewName: string; pathname?: string; pageTitle?: string }) {
  const dashboard = viewName === "dashboard";
  return (
    <div className="gwg-workspace-v2 min-h-screen bg-background" data-workspace-view={viewName}>
      <StarwoodSky tone="paper" variant="page" className="workspace-canopy" />
      <header className="workspace-topbar sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="workspace-topbar__inner mx-auto flex h-14 w-full max-w-7xl items-center gap-3 px-4">
          <button data-slot="button" data-variant="ghost" className="hidden size-9 items-center justify-center lg:hidden"><Menu className="size-5" /></button>
          <a href="?view=dashboard" className="workspace-brand flex items-center gap-2">
            <BrandMark />
            <span className="font-display text-[15px] font-semibold tracking-[0.16em]">Pyxis</span>
            <span className="workspace-brand__star" aria-hidden="true" />
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground sm:inline">Workforce development, measured.</span>
          </a>
          <div className="ml-auto flex items-center gap-2">
            <div className="workspace-identity hidden items-center gap-2 rounded-full border border-border/70 bg-card px-3.5 py-2 md:flex">
              <span className="inline-block size-2 rounded-full bg-gold" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">ada@northpine.co</span>
            </div>
            <button className="relative rounded-md p-2 text-muted-foreground" aria-label="Notifications"><Bell className="size-4" /></button>
            <button data-slot="button" data-variant="ghost" className="gap-2 px-3 py-2 text-sm"><LogOut className="size-4" /><span className="hidden sm:inline">Sign out</span></button>
            <div className="workspace-avatar flex size-8 items-center justify-center rounded-full border border-gold/50 bg-gold/15 font-mono text-[10px] font-bold text-gold-ink">AO</div>
          </div>
        </div>
      </header>
      <div className="relative z-10 mx-auto flex w-full max-w-[90rem] gap-5 px-4 py-5 xl:gap-7 xl:px-6">
        <aside className="workspace-sidebar hidden w-60 shrink-0 lg:block">
          <div className="workspace-sidebar__panel sticky top-20">
            <div className="workspace-sidebar__head mb-3 px-3 pt-1">
              <p className="workspace-sidebar__eyebrow font-mono text-[9px] uppercase tracking-[0.22em]">Workspace</p>
              <p className="workspace-sidebar__user mt-1 truncate text-sm font-semibold">Ada Okafor</p>
            </div>
            <NavLinks activePath={dashboard ? "dashboard" : pathname} backend={false} />
            <div className="workspace-method card-tech mt-5 rounded-2xl p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em]">Method</p>
              <p className="mt-2 text-xs leading-5">Baseline → train → measure → seal. Scorecards are dated, immutable and verifiable by code.</p>
            </div>
          </div>
        </aside>
        <main className="workspace-main min-w-0 flex-1">
          <div className="workspace-breadcrumb mb-4 hidden items-center justify-between border-b border-border/60 pb-3 sm:flex">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="workspace-crumb-root">Workspace</span><span className="text-border">/</span>
              <span className="font-medium capitalize text-foreground">{pageTitle}</span>
            </div>
            <span className="workspace-breadcrumb__motto font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">Measure · Prove · Improve</span>
          </div>
          {pathname && <StarwoodPageGuide pathname={pathname} className="workspace-guide" />}
          <div className="workspace-page">{children}</div>
        </main>
      </div>
    </div>
  );
}

function Metric({ label, value, detail, Icon, accent }: { label: string; value: string; detail: string; Icon: typeof Target; accent?: boolean }) {
  return (
    <div className={`workspace-metric ${accent ? "workspace-metric-accent" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="workspace-overline">{label}</p>
          <p className="mt-3 font-display text-2xl font-semibold tracking-tight tabular-nums sm:text-[1.8rem]">{value}</p>
        </div>
        <span className="workspace-metric-icon"><Icon className="size-[18px]" /></span>
      </div>
      <p className="mt-2 text-[11px] leading-5 text-muted-foreground">{detail}</p>
    </div>
  );
}

function Stat({ label, value, sub, icon }: { label: string; value: number; sub: string; icon: React.ReactNode }) {
  return (
    <div className="workspace-stat card-tech corner-tick relative rounded-xl p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="workspace-overline">{label}</p>
        <span className="workspace-metric-icon size-8 rounded-[10px]">{icon}</span>
      </div>
      <p className="mt-3 font-display text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
      <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{sub}</p>
    </div>
  );
}

function Panel({ overline, title, caption, Icon, children }: { overline: string; title: string; caption: string; Icon: typeof Target; children: React.ReactNode }) {
  return (
    <div className="workspace-panel rounded-2xl p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="workspace-overline">{overline}</p>
          <h2 className="mt-1 font-display text-lg font-semibold">{title}</h2>
          <p className="mt-1 text-xs text-muted-foreground">{caption}</p>
        </div>
        <span className="workspace-panel-icon"><Icon className="size-4" /></span>
      </div>
      {children}
    </div>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3 text-xs"><span className="font-medium">{label}</span><span className="font-mono tabular-nums text-muted-foreground">{value}%</span></div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${value}%` }} /></div>
    </div>
  );
}

function Dashboard() {
  return (
    <Shell viewName="dashboard" pageTitle="Overview">
      <div className="dashboard-page flex flex-col gap-6 lg:gap-7">
        <section className="dashboard-welcome relative overflow-hidden rounded-2xl px-5 py-6 text-white sm:px-8 sm:py-9">
          <StarwoodSky tone="night" variant="band" className="dashboard-welcome__sky" />
          <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="workspace-welcome-eyebrow"><span className="size-1.5 rounded-full bg-gold" /> LEARNING WORKSPACE</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">NP-2026</span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Welcome back, Ada.</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/70 sm:text-[15px]">
                Your learning journey, measured over time. See where programs stand and what evidence is taking shape.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-[10px] text-white/65">
                {["Starting trace", "Practice", "Spaced retrieval", "Dated evidence"].map((stage, index) => (
                  <span key={stage} className="flex items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-1 ${index === 0 ? "border-gold/50 bg-gold/10 text-gold" : "border-white/15 bg-white/5"}`}>{stage}</span>
                    {index < 3 && <span className="text-white/30">·</span>}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button data-slot="button" data-variant="outline" className="inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm"><FlaskConical className="size-4" />Load demo data</button>
              <button data-slot="button" data-variant="default" className="dashboard-welcome__cta inline-flex items-center gap-2 px-4 py-2 text-sm"><Plus className="size-4" />New program</button>
            </div>
          </div>
          <div className="dashboard-welcome-index absolute bottom-4 right-6 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 xl:block">Pyxis · MEASURE / PROVE / IMPROVE</div>
        </section>

        <div className="dashboard-guest-note flex flex-col gap-3 rounded-xl border border-primary/25 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <p className="workspace-overline text-primary">Guest preview · read only</p>
            <p className="mt-1 text-sm text-muted-foreground">Creating programs, recording observations, exports, and admin tools remain locked in guest access.</p>
          </div>
          <button data-slot="button" data-variant="outline" className="shrink-0 rounded-md px-3 py-2 text-xs">Sign up / sign in</button>
        </div>

        <section className="dashboard-crew" aria-label="Your Wild Worker guides">
          <div className="dashboard-crew__head">
            <div>
              <p className="workspace-overline">Your Wild Workers</p>
              <h2 className="dashboard-crew__title">With you, one at a time.</h2>
            </div>
            <p className="dashboard-crew__note">A guide pops in with its own small move and one real example. Choose another any time. They read or draft only; a named person reviews and signs.</p>
          </div>
          <StarwoodGuideDock guides={DASHBOARD_CREW} />
        </section>

        <section aria-label="Workspace metrics" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <Metric label="Completion" value="68%" detail="Recorded baseline coverage" Icon={ClipboardCheck} />
          <Metric label="Proficiency" value="72%" detail="Measured against the 4.0 scale" Icon={Radar} />
          <Metric label="Measured progress" value="81%" detail="Change from recorded baseline" Icon={TrendingUp} accent />
          <Metric label="SOC 2 readiness" value="94%" detail="Derived from recorded controls" Icon={Award} />
        </section>

        <section className="grid grid-cols-2 gap-3 xl:grid-cols-4" aria-label="Program portfolio totals">
          <Stat label="Programs" value={6} sub="in your workspace" icon={<Target className="size-4" />} />
          <Stat label="In measurement" value={4} sub="past their baseline" icon={<TrendingUp className="size-4" />} />
          <Stat label="Scorecards" value={12} sub="dated and sealed" icon={<FileCheck2 className="size-4" />} />
          <Stat label="Learners" value={148} sub="across program rosters" icon={<Users className="size-4" />} />
        </section>

        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Quick actions">
          {[
            ["Assign adaptive pretest", "Start a measured baseline", ClipboardCheck, "?view=workspace&path=%2Fpretest"],
            ["Start a coaching session", "Text or audio, in the flow of work", Bot, "?view=workspace&path=%2Fcoach"],
            ["Open team management", "Roster, alerts, assignments", Users, "?view=workspace&path=%2Fteam"],
            ["Open the proof center", "Evidence-backed due diligence", ShieldCheck, "?view=workspace&path=%2Fproof"],
          ].map(([label, detail, Icon, href]) => (
            <a key={label as string} href={href as string} className="workspace-panel group flex items-center gap-3 rounded-2xl p-4 transition-all hover:-translate-y-0.5">
              <span className="workspace-metric-icon"><Icon className="size-[18px]" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{label as string}</span>
                <span className="block text-[11px] text-muted-foreground">{detail as string}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
            </a>
          ))}
        </section>

        <section className="grid gap-4 xl:grid-cols-3">
          <Panel overline="Competency radar" title="Six measured domains" caption="Adaptive pretest accuracy pooled across the visible roster." Icon={Radar}>
            <div className="mt-5 flex min-h-48 items-center justify-center rounded-xl border border-dashed border-border/70 bg-background/50 px-4 text-center">
              <p className="max-w-xs text-xs leading-5 text-muted-foreground">Radar chart renders here from scored adaptive pretest answers.</p>
            </div>
          </Panel>
          <Panel overline="Progress summary" title="Where the roster stands" caption="Averages across learners with recorded evidence." Icon={TrendingUp}>
            <div className="mt-5 space-y-4"><Meter label="Course completion" value={68} /><Meter label="Assessment comprehension" value={72} /><Meter label="Engagement (30 days)" value={58} /><Meter label="Measured skill growth" value={81} /></div>
          </Panel>
          <Panel overline="Derived insights" title="What the numbers say" caption="Generated from recorded evidence only — no projected or invented figures." Icon={Sparkles}>
            <ul className="mt-5 space-y-2.5">
              <li className="flex items-start gap-2.5 rounded-xl border border-border/60 bg-background/40 px-3 py-2.5"><span className="mt-0.5"><TrendingUp className="size-3.5 text-emerald-500" /></span><span className="text-xs leading-5 text-muted-foreground">Northline cohort +0.62 mean change since baseline.</span></li>
              <li className="flex items-start gap-2.5 rounded-xl border border-border/60 bg-background/40 px-3 py-2.5"><span className="mt-0.5"><Target className="size-3.5 text-amber-500" /></span><span className="text-xs leading-5 text-muted-foreground">Two learners need a follow-up observation.</span></li>
              <li className="flex items-start gap-2.5 rounded-xl border border-border/60 bg-background/40 px-3 py-2.5"><span className="mt-0.5"><Sparkles className="size-3.5 text-primary" /></span><span className="text-xs leading-5 text-muted-foreground">Sealed scorecard evidence is ready to verify.</span></li>
            </ul>
          </Panel>
        </section>

        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div><p className="workspace-overline">Portfolio</p><h2 className="mt-1 font-display text-xl font-semibold">Programs</h2><p className="mt-1 text-xs text-muted-foreground">Each program moves from a recorded starting trace to measurable evidence.</p></div>
            <a href="?view=workspace&path=%2Fprograms" data-slot="button" data-variant="outline" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs">View portfolio <ArrowRight className="size-3.5" /></a>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {[["Onboarding · Customer care", "Baseline", "42", "5"], ["Field safety · Line crew", "Measured", "31", "4"], ["Coaching · Team leads", "Sealed", "18", "6"]].map(([name, phase, learners, competencies]) => (
              <a key={name} href="?view=workspace&path=%2Fprograms" className="workspace-program-card group rounded-2xl border border-border/70 bg-card p-4 transition-all hover:-translate-y-0.5 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0"><p className="workspace-overline">Program</p><h3 className="mt-1 truncate font-display text-base font-semibold">{name}</h3></div>
                  <span className="workspace-phase-badge inline-flex items-center gap-1 border border-border/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{phase}</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-muted/35 p-3">
                  <div><p className="workspace-overline">Learners</p><p className="mt-1 text-sm font-semibold tabular-nums">{learners}</p></div>
                  <div><p className="workspace-overline">Competencies</p><p className="mt-1 text-sm font-semibold tabular-nums">{competencies}</p></div>
                </div>
                <div className="mt-4 flex items-center justify-between text-[10px] text-muted-foreground"><span>18 baseline · 12 measured</span><span className="font-mono tabular-nums">64%</span></div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: "64%" }} /></div>
                <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3 text-xs"><span className="text-muted-foreground">Open program</span><span className="flex size-7 items-center justify-center rounded-full border border-border/70 text-primary"><ArrowRight className="size-3.5" /></span></div>
              </a>
            ))}
          </div>
        </section>

        <a href="?view=workspace&path=%2Fscorecards" className="workspace-scorecard-callout group flex flex-col gap-4 rounded-2xl border border-gold/25 bg-gold/5 p-5 transition-colors hover:border-gold/45 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-ink"><Award className="size-5" /></span>
            <div>
              <p className="workspace-overline text-gold-ink">Latest verified evidence · NP-SC-014</p>
              <p className="mt-1 font-display font-semibold">Measured progress of +0.62 points</p>
              <p className="mt-1 text-xs text-muted-foreground">Sealed Dec 18, 2026 · 31 learners covered</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right"><p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Baseline → measured</p><p className="mt-1 font-mono text-sm font-semibold tabular-nums">2.04 <span className="text-muted-foreground">→</span> 2.66</p></div>
            <span className="flex size-8 items-center justify-center rounded-full border border-gold/30 text-gold-ink"><ArrowRight className="size-4" /></span>
          </div>
        </a>
      </div>
    </Shell>
  );
}

function WorkspacePageMock() {
  const params = query();
  const pathname = params.get("path") ?? "/programs";
  const index = Math.max(0, workspacePages.findIndex(([path]) => path === pathname));
  const page = workspacePages[index] ?? workspacePages[3];
  const [path, label, blurb, action] = page;
  const isPrograms = path === "/programs";
  return (
    <Shell viewName={path.split("/")[1] || "workspace"} pathname={path} pageTitle={label}>
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="workspace-overline">Workspace / {label}</p>
            <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight">{label}</h1>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{blurb}</p>
          </div>
          <button data-slot="button" data-variant="default" className="rounded-md px-4 py-2 text-sm">{action}</button>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <Metric label="Recorded records" value={String(12 + index * 3)} detail="in this sample view" Icon={FileText} />
          <Metric label="Evidence complete" value={`${60 + (index % 18) * 2}%`} detail="of current records" Icon={CheckCircle2} />
          <Metric label="Reviewer queue" value={String((index % 4) + 1)} detail="next 7 days" Icon={ClipboardCheck} accent />
        </div>

        {isPrograms && (
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {["Onboarding · Customer care", "Field safety · Line crew", "Coaching · Team leads"].map((name, i) => (
              <section key={name} className="workspace-program-card rounded-2xl border border-border/70 bg-card p-5">
                <p className="workspace-overline">Program</p>
                <h2 className="mt-1 font-display text-base font-semibold">{name}</h2>
                <p className="mt-3 text-xs text-muted-foreground">{i === 0 ? "Baseline" : i === 1 ? "Measured" : "Sealed"} · {18 + i * 9} learners</p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${58 + i * 13}%` }} /></div>
              </section>
            ))}
          </div>
        )}

        <div className="grid gap-4 xl:grid-cols-2">
          <Panel overline="Recorded view" title={`${label} at a glance`} caption="Sample records for this page. Demo data only." Icon={Activity}>
            <ul className="mt-5 space-y-2.5">
              {[
                [`${label} · Northline cohort`, "Recorded"],
                [`${label} · Harbor team`, "In review"],
                [`${label} · Fieldstone group`, "Due this week"],
              ].map(([item, status]) => (
                <li key={item} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/60 bg-background/40 px-3 py-2.5">
                  <span className="text-xs">{item}</span>
                  <span className="rounded-md border border-border bg-muted px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em]">{status}</span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel overline="How this page helps" title="One standard, visible to the team" caption="The page reads recorded evidence and keeps the next step clear." Icon={Target}>
            <ul className="mt-5 space-y-3 text-xs leading-5 text-muted-foreground">
              <li className="flex gap-2.5"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />Shows the current state from dated records, not guesses.</li>
              <li className="flex gap-2.5"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />Names the owner and the next review step.</li>
              <li className="flex gap-2.5"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />Keeps learner details private while the evidence stays verifiable.</li>
            </ul>
            <a href="?view=workspace&path=%2Fprograms" className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-primary">Open the program portfolio <ArrowRight className="size-3.5" /></a>
          </Panel>
        </div>
      </div>
    </Shell>
  );
}

/* -------------------------------------------------------------------------- */
/* Owner console                                                              */
/* -------------------------------------------------------------------------- */

const tabs = [
  ["overview", "Overview", Gauge], ["companies", "Companies & users", Building2], ["admissions", "Signup queue", UserPlus],
  ["billing", "Billing & revenue", CreditCard], ["bots", "Bots & traces", Bot], ["services", "Services & jobs", Activity],
  ["staff", "Pyxis team", Users], ["approvals", "Approval queue", ShieldCheck], ["audit", "Audit trail", History],
  ["config", "Prompt & config versions", GitBranch],
] as const;

type OwnerTab = (typeof tabs)[number][0];

const ownerDemos: Record<Exclude<OwnerTab, "overview">, {
  lead: string; metrics: [string, string, string][]; panel: string; caption: string; rows: [string, string][]; action: string;
}> = {
  companies: {
    lead: "Search customer companies and inspect users, services, contract and ledger.",
    metrics: [["Customer companies", "38", "Pyxis operator excluded"], ["Active memberships", "412", "Membership rows, not logins"], ["Pending signups", "3", "Account requests"]],
    panel: "Customer company directory", caption: "Inspect a customer's users, service adoption, contract and ledger in one place.",
    rows: [["Northline Care", "24 members · Active"], ["Harbor Logistics", "11 members · Trial"], ["Fieldstone Energy", "8 members · Active"]], action: "Explore customer companies",
  },
  admissions: {
    lead: "Review signup requests before a company or role is granted.",
    metrics: [["Pending requests", "3", "Awaiting a named reviewer"], ["Approved this week", "12", "Decision recorded"], ["Needs company", "1", "No match yet"]],
    panel: "Company access requests", caption: "Pending requests are not yet customer companies.",
    rows: [["Brightline Labs", "40 seats · requested today"], ["Kestrel Foods", "15 seats · requested yesterday"], ["Juniper Works", "6 seats · needs company match"]], action: "Review signup queue",
  },
  billing: {
    lead: "Manual contracts and reported receipts stay in separate rows. Unknown is not zero.",
    metrics: [["USD contracted / month", "$24,800", "Manual contract records"], ["EUR contracted / month", "€6,200", "Manual contract records"], ["Billing unknown", "5", "No contract recorded"]],
    panel: "Contract & payment ledger", caption: "Manual accounting records only. No payment provider is connected.",
    rows: [["Northline Care", "Growth · $4,800 / month"], ["Harbor Logistics", "Trial · $0 / month"], ["Fieldstone Energy", "Annual · €74,400"]], action: "Explore billing records",
  },
  bots: {
    lead: "Approved flows, companion bots and trace evidence. Empty is unknown, not healthy.",
    metrics: [["Approved flows", "12", "Ready for company use"], ["Companion bots", "12", "Read or draft only"], ["Open incidents", "0", "Unknown, not healthy"]],
    panel: "Bot oversight", caption: "Each bot drafts or reads; a named person reviews and signs.",
    rows: [["Service-desk triage", "Approved flow · 3 trace samples"], ["Onboarding buddy", "Approved flow · 5 trace samples"], ["Invoice reader", "Draft only · 2 trace samples"]], action: "Inspect bot traces",
  },
  services: {
    lead: "Recorded job evidence. Missing sources stay unavailable, never zero.",
    metrics: [["Jobs recorded", "24", "Latest scheduled cycle"], ["Degraded", "2", "Named in attention list"], ["Unknown", "3", "No recorded result"]],
    panel: "Operational attention", caption: "Latest recorded job evidence — not an uptime guarantee.",
    rows: [["digest-email", "Retry scheduled"], ["invoice-export", "Degraded"], ["audit-anchor", "Recorded success"]], action: "Inspect services & jobs",
  },
  staff: {
    lead: "Pyxis employees and revocable monitoring grants. Customer accounts stay separate.",
    metrics: [["Active grants", "4", "Monitoring enabled"], ["Engineering roles", "3", "Explicit and dated"], ["Revoked", "2", "Access removed"]],
    panel: "Pyxis employees", caption: "Staff access is explicit, owner-controlled and independent of customer roles.",
    rows: [["owner@pyxis.example", "Owner · bootstrap grant"], ["sentinel@pyxis.example", "Sentinel · monitoring"], ["verifier@pyxis.example", "Verifier · approvals"]], action: "Manage Pyxis team",
  },
  approvals: {
    lead: "Critical changes wait for a different eligible approver and a recorded reason.",
    metrics: [["Open reviews", "2", "Awaiting eligible reviewer"], ["Approved", "14", "Applied with a reason"], ["Denied", "1", "No change applied"]],
    panel: "Critical change reviews", caption: "One person asks; a different eligible reviewer decides.",
    rows: [["Owner password rotation", "Awaiting another reviewer"], ["Platform containment flag", "Approved · reversal path recorded"], ["Billing plan change", "Denied · reason recorded"]], action: "Open approval queue",
  },
  audit: {
    lead: "Append-only platform change history with old and new values on every row.",
    metrics: [["Rows in sample", "50", "Newest first"], ["Oldest in sample", "12 Nov", "Continue for older records"], ["Rows overwritten", "0", "Append-only trail"]],
    panel: "Platform change history", caption: "Financial and staff changes never overwrite this trail.",
    rows: [["Containment flag changed", "Owner + reviewer · 14:02"], ["Staff grant added", "Owner · 11:40"], ["Billing note recorded", "Owner · 09:15"]], action: "Open the audit trail",
  },
  config: {
    lead: "Prompt and governed-config versions sit side by side. A change never erases its history.",
    metrics: [["Prompt versions", "8", "Active and prior"], ["Governed configs", "5", "Tracked artifacts"], ["Stale artifacts", "0", "Runtime matches registry"]],
    panel: "Prompt and governed-config versions", caption: "The registry compares the active version with the code this deployment runs.",
    rows: [["triage-prompt", "Active v8 · digest 4f2a91"], ["grading-rubric", "Active v3 · digest 9c07be"], ["worker-voice-policy", "Active v2 · digest 1a55d0"]], action: "Register current versions",
  },
};

function OpsPanel({ title, caption, children }: { title: string; caption: string; children: React.ReactNode }) {
  return (
    <section className="ops-panel rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      {caption && <p className="mt-1 text-xs leading-5 text-muted-foreground">{caption}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function OpsStatus({ children }: { children: React.ReactNode }) {
  return <span className="ops-status inline-flex rounded-md border border-border bg-muted px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em]">{children}</span>;
}

function OwnerTabDetail({ tab, demo }: { tab: OwnerTab; demo: (typeof ownerDemos)[Exclude<OwnerTab, "overview">] }) {
  return (
    <>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {demo.metrics.map(([label, value, caption]) => (
          <div key={label} className="ops-metric rounded-2xl border border-border bg-card p-5">
            <p className="ops-metric__label text-xs text-muted-foreground">{label}</p>
            <p className="ops-metric__value mt-4 text-4xl font-semibold text-primary">{value}</p>
            <p className="ops-metric__caption mt-3 text-[11px] leading-5 text-muted-foreground">{caption}</p>
          </div>
        ))}
      </div>
      <OpsPanel title={demo.panel} caption={demo.caption}>
        <div className="space-y-3">
          {demo.rows.map(([name, detail]) => (
            <div key={name} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-muted/60 p-4">
              <span className="text-sm font-medium">{name}</span>
              <span className="text-xs text-muted-foreground">{detail}</span>
            </div>
          ))}
        </div>
        <button data-slot="button" data-variant="outline" className="mt-5 px-3.5 py-2 text-xs">{demo.action}</button>
      </OpsPanel>
      <div className="mt-6">
        <OpsPanel title="Demo data only" caption="This page mirrors the owner console layout and calm guide rail. No customer records are shown.">
          <p className="text-sm leading-6 text-muted-foreground">The owner console is internal to Pyxis. Every action is tied to a named person, a dated record and a fresh owner verification when required.</p>
          <button data-slot="button" data-variant="ghost" className="mt-4 px-3 py-2 text-xs" onClick={() => history.back()}>Back to overview</button>
        </OpsPanel>
      </div>
    </>
  );
}

function OwnerConsole() {
  const params = query();
  const activeTab = (tabs.find(([key]) => key === params.get("tab"))?.[0] ?? "overview") as OwnerTab;
  const activeLabel = tabs.find(([key]) => key === activeTab)?.[1] ?? "Overview";
  const demo = ownerDemos[activeTab as Exclude<OwnerTab, "overview">];
  return (
    <div className="dark starwood-ops min-h-screen bg-background text-foreground" data-testid="owner-console">
      <StarwoodSky tone="night" variant="page" className="starwood-ops__sky" />
      <header className="starwood-ops__header sticky top-0 z-30 border-b border-border backdrop-blur-md">
        <div className="starwood-ops__header-inner mx-auto flex min-h-16 max-w-[100rem] items-center gap-3 px-4 sm:px-7">
          <span className="starwood-ops__brand">
            <BrandMark size={32} />
            <span>
              <span className="block font-display text-base font-semibold tracking-[0.16em]">Pyxis</span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-gold">Internal operations · Owner</span>
            </span>
          </span>
          <button data-slot="button" data-variant="outline" className="ml-auto inline-flex items-center px-3 py-1.5 text-xs">Password &amp; security</button>
          <button data-slot="button" data-variant="ghost" className="inline-flex shrink-0 items-center gap-2 px-3 py-1.5 text-xs"><LogOut className="size-4" />Sign out</button>
        </div>
      </header>
      <div className="starwood-ops__layout relative z-10 mx-auto flex max-w-[100rem] flex-col lg:flex-row">
        <aside className="starwood-ops__aside border-b border-border px-3 py-4 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:w-64 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-5 lg:py-8">
          <p className="starwood-ops__aside-label mb-5 hidden px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground lg:block">Platform command center</p>
          <nav aria-label="Pyxis operations" className="starwood-ops__nav flex gap-2 overflow-x-auto lg:flex-col">
            {tabs.map(([key, label, Icon]) => (
              <a key={key} href={`?view=owner&tab=${key}`} aria-current={key === activeTab ? "page" : undefined} className={`starwood-ops__navbtn flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition-colors ${key === activeTab ? "is-active" : ""}`}>
                <Icon className="size-4" />{label}
                {key === "admissions" && <span className="ml-auto rounded-full bg-gold/15 px-2 text-xs text-gold">3</span>}
              </a>
            ))}
          </nav>
          <div className="starwood-ops__operator mt-10 hidden rounded-2xl border border-border bg-card p-4 lg:block">
            <div className="starwood-ops__operator-crew">
              <PyxisPortrait name="steward" size={54} decorative className="starwood-ops__operator-portrait" />
              <span className="starwood-ops__operator-badge"><ShieldCheck className="size-3.5" /></span>
            </div>
            <p className="mt-3 text-xs font-semibold">Pyxis is the operator.</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">Customer-company admins cannot access this console. The owner requests critical changes. A different eligible reviewer approves or denies them with a recorded reason.</p>
            <a href="?view=dashboard" className="mt-4 flex items-center gap-2 text-xs text-primary">Your workspace <ArrowRight className="size-3" /></a>
          </div>
        </aside>
        <main className="min-w-0 flex-1 p-4 sm:p-7 xl:p-10">
          <div className="starwood-ops__heading mb-7 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="starwood-ops__eyebrow text-[10px] uppercase tracking-[0.22em] text-gold">Pyxis / {activeTab}</p>
              <h1 className="starwood-ops__title mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{activeLabel}</h1>
              <p className="starwood-ops__lead mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                {activeTab === "overview" ? "Your platform, in focus. Companies, people, commercial records, and the work running behind them." : demo.lead}
              </p>
            </div>
            <OpsStatus>Audited customer reads · live operations</OpsStatus>
          </div>
          <p className="starwood-ops__signed mb-6 break-all text-xs text-muted-foreground">Signed in as owner@pyxis.example · Owner request controls enabled</p>
          <StarwoodGuideRail resetKey={activeTab} guide={ownerGuideFor(activeTab)} tone="night" className="mb-6" />
          <form className="mb-5 rounded-xl border border-gold/40 bg-gold/5 p-4" onSubmit={(event) => event.preventDefault()}>
            <p className="text-xs font-semibold text-gold">Owner action requires fresh email verification</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">Granting access, changing contracts, recording payments, or changing platform settings is authorized one action at a time.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button data-slot="button" data-variant="default" className="px-3.5 py-2 text-xs font-medium">Send owner verification code</button>
              <button type="button" data-slot="button" data-variant="ghost" className="px-3 py-2 text-xs">Send a new code</button>
            </div>
          </form>
          {activeTab === "overview" ? (
            <>
              <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[["Customer companies", "38", "Pyxis operator excluded"], ["Pending signups", "3", "Account requests, not unique companies"], ["Active memberships", "412", "Active membership rows, not login activity"], ["Billing unknown", "5", "No contract recorded"]].map(([label, value, caption]) => (
                  <div key={label} className="ops-metric rounded-2xl border border-border bg-card p-5">
                    <p className="ops-metric__label text-xs text-muted-foreground">{label}</p>
                    <p className="ops-metric__value mt-4 text-4xl font-semibold text-primary">{value}</p>
                    <p className="ops-metric__caption mt-3 text-[11px] leading-5 text-muted-foreground">{caption}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-6 xl:grid-cols-2">
                <OpsPanel title="Commercial visibility" caption="Monthly equivalent of active manually recorded contracts. Not collected revenue or provider-verified MRR.">
                  <div className="flex items-center justify-between border-b border-border py-4"><span className="text-sm">USD contracted / month</span><span className="text-xl font-semibold text-gold">$24,800.00</span></div>
                  <div className="flex items-center justify-between border-b border-border py-4"><span className="text-sm">EUR contracted / month</span><span className="text-xl font-semibold text-gold">€6,200.00</span></div>
                  <a href="?view=owner&tab=billing" data-slot="button" data-variant="outline" className="mt-5 inline-flex px-3.5 py-2 text-xs">Review billing records</a>
                </OpsPanel>
                <OpsPanel title="Operational attention" caption="Latest recorded job evidence—not an uptime guarantee.">
                  <div className="space-y-3">
                    {[["digest-email", "Retry scheduled"], ["invoice-export", "Degraded"], ["audit-anchor", "Recorded success"]].map(([name, status]) => (
                      <div key={name} className="flex flex-wrap justify-between gap-2 rounded-lg bg-muted p-3"><span className="text-xs">{name}</span><OpsStatus>{status}</OpsStatus></div>
                    ))}
                  </div>
                  <a href="?view=owner&tab=services" data-slot="button" data-variant="outline" className="mt-5 inline-flex px-3.5 py-2 text-xs">Inspect services &amp; jobs</a>
                </OpsPanel>
              </div>
              <div className="mt-6">
                <OpsPanel title="Start with a company" caption="Inspect a customer's users, service adoption, recorded contract, and payment ledger in one place.">
                  <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative flex-1"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><input aria-label="Search companies" placeholder="Search companies on this page" className="h-10 w-full rounded-md border border-input bg-background px-3 pl-10 text-sm" /></div>
                    <a href="?view=owner&tab=companies" data-slot="button" data-variant="default" className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-medium">Explore customer companies <ArrowRight className="ml-1 inline size-4" /></a>
                  </div>
                  <p className="ops-empty rounded-xl border border-dashed border-border p-6 text-sm leading-6 text-muted-foreground">No customer companies match this page. Pending signups appear in the signup queue; Pyxis employees appear in Pyxis team.</p>
                </OpsPanel>
              </div>
            </>
          ) : (
            <OwnerTabDetail tab={activeTab} demo={demo} />
          )}
          <footer className="starwood-ops__footer mt-10 border-t border-border pt-5 text-[11px] leading-5 text-muted-foreground">Pyxis INTERNAL · No learner vectors, chat bodies, API keys, or integration credentials are exposed here. Health and usage describe stored evidence; unknown is not healthy and missing billing is not free.</footer>
        </main>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Backend consoles                                                           */
/* -------------------------------------------------------------------------- */

const backendPages = [
  ["/admin/engineering", "Engineering"],
  ["/admin/engineering/finops", "FinOps"],
  ["/admin/engineering/mli", "MLI integrity"],
  ["/admin/engineering/deployment-delivery", "Deployment delivery"],
  ["/admin/engineering/pipeline", "Pipeline"],
  ["/admin/engineering/compliance", "Compliance"],
  ["/admin/engineering/notifications", "Notifications"],
  ["/admin/engineering/reliability", "Reliability"],
  ["/admin/engineering/platform", "Platform"],
] as const;

const backendDemos: Record<string, {
  eyebrow: string; title: string; lead: string; metrics: [string, string, string][]; panel: string; rows: [string, string][];
}> = {
  "/admin/engineering": {
    eyebrow: "ENGINEERING CONTROL PLANE", title: "Engineering team", lead: "Lessons, proposals and platform work in one place. A person keeps the authority.",
    metrics: [["Open proposals", "3", "Awaiting a named reviewer"], ["Recorded lessons", "14", "From completed work"], ["Open handoffs", "2", "With a clear owner"]],
    panel: "Recent engineering work", rows: [["Lesson · Failed deploy rollback", "Advisory context · reviewed"], ["Proposal · Prompt registry v8", "Awaiting review"], ["Handoff · Reliability sweep", "Named owner · due Friday"]],
  },
  "/admin/engineering/finops": {
    eyebrow: "PLATFORM SPEND", title: "Know what is priced. Keep the unknown visible.", lead: "Pyxis's own generation spend only. Provider totals are never split. Prices are operator-entered; credits are never dollars.",
    metrics: [["Measured spend", "$128.40", "Priced events"], ["Estimated spend", "$41.10", "Priced from partial rules"], ["Unknown", "12 events", "No price record"]],
    panel: "Three-bucket platform spend", rows: [["Measured · generation calls", "$128.40"], ["Estimated · retries", "$41.10"], ["Unknown · unpriced model events", "12 events"]],
  },
  "/admin/engineering/mli": {
    eyebrow: "LEARNING MODEL INTEGRITY", title: "Know what the model changed.", lead: "Manifest checks and model evidence stay separate from learner identities.",
    metrics: [["Manifest checks", "18", "Recorded this week"], ["Drift findings", "1", "Named and dated"], ["Unknown sources", "2", "No current evidence"]],
    panel: "Manifest checks", rows: [["Scoring manifest", "Matches recorded digest"], ["Practice item bank", "Matches recorded digest"], ["Model routing table", "Drift named · review due"]],
  },
  "/admin/engineering/deployment-delivery": {
    eyebrow: "DEPLOYMENT DELIVERY", title: "Every deployment request, from scoping to day-50 readout.", lead: "Each request keeps its owner, dates and readiness evidence in one record.",
    metrics: [["Active requests", "4", "In scoping or delivery"], ["Baselines due", "2", "Before day one"], ["Day-50 readouts", "1", "Recorded this month"]],
    panel: "Deployment requests", rows: [["Northline Care · onboarding", "Day-50 readout booked"], ["Harbor Logistics · safety", "Baseline due Friday"], ["Fieldstone Energy · coaching", "Scoping call complete"]],
  },
  "/admin/engineering/pipeline": {
    eyebrow: "PIPELINE & REVENUE", title: "Pipeline and revenue in the open.", lead: "Forecast ranges use recorded contracts and name what is still unknown.",
    metrics: [["Weighted pipeline", "$86,400", "Recorded opportunities"], ["Needs contract", "5", "Shown as unknown"], ["Closed this month", "$24,800", "Contracted / month"]],
    panel: "Opportunities", rows: [["Northline Care · expansion", "Contract recorded · $4,800 / month"], ["Harbor Logistics · pilot", "Range recorded · review due"], ["Fieldstone Energy · annual", "No contract yet · unknown"]],
  },
  "/admin/engineering/compliance": {
    eyebrow: "COMPLIANCE POSTURE", title: "Evidence for eight platform controls.", lead: "A control with no current measurement stays unknown, not passing.",
    metrics: [["Controls tracked", "8", "Platform baseline"], ["Measured", "6", "Current dated evidence"], ["Unknown", "2", "Evidence needed"]],
    panel: "Control evidence", rows: [["Access review", "Measured · owner recorded"], ["Change approval", "Measured · two-person rule"], ["Backup restore drill", "Unknown · no recent sample"]],
  },
  "/admin/engineering/notifications": {
    eyebrow: "STAFF NOTIFICATIONS", title: "Route every staff alert once.", lead: "Alerts go to the right queue and record every acknowledgement.",
    metrics: [["Sent today", "18", "One notice per event"], ["Acknowledged", "15", "Closed without broadcast"], ["Waiting", "3", "Named queue owners"]],
    panel: "Recent notifications", rows: [["Incident notice · digest job", "Acknowledged by service owner"], ["Review request · billing change", "Waiting for eligible reviewer"], ["Deployment reminder · baseline due", "Acknowledged by delivery lead"]],
  },
  "/admin/engineering/reliability": {
    eyebrow: "PLATFORM RELIABILITY", title: "Watch the sentinel. Name the missed window.", lead: "Empty signals stay unknown, not healthy. Every scheduled cycle reports its latest recorded run.",
    metrics: [["Recorded SLIs", "12", "Latest cycle"], ["Missed windows", "1", "Named in attention list"], ["Unknown checks", "2", "No recorded sample"]],
    panel: "Reliability evidence", rows: [["Wireless sentinel watchdog", "Missed window · degraded"], ["Cron heartbeat", "Recorded success"], ["Error budget window", "Unknown · awaiting sample"]],
  },
  "/admin/engineering/platform": {
    eyebrow: "PLATFORM OPERATIONS", title: "Containment stays reversible.", lead: "Security events trigger reversible flags. Silence is never approval.",
    metrics: [["Reversible flags", "2", "Containment ready"], ["Open events", "1", "Named reviewer assigned"], ["Decisions recorded", "9", "With reversal path"]],
    panel: "Containment and security events", rows: [["Event · unusual worker trace", "Flag raised · reversible"], ["Review · flag reversal", "Named reviewer approved"], ["Decision trail", "Old and new values recorded"]],
  },
};

function BackendPageMock() {
  const pathname = query().get("path") ?? "/admin/engineering/finops";
  const activePath = backendPages.find(([path]) => path === pathname)?.[0] ?? "/admin/engineering/finops";
  const demo = backendDemos[activePath];
  return (
    <main className="starwood-page starwood-page--paper min-h-screen text-foreground">
      <StarwoodSky tone="paper" variant="page" className="starwood-page__sky" />
      <div className="relative z-10">
        <header className="border-b border-border bg-card/80">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <span className="flex items-center gap-3 text-sm font-semibold"><ShieldCheck className="size-5 text-primary" />Pyxis / {demo.eyebrow}</span>
            <span className="text-xs text-muted-foreground">Reliability evidence · demo data</span>
          </div>
        </header>
        <div className="mx-auto max-w-7xl space-y-6 p-5 sm:p-8">
          <nav aria-label="Backend pages" className="flex flex-wrap gap-2 text-[11px]">
            {backendPages.map(([path, label]) => (
              <a key={path} href={`?view=backend&path=${encodeURIComponent(path)}`} aria-current={path === activePath ? "page" : undefined} className={`rounded-full border px-3 py-1 transition-colors ${path === activePath ? "border-primary bg-primary/10 font-semibold text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}>{label}</a>
            ))}
          </nav>
          <StarwoodPageGuide pathname={activePath} />
          <section className="rounded-3xl border border-border bg-card p-6 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">{demo.eyebrow}</p>
            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{demo.title}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">{demo.lead}</p>
          </section>
          <div className="grid gap-4 sm:grid-cols-3">
            {demo.metrics.map(([label, value, caption]) => (
              <article key={label} className="rounded-2xl border border-border bg-card p-5">
                <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{label}</h2>
                <p className="mt-3 font-display text-3xl font-semibold tracking-tight">{value}</p>
                <p className="mt-2 text-[11px] leading-5 text-muted-foreground">{caption}</p>
              </article>
            ))}
          </div>
          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h2 className="font-display text-lg font-semibold">{demo.panel}</h2>
            <div className="mt-5 space-y-3">
              {demo.rows.map(([name, detail]) => (
                <div key={name} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background/60 p-4">
                  <span className="text-sm font-medium">{name}</span>
                  <span className="text-xs text-muted-foreground">{detail}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-border/60 pt-4 text-[11px] leading-5 text-muted-foreground">Illustrative records only. This backend page uses the same light Starwood theme and calm guide rail as the signed-in platform.</p>
          </section>
        </div>
      </div>
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/* Public entry pages                                                         */
/* -------------------------------------------------------------------------- */

const publicPages = [
  ["auth", "Sign in"],
  ["verify", "Verify a scorecard"],
  ["notFound", "Page not found"],
  ["ownerSignIn", "Owner sign-in"],
  ["guest", "Guest workspace"],
] as const;

type PublicPageKey = (typeof publicPages)[number][0];

function PublicHeader({ night = false }: { night?: boolean }) {
  return (
    <header className={`relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4 ${night ? "" : "sm:px-4"}`}>
      <a href="?view=dashboard" className="flex items-center gap-2.5">
        <BrandMark size={30} />
        <span className={`font-display text-sm font-bold tracking-[0.22em] ${night ? "text-foreground" : "text-[var(--sw-ink)]"}`}>Pyxis</span>
      </a>
      <a href="?view=dashboard" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" />Back to workspace
      </a>
    </header>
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
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">Workforce development, measured.</span>
                <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight">One workspace.<br />Every program, proven.</h1>
                <ul className="mt-8 space-y-4">
                  {[["01", "Record the pre-training behavior baseline"], ["02", "Re-measure the same workers after training"], ["03", "Seal and export a dated, verifiable scorecard"]].map(([n, t]) => (
                    <li key={n} className="flex items-center gap-4">
                      <span className="flex size-9 items-center justify-center rounded-md border border-primary/30 bg-primary/10 font-mono text-xs text-primary">{n}</span>
                      <span className="text-sm text-muted-foreground">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5"><StarwoodPublicGuide page="auth" className="sw-guide--auth" /></div>
            </div>
            <div className="w-full max-w-[400px] justify-self-center">
              <div className="starwood-auth__card card-tech corner-tick relative rounded-xl p-6 sm:p-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">Pyxis workspace</span>
                <h2 className="mt-3 font-display text-2xl font-semibold">Sign in to your workspace</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Use the email code from your company admin, or join a guest sample workspace.</p>
                <div className="mt-6 space-y-4">
                  <div><label htmlFor="demo-email" className="text-xs font-medium">Work email</label><input id="demo-email" type="email" placeholder="you@company.com" className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm" /></div>
                  <button data-slot="button" data-variant="default" className="h-10 w-full rounded-md text-sm font-medium">Send sign-in code</button>
                  <a href="?view=public&page=guest" className="block text-center text-xs text-primary underline-offset-2 hover:underline">Open the guest sample workspace</a>
                </div>
                <p className="mt-6 border-t border-border/50 pt-4 text-[11px] leading-5 text-muted-foreground">No default or shared password. This demo form does not send a code.</p>
              </div>
              <div className="mt-4 lg:hidden"><StarwoodPublicGuide page="auth" className="sw-guide--auth" /></div>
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
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Public verification · no account needed</span>
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">Verify a scorecard</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Enter the code printed on a Pyxis scorecard, with its letters, dashes and digits. We re-check the integrity digest against the sealed record.</p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <input aria-label="Scorecard code" placeholder="Scorecard code" className="h-11 flex-1 rounded-md border border-input bg-background px-3 font-mono text-sm tracking-[0.12em]" />
              <button data-slot="button" data-variant="default" className="h-11 rounded-md px-4 text-sm font-medium">Verify</button>
            </div>
            <p className="mt-6 border-t border-border/50 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Share only the Verification ID, never learner details.</p>
          </div>
          <div className="mt-5"><StarwoodPublicGuide page="verify" /></div>
          <div className="mt-6 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            <FileCheck2 className="size-3.5" />Scorecards are immutable once sealed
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
          <BrandMark size={44} />
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-primary">Signal lost</p>
          <h1 className="mt-3 font-display text-6xl font-bold tracking-tight">404</h1>
          <p className="mt-3 text-muted-foreground">This route isn't on the scorecard.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="?view=dashboard" data-slot="button" data-variant="default" className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium"><ArrowLeft className="size-4" />Back to workspace</a>
            <a href="?view=public&page=verify" data-slot="button" data-variant="outline" className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium"><ScanSearch className="size-4" />Verify a scorecard</a>
          </div>
        </div>
        <div className="relative z-10 mt-8 w-full max-w-3xl"><StarwoodPublicGuide page="notFound" /></div>
      </div>
    );
  }

  if (page === "ownerSignIn") {
    return (
      <main className="dark starwood-page starwood-page--night starwood-owner-auth flex min-h-screen flex-col bg-background text-foreground">
        <StarwoodSky tone="night" variant="page" className="starwood-page__sky" />
        <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between p-5">
          <a href="?view=dashboard" aria-label="Pyxis home" className="flex items-center gap-2.5"><BrandMark size={32} /><span className="font-display text-sm font-bold tracking-[0.2em]">Pyxis</span></a>
          <a href="?view=dashboard" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />Home</a>
        </header>
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-5 py-12">
          <div className="w-full max-w-lg">
            <section className="starwood-owner-card w-full rounded-2xl border border-border bg-card p-6 shadow-xl sm:p-9">
              <ShieldCheck className="mb-5 size-9 text-gold" />
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold">World of Workers · owner credentials</p>
              <h1 className="mt-3 text-3xl font-semibold">Owner sign-in</h1>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">One owner account, two views. Your password gives access to Pyxis operations and your business-admin workspace.</p>
              <form className="mt-7 space-y-5" onSubmit={(event) => event.preventDefault()}>
                <div><label htmlFor="owner-email" className="text-xs font-medium">Owner email</label><input id="owner-email" type="email" value="owner@pyxis.example" readOnly className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm" /></div>
                <div><label htmlFor="owner-password" className="text-xs font-medium">Password</label><input id="owner-password" type="password" placeholder="Owner password" className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm" /></div>
                <button data-slot="button" data-variant="default" className="h-11 w-full rounded-md text-sm font-medium">Sign in with owner password</button>
              </form>
              <p className="mt-4 flex items-center gap-2 text-xs text-gold"><KeyRound className="size-3.5" />Password setup and recovery need a fresh email code.</p>
              <p className="mt-7 border-t border-border pt-4 text-[11px] leading-5 text-muted-foreground">No default or shared password. Public password signup is disabled. Existing company roles and owner approval rules remain enforced.</p>
            </section>
            <div className="mt-4"><StarwoodPublicGuide page="ownerSignIn" tone="night" /></div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="starwood-page starwood-page--paper relative flex min-h-screen flex-col overflow-hidden">
      <StarwoodSky tone="paper" variant="page" className="starwood-page__sky" />
      <PublicHeader />
      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-4 py-10">
        <div className="starwood-gate rounded-3xl border border-border p-6 sm:p-9">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">Guest workspace · sample data only</span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">See how people, practice and proof fit together.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">This read-only sample workspace shows a live classroom case and the scorecard evidence it produces. It never shows customer records.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[["Classroom", "Quality check · case 01", GraduationCap], ["Scorecards", "12 dated records", Award], ["Workers", "24 Wild Workers", Users]].map(([title, detail, Icon]) => (
              <div key={title as string} className="rounded-2xl border border-border bg-card/90 p-4">
                <Icon className="size-4 text-primary" />
                <p className="mt-3 text-sm font-semibold">{title as string}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{detail as string}</p>
              </div>
            ))}
          </div>
          <div className="mt-6"><StarwoodPublicGuide page="guest" /></div>
        </div>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* App                                                                        */
/* -------------------------------------------------------------------------- */

/* Real Starwood guide actions are React Router links to clean app paths such
   as /programs, /pretest, /verify, /guest, /studio and /owner?tab=services.
   This showcase keeps all pages on the /platform/ index, so map each clean
   path to its showcase URL before React Router handles the click. Unknown
   paths land on the Starwood page-not-found view, never an old-theme page. */
function showcaseTargetFor(pathname: string, params: URLSearchParams) {
  const p = pathname.replace(/\/+$/, "") || "/";
  const query = (viewName: string, extra: Record<string, string> = {}) =>
    `?view=${viewName}${Object.entries(extra).map(([k, v]) => `&${k}=${encodeURIComponent(v)}`).join("")}`;
  if (p === "/" || p === "/dashboard" || p === "/walkthrough") return query("dashboard");
  if (p === "/owner/sign-in" || p === "/owner-signin") return query("public", { page: "ownerSignIn" });
  if (p === "/owner") return query("owner", { tab: params.get("tab") ?? "overview" });
  if (p.startsWith("/owner/")) return query("owner", { tab: p.slice("/owner/".length) || "overview" });
  if (p.startsWith("/admin/engineering")) {
    const backendPath = [...backendPages].sort((a, b) => b[0].length - a[0].length).find(([bp]) => p === bp || p.startsWith(`${bp}/`))?.[0] ?? "/admin/engineering";
    return query("backend", { path: backendPath });
  }
  if (workspacePages.some(([wp]) => wp === p)) return query("workspace", { path: p });
  if (p === "/guest" || p === "/studio") return query("public", { page: "guest" });
  if (p === "/verify") return query("public", { page: "verify" });
  if (p === "/auth" || p === "/signin" || p === "/login") return query("public", { page: "auth" });
  return query("public", { page: "notFound" });
}

document.addEventListener(
  "click",
  (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!anchor || anchor.hasAttribute("download")) return;
    if (anchor.target && anchor.target !== "_self") return;
    const url = new URL(anchor.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === "/platform" || url.pathname.startsWith("/platform/") || url.pathname === "/") return;
    if (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/fonts/") || url.pathname.startsWith("/api/")) return;
    event.preventDefault();
    event.stopPropagation();
    location.assign(showcaseTargetFor(url.pathname, url.searchParams));
  },
  true,
);

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <PreviewNav />
    {view === "owner" ? <OwnerConsole /> : view === "page" || view === "workspace" ? <WorkspacePageMock /> : view === "backend" ? <BackendPageMock /> : view === "public" ? <PublicPageMock /> : <Dashboard />}
  </BrowserRouter>,
);
