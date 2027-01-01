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
import { BuildWalkthrough } from "../components/gwg/BuildWalkthrough";
import { WorldOfWorkersDemo } from "../components/gwg/WorldOfWorkersDemo";
import { OpenSourceBridgesDemo } from "../components/gwg/OpenSourceBridgesDemo";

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
  | "walkthrough"
  | "coach"
  | "documents"
  | "platform"
  | "workforce"
  | "admin"
  | "workers"
  | "bridges";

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
      { id: "workers", label: "World of Workers", count: "24" },
    ],
  },
  {
    label: "Build",
    items: [
      { id: "studio", label: "Classroom Studio", count: "04" },
      { id: "process", label: "Work tools", count: "05" },
      { id: "build", label: "Build on Pyxis", count: "05" },
      { id: "bridges", label: "Open-source bridges", count: "05" },
      { id: "walkthrough", label: "Build walkthrough" },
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
    title: "Check the request",
    meta: "Briefing · 5 min",
    time: "00:00",
    headline: "The request",
    accent: "detail.",
    copy: "The written standard sets three checks. The first is the request reference and the named owner.",
    facts: [
      { label: "Standard", value: "v1.4" },
      { label: "Checks", value: "03" },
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
    copy: "Two conditions stop a quality check. The rest are corrections. Read the request detail before reaching for the checklist.",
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
    copy: "One request, three sources, a reviewer who disagrees. The record shows the reasoning, not just the outcome.",
    facts: [
      { label: "Sources", value: "03" },
      { label: "Reviewer", value: "M. Okafor" },
      { label: "Standard", value: "v1.4" },
    ],
  },
  {
    n: "04",
    title: "Sign the record",
    meta: "Sign · 5 min",
    time: "00:30",
    headline: "Sign what",
    accent: "changed.",
    copy: "The reviewer signs the decision, the evidence is locked and the record becomes read-only.",
    facts: [
      { label: "Standard", value: "v1.4" },
      { label: "Evidence", value: "03 items" },
      { label: "Signed", value: "18 Nov" },
    ],
  },
];

const studioTeam = [
  { initials: "MO", name: "M. Okafor", role: "Quality lead", cue: "Leads" },
  { initials: "AR", name: "A. Rivera", role: "Operations analyst", cue: "Queues" },
  { initials: "JC", name: "J. Chen", role: "Classroom producer", cue: "Records" },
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

const studioPanels: Record<
  Exclude<StudioSection, "studio" | "platform" | "process" | "build" | "walkthrough" | "workers" | "bridges">,
  StudioPanel
> = {
  overview: {
    label: "Overview",
    kicker: "Workspace / Monday",
    title: "The workspace,",
    accent: "at a glance.",
    copy: "A working view of the people, learning paths, work tools, build options and evidence that need attention this week in the sample workspace. Every value is illustrative.",
    tag: "4 teams",
    stats: [
      { label: "Learners", value: "128", note: "Across four teams" },
      { label: "Programs", value: "12", note: "6 active this week" },
      { label: "Evidence complete", value: "84%", note: "02 in reviewer queue" },
      { label: "Reviews due", value: "06", note: "Next 7 days" },
    ],
    table: {
      title: "This week",
      columns: ["Item", "Owner", "State", "When"],
      rows: [
        ["Quality check · Team A", "M. Okafor", "Review today", "09:30"],
        ["Checking the record · Team B", "A. Rivera", "2 scenes due", "Wed"],
        ["Checking a change · Team C", "J. Chen", "Evidence ready", "Thu"],
        ["Checking the review · Team D", "M. Okafor", "Signed", "02 Dec"],
      ],
    },
    cards: [
      {
        title: "One evidence model.",
        body: "All four teams share the same baseline, reviewer sign-off and signed record.",
        meta: "Fit / four teams",
      },
      {
        title: "The written standard.",
        body: "The quality check standard stays visible for every team and every site.",
        meta: "Fit / one standard",
      },
      {
        title: "Four sites.",
        body: "One standard travels across sites without flattening local practice.",
        meta: "Fit / multi-site scale",
      },
    ],
    note: "Overview is a demo view. The learning engine, work tools and build options are shown as illustrative examples; no live company record is connected.",
  },
  people: {
    label: "People",
    kicker: "People / proficiency record",
    title: "One record.",
    accent: "Every team.",
    copy: "The learner record follows the work: role, team, evidence, reviewer sign-off and the next date that matters.",
    tag: "128 learners · 5 shown",
    stats: [
      { label: "Ready", value: "76", note: "Above target" },
      { label: "In practice", value: "38", note: "Active this week" },
      { label: "Not started", value: "14", note: "Baseline due" },
      { label: "Reviews due", value: "06", note: "Next 7 days" },
    ],
    table: {
      title: "Learner record",
      columns: ["Learner", "Team", "Programme", "Readiness", "Next review"],
      rows: [
        ["L. Meier", "Team A · Quality reviewer", "Quality check", "82 / 100", "04 Dec"],
        ["A. Rivera", "Team B · Operations analyst", "Checking the record", "84 / 100", "05 Dec"],
        ["J. Chen", "Team C · Team lead", "Checking a change", "79 / 100", "08 Dec"],
        ["K. Patel", "Team D · Quality checker", "Checking the review", "81 / 100", "09 Dec"],
        ["S. Morgan", "Team A · Quality reviewer", "Quality check", "58 / 100", "10 Dec"],
      ],
    },
    note: "Names and scores are illustrative. The learner's private practice stays private; this view shows evidence and readiness only.",
  },
  programs: {
    label: "Programs",
    kicker: "Programs / built from work",
    title: "Programs built around",
    accent: "real quality checks.",
    copy: "Each program starts with a quality check decision, a written standard and a piece of evidence. Pattern review and written-standard drafts help a person shape a fixed-start practice path; the catalogue stays small on purpose.",
    tag: "12 programs · 6 shown",
    cards: [
      { title: "Quality check", body: "The request detail, stop conditions and the review decision.", meta: "Team A · Site A · 35 min" },
      { title: "Checking the record", body: "Match the supporting record and correct the count.", meta: "Team B · Site B · 45 min" },
      { title: "Checking a change", body: "Owner, effective date and approval before publish.", meta: "Team C · Site C · 40 min" },
      { title: "Checking the review", body: "Reviewer sign-off and the signed record.", meta: "Team D · Site D · 60 min" },
      { title: "Quality check refresh", body: "The written standard, versions and the retention window.", meta: "All teams · 30 min" },
      { title: "Reviewer sign-off", body: "How to read evidence without reading a dashboard.", meta: "All · reviewers · 25 min" },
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
        ["Quality check", "Team A · 28", "In progress", "Briefing"],
        ["Checking the record", "Team B · 18", "In review", "Wed 10:00"],
        ["Checking a change", "Team C · 22", "Practice", "Thu 09:30"],
        ["Checking the review", "Team D · 12", "Signed", "02 Dec"],
        ["Quality check refresh / 07", "All teams · 46", "Draft", "05 Dec"],
        ["Quality check refresh / 02", "All teams · 24", "Scheduled", "08 Dec"],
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
      { label: "Active", value: "38", note: "Across four teams" },
      { label: "Completed", value: "22", note: "This month" },
      { label: "Reviewed", value: "17", note: "Reviewer feedback" },
      { label: "Required", value: "91%", note: "Quality refresher" },
    ],
    table: {
      title: "Practice board",
      columns: ["Practice path", "Audience", "In progress", "Reviewed"],
      rows: [
        ["Reviewer conversations", "Reviewers · 12", "07", "05"],
        ["Quality check refresher", "All teams · 96", "18", "09"],
        ["Requester conversations", "Frontline · 28", "09", "02"],
        ["Quality check & feedback", "All teams · 64", "14", "01"],
      ],
    },
    cards: [
      { title: "The missed check", body: "Write the opening, the next question and the action you would agree.", meta: "Reviewer · practice · 15 min" },
      { title: "The near miss", body: "Decide what must be reported, who to tell and what to record.", meta: "Quality · practice · 10 min" },
      { title: "The third call", body: "Separate the requester's experience from the facts and commit to one next step.", meta: "Conversation · practice · 12 min" },
      { title: "One real task", body: "Use an AI helper, then verify the output against a named source.", meta: "AI fluency · practice · 18 min" },
    ],
    note: "Illustrative practice data. Six practice paths in the catalogue; four are active for this team. Completion here is practice evidence, not a signed scorecard or a compliance certificate.",
  },
  evidence: {
    label: "Evidence",
    kicker: "Evidence / record view",
    title: "Dated proof,",
    accent: "not completion.",
    copy: "The standard, the task and the person accountable. Pyxis measures against a fixed starting point; a named reviewer signs. Signed records are read-only; corrections create a new revision.",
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
        ["DEMO-SC-001", "L. Meier", "Quality check · v1.4", "Signed", "18 Nov"],
        ["DEMO-SC-002", "A. Rivera", "Checking the record", "Signed", "19 Nov"],
        ["DEMO-SC-003", "N. Weber", "Checking a change", "Signed", "20 Nov"],
        ["DEMO-SC-004", "C. Mendoza", "Checking the review", "Signed", "21 Nov"],
        ["DEMO-SC-005", "L. Meier", "Quality check · v1.4", "In review", "28 Nov"],
        ["DEMO-SC-006", "A. Rivera", "Quality check · v1.4", "Signed", "02 Dec"],
      ],
    },
    note: "Every record is illustrative. This is a reviewer snapshot; the classroom is where a record is signed. No live company system is connected.",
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
    copy: "Guides, standards and written rules have an owner, a version and a date. A scene can only cite the version the team can see. An approved written standard can become a fixed-start practice draft, pending human approval.",
    tag: "18 documents · 5 shown",
    table: {
      title: "Document list",
      columns: ["Document", "Version", "Owner", "State"],
      rows: [
        ["Quality check standard", "v1.4", "M. Okafor", "Current"],
        ["Record check guide", "v1.4", "A. Rivera", "Current"],
        ["Change check guide", "v1.4", "J. Chen", "Current"],
        ["Review sign-off guide", "v1.4", "K. Patel", "Review due"],
        ["Quality check record", "2026", "M. Okafor", "Read-only"],
      ],
    },
    note: "Document names and versions are illustrative. Drafts never publish without a person.",
  },
  workforce: {
    label: "Workforce",
    kicker: "Workforce / four teams",
    title: "Four teams.",
    accent: "One standard.",
    copy: "The same evidence model and learning engine across four teams, with local context and approved work activity kept intact.",
    tag: "4 teams",
    stats: [
      { label: "Team A", value: "28", note: "Site A" },
      { label: "Team B", value: "34", note: "Site B" },
      { label: "Team C", value: "22", note: "Site C" },
      { label: "Team D", value: "12", note: "Site D" },
    ],
    cards: [
      { title: "Quality check", body: "Request detail, supporting record and the review decision.", meta: "Team A · Site A" },
      { title: "Record check", body: "Supporting records, counts and corrections.", meta: "Team B · Site B" },
      { title: "Change check", body: "Owners, effective dates and approval.", meta: "Team C · Site C" },
      { title: "Review check", body: "Reviewer sign-off and signed records.", meta: "Team D · Site D" },
    ],
    note: "Team counts are illustrative.",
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
        ["Learner record access", "Role-based", "M. Okafor"],
        ["Evidence changes", "Second confirmation", "M. Okafor"],
        ["Connected tools", "None in public demo", "J. Chen"],
        ["AI helper versions", "Second administrator approval", "M. Okafor"],
        ["Retention", "36 months", "Quality lead"],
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
  { label: "L. Meier", meta: "Learner · Team A · Quality reviewer", target: "people" },
  { label: "A. Rivera", meta: "Learner · Team B · Operations analyst", target: "people" },
  { label: "Quality check", meta: "Programme · Team A · Site A", target: "programs" },
  { label: "DEMO-SC-001", meta: "Signed record · 18 Nov 2026", target: "evidence" },
  { label: "Quality check standard", meta: "Document · v1.4", target: "documents" },
  { label: "Practice Studio", meta: "Build · practice design", target: "platform" },
  { label: "Work tools", meta: "Build · real work & approved automation", target: "process" },
  { label: "Build on Pyxis", meta: "Build · AI helpers, records, your own network", target: "build" },
  { label: "Pyxis", meta: "World of Workers · ten departments, fourteen suite guides and Wild Workers", target: "workers" },
  { label: "Open-source bridges", meta: "Build · AutoGPT, n8n, Twenty, Huginn, email checks", target: "bridges" },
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
            A session, <em>built from the standard.</em>
          </h1>
          <p>
            Run the room from one page: the scene, the plan, the teaching team and the
            evidence it captures. Built from the team's own written standard.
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
          <b>Quality check · Team A</b>
        </div>
        <div>
          <span>Audience</span>
          <b>Quality team · Site A · 28 learners</b>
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
                The scene is assembled from the team's own standard, the current checklist and the
                last approved decision. Every claim keeps its source.
              </p>
              <div className="fw-stage__facts">
                <div className="fw-stage__fact">
                  <span>Written standard</span>
                  <b>§4.2</b>
                </div>
                <div className="fw-stage__fact">
                  <span>Standard</span>
                  <b>v1.4</b>
                </div>
                <div className="fw-stage__fact">
                  <span>Last approved</span>
                  <b>18 Nov</b>
                </div>
              </div>
              <div className="fw-source-list">
                <span>
                  <Check /> Quality check standard · v1.4
                </span>
                <span>
                  <Check /> Written standard · current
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
  section: Exclude<StudioSection, "studio" | "platform" | "process" | "build" | "walkthrough" | "workers" | "bridges">;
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
  // The URL query is the single source of truth for the active section, so
  // links, refresh, back/forward and nav clicks all agree without two effects
  // writing each other.
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedSection = searchParams.get("section") ?? searchParams.get("view");
  const section: StudioSection = navGroups.some((group) =>
    group.items.some((item) => item.id === requestedSection),
  )
    ? (requestedSection as StudioSection)
    : "overview";
  const setSection = (next: StudioSection) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("view", next);
    nextParams.delete("section");
    setSearchParams(nextParams, { replace: true });
  };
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
    section === "studio" ||
    section === "platform" ||
    section === "process" ||
    section === "build" ||
    section === "walkthrough" ||
    section === "workers" ||
    section === "bridges"
      ? null
      : studioPanels[section];
  const activeLabel =
    section === "platform"
      ? "Platform additions"
      : section === "process"
        ? "Work tools"
        : section === "build"
          ? "Build on Pyxis"
          : section === "walkthrough"
            ? "Build walkthrough"
            : section === "workers"
              ? "World of Workers"
              : section === "bridges"
                ? "Open-source bridges"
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
        <Link to="/" aria-label="Pyxis home">
          <Brand size={27} />
        </Link>
        <div className="fw-studio__context">
          <b>Your company</b>
          <span>Team A · Team B · Team C · Team D</span>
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
          <Link to="/" aria-label="Pyxis home">
            <Brand size={22} />
          </Link>
          <span>Your company · workspace · demo data</span>
        </div>
        <div className="fw-studio__topline">
          <div className="fw-breadcrumb">
            <span>Your company</span>
            <ChevronRight />
            <span>{activeLabel}</span>
            <ChevronRight />
            <b>
              {section === "studio"
                ? "Quality check"
                : section === "walkthrough"
                  ? "Read-only tour"
                  : section === "workers" || section === "bridges"
                    ? "Interactive demo"
                    : "Sample records"}
            </b>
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
              <span className="fw-identity__avatar">AR</span>
              <span>
                <b>Alex Rivera</b>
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
          <BuildOnGwgDemo onOpenWalkthrough={() => setSection("walkthrough")} />
        ) : section === "walkthrough" ? (
          <BuildWalkthrough onOpenSection={(next) => setSection(next)} />
        ) : section === "workers" ? (
          <WorldOfWorkersDemo />
        ) : section === "bridges" ? (
          <OpenSourceBridgesDemo />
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
                <p className="fw-command__empty">No demo result. Try a team, program or record.</p>
              )}
            </div>
            <p className="fw-command__note">Search covers the sample workspace only. No live search.</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
