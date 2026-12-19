/**
 * ILLUSTRATIVE DATA for the public demo's guest walkthrough.
 *
 * The sample company, teams, sites and people are invented. Every score,
 * record and classroom session below is illustrative and was created for this
 * demo. Nothing here is read from or written to a customer system.
 *
 * Every sample uses the same general quality-check example: a written quality
 * standard applied to a request, its supporting record and its sign-off. Any
 * company can map the same shape onto its own standards and work.
 */

export type Division = "TEAM_A" | "TEAM_B" | "TEAM_C" | "TEAM_D";

export type SampleTeamRow = {
  name: string;
  role: string;
  site: string;
  division: Division;
  baseline: number;
  current: number;
  nextReview: string;
  support: "On track" | "Watch" | "Needs support";
};

export type SampleScorecard = {
  code: string;
  program: string;
  division: Division;
  site: string;
  sealed: string;
  covered: number;
  baseline: number;
  measured: number;
  digest: string;
};

export type SampleDivisionRow = {
  division: Division;
  site: string;
  program: string;
  cohort: number;
  baseline: number;
  measured: number;
  sealed: string;
};

/** The four sample teams the walkthrough is built around. */
export const DEMO_DIVISIONS = {
  TEAM_A: "Team A",
  TEAM_B: "Team B",
  TEAM_C: "Team C",
  TEAM_D: "Team D",
} as const satisfies Record<Division, string>;

/** Short labels for the team switcher. */
export const DIVISION_SHORT: Record<Division, string> = {
  TEAM_A: "Team A",
  TEAM_B: "Team B",
  TEAM_C: "Team C",
  TEAM_D: "Team D",
};

/** Sample sites used by the illustrative records. */
export const DEMO_SITES = {
  TEAM_A: "Site A",
  TEAM_B: "Site B",
  TEAM_C: "Site C",
  TEAM_D: "Site D",
} as const satisfies Record<Division, string>;

/* --------------------------------------------------------- Virtual Classroom */

export type ClassroomSlide = {
  n: string;
  title: string;
  body: string;
  /** Spoken lines, revealed one at a time by the demo's narration control. */
  narration: string[];
};

export type ClassroomZone = {
  id: string;
  label: string;
  note: string;
};

export type ClassroomRoute = {
  from: string;
  to: string;
  mode: string;
  detail: string;
};

export type ClassroomSession = {
  division: Division;
  site: string;
  title: string;
  facilitator: string;
  duration: string;
  route: ClassroomRoute;
  slides: ClassroomSlide[];
  practice: {
    prompt: string;
    hint: string;
    zones: ClassroomZone[];
  };
};

/* -------------------------------------------------------------- learner path */

export type LearnerStep = {
  id: string;
  label: string;
};

export type LearnerAssignment = {
  id: string;
  title: string;
  due: string;
  note: string;
  steps: LearnerStep[];
};

export type LearnerPath = {
  division: Division;
  site: string;
  learner: string;
  role: string;
  baseline: number;
  target: number;
  coachNote: string;
  assignments: LearnerAssignment[];
};

/* -------------------------------------------------------------- walkthrough */

const divisionSeeds: Omit<SampleDivisionRow, "site">[] = [
  {
    division: "TEAM_A",
    program: "Quality check",
    cohort: 28,
    baseline: 46,
    measured: 82,
    sealed: "18 Nov 2026",
  },
  {
    division: "TEAM_B",
    program: "Checking the record",
    cohort: 34,
    baseline: 41,
    measured: 78,
    sealed: "13 Nov 2026",
  },
  {
    division: "TEAM_C",
    program: "Checking a change",
    cohort: 22,
    baseline: 38,
    measured: 74,
    sealed: "06 Nov 2026",
  },
  {
    division: "TEAM_D",
    program: "Checking the review",
    cohort: 12,
    baseline: 35,
    measured: 81,
    sealed: "30 Oct 2026",
  },
];

export const sampleDivisions: SampleDivisionRow[] = divisionSeeds.map((row) => ({
  ...row,
  site: DEMO_SITES[row.division],
}));

