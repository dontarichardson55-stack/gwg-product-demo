/**
 * Public Wild Worker guide copy for the customer-facing showcase and landing
 * page. It carries only the workspace pages and public entries that the demo
 * shows. Internal operator and backend console guides stay in
 * starwoodGuides.ts and are not part of the public bundle.
 */

import type { WildworkerName } from "../components/gwg/proofCrew";

export type StarwoodGuideAction = {
  label: string;
  to: string;
};

export type GuideGesture =
  | "cards"
  | "level"
  | "seal"
  | "flags"
  | "lantern"
  | "shield"
  | "badge"
  | "abacus"
  | "blocks"
  | "dial"
  | "parcel"
  | "playbook"
  | "rulebook";

/**
 * Each Wild Worker's own small trademark move. Every one of the 24 workers has
 * a favorite trick, so a guide always has a move to show attention or help.
 */
export const WORKER_GESTURES: Record<WildworkerName, GuideGesture> = {
  dub: "cards",
  doer: "parcel",
  coach: "playbook",
  gapz: "badge",
  stan: "rulebook",
  proofer: "cards",
  sig: "seal",
  handy: "flags",
  tally: "abacus",
  scout: "badge",
  gauge: "level",
  compass: "dial",
  forge: "playbook",
  sage: "cards",
  recall: "dial",
  atlas: "rulebook",
  signal: "flags",
  weaver: "blocks",
  sentinel: "lantern",
  meter: "dial",
  verifier: "seal",
  companion: "blocks",
  bridge: "parcel",
  steward: "shield",
};

/** Short names for each trademark move, shown beside the character. */
export const GESTURE_LABELS: Readonly<Record<GuideGesture, string>> = {
  cards: "Card shuffle",
  level: "Level sway",
  seal: "Seal stamp",
  flags: "Flag wave",
  lantern: "Lantern glow",
  shield: "Shield tap",
  badge: "Badge wave",
  abacus: "Abacus click",
  blocks: "Block snap",
  dial: "Dial sweep",
  parcel: "Parcel hop",
  playbook: "Page flip",
  rulebook: "Rulebook tap",
};

export type StarwoodGuideContent = {
  worker: WildworkerName;
  /** Short role word shown beside the character name, e.g. "Learning guide". */
  label: string;
  /** First-person line in the character's voice. */
  line: string;
  /** One concrete example that starts with "Example:". */
  example: string;
  action?: StarwoodGuideAction;
};

export function gestureFor(guide: StarwoodGuideContent): GuideGesture {
  return WORKER_GESTURES[guide.worker] ?? "cards";
}

export type StarwoodPageGuideEntry = {
  /** Route prefix or exact path this guide belongs to. */
  path: string;
  guide: StarwoodGuideContent;
};

const LEARNING_GUIDE: StarwoodGuideContent = {
  worker: "dub",
  label: "Learning guide",
  line: "I turn your standard into a short lesson and one clear next step.",
  example: "Example: for a new refund process, I split the standard into a short read, one drill and a real task you can try at work.",
};

