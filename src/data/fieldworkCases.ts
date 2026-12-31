import type { OriTopic } from "../lib/oriTypes";

/**
 * The classroom case library.
 *
 * Four cases, eight decisions, four records, all using the same general
 * quality-check example. Every case runs the same route — briefing, drill,
 * review, sign — so a presenter can switch rooms without relearning the demo.
 * Every company, team, site, item and record is invented.
 */

export type CaseTone = "stop" | "correct" | "pressure" | "";

export type CaseOption = {
  id: string;
  label: string;
  detail: string;
  correct: boolean;
};

export type CaseDecision = {
  id: string;
  tag: string;
  title: string;
  detail: string;
  options: CaseOption[];
  explanation: string;
  source: string;
};

export type CasePracticeItem = {
  id: string;
  title: string;
  meta: string;
};

export type CasePacketDoc = {
  kind: string;
  label: string;
  meta: string;
  state: string;
  tone?: "stop" | "ok" | "";
};

export type CaseTraceRow = {
  title: string;
  meta: string;
  tag: string;
};

export type FieldworkCase = {
  id: string;
  n: string;
  mode: string;
  title: string;
  team: string;
  code: string;
  cohort: number;
  standard: string;
  summary: string;
  tagline: string;
  cue: string;
  headline: [string, string];
  learner: { name: string; route: string };
  routeMode: string;
  route: {
    from: string;
    to: string;
    fromLabel: string;
    toLabel: string;
    facts: { label: string; value: string }[];
  };
  exception: { label: string; state: string; tone: CaseTone }[];
  practice: {
    prompt: string;
    note: string;
    items: CasePracticeItem[];
    keys: string[];
    ok: string;
    review: string;
  };
  decisions: CaseDecision[];
  checkpoint: { label: string; meta: string }[];
  reviewer: {
    name: string;
    initials: string;
    role: string;
    office: string;
    quote: string;
    date: string;
  };
  seal: {
    record: string;
    title: string;
    team: string;
    standard: string;
    baseline: number;
    measured: number;
    review: string;
  };
  media: "packet";
  packet: CasePacketDoc[];
  packetNote: string;
  trace: CaseTraceRow[];
  ori: OriTopic[];
};

const qualityTrace = (code: string): CaseTraceRow[] => [
  { title: "Source / Quality check standard", meta: `§4.2 · v1.4 · ${code}`, tag: "Cited" },
  { title: "Source / Request pack", meta: `${code} · read-only`, tag: "Read-only" },
  { title: "Answer / cited", meta: "3 sources cited", tag: "Ready" },
];

