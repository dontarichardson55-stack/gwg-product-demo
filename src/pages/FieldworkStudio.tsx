import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Play,
  Search,
  X,
} from "lucide-react";
import { Brand } from "./FieldworkBrand";
import { OriChat } from "./FieldworkOri";
import { PlatformAdditions } from "../components/gwg/PlatformAdditions";
import { ProcessToolsDemo } from "../components/gwg/ProcessToolsDemo";
import { BuildOnGwgDemo } from "../components/gwg/BuildOnGwgDemo";

type StudioSection =
  | "overview"
  | "people"
  | "programs"
  | "learning"
  | "upskilling"
  | "evidence"
  | "studio"
  | "process"
  | "build"
  | "coach"
  | "documents"
  | "platform"
  | "workforce"
  | "admin";

type NavItem = { id: StudioSection; label: string; count?: string };

const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "Workspace",
    items: [
      { id: "overview", label: "Overview" },
      { id: "people", label: "People", count: "128" },
      { id: "programs", label: "Programs", count: "12" },
      { id: "learning", label: "Learning" },
      { id: "upskilling", label: "Practice", count: "06" },
      { id: "evidence", label: "Evidence" },
    ],
  },
  {
    label: "Build",
    items: [
      { id: "studio", label: "Classroom Studio", count: "04" },
      { id: "process", label: "Work tools", count: "05" },
      { id: "build", label: "Build on GWG", count: "05" },
      { id: "coach", label: "Learning coach" },
      { id: "documents", label: "Documents & guides" },
      { id: "platform", label: "Platform additions", count: "02" },
    ],
  },
  {
    label: "Organization",
    items: [
      { id: "workforce", label: "Workforce" },
      { id: "admin", label: "Administration" },
    ],
  },
];

const studioPlan = [
  {
    n: "01",
    title: "The 24-month clock",
    meta: "Briefing · 5 min",
    time: "00:00",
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
    n: "02",
    title: "Mark the stop conditions",
    meta: "Drill · 15 min",
    time: "00:05",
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
    n: "03",
    title: "Defend the decision",
    meta: "Review · 10 min",
    time: "00:20",
    headline: "Defend the",
    accent: "decision.",
    copy: "One acceptance, three sources, a manager who disagrees. The record shows the reasoning, not just the outcome.",
    facts: [
      { label: "Sources", value: "03" },
      { label: "Reviewer", value: "M. Keller" },
      { label: "Standard", value: "IATA 1.5" },
    ],
  },
  {
    n: "04",
    title: "Sign the record",
    meta: "Sign · 5 min",
    time: "00:30",
    headline: "Sign what",
    accent: "changed.",
    copy: "The manager signs the decision, the evidence is locked and the record becomes read-only.",
    facts: [
      { label: "Standard", value: "IATA 1.5" },
      { label: "Evidence", value: "03 items" },
      { label: "Signed", value: "18 Nov" },
    ],
  },
];

const studioTeam = [
  { initials: "MK", name: "Mira Keller", role: "Learning director", cue: "Leads" },
  { initials: "PV", name: "Pieter Voss", role: "DG subject lead", cue: "Queues" },
  { initials: "IA", name: "Ines Aebi", role: "Classroom producer", cue: "Records" },
  { initials: "OR", name: "Ori", role: "Learning coach", cue: "Cites" },
];

type PanelTable = {
  title: string;
  columns: string[];
  rows: string[][];
};

type PanelCard = { title: string; body: string; meta: string };

type StudioPanel = {
  label: string;
  kicker: string;
  title: string;
  accent: string;
  copy: string;
  tag: string;
  stats?: { label: string; value: string; note: string }[];
  table?: PanelTable;
  cards?: PanelCard[];
  coach?: boolean;
  note?: string;
};

