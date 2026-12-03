/**
 * Illustrative data for the public GWG landing page.
 *
 * Every person, score, date and record below is fictional. Nothing here comes
 * from a customer system. Market figures in `sources` link to their published
 * research so a reader can check them.
 */

export type Phase = "baseline" | "practice" | "review" | "proof";

export type PracticeState = "done" | "review" | "due";

export type Person = {
  id: string;
  initials: string;
  name: string;
  role: string;
  context: string;
  recordId: string;
  verificationId: string;
  baseline: number;
  measured: number;
  standard: string;
  issued: string;
  baselineDate: string;
  practiceDate: string;
  competencies: { name: string; baseline: number; measured: number }[];
  practice: { title: string; meta: string; state: PracticeState }[];
  review: {
    quote: string;
    reviewer: string;
    reviewerRole: string;
    date: string;
    decision: string;
  };
};

export const samplePeople: Person[] = [
  {
    id: "maya",
    initials: "MC",
    name: "Maya Chen",
    role: "New hire · Customer operations",
    context: "Basel · 28 learners",
    recordId: "GWG-MC-2026-041",
    verificationId: "GWG-VC-8F2A",
    baseline: 38,
    measured: 76,
    standard: "Customer operations · v2.3",
    issued: "18 Nov 2026",
    baselineDate: "04 Nov",
    practiceDate: "12 Nov",
    competencies: [
      { name: "Customer handover", baseline: 1, measured: 3 },
      { name: "Policy and risk", baseline: 2, measured: 4 },
      { name: "Systems", baseline: 2, measured: 3 },
      { name: "Judgment", baseline: 1, measured: 3 },
    ],
    practice: [
      { title: "Handover brief", meta: "04 Nov · 12 min", state: "done" },
      { title: "Escalation call", meta: "11 Nov · 18 min", state: "done" },
      { title: "Refund decision", meta: "12 Nov · 15 min", state: "review" },
    ],
    review: {
      quote: "Maya can run the handover without me now. The record shows why.",
      reviewer: "R. Patel",
      reviewerRole: "Team lead",
      date: "18 Nov 2026",
      decision: "Approved · one condition",
    },
  },
  {
    id: "daniel",
    initials: "DO",
    name: "Daniel Okafor",
    role: "Experienced hire · Field operations",
    context: "Hamburg · 18 learners",
    recordId: "GWG-DO-2026-044",
    verificationId: "GWG-VC-2C71",
    baseline: 62,
    measured: 88,
    standard: "Field operations · v4.1",
    issued: "21 Nov 2026",
    baselineDate: "04 Nov",
    practiceDate: "19 Nov",
    competencies: [
      { name: "Site safety", baseline: 3, measured: 4 },
      { name: "Incident triage", baseline: 3, measured: 4 },
      { name: "Crew briefing", baseline: 2, measured: 4 },
      { name: "Documentation", baseline: 2, measured: 3 },
    ],
    practice: [
      { title: "Site walk", meta: "08 Nov · 20 min", state: "done" },
      { title: "Incident scenario", meta: "14 Nov · 25 min", state: "done" },
      { title: "Handover audit", meta: "19 Nov · 15 min", state: "due" },
    ],
    review: {
      quote: "The gap was documentation, not competence. We could see it by week three.",
      reviewer: "A. Silva",
      reviewerRole: "Operations manager",
      date: "21 Nov 2026",
      decision: "Approved · follow-up in 30 days",
    },
  },
  {
    id: "priya",
    initials: "PR",
    name: "Priya Raman",
    role: "Team lead · Regulated work",
    context: "Singapore · 12 learners",
    recordId: "GWG-PR-2026-047",
    verificationId: "GWG-VC-5B19",
    baseline: 71,
    measured: 92,
    standard: "Regulated work · v3.0",
    issued: "24 Nov 2026",
    baselineDate: "08 Nov",
    practiceDate: "22 Nov",
    competencies: [
      { name: "Decision quality", baseline: 3, measured: 4 },
      { name: "Coaching", baseline: 2, measured: 4 },
      { name: "Audit readiness", baseline: 3, measured: 4 },
      { name: "Escalation", baseline: 3, measured: 4 },
    ],
    practice: [
      { title: "Calibration review", meta: "12 Nov · 30 min", state: "done" },
      { title: "Coaching observation", meta: "18 Nov · 20 min", state: "done" },
      { title: "Audit walkthrough", meta: "22 Nov · 20 min", state: "review" },
    ],
    review: {
      quote: "Priya's evidence pack cut the audit conversation in half.",
      reviewer: "M. Weber",
      reviewerRole: "Quality lead",
      date: "24 Nov 2026",
      decision: "Approved · audit ready",
    },
  },
];

export type RouteStep = {
  id: Phase;
  n: string;
  label: string;
  title: string;
  copy: string;
  learner: string;
  manager: string;
  record: string;
  artifact: string;
};

