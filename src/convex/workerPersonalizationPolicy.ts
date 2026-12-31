/**
 * Worker personalization policy — pure data and pure checks.
 *
 * Pyxis gives every organization a department realm worker: each one has a fixed
 * job, workflow, abilities, tools and routines. An employee may personalize
 * ONLY three things on their own Wild Worker:
 *
 *   1. the display name;
 *   2. the character (one of the ten approved Pyxis Pyxis looks);
 *   3. the voice (one of the Pyxis library voices, or the employee's own voice).
 *
 * Everything else is fixed by Pyxis and is never stored per personal worker, so
 * a rename, restyle or new voice can never change the job, workflow or
 * learning standard.
 *
 * Names and looks have rules. Offensive, abusive, impersonating or shouting
 * names are refused with a plain reason. Custom pictures and unapproved
 * characters are refused.
 *
 * No runtime, no request context, no reads and no writes: the backend
 * mutations and the employee screen both read this module.
 */

export const PERSONAL_WORKER_CHARACTERS = [
  "dub",
  "doer",
  "coach",
  "gapz",
  "stan",
  "proofer",
  "sig",
  "handy",
  "tally",
  "scout",
] as const;

export type PersonalWorkerCharacter = (typeof PERSONAL_WORKER_CHARACTERS)[number];

export const WORKER_NAME_LIMITS = {
  min: 2,
  max: 32,
  maxPerUser: 20,
} as const;

export type WorkerFoundation = {
  key: string;
  /** The company department this realm worker serves. */
  label: string;
  /** Short name for the department job, shown as the foundation tag. */
  focus: string;
  defaultCharacter: PersonalWorkerCharacter;
  /** Fixed: what this department worker does in Pyxis. */
  function: string;
  /** Fixed: the workflow steps. Never editable by an employee. */
  workflow: readonly string[];
  /** Fixed: what the worker can do. Never editable by an employee. */
  capabilities: readonly string[];
  /** Fixed: the learning and standards attached to the worker. */
  learningComponents: readonly string[];
  /** Fixed: the systems the worker reads from or prepares work for. */
  tools: readonly string[];
  /** Fixed: the scheduled jobs the company can turn on for this worker. */
  routines: readonly string[];
  /** Fixed: how this worker passes context and requests to other departments. */
  communication: string;
  fixed: true;
};