const studioPanels: Record<Exclude<StudioSection, "studio" | "platform" | "process" | "build">, StudioPanel> = {
  overview: {
    label: "Overview",
    kicker: "Workspace / Monday",
    title: "The workspace,",
    accent: "at a glance.",
    copy: "A working view of the people, learning paths, work tools, build options and evidence that need attention this week in the Fracht Group workspace. Every value is illustrative.",
    tag: "4 service lines",
    stats: [
      { label: "Learners", value: "128", note: "Across four desks" },
      { label: "Programs", value: "12", note: "6 active this week" },
      { label: "Evidence complete", value: "84%", note: "02 in manager review" },
      { label: "Reviews due", value: "06", note: "Next 7 days" },
    ],
    table: {
      title: "This week",
      columns: ["Item", "Owner", "State", "When"],
      rows: [
        ["DG acceptance · Basel", "M. Keller", "Review today", "09:30"],
        ["NVOCC documentation · Hamburg", "P. Voss", "2 scenes due", "Wed"],
        ["Incoterms & quoting · Basel", "I. Aebi", "Evidence ready", "Thu"],
        ["Project rail · Houston", "M. Keller", "Signed", "02 Dec"],
      ],
    },
    cards: [
      {
        title: "One evidence model.",
        body: "Air, ocean, road and rail share the same baseline, manager review and signed record.",
        meta: "Fit / four service lines",
      },
      {
        title: "The 24-month clock.",
        body: "DG recurrent training and the 36-month retention window stay visible by desk.",
        meta: "Fit / regulated recurrence",
      },
      {
        title: "150+ offices.",
        body: "One standard travels across countries without flattening local desk practice.",
        meta: "Fit / multi-site scale",
      },
    ],
    note: "Overview is a demo view. The learning engine, work tools and build options are shown as illustrative examples; no live Fracht record is connected.",
  },
  people: {
    label: "People",
    kicker: "People / proficiency record",
    title: "One record.",
    accent: "Every desk.",
    copy: "The learner record follows the work: role, desk, evidence, manager review and the next date that matters.",
    tag: "128 learners · 5 shown",
    stats: [
      { label: "Ready", value: "76", note: "Above target" },
      { label: "In practice", value: "38", note: "Active this week" },
      { label: "Not started", value: "14", note: "Baseline due" },
      { label: "Reviews due", value: "06", note: "Next 7 days" },
    ],
    table: {
      title: "Learner record",
      columns: ["Learner", "Desk", "Programme", "Readiness", "Next review"],
      rows: [
        ["M. Brunner", "Air export · Basel", "DG acceptance", "82 / 100", "04 Dec"],
        ["A. Osei", "Ocean import · Hamburg", "NVOCC documentation", "84 / 100", "05 Dec"],
        ["N. Weber", "Road · Basel", "Incoterms & quoting", "79 / 100", "08 Dec"],
        ["C. Mendoza", "Rail · Houston", "Project rail", "81 / 100", "09 Dec"],
        ["S. Ferreira", "Air export · Basel", "DG acceptance", "58 / 100", "10 Dec"],
      ],
    },
    note: "Names and scores are illustrative. The learner's private practice stays private; this view shows evidence and readiness only.",
  },
  programs: {
    label: "Programs",
    kicker: "Programs / built from work",
    title: "Programs built around",
    accent: "real freight work.",
    copy: "Each program starts with a desk decision, a written standard and a piece of evidence. Pattern review and written-standard drafts help a person shape a fixed-start practice path; the catalogue stays small on purpose.",
    tag: "12 programs · 6 shown",
    cards: [
      { title: "DG acceptance", body: "Exceptions, document control and the hold decision.", meta: "Air · Basel · 35 min" },
      { title: "NVOCC documentation", body: "House bills, release and the next step for the import desk.", meta: "Ocean · Hamburg · 45 min" },
      { title: "Incoterms & quoting", body: "Risk transfer, margin and the customer conversation.", meta: "Road · Basel · 40 min" },
      { title: "Project rail", body: "Axle load, deck height and route clearance.", meta: "Rail · Houston · 60 min" },
      { title: "DG recurrent", body: "The 24-month clock, records and the review window.", meta: "Air · all desks · 30 min" },
      { title: "Manager review", body: "How to read evidence without reading a dashboard.", meta: "All · managers · 25 min" },
    ],
    note: "Program cards are illustrative. Open Classroom Studio to inspect one session, or open Work tools to see how real work proposes a change.",
  },
  learning: {
    label: "Learning",
    kicker: "Learning / this week",
    title: "What is running",
    accent: "this week.",
    copy: "Sessions in flight, what is waiting on a reviewer, and where a learner can pick up the next decision. The learning engine holds the fixed start, the next task, the hint and the review.",
    tag: "6 sessions",
    table: {
      title: "Session board",
      columns: ["Session", "Cohort", "State", "Next"],
      rows: [
        ["DG acceptance", "Basel air · 28", "In progress", "Briefing"],
        ["NVOCC documentation", "Hamburg ocean · 18", "In review", "Wed 10:00"],
        ["Incoterms & quoting", "Basel road · 22", "Practice", "Thu 09:30"],
        ["Project rail", "Houston rail · 12", "Signed", "02 Dec"],
        ["DG recurrent / 07", "All air · 46", "Draft", "05 Dec"],
        ["DG refresh / 02", "All desks · 24", "Scheduled", "08 Dec"],
      ],
    },
    note: "The session board is read-only here; open the classroom to run any of the four cases.",
  },
  upskilling: {
    label: "Practice",
    kicker: "Deliberate practice / review",
    title: "Practice first,",
    accent: "then review.",
    copy: "Short, work-shaped practice paths sit on top of the classroom. The learner answers a real prompt, scores it against a written standard, gets a hint without the answer and meets a named reviewer on the same criteria. Private practice shapes the path; it never becomes the signed record.",
    tag: "06 practice paths",
    stats: [
      { label: "Active", value: "38", note: "Across four desks" },
      { label: "Completed", value: "22", note: "This month" },
      { label: "Reviewed", value: "17", note: "Manager feedback" },
      { label: "Required", value: "91%", note: "Compliance refresher" },
    ],
    table: {
      title: "Practice board",
      columns: ["Practice path", "Audience", "In progress", "Reviewed"],
      rows: [
        ["Coaching conversations", "Managers · 12", "07", "05"],
        ["Compliance refresher", "All desks · 96", "18", "09"],
        ["Customer de-escalation", "Frontline · 28", "09", "02"],
        ["AI & digital fluency", "All desks · 64", "14", "01"],
      ],
    },
    cards: [
      { title: "The missed deadline", body: "Write the opening, the next question and the action you would agree.", meta: "Coaching · practice · 15 min" },
      { title: "The near miss", body: "Decide what must be reported, who to tell and what to record.", meta: "Compliance · practice · 10 min" },
      { title: "The third call", body: "Separate the customer's experience from the facts and commit to one next step.", meta: "De-escalation · practice · 12 min" },
      { title: "One real task", body: "Use an AI assistant, then verify the output against a named source.", meta: "AI fluency · practice · 18 min" },
    ],
    note: "Illustrative practice data. Six practice paths in the catalogue; four are active on this desk. Completion here is practice evidence, not a signed scorecard or a compliance certificate.",
  },
  evidence: {
    label: "Evidence",
    kicker: "Evidence / record view",
    title: "Dated proof,",
    accent: "not completion.",
    copy: "The standard, the task and the person accountable. GWG measures against a fixed starting point; a named reviewer signs. Signed records are read-only; corrections create a new revision.",
    tag: "07 records",
    stats: [
      { label: "Signed", value: "06", note: "Read-only" },
      { label: "In review", value: "01", note: "Manager queue" },
      { label: "Next review", value: "36 mo", note: "Retention window" },
    ],
    table: {
      title: "Evidence index",
      columns: ["Record", "Learner", "Standard", "State", "Date"],
      rows: [
        ["DEMO-SC-007", "M. Brunner", "DG acceptance guide · v4.2", "Signed", "18 Nov"],
        ["DEMO-SC-001", "M. Brunner", "IATA DGR 1.5", "Signed", "18 Nov"],
        ["DEMO-SC-011", "A. Osei", "NVOCC documentation", "Signed", "19 Nov"],
        ["DEMO-SC-014", "N. Weber", "Incoterms & quoting", "Signed", "20 Nov"],
        ["DEMO-SC-018", "C. Mendoza", "Project rail", "Signed", "21 Nov"],
        ["DEMO-SC-005", "S. Ferreira", "DG desk guide · v4.2", "In review", "28 Nov"],
        ["DEMO-SC-006", "M. Brunner", "IATA DGR 1.5", "Signed", "02 Dec"],
      ],
    },
    note: "Every record is illustrative. This is a manager snapshot; the classroom is where a record is signed. No Fracht system is connected.",
  },
  coach: {
    label: "Learning coach",
    kicker: "Ori / learning coach",
    title: "Ask across",
    accent: "the work.",
    copy: "Ori sits beside the learner with the source open. It gives a hint at the hard step, names what it used and refuses to sign, approve or publish. A named reviewer signs the proof.",
    tag: "Demo response",
    coach: true,
    note: "Scripted demo responses. No live model, no learner input values and no customer data are used.",
  },
  documents: {
    label: "Documents & guides",
    kicker: "Documents / your standards",
    title: "The source,",
    accent: "kept current.",
    copy: "Guides, tariffs and standards have an owner, a version and a date. A scene can only cite the version the desk can see. An approved written standard can become a fixed-start practice draft, pending human approval.",
    tag: "18 documents · 5 shown",
    table: {
      title: "Document list",
      columns: ["Document", "Version", "Owner", "State"],
      rows: [
        ["DG desk guide", "v4.2", "P. Voss", "Current"],
        ["NVOCC import guide", "v2.8", "A. Okafor", "Current"],
        ["Incoterms guide", "2020", "I. Aebi", "Current"],
        ["Project rail guide", "v1.6", "K. Tanaka", "Review due"],
        ["DG training record", "2026", "M. Keller", "Read-only"],
      ],
    },
    note: "Document names and versions are illustrative. Drafts never publish without a person.",
  },
  workforce: {
    label: "Workforce",
    kicker: "Workforce / four service lines",
    title: "Four service lines.",
    accent: "One standard.",
    copy: "The same evidence model and learning engine across air, ocean, road and rail, with desk context and approved work activity kept intact.",
    tag: "96 desks",
    stats: [
      { label: "Air", value: "28", note: "Basel · Frankfurt" },
      { label: "Ocean", value: "34", note: "Hamburg · Singapore" },
      { label: "Road", value: "22", note: "Basel · cross-border" },
      { label: "Rail", value: "12", note: "Houston · project" },
    ],
    cards: [
      { title: "Air export", body: "DG acceptance, security and charter readiness.", meta: "28 desks · Basel / FRA" },
      { title: "Ocean import", body: "NVOCC documentation, release and demurrage.", meta: "34 desks · Hamburg / SIN" },
      { title: "Road commercial", body: "Incoterms, quoting and cross-border risk.", meta: "22 desks · Basel" },
      { title: "Project rail", body: "Axle load, clearance and multi-modal moves.", meta: "12 desks · Houston" },
    ],
    note: "Desk counts are illustrative, modelled on Fracht's public service lines.",
  },
  admin: {
    label: "Administration",
    kicker: "Administration / boundary",
    title: "The boundary,",
    accent: "made visible.",
    copy: "Roles, AI helper approvals, connected tools and the evidence policy. AI helpers can look up approved information or draft only; a second administrator approves each version. The public demo shows the shape of the controls, not a live admin console.",
    tag: "Demo boundary",
    table: {
      title: "Controls",
      columns: ["Control", "Setting", "Owner"],
      rows: [
        ["Learner record access", "Role-based", "M. Keller"],
        ["Evidence changes", "Second confirmation", "M. Keller"],
        ["Connected tools", "None in public demo", "I. Aebi"],
        ["AI helper versions", "Second administrator approval", "M. Keller"],
        ["Retention", "36 months", "Compliance"],
        ["Session reset", "Each visit", "Demo"],
      ],
    },
    note: "No admin action in this demo writes to a real system.",
  },
};

