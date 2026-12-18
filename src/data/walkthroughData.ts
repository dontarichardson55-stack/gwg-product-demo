/**
 * ILLUSTRATIVE DATA for the full platform walkthrough.
 *
 * Fracht Group is a real company. Its public profile — Basel, founded 1955,
 * 150+ offices, four service lines, air/ocean/road/rail — frames this demo.
 * Every learner, score, date, member, note, scorecard and guide below is
 * invented for the demo. None of it came from Fracht, and none of it is read
 * from or written to a Fracht system.
 */

export type Division = "Air" | "Ocean" | "Road" | "Rail";
export type LearnerStatus = "ON TRACK" | "WATCH" | "NEEDS SUPPORT";
export type LearningStatus = "NOT STARTED" | "IN PROGRESS" | "COMPLETE";
export type ProgramPhase = "Baseline" | "In progress" | "Measured";

export type Skill = {
  name: string;
  score: number;
  target: number;
};

export type LearningItem = {
  id: string;
  title: string;
  type: string;
  due: string;
  status: LearningStatus;
  progress: number;
  modules: string[];
  programId: string;
};

export type Learner = {
  id: string;
  name: string;
  initials: string;
  role: string;
  division: Division;
  location: string;
  manager: string;
  email: string;
  employeeId: string;
  startDate: string;
  status: LearnerStatus;
  baseline: number;
  target: number;
  current: number;
  stepsComplete: number;
  stepsTotal: number;
  lastActive: string;
  nextReview: string;
  skills: Skill[];
  path: LearningItem[];
  managerNote: string;
  memory: string;
};

export type ProgramModule = {
  id: string;
  name: string;
  done: boolean;
};

export type Program = {
  id: string;
  name: string;
  division: Division;
  role: string;
  learners: number;
  progress: number;
  phase: ProgramPhase;
  owner: string;
  modules: ProgramModule[];
  source?: string;
};

export type ScorecardCompetency = {
  name: string;
  baseline: number;
  measured: number;
};

export type Scorecard = {
  id: string;
  division: Division;
  location: string;
  program: string;
  sealed: string;
  covered: number;
  baseline: number;
  measured: number;
  digest: string;
  competencies: ScorecardCompetency[];
};

export type ActivityItem = {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "primary" | "gold" | "muted";
};

export type Member = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "Learner";
  status: "Active" | "Invited";
};

export type SopSection = {
  heading: string;
  body: string;
};

export type SopCompetency = {
  name: string;
  coverage: string;
  weight: number;
};

export const DIVISION_LABEL: Record<Division, string> = {
  Air: "Air Freight",
  Ocean: "Ocean Freight",
  Road: "Road Freight",
  Rail: "Rail Freight",
};

export const DIVISION_TONE: Record<Division, string> = {
  Air: "border-sky-300/60 bg-sky-50 text-sky-800",
  Ocean: "border-cyan-300/60 bg-cyan-50 text-cyan-800",
  Road: "border-amber-300/60 bg-amber-50 text-amber-800",
  Rail: "border-violet-300/60 bg-violet-50 text-violet-800",
};

