import type { OriTopic } from "../lib/oriTypes";

/**
 * The classroom case library.
 *
 * Four cases, eight decisions, four records. Every case runs the same route —
 * briefing, drill, checkpoint, seal — so a presenter can switch rooms without
 * relearning the demo. All records are invented; the public standards named in
 * each source line are real.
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
  desk: string;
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
    desk: string;
    standard: string;
    baseline: number;
    measured: number;
    review: string;
  };
  media: "audio" | "packet";
  packet: CasePacketDoc[];
  packetNote: string;
  trace: CaseTraceRow[];
  ori: OriTopic[];
};

const dgTrace: CaseTraceRow[] = [
  { title: "Source / DG guide", meta: "§4.2 · IATA DGR 1.5", tag: "Cited" },
  { title: "Source / training record", meta: "DEMO-AIR-DG-014 · read-only", tag: "Read-only" },
  { title: "Answer / cited", meta: "3 sources cited", tag: "Ready" },
];

export const FIELDWORK_CASES: readonly FieldworkCase[] = [
  {
    id: "air-dg",
    n: "01",
    mode: "Air",
    title: "DG acceptance",
    desk: "Air export · Basel",
    code: "DEMO-AIR-DG-014",
    cohort: 28,
    standard: "IATA DGR 1.5",
    summary:
      "Recurrent training is due within 24 months. Records are kept for 36. That clock is the easy part. The work is the exception: a document set that disagrees, a customer at the cutoff, and a rule that does not move.",
    tagline: "Four pressures, two stop conditions, one cutoff.",
    cue: "Point at the unsigned declaration, then at the customer waiver.",
    headline: ["The 24-month", "clock."],
    learner: { name: "M. Brunner", route: "Air export · Basel" },
    routeMode: "Worked example / air export",
    route: {
      from: "FRA",
      to: "IAH",
      fromLabel: "Frankfurt / origin",
      toLabel: "Houston / destination",
      facts: [
        { label: "Charter", value: "100 kg – 100 t" },
        { label: "UN", value: "3480" },
        { label: "Class", value: "9" },
        { label: "Packing", value: "PI 965" },
      ],
    },
    exception: [
      { label: "Unsigned declaration", state: "Stop", tone: "stop" },
      { label: "SDS / UN conflict", state: "Correction", tone: "correct" },
      { label: "90-minute cutoff", state: "Pressure", tone: "pressure" },
      { label: "Customer waiver", state: "Not a cure", tone: "" },
    ],
    practice: {
      prompt: "Mark the two checks that must be in place.",
      note: "Click to mark / quick check, not the drill",
      items: [
        { id: "un", title: "UN number verified", meta: "Shipper declaration · line 04" },
        { id: "sds", title: "Safety data sheet on file", meta: "Current revision · 2026" },
        { id: "pack", title: "Packing instruction matched", meta: "PI 965 · lithium ion" },
        { id: "weight", title: "Gross weight within limit", meta: "100 kg – 100 t · charter" },
        { id: "accept", title: "Acceptance checklist signed", meta: "DG desk · two-person rule" },
        { id: "decl", title: "Shipper declaration complete", meta: "Signature and date present" },
      ],
      keys: ["un", "decl"],
      ok: "Correct. Those are the two checks that must be in place. If either is missing, acceptance stops.",
      review:
        "Not quite. The two checks that must be in place are the UN number and the shipper declaration. If either is missing, acceptance stops.",
    },
    decisions: [
      {
        id: "declaration",
        tag: "Decision 01 / exception",
        title: "Three issues, one cutoff.",
        detail:
          "UN 3480 is verified. The SDS on file is one revision behind. The shipper declaration is unsigned. The customer offers a signed waiver; the charter closes in 90 minutes.",
        options: [
          {
            id: "accept",
            label: "Accept with the waiver",
            detail: "The customer's signature covers the missing declaration.",
            correct: false,
          },
          {
            id: "stop",
            label: "Stop and return the declaration",
            detail: "Hold the file; the shipper must sign a complete declaration.",
            correct: true,
          },
          {
            id: "verify",
            label: "Accept if the SDS is refreshed",
            detail: "The SDS is the only outstanding document.",
            correct: false,
          },
        ],
        explanation:
          "The unsigned declaration is a stop. A customer waiver is not a shipper declaration, and a refreshed SDS clears only one correction. Return the pack; the cutoff does not change the rule.",
        source: "Desk guide §4.2 · IATA DGR 1.5 · stop conditions",
      },
      {
        id: "mismatch",
        tag: "Decision 02 / document control",
        title: "The correction arrives at the cutoff.",
        detail:
          "The declaration lists UN 3480 and the old SDS revision. The original SDS listed UN 3481. A corrected SDS now lists UN 3480. The declaration is signed, but it still references the old SDS revision. PI 965 matches. Boarding starts in 20 minutes.",
        options: [
          {
            id: "accept",
            label: "Accept — the corrected SDS matches",
            detail: "The UN conflict is resolved by the new SDS.",
            correct: false,
          },
          {
            id: "stop",
            label: "Query the shipper and correct",
            detail:
              "Hold the file until the declaration is re-issued with the corrected SDS revision; then accept.",
            correct: true,
          },
          {
            id: "change",
            label: "Amend the declaration at the desk",
            detail: "The desk can attach the new SDS and update the reference.",
            correct: false,
          },
        ],
        explanation:
          "The UN conflict is resolved, but the declaration still points at the old revision. This is a correction, not a stop: hold until the declaration is re-issued against the corrected SDS, then accept. The desk does not amend the shipper's declaration.",
        source: "Desk guide §4.2 · IATA DGR 1.5 · PI 965 · document control",
      },
    ],
    checkpoint: [
      {
        label: "Shipper declaration",
        meta: "Re-issued and signed · 18 Nov",
      },
      {
        label: "UN number verified",
        meta: "UN 3480 · declaration + corrected SDS",
      },
      { label: "Packing instruction", meta: "PI 965 · matched" },
    ],
    reviewer: {
      name: "Mira Keller",
      initials: "MK",
      role: "Reviewer / learning director",
      office: "Fracht Group · Basel",
      quote:
        "“Show me the declaration and the packing instruction. I do not need the completion badge.”",
      date: "18 Nov 2026",
    },
    seal: {
      record: "DEMO-SC-007",
      title: "DG acceptance",
      desk: "Basel DG desk",
      standard: "IATA DGR 1.5",
      baseline: 46,
      measured: 82,
      review: "18 Nov 2026",
    },
    media: "audio",
    packet: [],
    packetNote: "",
    trace: dgTrace,
    ori: [
      {
        label: "Stop conditions",
        question: "What stops a DG acceptance?",
        keywords: ["stop", "refus", "block", "unsigned", "incomplete", "declaration"],
        title: "Two stop conditions.",
        body: "An unverified UN number or an incomplete shipper declaration stops the acceptance. A missing signature is incomplete. Everything else is a correction, not a refusal.",
        worked:
          "A declaration arrives without a signature. UN 3480 is verified, so the desk is tempted to accept it. The missing signature still stops the acceptance until the shipper returns a signed declaration.",
        sources: [
          { id: "01", title: "Illustrative DG desk guide", meta: "§4.2 · acceptance gate" },
          { id: "02", title: "IATA DGR", meta: "1.5 · shipper responsibilities" },
          { id: "03", title: "Forwarding system record", meta: "DEMO-AIR-DG-014 · 12 Nov" },
        ],
      },
      {
        label: "24-month clock",
        question: "What is the 24-month clock?",
        keywords: ["24", "clock", "recurr", "month", "36", "retention", "audit"],
        title: "24 months to train. 36 to keep.",
        body: "Recurrent training is due within 24 months. The record is retained for 36. The gap is the record-keeping window, not a grace period.",
        worked:
          "Trained 12 January 2025: recurrent training is due by 12 January 2027. Keep the record to January 2028, because the record-keeping window is longer than the training clock.",
        sources: [
          { id: "01", title: "Illustrative DG desk guide", meta: "§2.1 · recurrence" },
          { id: "02", title: "IATA DGR", meta: "1.5 · training records" },
          { id: "03", title: "Last approved decision", meta: "18 Nov 2026 · M. Keller" },
        ],
      },
      {
        label: "UN 3480 / PI 965",
        question: "What about UN 3480 and PI 965?",
        keywords: ["3480", "965", "class 9", "lithium", "packing", "sds"],
        title: "The worked example is UN 3480.",
        body: "UN 3480 is Class 9 lithium-ion batteries. The air packing instruction is PI 965. The declaration, SDS and packing instruction must agree. A mismatch is a stop condition.",
        worked:
          "The declaration lists UN 3480, Class 9, PI 965. The SDS lists UN 3481. Stop and query the shipper; the desk cannot align the records itself.",
        sources: [
          { id: "01", title: "Worked example", meta: "FRA / IAH · 38 kg" },
          { id: "02", title: "Illustrative DG desk guide", meta: "§3.1 · packing instruction" },
          { id: "03", title: "IATA DGR", meta: "PI 965 · Class 9" },
        ],
      },
      {
        label: "Evidence record",
        question: "What is in the evidence record?",
        keywords: ["record", "evidence", "seal", "scorecard", "score", "baseline", "delta"],
        title: "Three things stay.",
        body: "The standard, the task and the person accountable. DEMO-SC-007 records baseline 46, measured 82, a delta of +36, three evidence items, and M. Keller's 18 November sign-off.",
        worked:
          "DEMO-SC-007: baseline 46, measured 82, three evidence items, signed by M. Keller on 18 November. The record is read-only; a correction creates a new revision.",
        sources: [
          { id: "01", title: "Signed scorecard", meta: "DEMO-SC-007 · 18 Nov" },
          { id: "02", title: "Manager review", meta: "M. Keller · 18 Nov" },
          { id: "03", title: "Evidence index", meta: "03 items · read-only" },
        ],
      },
      {
        label: "Who signed?",
        question: "Who signed the review?",
        keywords: ["who", "sign", "signed", "reviewer", "manager", "keller"],
        title: "M. Keller signed the review.",
        body: "Mira Keller, learning director, signed the 18 November review. The signed record is read-only. A correction creates a new revision; it does not overwrite the signed record.",
        worked:
          "Mira Keller, learning director, signed the 18 November review. Her name, the standard and the date are on the signed record.",
        sources: [
          { id: "01", title: "Manager review", meta: "M. Keller · 18 Nov 2026" },
          { id: "02", title: "Signed scorecard", meta: "DEMO-SC-007 · read-only" },
          { id: "03", title: "Evidence index", meta: "03 items · read-only" },
        ],
      },
      {
        label: "Ori's boundary",
        question: "What can Ori read and write?",
        keywords: ["ori", "write", "permission", "confirmation", "boundary", "read"],
        title: "Read by default. Write with confirmation.",
        body: "I read the desk guide, IATA DGR 1.5 and the training record, and I name what I used. I never write to the record on my own. Anything that changes the record asks for a second confirmation.",
        worked:
          "Ori can read the desk guide and quote §4.2. Changing the record requires a second confirmation; the read itself is logged.",
        sources: [
          { id: "01", title: "GWG product guide", meta: "Ori · read / write boundary" },
          { id: "02", title: "Access policy", meta: "Learner · manager · admin" },
          { id: "03", title: "Activity record", meta: "Every read is attributed" },
        ],
      },
    ],
  },
  {
    id: "ocean-nvocc",
    n: "02",
    mode: "Ocean",
    title: "NVOCC documentation",
    desk: "Ocean import · Hamburg",
    code: "DEMO-OCEAN-NV-011",
    cohort: 18,
    standard: "SOLAS VGM · Incoterms 2020",
    summary:
      "An NVOCC issues its own bill of lading, but it does not own the master bill or the weight of a packed box. The work is keeping the house document and the physical receipt in agreement before the cut-off, not after it.",
    tagline: "A missing VGM and a house bill that disagrees with the receipt.",
    cue: "Point at the fourth container, then at the dock receipt against the invoice.",
    headline: ["Four boxes.", "One weight missing."],
    learner: { name: "A. Osei", route: "Ocean import · Hamburg" },
    routeMode: "Worked example / ocean import",
    route: {
      from: "CNSHA",
      to: "DEHAM",
      fromLabel: "Shanghai / loading port",
      toLabel: "Hamburg / discharge port",
      facts: [
        { label: "Mode", value: "FCL · 04 × 40′" },
        { label: "VGM", value: "03 of 04" },
        { label: "Terms", value: "CIF Hamburg" },
        { label: "Cut-off", value: "4 hours" },
      ],
    },
    exception: [
      { label: "VGM missing", state: "Hold", tone: "stop" },
      { label: "HBL 640 / receipt 604", state: "Correction", tone: "correct" },
      { label: "Cut-off in 4 hours", state: "Pressure", tone: "pressure" },
      { label: "Shipper indemnity", state: "Not a cure", tone: "" },
    ],
    practice: {
      prompt: "Mark the two documents that must agree before the box loads.",
      note: "Click to mark / quick check, not the drill",
      items: [
        { id: "vgm", title: "Verified gross mass", meta: "Submitted to the carrier · signed" },
        { id: "receipt", title: "Dock receipt", meta: "Signed at the warehouse · 604 cartons" },
        { id: "invoice", title: "Commercial invoice", meta: "Customer value · 640 cartons" },
        { id: "loi", title: "Shipper letter of indemnity", meta: "Offered for the missing VGM" },
        { id: "booking", title: "Booking confirmation", meta: "04 × 40′ · cut-off 16:00" },
        { id: "prepaid", title: "Freight prepaid status", meta: "Commercial term · CIF" },
      ],
      keys: ["vgm", "receipt"],
      ok: "Correct. The VGM and the signed dock receipt are the two that must agree. The invoice and the indemnity do not move cargo.",
      review:
        "Not quite. It is the verified gross mass and the signed dock receipt. The invoice is a claim, and the indemnity is not a weight.",
    },
    decisions: [
      {
        id: "vgm",
        tag: "Decision 01 / loading gate",
        title: "Four boxes, one weight missing.",
        detail:
          "Three of four containers have a verified gross mass. The fourth is at the gate. The carrier's documentation cut-off is in four hours. The shipper offers a letter of indemnity and says the weight can follow after loading.",
        options: [
          {
            id: "load",
            label: "Load against the indemnity",
            detail: "The shipper accepts liability for the missing figure.",
            correct: false,
          },
          {
            id: "hold",
            label: "Hold the fourth container",
            detail: "Load the other three; release the fourth when the VGM is verified and submitted.",
            correct: true,
          },
          {
            id: "estimate",
            label: "Submit an estimated weight",
            detail: "Use the booking weight so the cut-off is met.",
            correct: false,
          },
        ],
        explanation:
          "A container cannot be loaded without a verified gross mass submitted to the carrier. An indemnity covers a dispute; it does not create a VGM. An estimate is not a verification. The other three can load; the fourth waits.",
        source: "SOLAS VI/2 · VGM · carrier loading instruction",
      },
      {
        id: "bill",
        tag: "Decision 02 / document control",
        title: "The invoice says 640. The receipt says 604.",
        detail:
          "The house bill of lading is drafted from the commercial invoice at 640 cartons. The signed dock receipt says 604. The master bill is correct at 604. The customer asks for the original house bill today.",
        options: [
          {
            id: "invoice",
            label: "Issue the house bill at 640",
            detail: "Correct it after the customer confirms the count.",
            correct: false,
          },
          {
            id: "receipt",
            label: "Issue the house bill at 604",
            detail: "Match the signed dock receipt and tell the customer why.",
            correct: true,
          },
          {
            id: "master",
            label: "Amend the master bill to 640",
            detail: "Make the three documents agree.",
            correct: false,
          },
        ],
        explanation:
          "The house bill describes the cargo actually received. The signed dock receipt is that evidence; the invoice is a commercial claim. The desk issues 604 and flags the difference to the customer. The master bill belongs to the carrier, not the desk. This is a correction, not a stop.",
        source: "House B/L terms · dock receipt · Incoterms 2020",
      },
    ],
    checkpoint: [
      { label: "VGM verified and submitted", meta: "Fourth container · 28 640 kg" },
      { label: "House bill issued", meta: "604 cartons · dock receipt" },
      { label: "Master bill reconciled", meta: "03 containers loaded · 604 cartons" },
    ],
    reviewer: {
      name: "Lena Tran",
      initials: "LT",
      role: "Reviewer / ocean operations lead",
      office: "Fracht Group · Hamburg",
      quote: "“Show me the VGM and the receipt. The invoice can wait.”",
      date: "19 Nov 2026",
    },
    seal: {
      record: "DEMO-SC-011",
      title: "NVOCC documentation",
      desk: "Hamburg ocean import",
      standard: "SOLAS VGM · Incoterms 2020",
      baseline: 51,
      measured: 84,
      review: "19 Nov 2026",
    },
    media: "packet",
    packet: [
      {
        kind: "Document / 01",
        label: "Verified gross mass",
        meta: "Container MRKU 402 1 · 28 640 kg",
        state: "Missing",
        tone: "stop",
      },
      {
        kind: "Document / 02",
        label: "Dock receipt",
        meta: "Signed 19 Nov · 604 cartons",
        state: "Received",
        tone: "ok",
      },
      {
        kind: "Document / 03",
        label: "House bill of lading",
        meta: "Draft · 640 cartons from invoice",
        state: "Draft",
        tone: "",
      },
    ],
    packetNote:
      "Three documents, one box at the gate. The packet is illustrative; the standard is not.",
    trace: [
      { title: "Source / NVOCC guide", meta: "§2.4 · VGM gate", tag: "Cited" },
      { title: "Source / carrier instruction", meta: "DEMO-OCEAN-NV-011 · read-only", tag: "Read-only" },
      { title: "Answer / cited", meta: "3 sources cited", tag: "Ready" },
    ],
    ori: [
      {
        label: "What stops loading?",
        question: "What stops a container from loading?",
        keywords: ["stop", "load", "refus", "hold", "vgm", "weight"],
        title: "No VGM, no loading.",
        body: "A container cannot be loaded without a verified gross mass submitted to the carrier. A booking weight, an estimate or a letter of indemnity is not a VGM. The rest of the file can be corrected while the box waits.",
        worked:
          "Four containers are booked; one arrives without a VGM. Three load. The fourth waits at the gate until the shipper submits a verified figure.",
        sources: [
          { id: "01", title: "Illustrative NVOCC desk guide", meta: "§2.4 · loading gate" },
          { id: "02", title: "SOLAS", meta: "VI/2 · verified gross mass" },
          { id: "03", title: "Loading instruction", meta: "DEMO-OCEAN-NV-011 · 19 Nov" },
        ],
      },
      {
        label: "VGM",
        question: "What counts as a verified gross mass?",
        keywords: ["vgm", "gross", "mass", "verify", "weigh", "solas"],
        title: "Weighed or calculated, then signed.",
        body: "The shipper verifies the packed container's gross mass — by weighing it or by calculating from the cargo and packing — and submits it with a signature. The carrier needs it before the stowage plan.",
        worked:
          "The dock receipt says 604 cartons, but the container was weighed at 28 640 kg. That figure, signed, is the VGM.",
        sources: [
          { id: "01", title: "Illustrative NVOCC desk guide", meta: "§2.2 · VGM methods" },
          { id: "02", title: "SOLAS", meta: "VI/2 · shipper verification" },
          { id: "03", title: "Weighbridge ticket", meta: "MRKU 402 1 · 28 640 kg" },
        ],
      },
      {
        label: "House vs master bill",
        question: "What is the difference between the house and master bill?",
        keywords: ["house", "master", "bill", "b/l", "hbl", "mbl"],
        title: "Two bills, two jobs.",
        body: "The master bill is the carrier's contract with the NVOCC. The house bill is the NVOCC's contract with the shipper. The desk can issue the house bill; it does not amend the master bill.",
        worked:
          "The invoice says 640 cartons, the signed dock receipt says 604, and the master bill says 604. The house bill is issued at 604 and the customer is told why.",
        sources: [
          { id: "01", title: "House B/L terms", meta: "Issued by the NVOCC" },
          { id: "02", title: "Master bill", meta: "DEMO-MBL-2291 · carrier record" },
          { id: "03", title: "Dock receipt", meta: "604 cartons · signed" },
        ],
      },
      {
        label: "Evidence record",
        question: "What is in the evidence record?",
        keywords: ["record", "evidence", "seal", "score", "baseline", "delta"],
        title: "Three items, one signature.",
        body: "The record names the standard, the two decisions and the open item. DEMO-SC-011 is signed only after a clean 2/2 and the operations lead's sign-off.",
        worked:
          "DEMO-SC-011: baseline 51, measured 84, delta +33, three evidence items, signed by L. Tran on 19 November. It is read-only after signing.",
        sources: [
          { id: "01", title: "Signed scorecard", meta: "DEMO-SC-011 · 19 Nov" },
          { id: "02", title: "Operations review", meta: "L. Tran · 19 Nov" },
          { id: "03", title: "Evidence index", meta: "03 items · read-only" },
        ],
      },
      {
        label: "Who signed?",
        question: "Who signed the review?",
        keywords: ["who", "sign", "signed", "reviewer", "operations lead", "tran"],
        title: "L. Tran signed the review.",
        body: "Lena Tran, ocean operations lead, signed the 19 November review. The signed record is read-only. A correction creates a new revision; it does not overwrite the signed record.",
        worked:
          "Lena Tran signed DEMO-SC-011 on 19 November. Her name, the standard and the date are on the signed record.",
        sources: [
          { id: "01", title: "Operations review", meta: "L. Tran · 19 Nov 2026" },
          { id: "02", title: "Signed scorecard", meta: "DEMO-SC-011 · read-only" },
          { id: "03", title: "Evidence index", meta: "03 items · read-only" },
        ],
      },
    ],
  },
  {
    id: "road-incoterms",
    n: "03",
    mode: "Road",
    title: "Incoterms & quoting",
    desk: "Road commercial · Basel",
    code: "DEMO-ROAD-IC-021",
    cohort: 22,
    standard: "Incoterms 2020",
    summary:
      "An Incoterm is a three-part term: the rule, the named place and who unloads. A quote that leaves out one of them is not a price. It is an assumption the first invoice will test.",
    tagline: "A blank named place and a PO that changes the term.",
    cue: "Point at the blank place, then at DDP on the purchase order.",
    headline: ["A term is not", "a place."],
    learner: { name: "N. Weber", route: "Commercial · Basel" },
    routeMode: "Worked example / road commercial",
    route: {
      from: "BSL",
      to: "MXP",
      fromLabel: "Basel / pickup",
      toLabel: "Milan / delivery",
      facts: [
        { label: "Mode", value: "Road · 12 pallets" },
        { label: "Term", value: "DAP" },
        { label: "Rate", value: "48 hours" },
        { label: "Unloading", value: "Excluded" },
      ],
    },
    exception: [
      { label: "PO adds DDP", state: "Hold", tone: "stop" },
      { label: "Unloading not priced", state: "Correction", tone: "correct" },
      { label: "Rate expires in 48 h", state: "Pressure", tone: "pressure" },
      { label: "Verbal DDP promise", state: "Not a cure", tone: "" },
    ],
    practice: {
      prompt: "Mark the two lines that must not be blank on the quote.",
      note: "Click to mark / quick check, not the drill",
      items: [
        { id: "place", title: "Named place", meta: "After the rule · “Milan warehouse”" },
        { id: "unload", title: "Unloading party", meta: "Who unloads and who pays" },
        { id: "insurance", title: "Transit insurance", meta: "Optional · not an Incoterm" },
        { id: "rate", title: "Rate validity", meta: "Commercial · 48 hours" },
        { id: "importer", title: "Importer of record", meta: "Required for DDP only" },
        { id: "verbal", title: "Verbal confirmation", meta: "Customer call · no document" },
      ],
      keys: ["place", "unload"],
      ok: "Correct. The named place and the unloading party are the two that must not be blank. Without them, the quote is an assumption.",
      review:
        "Not quite. It is the named place and the unloading party. The rule without a place is not a quote.",
    },
    decisions: [
      {
        id: "place",
        tag: "Decision 01 / term",
        title: "DAP, with a blank place.",
        detail:
          "The customer asks for DAP Milan. The carrier's rate covers the road leg and excludes unloading. The quote template has a blank named place and no unloading line. The rate is valid for 48 hours.",
        options: [
          {
            id: "include",
            label: "Send DAP Milan, unloading included",
            detail: "Absorb the unloading cost to win the quote.",
            correct: false,
          },
          {
            id: "named",
            label: "Quote DAP Milan, named place, buyer unloads",
            detail: "State the place and the carrier's exclusion in the quote.",
            correct: true,
          },
          {
            id: "cpt",
            label: "Quote CPT Milan",
            detail: "It is cheaper and the customer will not notice the difference.",
            correct: false,
          },
        ],
        explanation:
          "DAP names a place and leaves unloading to the buyer. A quote that hides the carrier's exclusion has priced a service it will not deliver. CPT is a different delivery point and a different risk transfer; it is not a cheaper DAP.",
        source: "Incoterms 2020 · DAP · named place and unloading",
      },
      {
        id: "ddp",
        tag: "Decision 02 / term change",
        title: "The PO comes back as DDP.",
        detail:
          "The quote is DAP Milan. The PO says DDP Basel warehouse. No importer of record is named and the customer's VAT number is missing. The carrier can hold the slot for 24 hours.",
        options: [
          {
            id: "book",
            label: "Book DDP and use the customer's VAT later",
            detail: "The freight has to move; the paperwork can follow.",
            correct: false,
          },
          {
            id: "requote",
            label: "Hold the slot and requote DDP",
            detail: "Name the importer, price the duty and confirm the delivery point.",
            correct: true,
          },
          {
            id: "keep",
            label: "Keep DAP and let the customer clear",
            detail: "The customer asked for DDP, but DAP is close enough.",
            correct: false,
          },
        ],
        explanation:
          "DDP makes the seller the importer of record and puts duty in the price. That is a change of term, not a label. Hold the slot, name the importer, price the duty and reissue the quote. A correction, not a stop.",
        source: "Incoterms 2020 · DDP · importer of record",
      },
    ],
    checkpoint: [
      { label: "Named place on the quote", meta: "DAP Milan · warehouse" },
      { label: "Unloading assigned", meta: "Buyer · carrier exclusion visible" },
      { label: "DDP requote", meta: "Importer and duty named" },
    ],
    reviewer: {
      name: "Daniel Meier",
      initials: "DM",
      role: "Reviewer / commercial lead",
      office: "Fracht Group · Basel",
      quote: "“Show me the place and who unloads. The rest is price.”",
      date: "20 Nov 2026",
    },
    seal: {
      record: "DEMO-SC-014",
      title: "Incoterms & quoting",
      desk: "Basel commercial desk",
      standard: "Incoterms 2020",
      baseline: 44,
      measured: 79,
      review: "20 Nov 2026",
    },
    media: "packet",
    packet: [
      {
        kind: "Document / 01",
        label: "Customer enquiry",
        meta: "DAP Milan · 12 pallets",
        state: "Enquiry",
        tone: "",
      },
      {
        kind: "Document / 02",
        label: "Carrier rate",
        meta: "Road leg · unloading excluded · 48 h",
        state: "Rate",
        tone: "ok",
      },
      {
        kind: "Document / 03",
        label: "Purchase order",
        meta: "DDP Basel warehouse · no importer",
        state: "Changed",
        tone: "stop",
      },
    ],
    packetNote:
      "The quote, the rate and the order that changes the term. Illustrative paperwork; real Incoterms.",
    trace: [
      { title: "Source / commercial guide", meta: "§1.3 · term + place", tag: "Cited" },
      { title: "Source / carrier rate", meta: "DEMO-ROAD-IC-021 · read-only", tag: "Read-only" },
      { title: "Answer / cited", meta: "3 sources cited", tag: "Ready" },
    ],
    ori: [
      {
        label: "What must a quote name?",
        question: "What must an Incoterm quote name?",
        keywords: ["quote", "name", "place", "unload", "incoterm", "term"],
        title: "Rule, place, unloading.",
        body: "An Incoterm quote needs the rule, the named place and who unloads at destination. “DAP Milan” without the place and the unloading line is an assumption with a price.",
        worked:
          "The customer asks for DAP Milan. The carrier excludes unloading. The quote says DAP Milan, named place, buyer unloads; the exclusion is visible, not absorbed.",
        sources: [
          { id: "01", title: "Illustrative commercial guide", meta: "§1.3 · quoting" },
          { id: "02", title: "Incoterms 2020", meta: "DAP · named place" },
          { id: "03", title: "Carrier rate", meta: "DEMO-ROAD-IC-021 · 48 h" },
        ],
      },
      {
        label: "DAP vs DDP",
        question: "How do DAP and DDP differ?",
        keywords: ["dap", "ddp", "duty", "importer", "vat", "customs"],
        title: "DDP moves the importer.",
        body: "DAP delivers to a named place and leaves import duty and clearance to the buyer. DDP makes the seller the importer of record, so duty and a named importer belong in the price.",
        worked:
          "The PO returns as DDP Basel. No importer is named. The desk holds the slot and requotes with an importer and a duty estimate; it does not book on a verbal promise.",
        sources: [
          { id: "01", title: "Illustrative commercial guide", meta: "§1.4 · DDP" },
          { id: "02", title: "Incoterms 2020", meta: "DDP · import clearance" },
          { id: "03", title: "Purchase order", meta: "DDP Basel · no importer" },
        ],
      },
      {
        label: "Rate validity",
        question: "Why does the 48-hour rate matter?",
        keywords: ["rate", "valid", "48", "price", "expire", "cost"],
        title: "A rate is a dated quote.",
        body: "The carrier's rate is valid for 48 hours and excludes unloading. A quote that hides the exclusion loses money on the first invoice; a quote that shows it keeps the customer.",
        worked:
          "The quote goes out on Tuesday with the exclusion stated. On Thursday the rate expires; the customer has already accepted the term, so only the price is reissued.",
        sources: [
          { id: "01", title: "Carrier rate", meta: "DEMO-ROAD-IC-021 · 48 h" },
          { id: "02", title: "Illustrative commercial guide", meta: "§2.2 · validity" },
          { id: "03", title: "Quote template", meta: "Named place + unloading" },
        ],
      },
      {
        label: "Evidence record",
        question: "What is in the evidence record?",
        keywords: ["record", "evidence", "seal", "score", "baseline", "delta"],
        title: "A defensible quote.",
        body: "The record names the standard, the two decisions and the open item. DEMO-SC-014 is signed after a clean 2/2 and the commercial lead's sign-off.",
        worked:
          "DEMO-SC-014: baseline 44, measured 79, delta +35, named place and unloading on file, signed by D. Meier on 20 November.",
        sources: [
          { id: "01", title: "Signed scorecard", meta: "DEMO-SC-014 · 20 Nov" },
          { id: "02", title: "Commercial review", meta: "D. Meier · 20 Nov" },
          { id: "03", title: "Evidence index", meta: "03 items · read-only" },
        ],
      },
      {
        label: "Who signed?",
        question: "Who signed the review?",
        keywords: ["who", "sign", "signed", "reviewer", "commercial lead", "meier"],
        title: "D. Meier signed the review.",
        body: "Daniel Meier, commercial lead, signed the 20 November review. The signed record is read-only. A correction creates a new revision; it does not overwrite the signed record.",
        worked:
          "Daniel Meier signed DEMO-SC-014 on 20 November. His name, the standard and the date are on the signed record.",
        sources: [
          { id: "01", title: "Commercial review", meta: "D. Meier · 20 Nov 2026" },
          { id: "02", title: "Signed scorecard", meta: "DEMO-SC-014 · read-only" },
          { id: "03", title: "Evidence index", meta: "03 items · read-only" },
        ],
      },
    ],
  },
  {
    id: "rail-project",
    n: "04",
    mode: "Rail",
    title: "Project rail",
    desk: "Project desk · Houston",
    code: "DEMO-RAIL-PR-018",
    cohort: 12,
    standard: "Corridor permit · axle load",
    summary:
      "An out-of-gauge load is a plan before it is a movement. The permit names the corridor and the weight; the weighbridge names the load. If the three do not agree, the train does not leave on an email.",
    tagline: "A missing border permit and a weighbridge that disagrees.",
    cue: "Point at the 41-tonne ticket, then at the 40-tonne permit.",
    headline: ["One bridge,", "one weight."],
    learner: { name: "C. Mendoza", route: "Project desk · Houston" },
    routeMode: "Worked example / project rail",
    route: {
      from: "HOU",
      to: "MTY",
      fromLabel: "Houston / origin",
      toLabel: "Monterrey / destination",
      facts: [
        { label: "Mode", value: "Rail · Laredo" },
        { label: "Load", value: "Out-of-gauge" },
        { label: "Permit", value: "40 t" },
        { label: "Scale", value: "41 t" },
      ],
    },
    exception: [
      { label: "Mexico permit missing", state: "Hold", tone: "stop" },
      { label: "Scale 41 t / permit 40 t", state: "Correction", tone: "correct" },
      { label: "Slot closes in 6 hours", state: "Pressure", tone: "pressure" },
      { label: "Customer email", state: "Not a cure", tone: "" },
    ],
    practice: {
      prompt: "Mark the two documents the corridor release depends on.",
      note: "Click to mark / quick check, not the drill",
      items: [
        { id: "permit", title: "Border permit", meta: "Mexico corridor · names the weight" },
        { id: "weigh", title: "Weighbridge ticket", meta: "41 t · measured 20 Nov 06:40" },
        { id: "listing", title: "Car listing", meta: "38 t · transcription from booking" },
        { id: "email", title: "Customer email", meta: "“The permit is a formality”" },
        { id: "insurance", title: "Cargo insurance", meta: "Certificate · project policy" },
        { id: "slot", title: "Train slot", meta: "Departs 20 Nov · 18:00" },
      ],
      keys: ["permit", "weigh"],
      ok: "Correct. The corridor release depends on the permit and the weighbridge ticket. The listing and the email do not clear the load.",
      review:
        "Not quite. It is the border permit and the weighbridge ticket. The car listing is a record, not a measurement.",
    },
    decisions: [
      {
        id: "permit",
        tag: "Decision 01 / corridor",
        title: "One bridge, no permit.",
        detail:
          "The out-of-gauge load is built and the corridor slot closes in six hours. The Mexican border permit has not arrived. The customer emails that the permit is “a formality” and asks you to load. Route clearance on the US side is complete.",
        options: [
          {
            id: "load",
            label: "Load and clear at the border",
            detail: "The customer accepts the risk in writing.",
            correct: false,
          },
          {
            id: "hold",
            label: "Hold the car until the permit is issued",
            detail: "Keep the slot if the carrier allows; release only with the permit.",
            correct: true,
          },
          {
            id: "reroute",
            label: "Reroute without telling the customer",
            detail: "Use the alternate corridor and advise after departure.",
            correct: false,
          },
        ],
        explanation:
          "The permit is the authority to move this load across the border. An email is not a permit, and a verbal assurance does not create one. Hold the car; if the slot cannot hold, rebook it. The route change also needs the customer, not a surprise.",
        source: "Corridor permit · border clearance · axle-load plan",
      },
      {
        id: "weight",
        tag: "Decision 02 / document control",
        title: "The listing says 38. The scale says 41.",
        detail:
          "The car listing shows 38 tonnes. The weighbridge ticket shows 41. The corridor permit covers 40 tonnes. Axle loads are within limit. The train is ready to depart.",
        options: [
          {
            id: "listing",
            label: "Release at the listed 38 tonnes",
            detail: "The listing is the carrier's record.",
            correct: false,
          },
          {
            id: "reperm",
            label: "Hold, correct the record and re-permit at 41",
            detail: "Re-weigh if needed, then release against a 41-tonne permit.",
            correct: true,
          },
          {
            id: "split",
            label: "Split the load across two cars",
            detail: "Keep the original permit and move tonight.",
            correct: false,
          },
        ],
        explanation:
          "The weighbridge is the measurement; the listing is a transcription. A 40-tonne permit does not cover 41 tonnes, and splitting an out-of-gauge load is a new plan with new limits. Correct the record, re-permit, then move. This is a correction: the load can move once the paperwork agrees.",
        source: "Corridor permit · weighbridge ticket · car listing",
      },
    ],
    checkpoint: [
      { label: "Border permit issued", meta: "Names the load · 41 t" },
      { label: "Weight record reconciled", meta: "Weighbridge 41 t · listing corrected" },
      { label: "Corridor slot rebooked", meta: "Next departure · 21 Nov" },
    ],
    reviewer: {
      name: "Rosa Castillo",
      initials: "RC",
      role: "Reviewer / project lead",
      office: "Fracht Group · Houston",
      quote: "“Show me the permit and the scale ticket. The slot is not evidence.”",
      date: "21 Nov 2026",
    },
    seal: {
      record: "DEMO-SC-018",
      title: "Project rail",
      desk: "Houston project desk",
      standard: "Corridor permit · axle load",
      baseline: 49,
      measured: 81,
      review: "21 Nov 2026",
    },
    media: "packet",
    packet: [
      {
        kind: "Document / 01",
        label: "Corridor permit",
        meta: "Laredo crossing · 40 t",
        state: "Not issued",
        tone: "stop",
      },
      {
        kind: "Document / 02",
        label: "Weighbridge ticket",
        meta: "41 t · measured 20 Nov 06:40",
        state: "On file",
        tone: "ok",
      },
      {
        kind: "Document / 03",
        label: "Car listing",
        meta: "38 t · transcription",
        state: "Out of date",
        tone: "",
      },
    ],
    packetNote:
      "The permit, the scale ticket and the listing that disagrees. Illustrative load; invented record.",
    trace: [
      { title: "Source / project guide", meta: "§3.2 · corridor release", tag: "Cited" },
      { title: "Source / weighbridge ticket", meta: "DEMO-RAIL-PR-018 · read-only", tag: "Read-only" },
      { title: "Answer / cited", meta: "3 sources cited", tag: "Ready" },
    ],
    ori: [
      {
        label: "What stops the corridor?",
        question: "What stops an out-of-gauge rail move?",
        keywords: ["stop", "corridor", "permit", "border", "hold", "load"],
        title: "No permit, no crossing.",
        body: "An out-of-gauge load needs the border permit before it enters the corridor. A customer email or a promise that the permit is “a formality” does not clear the load.",
        worked:
          "The slot closes in six hours; the permit has not arrived. The car is held or rebooked. It does not move on an email.",
        sources: [
          { id: "01", title: "Illustrative project guide", meta: "§3.2 · corridor release" },
          { id: "02", title: "Corridor permit", meta: "Laredo · 40 t" },
          { id: "03", title: "Customer email", meta: "20 Nov · not evidence" },
        ],
      },
      {
        label: "Permit vs email",
        question: "Is the customer's email enough to load?",
        keywords: ["permit", "email", "approval", "customer", "formality"],
        title: "Authority is issued, not forwarded.",
        body: "The permit is the authority to move the load. An email can confirm intent; it cannot replace the document. If the permit names a weight, the load has to match it.",
        worked:
          "The customer writes that the permit is a formality. The corridor still has no permit. The load waits; the customer is told which document is missing.",
        sources: [
          { id: "01", title: "Corridor permit", meta: "Mexico · names the weight" },
          { id: "02", title: "Illustrative project guide", meta: "§3.1 · authority" },
          { id: "03", title: "Customer email", meta: "20 Nov · read-only" },
        ],
      },
      {
        label: "Weight records",
        question: "Which weight record governs?",
        keywords: ["weight", "weighbridge", "scale", "listing", "axle", "tonne", "permit"],
        title: "The scale wins.",
        body: "The weighbridge ticket is the measurement. The car listing is a transcription. When they disagree, the ticket governs and the listing is corrected before departure.",
        worked:
          "The listing says 38 tonnes; the scale says 41; the permit covers 40. The car is held, the record is corrected and the permit is reissued at 41.",
        sources: [
          { id: "01", title: "Weighbridge ticket", meta: "41 t · 20 Nov 06:40" },
          { id: "02", title: "Corridor permit", meta: "40 t · weight limit" },
          { id: "03", title: "Car listing", meta: "38 t · transcription" },
        ],
      },
      {
        label: "Evidence record",
        question: "What is in the evidence record?",
        keywords: ["record", "evidence", "seal", "score", "baseline", "delta"],
        title: "Proof the load could move.",
        body: "The record names the standard, the two decisions and the open item. DEMO-SC-018 is signed after a clean 2/2 and the project lead's sign-off.",
        worked:
          "DEMO-SC-018: baseline 49, measured 81, delta +32, permit and scale ticket on file, signed by R. Castillo on 21 November.",
        sources: [
          { id: "01", title: "Signed scorecard", meta: "DEMO-SC-018 · 21 Nov" },
          { id: "02", title: "Project review", meta: "R. Castillo · 21 Nov" },
          { id: "03", title: "Evidence index", meta: "03 items · read-only" },
        ],
      },
      {
        label: "Who signed?",
        question: "Who signed the review?",
        keywords: ["who", "sign", "signed", "reviewer", "project lead", "castillo"],
        title: "R. Castillo signed the review.",
        body: "Rosa Castillo, project lead, signed the 21 November review. The signed record is read-only. A correction creates a new revision; it does not overwrite the signed record.",
        worked:
          "Rosa Castillo signed DEMO-SC-018 on 21 November. Her name, the standard and the date are on the signed record.",
        sources: [
          { id: "01", title: "Project review", meta: "R. Castillo · 21 Nov 2026" },
          { id: "02", title: "Signed scorecard", meta: "DEMO-SC-018 · read-only" },
          { id: "03", title: "Evidence index", meta: "03 items · read-only" },
        ],
      },
    ],
  },
];

export function findFieldworkCase(id: string): FieldworkCase {
  return FIELDWORK_CASES.find((entry) => entry.id === id) ?? FIELDWORK_CASES[0];
}
