// One source of truth for the Starwood platform showcase routes.
//
// The demo Worker maps clean app paths to the /platform/ showcase, and the
// showcase maps guide links to the same views. Both read the page lists here,
// so a new workspace page, owner tab or backend route appears in both.

export const WORKSPACE_PAGES = [
  ["/profile", "Profile", "Your role path, starting trace and next measured step.", "Set a goal"],
  ["/learning", "Learning", "Short lessons, practice drills and applied tasks built from your written standard.", "Open lesson"],
  ["/coach", "Learning Coach", "A coaching guide that reads your record and asks the next useful question.", "Start a session"],
  ["/programs", "Programs", "Each program moves from a fixed start to dated evidence.", "New program"],
  ["/scorecards", "Scorecards", "Dated, sealed records held for two different approvers.", "Open scorecards"],
  ["/workforce-intelligence", "Workforce Intel", "Recorded evidence shows where skills grow and where gaps stay open.", "Open report"],
  ["/workforce-map", "Workforce Map", "People and agents on one read-only map, with every handoff named.", "Open map"],
  ["/my-workers", "My Workers", "Name your Wild Worker, choose its look and sound, and keep its job clear.", "Build a worker"],
  ["/team", "Team", "Roster, roles, assignments and the evidence each team member holds.", "Manage team"],
  ["/activity", "Activity", "A dated feed of reviews, observations and completed practice.", "Open activity"],
  ["/compare-learning", "Compare", "Compare cohorts on the same measured standard without pooling guesses.", "Compare cohorts"],
  ["/admin/integrations", "Integrations", "Connected services show what is recorded and what is still unknown.", "Open connections"],
  ["/instruments", "Instruments", "Survey instruments and rubrics, with recorded reliability evidence.", "Open instruments"],
  ["/compliance", "Compliance", "Policy evidence lines up with dates, owners and review decisions.", "Open compliance"],
  ["/evaluation", "Evaluation", "Curriculum and assessment quality checks with named reviewers.", "Open evaluation"],
  ["/pretest", "Pretest", "A fixed starting check so every later score compares like with like.", "Open pretest"],
  ["/credentials", "Credentials", "Sealed scorecards and verification IDs ready to share.", "Open credentials"],
  ["/proof", "Proof Center", "Evidence-backed due diligence without learner-level exposure.", "Open proof center"],
  ["/admin", "Admin", "Company roles, approvals and workspace settings stay separate and dated.", "Open admin"],
];

export const BACKEND_PAGES = [
  ["/admin/engineering", "Engineering"],
  ["/admin/engineering/finops", "FinOps"],
  ["/admin/engineering/mli", "MLI integrity"],
  ["/admin/engineering/deployment-delivery", "Deployment delivery"],
  ["/admin/engineering/pipeline", "Pipeline"],
  ["/admin/engineering/compliance", "Compliance"],
  ["/admin/engineering/notifications", "Notifications"],
  ["/admin/engineering/reliability", "Reliability"],
  ["/admin/engineering/platform", "Platform"],
];

export const OWNER_TABS = [
  "overview",
  "companies",
  "admissions",
  "billing",
  "bots",
  "services",
  "staff",
  "approvals",
  "audit",
  "config",
];

const WORKSPACE_CLEAN_PATHS = new Set(WORKSPACE_PAGES.map(([path]) => path));
const BACKEND_CLEAN_PATHS = [...BACKEND_PAGES]
  .map(([path]) => path)
  .sort((a, b) => b.length - a.length);

/**
 * Map any app path to its showcase view. The result carries `view` plus the
 * query parts the showcase reads (`path`, `tab` or `page`).
 */
export function showcaseViewFor(pathname, searchParams) {
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  const view = (name, extra = {}) => ({ view: name, ...extra });
  if (cleaned === "/" || cleaned === "/dashboard" || cleaned === "/walkthrough") {
    return view("dashboard");
  }
  if (cleaned === "/owner/sign-in" || cleaned === "/owner-signin") {
    return view("public", { page: "ownerSignIn" });
  }
  if (cleaned === "/owner") {
    const tab = searchParams.get("tab") ?? "overview";
    return view("owner", { tab: OWNER_TABS.includes(tab) ? tab : "overview" });
  }
  if (cleaned.startsWith("/owner/")) {
    const tab = cleaned.slice("/owner/".length);
    return view("owner", { tab: OWNER_TABS.includes(tab) ? tab : "overview" });
  }
  if (cleaned.startsWith("/admin/engineering")) {
    const backend = BACKEND_CLEAN_PATHS.find(
      (path) => cleaned === path || cleaned.startsWith(`${path}/`),
    ) ?? "/admin/engineering";
    return view("backend", { path: backend });
  }
  if (WORKSPACE_CLEAN_PATHS.has(cleaned)) return view("workspace", { path: cleaned });
  if (cleaned === "/guest" || cleaned === "/studio") return view("public", { page: "guest" });
  if (cleaned === "/verify") return view("public", { page: "verify" });
  if (cleaned === "/auth" || cleaned === "/signin" || cleaned === "/login") return view("public", { page: "auth" });
  return view("public", { page: "notFound" });
}

/** The showcase query string for a path, for example `?view=owner&tab=billing`. */
export function showcaseQueryFor(pathname, searchParams) {
  const { view, ...extra } = showcaseViewFor(pathname, searchParams);
  const query = new URLSearchParams({ view, ...extra });
  return `?${query.toString()}`;
}
