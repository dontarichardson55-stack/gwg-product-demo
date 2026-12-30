export type NavLink = {
  label: string;
  note?: string;
  href: string;
  external?: boolean;
};

export type NavGroup = {
  id: string;
  label: string;
  links: NavLink[];
  featured: { kicker: string; title: string; body: string; href: string; cta: string };
};

/** The fixed public promise. Both landing pages lead with this sentence. */
export const heroPromise =
  "Workforce development, from onboarding to proof.";

/**
 * The approved competitor contrast. The compare section and the FAQ share this
 * one line so the landing pages, the FAQ and the catalog stay in step.
 */
export const compareLine =
  "Learning platforms track completion. AI agent builders automate tasks. Spreadsheets store evidence by hand. Wild Work Galaxy proves what people can do: your standard, a named expert's signature, no agent can change it.";

export const navGroups: NavGroup[] = [
  {
    id: "platform",
    label: "Platform",
    links: [
      { label: "The platform", note: "Onboarding, training, continuous learning and compliance", href: "#platform" },
      { label: "World of Workers", note: "Wildworkers at work in learning, workflow and compliance", href: "#crew" },
      { label: "Build your own", note: "Build your own agents, bots and LMS on the foundation", href: "#build" },
      { label: "Proof loop", note: "Onboarding, fitted practice and signed proof", href: "#proof" },
      { label: "Controls and evidence", note: "Policy, access and signed records", href: "#governance" },
      { label: "Request a demo", note: "Bring one role family", href: "#demo" },
    ],
    featured: {
      kicker: "The platform",
      title: "Use the platform. Build on it.",
      body: "One workforce development platform: onboarding, training, continuous learning and compliance, with Wildworkers inside the work.",
      href: "#platform",
      cta: "See the platform",
    },
  },
  {
    id: "company",
    label: "Company",
    links: [
      { label: "Build on Wild Work Galaxy", note: "Build your own agents, bots and LMS on the foundation", href: "#build" },
      { label: "The platform", note: "Your own LMS, ready agents and signed proof", href: "#platform" },
      { label: "Controls and evidence", note: "Access, privacy and signed records", href: "#governance" },
      { label: "Request a demo", note: "Bring one role family", href: "#demo" },
    ],
    featured: {
      kicker: "For companies",
      title: "Start with one role. Add what you need.",
      body: "Start with tools your team can use on day one, on a foundation that grows with the work.",
      href: "#demo",
      cta: "Request a demo",
    },
  },
  {
    id: "workforce",
    label: "Workforce",
    links: [
      { label: "World of Workers", note: "Wildworkers at work in learning, workflow and compliance", href: "#crew" },
      { label: "My Workers", note: "Name and restyle your own worker", href: "/my-workers" },
      { label: "Workforce Map", note: "A read-only map of people, agents and handoffs", href: "/workforce-map" },
      { label: "Build your own", note: "Build your own agents, bots and LMS on the foundation", href: "#build" },
      { label: "Request a demo", note: "Bring one role family", href: "#demo" },
    ],
    featured: {
      kicker: "The workers",
      title: "Wildworkers at work.",
      body: "See five Wildworkers in action across workforce development, department workflow and compliance. Every Wildworker works across all three.",
      href: "#crew",
      cta: "Meet the workers",
    },
  },
  {
    id: "resources",
    label: "Resources",
    links: [
      { label: "World of Workers", note: "Wildworkers at work in learning, workflow and compliance", href: "#crew" },
      { label: "Build your own", note: "Build your own agents, bots and LMS on the foundation", href: "#build" },
      { label: "Controls and evidence", note: "Access, privacy and signed records", href: "#governance" },
      { label: "Request a demo", note: "Bring one role family", href: "#demo" },
    ],
    featured: {
      kicker: "Start",
      title: "Bring one role.",
      body: "Tell us where training and proof come apart at your company. We will reply to set up a working session around one role family and the real work behind it.",
      href: "#demo",
      cta: "Request a demo",
    },
  },
];

export type WorkforcePillar = {
  id: "wfd" | "wild" | "compliance";
  n: string;
  label: string;
  title: string;
  body: string;
  chips: string[];
};

/** The landing lead: workforce development first, Wildworkers second, compliance third. */
export const workforceStory: {
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  note: string;
  pillars: WorkforcePillar[];
} = {
  eyebrow: "What we do · Workforce development",
  title: "Workforce development,",
  titleAccent: "powered by Wildworkers.",
  lead: "Wild Work Galaxy is a workforce development platform for onboarding, training and continuous learning. Wildworkers are AI teammates inside Wildwork that help departments communicate, complete tasks and keep work moving. Compliance is built in: every step leaves evidence and a named sign-off.",
  note: "Your standards stay the source. Ten realm workers and fourteen suite specialists work on one record, and your company owns it.",
  pillars: [
    {
      id: "wfd",
      n: "01",
      label: "Workforce development",
      title: "Onboarding, training and continuous learning.",
      body: "Start every person on a path built from your standards. Teach the role, practice real work and keep skills current as the work changes.",
      chips: ["Onboarding", "Training", "Continuous learning"],
    },
    {
      id: "wild",
      n: "02",
      label: "Wildworkers",
      title: "AI teammates that keep work moving.",
      body: "Ten realm workers join every department. Twelve suite specialists carry Classroom Studio, ready flows, the Workforce Map and controls. They help teams communicate, hand off work and finish tasks.",
      chips: ["Department communication", "Workflow", "Task completion"],
    },
    {
      id: "compliance",
      n: "03",
      label: "Compliance",
      title: "Evidence built into the record.",
      body: "Policies, approvals and dated, signed records stay linked to the work, ready for review.",
      chips: ["Policy", "Evidence", "Signed records"],
    },
  ],
};

