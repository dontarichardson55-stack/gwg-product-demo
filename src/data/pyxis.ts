/**
 * Pyxis — World of Workers public story.
 *
 * One source for the landing page, the Wild Workers page and the shared story
 * sections. Character names, roles and jobs still come from proofCrew.tsx,
 * workerWorlds.ts, gwgWorkforceCharacters.ts and wildworkSuite.ts so the
 * public story cannot drift from the product.
 */
import type { ProofCrewName, WildworkerName } from "../components/gwg/proofCrew";

export const PYXIS = {
  /** The platform name. */
  name: "Pyxis",
  /** The characters' collective name. */
  crew: "Wild Workers",
  /** One character. */
  worker: "Wild Worker",
  /** Lockup subline under the wordmark. */
  sub: "World of Workers",
  /** Tagline used in titles and the footer. */
  line: "The competitive advantage now is how well your people and agents work together.",
} as const;

export type PyxisHero = {
  eyebrow: string;
  title: string;
  lead: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  trust: readonly string[];
};

/** Hero copy for both public pages. The world banner sits behind the words. */
export const PYXIS_HERO: Record<"landing" | "workers", PyxisHero> = {
  landing: {
    eyebrow: "Pyxis · World of Workers",
    title: "The competitive advantage now is how well your people and agents work together.",
    lead: "Pyxis helps your agents and employees communicate and complete tasks — with approval — so work keeps moving without stoppage. We take on the cost of human coordination and workforce development, and make your people and your whole company more productive.",
    primary: { label: "Request a demo", href: "#demo" },
    secondary: { label: "Meet the Wild Workers", href: "/wild-workers" },
    trust: ["A named person approves every task", "Your standards stay the source"],
  },
  workers: {
    eyebrow: "The Wild Workers",
    title: "Every team gets a Wild Worker.",
    lead: "Ten department workers and fourteen suite specialists. Each one has a real job, a name your team can make its own and one rule it never breaks: draft the work, then let a person approve and sign.",
    primary: { label: "Request a demo", href: "#demo" },
    secondary: { label: "See one at work", href: "#at-work" },
    trust: ["A named person approves", "No Wild Worker can sign"],
  },
};

/** The six Wild Workers featured on the public pages: the crew on the banner. */
export const FEATURED_CAST: readonly {
  id: ProofCrewName;
  label: string;
}[] = [
  { id: "dub", label: "Learning" },
  { id: "gapz", label: "People" },
  { id: "doer", label: "Operations" },
  { id: "stan", label: "Legal" },
  { id: "tally", label: "Finance" },
  { id: "scout", label: "Marketing" },
];

/** Story captions placed in the world beside the featured Wild Workers. */
export type WorldCaption = {
  id: ProofCrewName;
  /** Short line that explains the job while the character acts it out. */
  text: string;
  /** Caption anchor in the 1600 x 860 banner viewBox. */
  x: number;
  y: number;
  /** words on one line before wrapping; kept short for the scene. */
  side: "left" | "right";
};

export const LANDING_WORLD_CAPTIONS: readonly WorldCaption[] = [
  { id: "stan", text: "Clause checks the clause before anyone signs.", x: 520, y: 738, side: "left" },
  { id: "doer", text: "Dispatch carries the handoff to the next owner.", x: 1000, y: 456, side: "left" },
  { id: "dub", text: "Tutor turns your standard into today's lesson.", x: 1068, y: 516, side: "left" },
  { id: "tally", text: "Ledger ties every number to its record.", x: 1238, y: 558, side: "left" },
  { id: "gapz", text: "Harbor welcomes every new starter.", x: 1396, y: 600, side: "left" },
];

