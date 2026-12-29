import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProofCrewCharacter, type ProofCrewName } from "./proofCrew";
import {
  AGENT_ROWS,
  CHART_RULES,
  CREW_AT_WORK,
  CREW_FLOW,
  CREW_FOR,
  PEOPLE_ROWS,
  SCORECARD_ROWS,
  SECOND_WORKFORCE,
} from "../../data/gwgWorkforceCharacters";
import { WORKER_WORLD } from "../../data/workerWorlds";

/** Small flat realm symbol used on the Wildwork map and realm cards. */
function RealmGlyph({ id }: { id: ProofCrewName }) {
  const line = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true" className="gx2-glyph">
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

/** The Wildwork map: ten realm orbs linked in one night-sky panel. */
function WorldMap() {
  return (
    <div
      className="gx2-worldmap"
      role="img"
      aria-label="Map of Wildwork: ten realms linked in one galaxy, one for each GWG foundation character"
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
              <RealmGlyph id={crew.id} />
            </span>
            <span className="gx2-worldmap__label">{crew.realm}</span>
          </li>
        ))}
      </ol>
      <p className="gx2-worldmap__legend">
        <b>{WORKER_WORLD.name}</b> · ten realms, one workforce
      </p>
    </div>
  );
}

/**
 * Public landing section: the World of Workers.
 *
 * "Wildwork" is a nature world with ten realms, one per foundation character.
 * Each realm is its own dimension and shows its character, species, gift and
 * fixed GWG foundation. The section links to My Workers and the Workforce Map.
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
          <div>
            <p className="gx2-crew__eyebrow">{WORKER_WORLD.eyebrow}</p>
            <h2 id="gx2-crew-title">
              Welcome to
              <br />
              <span>Wildwork.</span>
            </h2>
          </div>
          <div className="gx2-crew__intro">
            <p>{WORKER_WORLD.lead}</p>
            <p className="gx2-crew__note">{WORKER_WORLD.note}</p>
          </div>
        </div>

        <WorldMap />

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
              <div className="gx2-crew__stage">
                <div className="gx2-crew__stage-top">
                  <span className="gx2-crew__dim">{crew.dimension}</span>
                  <RealmGlyph id={crew.id} />
                </div>
                <div className="gx2-crew__planet">
                  <span className="gx2-crew__orbit" aria-hidden="true" />
                  <ProofCrewCharacter name={crew.id} size={76} />
                </div>
                <div className="gx2-crew__stage-foot">
                  <b className="gx2-crew__realm">{crew.realm}</b>
                  <span className="gx2-crew__species">{crew.species}</span>
                  <p className="gx2-crew__setting">{crew.setting}</p>
                </div>
              </div>
              <div className="gx2-crew__id">
                <b className="gx2-crew__name">{crew.name}</b>
                <span className="gx2-crew__role">{crew.role}</span>
              </div>
              <p className="gx2-crew__job">{crew.atWork}</p>
              <p className="gx2-crew__gift">
                <b>Gift</b>
                {crew.gift}
              </p>
              <span className="gx2-crew__tag">{crew.foundation} foundation</span>
            </li>
          ))}
        </ul>

        <ol className="gx2-crew__flow">
          {CREW_FLOW.map((step) => (
            <li key={step.n}>
              <span aria-hidden="true">{step.n}</span>
              <b>{step.title}</b>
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
      </div>
    </section>
  );
}

/**
 * Public landing section: Build a second workforce.
 *
 * The tagline and the story of a second workforce that learns how a company
 * works, moves work between workers and brings decisions back to people.
 */