export type WhoPoint = { n: string; title: string; body: string };

export const whoWeAre: {
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  points: WhoPoint[];
  facts: { label: string; value: string }[];
} = {
  eyebrow: "Who we are",
  title: "A proof layer for the work your people do.",
  titleAccent: "Yours to build on.",
  lead:
    "Most learning systems stop at a completion report. Wild Work Galaxy ties learning to real work and produces dated, signed evidence that a person can perform a critical task to your standard.",
  points: [
    {
      n: "01",
      title: "Workforce development infrastructure",
      body: "A fixed start, practice that fits the person and a named reviewer's signature.",
    },
    {
      n: "02",
      title: "A comprehensive suite",
      body: "Two engines, Private Studio, the Classroom, work tools, controls and connections.",
    },
    {
      n: "03",
      title: "A foundation to build on",
      body: "Your systems stay where they are. Wild Work Galaxy adds the proof layer they never had.",
    },
  ],
  facts: [
    { label: "Engines", value: "Two connected" },
    { label: "Record", value: "Company-owned" },
    { label: "Approval", value: "Every change" },
  ],
};

export type BaselineStep = { n: string; title: string; body: string };

/** How each personalized path starts: a baseline check on real work. */
export const baseline: {
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  leadTwo: string;
  steps: BaselineStep[];
  facts: { label: string; value: string }[];
} = {
  eyebrow: "How Wild Work Galaxy starts",
  title: "Every path starts with a baseline.",
  titleAccent: "Then it fits the person.",
  lead:
    "Wild Work Galaxy does not drop people into a fixed course. Each person starts with a short baseline check built from your written standard and real tasks. It shows what they know, where the gaps are and how they learn best.",
  leadTwo:
    "Both are measured against the same standard and work toward the same signed record.",
  steps: [
    {
      n: "01",
      title: "What someone knows",
      body: "Short applied tasks set the fixed start.",
    },
    {
      n: "02",
      title: "How they learn best",
      body: "It notes how the person learns best.",
    },
    {
      n: "03",
      title: "A personal path",
      body: "The next task follows from the gap.",
    },
    {
      n: "04",
      title: "A record of progress",
      body: "Progress is measured from the fixed start.",
    },
  ],
  facts: [
    { label: "Starting point", value: "Fixed before practice" },
    { label: "Path", value: "Built for each person" },
    { label: "Result", value: "Signed against one standard" },
  ],
};

export type Problem = {
  n: string;
  tag: string;
  title: string;
  body: string;
};

/** The practical problems companies use Wild Work Galaxy to solve. */
export const problems: Problem[] = [
  {
    n: "01",
    tag: "Consistency",
    title: "Every site starts the same training from zero.",
    body: "When each site writes its own path, quality drifts and time is wasted. Wild Work Galaxy gives every team the same standard, the same tools and one shared record from day one.",
  },
  {
    n: "02",
    tag: "Relevance",
    title: "Generic content sits far from the work.",
    body: "Off-the-shelf courses rarely match the work your company runs. Wild Work Galaxy builds practice from your written standards, real tasks and approved building blocks, so people practice the work they will actually do.",
  },
  {
    n: "03",
    tag: "Proof",
    title: "Evidence hides in spreadsheets and folders.",
    body: "Certificates and spreadsheets are hard to combine, and harder to trust. Wild Work Galaxy keeps the standard, the evidence, the decision and the signature in one dated record your company owns and can export.",
  },
  {
    n: "04",
    tag: "Visibility",
    title: "Managers cannot see who is ready.",
    body: "When readiness lives in one manager's head, work goes to the wrong person or waits too long. Wild Work Galaxy shows who can perform a task to your standard, with the evidence attached, so managers can assign work with confidence.",
  },
  {
    n: "05",
    tag: "Reuse",
    title: "Good practice stays locked in one team.",
    body: "A good path built for one department should help the next one. Your teams can reuse practice paths, building blocks and tools across sites and roles. A second person approves each one before it is shared.",
  },
  {
    n: "06",
    tag: "Connect",
    title: "Critical systems do not share a record.",
    body: "Wild Work Galaxy connects to the systems you already run: identity, collaboration, work management, service management, HR and data. Approved tasks come in, and approved records go back out to your tools.",
  },
  {
    n: "07",
    tag: "Build",
    title: "Building from zero adds delay and risk.",
    body: "You do not have to start from zero. Wild Work Galaxy supplies the engines, the record and the controls, and your team adds the tools, AI helpers and connections your business needs.",
  },
  {
    n: "08",
    tag: "Control",
    title: "Automation needs limits a company can explain.",
    body: "Wild Work Galaxy keeps automation inside clear limits. Automations can look up approved information or draft, but they cannot publish or sign. A second administrator approves each change, and a named reviewer signs every record.",
  },
];