export const WORKERS_WORLD_CAPTIONS: readonly WorldCaption[] = [
  { id: "stan", text: "Clause reads the contract against your playbook.", x: 520, y: 738, side: "left" },
  { id: "doer", text: "Dispatch moves the request to the next owner.", x: 1000, y: 456, side: "left" },
  { id: "dub", text: "Tutor builds the lesson from your own standard.", x: 1068, y: 516, side: "left" },
  { id: "tally", text: "Ledger follows the invoice to its owner.", x: 1238, y: 558, side: "left" },
  { id: "gapz", text: "Harbor answers people's questions and cites the source.", x: 1396, y: 600, side: "left" },
];

/** "Pyxis for" persona chooser, shown under the hero on both pages. */
export type PyxisForTab = {
  id: "you" | "team" | "company";
  label: string;
  heading: string;
  body: string;
  cta: { label: string; href: string };
  /** Small card lines beside the copy. */
  points: readonly string[];
};

export const PYXIS_FOR: readonly PyxisForTab[] = [
  {
    id: "you",
    label: "You",
    heading: "One Wild Worker, ready before you sit down.",
    body: "Hand it your standards, your templates and the way you write. It greets a new starter, marks up a contract or clears a queue, and leaves every call to you.",
    cta: { label: "Personalize your worker", href: "/my-workers" },
    points: ["Keeps your standards close", "Drafts in your voice", "Hands the choice back to you"],
  },
  {
    id: "team",
    label: "Your Team",
    heading: "One team room for people and Wild Workers.",
    body: "Share requests and handoffs in one place. Every answer points to the source behind it, and every handoff carries a named owner.",
    cta: { label: "See how teams work", href: "#team" },
    points: ["One room for people and their Wild Workers", "A named owner on every handoff", "Every answer shows its source"],
  },
  {
    id: "company",
    label: "Your Company",
    heading: "Your standards, at work across every team.",
    body: "Routines that work in one team can run in the next. Build your own tools and learning on the same foundation, inside your rules.",
    cta: { label: "Explore build options", href: "#build" },
    points: ["Isolated company spaces", "Automation with clear limits", "One dated record"],
  },
];

/** At-work section framing (the tab stage itself lives in WildworkSpotlight). */
export const AT_WORK = {
  eyebrow: "Pyxis for you",
  title: "Your Wild Worker has the work ready before you start.",
  lead: "Hand it a standard, a template or the way you write, and it picks up the job from there: onboarding a new starter, marking up a contract or drafting the note you would have written.",
  label: "Wild Workers at work · pick a worker",
  foot: "Every Wild Worker works across onboarding, training, continuous learning, workflow and compliance. A named person still decides.",
  othersLabel: "Also in the Wild Workers",
  moreLabel: "Meet all 24 Wild Workers",
} as const;

/** Short story lines with a small face at the start. Illustrative. */
export const STORY_LINES: readonly {
  worker: ProofCrewName;
  before: string;
  who: string;
  after: string;
}[] = [
  {
    worker: "gapz",
    before: "New starters ask the same twelve questions.",
    who: "Harbor",
    after: "answers each one from the policy source and routes the rest to the right owner.",
  },
  {
    worker: "dub",
    before: "Every site taught the quality check its own way.",
    who: "Tutor",
    after: "turned one written standard into a path each person can follow.",
  },
  {
    worker: "doer",
    before: "Turning a request into a handoff took four emails.",
    who: "Dispatch",
    after: "moves it to the next owner and confirms it arrived.",
  },
  {
    worker: "stan",
    before: "A forty-page contract used to wait for a free afternoon.",
    who: "Clause",
    after: "reads it against your playbook and flags the one clause that needs a person.",
  },
];

export const STORY_NOTE =
  "Illustrative examples. Your Wild Workers work from your own standards, tools and records.";

/** Routines band: "Describe a job once..." */
export type RoutineGroup = {
  id: string;
  label: string;
  tone: "gold" | "teal" | "coral" | "plum";
  icon: "users" | "book" | "route" | "shield" | "spark" | "ledger";
  items: readonly string[];
};

