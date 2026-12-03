export type EvidenceStageId = "baseline" | "practice" | "review" | "proof";

export type EvidenceStage = {
  id: EvidenceStageId;
  n: string;
  label: string;
  title: string;
  copy: string;
  artifact: string;
  handoff: string;
};

/**
 * These stages describe the GWG product model. They are not a customer record.
 * Keep the language tied to the supplied GWG definition: baseline, private
 * learner profile, personalized path, reinforcement, measured change, dated
 * scorecard, customer ownership and verification.
 */
export const evidenceStages: EvidenceStage[] = [
  {
    id: "baseline",
    n: "01",
    label: "Baseline",
    title: "Record the starting point.",
    copy:
      "A work-shaped check captures what the person can do before the route begins. The result becomes the recorded starting point.",
    artifact: "A recorded baseline",
    handoff: "The route starts from evidence, not a job title.",
  },
  {
    id: "practice",
    n: "02",
    label: "Practice",
    title: "Build the private profile.",
    copy:
      "Role-shaped practice personalizes the path and reinforces recall in the flow of work. The learner profile stays private.",
    artifact: "Practice evidence and a private profile",
    handoff: "The manager receives what was attempted, corrected and repeated.",
  },
  {
    id: "review",
    n: "03",
    label: "Review",
    title: "Put a manager in the loop.",
    copy:
      "A structured review tests the evidence against a written standard. The reviewer signs a decision, not a completion badge.",
    artifact: "A signed review",
    handoff: "The scorecard receives a named reviewer, a standard and a date.",
  },
  {
    id: "proof",
    n: "04",
    label: "Proof",
    title: "Seal what changed.",
    copy:
      "A dated, exportable scorecard records the baseline, the evidence, the standard and the decision. The customer owns the record.",
    artifact: "A verifiable scorecard",
    handoff: "A third party can verify validity without seeing private evidence.",
  },
];

export type RoleViewId = "learner" | "manager" | "organization";

export type RoleView = {
  id: RoleViewId;
  label: string;
  title: string;
  copy: string;
  sees: string;
  can: string;
  owns: string;
};

/**
 * Role descriptions are product design, not customer examples. No names,
 * scores, counts or dates are attached to them.
 */
export const roleViews: RoleView[] = [
  {
    id: "learner",
    label: "Learner",
    title: "A private route, not a public ranking.",
    copy:
      "The learner sees the starting point, the next capability and the evidence behind the decision. The route is personal; the record is theirs to share.",
    sees: "Their baseline, practice evidence and next capability.",
    can: "Practice, retry, export the record and share a verification ID.",
    owns: "The record and the choice to share it.",
  },
  {
    id: "manager",
    label: "Manager",
    title: "Evidence, not another dashboard.",
    copy:
      "The manager sees what the person actually did, where the work broke and what has already been corrected. The decision is tied to a written standard.",
    sees: "The baseline, practice evidence and the signed standard.",
    can: "Review, decide and plan the next capability conversation.",
    owns: "The review decision and the condition that follows it.",
  },
  {
    id: "organization",
    label: "Organization",
    title: "Patterns, not individual exposure.",
    copy:
      "Leadership sees aggregate capability and where work is still breaking. Individual evidence stays private; the organization gets the pattern it needs to prioritize.",
    sees: "Aggregate capability and the roles where work is breaking.",
    can: "Prioritize roles, investment and the next capability decision.",
    owns: "The workforce-development decision; not the learner's private evidence.",
  },
];

export type ScorecardField = {
  label: string;
  detail: string;
};

/**
 * Field definitions only. The landing deliberately contains no sample values,
 * customer names or invented scores.
 */
export const scorecardFields: ScorecardField[] = [
  {
    label: "Record ID",
    detail: "A unique identifier for this sealed record.",
  },
  {
    label: "Baseline",
    detail: "The recorded starting capability, captured before the route.",
  },
  {
    label: "Evidence",
    detail: "The work samples, attempts and reviews the decision rests on.",
  },
  {
    label: "Standard",
    detail: "The written role standard the evidence was tested against.",
  },
  {
    label: "Reviewer",
    detail: "The named manager or assessor who signed the decision.",
  },
  {
    label: "Decision",
    detail: "The outcome, including any condition that follows it.",
  },
  {
    label: "Issued",
    detail: "The date the record was sealed and became read-only.",
  },
  {
    label: "Verification ID",
    detail: "The public reference a third party can check without seeing the evidence.",
  },
];

export const buyerQuestions: string[] = [
  "Did capability change, or did people simply attend?",
  "Did the change persist after the course ended?",
  "Can we prove it to someone outside the vendor's dashboard?",
  "Where is work still breaking, and which capability gap is causing it?",
];

export type ScopeGroup = {
  label: string;
  note: string;
  items: string[];
};

export const scopeGroups: ScopeGroup[] = [
  {
    label: "Keep your system of record",
    note: "GWG is not payroll, recruiting or HR.",
    items: [
      "Payroll",
      "Recruiting",
      "Core HR and benefits administration",
      "Employee records and lifecycle events",
      "Organization, position and compensation data",
    ],
  },
  {
    label: "GWG covers the workforce-development layer",
    note: "Everything a comprehensive suite does, except payroll, recruiting and HR. It adds the capability record.",
    items: [
      "Structured learning, content and role-shaped practice",
      "Skills and role frameworks",
      "Compliance and regulated training",
      "Private learner profile and personalized path",
      "Reinforcement and recall in the flow of work",
      "Manager review and capability decisions",
      "Measurement against the recorded starting point",
      "Dated, exportable, verifiable scorecards",
      "Organization-level capability patterns",
    ],
  },
];

export type ComparisonRow = {
  dimension: string;
  learning: string;
  suite: string;
  gwg: string;
};

