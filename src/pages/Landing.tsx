import { usePublicSession } from "@/hooks/use-auth";
import { usePublicPage } from "@/lib/usePublicPage";
import {
  PyxisCastStrip,
  PyxisDemo,
  PyxisFooter,
  PyxisGuest,
  PyxisHeader,
  PyxisHero,
  PyxisSecurity,
} from "@/components/gwg/PyxisKit";
import {
  PyxisPillars,
  PyxisStack,
  PyxisTrustCompact,
  PyxisWhy,
} from "@/components/gwg/PyxisLandingShort";
import "@/gwg-next.css";
import "@/gwg-workforce.css";
import "@/gwg-fieldguide.css";
import "@/gwg-pyxis.css";

/**
 * Public landing page for Pyxis — World of Workers.
 *
 * LOCKED: the owner approved this landing page. Keep it as it is; do not
 * replace or redesign it unless the owner asks.
 *
 * The landing stays short and carries only what a buyer needs: the promise,
 * one Wild Worker finishing a real task in each of the three pillars
 * (workforce development, department workflow and compliance), why Pyxis is
 * different, the platform and build layer, trust, security, and the two ways
 * in (request a demo or take a guest walkthrough). The four landing-only
 * sections live in PyxisLandingShort.tsx, shared with the demo landing. The
 * full story — the crew roster, routines, the team room and outcomes — lives
 * on /wild-workers.
 */
export default function Landing() {
  const session = usePublicSession();
  usePublicPage();

  return (
    <div className="px gx2-lite px-landing" id="top">
      <a className="px-skip" href="#px-main">
        Skip to content
      </a>
      <PyxisHeader variant="landing" signedIn={session.status === "signed_in"} />
      <main id="px-main" tabIndex={-1}>
        <PyxisHero variant="landing" session={session} />
        <PyxisCastStrip />
        <PyxisPillars />
        <PyxisWhy />
        <PyxisStack />
        <PyxisTrustCompact />
        <PyxisSecurity />
        <PyxisDemo />
        <PyxisGuest />
      </main>
      <PyxisFooter variant="landing" />
    </div>
  );
}
