/**
 * ILLUSTRATIVE DATA for the sample workspace walkthrough.
 *
 * One general quality-check example is used across four sample teams and four
 * sample sites. Every learner, score, date, member, note, scorecard and guide
 * below is invented for the demo. None of it comes from a real company, and
 * none of it is read from or written to a real company system.
 */

export type Division = "Team A" | "Team B" | "Team C" | "Team D";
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
  "Team A": "Team A",
  "Team B": "Team B",
  "Team C": "Team C",
  "Team D": "Team D",
};

export const DIVISION_TONE: Record<Division, string> = {
  "Team A": "border-sky-300/60 bg-sky-50 text-sky-800",
  "Team B": "border-cyan-300/60 bg-cyan-50 text-cyan-800",
  "Team C": "border-amber-300/60 bg-amber-50 text-amber-800",
  "Team D": "border-violet-300/60 bg-violet-50 text-violet-800",
};

export const LEARNERS: Learner[] = [
  {
    id: "l-meier",
    name: "L. Meier",
    initials: "LM",
    role: "Quality reviewer",
    division: "Team A",
    location: "Site A",
    manager: "Alex Rivera",
    email: "l.meier@example.com",
    employeeId: "QC-1042",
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
      { name: "Request detail check", score: 72, target: 85 },
      { name: "Stop conditions", score: 68, target: 85 },
      { name: "Supporting record check", score: 54, target: 80 },
      { name: "Decision record", score: 80, target: 85 },
      { name: "Reviewer conversation", score: 64, target: 75 },
    ],
    path: [
      {
        id: "quality-check-core",
        title: "Quality check — three checks",
        type: "Recurrent · 3 modules",
        due: "27 Nov 2026",
        status: "IN PROGRESS",
        progress: 67,
        modules: [
          "Read the quality check standard v1.4",
          "Work the stop-condition drill",
          "Sit the quality check assessment",
        ],
        programId: "quality-check",
      },
      {
        id: "supporting-record",
        title: "Supporting record — match and count",
        type: "Applied drill · 3 modules",
        due: "01 Dec 2026",
        status: "NOT STARTED",
        progress: 0,
        modules: ["Match the record to the request", "Correct the count", "Reviewer sign-off drill"],
        programId: "quality-check",
      },
      {
        id: "standard-refresh",
        title: "Quality standard refresh — 2026",
        type: "Knowledge refresh · 2 modules",
        due: "04 Dec 2026",
        status: "NOT STARTED",
        progress: 0,
        modules: ["What changed in v1.4", "Where the written standard lives"],
        programId: "quality-refresh",
      },
    ],
    managerNote:
      "Ready for quality review sign-off after one more drill. Pair with A. Rivera on the checklist.",
    memory:
      "Self-reported: wants to move from checking requests to signing records.",
  },
  {
    id: "a-rivera",
    name: "A. Rivera",
    initials: "AR",
    role: "Operations analyst",
    division: "Team B",
    location: "Site B",
    manager: "M. Okafor",
    email: "a.rivera@example.com",
    employeeId: "QC-1187",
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
      { name: "Record matching", score: 61, target: 82 },
      { name: "Count correction", score: 67, target: 82 },
      { name: "Exception handling", score: 58, target: 78 },
      { name: "Requester notice", score: 64, target: 78 },
    ],
    path: [
      {
        id: "record-check",
        title: "Checking the record",
        type: "Role path · 4 modules",
        due: "01 Dec 2026",
        status: "IN PROGRESS",
        progress: 50,
        modules: [
          "Read the supporting record",
          "Match the reference and the date",
          "Write the correction note",
          "Hand off to the reviewer",
        ],
        programId: "quality-record",
      },
      {
        id: "record-exception",
        title: "When the record does not match",
        type: "Applied scenario",
        due: "05 Dec 2026",
        status: "NOT STARTED",
        progress: 0,
        modules: ["Stop or correct", "Requester notice", "Next step"],
        programId: "quality-record",
      },
    ],
    managerNote:
      "Record accuracy is improving; the correction notice still needs a reviewer check before send.",
    memory:
      "Self-reported: wants more confidence handling requester calls during a late record.",
  },
  {
    id: "j-chen",
    name: "J. Chen",
    initials: "JC",
    role: "Team lead",
    division: "Team C",
    location: "Site C",
    manager: "Alex Rivera",
    email: "j.chen@example.com",
    employeeId: "QC-1214",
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
      { name: "Change request check", score: 82, target: 88 },
      { name: "Owner and effective date", score: 79, target: 86 },
      { name: "Approval before publish", score: 74, target: 84 },
      { name: "Team update", score: 72, target: 82 },
    ],
    path: [
      {
        id: "change-check",
        title: "Checking a change",
        type: "Knowledge refresh · 2 modules",
        due: "04 Dec 2026",
        status: "IN PROGRESS",
        progress: 50,
        modules: ["Owner and effective date", "Approval before publish"],
        programId: "quality-refresh",
      },
    ],
    managerNote:
      "Strong on change control. Use as a peer reviewer for the next change cohort.",
    memory:
      "Self-reported: prefers written examples over live role-play.",
  },
  {
    id: "k-patel",
    name: "K. Patel",
    initials: "KP",
    role: "Quality checker",
    division: "Team D",
    location: "Site D",
    manager: "M. Okafor",
    email: "k.patel@example.com",
    employeeId: "QC-1263",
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
      { name: "Reviewer sign-off", score: 56, target: 84 },
      { name: "Evidence check", score: 61, target: 84 },
      { name: "Signed record", score: 52, target: 80 },
      { name: "Read-only retention", score: 63, target: 78 },
    ],
    path: [
      {
        id: "review-check",
        title: "Checking the review",
        type: "Role path · 6 modules",
        due: "08 Dec 2026",
        status: "IN PROGRESS",
        progress: 33,
        modules: [
          "Read the review request",
          "Check the named reviewer",
          "Lock the evidence",
          "Sign the record",
          "Set the retention date",
          "Final review",
        ],
        programId: "quality-review",
      },
    ],
    managerNote:
      "Needs a supervised sign-off before the next review cycle. Book a 30-minute review.",
    memory:
      "Self-reported: new to review sign-off; wants more time on evidence checks.",
  },
];