/**
 * Category-level comparison. Vendor capabilities vary by module, contract and
 * packaging; this is not a feature audit and does not imply a partnership.
 */
export const comparisonRows: ComparisonRow[] = [
  {
    dimension: "Breadth of the layer",
    learning: "Typically content, delivery, compliance and a skills profile.",
    suite: "Typically learning, skills, compliance, HR, payroll, talent and workflow modules across the employee lifecycle.",
    gwg: "Everything a comprehensive suite does, except payroll, recruiting and HR; adds the capability record.",
  },
  {
    dimension: "Primary unit",
    learning: "Typically a course, a content item or a skills profile.",
    suite: "Typically an employee, an HR transaction or a workflow.",
    gwg: "A demonstrated capability, tied to a person and a role.",
  },
  {
    dimension: "Starting point",
    learning: "Typically an assignment, an enrolment or an inferred skills profile.",
    suite: "Typically job, role and employee data already held by HR.",
    gwg: "A recorded baseline of what the person can do today.",
  },
  {
    dimension: "What is measured",
    learning: "Typically completion, engagement, skills and increasingly reported capability impact.",
    suite: "Typically HR, talent and workflow metrics across the employee lifecycle.",
    gwg: "Change against the baseline, with the evidence behind it.",
  },
  {
    dimension: "What remains",
    learning: "Typically a completion record, certificate, skills view or platform-reported impact.",
    suite: "Typically the employee record and the suite's reporting.",
    gwg: "A customer-owned, exportable, verifiable scorecard tied to the recorded starting point and the evidence behind the decision.",
  },
  {
    dimension: "Where it fits",
    learning: "The learning stack.",
    suite: "The HR and enterprise workflow stack.",
    gwg: "The workforce-development layer; payroll, recruiting and HR stay put.",
  },
];

export type MarketNote = {
  name: string;
  what: string;
  href: string;
};

/**
 * Publicly stated vendor capabilities, used only for market context. No logos,
 * no customer relationship and no endorsement are implied.
 */
export const marketNotes: MarketNote[] = [
  {
    name: "KnowledgeCity",
    what:
      "A learning platform with a 60,000+ video library, LMS, compliance, skills, performance and hiring modules.",
    href: "https://www.knowledgecity.com/",
  },
  {
    name: "Docebo",
    what:
      "A workforce-readiness platform connecting learning, skills intelligence, knowledge and AI agents.",
    href: "https://www.docebo.com/platform",
  },
  {
    name: "Workday",
    what:
      "An HCM suite spanning core HR, payroll, recruiting, learning and Skills Cloud.",
    href: "https://www.workday.com/en-us/products/human-capital-management/overview.html",
  },
  {
    name: "ServiceNow",
    what:
      "Talent Development and HR service delivery, with skills intelligence and manager workflows.",
    href: "https://www.servicenow.com/products/talent-development.html",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "What is GWG?",
    answer:
      "GWG is workforce development infrastructure. It measures a person's starting capability, builds a private learner profile, personalizes the path, reinforces recall in the flow of work, measures the change against the recorded starting point, and produces a dated scorecard the customer owns and can verify.",
  },
  {
    question: "Is GWG an LMS?",
    answer:
      "GWG is workforce development infrastructure. It can hold structured learning, but a course completion is an input, not the outcome. The unit of record is demonstrated capability: a baseline, practice evidence, a manager review and a dated scorecard.",
  },
  {
    question: "Does GWG replace Workday, ServiceNow, Docebo or KnowledgeCity?",
    answer:
      "No. GWG does everything a comprehensive suite does, except payroll, recruiting and HR. It adds the capability record. Payroll, recruiting and HR remain the customer's system of record. Learning platforms and enterprise suites can sit alongside GWG; the capability record is the differentiator.",
  },
  {
    question: "Can we use our existing content?",
    answer:
      "Yes. Existing material can sit inside a route. The route adds the starting check, the role-shaped practice, the manager conversation and the record that follows. You do not have to rebuild a catalog to start.",
  },
  {
    question: "How is a scorecard verified?",
    answer:
      "A sealed record can carry a Verification ID. A third party can confirm that the record is valid and current without seeing the learner's private evidence. The public result confirms validity, standard, issue date and current status, not the underlying evidence.",
  },
  {
    question: "How long is a pilot?",
    answer:
      "A pilot runs for four to six weeks — about two months — from the recorded baseline through practice and manager review to the sealed scorecard. The scope is one role family, not a full catalog rollout.",
  },
  {
    question: "How do you know capability changed?",
    answer:
      "The record compares measured capability with the baseline recorded before the route began. It keeps the practice evidence and the manager's decision, so the change can be examined rather than inferred from attendance or a satisfaction score.",
  },
  {
    question: "Are the companies named on this page customers?",
    answer:
      "No. Docebo, Workday, ServiceNow and KnowledgeCity are named only for market context. GWG does not claim them as customers or partners. The capabilities described here are publicly stated by each vendor and vary by module and contract. No vendor logos are displayed.",
  },
  {
    question: "What is the sample workspace?",
    answer:
      "The interactive sample is an illustrative logistics walkthrough with invented records. It is clearly labelled, is not a customer system and does not contain customer data. It exists to show the interaction model, not to prove an outcome.",
  },
];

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
  {
    label: "KnowledgeCity, platform overview",
    href: "https://www.knowledgecity.com/",
  },
  {
    label: "Docebo, platform overview",
    href: "https://www.docebo.com/platform",
  },
  {
    label: "Workday, HCM overview",
    href: "https://www.workday.com/en-us/products/human-capital-management/overview.html",
  },
  {
    label: "ServiceNow, Talent Development",
    href: "https://www.servicenow.com/products/talent-development.html",
  },
];
