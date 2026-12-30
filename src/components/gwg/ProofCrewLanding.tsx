import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProofCrewCharacter, type ProofCrewName } from "./proofCrew";
import { WildworkRealmScene } from "./WildworkRealmScene";
import {
  CREW_ADD,
  CREW_AT_WORK,
  CREW_FOR,
  CREW_LEVELS,
} from "../../data/gwgWorkforceCharacters";
import { WORKER_WORLD } from "../../data/workerWorlds";
import { WILDWORK_BOTS } from "../../lib/wildworkBots";

/** Small line symbol used beside each realm plate. */
function RealmGlyph({ id }: { id: ProofCrewName }) {
  const line = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" className="gx2-glyph">
      {id === "dub" && (
        <>
          <path {...line} d="M16 5 L11 13 H21 Z" />
          <rect {...line} x="9" y="13" width="14" height="12" rx="4" />
          <path {...line} d="M16 25 V29 M7 20 H4 M28 20 H25" />
        </>
      )}
      {id === "doer" && (
        <>
          <path {...line} d="M4 19 C8 14 12 24 16 19 S24 14 28 19" />
          <path {...line} d="M4 25 C8 20 12 30 16 25 S24 20 28 25" />
          <circle {...line} cx="22" cy="9" r="4" />
        </>
      )}
      {id === "coach" && (
        <>
          <path {...line} d="M6 26 C6 12 16 6 26 6 C26 18 18 26 8 26 Z" />
          <path {...line} d="M8 26 L20 14" />
        </>
      )}
      {id === "gapz" && (
        <>
          <circle {...line} cx="6" cy="25" r="3.4" />
          <circle {...line} cx="15" cy="17" r="3.4" />
          <circle {...line} cx="24" cy="9" r="3.4" />
          <path {...line} d="M9 23 L12 20 M18 15 L21 12" />
        </>
      )}
      {id === "stan" && (
        <>
          <path {...line} d="M3 26 L12 9 L17 18 L21 12 L29 26 Z" />
          <path {...line} d="M12 9 V13 M12 13 L9.5 15 M12 13 L14.5 15" />
        </>
      )}
      {id === "proofer" && (
        <>
          <circle {...line} cx="14" cy="14" r="8" />
          <path {...line} d="M20 20 L28 28" />
          <path {...line} d="M11 14 Q14 11 17 14" />
        </>
      )}
      {id === "sig" && (
        <path
          {...line}
          d="M16 4 L19.2 10.6 L26.5 11.6 L21.2 16.7 L22.5 24 L16 20.5 L9.5 24 L10.8 16.7 L5.5 11.6 L12.8 10.6 Z"
        />
      )}
      {id === "handy" && (
        <>
          <path {...line} d="M4 22 C4 13 11 9 16 9 S28 13 28 22" />
          <path {...line} d="M2 22 H30 M16 9 V22 M8 22 V18 M24 22 V18" />
        </>
      )}
      {id === "tally" && (
        <>
          <circle {...line} cx="16" cy="16" r="11" />
          <circle cx="16" cy="9" r="2" fill="currentColor" />
          <circle cx="22" cy="13" r="2" fill="currentColor" />
          <circle cx="22" cy="20" r="2" fill="currentColor" />
          <circle cx="16" cy="23" r="2" fill="currentColor" />
          <circle cx="10" cy="19" r="2" fill="currentColor" />
          <circle cx="10" cy="12" r="2" fill="currentColor" />
        </>
      )}
      {id === "scout" && (
        <>
          <circle {...line} cx="16" cy="16" r="6" />
          <path
            {...line}
            d="M16 4 V7 M16 25 V28 M4 16 H7 M25 16 H28 M7.5 7.5 L9.6 9.6 M22.4 22.4 L24.5 24.5 M24.5 7.5 L22.4 9.6 M9.6 22.4 L7.5 24.5"
          />
        </>
      )}
    </svg>
  );
}