export const LEARNERS: Learner[] = [
  {
    id: "m-brunner",
    name: "M. Brunner",
    initials: "MB",
    role: "Air export agent",
    division: "Air",
    location: "Basel HQ",
    manager: "Lena Vogt",
    email: "m.brunner@fracht.example",
    employeeId: "FR-1042",
    startDate: "12 Mar 2019",
    status: "ON TRACK",
    baseline: 46,
    target: 82,
    current: 71,
    stepsComplete: 5,
    stepsTotal: 8,
    lastActive: "Today · 09:42",
    nextReview: "27 Nov 2026",
    skills: [
      { name: "DG classification & UN numbers", score: 72, target: 85 },
      { name: "Acceptance checklist", score: 68, target: 85 },
      { name: "Lithium battery consignments", score: 54, target: 80 },
      { name: "Air export documentation", score: 80, target: 85 },
      { name: "Customer escalation", score: 64, target: 75 },
    ],
    path: [
      {
        id: "dgr-recurrent",
        title: "DGR 7.3 — recurrent acceptance",
        type: "Recurrent · 3 modules",
        due: "27 Nov 2026",
        status: "IN PROGRESS",
        progress: 67,
        modules: [
          "Read the DGR 67th edition changes",
          "Work the acceptance checklist drill",
          "Sit the 7.3 competency assessment",
        ],
        programId: "dg-acceptance",
      },
      {
        id: "lithium",
        title: "Lithium batteries — UN3480 / UN3481",
        type: "Applied drill · 3 modules",
        due: "01 Dec 2026",
        status: "NOT STARTED",
        progress: 0,
        modules: [
          "Section II consignment limits",
          "Mark and label check",
          "Counter acceptance drill",
        ],
        programId: "dg-acceptance",
      },
      {
        id: "tariff",
        title: "2026 tariff & de minimis update",
        type: "Knowledge refresh · 2 modules",
        due: "04 Dec 2026",
        status: "NOT STARTED",
        progress: 0,
        modules: ["US de minimis suspension", "EU parcel duty change"],
        programId: "tariff-update",
      },
    ],
    managerNote:
      "Ready for DG acceptance sign-off after one more drill. Pair with A. Okafor on the checklist.",
    memory:
      "Self-reported: wants to move from air export to the DG desk.",
  },
  {
    id: "a-okafor",
    name: "A. Okafor",
    initials: "AO",
    role: "Ocean import coordinator",
    division: "Ocean",
    location: "Hamburg",
    manager: "Pieter de Vries",
    email: "a.okafor@fracht.example",
    employeeId: "FR-1187",
    startDate: "04 Sep 2021",
    status: "WATCH",
    baseline: 41,
    target: 78,
    current: 63,
    stepsComplete: 3,
    stepsTotal: 8,
    lastActive: "Today · 08:18",
    nextReview: "24 Nov 2026",
    skills: [
      { name: "ISF / AMS filing", score: 61, target: 82 },
      { name: "NVOCC documentation", score: 67, target: 82 },
      { name: "Exception handling", score: 58, target: 78 },
      { name: "Customer notice", score: 64, target: 78 },
    ],
    path: [
      {
        id: "nvocc",
        title: "NVOCC documentation & ISF/AMS",
        type: "Role path · 4 modules",
        due: "01 Dec 2026",
        status: "IN PROGRESS",
        progress: 50,
        modules: [
          "Eight ISF elements",
          "AMS cut-off drill",
          "Exception notice",
          "Filing review",
        ],
        programId: "nvocc",
      },
      {
        id: "suez",
        title: "Suez return & Hormuz exception",
        type: "Applied scenario",
        due: "05 Dec 2026",
        status: "NOT STARTED",
        progress: 0,
        modules: ["Routing choice", "Customer notice", "Cost impact"],
        programId: "nvocc",
      },
    ],
    managerNote:
      "Filing accuracy is improving; exception notice still needs a manager review before send.",
    memory:
      "Self-reported: wants more confidence handling customer calls during a late filing.",
  },
  {
    id: "j-castillo",
    name: "J. Castillo",
    initials: "JC",
    role: "Customs entry writer",
    division: "Ocean",
    location: "Hamburg",
    manager: "Lena Vogt",
    email: "j.castillo@fracht.example",
    employeeId: "FR-1214",
    startDate: "18 Jan 2022",
    status: "ON TRACK",
    baseline: 52,
    target: 84,
    current: 77,
    stepsComplete: 6,
    stepsTotal: 8,
    lastActive: "Yesterday · 16:04",
    nextReview: "02 Dec 2026",
    skills: [
      { name: "Customs classification", score: 82, target: 88 },
      { name: "Entry documentation", score: 79, target: 86 },
      { name: "Duty & VAT", score: 74, target: 84 },
      { name: "Customer clearance updates", score: 72, target: 82 },
    ],
    path: [
      {
        id: "tariff-customs",
        title: "2026 tariff & de minimis update",
        type: "Knowledge refresh · 2 modules",
        due: "04 Dec 2026",
        status: "IN PROGRESS",
        progress: 50,
        modules: ["US de minimis suspension", "EU parcel duty change"],
        programId: "tariff-update",
      },
    ],
    managerNote:
      "Strong on classification. Use as a peer reviewer for the next customs cohort.",
    memory:
      "Self-reported: prefers written examples over live role-play.",
  },
  {
    id: "k-tanaka",
    name: "K. Tanaka",
    initials: "KT",
    role: "Project rail engineer",
    division: "Rail",
    location: "Houston",
    manager: "Marco Reyes",
    email: "k.tanaka@fracht.example",
    employeeId: "FR-1263",
    startDate: "07 Jun 2023",
    status: "NEEDS SUPPORT",
    baseline: 35,
    target: 81,
    current: 58,
    stepsComplete: 2,
    stepsTotal: 8,
    lastActive: "Yesterday · 11:26",
    nextReview: "01 Dec 2026",
    skills: [
      { name: "Load engineering", score: 56, target: 84 },
      { name: "Axle & weight limits", score: 61, target: 84 },
      { name: "Route clearance", score: 52, target: 80 },
      { name: "Site handover", score: 63, target: 78 },
    ],
    path: [
      {
        id: "rail-load",
        title: "Project rail load engineering",
        type: "Role path · 6 modules",
        due: "08 Dec 2026",
        status: "IN PROGRESS",
        progress: 33,
        modules: [
          "16-axle flatcar limits",
          "Load distribution",
          "Route clearance",
          "Lift plan",
          "Site handover",
          "Final review",
        ],
        programId: "rail",
      },
    ],
    managerNote:
      "Needs a supervised load plan before the next Houston departure. Book a 30-minute review.",
    memory:
      "Self-reported: new to project rail; wants more time on route clearance.",
  },
  {
    id: "s-ferreira",
    name: "S. Ferreira",
    initials: "SF",
    role: "Cross-border dispatcher",
    division: "Road",
    location: "Basel HQ",
    manager: "Lena Vogt",
    email: "s.ferreira@fracht.example",
    employeeId: "FR-1098",
    startDate: "22 Nov 2020",
    status: "ON TRACK",
    baseline: 44,
    target: 78,
    current: 69,
    stepsComplete: 4,
    stepsTotal: 8,
    lastActive: "Today · 07:55",
    nextReview: "03 Dec 2026",
    skills: [
      { name: "Incoterms 2020", score: 71, target: 82 },
      { name: "Cross-border quoting", score: 68, target: 82 },
      { name: "Duty & VAT", score: 62, target: 78 },
      { name: "Carrier handover", score: 75, target: 80 },
    ],
    path: [
      {
        id: "incoterms",
        title: "Incoterms 2020 & cross-border quoting",
        type: "Role path · 5 modules",
        due: "06 Dec 2026",
        status: "IN PROGRESS",
        progress: 60,
        modules: [
          "CIF vs DDP",
          "Duty & VAT",
          "Quote build",
          "Carrier handover",
          "Review",
        ],
        programId: "incoterms",
      },
    ],
    managerNote:
      "Good with carriers. Needs one more DDP quote review before handling key accounts alone.",
    memory:
      "Self-reported: wants a template for DDP quotes to reduce rework.",
  },
];

