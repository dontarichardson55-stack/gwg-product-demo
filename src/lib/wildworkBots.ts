/**
 * World of Workers bots.
 *
 * Eleven ready-made bots built on the existing ten Pyxis department
 * foundations. Each bot reuses the foundation's fixed job, workflow and
 * original Pyxis character. A bot only reads or drafts; a named person
 * approves before anything is sent, saved or released.
 *
 * The list is shared by the signed-in platform (My Workers) and the
 * standalone demo, so the two surfaces stay in step.
 */
import type { ProofCrewName } from "../components/gwg/proofCrew";
import { findFoundation, type WorkerFoundation } from "../convex/workerPersonalizationPolicy";

export type WildworkBotCategory =
  | "People"
  | "Customer"
  | "Legal"
  | "Finance"
  | "Marketing"
  | "Sales"
  | "Operations";

export type WildworkBot = {
  id: string;
  name: string;
  tagline: string;
  blurb: string;
  category: WildworkBotCategory;
  foundationKey: string;
  workerId: ProofCrewName;
  routine: string;
};

/** Eleven ready-made bots available to every World of Workers workspace. */
export const WILDWORK_BOTS: readonly WildworkBot[] = [
  {
    id: "new-hire-onboarding-buddy",
    name: "New Hire Onboarding Buddy",
    tagline: "Guides a new starter through week one.",
    blurb:
      "Answers new-hire questions from approved policy, drafts the first-week plan and routes access requests to the right owner. A named person approves every message.",
    category: "People",
    foundationKey: "people-harbor",
    workerId: "gapz",
    routine: "Prepare Monday onboarding",
  },
  {
    id: "customer-feedback-analyst",
    name: "Customer Feedback Analyst",
    tagline: "Turns customer feedback into clear themes.",
    blurb:
      "Reads customer feedback, groups repeated themes and drafts a short summary for the account owner. A named person approves what happens next.",
    category: "Customer",
    foundationKey: "customer-relay",
    workerId: "handy",
    routine: "Flag at-risk accounts each morning",
  },
  {
    id: "contract-reviewer",
    name: "Contract Reviewer",
    tagline: "Flags risky clauses before signature.",
    blurb:
      "Checks contract terms against your approved playbook, flags risky clauses and prepares a summary. A named reviewer approves the finding; the bot never signs.",
    category: "Legal",
    foundationKey: "legal-clause",
    workerId: "stan",
    routine: "Summarize a contract before signature",
  },
  {
    id: "bookkeeper",
    name: "Bookkeeper",
    tagline: "Keeps invoices, bills and close tasks in order.",
    blurb:
      "Tracks invoices and bills, checks each cost owner and drafts the month-end close list. A person approves every payment or ledger change.",
    category: "Finance",
    foundationKey: "finance-ledger",
    workerId: "tally",
    routine: "Prepare the month-end close checklist",
  },
  {
    id: "video-creator",
    name: "Video Creator",
    tagline: "Turns a written brief into a short video draft.",
    blurb:
      "Turns a brief into a script, storyboard and short video draft in your brand style. A named person reviews and approves it before publication.",
    category: "Marketing",
    foundationKey: "marketing-spark",
    workerId: "scout",
    routine: "Draft next week's content plan",
  },
  {
    id: "research-analyst",
    name: "Research Analyst",
    tagline: "Builds sourced briefs that stay current.",
    blurb:
      "Collects approved sources, compares what changed and drafts a short brief with links to the evidence. A named person checks the brief before it is shared.",
    category: "Marketing",
    foundationKey: "marketing-spark",
    workerId: "scout",
    routine: "Turn a customer story into a campaign brief",
  },
  {
    id: "sales-prospector",
    name: "Sales Prospector",
    tagline: "Finds fitting leads and drafts the first note.",
    blurb:
      "Finds accounts that fit your ideal customer profile, gathers public context and drafts outreach for a person to send. Nothing sends without approval.",
    category: "Sales",
    foundationKey: "sales-pitch",
    workerId: "coach",
    routine: "Chase the quiet opportunities",
  },
  {
    id: "project-manager",
    name: "Project Manager",
    tagline: "Keeps every project, owner and handoff on one page.",
    blurb:
      "Turns updates into one project page with owners, dates and open handoffs, then drafts the weekly status note for a person to approve.",
    category: "Operations",
    foundationKey: "operations-dispatch",
    workerId: "doer",
    routine: "Triage the morning work queue",
  },
  {
    id: "data-analyst",
    name: "Data Analyst",
    tagline: "Answers questions about your numbers with sources.",
    blurb:
      "Reads approved finance and operations data, answers questions in plain language and links each answer to its source. A named person checks any decision.",
    category: "Finance",
    foundationKey: "finance-ledger",
    workerId: "tally",
    routine: "Chase unpaid invoices before Monday",
  },
  {
    id: "hiring-manager",
    name: "Hiring Manager",
    tagline: "Runs a fair hiring plan for one role.",
    blurb:
      "Drafts the role brief, interview plan and candidate scorecard from your standards. A named person approves every draft; people make every hiring decision. The bot only drafts and routes.",
    category: "People",
    foundationKey: "people-harbor",
    workerId: "gapz",
    routine: "Prepare Monday onboarding",
  },
  {
    id: "candidate-concierge",
    name: "Candidate Concierge",
    tagline: "Gives each candidate a clear next step.",
    blurb:
      "Answers common candidate questions, drafts status updates and keeps each candidate's next step clear. A named person approves every message.",
    category: "People",
    foundationKey: "people-harbor",
    workerId: "gapz",
    routine: "Answer a policy question with its source",
  },
];

export function findWildworkBot(id: string): WildworkBot | null {
  return WILDWORK_BOTS.find((bot) => bot.id === id) ?? null;
}

/** The existing Pyxis foundation each bot runs on. */
export function botFoundation(bot: WildworkBot): WorkerFoundation {
  const foundation = findFoundation(bot.foundationKey);
  if (!foundation) throw new Error(`No Pyxis foundation exists for bot ${bot.id}.`);
  return foundation;
}

/** The numbered workflow for a bot, taken from its fixed Pyxis foundation. */
export function botWorkflowLines(bot: WildworkBot): string[] {
  const steps = botFoundation(bot).workflow.map((step, index) => `${index + 1}. ${step}`);
  return [...steps, "A named person approves before anything is sent, saved or released."];
}