const teamSeeds: Omit<SampleTeamRow, "site">[] = [
  {
    name: "L. Meier",
    role: "Quality reviewer",
    division: "TEAM_A",
    baseline: 46,
    current: 71,
    nextReview: "27 Nov 2026",
    support: "On track",
  },
  {
    name: "A. Rivera",
    role: "Operations analyst",
    division: "TEAM_B",
    baseline: 41,
    current: 63,
    nextReview: "24 Nov 2026",
    support: "Watch",
  },
  {
    name: "J. Chen",
    role: "Team lead",
    division: "TEAM_C",
    baseline: 52,
    current: 77,
    nextReview: "02 Dec 2026",
    support: "On track",
  },
  {
    name: "K. Patel",
    role: "Quality checker",
    division: "TEAM_D",
    baseline: 35,
    current: 58,
    nextReview: "01 Dec 2026",
    support: "Needs support",
  },
  {
    name: "S. Morgan",
    role: "Quality reviewer",
    division: "TEAM_A",
    baseline: 44,
    current: 69,
    nextReview: "03 Dec 2026",
    support: "On track",
  },
];

export const sampleTeam: SampleTeamRow[] = teamSeeds.map((row) => ({
  ...row,
  site: DEMO_SITES[row.division],
}));

const scorecardSeeds: Omit<SampleScorecard, "site">[] = [
  {
    code: "DEMO-SC-001",
    program: "Quality check",
    division: "TEAM_A",
    sealed: "18 Nov 2026",
    covered: 28,
    baseline: 46,
    measured: 82,
    digest: "demo:sha256:4c1a…",
  },
  {
    code: "DEMO-SC-002",
    program: "Checking the record",
    division: "TEAM_B",
    sealed: "13 Nov 2026",
    covered: 34,
    baseline: 41,
    measured: 78,
    digest: "demo:sha256:9f03…",
  },
  {
    code: "DEMO-SC-003",
    program: "Checking a change",
    division: "TEAM_C",
    sealed: "06 Nov 2026",
    covered: 22,
    baseline: 38,
    measured: 74,
    digest: "demo:sha256:2b7d…",
  },
  {
    code: "DEMO-SC-004",
    program: "Checking the review",
    division: "TEAM_D",
    sealed: "30 Oct 2026",
    covered: 12,
    baseline: 35,
    measured: 81,
    digest: "demo:sha256:6e91…",
  },
];

export const sampleScorecards: SampleScorecard[] = scorecardSeeds.map((row) => ({
  ...row,
  site: DEMO_SITES[row.division],
}));