/** The ten department realm workers. Employees personalize name, look and voice only. */
export const WORKER_FOUNDATIONS: readonly WorkerFoundation[] = [
  {
    key: "learning-tutor",
    label: "Learning & Development",
    focus: "Curriculum & practice",
    defaultCharacter: "dub",
    function: "Builds lessons, practice paths and curriculum from your written standards.",
    workflow: ["Read the standard and the role target", "Draft the lesson, drill and practice path", "Send the draft to a named expert for approval"],
    capabilities: ["Curriculum drafting", "Classroom material", "Practice paths"],
    learningComponents: ["Standards to lesson map", "Expert review record"],
    tools: ["Classroom Studio", "Written standards", "LMS"],
    routines: ["Draft a lesson from a written procedure", "Build a practice path for a new role"],
    communication: "Gives employees the next step and tells the expert when a standard changes.",
    fixed: true,
  },
  {
    key: "operations-dispatch",
    label: "Operations",
    focus: "Work orders & handoffs",
    defaultCharacter: "doer",
    function: "Moves work orders, schedules and handoffs through the operating day.",
    workflow: ["Read the work order and its owner", "Route it to the right person or bot", "Confirm the handoff and log the status"],
    capabilities: ["Work-order routing", "Schedule follow-up", "Handoff record"],
    learningComponents: ["Operations standard", "Handoff practice"],
    tools: ["Email", "Calendar", "Work and ticketing tools"],
    routines: ["Triage the morning work queue", "Reschedule when a job runs late"],
    communication: "Sends one clear status to the next department and flags a blocked handoff.",
    fixed: true,
  },
  {
    key: "sales-pitch",
    label: "Sales",
    focus: "Pipeline & follow-up",
    defaultCharacter: "coach",
    function: "Keeps the pipeline current, prepares the next call and drafts the follow-up.",
    workflow: ["Read the account and the CRM record", "Prepare the brief or follow-up", "Update the CRM and ask the owner to approve"],
    capabilities: ["Account brief", "Follow-up draft", "CRM updates"],
    learningComponents: ["Sales playbook", "Product standards"],
    tools: ["CRM", "Email", "Calendar"],
    routines: ["Prep tomorrow's first call", "Chase the quiet opportunities", "Update the CRM from call notes"],
    communication: "Turns call notes into a clear request for Finance, Legal or Delivery.",
    fixed: true,
  },
  {
    key: "people-harbor",
    label: "People & HR",
    focus: "Onboarding & policy",
    defaultCharacter: "gapz",
    function: "Guides onboarding, answers people-policy questions and routes requests to the right owner.",
    workflow: ["Read the employee request", "Answer from approved policy or route it", "Record the outcome and next date"],
    capabilities: ["Onboarding checklist", "Policy answer with source", "Request routing"],
    learningComponents: ["People policy library", "Manager standards"],
    tools: ["HR system", "Email", "Calendar"],
    routines: ["Prepare Monday onboarding", "Answer a policy question with its source"],
    communication: "Sends a new starter's access request to IT and the first-week plan to the manager.",
    fixed: true,
  },
  {
    key: "legal-clause",
    label: "Legal & Compliance",
    focus: "Contracts & approvals",
    defaultCharacter: "stan",
    function: "Summarizes contract changes, checks policy and prepares approvals for a named reviewer.",
    workflow: ["Read the contract or policy", "Mark the clause, risk and owner", "Send the summary to a named reviewer to approve"],
    capabilities: ["Contract summary", "Policy check", "Approval request"],
    learningComponents: ["Compliance policy", "Reviewer responsibility"],
    tools: ["Document store", "Email", "Approval records"],
    routines: ["Summarize a contract before signature", "Flag a policy exception for review"],
    communication: "Tells Sales what changed and why; the worker never signs or approves.",
    fixed: true,
  },
  {
    key: "it-trace",
    label: "IT & Support",
    focus: "Tickets & access",
    defaultCharacter: "proofer",
    function: "Triages access and support requests, finds the known fix and confirms resolution.",
    workflow: ["Read the ticket and the asset record", "Match the known fix or route to a specialist", "Confirm the fix and close the record"],
    capabilities: ["Ticket triage", "Access request checklist", "Resolution record"],
    learningComponents: ["IT support standard", "Access and privacy rules"],
    tools: ["Ticketing system", "Identity and asset tools", "Email"],
    routines: ["Triage the overnight ticket queue", "Prepare a laptop and access bundle for a new starter"],
    communication: "Tells People & HR when access is ready and escalates a blocked ticket to the owner.",
    fixed: true,
  },
  {
    key: "procurement-source",
    label: "Procurement",
    focus: "Quotes & purchases",
    defaultCharacter: "sig",
    function: "Collects vendor quotes, checks them against policy and prepares the purchase for approval.",
    workflow: ["Read the request and the approved vendor list", "Compare quote, terms and budget", "Send the recommendation to an authorized approver"],
    capabilities: ["Quote comparison", "Vendor record check", "Approval package"],
    learningComponents: ["Purchasing policy", "Vendor risk standard"],
    tools: ["Procurement system", "Email", "Finance records"],
    routines: ["Compare three vendor quotes", "Check a renewal date and owner"],
    communication: "Sends Finance the approved cost and the date it lands.",
    fixed: true,
  },
  {
    key: "customer-relay",
    label: "Customer Success",
    focus: "Customer requests",
    defaultCharacter: "handy",
    function: "Tracks customer requests, routes them to the right team and keeps the customer updated.",
    workflow: ["Read the customer thread and account record", "Route the request to the right department worker", "Draft the status update for a person to send"],
    capabilities: ["Request routing", "Status update draft", "Account timeline"],
    learningComponents: ["Service standard", "Escalation path"],
    tools: ["CRM", "Shared inbox", "Ticketing system"],
    routines: ["Flag at-risk accounts each morning", "Chase every open customer request"],
    communication: "Gives Operations the exact customer context and tells the account owner what changed.",
    fixed: true,
  },
  {
    key: "finance-ledger",
    label: "Finance & Accounting",
    focus: "Invoices & close",
    defaultCharacter: "tally",
    function: "Follows invoices, expenses and the month-end close, and answers budget questions from the ledger.",
    workflow: ["Read the invoice or expense and its owner", "Check it against policy and the ledger", "Prepare the entry or query for a person to approve"],
    capabilities: ["Invoice and expense follow-up", "Month-end checklist", "Budget answer with source"],
    learningComponents: ["Finance policy", "Approval limits"],
    tools: ["Accounting system", "Email", "Approvals"],
    routines: ["Chase unpaid invoices before Monday", "Prepare the month-end close checklist"],
    communication: "Answers Sales and Procurement with the exact invoice, owner and date.",
    fixed: true,
  },
  {
    key: "marketing-spark",
    label: "Marketing",
    focus: "Campaigns & content",
    defaultCharacter: "scout",
    function: "Drafts campaign briefs, keeps the content calendar current and checks the brand standard.",
    workflow: ["Read the brief, audience and brand standard", "Draft the campaign or content plan", "Send it to the brand owner for approval"],
    capabilities: ["Campaign brief", "Content calendar", "Brand check"],
    learningComponents: ["Brand standard", "Campaign playbook"],
    tools: ["Content calendar", "Shared inbox", "CRM"],
    routines: ["Draft next week's content plan", "Turn a customer story into a campaign brief"],
    communication: "Asks Sales for the customer proof and tells Operations what launches when.",
    fixed: true,
  },
];