export const ROUTINES = {
  eyebrow: "Routines",
  title: "Describe a job once, and your Wild Worker runs it on a schedule.",
  lead: "A routine is a short written instruction with a time and an owner. Your Wild Worker picks it up every morning, every Monday or the moment a request lands, drafts what is needed and marks anything that needs a person. A named person approves before anything goes out.",
  cta: { label: "Meet the Wild Workers", href: "/wild-workers" },
  groups: [
    {
      id: "people",
      label: "People",
      tone: "plum",
      icon: "users",
      items: [
        "Welcome Monday's new starters",
        "Answer a policy question with its source",
        "Chase the onboarding steps still open",
      ],
    },
    {
      id: "learning",
      label: "Learning",
      tone: "gold",
      icon: "book",
      items: [
        "Build the next lesson from your standard",
        "Nudge the reviews due this week",
        "Prep a hint for every stalled learner",
      ],
    },
    {
      id: "operations",
      label: "Operations",
      tone: "teal",
      icon: "route",
      items: [
        "Triage the morning work queue",
        "Route a handoff to the next owner",
        "Summarize a contract before signature",
      ],
    },
    {
      id: "proof",
      label: "Proof",
      tone: "coral",
      icon: "shield",
      items: [
        "Prepare the month-end close checklist",
        "Assemble the evidence pack for review",
        "Flag work that needs a person today",
      ],
    },
  ] satisfies readonly RoutineGroup[],
  note: "Illustrative routines. Each one runs inside your rules and waits for a person to approve.",
} as const;

/** Teams section: three moments shared by teammates and Wild Workers in one room. */
export type TeamPerson = {
  name: string;
  role: string;
  look: "maya" | "sam" | "priya" | "patel";
};

export const TEAM = {
  eyebrow: "With your team",
  title: "Wild Workers work with teams.",
  lead: "Your Wild Worker is part of the room. Teammates ask it things, hand work to it and write down how the team does things. Every answer points to its source, and every handoff has a name on it.",
  moments: [
    {
      id: "ask",
      tab: "Ask in the thread",
      worker: "gapz" as ProofCrewName,
      workerName: "Harbor",
      title: "Ask in the thread, get the source.",
      body: "Drop your Wild Worker into a team thread or an email. Teammates ask about a policy, a project or a handover, and the answer comes back with the exact line it came from.",
      people: [
        { name: "Sam", role: "New starter", look: "sam" },
        { name: "Maya", role: "People partner", look: "maya" },
      ],
      quotes: ["How much leave do I get?", "20 days + public holidays.", "Welcome aboard, Sam!"],
      lines: [
        { from: "person", who: "Sam", text: "How much leave can I take in my first year?" },
        {
          from: "worker",
          who: "Harbor",
          text: "20 days plus public holidays. I have linked the policy section and added it to your first-week path.",
          chip: "Source: People policy · §3.2",
        },
        { from: "person", who: "Maya", text: "Thanks, Harbor. Sam, ping me if anything is unclear." },
      ],
      outcome: "Harbor drafts and cites the policy. Maya stays the person Sam talks to.",
    },
    {
      id: "handoff",
      tab: "Hand off work",
      worker: "doer" as ProofCrewName,
      workerName: "Dispatch",
      title: "Hand off work without losing the thread.",
      body: "A request posted in the room becomes a handoff with one named owner, a due date and the record attached. Nobody has to ask who has it now.",
      people: [
        { name: "Priya", role: "Operations lead", look: "priya" },
        { name: "R. Patel", role: "Finance", look: "patel" },
      ],
      quotes: ["Who can take Northwind?", "R. Patel has it. Due Thursday.", "On it. Before lunch."],
      lines: [
        { from: "person", who: "Priya", text: "Northwind's invoice query is ready for finance. Can someone take it today?" },
        {
          from: "worker",
          who: "Dispatch",
          text: "Handoff sent to R. Patel with the invoice and the email trail attached. Due Thursday.",
          chip: "Owner: R. Patel · Due Thursday",
        },
        { from: "person", who: "R. Patel", text: "Got it. I will send the correction before lunch." },
      ],
      outcome: "One owner, one due date, one record. The request does not fall between two inboxes.",
    },
    {
      id: "standard",
      tab: "Write the team's rules",
      worker: "dub" as ProofCrewName,
      workerName: "Tutor",
      title: "Write the team's rules down once.",
      body: "When your team writes a rule for how it works, every Wild Worker in the room picks it up and links back to it. Each rule carries a name and a version, so you always know which one was used.",
      people: [
        { name: "Maya", role: "People partner", look: "maya" },
        { name: "Priya", role: "Operations lead", look: "priya" },
      ],
      quotes: ["Make 'next step' a rule?", "Done. Every update, three parts.", "Dispatch, use it too."],
      lines: [
        { from: "person", who: "Maya", text: "Our updates keep missing the next step. Can we make that a rule?" },
        {
          from: "worker",
          who: "Tutor",
          text: "Done. Every update now starts with what changed, why it matters and the next step. I linked the rule to each draft.",
          chip: "Team rule · Quality check v4.2",
        },
        { from: "person", who: "Priya", text: "Dispatch, use the same rule for our ops handover notes." },
        {
          from: "worker",
          who: "Dispatch",
          workerId: "doer" as ProofCrewName,
          text: "On it. The next handoff will follow the same shape.",
          chip: "Rule carried across the room",
        },
      ],
      outcome: "The team writes the rule once. Every Wild Worker in the room follows it and shows where it came from.",
    },
  ],
  closing: "Your team sets the standard. Wild Workers follow it, quote it and show their working, so a good answer on Monday is still the answer on Friday.",
  note: "Illustrative view. These are example conversations, not live workspace records.",
} as const;

