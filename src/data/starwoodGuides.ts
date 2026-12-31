import type { WildworkerName } from "../components/gwg/proofCrew";

/**
 * Wild Worker guides for the signed-in platform, owner operations console,
 * backend consoles and public entry pages. Every entry names one of the 24
 * Wild Workers, says what that character does, and gives one concrete example
 * of the character helping a person finish real work.
 *
 * Names, roles and portraits come from the shared character data. This file
 * holds only the guide words, so every surface stays on the same cast.
 */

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

/** Guides on the signed-in workspace routes. Longest matching path wins. */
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
    path: "/team/skills",
    guide: {
      worker: "signal",
      label: "Skills gap guide",
      line: "I read recorded work to find repeated rework, stalled handoffs and the next training priority.",
      example: "Example: three failed access requests in one team point me to a short Trace refresher before the next audit.",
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
    path: "/ai-coach",
    guide: {
      worker: "sage",
      label: "Coaching guide",
      line: "I give one hint or one good question at the hard step. I never hand over the final answer.",
      example: "Example: on a policy question, I point to the approved paragraph and ask what the reviewer must check first. I do not sign the record.",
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
    path: "/content",
    guide: {
      worker: "forge",
      label: "Studio guide",
      line: "I turn your written standard into practice, with every source line attached.",
      example: "Example: a twelve-page procedure becomes a short lesson and two applied drills. Your expert approves the draft before anyone is assigned.",
    },
  },
  {
    path: "/studio",
    guide: {
      worker: "forge",
      label: "Studio guide",
      line: "I turn your written standard into a lesson, a drill and a team task.",
      example: "Example: a twelve-page procedure becomes a six-minute lesson with two practice checks. Your expert approves the draft before release.",
    },
  },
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
    path: "/manager",
    guide: {
      worker: "signal",
      label: "Team signal guide",
      line: "I show the recorded work signals for your team, including what is missing.",
      example: "Example: one team has three overdue reviews. I flag the listed gap and leave a blank source as unavailable, not zero.",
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
    path: "/admin/governance",
    guide: {
      worker: "sig",
      label: "Vendor guide",
      line: "I check the evidence a vendor review needs and name each gap before a person signs.",
      example: "Example: a vendor file is missing its security review. I list the gap, the named owner and the due date; I never sign, pay or send on my own.",
    },
  },
  {
    path: "/admin/compliance",
    guide: {
      worker: "stan",
      label: "Evidence guide",
      line: "I line up your policies and recorded evidence so a reviewer can follow each claim.",
      example: "Example: before a customer audit, I link each access review to its dated record and mark the missing control as unknown.",
    },
  },
  {
    path: "/admin/ops",
    guide: {
      worker: "proofer",
      label: "Access guide",
      line: "I check access at the door. Customer workspace admin and platform operations stay separate.",
      example: "Example: a customer company admin opens /admin and sees customer administration only; the platform operations console stays closed until Pyxis grants access.",
    },
  },
  {
    path: "/admin/mcp",
    guide: {
      worker: "bridge",
      label: "Interface guide",
      line: "I open only documented interfaces and keep every record tied to a verified ID.",
      example: "Example: a connected tool reads one approved catalog entry and returns a signed record with its verification ID.",
    },
  },
  {
    path: "/admin/starters",
    guide: {
      worker: "companion",
      label: "Flow guide",
      line: "I turn a ready flow into a working starter with a person at the approval step.",
      example: "Example: the service-desk triage starter arrives with one agent, one bot and one human approval. Your admin decides what to enable.",
    },
  },
  {
    path: "/admin/fde",
    guide: {
      worker: "companion",
      label: "Rollout guide",
      line: "I help your team start from approved blocks and guided presets.",
      example: "Example: a team starts from the service-desk preset, then an admin reviews each change before release.",
    },
  },
  {
    path: "/agent-guide",
    guide: {
      worker: "companion",
      label: "Build guide",
      line: "I show how approved blocks, tools and ready flows fit together.",
      example: "Example: a builder picks the curriculum draft flow, adds one approved tool and leaves the human review step in place.",
    },
  },
  {
    path: "/account/security",
    guide: {
      worker: "sentinel",
      label: "Security guide",
      line: "I watch every sign-in and keep company information behind the right role.",
      example: "Example: when an employee enrolls an authenticator, I ask for the six-digit code before any workspace record opens.",
    },
  },
  {
    path: "/auditor",
    guide: {
      worker: "steward",
      label: "Auditor guide",
      line: "I keep auditor access read-only and limited to one company and one end date.",
      example: "Example: an external auditor opens the record, sees dated changes and compliance totals, and finds no learner responses or write controls.",
    },
  },
  {
    path: "/upskilling",
    guide: {
      worker: "forge",
      label: "Practice guide",
      line: "I turn a real task into a short practice sprint that ends in work you can show.",
      example: "Example: a team lead practices a difficult handoff in a ten-minute sprint. A named manager reviews the result and the dated completion record.",
    },
  },
  {
    path: "/practice-studio",
    guide: {
      worker: "forge",
      label: "Practice builder guide",
      line: "I help you write one task, one prompt and one rubric so practice stays fair and private.",
      example: "Example: a manager writes a refund scenario. Private practice shapes the route and stays out of the formal record until an admin approves the draft.",
    },
  },
  {
    path: "/content-intake",
    guide: {
      worker: "forge",
      label: "Intake guide",
      line: "I read your uploaded standard and pull out the steps and checks your experts should review.",
      example: "Example: a twelve-page procedure lands as a draft lesson, two drills and a source list. Nothing goes to learners until an expert approves it.",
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
    path: "/learner",
    guide: {
      worker: "gauge",
      label: "Learner record guide",
      line: "I keep the learner's fixed start, practice and dated evidence in one place, with private notes kept private.",
      example: "Example: a manager opens a learner record and sees the baseline, the later score and the review date, not the learner's private notes.",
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
    path: "/leaderboard",
    guide: {
      worker: "scout",
      label: "Recognition guide",
      line: "I turn measured progress into a little recognition, without ranking people by private notes.",
      example: "Example: a team that finishes its weekly reviews and lifts its measured score appears on the board. Private notes never count.",
    },
  },
  {
    path: "/manager/development",
    guide: {
      worker: "compass",
      label: "Development guide",
      line: "I turn role targets and team gaps into a short development plan people can start this week.",
      example: "Example: two analysts need stronger handoffs. I pick one approved drill for each and show the manager the target it closes.",
    },
  },
  {
    path: "/manager/gaps",
    guide: {
      worker: "signal",
      label: "Gap guide",
      line: "I name the role gap from recorded evidence and leave a missing source as missing.",
      example: "Example: a team has no recorded review for one target. I mark that target missing instead of calling the gap closed.",
    },
  },
  {
    path: "/leader/succession",
    guide: {
      worker: "weaver",
      label: "Readiness guide",
      line: "I show readiness from recorded evidence and name any missing link on the map.",
      example: "Example: a team lead has two completed role targets and one missing reviewer sign-off. I show the gap before a succession review.",
    },
  },
  {
    path: "/leader/marketplace",
    guide: {
      worker: "compass",
      label: "Opportunity guide",
      line: "I match approved role paths to recorded gaps, so a move is based on evidence.",
      example: "Example: an analyst with a completed handoff drill and an open team-lead target appears for the role, with the source record linked.",
    },
  },
  {
    path: "/uat",
    guide: {
      worker: "verifier",
      label: "Verification guide",
      line: "I walk the product promise end to end before real teams depend on it.",
      example: "Example: a test scorecard is recorded, sealed and checked on the public verify page before release.",
    },
  },
  {
    path: "/admin/evidence",
    guide: {
      worker: "steward",
      label: "Evidence controls guide",
      line: "I keep each evidence record dated and tied to a named owner.",
      example: "Example: an evidence flag changes. I show who switched it and when, and the old state stays in the record.",
    },
  },
  {
    path: "/admin/engineering/finops",
    guide: {
      worker: "tally",
      label: "Spend guide",
      line: "I keep three buckets apart: measured, estimated and unknown. Unknown is never zero.",
      example: "Example: a model with no price record stays in the unknown bucket, while measured spend sits beside it on its own line.",
    },
  },
  {
    path: "/admin/engineering/mli",
    guide: {
      worker: "verifier",
      label: "Manifest guide",
      line: "I compare the recorded manifest with the files and hold any change for a fresh approval.",
      example: "Example: one golden test file changes. I show the hash difference and block the run until a different reviewer approves the new manifest.",
    },
  },
  {
    path: "/admin/engineering/deployment-delivery",
    guide: {
      worker: "doer",
      label: "Delivery guide",
      line: "I move each deployment request from scoping to day-one baseline and day-30 readout.",
      example: "Example: a new request arrives with forty seats. I set the scoping date, then remind the team to record the baseline before day one.",
    },
  },
  {
    path: "/admin/engineering/pipeline",
    guide: {
      worker: "coach",
      label: "Pipeline guide",
      line: "I keep the prove-it pilot honest: a real range, stored facts and no invented precision.",
      example: "Example: a prospect with no recorded range shows as unknown in the forecast instead of a made-up amount.",
    },
  },
  {
    path: "/admin/engineering/compliance",
    guide: {
      worker: "stan",
      label: "Control guide",
      line: "I line up the eight platform controls with dated evidence and name what is unmeasured.",
      example: "Example: a control with no current measurement stays unknown, not passing, until its evidence is recorded and reviewed.",
    },
  },
  {
    path: "/admin/engineering/notifications",
    guide: {
      worker: "doer",
      label: "Routing guide",
      line: "I route staff alerts to the right queue and record every acknowledgement.",
      example: "Example: one incident notice reaches a staff inbox once. An acknowledgement closes that notice without sending a broadcast.",
    },
  },
  {
    path: "/admin/engineering/reliability",
    guide: {
      worker: "sentinel",
      label: "Watch guide",
      line: "I watch the dead-man sentinel and two-window checks. Empty signals stay unknown, not healthy.",
      example: "Example: a scheduled watchdog pass is late. I record the missed window as degraded and name the cron that did not run.",
    },
  },
  {
    path: "/admin/engineering/platform",
    guide: {
      worker: "sentinel",
      label: "Security guide",
      line: "I watch security events and keep containment reversible. Silence is never approval.",
      example: "Example: an event triggers a reversible platform flag. A named reviewer approves the reversal path, and the decision is written to the trail.",
    },
  },
  {
    path: "/admin/engineering",
    guide: {
      worker: "companion",
      label: "Engineering guide",
      line: "I help the engineering team turn lessons into advisory context, while a person keeps the authority.",
      example: "Example: a lesson from a failed deploy appears in the next review. It can inform the reviewer; it cannot approve or run the change.",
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

/** True for the platform backend console routes that use the calm guide rail. */
export function isBackendConsolePath(pathname: string): boolean {
  const clean = pathname.split("?")[0].replace(/\/+$/, "") || "/";
  return clean === "/admin/engineering" || clean.startsWith("/admin/engineering/");
}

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

export type OwnerGuideTab =
  | "overview"
  | "companies"
  | "admissions"
  | "billing"
  | "bots"
  | "services"
  | "staff"
  | "approvals"
  | "audit"
  | "config";

/** Per-tab Wild Worker guides for the night owner operations console. */
export const OWNER_TAB_GUIDES: Readonly<Record<OwnerGuideTab, StarwoodGuideContent>> = {
  overview: {
    worker: "sentinel",
    label: "Watch guide",
    line: "I watch security events and keep every worker on task. An empty log is unknown, not an all-clear.",
    example: "Example: when the Security Ops run shows no events, I mark health unknown until real samples arrive.",
    action: { label: "Inspect services & jobs", to: "/owner?tab=services" },
  },
  companies: {
    worker: "steward",
    label: "Company records guide",
    line: "I keep each company's people, services and records in their own space.",
    example: "Example: opening a customer shows its members and active services. Pyxis staff identities never mix into the customer roster.",
  },
  admissions: {
    worker: "gapz",
    label: "Welcome guide",
    line: "I move each signup request to the right queue with its date and owner.",
    example: "Example: a forty-seat request arrives with the company name and contact. I hold it in the signup queue until a named reviewer decides.",
  },
  billing: {
    worker: "tally",
    label: "Finance guide",
    line: "I keep contracted value, reported receipts and unknown records in separate rows.",
    example: "Example: a customer with no recorded contract shows as Billing unknown, not $0.",
  },
  bots: {
    worker: "companion",
    label: "Companion guide",
    line: "I build only from approved blocks, ready flows and twelve companion bots. I read or draft; a person approves.",
    example: "Example: a service-desk triage bot drafts a plan from its approved flow. Dispatch carries the handoff and a named person closes it.",
  },
  services: {
    worker: "meter",
    label: "Operations guide",
    line: "I read recorded job evidence and return the same verdict every time. A missing source is unavailable, never zero.",
    example: "Example: three jobs with no recorded result appear under Operational attention instead of a green check.",
  },
  staff: {
    worker: "steward",
    label: "Controls guide",
    line: "I keep staff roles and approval authority explicit and dated.",
    example: "Example: a Senior Engineer can propose a platform change; a different eligible reviewer must approve it.",
  },
  approvals: {
    worker: "verifier",
    label: "Approval guide",
    line: "I hold each critical request for a different eligible approver and record the reason.",
    example: "Example: the owner requests a password change. The owner sends the request; another eligible Pyxis reviewer must approve it.",
  },
  audit: {
    worker: "steward",
    label: "Record guide",
    line: "I keep the decision trail append-only, with old and new values on every row.",
    example: "Example: a containment flag changes at 14:02. The trail shows who approved it, the old value and the new value.",
  },
  config: {
    worker: "companion",
    label: "Version guide",
    line: "I keep prompt and config versions side by side so a change never erases its history.",
    example: "Example: editing the triage prompt creates a new version. The old wording and its approval stay on record.",
  },
};

export const OWNER_FALLBACK_GUIDE: StarwoodGuideContent = {
  worker: "steward",
  label: "Operations guide",
  line: "I keep every owner action tied to a named person and a dated record.",
  example: "Example: a critical change waits for a different eligible reviewer before it can be applied.",
};

export function ownerGuideFor(tab: OwnerGuideTab): StarwoodGuideContent {
  return OWNER_TAB_GUIDES[tab] ?? OWNER_FALLBACK_GUIDE;
}

/** Guides on the public entry pages, guest portal and owner credential pages. */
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
  ownerSignIn: {
    worker: "sentinel",
    label: "Security guide",
    line: "I watch this door. Only the verified owner account can enter the operations console.",
    example: "Example: your password opens both owner views. A critical change, or a password reset, still needs a fresh code sent to the owner inbox.",
  },
  ownerSecurity: {
    worker: "steward",
    label: "Controls guide",
    line: "I hold the two-person rule. One person asks for a change; a different eligible reviewer approves it.",
    example: "Example: a password change waits for another eligible Pyxis reviewer. After approval and a fresh email code, the update revokes other refresh sessions; existing access tokens may stay valid until their normal expiry.",
  },
  ownerNoAccess: {
    worker: "sentinel",
    label: "Access guide",
    line: "I guard this console. Customer-company admins cannot enter, and Pyxis staff need explicit access.",
    example: "Example: a company admin signs in and sees only their own workspace. The owner console stays closed.",
    action: { label: "Return to your workspace", to: "/dashboard" },
  },
  twoFactor: {
    worker: "sentinel",
    label: "Security guide",
    line: "I ask for one more proof before your records open, so a stolen password is not enough.",
    example: "Example: enter the six-digit code from your authenticator app, or one unused recovery code. I never ask for that code by email.",
  },
  accessPaused: {
    worker: "gapz",
    label: "Account guide",
    line: "I keep your record safe while access is paused, so nothing you earned is lost.",
    example: "Example: when an account is deactivated or a company membership reaches its review date, your learner record stays in place until an administrator restores or renews access.",
  },
  workspaceGate: {
    worker: "gapz",
    label: "Workspace guide",
    line: "Welcome. I make the first step into a new company workspace small and clear.",
    example: "Example: enter your company name, or paste your admin's invite code. I open only that company's space; no Pyxis approval step is needed.",
  },
  signInGate: {
    worker: "dub",
    label: "Sign-in guide",
    line: "Sign in and I will take you straight back to the page you wanted.",
    example: "Example: you open a scorecard link while signed out. After sign-in, I return you to that scorecard.",
  },
} as const satisfies Record<string, StarwoodGuideContent>;

export type PublicGuideKey = keyof typeof PUBLIC_GUIDES;