export const routeSteps: RouteStep[] = [
  {
    id: "baseline",
    n: "01",
    label: "Baseline",
    title: "Start where the person is.",
    copy: "A short, work-shaped check. Not a personality quiz, and not a course catalogue.",
    learner: "Completes a 15-minute work sample in the role.",
    manager: "Sees the starting point, the gap and the evidence behind it.",
    record: "A dated baseline, captured before training begins.",
    artifact: "Artifact / a personal baseline",
  },
  {
    id: "practice",
    n: "02",
    label: "Practice",
    title: "Do the difficult part.",
    copy: "Scenarios, documents and decisions from the actual role. Mistakes stay in the practice record.",
    learner: "Works through three role tasks, with feedback and a retry.",
    manager: "Sees where the work breaks down, and what has already been corrected.",
    record: "Attempts, feedback and a retry history.",
    artifact: "Artifact / a marked attempt",
  },
  {
    id: "review",
    n: "03",
    label: "Review",
    title: "Put a manager in the loop.",
    copy: "A structured conversation about the evidence. The manager sees a decision, not a completion badge.",
    learner: "Defends the call and explains the reasoning.",
    manager: "Signs the review and names the one condition that matters.",
    record: "A signed review with a named reviewer and date.",
    artifact: "Artifact / a signed review",
  },
  {
    id: "proof",
    n: "04",
    label: "Proof",
    title: "Seal what changed.",
    copy: "A dated scorecard: what was measured, by whom, against which standard. Read-only when it matters.",
    learner: "Exports the record or shares a verification ID.",
    manager: "Uses the record in the next capability conversation.",
    record: "A sealed, verifiable scorecard with provenance.",
    artifact: "Artifact / a sealed record",
  },
];

export type CoachAnswer = {
  question: string;
  answer: string;
  sources: string[];
};

export const coachAnswers: CoachAnswer[] = [
  {
    question: "What counts as evidence?",
    answer:
      "Three things: the task, the standard, and the person who saw it. In this sample, that is the handover brief, the escalation call, and R. Patel's review.",
    sources: ["Sample SOP §4.2", "Practice record / 12 Nov", "Review / 18 Nov"],
  },
  {
    question: "Who signs it off?",
    answer:
      "The team lead signs the review. The record is sealed only after the evidence is complete. The learner can export it; a correction creates a new revision.",
    sources: ["Role policy §2.1", "Manager review / 18 Nov"],
  },
  {
    question: "What happens after the review?",
    answer:
      "The record stays read-only. The next step is a new capability decision, not another completion badge. Maya's next review is in 90 days.",
    sources: ["Scorecard GWG-MC-2026-041", "Review cycle / 90 days"],
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Is GWG an LMS?",
    answer:
      "GWG is a workforce development platform. It can hold structured learning, but the unit of record is demonstrated capability: a baseline, practice, a manager review and dated evidence. A course completion is one input, not the outcome.",
  },
  {
    question: "Can we use our existing content?",
    answer:
      "Yes. Existing material can sit inside a route. The route adds the starting check, the role-shaped practice, the manager conversation and the record that follows. You do not have to rebuild a catalogue to start.",
  },
  {
    question: "How is a scorecard verified?",
    answer:
      "Each sealed record carries a Verification ID. A third party can confirm that the record is valid and current without seeing the learner's private evidence. The sample ID on this page is GWG-VC-8F2A.",
  },
  {
    question: "How do you know behavior changed?",
    answer:
      "A survey can tell you whether people believe it changed. A record can show what changed. GWG combines a baseline, practice evidence, a manager review and a sealed scorecard. Perceptyx's 2026 report found 73% of employees say learning leads to lasting behavior change (74% in North America, 71% in Europe). That is a useful signal; it is not the same as evidence.",
  },
  {
    question: "What does a pilot include?",
    answer:
      "One team, one role family, ninety days, a manager cohort and sealed evidence at the end. The planner on this page gives an illustrative shape; the actual scope is agreed with your team.",
  },
  {
    question: "Is the demo using real data?",
    answer:
      "No. Every person, score, date and record on this page is illustrative. The public demo does not connect to a customer system, and it does not contain customer data.",
  },
];

export const pilotRoles = [
  "Customer operations",
  "Field operations",
  "Regulated work",
  "Leadership",
] as const;

export type PilotRole = (typeof pilotRoles)[number];

export const sources = [
  {
    label: "ATD, 2026 State of the Industry",
    href: "https://s3.us-east-1.amazonaws.com/files.astd.org/ProductFiles/53645545/192605+SOIR+2026-Whitepaper-v3.pdf",
  },
  {
    label: "TalentLMS, 2026 L&D Report",
    href: "https://www.talentlms.com/research/learning-development-report-2026",
  },
  {
    label: "Perceptyx, 2026 State of Learning & Development",
    href: "https://go.perceptyx.com/state-of-learning-and-development-2026-web-report",
  },
];

export const levelLabels: string[] = ["", "Aware", "Assisted", "Applied", "Independent"];