/** Outcomes band: what changes when every team has a Wild Worker. */
export const OUTCOMES = {
  eyebrow: "For your company",
  title: "One crew, working to your standard, across the whole company.",
  lead: "Every stalled handoff and repeated question costs the company time and money. With a Wild Worker in every team, your human and AI workforce move work together: routines that work in one place run in the next, and every answer points back to the standard behind it.",
  cta: { label: "Request a demo", href: "#demo" },
  note: "Illustrative outcomes, not customer stories.",
  items: [
    {
      tag: "Onboarding",
      worker: "gapz" as ProofCrewName,
      title: "A clear first week, signed by a person.",
      body: "A new starter gets a path built from your own standards, policy answers tied to their source, and every step signed by a named person.",
    },
    {
      tag: "Shared services",
      worker: "doer" as ProofCrewName,
      title: "Every request reaches the right owner.",
      body: "Work reaches the right department with a named next owner. Managers see what is waiting, what is moving and what is done.",
    },
    {
      tag: "Compliance",
      worker: "stan" as ProofCrewName,
      title: "One dated record you can show.",
      body: "Every standard, evidence item and signature stays linked in one dated record your company owns and can export for review.",
    },
  ],
} as const;

/** Model-neutral strip. */
export const MODEL_NEUTRAL = {
  title: "And because AI improves all the time, Pyxis is model neutral.",
  lead: "Your Wild Worker always uses the right intelligence for the job at hand, inside the rules your company sets.",
  chips: ["Right intelligence for each job", "Your rules stay on top", "No lock-in to one model"],
} as const;

/** Dark trust band. */
export const TRUST = {
  eyebrow: "Trust and proof",
  title: "Built to earn your company's trust.",
  lead: "Giving an AI coworker access to your business data is a big ask.",
  cards: [
    {
      title: "Your data stays yours",
      body: "Each company gets its own isolated space. One company's data never informs another's, and your standards stay yours.",
    },
    {
      title: "People approve every change",
      body: "Automation may draft and prepare. A named person approves, and a named reviewer signs. No Wild Worker can sign.",
    },
    {
      title: "See exactly how work is recorded",
      body: "Every step keeps a dated record with the standard, the evidence and the signature. Export it when your reviewers ask.",
    },
    {
      title: "You set the rules",
      body: "Roles and access stay inside your company. Limits on automation and a dated activity record keep every action in view.",
    },
  ],
  rule: "Draft. Approve. Sign. Every step leaves a dated record.",
  note: "Pyxis supports your evidence process. It does not replace your compliance obligations.",
} as const;