const learnerSeeds: Omit<LearnerPath, "site">[] = [
  {
    division: "TEAM_A",
    learner: "L. Meier",
    role: "Quality reviewer",
    baseline: 46,
    target: 82,
    coachNote:
      "The written standard is clear. Check the supporting record first, then the request detail before the review.",
    assignments: [
      {
        id: "qc-check",
        title: "Quality check — apply the standard",
        due: "27 Nov 2026",
        note: "The written standard sets three checks; two conditions stop a check.",
        steps: [
          { id: "a-1", label: "Read the quality check standard" },
          { id: "a-2", label: "Work the request-pack check drill" },
          { id: "a-3", label: "Complete the quality check review" },
        ],
      },
      {
        id: "qc-record",
        title: "Supporting record — match and correct",
        due: "01 Dec 2026",
        note: "A record that does not match the item stops the check.",
        steps: [
          { id: "a-4", label: "Compare the record with the item" },
          { id: "a-5", label: "Check the count and the date" },
          { id: "a-6", label: "Record the correction" },
        ],
      },
      {
        id: "qc-review",
        title: "Review and sign-off",
        due: "04 Dec 2026",
        note: "A named reviewer signs; an automated helper cannot.",
        steps: [
          { id: "a-7", label: "Read the sign-off rule" },
          { id: "a-8", label: "Review one request pack" },
        ],
      },
    ],
  },
  {
    division: "TEAM_B",
    learner: "A. Rivera",
    role: "Operations analyst",
    baseline: 41,
    target: 78,
    coachNote:
      "Record checks are the next assessment. Match the request detail with the supporting record before the review.",
    assignments: [
      {
        id: "record-check",
        title: "Checking the record",
        due: "24 Nov 2026",
        note: "The request detail and the supporting record must agree.",
        steps: [
          { id: "b-1", label: "Read the record standard" },
          { id: "b-2", label: "Compare the counts" },
          { id: "b-3", label: "Record the next step" },
        ],
      },
      {
        id: "record-fix",
        title: "Correct a record mismatch",
        due: "28 Nov 2026",
        note: "A mismatch is a correction: hold the record until it is fixed.",
        steps: [
          { id: "b-4", label: "Read the correction rule" },
          { id: "b-5", label: "Work the mismatch case" },
          { id: "b-6", label: "Set a reminder for review" },
        ],
      },
      {
        id: "record-approve",
        title: "Review and sign-off",
        due: "02 Dec 2026",
        note: "The review closes only when the reviewer signs.",
        steps: [
          { id: "b-7", label: "Review the sign-off options" },
          { id: "b-8", label: "Record the review note" },
          { id: "b-9", label: "Draft the requester notice" },
        ],
      },
    ],
  },
  {
    division: "TEAM_C",
    learner: "J. Chen",
    role: "Team lead",
    baseline: 44,
    target: 76,
    coachNote:
      "Change checks are solid. Approval and the effective date need a check before the next checklist update goes live.",
    assignments: [
      {
        id: "change-request",
        title: "Checking a change — the request",
        due: "26 Nov 2026",
        note: "A change request names an owner and an effective date.",
        steps: [
          { id: "c-1", label: "Review the change rules" },
          { id: "c-2", label: "Check the owner field" },
          { id: "c-3", label: "Check the effective date" },
        ],
      },
      {
        id: "change-approval",
        title: "Approval before publish",
        due: "30 Nov 2026",
        note: "A named approver approves before the checklist changes.",
        steps: [
          { id: "c-4", label: "Read the approval rule" },
          { id: "c-5", label: "Work the approval drill" },
          { id: "c-6", label: "Record the approver" },
        ],
      },
      {
        id: "change-record",
        title: "Publish and keep the record",
        due: "03 Dec 2026",
        note: "The published version keeps its source, owner and date.",
        steps: [
          { id: "c-7", label: "Open the publish drill" },
          { id: "c-8", label: "Match the version" },
          { id: "c-9", label: "Close the change record" },
        ],
      },
    ],
  },
  {
    division: "TEAM_D",
    learner: "K. Patel",
    role: "Quality checker",
    baseline: 35,
    target: 81,
    coachNote:
      "The checks are strong; the sign-off is the gap. The record that disagreed with the summary is the next walkthrough.",
    assignments: [
      {
        id: "review-sign",
        title: "Checking the review — sign-off",
        due: "01 Dec 2026",
        note: "A named reviewer signs; an email is not a signature.",
        steps: [
          { id: "d-1", label: "Review the reviewer roles" },
          { id: "d-2", label: "Check the window" },
          { id: "d-3", label: "Record the sign-off" },
        ],
      },
      {
        id: "review-count",
        title: "Match the record count",
        due: "05 Dec 2026",
        note: "The supporting record is the evidence; the summary is a written count.",
        steps: [
          { id: "d-4", label: "Read the record case" },
          { id: "d-5", label: "Mark the record risks" },
          { id: "d-6", label: "Compare with the earlier review" },
        ],
      },
      {
        id: "review-hold",
        title: "Holding a record",
        due: "08 Dec 2026",
        note: "A record does not close until the documents agree and the reviewer signs.",
        steps: [
          { id: "d-7", label: "Read the hold rule" },
          { id: "d-8", label: "Walk the hold process" },
          { id: "d-9", label: "Log the reviewer handoff" },
        ],
      },
    ],
  },
];

export const learnerPaths: LearnerPath[] = learnerSeeds.map((path) => ({
  ...path,
  site: DEMO_SITES[path.division],
}));

/* ----------------------------------------------------------- classroom decks */