const sharedTopics = (sealCode: string, reviewer: string, date: string): OriTopic[] => [
  {
    label: "Stop conditions",
    question: "What stops a quality check?",
    keywords: ["stop", "refus", "block", "missing", "mismatch", "reference"],
    title: "Two stop conditions.",
    body: "A missing request detail or a supporting record that does not match stops the quality check. A missing note or an old revision is a correction, not a refusal.",
    worked:
      "A request arrives without its reference. The supporting record is present, so the team is tempted to start the check. The missing reference still stops the check until the requester returns a complete request.",
    sources: [
      { id: "01", title: "Quality check standard", meta: "§4.2 · stop conditions" },
      { id: "02", title: "Request pack", meta: "QC-0142 · 12 Nov" },
      { id: "03", title: "Sample review", meta: `${reviewer} · ${date}` },
    ],
  },
  {
    label: "Two checks",
    question: "What two checks must be in place?",
    keywords: ["two", "check", "reference", "record", "standard", "support"],
    title: "Reference and record.",
    body: "The request detail must name the item and its reference, and the supporting record must match the item being checked. If either is missing or disagrees, the check stops.",
    worked:
      "The request names QC-0142. The supporting record lists QC-0143. Stop and ask the requester to correct the record before the check continues.",
    sources: [
      { id: "01", title: "Quality check standard", meta: "§4.1 · required checks" },
      { id: "02", title: "Request detail", meta: "QC-0142 · Team A" },
      { id: "03", title: "Supporting record", meta: "Team A · 12 Nov" },
    ],
  },
  {
    label: "Written standard",
    question: "Which version of the standard applies?",
    keywords: ["standard", "version", "guide", "current", "1.4", "revision"],
    title: "Use the current standard.",
    body: "Quality check standard v1.4 applies. The version on the request pack must match the version the team can see. An old revision is a correction; the team does not edit the requester's pack.",
    worked:
      "The pack cites v1.3 and the current standard is v1.4. Hold the pack until it is re-issued against v1.4, then continue the check.",
    sources: [
      { id: "01", title: "Quality check standard", meta: "v1.4 · current" },
      { id: "02", title: "Request pack", meta: "QC-0142 · Team A" },
      { id: "03", title: "Source index", meta: "03 items · read-only" },
    ],
  },
  {
    label: "Evidence record",
    question: "What is in the evidence record?",
    keywords: ["record", "evidence", "seal", "scorecard", "score", "baseline", "delta"],
    title: "Three things stay.",
    body: "The standard, the check and the person accountable. The record names the starting point, the measured result, the date and the reviewer who signed it.",
    worked:
      `${sealCode}: the record names the quality check standard, the request pack, the reviewer and the signed date. The record is read-only; a correction creates a new revision.`,
    sources: [
      { id: "01", title: "Signed scorecard", meta: `${sealCode} · ${date}` },
      { id: "02", title: "Reviewer sign-off", meta: `${reviewer} · ${date}` },
      { id: "03", title: "Evidence index", meta: "03 items · read-only" },
    ],
  },
  {
    label: "Who signed?",
    question: "Who signed the review?",
    keywords: ["who", "sign", "signed", "reviewer", "manager", reviewer.toLowerCase().split(" ").pop() ?? ""],
    title: `${reviewer} signed the review.`,
    body: `${reviewer}, quality reviewer, signed the ${date} review. The signed record is read-only. A correction creates a new revision; it does not overwrite the signed record.`,
    worked:
      `${reviewer} signed the ${date} review. The name, the written standard and the date appear on the signed record.`,
    sources: [
      { id: "01", title: "Reviewer sign-off", meta: `${reviewer} · ${date}` },
      { id: "02", title: "Signed scorecard", meta: `${sealCode} · read-only` },
      { id: "03", title: "Evidence index", meta: "03 items · read-only" },
    ],
  },
  {
    label: "Ori's boundary",
    question: "What can Ori read and write?",
    keywords: ["ori", "write", "permission", "confirmation", "boundary", "read"],
    title: "Read by default. Write with confirmation.",
    body: "I read the quality check standard, the request pack and the evidence record, and I name what I used. I never write to the record on my own. Anything that changes the record asks for a second confirmation.",
    worked:
      "Ori can read the quality check standard and quote §4.2. Changing the record requires a second confirmation; the read itself is logged.",
    sources: [
      { id: "01", title: "Pyxis product guide", meta: "Ori · read / write boundary" },
      { id: "02", title: "Access policy", meta: "Learner · manager · admin" },
      { id: "03", title: "Activity record", meta: "Every read is attributed" },
    ],
  },
];