/** The full crew roster, shown on the Wild Workers page. */
export const CREW_ROSTER = {
  eyebrow: "The whole crew",
  title: "Meet all 24 Wild Workers.",
  lead: "Ten department workers for the teams that run the company, and fourteen suite specialists for the platform that keeps learning, work and proof in step. Pick a department worker, then make its name, look and voice yours. The job stays fixed.",
  realmTitle: "Department workers",
  realmNote: "Ten departments. Ten Wild Workers. Each one personalizable: change the name, look and voice. The job stays fixed.",
  suiteTitle: "Suite specialists",
  suiteNote: "Fourteen Pyxis-owned guides for the learning engine, the work engine, proof and the build layer. Their look is fixed.",
  primary: { label: "Personalize your worker", href: "/my-workers" },
  secondary: { label: "Open the Workforce Map", href: "/workforce-map" },
} as const;

/** Shared demo band copy. */
export const DEMO = {
  eyebrow: "Request a demo",
  title: "Bring one role.",
  accent: "Extend across teams.",
  lead: "Tell us the role family and the standard that matters most.",
} as const;

/** Guest preview band copy. */
export const GUEST = {
  eyebrow: "Guest preview",
  title: "See the work",
  accent: "before you sign in.",
  fine: "No account needed · No customer records · No credentials or configuration shown",
} as const;

/* --------------------------------------------------------------------------
   Landing (short form): the three pillars at work, why Pyxis, the stack
   and trust. Everything here is written for the landing only; the longer
   story for /wild-workers keeps its own data above.
   -------------------------------------------------------------------------- */

export type PillarExample = {
  id: "workforce" | "workflow" | "compliance";
  n: string;
  pillar: string;
  worker: "dub" | "doer" | "steward";
  workerName: string;
  workerNote: string;
  useCase: string;
  sceneTitle: string;
  sceneNote: string;
  title: string;
  body: string;
  result: string;
};

/** The landing pillar section: one Wild Worker finishing a real task per pillar. */
export const PILLARS_STORY = {
  eyebrow: "Three pillars · Three Wild Workers at work",
  title: "Your Wild Worker has the work ready before you start.",
  lead: "Every Wild Worker works across all three pillars. Pick a pillar to see one finish a real task.",
  complianceLine:
    "Compliance is built in on every task: Steward keeps one dated record, and a named reviewer signs it.",
} as const;

export const PILLAR_EXAMPLES: readonly PillarExample[] = [
  {
    id: "workforce",
    n: "01",
    pillar: "Workforce development",
    worker: "dub",
    workerName: "Tutor",
    workerNote: "Learning · Department worker",
    useCase: "Training",
    sceneTitle: "Tutor builds a learning path",
    sceneNote: "From the written standard to a scored drill and a named review.",
    title: "Tutor turns your standard into today's lesson.",
    body: "Tutor reads your written standard and builds a short briefing and a scored drill from it. Every step keeps its source, then a named reviewer signs the path before it goes out.",
    result: "A lesson path, a scored drill and a reviewer's signature.",
  },
  {
    id: "workflow",
    n: "02",
    pillar: "Department workflow",
    worker: "doer",
    workerName: "Dispatch",
    workerNote: "Operations · Department worker",
    useCase: "Handoffs",
    sceneTitle: "Dispatch hands work to the next owner",
    sceneNote: "From the first request to a confirmed handoff.",
    title: "Dispatch hands the work to the next owner.",
    body: "Dispatch picks up a request, answers it from your approved source or packs the handoff for the next team. One shared thread follows the work until the next owner confirms.",
    result: "Every request reaches the right owner, with the thread attached.",
  },
  {
    id: "compliance",
    n: "03",
    pillar: "Compliance",
    worker: "steward",
    workerName: "Steward",
    workerNote: "Controls · Suite specialist",
    useCase: "Evidence",
    sceneTitle: "Steward finishes the evidence pack",
    sceneNote: "One task, from written standard to named signature and date.",
    title: "Steward finishes the evidence pack.",
    body: "Steward checks the task against the standard, gathers the evidence and takes it to a named reviewer to sign and date. Automation can draft; it cannot sign.",
    result: "One dated record your company owns and can show.",
  },
];