export type SolutionStep = { n: string; title: string; body: string };
export type SolutionStat = { label: string; value: string; note?: string };
export type SolutionExample = {
  id: string;
  n: string;
  sector: string;
  company: string;
  size: string;
  title: string;
  problem: string;
  built: SolutionStep[];
  stats: SolutionStat[];
  outcome: string;
  tags: string[];
  visual: "classroom" | "paths" | "stack";
};

/**
 * Three illustrative examples of how companies solve a real problem and build
 * in-house on Wild Work Galaxy. Invented records only; these are not customer case studies.
 */
export const solutions: SolutionExample[] = [
  {
    id: "classroom",
    n: "01",
    company: "Multi-site company",
    sector: "Company-wide learning",
    size: "1,200 people · 6 sites",
    title: "From a 42-page standard to a working classroom.",
    problem:
      "A quality standard lived in a long written document on a 24-month recertification cycle. Every site taught it differently, and no manager could show who was ready to sign off a quality check.",
    built: [
      {
        n: "01",
        title: "Own the curriculum",
        body: "The quality team loaded its own written standard and approved decisions into Classroom Studio. From those sources, the team built a briefing video, a short text lesson, a narrated audio rule and an applied drill.",
      },
      {
        n: "02",
        title: "Practice the decision",
        body: "Learners work with the same request pack they see during a quality check. The session moves from briefing to drill to review, and the source stays attached to every line.",
      },
      {
        n: "03",
        title: "Sign the record",
        body: "A named reviewer signs off on the evidence. The fixed start, the signed result and the verification ID all stay in the company's record.",
      },
    ],
    stats: [
      { label: "Fixed start", value: "42", note: "before practice" },
      { label: "Signed measure", value: "96", note: "named reviewer" },
      { label: "Criteria met", value: "12 / 12", note: "standard v4.2" },
    ],
    outcome:
      "One classroom, built in-house from the company's own standard, and a dated record the company owns, exports and can verify.",
    tags: ["Classroom Studio", "Video · text · audio · drill", "Signed record"],
    visual: "classroom",
  },
  {
    id: "sites",
    n: "02",
    company: "Regional company",
    sector: "Multi-site teams",
    size: "800 people · 4 sites",
    title: "One standard, four sites, every shift.",
    problem:
      "Each site wrote its own onboarding for team leads. Good practice never crossed a site boundary, readiness sat in local spreadsheets, and a shift change could reset the standard.",
    built: [
      {
        n: "01",
        title: "One shared library",
        body: "The operations team built a small set of role paths from the written standard and approved building blocks, then shared them with all four sites.",
      },
      {
        n: "02",
        title: "Practice fitted to each person",
        body: "Every team lead starts from a documented baseline. The next task depends on the role, the standard and the evidence that person has produced, not on a fixed module order.",
      },
      {
        n: "03",
        title: "Reviewers approve every change",
        body: "A second administrator approves each new path or edit before it reaches a shift, and a named reviewer signs each learner's record.",
      },
    ],
    stats: [
      { label: "Sites on one standard", value: "4", note: "one shared library" },
      { label: "Shared paths", value: "01", note: "reused across sites" },
      { label: "Approved by a person", value: "100%", note: "no automatic publish" },
    ],
    outcome:
      "A team lead at any site gets the same standard, a path that fits the person and a manager review that takes minutes instead of a spreadsheet hunt.",
    tags: ["Shared practice library", "Role paths", "Manager review"],
    visual: "paths",
  },
  {
    id: "services",
    n: "03",
    company: "Shared-services operations group",
    sector: "Shared services",
    size: "2,400 people · 3 regions",
    title: "A proof layer on top of the systems they already run.",
    problem:
      "The learning platform tracked assignments and completion. HR held the roles. The work itself ran in service tools. None of them produced a signed record of who could perform a critical task, and no one wanted another system to replace them.",
    built: [
      {
        n: "01",
        title: "Keep the stack",
        body: "The existing learning platform, HR system and service tools stayed in place. Wild Work Galaxy connected alongside them and used the company's own identity and sign-in.",
      },
      {
        n: "02",
        title: "Turn real work into practice",
        body: "Approved work tasks and written standards became practice drafts with their source attached. A person reviewed and approved every draft before it reached a learner.",
      },
      {
        n: "03",
        title: "Build in-house on Wild Work Galaxy",
        body: "The company's engineers connected their own tools and AI helpers, brought approved Wild Work Galaxy records into their systems and built two internal review screens on the same proof rules.",
      },
    ],
    stats: [
      { label: "Existing systems", value: "Kept", note: "learning · HR · service" },
      { label: "Company-owned record", value: "01", note: "exportable, verifiable" },
      { label: "Automation limits", value: "Set", note: "draft or look up only" },
    ],
    outcome:
      "A proof layer that sits alongside sophisticated workforce software instead of replacing it, with room for the company's own teams to build on top.",
    tags: ["Build layer", "Connections", "Enterprise controls"],
    visual: "stack",
  },
];