/** The Wildwork atlas: ten realm worlds linked in one night-sky panel. */
function WorldMap() {
  return (
    <div
      className="gx2-worldmap"
      role="img"
      aria-label="Map of Wildwork: ten department realms linked in one galaxy, one realm worker for each department"
    >
      <div className="gx2-worldmap__sky" aria-hidden="true">
        <span className="gx2-worldmap__aurora gx2-worldmap__aurora--a" />
        <span className="gx2-worldmap__aurora gx2-worldmap__aurora--b" />
        <span className="gx2-worldmap__planet" />
        <svg
          className="gx2-worldmap__orbits"
          viewBox="0 0 1200 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M-20 170 C 140 40, 320 250, 520 140 S 860 60, 1040 160 S 1190 200, 1230 130" />
          <path d="M-20 220 C 160 120, 360 300, 580 210 S 900 130, 1060 220 S 1190 240, 1230 210" />
        </svg>
        {Array.from({ length: 26 }).map((_, index) => (
          <span
            key={index}
            className={`gx2-worldmap__star gx2-worldmap__star--${(index % 4) + 1}`}
            style={{
              left: `${(index * 37 + 9) % 97}%`,
              top: `${(index * 53 + 11) % 86}%`,
            }}
          />
        ))}
      </div>
      <ol className="gx2-worldmap__realms">
        {CREW_AT_WORK.map((crew) => (
          <li key={crew.id} className="gx2-worldmap__realm">
            <span
              className="gx2-worldmap__orb"
              style={
                {
                  "--orb-1": crew.palette.sky1,
                  "--orb-2": crew.palette.sky2,
                  "--orb-accent": crew.palette.accent,
                } as CSSProperties
              }
            >
              <ProofCrewCharacter name={crew.id} size={46} decorative />
              <span className="gx2-worldmap__spark" aria-hidden="true" />
            </span>
            <span className="gx2-worldmap__label">{crew.realm}</span>
          </li>
        ))}
      </ol>
      <p className="gx2-worldmap__legend">
        <b>{WORKER_WORLD.name}</b> · ten departments, one AI workforce
      </p>
    </div>
  );
}

/**
 * Public landing section: the World of Workers.
 *
 * "Wildwork" is a nature world with ten realms, one per company department.
 * Each realm shows its worker, species, setting and fixed GWG job. The section
 * sets out the three levels of GWG and closes with the company ability to add
 * its own workers: employees propose, their admin approves, and the company
 * builds on the foundation or plugs in an external agent or bot.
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

        <ul className="gx2-crew__grid">
          {CREW_AT_WORK.map((crew) => (
            <li
              key={crew.id}
              className="gx2-crew__card"
              style={
                {
                  "--card-accent": crew.palette.accent,
                  "--card-ink": crew.palette.ink,
                  "--card-sky1": crew.palette.sky1,
                  "--card-sky2": crew.palette.sky2,
                } as CSSProperties
              }
            >
              <div className="gx2-crew__scene">
                <WildworkRealmScene id={crew.id} />
                <div className="gx2-crew__scene-top">
                  <span className="gx2-crew__dim">{crew.dimension}</span>
                  <RealmGlyph id={crew.id} />
                </div>
              </div>
              <div className="gx2-crew__body">
                <div className="gx2-crew__titleline">
                  <b className="gx2-crew__realm">{crew.realm}</b>
                  <span className="gx2-crew__species">{crew.species}</span>
                </div>
                <p className="gx2-crew__setting">{crew.setting}</p>
                <div className="gx2-crew__id">
                  <b className="gx2-crew__name">{crew.name}</b>
                  <span className="gx2-crew__role">{crew.role}</span>
                </div>
                <p className="gx2-crew__job">{crew.atWork}</p>
                <span className="gx2-crew__tag">{crew.foundation}</span>
              </div>
            </li>
          ))}
        </ul>

        <ol className="gx2-crew__flow" aria-label="The three levels of GWG">
          {CREW_LEVELS.map((step) => (
            <li key={step.n}>
              <span aria-hidden="true">{step.n}</span>
              <b>{step.level} · {step.title}</b>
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