export const PROGRAMS: Program[] = [
  {
    id: "dg-acceptance",
    name: "DG acceptance — IATA DGR 7.3",
    division: "Air",
    role: "Air export & DG desk",
    learners: 28,
    progress: 86,
    phase: "Measured",
    owner: "Lena Vogt",
    source: "DEMO-AIR-DG-014",
    modules: [
      { id: "dg-1", name: "DGR 67th edition changes", done: true },
      { id: "dg-2", name: "Acceptance checklist drill", done: true },
      { id: "dg-3", name: "7.3 competency assessment", done: true },
    ],
  },
  {
    id: "nvocc",
    name: "NVOCC documentation & ISF/AMS filing",
    division: "Ocean",
    role: "Ocean import",
    learners: 34,
    progress: 64,
    phase: "In progress",
    owner: "Pieter de Vries",
    modules: [
      { id: "nv-1", name: "Eight ISF elements", done: true },
      { id: "nv-2", name: "AMS cut-off drill", done: true },
      { id: "nv-3", name: "Exception notice", done: false },
      { id: "nv-4", name: "Filing review", done: false },
    ],
  },
  {
    id: "incoterms",
    name: "Incoterms 2020 & cross-border quoting",
    division: "Road",
    role: "Cross-border dispatch",
    learners: 22,
    progress: 49,
    phase: "Baseline",
    owner: "Lena Vogt",
    modules: [
      { id: "in-1", name: "CIF vs DDP", done: true },
      { id: "in-2", name: "Duty & VAT", done: false },
      { id: "in-3", name: "Quote build", done: false },
      { id: "in-4", name: "Carrier handover", done: false },
      { id: "in-5", name: "Review", done: false },
    ],
  },
  {
    id: "rail",
    name: "Project rail load engineering",
    division: "Rail",
    role: "Project rail",
    learners: 12,
    progress: 91,
    phase: "Measured",
    owner: "Marco Reyes",
    modules: [
      { id: "rl-1", name: "16-axle flatcar limits", done: true },
      { id: "rl-2", name: "Load distribution", done: true },
      { id: "rl-3", name: "Route clearance", done: true },
      { id: "rl-4", name: "Lift plan", done: true },
      { id: "rl-5", name: "Site handover", done: true },
      { id: "rl-6", name: "Final review", done: false },
    ],
  },
];