export const WORKER_PERSONALIZATION_NOTICE =
  "You can change the name, the look and the voice. The department job, workflow, tools, routines and learning standard stay fixed by Pyxis.";

export const WORKER_NAME_RULES: readonly string[] = [
  "Use 2 to 32 characters: letters, numbers, spaces, a hyphen or an apostrophe.",
  "Do not use links, email addresses or @ handles.",
  "Do not write a name in all capitals.",
  "Do not use offensive, abusive or hateful words, including disguised spellings.",
  "Do not use reserved names such as Pyxis, Admin, Agent or Tutor.",
];

export const WORKER_CHARACTER_RULES: readonly string[] = [
  "Pick one of the ten approved Wild Workers.",
  "A character changes only the look. It never changes what the worker does.",
  "Uploaded pictures, photos and custom drawings are not allowed.",
];

/** Words that may not be used as a name, or as any word inside a name. */
const RESERVED_WORDS: readonly string[] = [
  "gwg",
  "pyxis",
  "dub",
  "tutor",
  "admin",
  "administrator",
  "system",
  "agent",
  "owner",
  "moderator",
  "support",
  "official",
  "staff",
];

/**
 * Blocked content: profanity, sexual terms, hate slurs, threats and
 * impersonation of violent regimes. Matching is done after leetspeak
 * normalization, so "sh1t" and "n4zi" are caught as well.
 */
const BLOCKED_WORDS: readonly string[] = [
  "fuck", "fucks", "fucked", "fucker", "fucking", "motherfucker", "fuckface", "fuckboy", "fuckoff", "fuckyou", "fucktard",
  "shit", "shits", "shitty", "bullshit", "shithead", "shitface",
  "bitch", "bitches", "bitchy", "bitchface",
  "bastard", "bastards", "asshole", "assholes", "asshat",
  "cunt", "cunts", "whore", "whores", "slut", "sluts", "slutty",
  "dick", "dicks", "dickhead", "cock", "cocks", "penis", "pussy", "porn",
  "sex", "sexy", "rape", "raped", "rapist", "rapists",
  "nigger", "niggers", "nigga", "niggas",
  "faggot", "faggots", "fag", "fags",
  "retard", "retards", "retarded",
  "kike", "kikes", "spic", "spics", "chink", "chinks", "wetback", "wetbacks",
  "tranny", "trannies", "coon", "coons",
  "nazi", "nazis", "hitler", "heil", "whitepower", "whitesupremacy",
  "kys", "killyourself", "killurself", "killyou",
  "terrorist", "terrorists",
];

/**
 * Short or common-word tokens that are matched by whole word only, so normal
 * names such as "Essex", "Raccoon", "Dickens", "Dubai" and "Cocktail" pass.
 */
const EXACT_ONLY_WORDS = new Set<string>([
  "dick", "dicks", "cock", "cocks", "fag", "fags", "sex", "sexy",
  "rape", "raped", "rapist", "rapists", "coon", "coons", "spic", "spics",
  "kike", "kikes", "nazi", "nazis", "heil", "kys", "slut", "sluts", "porn",
]);

const RESERVED_SUFFIXES = new Set<string>([
  "official", "team", "admin", "support", "staff", "agent", "bot", "hq", "gwg",
]);

function blockedHit(candidate: string): boolean {
  if (!candidate) return false;
  return BLOCKED_WORDS.some((word) => {
    if (candidate === word) return true;
    if (EXACT_ONLY_WORDS.has(word) || word.length < 4) return false;
    return candidate.startsWith(word) || (word.length >= 6 && candidate.includes(word));
  });
}

/**
 * True when a name holds blocked content. Two readings are checked: the
 * leetspeak-folded form ("sh1t" -> "shit", "n4zi" -> "nazi") and the raw
 * form with digits removed ("Fuck123" -> "fuck", "b1tch99" -> "bitch").
 * Whole words are matched so normal names pass. Short runs of single letters
 * are joined, so "f u c k" and "f u c k 1 2 3" are still caught.
 */
