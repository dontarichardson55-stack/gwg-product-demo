import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router";
import { ConnectionsProvider } from "./lib/connections";
import GwgLanding from "./pages/GwgLanding";
import "./demo.css";

const DemoNotice = lazy(() => import("./pages/DemoNotice"));
const DesignStudy = lazy(() =>
  import("./pages/DesignStudy").then((module) => ({ default: module.default })),
);
const ClassroomStudy = lazy(() =>
  import("./pages/DesignStudy").then((module) => ({ default: module.ClassroomStudy })),
);
const StudioStudy = lazy(() =>
  import("./pages/DesignStudy").then((module) => ({ default: module.StudioStudy })),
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
 * itself: the guest walkthrough is fully built here, and the surfaces that need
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
            <Route path="/design" element={<DesignStudy />} />
            <Route path="/guest" element={<PublicClassroom />} />
            <Route path="/walkthrough" element={<PublicStudio />} />
            <Route
              path="/auth"
              element={
                <DemoNotice
                  eyebrow="Sign in"
                  title="Sign-in is not available in this demo."
                  body="This public demo does not include accounts or sign-in, and it never shows customer records. The guest walkthrough is the interactive part of the demo. A guided walkthrough with our team covers setup, the learner experience, and the evidence your organization needs."
                />
              }
            />
            <Route path="/dashboard" element={<PublicStudio />} />
            <Route
              path="/content"
              element={
                <DemoNotice
                  eyebrow="Catalog"
                  title="The program catalog is part of a signed-in workspace."
                  body="Onboarding, training and continuous-learning programs are scoped to an organization. The demo cannot show a real catalog, but the guest walkthrough includes an illustrative logistics sample. It is not a customer catalog or a customer relationship."
                />
              }
            />
            <Route
              path="/verify"
              element={
                <DemoNotice
                  eyebrow="Credentials"
                  title="Credential verification needs a live record."
                  body="Verifying a credential means checking a sealed scorecard against a live workspace. The demo carries sample scorecards only, so there is nothing here to verify."
                />
              }
            />
            <Route
              path="*"
              element={
                <DemoNotice
                  eyebrow="Page not found"
                  title="That page is not part of this demo."
                  body="This public demo includes the landing page and the guest walkthrough. Anything else belongs to the signed-in platform."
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