export const SCORECARDS: Scorecard[] = [
  {
    id: "DEMO-SC-001",
    division: "Air",
    location: "Basel HQ",
    program: "DG acceptance — IATA DGR 7.3",
    sealed: "18 Nov 2026",
    covered: 28,
    baseline: 46,
    measured: 82,
    digest: "demo:sha256:4c1a…",
    competencies: [
      { name: "DG classification & UN numbers", baseline: 44, measured: 84 },
      { name: "Acceptance checklist", baseline: 48, measured: 86 },
      { name: "Lithium battery consignments", baseline: 41, measured: 78 },
      { name: "Documentation", baseline: 52, measured: 82 },
      { name: "Escalation & hold", baseline: 45, measured: 79 },
    ],
  },
  {
    id: "DEMO-SC-002",
    division: "Ocean",
    location: "Hamburg",
    program: "NVOCC documentation & ISF/AMS filing",
    sealed: "13 Nov 2026",
    covered: 34,
    baseline: 41,
    measured: 78,
    digest: "demo:sha256:9f03…",
    competencies: [
      { name: "ISF elements", baseline: 39, measured: 80 },
      { name: "AMS filing", baseline: 43, measured: 77 },
      { name: "Exception handling", baseline: 38, measured: 74 },
      { name: "Customer notice", baseline: 44, measured: 81 },
    ],
  },
  {
    id: "DEMO-SC-003",
    division: "Road",
    location: "Basel HQ",
    program: "Incoterms 2020 & cross-border quoting",
    sealed: "06 Nov 2026",
    covered: 22,
    baseline: 38,
    measured: 74,
    digest: "demo:sha256:2b7d…",
    competencies: [
      { name: "Incoterms 2020", baseline: 40, measured: 78 },
      { name: "Cross-border quoting", baseline: 36, measured: 72 },
      { name: "Duty & VAT", baseline: 35, measured: 70 },
      { name: "Carrier handover", baseline: 41, measured: 76 },
    ],
  },
  {
    id: "DEMO-SC-004",
    division: "Rail",
    location: "Houston",
    program: "Project rail load engineering",
    sealed: "30 Oct 2026",
    covered: 12,
    baseline: 35,
    measured: 81,
    digest: "demo:sha256:6e91…",
    competencies: [
      { name: "Load engineering", baseline: 34, measured: 83 },
      { name: "Axle & weight limits", baseline: 37, measured: 82 },
      { name: "Route clearance", baseline: 32, measured: 78 },
      { name: "Site handover", baseline: 37, measured: 81 },
    ],
  },
];

export const ACTIVITY: ActivityItem[] = [
  {
    id: "a-1",
    title: "Learning review completed",
    detail: "M. Brunner · DG acceptance — IATA DGR 7.3",
    time: "Today · 09:42",
    tone: "primary",
  },
  {
    id: "a-2",
    title: "Baseline recorded",
    detail: "Project rail load engineering · 12 learners",
    time: "Today · 08:15",
    tone: "gold",
  },
  {
    id: "a-3",
    title: "Scorecard sealed",
    detail: "NVOCC documentation & ISF/AMS · DEMO-SC-002",
    time: "Yesterday · 16:30",
    tone: "muted",
  },
  {
    id: "a-4",
    title: "Practice session finished",
    detail: "A. Okafor · Suez return & Hormuz exception",
    time: "Yesterday · 14:18",
    tone: "primary",
  },
  {
    id: "a-5",
    title: "Guide revision uploaded",
    detail: "DEMO-AIR-DG-014 · Rev 7.2 · Basel DG desk",
    time: "18 Nov 2026",
    tone: "gold",
  },
];

export const MEMBERS: Member[] = [
  {
    id: "mem-1",
    name: "Lena Vogt",
    email: "lena.vogt@fracht.example",
    role: "Admin",
    status: "Active",
  },
  {
    id: "mem-2",
    name: "Pieter de Vries",
    email: "pieter.devries@fracht.example",
    role: "Manager",
    status: "Active",
  },
  {
    id: "mem-3",
    name: "Marco Reyes",
    email: "marco.reyes@fracht.example",
    role: "Manager",
    status: "Active",
  },
  {
    id: "mem-4",
    name: "M. Brunner",
    email: "m.brunner@fracht.example",
    role: "Learner",
    status: "Active",
  },
  {
    id: "mem-5",
    name: "A. Okafor",
    email: "a.okafor@fracht.example",
    role: "Learner",
    status: "Active",
  },
  {
    id: "mem-6",
    name: "J. Castillo",
    email: "j.castillo@fracht.example",
    role: "Learner",
    status: "Invited",
  },
];