export function containsBlockedWorkerContent(name: string): boolean {
  const leetNormalized = normalizeWorkerNameForCheck(name);
  const leetWords = leetNormalized.split(" ").filter(Boolean);
  const rawWords = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
  const withoutDigits = (word: string) => word.replace(/[0-9]+/g, "");
  const rawStripped = rawWords.map(withoutDigits).filter(Boolean);

  const candidates = [...leetWords, ...leetWords.filter((w) => w.length <= 2).join(" ").split(" ")];
  const joinedLeet = leetWords.filter((w) => w.length <= 2).join("");
  const joinedRaw = rawStripped.filter((w) => w.length <= 2).join("");
  if (candidates.some(blockedHit)) return true;
  if (rawStripped.some(blockedHit) || rawWords.some(blockedHit)) return true;
  return blockedHit(joinedLeet) || blockedHit(joinedRaw) || blockedHit(withoutDigits(joinedLeet));
}

function reservedHit(normalized: string, name: string): boolean {
  const rawWords = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
  const forms = [...normalized.split(" "), ...rawWords.flatMap((w) => [w, w.replace(/[0-9]+$/g, ""), w.replace(/[0-9]+/g, "")])];
  return forms.some((form) => {
    if (!form) return false;
    return RESERVED_WORDS.some((reserved) => {
      if (form === reserved) return true;
      if (reserved === "gwg" && form.startsWith("gwg")) return true;
      return form.startsWith(reserved) && RESERVED_SUFFIXES.has(form.slice(reserved.length));
    });
  });
}

const LEET_MAP: Record<string, string> = {
  "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "6": "g", "7": "t", "8": "b", "9": "g",
  "@": "a", "$": "s", "!": "i", "|": "i", "+": "t",
};

/** Lowercase, leetspeak folded, punctuation turned into single spaces. */
export function normalizeWorkerNameForCheck(name: string): string {
  let out = "";
  for (const ch of name.toLowerCase()) {
    out += LEET_MAP[ch] ?? ch;
  }
  return out
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function tidyWorkerName(raw: string): string {
  return raw.trim().replace(/\s+/g, " ");
}

export type WorkerNameCheck =
  | { ok: true; value: string }
  | { ok: false; code: "too_short" | "too_long" | "bad_characters" | "link_or_handle" | "shouting" | "reserved" | "offensive"; message: string };

/** Check a display name against every personalization rule. */
export function validateWorkerName(raw: string): WorkerNameCheck {
  const value = tidyWorkerName(raw);
  if (value.length < WORKER_NAME_LIMITS.min) {
    return { ok: false, code: "too_short", message: `Use at least ${WORKER_NAME_LIMITS.min} characters.` };
  }
  if (value.length > WORKER_NAME_LIMITS.max) {
    return { ok: false, code: "too_long", message: `Use at most ${WORKER_NAME_LIMITS.max} characters.` };
  }
  if (/https?:|www\.|\.(?:com|net|org|io|ai|co)\b/i.test(value) || value.includes("@")) {
    return { ok: false, code: "link_or_handle", message: "Links, email addresses and @ handles are not allowed in a worker name." };
  }
  // Unicode letters and numbers, plus space, hyphen and apostrophe.
  if (!/^[\p{L}\p{N}][\p{L}\p{N}\s'’-]*$/u.test(value)) {
    return { ok: false, code: "bad_characters", message: "Use letters, numbers, spaces, a hyphen or an apostrophe only." };
  }
  const letters = value.replace(/[^\p{L}]/gu, "");
  const upper = value.replace(/[^\p{Lu}]/gu, "");
  if (letters.length >= 6 && upper.length / letters.length > 0.6) {
    return { ok: false, code: "shouting", message: "Use normal capitals. A name in all capitals is not accepted." };
  }

  const normalized = normalizeWorkerNameForCheck(value);

  if (reservedHit(normalized, value)) {
    return { ok: false, code: "reserved", message: "That name is reserved. Pick a different name for your worker." };
  }
  if (containsBlockedWorkerContent(value)) {
    return { ok: false, code: "offensive", message: "That name breaks the content rules. Choose a respectful name." };
  }
  return { ok: true, value };
}

export type WorkerCharacterCheck =
  | { ok: true; value: PersonalWorkerCharacter }
  | { ok: false; code: "invalid_character"; message: string };

/** Only the ten approved Pyxis Pyxis looks are allowed. */
export function validateWorkerCharacter(raw: string): WorkerCharacterCheck {
  const value = raw.trim().toLowerCase();
  if ((PERSONAL_WORKER_CHARACTERS as readonly string[]).includes(value)) {
    return { ok: true, value: value as PersonalWorkerCharacter };
  }
  return {
    ok: false,
    code: "invalid_character",
    message: "Pick one of the ten approved Wild Workers. Uploaded pictures and custom characters are not allowed.",
  };
}

export function findFoundation(key: string): WorkerFoundation | null {
  return WORKER_FOUNDATIONS.find((f) => f.key === key) ?? null;
}