export const solutionsNote =
  "These examples are illustrative and use invented records. They show what a company can build in-house on Wild Work Galaxy. They are not customer case studies.";

export type PlatformComponent = { n: string; name: string; body: string };

/** The connected parts a company can use, add as it grows, or build on. */
export const platformComponents: PlatformComponent[] = [
  {
    n: "01",
    name: "Learning engine",
    body: "A fixed starting point, practice that fits the person, help at the hard step, a short review and signed proof.",
  },
  {
    n: "02",
    name: "Work engine",
    body: "Turns real tasks, written standards and approved automation into the next practice. A person approves every step.",
  },
  {
    n: "03",
    name: "Studio and Classroom",
    body: "Build practice paths from your written standards and full classrooms from your own documents: video, text, audio, drills and projects.",
  },
  {
    n: "04",
    name: "Work tools",
    body: "Pattern review, approved automations, the path builder, the improvement loop and a coach that cannot sign off.",
  },
  {
    n: "05",
    name: "Controls",
    body: "Isolated company spaces, role-based access, limits on automation and dated activity records.",
  },
  {
    n: "06",
    name: "Connections",
    body: "Links to the identity, collaboration, work and data systems you already run.",
  },
  {
    n: "07",
    name: "Build layer",
    body: "Your own tools and AI helpers, approved building blocks, a reviewed directory, your records in your own systems and Wild Work Galaxy inside your network.",
  },
];

export type CurriculumFormat = {
  id: "video" | "text" | "audio" | "drill" | "project";
  label: string;
  minutes: string;
  kicker: string;
  title: string;
  body: string;
  source: string;
  details: string[];
};

/** Formats a company can create in the Wild Work Galaxy Classroom from its own sources. */
export const curriculumFormats: CurriculumFormat[] = [
  {
    id: "video",
    label: "Video lesson",
    minutes: "3 min",
    kicker: "Scene 01 · Briefing video",
    title: "What this session covers",
    body: "A three-scene storyboard with captions and narration, drafted from your own written standard. Your team checks the script and publishes it to the cohort.",
    source: "Quality check standard · §4.2",
    details: ["Storyboard · 3 scenes", "Captions and narration", "Source attached to every scene"],
  },
  {
    id: "text",
    label: "Text lesson",
    minutes: "4 min",
    kicker: "Reading · Applied summary",
    title: "When a quality check stops",
    body: "A short lesson with the key points, exact excerpts and a source link for every claim. Learners can read it on any device and open the full standard beside it.",
    source: "Quality check standard · §4.2",
    details: ["Key points and excerpts", "Linked source for every claim", "Readable on any device"],
  },
  {
    id: "audio",
    label: "Audio lesson",
    minutes: "2 min",
    kicker: "Listen · Rule in brief",
    title: "The two stop conditions",
    body: "A narrated rule for people who learn by listening. The full transcript is attached, so the source stays visible and every word can be checked.",
    source: "Quality check standard · §4.2",
    details: ["Narration and transcript", "Play on any device", "Same source and version"],
  },
  {
    id: "drill",
    label: "Applied drill",
    minutes: "6 min",
    kicker: "Practice · GO / STOP",
    title: "Approve or stop the quality check",
    body: "The learner makes a decision against the real document pack and gets specific feedback, with the source opened after the choice. Practice is scored against your standard.",
    source: "Quality check standard · approved decision",
    details: ["Real document pack", "Specific feedback", "Source shown after the choice"],
  },
  {
    id: "project",
    label: "Team project",
    minutes: "10 min",
    kicker: "Create · Handoff to the review team",
    title: "Handoff to the review team",
    body: "A practical deliverable with milestones and a role to play. A manager reviews the work against your written standard before a named reviewer signs.",
    source: "Quality check standard · §4.4",
    details: ["Role and three milestones", "One assessable deliverable", "Manager reviews the work"],
  },
];

export const classroomHighlights = [
  { title: "Drop in your procedure", body: "Drag a written procedure or guide into Classroom Studio. Wild Work Galaxy drafts the lesson; your experts shape it." },
  { title: "Every claim keeps its source", body: "Video, text, audio, drills and projects link back to the standard they came from." },
  { title: "Approved by people", body: "A second person reviews the draft and a team lead publishes it. Automation cannot publish or sign." },
  { title: "Run it live or in replay", body: "Open the room live with your learners, or export the outline and an offline pack." },
];

export type Pillar = {
  n: string;
  id: string;
  title: string;
  body: string;
};