export const PROGRAMS: Program[] = [
  {
    id: "quality-check",
    name: "Quality check — three checks",
    division: "Team A",
    role: "Quality team · Site A",
    learners: 28,
    progress: 86,
    phase: "Measured",
    owner: "M. Okafor",
    source: "DEMO-QC-014",
    modules: [
      { id: "qc-1", name: "Quality check standard v1.4", done: true },
      { id: "qc-2", name: "Stop-condition drill", done: true },
      { id: "qc-3", name: "Quality check assessment", done: true },
    ],
  },
  {
    id: "quality-record",
    name: "Checking the record",
    division: "Team B",
    role: "Operations team · Site B",
    learners: 34,
    progress: 64,
    phase: "In progress",
    owner: "A. Rivera",
    modules: [
      { id: "qr-1", name: "Read the supporting record", done: true },
      { id: "qr-2", name: "Match the reference and the date", done: true },
      { id: "qr-3", name: "Write the correction note", done: false },
      { id: "qr-4", name: "Hand off to the reviewer", done: false },
    ],
  },
  {
    id: "quality-refresh",
    name: "Checking a change",
    division: "Team C",
    role: "Team leads · Site C",
    learners: 22,
    progress: 49,
    phase: "Baseline",
    owner: "J. Chen",
    modules: [
      { id: "qc-1", name: "Owner and effective date", done: true },
      { id: "qc-2", name: "Approval before publish", done: false },
      { id: "qc-3", name: "Inform the team", done: false },
      { id: "qc-4", name: "Record the version", done: false },
      { id: "qc-5", name: "Review", done: false },
    ],
  },
  {
    id: "quality-review",
    name: "Checking the review",
    division: "Team D",
    role: "Quality checkers · Site D",
    learners: 12,
    progress: 91,
    phase: "Measured",
    owner: "K. Patel",
    modules: [
      { id: "rv-1", name: "Read the review request", done: true },
      { id: "rv-2", name: "Check the named reviewer", done: true },
      { id: "rv-3", name: "Lock the evidence", done: true },
      { id: "rv-4", name: "Sign the record", done: true },
      { id: "rv-5", name: "Set the retention date", done: true },
      { id: "rv-6", name: "Final review", done: false },
    ],
  },
];

