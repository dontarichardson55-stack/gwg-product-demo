import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProofCrewCharacter } from "./proofCrew";
import { WildworkRealmScene } from "./WildworkRealmScene";
import { WildworkSpotlight } from "./WildworkSpotlight";
import {
  CREW_ADD,
  CREW_AT_WORK,
  CREW_FOR,
  CREW_LEVELS,
} from "../../data/gwgWorkforceCharacters";
import { WORKER_WORLD } from "../../data/workerWorlds";
import { WILDWORK_BOTS } from "../../lib/wildworkBots";

/**
 * The Wildwork atlas: ten department realms in one field-guide grid.
 * Each card pairs the realm scene with the worker's name, department and
 * fixed job. The spotlight above zooms into a few workers at work.
 */
function WorldMap() {
  return (
    <div className="gx2-worldmap">
      <div className="gx2-worldmap__head">
        <p className="gx2-worldmap__legend">
          <b>{WORKER_WORLD.name}</b> · ten departments, one AI workforce
        </p>
      </div>
      <ol className="gx2-crew__grid" aria-label="The ten Wildwork department realms">
        {CREW_AT_WORK.map((crew) => (
          <li
            key={crew.id}
            className="gx2-crew__card"
            style={
              {
                "--card-accent": crew.palette.accent,
                "--card-sky1": crew.palette.sky1,
                "--card-sky2": crew.palette.sky2,
              } as CSSProperties
            }
          >
            <div className="gx2-crew__scene">
              <WildworkRealmScene id={crew.id} />
              <span className="gx2-crew__dim">{crew.dimension}</span>
            </div>
            <div className="gx2-crew__body">
              <div className="gx2-crew__titleline">
                <b className="gx2-crew__realm">{crew.realm}</b>
                <span className="gx2-crew__species">{crew.species}</span>
              </div>
              <p className="gx2-crew__id">
                <b className="gx2-crew__name">{crew.name}</b>
                <span className="gx2-crew__role">{crew.department}</span>
              </p>
              <p className="gx2-crew__job">{crew.atWork}</p>
              <p className="gx2-crew__foundation">
                <span>Foundation</span>
                {crew.foundation}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Public landing section: the World of Workers.
 *
 * "Wildwork" is a nature world with ten realms, one per company department.
 * A spotlight isolates a few realm workers at work, then the atlas shows all
 * ten realms and their fixed Wild Work Galaxy jobs. The section closes with the three
 * levels of Wild Work Galaxy and the company ability to add its own workers: employees
 * propose, their admin approves, and the company builds on the foundation or
 * plugs in an external agent or bot.
 */
export function WorldOfWorkersSection({ demoMode = false }: { demoMode?: boolean }) {
  const primaryHref = demoMode ? "/walkthrough?view=workers&tab=add" : "/my-workers";
  const secondaryHref = demoMode ? "/walkthrough?view=workers&tab=propose" : "/my-workers#propose";
  const botsHref = demoMode ? "/walkthrough?view=workers&tab=bots" : "/my-workers#proposal-bots";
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
            <p className="gx2-crew__eyebrow">{WORKER_WORLD.eyebrow}</p>
            <h2 id="gx2-crew-title">
              Welcome to
              <br />
              <span>Wildwork.</span>
            </h2>
          </div>
          <div className="gx2-crew__thesis">
            <p className="gx2-crew__lead">{WORKER_WORLD.lead}</p>
            <p className="gx2-crew__note">{WORKER_WORLD.note}</p>
          </div>
        </div>

        <WildworkSpotlight />

        <WorldMap />

        <div className="gx2-crew__bots" aria-labelledby="gx2-crew-bots-title">
          <div className="gx2-crew__bots-head">
            <h3 id="gx2-crew-bots-title">World of Workers bots</h3>
            <Link to={botsHref} className="gx2-crew__bots-link">
              Open the bots
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
          <ul className="gx2-crew__botlist">
            {WILDWORK_BOTS.map((bot) => (
              <li key={bot.id}>
                <Link to={botsHref} className="gx2-crew__botchip">
                  <ProofCrewCharacter name={bot.workerId} size={26} decorative />
                  <b>{bot.name}</b>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <ol className="gx2-crew__flow" aria-label="The three levels of Wild Work Galaxy">
          {CREW_LEVELS.map((step) => (
            <li key={step.n}>
              <span aria-hidden="true">{step.n}</span>
              <b>
                {step.level} · {step.title}
              </b>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="gx2-crew__for">
          {CREW_FOR.map((card) => {
            const inner = (
              <>
                <small>{card.label}</small>
                <b>{card.title}</b>
                <p>{card.body}</p>
                <span className="gx2-crew__forcta">
                  {card.cta}
                  {card.internal ? (
                    <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                  )}
                </span>
              </>
            );
            if (demoMode) {
              return card.id === "company" ? (
                <a key={card.id} href={card.href} className="gx2-crew__forcard">
                  {inner}
                </a>
              ) : (
                <Link
                  key={card.id}
                  to={`/walkthrough?view=workers&tab=${card.id === "you" ? "add" : "foundations"}`}
                  className="gx2-crew__forcard"
                >
                  {inner}
                </Link>
              );
            }
            return card.internal ? (
              <Link key={card.id} to={card.href} className="gx2-crew__forcard">
                {inner}
              </Link>
            ) : (
              <a key={card.id} href={card.href} className="gx2-crew__forcard">
                {inner}
              </a>
            );
          })}
        </div>

        <div className="gx2-crew__add" id="add-worker">
          <div className="gx2-crew__add-copy">
            <span className="gx2-crew__add-eyebrow">{CREW_ADD.eyebrow}</span>
            <h3>{CREW_ADD.title}</h3>
            <p>{CREW_ADD.body}</p>
          </div>
          <div className="gx2-crew__add-side">
            <ol>
              {CREW_ADD.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="gx2-crew__add-cta">
              <Link to={primaryHref} className="gx2-btn gx2-btn--signal">
                {CREW_ADD.primaryCta}
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link to={secondaryHref} className="gx2-btn gx2-btn--outline gx2-btn--outline-light">
                {CREW_ADD.secondaryCta}
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