export const pillars: Pillar[] = [
  {
    n: "01",
    id: "measure",
    title: "Fixed start",
    body: "A documented baseline, agreed before practice, so progress is measured against something real.",
  },
  {
    n: "02",
    id: "personalize",
    title: "Practice that fits",
    body: "Practice starts from what each person already knows and follows the role, the standard and the evidence they produce.",
  },
  {
    n: "03",
    id: "reinforce",
    title: "Help and review",
    body: "A Wildwork worker gives one precise hint at the hard step and a short review inside the working day.",
  },
  {
    n: "04",
    id: "prove",
    title: "Signed proof",
    body: "A named reviewer measures the work against your standard and signs. Your company owns the record.",
  },
];

export type PersonalizedLearner = {
  initials: string;
  name: string;
  role: string;
  start: string;
  next: string;
  state: "signed" | "practice" | "review";
  stateLabel: string;
  progress: number;
};

export const personalized: {
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  linear: { label: string; title: string; points: string[] };
  fitted: { label: string; title: string; points: string[] };
  learners: PersonalizedLearner[];
  note: string;
} = {
  eyebrow: "Personalized learning at scale",
  title: "Built around each person.",
  titleAccent: "Practice that fits the role.",
  lead:
    "A linear course gives everyone the same sequence and calls completion a success. Wild Work Galaxy starts with a baseline check, then fits the next task to the role, your standard and the evidence.",
  linear: {
    label: "Linear course",
    title: "One sequence for everyone.",
    points: [
      "The same modules in the same order for every learner",
      "Completion is the finish line, not proof of the work",
      "Managers see a progress bar, not who is ready",
    ],
  },
  fitted: {
    label: "Wild Work Galaxy personalized path",
    title: "The next right task for each person.",
    points: [
      "A fixed start agreed before practice",
      "The next task follows the role, the standard and the evidence",
      "Help arrives at the hard step, not before it",
      "A named reviewer signs the record; private notes stay private",
    ],
  },
  learners: [
    {
      initials: "AM",
      name: "A. Mensah",
      role: "Quality reviewer · Team A",
      start: "Fixed start 42",
      next: "Signed · 96 · next case ready",
      state: "signed",
      stateLabel: "Signed",
      progress: 100,
    },
    {
      initials: "RK",
      name: "R. Keller",
      role: "Operations analyst · Team B",
      start: "Fixed start 58",
      next: "Approval drill · 8 min",
      state: "practice",
      stateLabel: "In practice",
      progress: 62,
    },
    {
      initials: "LS",
      name: "L. Santos",
      role: "Team lead · Team C",
      start: "Fixed start 71",
      next: "Review and sign the record",
      state: "review",
      stateLabel: "In review",
      progress: 84,
    },
  ],
  note: "Illustrative view · invented records · one standard, different routes",
};

export type NewsItem = {
  tag: string;
  meta: string;
  title: string;
  body: string;
  span?: "wide";
};

export const whatsNew: NewsItem[] = [
  {
    tag: "New",
    meta: "Curriculum builder",
    title: "Classroom Studio",
    body: "Build a classroom from your own guide, then run the room live or in replay. Every scene keeps its source attached, and you can export the outline or an offline pack for a shift.",
    span: "wide",
  },
  {
    tag: "New",
    meta: "Video · Text · Audio · Practice",
    title: "Your curriculum, every format",
    body: "Turn one written standard into captioned video lessons, short text lessons, narrated audio, applied drills and team projects. Check the draft, get a second person to approve it, then publish it to a cohort.",
  },
  {
    tag: "New",
    meta: "Written standard to practice",
    title: "Source-linked Private Studio",
    body: "Draft a practice path from a written standard: fixed start, task practice, help at the hard step and signed proof, with every element traced to its source.",
  },
  {
    tag: "New",
    meta: "Practice that stays current",
    title: "Work engine and pattern review",
    body: "Real tasks and repeated errors become proposed updates to practice or to the written standard. Nothing reaches a learner until a person approves it.",
  },
  {
    tag: "Available",
    meta: "Built to extend",
    title: "The build layer",
    body: "Connect your own tools and AI helpers, bring approved records into your systems, build with approved blocks or run Wild Work Galaxy inside your own environment.",
  },
  {
    tag: "Available",
    meta: "Ready for security review",
    title: "Enterprise controls",
    body: "Isolated company spaces, role-based access, clear automation limits, a dated activity record and exports with a verification ID.",
  },
];

export const newsNote =
  "All of these are available now in the Wild Work Galaxy platform. Every feature follows the same rule: automation may draft, people approve and a named reviewer signs.";

export type GovernanceItem = { title: string; body: string };
export const governance: GovernanceItem[] = [
  {
    title: "Isolated company spaces",
    body: "Each company gets its own space. Boundaries cover work signals and records, so one company's data never informs another's.",
  },
  {
    title: "Access limited by role",
    body: "Rights stay inside the company and department they serve. A named reviewer signs every record.",
  },
  {
    title: "Automation with explicit limits",
    body: "Automation can retrieve or draft only. A second administrator approves every change, and each action is recorded.",
  },
  {
    title: "Portable, verifiable records",
    body: "Export records as JSON, CSV or PDF with a verification ID. Your company owns the record and the proof.",
  },
];