export const FIELDWORK_CASES: readonly FieldworkCase[] = [
  {
    id: "quality-check",
    n: "01",
    mode: "Check",
    title: "Quality check",
    team: "Quality team · Site A",
    code: "DEMO-QC-014",
    cohort: 28,
    standard: "Quality check standard · v1.4",
    summary:
      "A quality check compares a completed item with the written standard. Check the request detail, the supporting record and the sign-off. Two conditions stop a check; everything else is a correction.",
    tagline: "Two stop conditions, one request pack.",
    cue: "Point at the missing reference, then at the record that does not match.",
    headline: ["The quality", "check."],
    learner: { name: "L. Meier", route: "Quality reviewer · Team A" },
    routeMode: "Worked example / quality check",
    route: {
      from: "REQ-0142",
      to: "QC-0142",
      fromLabel: "Request received / Site A",
      toLabel: "Record signed / Site A",
      facts: [
        { label: "Standard", value: "v1.4" },
        { label: "Checks", value: "03" },
        { label: "Stop", value: "02" },
        { label: "Review", value: "18 Nov" },
      ],
    },
    exception: [
      { label: "Request reference missing", state: "Stop", tone: "stop" },
      { label: "Supporting record mismatch", state: "Stop", tone: "stop" },
      { label: "Checklist revision outdated", state: "Correction", tone: "correct" },
      { label: "Request to skip the check", state: "Not a cure", tone: "" },
    ],
    practice: {
      prompt: "Mark the two checks that must be in place.",
      note: "Click to mark / quick check, not the drill",
      items: [
        { id: "reference", title: "Request reference recorded", meta: "Request pack · line 01" },
        { id: "standard", title: "Current quality standard on file", meta: "Version 1.4 · 2026" },
        { id: "support", title: "Supporting record attached", meta: "Matches the item · Site A" },
        { id: "owner", title: "Item owner named", meta: "Team A · request detail" },
        { id: "review", title: "Second checker assigned", meta: "Quality team · two-person rule" },
        { id: "sign", title: "Quality check record signed", meta: "Signature and date present" },
      ],
      keys: ["reference", "support"],
      ok: "Correct. The request reference and the supporting record are the two checks that must be in place. If either is missing, the check stops.",
      review:
        "Not quite. The two checks that must be in place are the request reference and the supporting record. If either is missing, the check stops.",
    },
    decisions: [
      {
        id: "detail",
        tag: "Decision 01 / exception",
        title: "Three issues, one cutoff.",
        detail:
          "Request reference QC-0142 is recorded. The supporting record is one revision behind. The request detail is unsigned. The requester offers an email approval; the check is due in 90 minutes.",
        options: [
          {
            id: "accept",
            label: "Start with the email approval",
            detail: "The requester's message covers the missing signature.",
            correct: false,
          },
          {
            id: "stop",
            label: "Stop and return the request detail",
            detail: "Hold the file; the requester must sign a complete request detail.",
            correct: true,
          },
          {
            id: "verify",
            label: "Start if the supporting record is refreshed",
            detail: "The old record is the only outstanding document.",
            correct: false,
          },
        ],
        explanation:
          "The unsigned request detail is a stop. An email is not a signature on the request detail, and a refreshed record clears only one correction. Return the pack; the cutoff does not change the standard.",
        source: "Quality check standard §4.2 · stop conditions",
      },
      {
        id: "mismatch",
        tag: "Decision 02 / document control",
        title: "The correction arrives at the cutoff.",
        detail:
          "The request pack lists QC-0142 and the old record revision. The original record listed QC-0143. A corrected record now lists QC-0142. The request pack is signed, but it still references the old record revision. The checklist version matches. Review starts in 20 minutes.",
        options: [
          {
            id: "accept",
            label: "Start — the corrected record matches",
            detail: "The reference conflict is resolved by the new record.",
            correct: false,
          },
          {
            id: "stop",
            label: "Query the requester and correct",
            detail:
              "Hold the file until the request pack is re-issued with the corrected record revision; then start.",
            correct: true,
          },
          {
            id: "change",
            label: "Amend the request pack at the quality team",
            detail: "The quality team can attach the new record and update the reference.",
            correct: false,
          },
        ],
        explanation:
          "The reference conflict is resolved, but the request pack still points at the old revision. This is a correction, not a stop: hold until the request pack is re-issued against the corrected record, then start. The quality team does not amend the requester's pack.",
        source: "Quality check standard §4.2 · document control",
      },
    ],
    checkpoint: [
      { label: "Request detail", meta: "Re-issued and signed · 18 Nov" },
      { label: "Request reference verified", meta: "QC-0142 · request pack + corrected record" },
      { label: "Checklist version", meta: "v1.4 · matched" },
    ],
    reviewer: {
      name: "M. Okafor",
      initials: "MO",
      role: "Reviewer / quality lead",
      office: "Your company · Site A",
      quote:
        "“Show me the request detail and the supporting record. I do not need the completion badge.”",
      date: "18 Nov 2026",
    },
    seal: {
      record: "DEMO-SC-001",
      title: "Quality check",
      team: "Quality team · Site A",
      standard: "Quality check standard · v1.4",
      baseline: 46,
      measured: 82,
      review: "18 Nov 2026",
    },
    media: "packet",
    packet: [
      {
        kind: "Document / 01",
        label: "Request detail",
        meta: "QC-0142 · Site A",
        state: "Missing signature",
        tone: "stop",
      },
      {
        kind: "Document / 02",
        label: "Supporting record",
        meta: "Matches the item · Team A",
        state: "Received",
        tone: "ok",
      },
      {
        kind: "Document / 03",
        label: "Quality checklist",
        meta: "v1.4 · 3 checks",
        state: "Current",
        tone: "",
      },
    ],
    packetNote:
      "Three documents, one request. The pack is illustrative; the standard is not.",
    trace: qualityTrace("DEMO-QC-014"),
    ori: sharedTopics("DEMO-SC-001", "M. Okafor", "18 Nov 2026"),
  },
  {
    id: "quality-record",
    n: "02",
    mode: "Record",
    title: "Checking the record",
    team: "Quality team · Site B",
    code: "DEMO-QC-011",
    cohort: 18,
    standard: "Quality check standard · v1.4",
    summary:
      "A completed check is only useful when the record agrees with the item. The work is keeping the request detail and the supporting evidence in agreement before the review, not after it.",
    tagline: "A missing record and a checklist that disagrees with the item.",
    cue: "Point at the missing record, then at the request detail against the item.",
    headline: ["One item.", "One record missing."],
    learner: { name: "A. Rivera", route: "Operations analyst · Team B" },
    routeMode: "Worked example / record check",
    route: {
      from: "QC-0142",
      to: "Record",
      fromLabel: "Item checked / Site B",
      toLabel: "Record stored / Site B",
      facts: [
        { label: "Standard", value: "v1.4" },
        { label: "Checks", value: "03" },
        { label: "Stop", value: "02" },
        { label: "Review", value: "4 hours" },
      ],
    },
    exception: [
      { label: "Supporting record missing", state: "Hold", tone: "stop" },
      { label: "Record 640 / item 604", state: "Correction", tone: "correct" },
      { label: "Review in 4 hours", state: "Pressure", tone: "pressure" },
      { label: "Requester note", state: "Not a cure", tone: "" },
    ],
    practice: {
      prompt: "Mark the two records that must agree before the check closes.",
      note: "Click to mark / quick check, not the drill",
      items: [
        { id: "request", title: "Request detail", meta: "Signed · QC-0142" },
        { id: "support", title: "Supporting record", meta: "Signed at Site B · 604 items" },
        { id: "summary", title: "Summary note", meta: "Prepared by the requester" },
        { id: "template", title: "Quality checklist", meta: "v1.4 · 3 checks" },
        { id: "note", title: "Requester note", meta: "Offered for the missing record" },
        { id: "calendar", title: "Review booking", meta: "QC-0142 · review at 16:00" },
      ],
      keys: ["request", "support"],
      ok: "Correct. The request detail and the signed supporting record are the two that must agree. The summary and the note do not close the check.",
      review:
        "Not quite. It is the request detail and the signed supporting record. The summary is a claim, and a note is not evidence.",
    },
    decisions: [
      {
        id: "record",
        tag: "Decision 01 / review gate",
        title: "One item, one record missing.",
        detail:
          "The request detail names QC-0142. The supporting record is not attached. The review is in four hours. The requester offers a note and says the record can follow after the review.",
        options: [
          {
            id: "review",
            label: "Review against the requester's note",
            detail: "The requester accepts responsibility for the missing record.",
            correct: false,
          },
          {
            id: "hold",
            label: "Hold the review",
            detail: "Release the review only when the supporting record is attached and checked.",
            correct: true,
          },
          {
            id: "estimate",
            label: "Attach a summary record",
            detail: "Use the requester's counts so the review can start.",
            correct: false,
          },
        ],
        explanation:
          "A quality check cannot close without the supporting record. A requester note covers a delay; it does not create evidence. A summary is not the record. Hold the review until the record is attached and checked.",
        source: "Quality check standard §4.1 · supporting record",
      },
      {
        id: "count",
        tag: "Decision 02 / document control",
        title: "The summary says 640. The record says 604.",
        detail:
          "The summary note counts 640 items from the request. The signed supporting record counts 604. The quality checklist matches the item. The requester asks for the review to close today.",
        options: [
          {
            id: "summary",
            label: "Close at the summary count of 640",
            detail: "Correct the record after the requester confirms the count.",
            correct: false,
          },
          {
            id: "record",
            label: "Close at the signed record count of 604",
            detail: "Match the signed record and tell the requester why.",
            correct: true,
          },
          {
            id: "amend",
            label: "Change the signed record to 640",
            detail: "Make the three documents agree.",
            correct: false,
          },
        ],
        explanation:
          "The supporting record describes the item actually checked. The signed record is that evidence; the summary is a count written earlier. Close at 604 and flag the difference to the requester. A signed record is not amended at the quality team. This is a correction, not a stop.",
        source: "Quality check standard §4.3 · record control",
      },
    ],
    checkpoint: [
      { label: "Supporting record attached", meta: "Signed · 604 items" },
      { label: "Record count matched", meta: "604 items · record on file" },
      { label: "Checklist version matched", meta: "v1.4 · matched" },
    ],
    reviewer: {
      name: "J. Chen",
      initials: "JC",
      role: "Reviewer / team lead",
      office: "Your company · Site B",
      quote: "“Show me the record and the request. The summary can wait.”",
      date: "19 Nov 2026",
    },
    seal: {
      record: "DEMO-SC-002",
      title: "Checking the record",
      team: "Quality team · Site B",
      standard: "Quality check standard · v1.4",
      baseline: 51,
      measured: 84,
      review: "19 Nov 2026",
    },
    media: "packet",
    packet: [
      {
        kind: "Document / 01",
        label: "Supporting record",
        meta: "QC-0142 · 604 items",
        state: "Missing",
        tone: "stop",
      },
      {
        kind: "Document / 02",
        label: "Request detail",
        meta: "Signed · QC-0142",
        state: "Received",
        tone: "ok",
      },
      {
        kind: "Document / 03",
        label: "Summary note",
        meta: "Draft · 640 items from request",
        state: "Draft",
        tone: "",
      },
    ],
    packetNote:
      "Three documents, one item at review. The packet is illustrative; the standard is not.",
    trace: qualityTrace("DEMO-QC-011"),
    ori: sharedTopics("DEMO-SC-002", "J. Chen", "19 Nov 2026"),
  },
  {
    id: "quality-change",
    n: "03",
    mode: "Change",
    title: "Checking a change",
    team: "Quality team · Site C",
    code: "DEMO-QC-021",
    cohort: 22,
    standard: "Quality check standard · v1.4",
    summary:
      "A change to the quality checklist is a decision before it is an edit. The request names the owner, the effective date and the checks it changes. A blank field or an unapproved change stops the check.",
    tagline: "A blank field and a change that skips approval.",
    cue: "Point at the blank owner field, then at the request to skip approval.",
    headline: ["A change is not", "a note."],
    learner: { name: "N. Weber", route: "Team lead · Team C" },
    routeMode: "Worked example / change check",
    route: {
      from: "CHANGE",
      to: "APPROVED",
      fromLabel: "Change raised / Site C",
      toLabel: "Approval due / Site C",
      facts: [
        { label: "Standard", value: "v1.4" },
        { label: "Change", value: "v1.5" },
        { label: "Checks", value: "02" },
        { label: "Window", value: "48 h" },
      ],
    },
    exception: [
      { label: "Owner field blank", state: "Hold", tone: "stop" },
      { label: "Effective date missing", state: "Correction", tone: "correct" },
      { label: "Approval in 48 h", state: "Pressure", tone: "pressure" },
      { label: "Verbal approval", state: "Not a cure", tone: "" },
    ],
    practice: {
      prompt: "Mark the two lines that must not be blank on the change request.",
      note: "Click to mark / quick check, not the drill",
      items: [
        { id: "owner", title: "Change owner", meta: "Named person · Team C" },
        { id: "date", title: "Effective date", meta: "The date the standard changes" },
        { id: "note", title: "Summary note", meta: "Optional context for reviewers" },
        { id: "version", title: "Standard version", meta: "v1.5 · proposed" },
        { id: "email", title: "Verbal confirmation", meta: "Requester call · no document" },
        { id: "template", title: "Old template", meta: "v1.3 · archived" },
      ],
      keys: ["owner", "date"],
      ok: "Correct. The change owner and the effective date are the two that must not be blank. Without them, the request is not a change.",
      review:
        "Not quite. It is the change owner and the effective date. A summary is optional; a version without a date is not approved.",
    },
    decisions: [
      {
        id: "owner",
        tag: "Decision 01 / request",
        title: "A change, with a blank owner.",
        detail:
          "The team asks to update the quality checklist. The draft describes the new checks and excludes the approval step. The owner field is blank and no effective date is set. The review window is 48 hours.",
        options: [
          {
            id: "include",
            label: "Send the change without an owner",
            detail: "Add the owner after the review starts.",
            correct: false,
          },
          {
            id: "named",
            label: "Hold and return the request for an owner and date",
            detail: "State the owner and the effective date, then review the change.",
            correct: true,
          },
          {
            id: "paper",
            label: "Use a different standard",
            detail: "It is faster and the requester will not notice the difference.",
            correct: false,
          },
        ],
        explanation:
          "A change request names a person who owns the change and a date when it starts. A blank owner is a stop. A request that hides the approval step is not a change request; return it with the gaps named.",
        source: "Quality check standard §5.1 · change requests",
      },
      {
        id: "approval",
        tag: "Decision 02 / approval",
        title: "The request asks to skip approval.",
        detail:
          "The request now names an owner and an effective date. It asks the quality team to publish the updated checklist immediately and get approval later. Two team leads support the change. The review window closes in 24 hours.",
        options: [
          {
            id: "publish",
            label: "Publish now and get approval later",
            detail: "The change is urgent and two team leads agree.",
            correct: false,
          },
          {
            id: "hold",
            label: "Hold the change for approval",
            detail: "Name the approver, review the change and publish only after approval.",
            correct: true,
          },
          {
            id: "keep",
            label: "Keep the old checklist and close the request",
            detail: "The request can return next quarter.",
            correct: false,
          },
        ],
        explanation:
          "A change to the written standard needs a named approver before it is published. Two team leads supporting the change do not replace approval. Hold the request, complete the approval and then publish. A correction, not a stop.",
        source: "Quality check standard §5.2 · approval",
      },
    ],
    checkpoint: [
      { label: "Change owner named", meta: "Team C · named owner" },
      { label: "Effective date set", meta: "v1.5 · date recorded" },
      { label: "Approval recorded", meta: "Approver named · review complete" },
    ],
    reviewer: {
      name: "D. Meier",
      initials: "DM",
      role: "Reviewer / quality lead",
      office: "Your company · Site C",
      quote: "“Show me the owner and the effective date. The rest is detail.”",
      date: "20 Nov 2026",
    },
    seal: {
      record: "DEMO-SC-003",
      title: "Checking a change",
      team: "Quality team · Site C",
      standard: "Quality check standard · v1.4",
      baseline: 44,
      measured: 79,
      review: "20 Nov 2026",
    },
    media: "packet",
    packet: [
      {
        kind: "Document / 01",
        label: "Change request",
        meta: "v1.5 · 2 checks",
        state: "Owner blank",
        tone: "stop",
      },
      {
        kind: "Document / 02",
        label: "Effective date",
        meta: "Proposed · date open",
        state: "Date",
        tone: "ok",
      },
      {
        kind: "Document / 03",
        label: "Approval record",
        meta: "Approval skipped · review due",
        state: "Changed",
        tone: "stop",
      },
    ],
    packetNote:
      "The request, the date and the approval that changes the standard. Illustrative paperwork; real review discipline.",
    trace: qualityTrace("DEMO-QC-021"),
    ori: sharedTopics("DEMO-SC-003", "D. Meier", "20 Nov 2026"),
  },
  {
    id: "quality-review",
    n: "04",
    mode: "Sign",
    title: "Checking the review",
    team: "Quality team · Site D",
    code: "DEMO-QC-018",
    cohort: 12,
    standard: "Quality check standard · v1.4",
    summary:
      "A review is a decision before it is a signature. The evidence names the standard and the check; the reviewer names the decision. If the three do not agree, the record does not close.",
    tagline: "A missing signature and a record that disagrees with the check.",
    cue: "Point at the missing signature, then at the record against the check.",
    headline: ["One record,", "one signature."],
    learner: { name: "C. Mendoza", route: "Quality checker · Team D" },
    routeMode: "Worked example / review sign-off",
    route: {
      from: "REVIEW",
      to: "SIGNED",
      fromLabel: "Review opened / Site D",
      toLabel: "Record signed / Site D",
      facts: [
        { label: "Checks", value: "03" },
        { label: "Evidence", value: "03" },
        { label: "Reviewer", value: "01" },
        { label: "Window", value: "6 hours" },
      ],
    },
    exception: [
      { label: "Reviewer signature missing", state: "Hold", tone: "stop" },
      { label: "Record does not match check", state: "Correction", tone: "correct" },
      { label: "Review closes in 6 h", state: "Pressure", tone: "pressure" },
      { label: "Email approval", state: "Not a cure", tone: "" },
    ],
    practice: {
      prompt: "Mark the two documents the review sign-off depends on.",
      note: "Click to mark / quick check, not the drill",
      items: [
        { id: "sign", title: "Signed request record", meta: "Names the check and the owner" },
        { id: "support", title: "Supporting record", meta: "Matches the item · 604 items" },
        { id: "summary", title: "Summary note", meta: "Prepared by the team" },
        { id: "email", title: "Requester email", meta: "“The review is a formality”" },
        { id: "template", title: "Quality checklist", meta: "v1.4 · current" },
        { id: "slot", title: "Review booking", meta: "Site D · 21 Nov" },
      ],
      keys: ["sign", "support"],
      ok: "Correct. The sign-off depends on the signed request record and the supporting record. The email and the booking do not close the review.",
      review:
        "Not quite. It is the signed request record and the supporting record. The summary is a record, not evidence.",
    },
    decisions: [
      {
        id: "sign",
        tag: "Decision 01 / sign-off",
        title: "One record, no signature.",
        detail:
          "The check is clean and the evidence is attached. The reviewer has not signed. The review closes in six hours. The requester emails that the signature is “a formality” and asks you to close the record. The supporting record is complete.",
        options: [
          {
            id: "close",
            label: "Close now and collect the signature later",
            detail: "The requester accepts responsibility in writing.",
            correct: false,
          },
          {
            id: "hold",
            label: "Hold the record until the reviewer signs",
            detail: "Keep the window if the reviewer allows; close only after sign-off.",
            correct: true,
          },
          {
            id: "reroute",
            label: "Sign it as the reviewer without telling anyone",
            detail: "Use the reviewer's name and advise after the review.",
            correct: false,
          },
        ],
        explanation:
          "The reviewer's signature is the authority to close this record. An email is not a signature, and a clean check does not close itself. Hold the record until the named reviewer signs; if the window cannot hold, reschedule the review.",
        source: "Quality check standard §6.1 · sign-off",
      },
      {
        id: "mismatch",
        tag: "Decision 02 / document control",
        title: "The summary says 640. The record says 604.",
        detail:
          "The summary note says 640 items. The signed supporting record says 604. The checklist matches the item. The reviewer is ready to sign and the review closes today.",
        options: [
          {
            id: "summary",
            label: "Sign at the summary count of 640",
            detail: "The summary is the reviewer's record.",
            correct: false,
          },
          {
            id: "correct",
            label: "Hold, correct the record and sign at 604",
            detail: "Match the signed supporting record, then sign the corrected record.",
            correct: true,
          },
          {
            id: "split",
            label: "Sign both counts",
            detail: "Keep the summary and the record as two versions.",
            correct: false,
          },
        ],
        explanation:
          "The supporting record is the evidence; the summary is a written count. A signed quality check does not cover two different counts. Correct the summary, attach the signed record at 604 and then sign. A correction, not a stop: the record can close once the documents agree.",
        source: "Quality check standard §6.2 · record control",
      },
    ],
    checkpoint: [
      { label: "Reviewer signature recorded", meta: "Named reviewer · 21 Nov" },
      { label: "Record count matched", meta: "Signed record · 604 items" },
      { label: "Review signed", meta: "Read-only · 21 Nov" },
    ],
    reviewer: {
      name: "K. Patel",
      initials: "KP",
      role: "Reviewer / quality reviewer",
      office: "Your company · Site D",
      quote: "“Show me the signed record and the evidence. The booking is not proof.”",
      date: "21 Nov 2026",
    },
    seal: {
      record: "DEMO-SC-004",
      title: "Checking the review",
      team: "Quality team · Site D",
      standard: "Quality check standard · v1.4",
      baseline: 49,
      measured: 81,
      review: "21 Nov 2026",
    },
    media: "packet",
    packet: [
      {
        kind: "Document / 01",
        label: "Reviewer sign-off",
        meta: "Site D · names the reviewer",
        state: "Not signed",
        tone: "stop",
      },
      {
        kind: "Document / 02",
        label: "Supporting record",
        meta: "604 items · measured 21 Nov 06:40",
        state: "On file",
        tone: "ok",
      },
      {
        kind: "Document / 03",
        label: "Summary note",
        meta: "640 items · written earlier",
        state: "Out of date",
        tone: "",
      },
    ],
    packetNote:
      "The signature, the supporting record and the summary that disagrees. Illustrative review; invented record.",
    trace: qualityTrace("DEMO-QC-018"),
    ori: sharedTopics("DEMO-SC-004", "K. Patel", "21 Nov 2026"),
  },
];

export function findFieldworkCase(id: string): FieldworkCase {
  return FIELDWORK_CASES.find((entry) => entry.id === id) ?? FIELDWORK_CASES[0];
}
