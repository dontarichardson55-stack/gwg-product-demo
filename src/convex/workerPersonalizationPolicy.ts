/**
 * Worker personalization policy — pure data and pure checks.
 *
 * GWG gives every organization a foundation for each worker: what it does,
 * its workflow, its capabilities and its learning components. An employee may
 * personalize ONLY three things on their own Wildwork worker:
 *
 *   1. the display name;
 *   2. the character (one of the ten approved Proof Crew looks);
 *   3. the voice (one of the GWG library voices, or the employee's own voice).
 *
 * Everything else is fixed by GWG and is never stored per personal worker, so
 * a rename, restyle or new voice can never change the workflow or the learning
 * component.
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
  label: string;
  defaultCharacter: PersonalWorkerCharacter;
  /** Fixed: what this worker does in GWG. */
  function: string;
  /** Fixed: the workflow steps. Never editable by an employee. */
  workflow: readonly string[];
  /** Fixed: what the worker can do. Never editable by an employee. */
  capabilities: readonly string[];
  /** Fixed: the learning components attached to the worker. */
  learningComponents: readonly string[];
  fixed: true;
};

/** The ten GWG foundations. Employees pick one and personalize name, look and voice only. */
export const WORKER_FOUNDATIONS: readonly WorkerFoundation[] = [
  {
    key: "proof-guide",
    label: "Guide",
    defaultCharacter: "dub",
    function: "Company mascot and guide. Appears on the landing page, guest walkthrough and empty states.",
    workflow: ["Welcome the visitor", "Point to the next step", "Keep the learning-first tone"],
    capabilities: ["Landing page guide", "Guest walkthrough guide", "Empty-state helper"],
    learningComponents: ["Orientation", "How GWG works"],
    fixed: true,
  },
  {
    key: "workforce-doer",
    label: "Human work",
    defaultCharacter: "doer",
    function: "Shows a person's role, workload and current work items on the Workforce Map.",
    workflow: ["Show role and workload", "List current work items", "Mark rework and validated items"],
    capabilities: ["Workforce Map card", "Workload count", "Current items list"],
    learningComponents: ["Role standards", "Work-item practice"],
    fixed: true,
  },
  {
    key: "practice-coach",
    label: "Practice and hints",
    defaultCharacter: "coach",
    function: "Appears at the hard step. Gives a short hint and never the answer.",
    workflow: ["Notice the hard step", "Give one short hint", "Ask for reasoning first"],
    capabilities: ["Hint at the hard step", "Scaffold ladder", "No answer reveal"],
    learningComponents: ["Guided practice", "Hint ladder", "Retrieval checks"],
    fixed: true,
  },
  {
    key: "skill-gap",
    label: "Skill gaps",
    defaultCharacter: "gapz",
    function: "Tracks skill gaps and learning paths. Shrinks as the learner masters a gap.",
    workflow: ["Name the gap", "Link the learning path", "Shrink as mastery grows"],
    capabilities: ["Gap tracker", "Learning-path link", "Mastery marker"],
    learningComponents: ["Gap analysis", "Personalized path"],
    fixed: true,
  },
  {
    key: "standards-keeper",
    label: "Standards",
    defaultCharacter: "stan",
    function: "Holds standards, role targets and approved SOPs.",
    workflow: ["Show the standard", "Match the role target", "Record SOP changes"],
    capabilities: ["Role targets", "Approved SOP list", "Change notes"],
    learningComponents: ["Role standards", "SOP update briefing"],
    fixed: true,
  },
  {
    key: "evidence-checker",
    label: "Evidence",
    defaultCharacter: "proofer",
    function: "Holds credentials, evidence, dated exports and scorecards.",
    workflow: ["Collect the evidence", "Check it twice", "Attach the dated record"],
    capabilities: ["Evidence check", "Dated export", "Scorecard view"],
    learningComponents: ["Evidence literacy", "Scorecard reading"],
    fixed: true,
  },
  {
    key: "named-signature",
    label: "Sign-off",
    defaultCharacter: "sig",
    function: "Named reviewer signature for approvals and sign-off. People approve; agents never sign.",
    workflow: ["Request approval", "Named person reviews", "Record the sign-off"],
    capabilities: ["Approval request", "Named sign-off", "No agent signature"],
    learningComponents: ["Reviewer responsibility", "Approval evidence"],
    fixed: true,
  },
  {
    key: "handoff-carrier",
    label: "Handoffs",
    defaultCharacter: "handy",
    function: "Carries work items and handoffs between people and agents.",
    workflow: ["Receive the work item", "Move it to the next owner", "Confirm the handoff"],
    capabilities: ["Work-item routing", "Human and agent flags", "Handoff record"],
    learningComponents: ["Handoff practice", "Escalation basics"],
    fixed: true,
  },
  {
    key: "coordination-tally",
    label: "Coordination",
    defaultCharacter: "tally",
    function: "Keeps the coordination scorecard: wait time, rework, handoffs and cost per outcome.",
    workflow: ["Count what happened", "Report missing data as missing", "Publish the scorecard"],
    capabilities: ["Wait-time view", "Rework count", "Cost-per-outcome view"],
    learningComponents: ["Coordination metrics", "Honest reporting"],
    fixed: true,
  },
  {
    key: "onboarding-scout",
    label: "Onboarding",
    defaultCharacter: "scout",
    function: "Onboarding buddy and daily brief of what needs the learner.",
    workflow: ["Find the next step", "Build the daily brief", "Check in on progress"],
    capabilities: ["Daily brief", "Next-step finder", "Onboarding checklist"],
    learningComponents: ["Onboarding path", "Daily practice"],
    fixed: true,
  },
];

export const WORKER_PERSONALIZATION_NOTICE =
  "You can change the name, the look and the voice. The function, workflow, capabilities and learning components stay fixed by GWG.";

export const WORKER_NAME_RULES: readonly string[] = [
  "Use 2 to 32 characters: letters, numbers, spaces, a hyphen or an apostrophe.",
  "Do not use links, email addresses or @ handles.",
  "Do not write a name in all capitals.",
  "Do not use offensive, abusive or hateful words, including disguised spellings.",
  "Do not use reserved names such as GWG, Admin, Agent or Dub.",
];

export const WORKER_CHARACTER_RULES: readonly string[] = [
  "Pick one of the ten approved Proof Crew characters.",
  "A character changes only the look. It never changes what the worker does.",
  "Uploaded pictures, photos and custom drawings are not allowed.",
];

/** Words that may not be used as a name, or as any word inside a name. */
const RESERVED_WORDS: readonly string[] = [
  "gwg",
  "dub",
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

/** Only the ten approved Proof Crew looks are allowed. */
export function validateWorkerCharacter(raw: string): WorkerCharacterCheck {
  const value = raw.trim().toLowerCase();
  if ((PERSONAL_WORKER_CHARACTERS as readonly string[]).includes(value)) {
    return { ok: true, value: value as PersonalWorkerCharacter };
  }
  return {
    ok: false,
    code: "invalid_character",
    message: "Pick one of the ten approved Proof Crew characters. Uploaded pictures and custom characters are not allowed.",
  };
}

export function findFoundation(key: string): WorkerFoundation | null {
  return WORKER_FOUNDATIONS.find((f) => f.key === key) ?? null;
}