export type CompliancePoint = { tag: string; title: string; body: string };

/** Compliance evidence: the part Wild Work Galaxy plays in regulated and high-risk work. */
export const compliance: {
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  points: CompliancePoint[];
  pack: string[];
  note: string;
} = {
  eyebrow: "Compliance",
  title: "Compliance is more than a certificate.",
  titleAccent: "It is evidence you can show.",
  lead:
    "High-stakes work needs proof that people are trained, assessed and signed off against the standard. Wild Work Galaxy keeps that proof in one dated, company-owned record: the standard and its version, the fixed start, the work evidence, the reviewer's decision and the signature.",
  points: [
    {
      tag: "Traceable",
      title: "Standard and version linked",
      body: "Every record points to the standard it was measured against.",
    },
    {
      tag: "Signed",
      title: "Evidence reviewed by name",
      body: "A named reviewer checks the work and signs. Automation cannot sign.",
    },
    {
      tag: "Portable",
      title: "Exports made for review",
      body: "Export records as JSON, CSV or PDF. A third party can verify one without private answers.",
    },
    {
      tag: "Controlled",
      title: "Controls you can explain",
      body: "Isolated spaces, role-based access and a dated activity record for your risk teams.",
    },
  ],
  pack: [
    "Written standard and version",
    "Fixed starting point",
    "Work evidence and criteria",
    "Reviewer decision and signature",
    "Date and verification ID",
  ],
  note: "Wild Work Galaxy supports your evidence process. It does not replace your compliance obligations or certify your organization.",
};

export type Integration = {
  name: string;
  category: string;
  short: string;
  tone: string;
};

export const integrations: Integration[] = [
  { name: "Slack", category: "Collaboration", short: "SL", tone: "#d95f8d" },
  { name: "Microsoft Teams", category: "Collaboration", short: "MT", tone: "#5b8def" },
  { name: "Workday", category: "Human capital", short: "WD", tone: "#d99a35" },
  { name: "Okta", category: "Identity", short: "OK", tone: "#2fa8a4" },
  { name: "Jira", category: "Work management", short: "JR", tone: "#4d7cff" },
  { name: "ServiceNow", category: "Service management", short: "SN", tone: "#3ba676" },
  { name: "Single sign-on", category: "Identity and access", short: "ID", tone: "#8778e8" },
  { name: "Data import", category: "Data", short: "DI", tone: "#c79a2e" },
  { name: "Reporting export", category: "Reporting", short: "RE", tone: "#6e8da3" },
];

export type InteropChannel = { tag: string; name: string; body: string };

/** APIs and interoperability: a core part of the Wild Work Galaxy build. */
export const interoperability: {
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  channels: InteropChannel[];
  note: string;
} = {
  eyebrow: "APIs and interoperability",
  title: "Interoperable by design.",
  titleAccent: "Built on APIs from the start.",
  lead:
    "Wild Work Galaxy was built to work with the systems you already run. Learning, practice, records and controls move through documented APIs and open standards, so Wild Work Galaxy sits beside your learning platform, HR system and service tools, and your engineers can build on the same connections.",
  channels: [
    {
      tag: "Connect",
      name: "Documented APIs",
      body: "Send tasks, learners and standards in; pull approved records out.",
    },
    {
      tag: "Identity",
      name: "Single sign-on and roles",
      body: "Use your identity provider for access. Roles stay inside the platform.",
    },
    {
      tag: "Two-way",
      name: "Systems that stay in step",
      body: "Approved tasks come in, approved records go out. Live connections use your own sign-in.",
    },
    {
      tag: "Extend",
      name: "Build on the same interfaces",
      body: "Add review screens, reports and AI agents on the same APIs, under the same rules.",
    },
  ],
  note: "Illustrative view. The connection types shown are examples, not a list of live integrations.",
};

export const suiteNote =
  "Wild Work Galaxy joins your human workforce with an AI workforce: a complete suite for learning and work, and a foundation your company builds on. It works alongside the systems you already run.";

export type Principle = { n: string; title: string; body: string };
export const principles: Principle[] = [
  {
    n: "01",
    title: "Learning comes first.",
    body: "We start with how people learn, then bring the work, the standards and the technology together.",
  },
  {
    n: "02",
    title: "Built to extend.",
    body: "Use the parts together, or start with what one team needs.",
  },
  {
    n: "03",
    title: "The learner stays private.",
    body: "The notes that shape practice never become the record. It shows what was demonstrated, not private answers.",
  },
  {
    n: "04",
    title: "People approve every change.",
    body: "Automation may draft. A named reviewer signs, and a second administrator approves each change.",
  },
  {
    n: "05",
    title: "Build on the platform.",
    body: "Connect your own systems and AI helpers under the same proof rules.",
  },
];