export const SOP_SECTIONS: SopSection[] = [
  {
    heading: "1. Purpose",
    body: "This illustrative guide describes a generic acceptance check for dangerous goods consignments at a demo air-export desk. It is not a Fracht-controlled document and does not describe a customer procedure.",
  },
  {
    heading: "2. Scope",
    body: "All consignments with a UN number, including lithium batteries (UN3480 / UN3481), except Class 7 radioactive and infectious substances, which escalate to the DG manager.",
  },
  {
    heading: "3. Roles and responsibilities",
    body: "Acceptance agent: performs the seven checks, stops non-compliant tenders, and records the decision. DG manager: resolves ambiguity, approves state and operator variations, and owns the escalation log. Duty manager: decides rebooking, customer notification, and hold release.",
  },
  {
    heading: "4. Acceptance sequence",
    body: "4.1 Confirm the shipper declaration (DGD) is signed by a trained shipper and matches the booking.\n4.2 Check UN number and proper shipping name against the DGR 67th edition.\n4.3 Check class or division, subsidiary risk, and packing group against the declaration.\n4.4 Check quantity, packing instruction, and net quantity limits.\n4.5 Check packaging, marks, labels, overpack markings, and the lithium battery mark.\n4.6 Check state and operator variations, and any forbidden or hidden dangerous goods.\n4.7 Record the decision: accepted, stopped, or escalated. If stopped, do not break the hold; notify the duty manager.",
  },
  {
    heading: "5. Stop conditions",
    body: "• UN number or proper shipping name missing.\n• Packing group declared does not match the packing.\n• DGD unsigned, altered, or inconsistent with the booking.\n• Lithium battery mark missing or Section II limits exceeded.\n• Overpack label missing or not visible.",
  },
  {
    heading: "6. Escalation",
    body: "Stop the acceptance, place the consignment in the DG hold, notify the duty manager within 15 minutes, and record the reason in the acceptance log. Do not release on a verbal instruction.",
  },
  {
    heading: "7. Records and retention",
    body: "Keep the DGD, acceptance checklist, and decision record for at least 36 months. Recurrent DGR training is due within 24 months. The 67th edition applies from 1 January 2026.",
  },
  {
    heading: "8. Revision history",
    body: "7.2 — added the lithium battery Section II check and the 2026 tariff reference.\n7.1 — aligned stop conditions with DGR 66th edition.",
  },
];

export const SAMPLE_SOP_META = {
  name: "DEMO-AIR-DG-014_DG_Acceptance_Guide.md",
  title: "Dangerous Goods Acceptance Guide",
  docId: "DEMO-AIR-DG-014",
  revision: "7.2",
  effective: "01 Oct 2026",
  owner: "Demo DG Desk",
  pages: 3,
};

export const SAMPLE_SOP = [
  "DEMO AIR — DANGEROUS GOODS ACCEPTANCE GUIDE",
  `Document ${SAMPLE_SOP_META.docId} · Revision ${SAMPLE_SOP_META.revision} · Effective ${SAMPLE_SOP_META.effective} · Owner: ${SAMPLE_SOP_META.owner}`,
  "ILLUSTRATIVE DEMO DOCUMENT — modelled on public IATA DGR acceptance practice. Not a Fracht controlled document.",
  "",
  ...SOP_SECTIONS.flatMap((section) => [section.heading, section.body, ""]),
].join("\n");

export const SOP_COMPETENCIES: SopCompetency[] = [
  { name: "DGR classification & UN numbers", coverage: "4.2–4.3", weight: 30 },
  { name: "Acceptance checklist", coverage: "4.1–4.7", weight: 30 },
  { name: "Lithium battery consignments", coverage: "2, 4.5, 5", weight: 20 },
  { name: "Records, hold & escalation", coverage: "6–7", weight: 20 },
];

export const NOTIFICATIONS = [
  {
    id: "n-1",
    title: "18 reviews due this week",
    detail: "Air and ocean desks · manager review",
    target: "people" as const,
  },
  {
    id: "n-2",
    title: "DEMO-SC-001 is sealed",
    detail: "DG acceptance · 28 learners covered",
    target: "evidence" as const,
  },
  {
    id: "n-3",
    title: "Guide revision needs mapping",
    detail: "DEMO-AIR-DG-014 · Rev 7.2",
    target: "documents" as const,
  },
];