export const WORKSPACE_PAGE_GUIDES: readonly StarwoodPageGuideEntry[] = [
  {
    path: "/programs/new",
    guide: {
      worker: "compass",
      label: "Role plan guide",
      line: "Tell me the role and the target. I turn the gap into a plan your team can follow.",
      example: "Example: a new quality reviewer needs three checks. I lay out the path from the first task to sign-off, and Tutor writes the first practice task.",
      action: { label: "Record a starting check", to: "/pretest" },
    },
  },
  {
    path: "/programs",
    guide: {
      worker: "gauge",
      label: "Baseline guide",
      line: "I hold the fixed start, so every later score compares like with like.",
      example: "Example: before a customer-care cohort begins, I record the same three applied tasks for every learner and keep their notes private.",
      action: { label: "Open starting checks", to: "/pretest" },
    },
  },
  {
    path: "/scorecards",
    guide: {
      worker: "verifier",
      label: "Proof guide",
      line: "I build the reviewer packet and hold it for two different approvers.",
      example: "Example: a team lead and a second reviewer sign a dated scorecard. Then I issue the verification ID anyone can check.",
      action: { label: "Verify a scorecard", to: "/verify" },
    },
  },
  {
    path: "/proof",
    guide: {
      worker: "tally",
      label: "Evidence guide",
      line: "I keep the evidence pack complete and trace each claim to its dated record.",
      example: "Example: an auditor asks how the baseline changed. I pull the scorecard, both signatures and the review date into one pack.",
    },
  },
  {
    path: "/team",
    guide: {
      worker: "gapz",
      label: "Welcome guide",
      line: "I make the first week small and clear for every new person on the team.",
      example: "Example: a new analyst gets a welcome badge, three first-week goals and one named buddy. I track each handoff until it is done.",
    },
  },
  {
    path: "/activity",
    guide: {
      worker: "recall",
      label: "Review guide",
      line: "I bring one short review back at the right time and fit it into the working day.",
      example: "Example: after a learner finishes a lesson on Monday, I add a two-minute check on Thursday. If it is easy, I move the next date out.",
    },
  },
  {
    path: "/coach",
    guide: {
      worker: "sage",
      label: "Coaching guide",
      line: "I give one hint or one good question at the hard step. I never hand over the final answer.",
      example: "Example: when a practice answer misses a step, I name the step to revisit and ask a second question instead of giving the answer.",
    },
  },
  {
    path: "/pretest",
    guide: {
      worker: "gauge",
      label: "Fixed start guide",
      line: "I make the starting check fair: same tasks, same scoring and no hints.",
      example: "Example: a warehouse team takes the same five task checks before day one. That fixed point sits beside the later scorecard.",
    },
  },
  {
    path: "/evaluation",
    guide: {
      worker: "forge",
      label: "Curriculum guide",
      line: "I help your experts shape every lesson and keep each one linked to its source.",
      example: "Example: a long procedure becomes a captioned lesson, one applied drill and a team project. An expert reviews the draft before release.",
    },
  },
  {
    path: "/profile",
    guide: {
      worker: "compass",
      label: "Path guide",
      line: "I shape your path from role targets and approved gaps, not from a label.",
      example: "Example: moving from coordinator to team lead, I add one handoff drill and one review instead of repeating the basics.",
    },
  },
  { path: "/learning", guide: LEARNING_GUIDE },
  { path: "/learn", guide: LEARNING_GUIDE },
  {
    path: "/classroom",
    guide: {
      worker: "forge",
      label: "Classroom guide",
      line: "I set the stage for live practice and keep every check in the session journal.",
      example: "Example: a presenter opens a room for Team A, the server grades one check, and the room pulse shows where to spend the next five minutes.",
      action: { label: "Open the studio", to: "/studio" },
    },
  },
  {
    path: "/credentials",
    guide: {
      worker: "verifier",
      label: "Credential guide",
      line: "I carry the dated scorecard, credential and verification ID a reviewer can check.",
      example: "Example: a learner shares one verification link with a new employer. The record shows the date and result without exposing private notes.",
    },
  },
  {
    path: "/compliance",
    guide: {
      worker: "stan",
      label: "Policy guide",
      line: "I read the policy against the recorded control and show the gap before the review.",
      example: "Example: an access review finds two former contractors with active roles. I cite the clause and the record date; a named owner makes the fix.",
    },
  },
  {
    path: "/workforce-map",
    guide: {
      worker: "weaver",
      label: "Map guide",
      line: "I draw both charts from records Pyxis already holds: the people chart and the agent chart.",
      example: "Example: a handoff from Harbor to a companion bot appears on one map. Where no record links a person to the agent, I say missing.",
    },
  },
  {
    path: "/workforce-intelligence",
    guide: {
      worker: "signal",
      label: "Work signal guide",
      line: "I point to repeated rework, stalled steps and the training need behind them.",
      example: "Example: four reworked invoices in one week point to a short Ledger drill for the accounts team.",
    },
  },
  {
    path: "/my-workers",
    guide: {
      worker: "companion",
      label: "Worker guide",
      line: "I keep your worker's job fixed while you pick the name, look and voice.",
      example: "Example: you rename Dispatch and give the courier a new look. The handoff steps, tools and approval rule stay exactly the same.",
    },
  },
  {
    path: "/admin/integrations",
    guide: {
      worker: "bridge",
      label: "Connection guide",
      line: "I connect identity and records both ways. Approved tasks come in; signed records go out with a verification ID.",
      example: "Example: a new hire appears from your directory and one completed scorecard exports to your records system with its verification ID.",
    },
  },
  {
    path: "/compare-learning",
    guide: {
      worker: "atlas",
      label: "Compare guide",
      line: "I compare stored records side by side and cite each measure. A missing measure stays not recorded.",
      example: "Example: two learners take different coaching formats. I show their recorded baseline and later score, and I mark an empty field as not recorded.",
    },
  },
  {
    path: "/instruments",
    guide: {
      worker: "gauge",
      label: "Instrument guide",
      line: "I keep every check scored the same way for every learner.",
      example: "Example: the same five task checks are used before and after training, so a change in score reflects the learner, not a new rubric.",
    },
  },
  {
    path: "/admin",
    guide: {
      worker: "steward",
      label: "Admin guide",
      line: "I keep the company record whole. Roles, approvals and company spaces stay separate.",
      example: "Example: a manager asks for front-line access. I show the request, the reason and the named approver in the dated record.",
    },
  },
];