export type MomentumItem = { n: string; title: string; body: string };
export const momentumItems: MomentumItem[] = [
  {
    n: "01",
    title: "Practice sized to the working day.",
    body: "The next task fits the role, what the person has shown and the time they have.",
  },
  {
    n: "02",
    title: "Help at the hard step.",
    body: "The coach reads the attempt and adds more help from approved company sources. It cannot sign off, approve or publish. The record waits for a named reviewer.",
  },
  {
    n: "03",
    title: "Your work improves the platform.",
    body: "A wrong turn or a stalled step becomes a proposed update to practice or to the written standard.",
  },
];

export type ProcessTool = {
  n: string;
  title: string;
  body: string;
  tag: string;
};

export const processTools: ProcessTool[] = [
  {
    n: "01",
    title: "Pattern review",
    body: "The platform looks at approved work activity for repeated tasks, recurring errors and stalled steps, then proposes a change to practice or to a written standard. Nothing goes live on its own.",
    tag: "Detect",
  },
  {
    n: "02",
    title: "Approved automations",
    body: "You approve each automation before it runs. It can retrieve approved information or draft only, and every action leaves a dated record.",
    tag: "Approve",
  },
  {
    n: "03",
    title: "Written standard to practice",
    body: "Add a written standard and the studio drafts a practice path: fixed start, task practice, help at the hard step and signed proof. The source stays attached, and your team approves and publishes it.",
    tag: "Draft",
  },
  {
    n: "04",
    title: "Path builder",
    body: "Build practice paths from an approved library of building blocks. Add your own blocks, reuse them across teams, and keep every proof step with a named reviewer.",
    tag: "Build",
  },
  {
    n: "05",
    title: "Improvement loop",
    body: "A proposed change is tested and approved by a second person before it reaches practice. If the work itself changes, the proposal is marked out of date.",
    tag: "Refine",
  },
  {
    n: "06",
    title: "Coach and reviewer limits",
    body: "The coach gives hints and cannot sign, approve or publish. Reviewers see the standard and the work. Only a named reviewer signs the record.",
    tag: "Verify",
  },
];

export type BuildDoor = { n: string; title: string; body: string; tag: string };

/** The foundation companies can build on without changing the core purpose. */
export const buildOnGwg: {
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  doors: BuildDoor[];
  boundary: string;
} = {
  eyebrow: "Build on Wild Work Galaxy",
  title: "Build your own agents, bots and LMS.",
  titleAccent: "On one foundation.",
  lead: "We know how people learn and how work moves between departments. Build on a workforce development foundation inside your security rules, or plug in what you build in another app.",
  doors: [
    {
      n: "01",
      title: "Build on our foundation",
      body: "Compose agents, bots, curriculum and your own LMS inside your security rules.",
      tag: "Inside",
    },
    {
      n: "02",
      title: "Plug in your own stack",
      body: "Connect an agent or bot built in another app to the same workflow.",
      tag: "Connect",
    },
    {
      n: "03",
      title: "Keep the record",
      body: "Human approval, named sign-off and dated records stay in place.",
      tag: "Prove",
    },
  ],
  boundary:
    "Your team builds. Wild Work Galaxy provides the foundation, the security rules and the record.",
};

export type BuildStudio = {
  eyebrow: string;
  whatLabel: string;
  outputs: { label: string }[];
  howLabel: string;
  steps: { title: string }[];
};

/** What teams can build on Wild Work Galaxy and the four steps that release it. */
export const buildStudio: BuildStudio = {
  eyebrow: "Build studio",
  whatLabel: "What you can build",
  outputs: [
    { label: "Agents and bots" },
    { label: "Curriculum and classrooms" },
    { label: "Your own LMS" },
    { label: "Department workflows" },
  ],
  howLabel: "How you build",
  steps: [
    { title: "Pick a foundation" },
    { title: "Add sources and tools" },
    { title: "Experts approve" },
    { title: "Release and record" },
  ],
};

export type BuildStack = {
  layers: { tone: "base" | "core" | "build"; label: string; note: string; items: string[] }[];
  guarantee: string;
};

export const buildStack: BuildStack = {
  layers: [
    {
      tone: "build",
      label: "What your teams build in-house",
      note: "On top of the same proof rules",
      items: ["Your AI agents", "Your tools", "Approved blocks", "Records in your systems", "Your own network"],
    },
    {
      tone: "core",
      label: "The Wild Work Galaxy proof layer",
      note: "One standard · two engines · one record",
      items: ["Learning engine", "Work engine", "Classroom & Studio", "Work tools", "Controls & connections"],
    },
    {
      tone: "base",
      label: "The systems you already run",
      note: "Your existing software stays in place",
      items: ["Learning platform", "HR & human capital", "Operations & service", "Identity", "Data & reporting"],
    },
  ],
  guarantee:
    "Nothing built on top can bypass the fixed start, private practice or the named reviewer's signature.",
};

export type AgentBuildLayer = {
  tone: "agents" | "tools" | "base";
  label: string;
  note: string;
  items: string[];
};

export type AgentBuild = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  layers: AgentBuildLayer[];
  keep: { label: string; items: string[] };
  rule: string;
};