const searchItems: { label: string; meta: string; target: StudioSection }[] = [
  ...navGroups.flatMap((group) =>
    group.items.map((item) => ({
      label: item.label,
      meta: `Workspace · ${group.label}`,
      target: item.id,
    })),
  ),
  { label: "M. Brunner", meta: "Learner · Air export · Basel", target: "people" },
  { label: "A. Osei", meta: "Learner · Ocean import · Hamburg", target: "people" },
  { label: "DG acceptance", meta: "Programme · Air · Basel", target: "programs" },
  { label: "DEMO-SC-001", meta: "Signed record · 18 Nov 2026", target: "evidence" },
  { label: "DG desk guide", meta: "Document · v4.2", target: "documents" },
  { label: "Practice Studio", meta: "Build · practice design", target: "platform" },
  { label: "Work tools", meta: "Build · real work & approved automation", target: "process" },
  { label: "Build on GWG", meta: "Build · AI helpers, records, your own network", target: "build" },
];

function StudioComposer({
  sealed,
  onSeal,
  tab,
  setTab,
  activePlan,
  setActivePlan,
  mode,
  setMode,
  onPreview,
}: {
  sealed: boolean;
  onSeal: () => void;
  tab: "run" | "build";
  setTab: (next: "run" | "build") => void;
  activePlan: number;
  setActivePlan: (next: number) => void;
  mode: "socratic" | "direct";
  setMode: (next: "socratic" | "direct") => void;
  onPreview: () => void;
}) {
  const current = studioPlan[activePlan] ?? studioPlan[0];

  return (
    <>
      <div className="fw-studio__title">
        <div>
          <p className="fw-kicker">Classroom studio / 03</p>
          <h1>
            A session, <em>built from the desk.</em>
          </h1>
          <p>
            Run the room from one page: the scene, the plan, the teaching team and the
            evidence it captures. Built from the desk's own documents.
          </p>
        </div>
        <div className="fw-studio__title-actions">
          <button
            className={`fw-button${sealed ? " fw-button--sealed" : ""}`}
            type="button"
            disabled={sealed}
            onClick={onSeal}
          >
            {sealed ? "Session signed" : "Publish session"}
            {sealed ? <Check /> : <ArrowUpRight />}
          </button>
        </div>
      </div>

      <div className="fw-studio__tabs">
        <button type="button" aria-pressed={tab === "run"} onClick={() => setTab("run")}>
          Run / demo room
        </button>
        <button type="button" aria-pressed={tab === "build"} onClick={() => setTab("build")}>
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
          <span>Plan</span>
          <b>
            04 scenes · <em>35 min</em>
          </b>
        </div>
        <div>
          <span>Evidence</span>
          <b>{sealed ? "03 items · signed" : "03 items · in draft"}</b>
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
            <span>{tab === "run" ? `Scene / ${current.n} · demo` : "Build / source to scene"}</span>
                          <span className="fw-state-pill">
                {sealed ? "Signed" : tab === "build" ? "Guide linked" : "On air"}
              </span>
          </div>
          <div className="fw-stage__count">
            <b>{tab === "run" ? current.n : "03"}</b>
            <span>
              {tab === "run" ? `/ 04 · ${current.meta.split(" · ")[0].toLowerCase()}` : "sources · 1 scene"}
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
                The scene is assembled from the desk's own guide, the current tariff and the
                last approved decision. Every claim keeps its source.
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
              <div className="fw-source-list">
                <span>
                  <Check /> Illustrative DG desk guide · v4.2
                </span>
                <span>
                  <Check /> IATA DGR 1.5 · current
                </span>
                <span>
                  <Check /> Last approved decision · 18 Nov
                </span>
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
              Approach <b>{mode === "socratic" ? "Socratic" : "Direct"}</b>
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
          <p className="fw-mode-note">
            {mode === "socratic"
              ? "Ori asks before it tells. The learner defends the decision."
              : "Ori leads with the answer, then opens the source."}
          </p>
          <div className="fw-evidence-mini">
            <div className="fw-evidence-mini__head">
              <span>Evidence capture</span>
              <b>{sealed ? "100 / 100" : "62 / 100"}</b>
            </div>
            <div
              className={`fw-evidence-mini__track${sealed ? " fw-evidence-mini__track--full" : ""}`}
              aria-hidden="true"
            >
              {Array.from({ length: 10 }).map((_, index) => (
                <i key={index} />
              ))}
            </div>
            <p>
              {sealed
                ? "4 of 4 scenes mapped. The session is signed and read-only."
                : "2 of 4 scenes mapped. The session is not ready to sign yet."}
            </p>
          </div>
          <button className="fw-textlink fw-evidence-mini__action" type="button" onClick={onPreview}>
            Open the room <ArrowRight />
          </button>
        </aside>
      </div>
    </>
  );
}