const classroomSeeds: Omit<ClassroomSession, "site">[] = [
  {
    division: "TEAM_A",
    title: "Quality check: the request",
    facilitator: "Quality team · Site A",
    duration: "5 min",
    route: {
      from: "Request QC-0142",
      to: "Signed record",
      mode: "Quality check · three checks",
      detail: "Quality check standard · v1.4",
    },
    slides: [
      {
        n: "01",
        title: "What this session covers",
        body: "Session one of three in the quality check path, ending in a check on one request pack.",
        narration: [
          "This is session one of three in the quality check path.",
          "It builds on the written standard and ends with one request-pack check.",
        ],
      },
      {
        n: "02",
        title: "The written standard",
        body: "The quality check standard sets three checks: request detail, supporting record and named sign-off. Records are kept for 36 months.",
        narration: [
          "The written standard sets three checks.",
          "Check the request detail, match the supporting record and get a named sign-off.",
        ],
      },
      {
        n: "03",
        title: "Practice: stop the check",
        body: "Mark the two items in the request pack that must stop the check, then compare with the quality checklist.",
        narration: [
          "Take the request pack below and mark the two items that must stop the check.",
          "Nothing here is scored; your marks are compared with the checklist in the debrief.",
        ],
      },
      {
        n: "04",
        title: "Debrief and record",
        body: "The facilitator compares the marks with the quality checklist and records the next step on the learner path.",
        narration: [
          "In the live session the pack is reviewed against the checklist, not scored.",
          "The debrief names the reason behind each mark and records one next step.",
        ],
      },
      {
        n: "05",
        title: "Questions and follow-up",
        body: "Questions between sessions go to the quality team. The next session covers checking the record.",
        narration: [
          "Questions between sessions go to the quality team.",
          "The next session covers checking the record.",
        ],
      },
    ],
    practice: {
      prompt: "Mark the two items that must stop the check.",
      hint: "Example answer: request reference missing, and supporting record mismatch.",
      zones: [
        { id: "reference-missing", label: "Request reference missing", note: "No reference on the request detail" },
        { id: "record-mismatch", label: "Supporting record mismatch", note: "Record lists a different item" },
        { id: "quantity-ok", label: "Count within limit", note: "Within the written standard" },
        { id: "request-signed", label: "Request detail signed", note: "Signed by the requester" },
        { id: "current-version", label: "Current standard version", note: "Version 1.4 on file" },
        { id: "owner-named", label: "Owner named", note: "Team A owner on request" },
      ],
    },
  },
  {
    division: "TEAM_B",
    title: "Checking the record",
    facilitator: "Quality team · Site B",
    duration: "4 min",
    route: {
      from: "Item checked",
      to: "Record stored",
      mode: "Record check · count and date",
      detail: "Quality check standard · v1.4",
    },
    slides: [
      {
        n: "01",
        title: "Session overview",
        body: "Session two of three. The record is the subject: it must match the item before the review closes.",
        narration: [
          "This is the second of three sessions.",
          "The record is the subject: it must match the item before the review closes.",
        ],
      },
      {
        n: "02",
        title: "Two records, one count",
        body: "The request detail and the supporting record must agree. When the signed record differs from the summary, the record governs.",
        narration: [
          "The request detail and the supporting record must agree.",
          "When the signed record differs from the summary, the record governs.",
        ],
      },
      {
        n: "03",
        title: "Practice: mark the missing record",
        body: "Mark the two items in the packet that would stop the review, then compare with the checklist in the debrief.",
        narration: [
          "Mark the two items below that would stop the review.",
          "The facilitator compares your marks with the checklist.",
        ],
      },
      {
        n: "04",
        title: "Debrief and record",
        body: "The debrief separates the record from the summary and records the next check drill.",
        narration: [
          "The record is evidence; the summary is a count written earlier.",
          "The next check drill is recorded on the learner path.",
        ],
      },
      {
        n: "05",
        title: "Follow-up",
        body: "Checking a change follows, then checking the review.",
        narration: [
          "Next is checking a change.",
          "After that, checking the review.",
        ],
      },
    ],
    practice: {
      prompt: "Mark the two items that would stop the review.",
      hint: "Example answer: supporting record missing, and record count mismatch.",
      zones: [
        { id: "record-missing", label: "Supporting record missing", note: "No evidence attached" },
        { id: "count-mismatch", label: "Record count mismatch", note: "Summary 640, record 604" },
        { id: "request-signed", label: "Request detail signed", note: "On time" },
        { id: "checklist-current", label: "Checklist current", note: "Version 1.4" },
        { id: "owner-named", label: "Owner named", note: "Named on the request" },
        { id: "review-booked", label: "Review booked", note: "A separate step, not evidence" },
      ],
    },
  },
  {
    division: "TEAM_C",
    title: "Checking a change",
    facilitator: "Quality team · Site C",
    duration: "4 min",
    route: {
      from: "Change request",
      to: "Approved standard",
      mode: "Change check · owner and date",
      detail: "Quality check standard · v1.4",
    },
    slides: [
      {
        n: "01",
        title: "Session overview",
        body: "A change to the quality checklist needs an owner, an effective date and approval before it is published.",
        narration: [
          "A change to the quality checklist needs an owner and an effective date.",
          "Approval comes before the change is published.",
        ],
      },
      {
        n: "02",
        title: "A change is not a note",
        body: "A request that skips approval is not a change request. Hold it and name the missing approval.",
        narration: [
          "A request that skips approval is not a change request.",
          "Hold it and name the missing approval.",
        ],
      },
      {
        n: "03",
        title: "Practice: mark what must not be blank",
        body: "Mark the two fields the change request must name, then compare with the request sheet.",
        narration: [
          "Mark the two fields the change request must name.",
          "The facilitator compares your marks with the request sheet.",
        ],
      },
      {
        n: "04",
        title: "Debrief and record",
        body: "The debrief separates the request from the approval and records the change to review on the learner path.",
        narration: [
          "The debrief separates the request from the approval.",
          "One change is recorded to review before the next session.",
        ],
      },
      {
        n: "05",
        title: "Follow-up",
        body: "Checking the review follows, using the signed record as the worked example.",
        narration: [
          "Next is checking the review.",
          "The worked example is the signed record.",
        ],
      },
    ],
    practice: {
      prompt: "Mark the two fields the change request must name.",
      hint: "Example answer: change owner, and effective date.",
      zones: [
        { id: "owner", label: "Change owner", note: "Named person on the request" },
        { id: "effective-date", label: "Effective date", note: "The date the standard changes" },
        { id: "summary", label: "Summary note", note: "Helpful context, not required" },
        { id: "version", label: "Proposed version", note: "Version 1.5" },
        { id: "checklist", label: "Quality checklist", note: "Current checklist attached" },
        { id: "email", label: "Verbal approval", note: "A call is not approval" },
      ],
    },
  },
  {
    division: "TEAM_D",
    title: "Checking the review",
    facilitator: "Quality team · Site D",
    duration: "5 min",
    route: {
      from: "Review opened",
      to: "Record signed",
      mode: "Review check · sign-off",
      detail: "Quality check standard · v1.4",
    },
    slides: [
      {
        n: "01",
        title: "Session overview",
        body: "Session three of four. The signature is the subject: a named reviewer signs and the record becomes read-only.",
        narration: [
          "This is session three of four.",
          "The signature is the subject: a named reviewer signs and the record becomes read-only.",
        ],
      },
      {
        n: "02",
        title: "The signature closes the record",
        body: "The reviewer checks the evidence, signs the record and the record becomes read-only. An email is not a signature.",
        narration: [
          "The reviewer checks the evidence and signs the record.",
          "The record becomes read-only, and an email is not a signature.",
        ],
      },
      {
        n: "03",
        title: "Practice: mark the constraints",
        body: "Mark the two items the review sign-off depends on, then compare with the evidence index.",
        narration: [
          "Mark the two items the review sign-off depends on.",
          "Compare your marks with the evidence index in the debrief.",
        ],
      },
      {
        n: "04",
        title: "Debrief and record",
        body: "The debrief compares the marks with the evidence index and records the next review to walk through.",
        narration: [
          "The debrief compares your marks with the evidence index.",
          "One review is recorded for the next walkthrough.",
        ],
      },
      {
        n: "05",
        title: "Follow-up",
        body: "The next path covers team reviews and the quarterly quality check.",
        narration: [
          "Next is team reviews.",
          "Then the quarterly quality check.",
        ],
      },
    ],
    practice: {
      prompt: "Mark the two items the sign-off depends on.",
      hint: "Example answer: signed request record, and supporting record.",
      zones: [
        { id: "signed-request", label: "Signed request record", note: "Names the check and owner" },
        { id: "supporting-record", label: "Supporting record", note: "Matches the item checked" },
        { id: "summary", label: "Summary note", note: "Helpful, not evidence" },
        { id: "email", label: "Requester email", note: "A message is not a record" },
        { id: "checklist", label: "Quality checklist", note: "Current version on file" },
        { id: "booking", label: "Review booking", note: "Calendar entry is not proof" },
      ],
    },
  },
];

export const classroomSessions: ClassroomSession[] = classroomSeeds.map((session) => ({
  ...session,
  site: DEMO_SITES[session.division],
}));