/** Building agents, assistants and tools on the trusted Wild Work Galaxy platform. */
export const agentBuild: AgentBuild = {
  eyebrow: "Agents, tools and a trusted base",
  title: "Personalize the platform with your own agents.",
  titleAccent: "Skip building the base from zero.",
  lead:
    "You do not have to build a workforce platform from zero. Wild Work Galaxy already provides the learning engine, the work engine, the Classroom, the controls, the connections and the dated proof record. Your team adds its own AI agents, assistants and tools on top to shape the platform around your organization. Underneath, Wild Work Galaxy keeps state-of-the-art technology, a teaching method built for real work and isolated company hosting running, maintained and up to date.",
  layers: [
    {
      tone: "agents",
      label: "Your agents and AI helpers",
      note: "Shaped around your organization",
      items: ["Draft practice", "Answer from approved sources", "Suggest updates", "Prepare reviews"],
    },
    {
      tone: "tools",
      label: "Your own tools and screens",
      note: "Built by your team on Wild Work Galaxy",
      items: ["Review screens", "Team reports", "Internal apps", "Role-based views"],
    },
    {
      tone: "base",
      label: "The Wild Work Galaxy foundation",
      note: "A trusted workforce development platform",
      items: ["Learning engine", "Work engine", "Classroom and Studio", "Controls and connections"],
    },
  ],
  keep: {
    label: "Already built and proven",
    items: [
      "Learning engine and practice paths",
      "Teaching method built for real work",
      "Dated, signed proof records",
      "Access, isolation and approval rules",
    ],
  },
  rule:
    "AI agents and helpers can retrieve approved information or draft. They cannot sign, approve or publish. A person approves every change, and a named reviewer signs the record.",
};

export type Faq = { question: string; answer: string };
export const faqs: Faq[] = [
  {
    question: "Why Wild Work Galaxy?",
    answer: compareLine,
  },
  {
    question: "Can companies build on top of Wild Work Galaxy?",
    answer:
      "Yes. Build your own agents, bots and workflows, or host Wild Work Galaxy yourself.",
  },
];

export type FlowCategory = {
  id: string;
  label: string;
  agents: string[];
};

/**
 * The Wild Work Galaxy Flow Library: 16 ready flows across learning, knowledge, workflow
 * and infrastructure, governance and planning. Every flow ships an agent and
 * a workflow; 12 include a companion bot.
 */
export const flowCategories: FlowCategory[] = [
  {
    id: "learning",
    label: "Learning",
    agents: ["Forge", "Craft", "Coach", "Compass"],
  },
  {
    id: "knowledge",
    label: "Knowledge",
    agents: ["Atlas"],
  },
  {
    id: "operations",
    label: "Workflow & infrastructure",
    agents: ["Dispatch", "Sentinel", "Relay", "Steward", "Meter", "Warden"],
  },
  {
    id: "governance",
    label: "Governance",
    agents: ["Verifier", "Ledger"],
  },
  {
    id: "planning",
    label: "Planning",
    agents: ["Pathfinder", "Signal", "Companion"],
  },
];

/** What teams build around the ready flows, from the same approved presets. */
export const flowBuilder = {
  label: "Build your own",
  options: [
    "Agents",
    "Bots",
    "Workflow helpers",
    "12 presets",
    "Sources",
    "Expert approval",
  ],
};

export const starterFoundation = {
  title: "Your agent workforce,",
  titleAccent: "ready on day one.",
  lead: "Learning first, with senior operations and assurance review: 16 agents, 16 workflows and 12 companion bots.",
};

export type PlatformOffer = { title: string; body: string };

/** The platform band: what every customer gets on day one. */
export const platformOverview: {
  title: string;
  titleAccent: string;
  lead: string;
  offers: PlatformOffer[];
  catalogCta: string;
} = {
  title: "One platform.",
  titleAccent: "Two engines. One record.",
  lead: "Everything your company needs to run workforce development in-house, with enterprise controls, evidence and ownership.",
  offers: [
    {
      title: "Your own LMS",
      body: "Onboarding, training and continuous-learning paths built from your standards. Your named experts review, approve and sign off.",
    },
    {
      title: "Wildwork AI workforce",
      body: "Ten realm workers and fourteen suite specialists. They help teams learn, communicate, finish tasks and keep the record, from Classroom Studio to the Workforce Map.",
    },
    {
      title: "Agents, bots and builds",
      body: "16 agents, 16 workflows and 12 companion bots. Build your own or plug in another app.",
    },
    {
      title: "Workforce Map",
      body: "People, agents and handoffs in one read-only view.",
    },
    {
      title: "Enterprise connections",
      body: "Your systems stay. Approved tasks move in; signed records move out.",
    },
  ],
  catalogCta: "Full agent, bot and tool catalog",
};

/** The proof band: the fixed-start learning loop that produces signed proof. */
export const proofOverview = {
  title: "Your standards.",
  titleAccent: "Proven at work.",
  fixed: "Fixed start. Not a fixed course.",
  lead: "Start onboarding from a documented baseline. Training follows what each person knows, the standard and the evidence they produce. Continuous learning keeps skills current as work changes, and a named expert signs the record.",
  note: "Your people and your agents, on one standard and one record.",
};