export const SCORECARDS: Scorecard[] = [
  {
    id: "DEMO-SC-001",
    division: "Team A",
    location: "Site A",
    program: "Quality check — three checks",
    sealed: "18 Nov 2026",
    covered: 28,
    baseline: 46,
    measured: 82,
    digest: "demo:sha256:4c1a…",
    competencies: [
      { name: "Request detail check", baseline: 44, measured: 84 },
      { name: "Stop conditions", baseline: 48, measured: 86 },
      { name: "Supporting record check", baseline: 41, measured: 78 },
      { name: "Decision record", baseline: 52, measured: 82 },
      { name: "Reviewer sign-off", baseline: 45, measured: 79 },
    ],
  },
  {
    id: "DEMO-SC-002",
    division: "Team B",
    location: "Site B",
    program: "Checking the record",
    sealed: "13 Nov 2026",
    covered: 34,
    baseline: 41,
    measured: 78,
    digest: "demo:sha256:9f03…",
    competencies: [
      { name: "Record matching", baseline: 39, measured: 80 },
      { name: "Count correction", baseline: 43, measured: 77 },
      { name: "Exception handling", baseline: 38, measured: 74 },
      { name: "Requester notice", baseline: 44, measured: 81 },
    ],
  },
  {
    id: "DEMO-SC-003",
    division: "Team C",
    location: "Site C",
    program: "Checking a change",
    sealed: "06 Nov 2026",
    covered: 22,
    baseline: 38,
    measured: 74,
    digest: "demo:sha256:2b7d…",
    competencies: [
      { name: "Owner and effective date", baseline: 40, measured: 78 },
      { name: "Approval before publish", baseline: 36, measured: 72 },
      { name: "Team update", baseline: 35, measured: 70 },
      { name: "Version record", baseline: 41, measured: 76 },
    ],
  },
  {
    id: "DEMO-SC-004",
    division: "Team D",
    location: "Site D",
    program: "Checking the review",
    sealed: "30 Oct 2026",
    covered: 12,
    baseline: 35,
    measured: 81,
    digest: "demo:sha256:6e91…",
    competencies: [
      { name: "Reviewer sign-off", baseline: 34, measured: 83 },
      { name: "Evidence check", baseline: 37, measured: 82 },
      { name: "Signed record", baseline: 32, measured: 78 },
      { name: "Read-only retention", baseline: 37, measured: 81 },
    ],
  },
];

export const ACTIVITY: ActivityItem[] = [
  {
    id: "a-1",
    title: "Learning review completed",
    detail: "L. Meier · Quality check — three checks",
    time: "Today · 09:42",
    tone: "primary",
  },
  {
    id: "a-2",
    title: "Baseline recorded",
    detail: "Checking the record · 18 learners",
    time: "Today · 08:15",
    tone: "gold",
  },
  {
    id: "a-3",
    title: "Scorecard sealed",
    detail: "Checking a change · DEMO-SC-003",
    time: "Yesterday · 16:30",
    tone: "muted",
  },
  {
    id: "a-4",
    title: "Practice session finished",
    detail: "A. Rivera · When the record does not match",
    time: "Yesterday · 14:18",
    tone: "primary",
  },
  {
    id: "a-5",
    title: "Guide revision uploaded",
    detail: "DEMO-QC-014 · Rev 1.4 · Quality team",
    time: "18 Nov 2026",
    tone: "gold",
  },
];

export const MEMBERS: Member[] = [
  {
    id: "mem-1",
    name: "Alex Rivera",
    email: "alex.rivera@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: "mem-2",
    name: "M. Okafor",
    email: "m.okafor@example.com",
    role: "Manager",
    status: "Active",
  },
  {
    id: "mem-3",
    name: "J. Chen",
    email: "j.chen@example.com",
    role: "Manager",
    status: "Active",
  },
  {
    id: "mem-4",
    name: "L. Meier",
    email: "l.meier@example.com",
    role: "Learner",
    status: "Active",
  },
  {
    id: "mem-5",
    name: "A. Rivera",
    email: "a.rivera@example.com",
    role: "Learner",
    status: "Active",
  },
  {
    id: "mem-6",
    name: "K. Patel",
    email: "k.patel@example.com",
    role: "Learner",
    status: "Invited",
  },
];

