import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import {
  BadgeCheck,
  Check,
  CircleAlert,
  Clock3,
  Sparkles,
} from "lucide-react";
import { ProofCrewCharacter, type SuiteCrewName } from "./proofCrew";
import {
  SUITE_CREW_AT_WORK,
  SUITE_GROUPS,
} from "../../data/wildworkSuite";

const SUITE_BY_ID = new Map(SUITE_CREW_AT_WORK.map((item) => [item.id, item]));
const SUITE_INDEX = new Map(
  SUITE_CREW_AT_WORK.map((item, index) => [item.id, index]),
);

/**
 * The suite constellation — fourteen GWG suite specialists inside Wildwork.
 *
 * Realm workers (Tutor, Harbor, Dispatch, Clause, Ledger and the rest) carry
 * department work. The suite specialists carry the whole GWG platform:
 * baseline and learner profile, path planning, Classroom Studio, coaching,
 * review, approved-source answers, work signals, the Workforce Map, signed
 * proof, controls, Build Studio and connections.
 *
 * Every specialist is a real tab with its own first-person line, work window
 * and suite areas. Only the selected panel is rendered so the landing stays
 * inside its visible-word gate and accessibility tree stays small.
 */
export function WildworkSuite() {
  const [activeId, setActiveId] = useState<SuiteCrewName>(
    SUITE_CREW_AT_WORK[0]!.id,
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = SUITE_BY_ID.get(activeId) ?? SUITE_CREW_AT_WORK[0]!;

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight")
      next = (index + 1) % SUITE_CREW_AT_WORK.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + SUITE_CREW_AT_WORK.length) % SUITE_CREW_AT_WORK.length;
    else if (event.key === "ArrowDown")
      next = (index + 1) % SUITE_CREW_AT_WORK.length;
    else if (event.key === "ArrowUp")
      next = (index - 1 + SUITE_CREW_AT_WORK.length) % SUITE_CREW_AT_WORK.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = SUITE_CREW_AT_WORK.length - 1;
    else return;
    event.preventDefault();
    const item = SUITE_CREW_AT_WORK[next]!;
    setActiveId(item.id);
    tabRefs.current[next]?.focus();
  }

  const palette = {
    "--spot-accent": active.palette.accent,
    "--spot-sky1": active.palette.sky1,
    "--spot-sky2": active.palette.sky2,
  } as CSSProperties;

  return (
    <section
      className="gw-suite"
      aria-labelledby="gw-suite-title"
      data-reveal
    >
      <div className="gw-suite__head">
        <div className="gw-suite__intro">
          <p className="gw-suite__eyebrow">
            <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
            The suite constellation
          </p>
          <h3 id="gw-suite-title">
            The whole platform, <span>with a face.</span>
          </h3>
        </div>
        <p className="gw-suite__lead">
          Ten realm workers cover your departments. Fourteen suite specialists
          carry the rest of Wild Work Galaxy: Classroom Studio, ready flows,
          the Workforce Map, incident watch, connections and proof.
        </p>
      </div>

      <div className="gw-suite__bar">
        <p className="gw-spot__label">
          <Sparkles size={14} strokeWidth={2} aria-hidden="true" />
          Wildwork suite specialists · pick a specialist
        </p>
        <p className="gw-suite__count">
          <b>14</b> suite specialists · <b>24</b> Wildworkers in all
        </p>
      </div>

      <div
        className="gw-suite__groups"
        role="tablist"
        aria-label="Wildwork suite specialists by platform area"
      >
        {SUITE_GROUPS.map((group) => (
          <div
            key={group.id}
            className={`gw-suite__group gw-suite__group--${group.id}`}
            role="presentation"
          >
            <div className="gw-suite__group-head" aria-hidden="true">
              <span className="gw-suite__group-label">{group.label}</span>
              <small className="gw-suite__group-summary">{group.summary}</small>
            </div>
            <div className="gw-suite__tabs">
              {group.workerIds.map((workerId) => {
                const item = SUITE_BY_ID.get(workerId);
                if (!item) return null;
                const index = SUITE_INDEX.get(workerId) ?? 0;
                const selected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`gw-suite-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls="gw-suite-panel"
                    aria-label={`${item.name}, ${item.useCase} — ${group.label}`}
                    tabIndex={selected ? 0 : -1}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    className={`gw-suite__tab${selected ? " is-active" : ""}`}
                    style={
                      {
                        "--tab-accent": item.palette.accent,
                        "--tab-sky1": item.palette.sky1,
                        "--tab-sky2": item.palette.sky2,
                      } as CSSProperties
                    }
                    onClick={() => setActiveId(item.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                  >
                    <span className="gw-suite__tab-pic" aria-hidden="true">
                      <ProofCrewCharacter name={item.id} size={42} decorative />
                    </span>
                    <span className="gw-suite__tab-copy">
                      <b>{item.name}</b>
                      <small>{item.useCase}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div
        key={active.id}
        id="gw-suite-panel"
        className="gw-suite__stage"
        role="tabpanel"
        aria-labelledby={`gw-suite-tab-${active.id}`}
        tabIndex={0}
        style={palette}
      >
        <div className="gw-suite__profile">
          <div className="gw-suite__portrait">
            <span className="gw-suite__orbit" aria-hidden="true" />
            <span
              className="gw-suite__spark gw-suite__spark--a"
              aria-hidden="true"
            >
              ✦
            </span>
            <span
              className="gw-suite__spark gw-suite__spark--b"
              aria-hidden="true"
            >
              ✦
            </span>
            <ProofCrewCharacter name={active.id} size={170} decorative />
            <small className="gw-suite__prop">{active.prop}</small>
          </div>

          <div className="gw-spot__tag">
            <span>
              {active.groupLabel} · {active.useCase}
            </span>
            <b>{active.name}</b>
          </div>

          <blockquote className="gw-spot__speech">
            <p>“{active.line}”</p>
            <footer>
              <span className="gw-spot__speech-pic" aria-hidden="true">
                <ProofCrewCharacter
                  name={active.id}
                  size={34}
                  decorative
                />
              </span>
              <span>
                <b>{active.name}</b>
                <small>
                  {active.species} · {active.gwg}
                </small>
              </span>
            </footer>
          </blockquote>

          <ul className="gw-suite__chips" aria-label={`${active.name} suite areas`}>
            {active.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>

        <div className="gw-spot__work">
          <div className="gw-spot__window">
            <div className="gw-spot__chrome">
              <span className="gw-spot__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <b>{active.windowTitle}</b>
              <small>{active.windowMeta}</small>
            </div>
            <div className="gw-spot__doc">
              <header className="gw-spot__doc-head">
                <span className="gw-spot__seal" aria-hidden="true">
                  <ProofCrewCharacter
                    name={active.id}
                    size={44}
                    decorative
                  />
                </span>
                <b>{active.name}</b>
                <span className={`gw-spot__stamp is-${active.stampTone}`}>
                  {active.stamp}
                </span>
              </header>
              <ul className="gw-spot__rows">
                {active.rows.map((row) => (
                  <li key={row.label} className={`is-${row.state}`}>
                    <span className="gw-spot__rowicon" aria-hidden="true">
                      {row.state === "done" ? (
                        <Check size={13} strokeWidth={2.6} />
                      ) : row.state === "warn" ? (
                        <CircleAlert size={13} strokeWidth={2.2} />
                      ) : (
                        <Clock3 size={13} strokeWidth={2.2} />
                      )}
                    </span>
                    <span className="gw-spot__rowcopy">
                      <b>{row.label}</b>
                      <small>{row.meta}</small>
                    </span>
                    <em className="gw-spot__rowstate">
                      {row.state === "done"
                        ? "Done"
                        : row.state === "warn"
                          ? "Review"
                          : "Next"}
                    </em>
                  </li>
                ))}
              </ul>
              <footer className="gw-spot__doc-foot">
                <BadgeCheck size={15} strokeWidth={2} aria-hidden="true" />
                {active.footer}
              </footer>
            </div>
          </div>
          <p className="gw-spot__caption">{active.atWork}</p>
        </div>
      </div>

      <p className="gw-spot__foot">
        <span aria-hidden="true">✦</span>
        Every suite specialist prepares or drafts. A named person approves, and a
        named reviewer signs.
      </p>
    </section>
  );
}