export function SecondWorkforceSection() {
  return (
    <section
      id="second"
      className="gx2-band gx2-second-band"
      aria-labelledby="gx2-second-title"
      data-reveal
    >
      <div className="gx2-shell">
        <div className="gx2-second__head">
          <p className="gx2-crew__eyebrow gx2-crew__eyebrow--star">
            {SECOND_WORKFORCE.eyebrow}
          </p>
          <h2 id="gx2-second-title">{SECOND_WORKFORCE.title}</h2>
          <p className="gx2-second__lead">{SECOND_WORKFORCE.lead}</p>
        </div>

        <div className="gx2-second__cards">
          {SECOND_WORKFORCE.cards.map((card, index) => (
            <article key={card.id} className="gx2-second__card">
              <div className="gx2-second__art">
                <ProofCrewCharacter name={card.crew} size={56} />
              </div>
              <span className="gx2-second__n">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>

        <div className="gx2-second__split">
          <div className="gx2-second__flow">
            <small className="gx2-second__next">{SECOND_WORKFORCE.chaseKicker}</small>
            <p className="gx2-second__flow-main">{SECOND_WORKFORCE.chase}</p>
            <p className="gx2-second__handback">{SECOND_WORKFORCE.handBack}</p>
          </div>
          <div className="gx2-second__cost">
            <small>{SECOND_WORKFORCE.costKicker}</small>
            <b>{SECOND_WORKFORCE.cost}</b>
            <p>{SECOND_WORKFORCE.both}</p>
          </div>
        </div>

        <div className="gx2-second__now">
          <div>
            <small>{SECOND_WORKFORCE.nowKicker}</small>
            <p>{SECOND_WORKFORCE.now}</p>
          </div>
          <div className="gx2-second__actions">
            <Link to="/workforce-map" className="gx2-btn gx2-btn--signal">
              Open the Workforce Map
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link to="/my-workers" className="gx2-btn gx2-btn--ghostlight">
              Personalize your workers
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Public landing section: One workforce, two charts.
 *
 * A clearly labelled illustrative view of the read-only Workforce Map: people
 * on one chart, agent runs on the other, the bridge of work items and handoffs,
 * and a coordination scorecard that shows missing data as missing.
 */
export function TwoChartsSection() {
  return (
    <section
      id="workforce"
      className="gx2-band gx2-chart-band"
      aria-labelledby="gx2-chart-title"
      data-reveal
    >
      <div className="gx2-shell">
        <div className="gx2-chart__copy">
          <p className="gx2-crew__eyebrow gx2-crew__eyebrow--blue">
            The Workforce Map
          </p>
          <h2 id="gx2-chart-title">
            One workforce,
            <br />
            <span>two charts.</span>
          </h2>
          <p>
            People and agents work side by side, but most tools draw only one
            side. GWG draws both from records it already holds: people on one
            chart, agent runs on the other, and the work items and handoffs that
            connect them.
          </p>
          <p>
            Role Packs keep the standard, the role target and the evidence
            together. The coordination scorecard counts what really happened, and
            shows Missing with a reason when no record exists.
          </p>
          <p className="gx2-chart__comm">
            One shared record gives people and agents a common language: the same
            standard, the same status on every work item and the same proof when
            the job is done. Agents look up, draft and carry. People decide,
            approve and sign.
          </p>
        </div>

        <div
          className="gx2-charts"
          role="group"
          aria-label="Illustrative view of the Workforce Map"
        >
          <div className="gx2-chart">
            <div className="gx2-chart__head">
              <span
                className="gx2-chart__dot gx2-chart__dot--people"
                aria-hidden="true"
              />
              People chart
              <ProofCrewCharacter name="doer" size={34} />
            </div>
            <p className="gx2-chart__sub">
              Roles, workload and current work items
            </p>
            <ul className="gx2-chart__rows">
              {PEOPLE_ROWS.map((row) => (
                <li key={row.name} className="gx2-chart__row">
                  <span className="gx2-chart__initials" aria-hidden="true">
                    {row.name
                      .replace(".", "")
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <span className="gx2-chart__who">
                    <b>{row.name}</b>
                    <small>{row.role}</small>
                  </span>
                  <span className="gx2-chart__state">
                    <b className={`gx2-chart__pill gx2-chart__pill--${row.tone}`}>
                      {row.state}
                    </b>
                    <small>{row.note}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="gx2-chart">
            <div className="gx2-chart__head">
              <span
                className="gx2-chart__dot gx2-chart__dot--agents"
                aria-hidden="true"
              />
              Agents chart
              <ProofCrewCharacter name="handy" size={34} />
            </div>
            <p className="gx2-chart__sub">Bounded runs, steps and handoffs</p>
            <ul className="gx2-chart__rows">
              {AGENT_ROWS.map((row) => (
                <li key={row.label} className="gx2-chart__row">
                  <ProofCrewCharacter name={row.id} size={34} />
                  <span className="gx2-chart__who">
                    <b>{row.label}</b>
                    <small>{row.state}</small>
                  </span>
                  <span className="gx2-chart__state">
                    <b className="gx2-chart__pill gx2-chart__pill--run">
                      On record
                    </b>
                    <small>{row.meta}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="gx2-chart__bridge">
            <div>
              <p className="gx2-chart__kicker">The bridge</p>
              <h3>Work items and handoffs</h3>
              <p>
                Human work items come from recorded task events. Agent handoffs
                come from run records. Where no record links a person to an agent
                handoff, the map says Missing. It never guesses.
              </p>
            </div>
            <div className="gx2-score">
              <div className="gx2-score__head">
                <ProofCrewCharacter name="tally" size={30} />
                Coordination scorecard
              </div>
              {SCORECARD_ROWS.map((row) => (
                <div key={row.label} className="gx2-score__tile">
                  <small>{row.label}</small>
                  <b className={row.missing ? "is-missing" : undefined}>
                    {row.value}
                  </b>
                  <span>{row.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="gx2-chart__rules">
          {CHART_RULES.map((rule) => (
            <span key={rule.text} className="gx2-chart__rule">
              <ProofCrewCharacter name={rule.id} size={28} />
              {rule.text}
            </span>
          ))}
        </div>

        <div className="gx2-chart__actions">
          <Link to="/workforce-map" className="gx2-btn gx2-btn--signal">
            Open the Workforce Map
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </Link>
          <Link to="/my-workers" className="gx2-btn gx2-btn--ink">
            Personalize your own workers
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </Link>
          <span className="gx2-chart__fine">
            Illustrative view · invented records · read-only
          </span>
        </div>
      </div>
    </section>
  );
}