function StudioPanelView({
  section,
  onOpenStudio,
  onOpenClassroom,
}: {
  section: Exclude<StudioSection, "studio" | "platform" | "process" | "build">;
  onOpenStudio: () => void;
  onOpenClassroom: () => void;
}) {
  const panel = studioPanels[section];

  return (
    <div className="fw-panel">
      <div className="fw-studio__title fw-panel__title">
        <div>
          <p className="fw-kicker">{panel.kicker}</p>
          <h1>
            {panel.title}
            <br />
            <em>{panel.accent}</em>
          </h1>
          <p>{panel.copy}</p>
        </div>
        <span className="fw-panel__tag">{panel.tag}</span>
      </div>

      {panel.stats ? (
        <div className="fw-panel__stats">
          {panel.stats.map((stat) => (
            <div className="fw-panel__stat" key={stat.label}>
              <span>{stat.label}</span>
              <b>{stat.value}</b>
              <small>{stat.note}</small>
            </div>
          ))}
        </div>
      ) : null}

      {panel.coach ? (
        <section className="fw-panel__coach">
          <div className="fw-panel__block-head">
            <div>
              <span className="fw-mono">Ori / demo</span>
              <h2>Ask a cited question.</h2>
            </div>
            <span className="fw-state-pill">Demo</span>
          </div>
          <OriChat style="example" />
        </section>
      ) : null}

      {panel.table ? (
        <section className="fw-panel__block">
          <div className="fw-panel__block-head">
            <div>
              <span className="fw-mono">{panel.table.title}</span>
              <h2>{panel.label} at a glance</h2>
            </div>
            <span className="fw-panel__demo">Demo data</span>
          </div>
          <div className="fw-panel__table-wrap">
            <table className="fw-panel__table">
              <thead>
                <tr>
                  {panel.table.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {panel.table.rows.map((row) => (
                  <tr key={row.join("-")}>
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {panel.cards ? (
        <div className="fw-panel__cards">
          {panel.cards.map((card) => (
            <article className="fw-panel__card" key={card.title}>
              <span className="fw-mono">{card.meta}</span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              <span className="fw-panel__card-line" />
            </article>
          ))}
        </div>
      ) : null}

      {panel.note ? <p className="fw-panel__note">{panel.note}</p> : null}

      {section === "overview" || section === "learning" ? (
        <div className="fw-panel__actions">
          {section === "overview" ? (
            <button className="fw-button" type="button" onClick={onOpenStudio}>
              Open Classroom Studio <ArrowRight />
            </button>
          ) : null}
          {section === "learning" ? (
            <button className="fw-button" type="button" onClick={onOpenClassroom}>
              Open the classroom <ArrowRight />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function StudioStudy({ onScreen }: { onScreen: (next: "classroom" | "landing") => void }) {
  const [searchParams] = useSearchParams();
  const [section, setSection] = useState<StudioSection>(() => {
    const requested = searchParams.get("section") ?? searchParams.get("view");
    const known = navGroups.some((group) => group.items.some((item) => item.id === requested));
    return known ? (requested as StudioSection) : "overview";
  });
  const [tab, setTab] = useState<"run" | "build">("run");
  const [activePlan, setActivePlan] = useState(0);
  const [mode, setMode] = useState<"socratic" | "direct">("socratic");
  const [sealed, setSealed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const mobileNavRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const nav = mobileNavRef.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    active?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [section]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchQuery("");
        setSearchOpen(true);
      }
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [searchOpen]);

  const panel =
    section === "studio" || section === "platform" || section === "process" || section === "build"
      ? null
      : studioPanels[section];
  const activeLabel =
    section === "platform"
      ? "Platform additions"
      : section === "process"
        ? "Work tools"
        : section === "build"
          ? "Build on GWG"
          : panel?.label ?? "Classroom Studio";
  const results = searchItems.filter((item) =>
    `${item.label} ${item.meta}`.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  const openResult = (target: StudioSection) => {
    setSection(target);
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="fw-studio">
      <aside className="fw-studio__rail">
        <Link to="/" aria-label="GWG home">
          <Brand size={27} />
        </Link>
        <div className="fw-studio__context">
          <b>Fracht Group</b>
          <span>Air · ocean · road · rail</span>
          <span>Illustrative workspace</span>
          <span>Demo data only</span>
        </div>
        <nav className="fw-studio__nav" aria-label="Workspace">
          {navGroups.map((group) => (
            <div className="fw-studio__nav-group" key={group.label}>
              <span className="fw-mono">{group.label}</span>
              {group.items.map((item) => (
                <button
                  className="fw-studio__nav-item"
                  key={item.id}
                  type="button"
                  aria-current={section === item.id ? "page" : undefined}
                  onClick={() => setSection(item.id)}
                >
                  <span className="fw-studio__nav-label">{item.label}</span>
                  {item.count ? <span className="fw-studio__nav-count">{item.count}</span> : null}
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <main className="fw-studio__main" id="studio">
        <div className="fw-studio__mobile-head">
          <Link to="/" aria-label="GWG home">
            <Brand size={22} />
          </Link>
          <span>Fracht Group · workspace · demo data</span>
        </div>
        <div className="fw-studio__topline">
          <div className="fw-breadcrumb">
            <span>Fracht Group</span>
            <ChevronRight />
            <span>{activeLabel}</span>
            <ChevronRight />
            <b>{section === "studio" ? "DG acceptance" : "Sample records"}</b>
          </div>
          <div className="fw-studio__tools">
            <button
              className="fw-search"
              type="button"
              aria-label="Search workspace"
              onClick={() => {
                setSearchQuery("");
                setSearchOpen(true);
              }}
            >
              <Search />
              <span>Search workspace</span>
              <kbd>⌘K</kbd>
            </button>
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

        <nav
          className="fw-studio__mobile-nav"
          aria-label="Workspace sections"
          ref={mobileNavRef}
        >
          {navGroups.flatMap((group) => group.items).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={section === item.id ? "page" : undefined}
              onClick={() => setSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {section === "studio" ? (
          <StudioComposer
            sealed={sealed}
            onSeal={() => setSealed(true)}
            tab={tab}
            setTab={setTab}
            activePlan={activePlan}
            setActivePlan={setActivePlan}
            mode={mode}
            setMode={setMode}
            onPreview={() => onScreen("classroom")}
          />
        ) : section === "process" ? (
          <ProcessToolsDemo />
        ) : section === "build" ? (
          <BuildOnGwgDemo />
        ) : section === "platform" ? (
          <PlatformAdditions />
        ) : (
          <StudioPanelView
            section={section}
            onOpenStudio={() => setSection("studio")}
            onOpenClassroom={() => onScreen("classroom")}
          />
        )}
      </main>

      {searchOpen ? (
        <div className="fw-command" role="presentation" onClick={() => setSearchOpen(false)}>
          <div
            className="fw-command__panel"
            role="dialog"
            aria-modal="true"
            aria-label="Search workspace"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="fw-command__head">
              <Search />
              <input
                autoFocus
                aria-label="Search workspace"
                placeholder="Search people, programs, evidence…"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setSearchOpen(false);
                }}
              />
              <button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                <X />
              </button>
            </div>
            <div className="fw-command__list">
              {results.length ? (
                results.map((item) => (
                  <button
                    className="fw-command__result"
                    key={`${item.label}-${item.meta}`}
                    type="button"
                    onClick={() => openResult(item.target)}
                  >
                    <span>
                      <b>{item.label}</b>
                      <small>{item.meta}</small>
                    </span>
                    <ChevronRight />
                  </button>
                ))
              ) : (
                <p className="fw-command__empty">No demo result. Try a desk, program or record.</p>
              )}
            </div>
            <p className="fw-command__note">Search covers the sample workspace only. No live search.</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
