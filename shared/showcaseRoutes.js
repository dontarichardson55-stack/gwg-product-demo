// One source of truth for the customer-facing Starwood demo showcase routes.
//
// The demo Worker maps clean app paths to the /platform/ showcase, and the
// showcase maps link clicks to the same views. Both read the page list here,
// so every customer workspace page appears in both. Internal operator paths
// (owner console, engineering consoles) are not part of the public demo and
// land on the themed page-not-found view.

export const WORKSPACE_PAGES = [
  ["/profile", "Profile", "Your role path, starting trace and next measured step.", "Set a goal"],
  ["/learning", "Learning path", "Short lessons, practice drills and applied tasks built from your written standard.", "Open lesson"],
  ["/classroom", "Virtual Classroom", "A live room for practice with a shared board, class pulse and a dated journal.", "Join a session"],
  ["/coach", "Learning Coach", "A coaching guide that reads your record and asks the next useful question.", "Start a session"],
  ["/programs", "Programs", "Each program moves from a fixed start to dated evidence.", "New program"],
  ["/scorecards", "Scorecards", "Dated, sealed records held for two different approvers.", "Open scorecards"],
  ["/proof", "Evidence & Proof", "Every claim traces to a dated record. Share the proof, not private learner notes.", "Open proof center"],
  ["/credentials", "Credentials", "Sealed scorecards and verification IDs ready to share.", "Open credentials"],
  ["/pretest", "Pretest", "A fixed starting check so every later score compares like with like.", "Open pretest"],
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
  ["/admin", "Workspace admin", "Company roles, approvals and workspace settings stay separate and dated.", "Open workspace admin"],
];

const WORKSPACE_CLEAN_PATHS = new Set(WORKSPACE_PAGES.map(([path]) => path));

/**
 * Map any app path to its showcase view. The result carries `view` plus the
 * query parts the showcase reads (`path`, `tab` or `page`).
 */
export function showcaseViewFor(pathname) {
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  const view = (name, extra = {}) => ({ view: name, ...extra });
  if (cleaned === "/") return view("landing");
  if (cleaned === "/dashboard" || cleaned === "/walkthrough") return view("dashboard");
  if (cleaned === "/wild-workers") return view("wildworkers");
  if (WORKSPACE_CLEAN_PATHS.has(cleaned)) return view("workspace", { path: cleaned });
  if (cleaned === "/guest" || cleaned === "/studio") return view("public", { page: "guest" });
  if (cleaned === "/verify") return view("public", { page: "verify" });
  if (cleaned === "/auth" || cleaned === "/signin" || cleaned === "/login") return view("public", { page: "auth" });
  return view("public", { page: "notFound" });
}

/** The showcase query string for a path, for example `?view=workspace&path=%2Fclassroom`. */
export function showcaseQueryFor(pathname) {
  const { view, ...extra } = showcaseViewFor(pathname);
  const query = new URLSearchParams({ view, ...extra });
  return `?${query.toString()}`;
}

// Guest walkthrough tours start on the surface that fits the visitor's question.
// The landing page, the Worker and the showcase all read this one table.
export const GUEST_TOUR_VIEWS = {
  classroom: { view: "workspace", path: "/classroom" },
  learner: { view: "workspace", path: "/learning" },
  manager: { view: "dashboard" },
  evidence: { view: "workspace", path: "/scorecards" },
};

/** The showcase query string for a guest tour id, or null for an unknown tour. */
export function guestTourQueryFor(tourId) {
  if (typeof tourId !== "string" || !Object.hasOwn(GUEST_TOUR_VIEWS, tourId)) return null;
  const { view, ...extra } = GUEST_TOUR_VIEWS[tourId];
  const query = new URLSearchParams({ view, ...extra });
  return `?${query.toString()}`;
}
