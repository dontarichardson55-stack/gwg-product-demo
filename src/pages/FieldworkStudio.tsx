import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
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

type StudioSection =
  | "overview"
  | "people"
  | "programs"
  | "learning"
  | "evidence"
  | "studio"
  | "coach"
  | "documents"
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
      { id: "evidence", label: "Evidence" },
    ],
  },
  {
    label: "Build",
    items: [
      { id: "studio", label: "Classroom Studio", count: "04" },
      { id: "coach", label: "Learning coach" },
      { id: "documents", label: "Documents & SOP" },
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
    title: "What this session covers",
    meta: "Briefing · 5 min",
    time: "00:00",
    headline: "What this session",
    accent: "covers.",
    copy: "Three decisions, one route. The room starts with what the learner can already do, not with a definition.",
    facts: [
      { label: "Route", value: "04 scenes" },
      { label: "Evidence", value: "03 items" },
      { label: "Time", value: "50 min" },
    ],
  },
  {
    n: "02",
    title: "The 24-month clock",
    meta: "Briefing · 5 min",
    time: "00:05",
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
    n: "03",
    title: "Mark the stop conditions",
    meta: "Practice · 15 min",
    time: "00:10",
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
    n: "04",
    title: "A sealed decision",
    meta: "Checkpoint · 10 min",
    time: "00:25",
    headline: "Defend the",
    accent: "decision.",
    copy: "One acceptance, three sources, a manager who disagrees. The record shows the reasoning, not just the outcome.",
    facts: [
      { label: "Sources", value: "03" },
      { label: "Reviewer", value: "M. Keller" },
      { label: "Seal", value: "18 Nov" },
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

const studioPanels: Record<Exclude<StudioSection, "studio">, StudioPanel> = {
  overview: {
    label: "Overview",
    kicker: "Workspace / Monday",
    title: "The workspace,",
    accent: "at a glance.",
    copy: "A live view of the people, programs and evidence that need attention this week. Every value is illustrative.",
    tag: "4 service lines",
    stats: [
      { label: "Learners", value: "128", note: "Across four desks" },
      { label: "Programs", value: "12", note: "6 active this week" },
      { label: "Evidence complete", value: "84%", note: "03 items open" },
      { label: "Reviews due", value: "06", note: "Next 7 days" },
    ],
    table: {
      title: "This week",
      columns: ["Item", "Owner", "State", "When"],
      rows: [
        ["DG acceptance · Basel", "M. Keller", "Review today", "09:30"],
        ["NVOCC documentation · Hamburg", "P. Voss", "2 scenes due", "Wed"],
        ["Incoterms & quoting · Basel", "I. Aebi", "Evidence ready", "Thu"],
        ["Project rail · Houston", "M. Keller", "Sealed", "18 Nov"],
      ],
    },
    cards: [
      {
        title: "One evidence model.",
        body: "Air, ocean, road and rail share the same baseline, manager review and sealed record.",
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
    note: "Overview is a demo view. No live Fracht record is connected.",
  },
  people: {
    label: "People",
    kicker: "People / capability record",
    title: "One record.",
    accent: "Every desk.",
    copy: "The learner record follows the work: role, desk, evidence, manager review and the next date that matters.",
    tag: "128 learners",
    stats: [
      { label: "Ready", value: "76", note: "Above target" },
      { label: "In practice", value: "38", note: "Active this week" },
      { label: "Reviews due", value: "06", note: "Next 7 days" },
    ],
    table: {
      title: "Learner record",
      columns: ["Learner", "Desk", "Programme", "Readiness", "Next review"],
      rows: [
        ["M. Brunner", "Air export · Basel", "DG acceptance", "82 / 100", "18 Nov"],
        ["A. Okafor", "Ocean import · Hamburg", "NVOCC documentation", "74 / 100", "21 Nov"],
        ["J. Castillo", "Road · Basel", "Incoterms & quoting", "68 / 100", "24 Nov"],
        ["K. Tanaka", "Rail · Houston", "Project rail", "91 / 100", "02 Dec"],
        ["S. Ferreira", "Air export · Basel", "DG acceptance", "58 / 100", "28 Nov"],
      ],
    },
    note: "Names and scores are illustrative. No learner data is stored by this demo.",
  },
  programs: {
    label: "Programs",
    kicker: "Programs / built from work",
    title: "Programs built around",
    accent: "real freight work.",
    copy: "Each program starts with a desk decision, a standard and a piece of evidence. The catalogue is small on purpose.",
    tag: "12 programs",
    cards: [
      { title: "DG acceptance", body: "Stop conditions, declaration and packing instruction.", meta: "Air · Basel · 50 min" },
      { title: "NVOCC documentation", body: "House bills, release and the import desk handoff.", meta: "Ocean · Hamburg · 45 min" },
      { title: "Incoterms & quoting", body: "Risk transfer, margin and the customer conversation.", meta: "Road · Basel · 40 min" },
      { title: "Project rail", body: "Axle load, deck height and route clearance.", meta: "Rail · Houston · 60 min" },
      { title: "DG recurrent", body: "The 24-month clock, records and the audit window.", meta: "Air · all desks · 30 min" },
      { title: "Manager review", body: "How to read evidence without reading a dashboard.", meta: "All · managers · 25 min" },
    ],
    note: "Program cards are illustrative. Open Classroom Studio to inspect one session.",
  },
  learning: {
    label: "Learning",
    kicker: "Learning / this week",
    title: "What is live",
    accent: "this week.",
    copy: "Sessions in flight, what is waiting on a reviewer, and where a learner can pick up the next decision.",
    tag: "6 sessions live",
    table: {
      title: "Session board",
      columns: ["Session", "Cohort", "State", "Next"],
      rows: [
        ["DG acceptance / 02", "Basel air · 28", "Live now", "Briefing"],
        ["NVOCC docs / 04", "Hamburg ocean · 18", "In review", "Wed 10:00"],
        ["Incoterms / 03", "Basel road · 22", "Practice", "Thu 09:30"],
        ["Project rail / 01", "Houston rail · 12", "Sealed", "02 Dec"],
        ["DG recurrent / 07", "All air · 46", "Draft", "05 Dec"],
      ],
    },
    note: "Open the classroom from the session board in the full product; this demo keeps it read-only.",
  },
  evidence: {
    label: "Evidence",
    kicker: "Evidence / audit view",
    title: "Dated proof,",
    accent: "not completion.",
    copy: "The standard, the task and the person accountable. Sealed records are read-only; corrections create a new revision.",
    tag: "03 sealed",
    stats: [
      { label: "Sealed", value: "03", note: "Read-only" },
      { label: "In review", value: "02", note: "Manager queue" },
      { label: "Next audit", value: "36 mo", note: "Retention window" },
    ],
    table: {
      title: "Evidence index",
      columns: ["Record", "Learner", "Standard", "State", "Date"],
      rows: [
        ["FRT-SC-001", "M. Brunner", "IATA DGR 1.5", "Sealed", "18 Nov"],
        ["FRT-SC-002", "A. Okafor", "NVOCC desk SOP", "In review", "21 Nov"],
        ["FRT-SC-003", "J. Castillo", "Incoterms 2020", "Sealed", "24 Nov"],
        ["FRT-SC-004", "K. Tanaka", "Project rail SOP", "Draft", "02 Dec"],
      ],
    },
    note: "Every record is illustrative. No Fracht system is connected.",
  },
  coach: {
    label: "Learning coach",
    kicker: "Ori / learning coach",
    title: "Ask across",
    accent: "the work.",
    copy: "Ori sits beside the classroom with the source open. This local demo answers a focused set of questions immediately.",
    tag: "Live demo",
    coach: true,
    note: "Scripted demo responses. No live model or customer data is used.",
  },
  documents: {
    label: "Documents & SOP",
    kicker: "Documents / source of truth",
    title: "The source,",
    accent: "kept current.",
    copy: "SOPs, tariffs and standards have an owner, a version and a date. A scene can only cite the version the desk can see.",
    tag: "18 documents",
    table: {
      title: "Document register",
      columns: ["Document", "Version", "Owner", "State"],
      rows: [
        ["DG desk SOP", "v4.2", "P. Voss", "Current"],
        ["NVOCC import SOP", "v2.8", "A. Okafor", "Current"],
        ["Incoterms guide", "2020", "I. Aebi", "Current"],
        ["Project rail SOP", "v1.6", "K. Tanaka", "Review due"],
        ["DG training record", "2026", "M. Keller", "Read-only"],
      ],
    },
    note: "Document names and versions are illustrative.",
  },
  workforce: {
    label: "Workforce",
    kicker: "Workforce / four service lines",
    title: "Four service lines.",
    accent: "One standard.",
    copy: "The same evidence model across air, ocean, road and rail, with the desk context kept intact.",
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
    copy: "Roles, connected tools and the evidence policy. The public demo shows the shape of the controls, not a live admin console.",
    tag: "Demo boundary",
    table: {
      title: "Controls",
      columns: ["Control", "Setting", "Owner"],
      rows: [
        ["Learner record access", "Role-scoped", "M. Keller"],
        ["Evidence writes", "Second confirmation", "M. Keller"],
        ["Connected tools", "None in public demo", "I. Aebi"],
        ["Retention", "36 months", "Compliance"],
        ["Session reset", "On page reload", "Demo"],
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
  { label: "A. Okafor", meta: "Learner · Ocean import · Hamburg", target: "people" },
  { label: "DG acceptance", meta: "Programme · Air · Basel", target: "programs" },
  { label: "FRT-SC-001", meta: "Sealed record · 18 Nov 2026", target: "evidence" },
  { label: "DG desk SOP", meta: "Document · v4.2", target: "documents" },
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
            A session, <em>composed.</em>
          </h1>
          <p>
            Run the room from one page: the scene, the route, the teaching team and the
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
            {sealed ? "Session sealed" : "Publish session"}
            {sealed ? <Check /> : <ArrowUpRight />}
          </button>
        </div>
      </div>

      <div className="fw-studio__tabs">
        <button type="button" aria-pressed={tab === "run"} onClick={() => setTab("run")}>
          Run / live room
        </button>
        <button type="button" aria-pressed={tab === "build"} onClick={() => setTab("build")}>
          Build from SOP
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
          <span>Route</span>
          <b>
            04 scenes · <em>50 min</em>
          </b>
        </div>
        <div>
          <span>Evidence</span>
          <b>{sealed ? "03 items · sealed" : "03 items · in draft"}</b>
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
            <span>{tab === "run" ? `Scene / ${current.n} · live` : "Build / source to scene"}</span>
                          <span className="fw-state-pill">
                {sealed ? "Sealed" : tab === "build" ? "SOP linked" : "On air"}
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
                From SOP to
                <br />
                <em>scene.</em>
              </h2>
              <p>
                The scene is assembled from the desk's own SOP, the current tariff and the
                last approved decision. Every claim keeps its source.
              </p>
              <div className="fw-stage__facts">
                <div className="fw-stage__fact">
                  <span>Desk SOP</span>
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
                  <Check /> Fracht DG desk SOP · v4.2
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
                ? "4 of 4 scenes mapped. The record is sealed and read-only."
                : "2 of 4 scenes mapped. The seal is not ready yet."}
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
  section: Exclude<StudioSection, "studio">;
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
              <span className="fw-mono">Ori / local demo</span>
              <h2>Ask a cited question.</h2>
            </div>
            <span className="fw-state-pill">Live</span>
          </div>
          <OriChat />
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
  const [section, setSection] = useState<StudioSection>("overview");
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

  const panel = section === "studio" ? null : studioPanels[section];
  const activeLabel = panel?.label ?? "Classroom Studio";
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
          <span>150+ offices · 50+ countries</span>
          <span>Guest workspace</span>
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
          <span>Fracht Group · guest</span>
        </div>
        <div className="fw-studio__topline">
          <div className="fw-breadcrumb">
            <span>Fracht Group</span>
            <ChevronRight />
            <span>{activeLabel}</span>
            <ChevronRight />
            <b>{section === "studio" ? "DG acceptance" : "Demo data"}</b>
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
            <p className="fw-command__note">Search is local and illustrative. No live index.</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