/** Fallback for workspace pages that do not have a named guide yet. */
export const WORKSPACE_FALLBACK_GUIDE: StarwoodGuideContent = {
  worker: "dub",
  label: "Workspace guide",
  line: "I help you find the next step and keep it small enough to start today.",
  example: "Example: pick one program, record a starting check and let the dated scorecard show what changed.",
  action: { label: "Open dashboard", to: "/dashboard" },
};

export function workspaceGuideFor(pathname: string): StarwoodGuideContent {
  const clean = pathname.split("?")[0].replace(/\/+$/, "") || "/";
  let best: StarwoodPageGuideEntry | undefined;
  for (const entry of WORKSPACE_PAGE_GUIDES) {
    if (clean === entry.path || clean.startsWith(`${entry.path}/`)) {
      if (!best || entry.path.length > best.path.length) best = entry;
    }
  }
  return best?.guide ?? WORKSPACE_FALLBACK_GUIDE;
}

/** Four Wild Workers on the dashboard, each with a real example of help. */
export const DASHBOARD_CREW: readonly StarwoodGuideContent[] = [
  {
    worker: "dub",
    label: "Learning guide",
    line: "I turn your standard into small practice steps and keep the next step visible.",
    example: "Example: a new refund process becomes a short lesson, one drill and a real task your team can try today.",
    action: { label: "Open programs", to: "/programs" },
  },
  {
    worker: "gauge",
    label: "Baseline guide",
    line: "I hold the fixed start. Every learner takes the same check before practice begins.",
    example: "Example: before day one, a new team records the same three applied tasks. Later growth is measured from that point.",
    action: { label: "Record a baseline", to: "/pretest" },
  },
  {
    worker: "verifier",
    label: "Proof guide",
    line: "I assemble the evidence packet and hold it for two different approvers.",
    example: "Example: when a team lead and a second reviewer sign, I date the scorecard and issue a verification ID anyone can check.",
    action: { label: "See scorecards", to: "/scorecards" },
  },
  {
    worker: "handy",
    label: "Customer guide",
    line: "I keep customer requests moving and make sure the next follow-up is never forgotten.",
    example: "Example: a customer asks for an order update. I draft the reply from the approved record and a named person sends it.",
  },
];

export const PUBLIC_GUIDES = {
  auth: {
    worker: "dub",
    label: "Your learning guide",
    line: "Bring your team's real work. I will turn it into a small first step you can measure.",
    example: "Example: a new refund process becomes one short lesson, one practice drill and a dated scorecard your team can check.",
    action: { label: "Try the guest walkthrough", to: "/guest" },
  },
  verify: {
    worker: "verifier",
    label: "Proof guide",
    line: "I check the sealed record against its fingerprint and show you what is true.",
    example: "Example: paste the code from a team's scorecard. I confirm the date, the baseline and the measured result, and I never show learner details.",
  },
  notFound: {
    worker: "doer",
    label: "Route guide",
    line: "This trail ends here. I know every road in the forest, so let me send you back.",
    example: "Example: a mistyped scorecard link becomes a quick check on the verify page instead of a dead end.",
    action: { label: "Open the verify page", to: "/verify" },
  },
  guest: {
    worker: "weaver",
    label: "Guest guide",
    line: "I drew this sample workspace so you can see how people, practice and proof fit together.",
    example: "Example: open the Scorecards tab and I show how a dated record looks before you create a company account.",
    action: { label: "Create your workspace", to: "/auth" },
  },
} as const satisfies Record<string, StarwoodGuideContent>;

export type PublicGuideKey = keyof typeof PUBLIC_GUIDES;

/** The public showcase has no backend console routes. */
export function isBackendConsolePath(_pathname: string): boolean {
  return false;
}