/** Landing: why Pyxis is different from personal assistants, learning platforms and agent builders. */
export const LANDING_WHY = {
  eyebrow: "Why Pyxis",
  title: "Built for the whole company, not one calendar.",
  lead: "Three things set Pyxis apart.",
  cards: [
    {
      tag: "People + agents",
      title: "More than a personal assistant",
      body: "Personal assistants help one person get ahead of their day. Pyxis puts a Wild Worker beside each person and agent, so the whole team moves together.",
    },
    {
      tag: "The cost we attack",
      title: "We cut the cost of coordination",
      body: "We take on the cost of human coordination and workforce development. Every person gets more done, and so does the whole company, across your human and AI workforce.",
    },
    {
      tag: "Proof, not promises",
      title: "Your standard, signed by a person",
      body: "Learning platforms track completion. Agent builders automate tasks. Pyxis ties every task to your standard, a named approver and a dated record. Automation can draft; it cannot sign.",
    },
  ],
  results: [
    "A clear first week, signed by a person",
    "Every request reaches the right owner",
    "One dated record you can show",
  ],
  note: "Model neutral by design: the right AI for each job, inside your rules.",
} as const;

/** Landing: one compact band for the platform and the build layer. */
export const LANDING_STACK = {
  eyebrow: "The platform · Build on Pyxis",
  title: "Use the platform. Build on it.",
  lead: "Twenty-four Wild Workers cover onboarding, training, workflow and compliance. Build your own agents, bots, curriculum and LMS on the same foundation, or plug in what your team builds elsewhere.",
  items: [
    {
      title: "Ready Wild Workers",
      body: "Ten department workers and fourteen suite specialists, ready on day one.",
    },
    {
      title: "Build your own",
      body: "Your agents, bots, curriculum and LMS, inside your rules.",
    },
    {
      title: "One foundation",
      body: "One purpose · Two engines · One record: draft, approve, sign.",
    },
  ],
  links: [
    { label: "Browse the catalog", href: "/agent-catalog.html" },
    {
      label: "Build layer details",
      href: "/agent-catalog.html#12-build-layer-what-customers-add-on-top",
    },
  ],
} as const;

/** Landing: compact trust cards. The rule and the note come from TRUST. */
export const LANDING_TRUST = {
  cards: [
    {
      title: "Your data stays yours",
      body: "Each company gets its own isolated space. Your standards stay yours.",
    },
    {
      title: "People approve every change",
      body: "Automation may draft and prepare. A named person approves, and a named reviewer signs.",
    },
    {
      title: "You set the rules",
      body: "Roles, access and automation limits stay inside your company, with a dated activity record.",
    },
  ],
} as const;

/** Footer link columns. */
export const FOOTER_LINKS: readonly {
  label: string;
  href: string;
  /** true when href is an in-page anchor on the landing page */
  anchor?: boolean;
}[] = [
  { label: "The Wild Workers", href: "/wild-workers" },
  { label: "Platform", href: "#platform", anchor: true },
  { label: "Build", href: "#build", anchor: true },
  { label: "Trust", href: "#governance", anchor: true },
  { label: "My Workers", href: "/my-workers" },
  { label: "Workforce Map", href: "/workforce-map" },
  { label: "Guest preview", href: "/guest" },
];

/** Characters that appear as small faces in the footer. */
export const FOOTER_FACES: readonly WildworkerName[] = [
  "dub",
  "gapz",
  "doer",
  "stan",
  "tally",
  "scout",
];
