import { usePublicSession } from "@/hooks/use-auth";
import { usePublicPage } from "@/lib/usePublicPage";
import {
  PyxisAtWork,
  PyxisCastStrip,
  PyxisCrewRoster,
  PyxisDemo,
  PyxisFooter,
  PyxisFor,
  PyxisHeader,
  PyxisHero,
  PyxisModelNeutral,
  PyxisOutcomes,
  PyxisRoutines,
  PyxisTeam,
  PyxisTrust,
} from "@/components/gwg/PyxisKit";
import "@/gwg-next.css";
import "@/gwg-workforce.css";
import "@/gwg-fieldguide.css";
import "@/gwg-pyxis.css";

/**
 * Public Wild Workers page.
 *
 * The same storybook world as the landing page, with the whole crew: the Wild
 * World banner, a few featured Wild Workers, "Pyxis for" tabs, one worker at
 * work, routines, the full 24-character roster (ten department workers and
 * fourteen suite specialists), teams, outcomes, the model-neutral note, the
 * trust band and the demo ask.
 */
export default function WildWorkers() {
  const session = usePublicSession();
  usePublicPage();

  return (
    <div className="px gx2-lite px-workers" id="top">
      <a className="px-skip" href="#px-main">
        Skip to content
      </a>
      <PyxisHeader variant="workers" signedIn={session.status === "signed_in"} />
      <main id="px-main" tabIndex={-1}>
        <PyxisHero variant="workers" session={session} />
        <PyxisCastStrip foot={false} />
        <PyxisFor anchorBase="/" />
        <PyxisAtWork moreLink={false} />
        <PyxisRoutines onWorkersPage />
        <PyxisCrewRoster />
        <PyxisTeam />
        <PyxisOutcomes />
        <PyxisModelNeutral />
        <PyxisTrust id="trust" />
        <PyxisDemo />
      </main>
      <PyxisFooter variant="workers" />
    </div>
  );
}
