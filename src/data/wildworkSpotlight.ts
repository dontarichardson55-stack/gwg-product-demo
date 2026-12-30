/**
 * Featured Wildwork workers for the landing spotlight.
 *
 * Each card shows one realm worker at work: a first-person benefit line, the
 * work product it prepares and the safe boundary that stays in place. Names,
 * realms, roles and fixed jobs come from the shared worker data so the landing
 * stays in step with the product.
 */
import type { ProofCrewName } from "../components/gwg/proofCrew";
import { CREW_AT_WORK } from "./gwgWorkforceCharacters";
import type { RealmPalette } from "./workerWorlds";

export type SpotlightRow = {
  label: string;
  meta: string;
  state: "done" | "active" | "warn";
};

export type WildworkSpotlightItem = {
  id: ProofCrewName;
  name: string;
  department: string;
  realm: string;
  species: string;
  atWork: string;
  palette: RealmPalette;
  /** First-person line spoken by the worker. */
  line: string;
  windowTitle: string;
  windowMeta: string;
  rows: SpotlightRow[];
  footer: string;
  stamp: string;
  stampTone: "gold" | "green" | "warn";
};

const FEATURED: ReadonlyArray<
  Pick<
    WildworkSpotlightItem,
    | "id"
    | "line"
    | "windowTitle"
    | "windowMeta"
    | "rows"
    | "footer"
    | "stamp"
    | "stampTone"
  >
> = [
  {
    id: "dub",
    line: "I turn your written standard into a path each person can follow.",
    windowTitle: "Lesson path",
    windowMeta: "Quality check standard",
    rows: [
      { label: "Briefing video", meta: "3 min · source linked", state: "done" },
      { label: "Applied drill", meta: "6 min · decision practice", state: "done" },
      { label: "Named review", meta: "M. Okafor · ready to sign", state: "active" },
    ],
    footer: "Every step keeps its source",
    stamp: "Standard v4.2",
    stampTone: "gold",
  },
  {
    id: "doer",
    line: "I move a work order to the next owner and confirm it arrived.",
    windowTitle: "Work order",
    windowMeta: "WO-2041",
    rows: [
      { label: "Harbor dock", meta: "Packed · 08:15", state: "done" },
      { label: "Line 3", meta: "Scheduled · 09:40", state: "done" },
      { label: "Relay", meta: "Confirmed the handoff", state: "active" },
    ],
    footer: "Next owner confirmed",
    stamp: "On time",
    stampTone: "green",
  },
  {
    id: "coach",
    line: "I prep the call, draft the follow-up and keep the pipeline current.",
    windowTitle: "Account brief",
    windowMeta: "Northwind · 10:30",
    rows: [
      { label: "Call prep", meta: "Notes and open questions", state: "done" },
      { label: "Follow-up draft", meta: "In your voice · ready", state: "active" },
      { label: "Next step", meta: "Pipeline updated", state: "done" },
    ],
    footer: "Nothing sends without you",
    stamp: "Draft ready",
    stampTone: "gold",
  },
  {
    id: "stan",
    line: "I summarize the clause and prepare it for a named reviewer.",
    windowTitle: "Clause review",
    windowMeta: "MSA · §4.2",
    rows: [
      { label: "Policy check", meta: "Matched the playbook", state: "done" },
      { label: "Risk note", meta: "Liability cap changed", state: "warn" },
      { label: "Named reviewer", meta: "Ready for sign-off", state: "active" },
    ],
    footer: "Automation cannot sign",
    stamp: "For review",
    stampTone: "warn",
  },
  {
    id: "tally",
    line: "I follow the invoice, check the cost owner and answer from the ledger.",
    windowTitle: "Month-end close",
    windowMeta: "March · 12 of 14",
    rows: [
      { label: "Invoice #1042", meta: "Matched to the ledger", state: "done" },
      { label: "Cost owner", meta: "Finance · confirmed", state: "done" },
      { label: "Close task", meta: "Two items left", state: "active" },
    ],
    footer: "Every line ties back",
    stamp: "In balance",
    stampTone: "green",
  },
];

export const WILDWORK_SPOTLIGHT: readonly WildworkSpotlightItem[] = FEATURED.map(
  (item) => {
    const crew = CREW_AT_WORK.find((entry) => entry.id === item.id);
    if (!crew) throw new Error(`No Wildwork realm exists for worker ${item.id}.`);
    return {
      ...item,
      name: crew.name,
      department: crew.department,
      realm: crew.realm,
      species: crew.species,
      atWork: crew.atWork,
      palette: crew.palette,
    };
  },
);
