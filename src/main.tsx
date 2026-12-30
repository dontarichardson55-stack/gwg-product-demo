import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router";
import { ConnectionsProvider } from "./lib/connections";
import GwgLanding from "./pages/GwgLanding";
import "./demo.css";

const DemoNotice = lazy(() => import("./pages/DemoNotice"));
const ClassroomStudy = lazy(() =>
  import("./pages/Studies").then((module) => ({ default: module.ClassroomStudy })),
);
const StudioStudy = lazy(() =>
  import("./pages/Studies").then((module) => ({ default: module.StudioStudy })),
);

function DemoLoading() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#10110d",
        color: "#f3f0e8",
        fontFamily: "monospace",
        fontSize: 11,
        letterSpacing: "0.18em",
      }}
    >
      LOADING SAMPLE WORKSPACE
    </div>
  );
}

function PublicClassroom() {
  return (
    <div className="fieldwork">
      <ClassroomStudy />
    </div>
  );
}

function PublicStudio() {
  const navigate = useNavigate();
  return (
    <div className="fieldwork">
      <StudioStudy
        onScreen={(next) => navigate(next === "classroom" ? "/guest" : "/")}
      />
    </div>
  );
}

/**
 * Public demo shell.
 *
 * The landing page's links go to real destinations instead of looping back to
 * itself: the sample workspace is fully built here, and the surfaces that need
 * a signed-in workspace land on a page that explains why they are not part of
 * the static demo.
 */
function DemoApp() {
  // The comparison harness builds the demo under /demo/ next to the platform
  // build; the deployed demo is built at the root. BASE_URL keeps the router
  // correct for both without a second entry point.
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  return (
    <ConnectionsProvider>
      <BrowserRouter basename={base || "/"}>
        <Suspense fallback={<DemoLoading />}>
          <Routes>
            <Route path="/" element={<GwgLanding />} />
            <Route path="/guest" element={<PublicClassroom />} />
            <Route path="/walkthrough" element={<PublicStudio />} />
            <Route
              path="/my-workers"
              element={
                <DemoNotice
                  eyebrow="My Workers"
                  title="My Workers lives inside the signed-in platform."
                  body="In the full platform, each employee names a Wildwork worker from one of ten department foundations and chooses how it looks and sounds. Its job stays the same. My Workers also introduces the fourteen GWG-owned suite specialists: fixed guides for the rest of Wild Work Galaxy that cannot be personalized. Anyone can propose a worker for a new role; a company admin reviews and approves it, then the company team builds it on the GWG foundation inside the security rules or plugs in an external agent or bot. Open the World of Workers tab in the sample workspace to meet the ten realm workers, the suite guides and the team room."
                  actionHref="/walkthrough?view=workers&tab=suite"
                  actionLabel="Meet the Wildworkers"
                />
              }
            />
            <Route
              path="/workforce-map"
              element={
                <DemoNotice
                  eyebrow="Workforce Map"
                  title="The Workforce Map lives inside the signed-in platform."
                  body="In the full platform, the read-only map draws the people chart and the agent chart from live records, and marks the link between a person and an agent handoff as Missing when no record supports it. This public demo has no live company records; the World of Workers tab shows how people, department workers, external bots and handoffs fit together."
                  actionHref="/walkthrough?view=workers&tab=add"
                  actionLabel="Open World of Workers"
                />
              }
            />
            <Route
              path="/auth"
              element={
                <DemoNotice
                  eyebrow="Sign in"
                  title="Sign-in is not available in this demo."
                  body="This public demo does not include accounts or sign-in, and it never shows customer records. The sample workspace is the interactive part of the demo, including the learning engine and the work tools. A guided walkthrough with our team covers setup, the learner experience, approved automation and the records your organization needs."
                />
              }
            />
            <Route path="/dashboard" element={<PublicStudio />} />
            <Route
              path="/content"
              element={
                <DemoNotice
                  eyebrow="Catalog"
                  title="The catalog and work tools live in a signed-in workspace."
                  body="Fixed-start paths, authors, written-standard drafts and approved helpers belong to each company. The demo cannot show a real catalog or live connection, but the sample workspace includes an illustrative sample company view with invented records. It is not a customer catalog or a customer relationship."
                />
              }
            />
            <Route
              path="/verify"
              element={
                <DemoNotice
                  eyebrow="Credentials"
                  title="Credential verification needs a live record."
                  body="Verifying a credential means checking a signed scorecard from a named reviewer against a live workspace. The demo carries sample scorecards only, so there is nothing here to verify."
                />
              }
            />
            <Route
              path="*"
              element={
                <DemoNotice
                  eyebrow="Page not found"
                  title="That page is not part of this demo."
                  body="This public demo includes the landing page and the sample workspace, with its learning engine and work tools. Anything else belongs to the signed-in platform."
                />
              }
            />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ConnectionsProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DemoApp />
  </StrictMode>,
);