export const SOP_SECTIONS: SopSection[] = [
  {
    heading: "1. Purpose",
    body: "This illustrative guide describes a general quality check for a request pack at a sample site. It is not a company-controlled document and does not describe a customer procedure.",
  },
  {
    heading: "2. Scope",
    body: "All requests with a reference number, including requests that need a supporting record, except requests marked for legal review, which escalate to the quality lead.",
  },
  {
    heading: "3. Roles and responsibilities",
    body: "Quality checker: performs the six checks, stops incomplete requests, and records the decision. Quality lead: resolves ambiguity, approves exceptions, and owns the escalation log. Team lead: decides rework, requester notification, and release.",
  },
  {
    heading: "4. Quality check sequence",
    body: "4.1 Confirm the request reference is recorded and matches the request pack.\n4.2 Check the named owner and the date against the written standard.\n4.3 Check the request detail against the supporting record.\n4.4 Check the count, the list, and any attached evidence.\n4.5 Check that a named reviewer is available and has no conflict.\n4.6 Record the decision: release, correct, or stop. If stopped, do not release; notify the quality lead.",
  },
  {
    heading: "5. Stop conditions",
    body: "• Request reference missing.\n• Named owner missing or does not match the request.\n• Request detail unsigned, altered, or inconsistent with the record.\n• Supporting record does not match the request.\n• Evidence list incomplete or not readable.",
  },
  {
    heading: "6. Escalation",
    body: "Stop the check, place the request on hold, notify the quality lead within 15 minutes, and record the reason in the check log. Do not release on a verbal instruction.",
  },
  {
    heading: "7. Records and retention",
    body: "Keep the request detail, the check list, and the decision record for at least 36 months. Quality refresher training is due within 24 months. Standard v1.4 applies from 1 October 2026.",
  },
  {
    heading: "8. Revision history",
    body: "1.4 — added the supporting record match check and the 2026 retention note.\n1.3 — aligned stop conditions with the earlier written standard.",
  },
];

export const SAMPLE_SOP_META = {
  name: "DEMO-QC-014_Quality_Check_Standard.md",
  title: "Quality check standard",
  docId: "DEMO-QC-014",
  revision: "1.4",
  effective: "01 Oct 2026",
  owner: "Quality team",
  pages: 3,
};

export const SAMPLE_SOP = [
  "DEMO QUALITY — QUALITY CHECK STANDARD",
  `Document ${SAMPLE_SOP_META.docId} · Revision ${SAMPLE_SOP_META.revision} · Effective ${SAMPLE_SOP_META.effective} · Owner: ${SAMPLE_SOP_META.owner}`,
  "ILLUSTRATIVE DEMO DOCUMENT — a general quality-check example. Not a company-controlled document.",
  "",
  ...SOP_SECTIONS.flatMap((section) => [section.heading, section.body, ""]),
].join("\n");

export const SOP_COMPETENCIES: SopCompetency[] = [
  { name: "Request detail & reference", coverage: "4.1–4.2", weight: 30 },
  { name: "Quality check sequence", coverage: "4.1–4.6", weight: 30 },
  { name: "Supporting record match", coverage: "2, 4.3–4.4, 5", weight: 20 },
  { name: "Records, hold & escalation", coverage: "6–7", weight: 20 },
];

export const NOTIFICATIONS = [
  {
    id: "n-1",
    title: "18 reviews due this week",
    detail: "Team A and Team B · reviewer sign-off",
    target: "people" as const,
  },
  {
    id: "n-2",
    title: "DEMO-SC-001 is sealed",
    detail: "Quality check · 28 learners covered",
    target: "evidence" as const,
  },
  {
    id: "n-3",
    title: "Guide revision needs mapping",
    detail: "DEMO-QC-014 · Rev 1.4",
    target: "documents" as const,
  },
];
