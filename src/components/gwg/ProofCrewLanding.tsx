import { GraduationCap, ShieldCheck, Workflow } from "lucide-react";
import { WildworkSpotlight } from "./WildworkSpotlight";
import { WildworkSuite } from "./WildworkSuite";
import { WorkerPuck } from "./LandingGuides";
import { PILLAR_WORKERS } from "../../data/landingGuides";
import { workforceStory } from "../../data/gwgLandingData";

const PILLAR_ICONS = {
  wfd: GraduationCap,
  wild: Workflow,
  compliance: ShieldCheck,
} as const;

/**
 * Public landing section: who we are and what we do.
 *
 * The story leads with workforce development: onboarding, training and
 * continuous learning. Wildworkers come second, as the AI teammates that
 * improve department communication, workflow and task completion. Compliance
 * closes the row with policy, evidence and signed records. The spotlight below
 * lets a visitor click through five realm workers in those three dimensions,
 * names the other realm workers, then opens the suite constellation: fourteen
 * GWG suite specialists covering the learning engine, work engine, trust and
 * proof, and the build and connect layer.
 */
export function WorldOfWorkersSection() {
  return (
    <section
      id="crew"
      className="gx2-band gx2-crew-band"
      aria-labelledby="gx2-crew-title"
      data-reveal
    >
      <div className="gx2-shell">
        <div className="gx2-crew__head">
          <div className="gx2-crew__intro">
            <p className="gx2-crew__eyebrow">{workforceStory.eyebrow}</p>
            <h2 id="gx2-crew-title" className="gx2-crew__title--wfd">
              {workforceStory.title}
              <br />
              <span>{workforceStory.titleAccent}</span>
            </h2>
          </div>
          <div className="gx2-crew__thesis">
            <p className="gx2-crew__lead">{workforceStory.lead}</p>
            <p className="gx2-crew__note">{workforceStory.note}</p>
          </div>
        </div>

        <ol className="gx2-pillars" aria-label="What Wild Work Galaxy does">
          {workforceStory.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <li
                key={pillar.id}
                className={`gx2-pillar gx2-pillar--${pillar.id}`}
              >
                <div className="gx2-pillar__top">
                  <span className="gx2-pillar__n">{pillar.n}</span>
                  <WorkerPuck
                    id={PILLAR_WORKERS[pillar.id]}
                    size={46}
                    className="gx2-pillar__puck"
                  />
                  <span className="gx2-pillar__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.9} />
                  </span>
                </div>
                <span className="gx2-pillar__label">{pillar.label}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
                <ul className="gx2-pillar__chips" aria-label={pillar.label}>
                  {pillar.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        <WildworkSpotlight />

        <WildworkSuite />
      </div>
    </section>
  );
}
