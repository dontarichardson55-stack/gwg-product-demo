import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import {
  BadgeCheck,
  Check,
  CircleAlert,
  Clock3,
  Lock,
  Sparkles,
} from "lucide-react";
import {
  ProofCrewCharacter,
  type SuiteCrewName,
} from "../../components/gwg/proofCrew";
import {
  SUITE_CREW_AT_WORK,
  SUITE_GROUPS,
} from "../../data/wildworkSuite";

/**
 * Suite specialists tab for the demo workspace.
 *
 * The ten realm workers stay the personalizable department foundations. This
 * tab introduces the fourteen GWG-owned suite specialists who carry the rest
 * of the platform: Classroom Studio, ready flows, the Workforce Map, controls
 * and proof. Like the landing constellation, only the selected specialist's
 * stage is rendered, so the workspace stays small and quick.
 */

const SUITE_BY_ID = new Map(SUITE_CREW_AT_WORK.map((item) => [item.id, item]));
const SUITE_INDEX = new Map(
  SUITE_CREW_AT_WORK.map((item, index) => [item.id, index]),
);

export function WildworkSuiteDemo() {
  const [activeId, setActiveId] = useState<SuiteCrewName>(
    SUITE_CREW_AT_WORK[0]!.id,
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = SUITE_BY_ID.get(activeId) ?? SUITE_CREW_AT_WORK[0]!;

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % SUITE_CREW_AT_WORK.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + SUITE_CREW_AT_WORK.length) % SUITE_CREW_AT_WORK.length;
    else if (event.key === "ArrowDown") next = (index + 1) % SUITE_CREW_AT_WORK.length;
    else if (event.key === "ArrowUp") next = (index - 1 + SUITE_CREW_AT_WORK.length) % SUITE_CREW_AT_WORK.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = SUITE_CREW_AT_WORK.length - 1;
    else return;
    event.preventDefault();
    const item = SUITE_CREW_AT_WORK[next]!;
    setActiveId(item.id);
    tabRefs.current[next]?.focus();
  }

  const palette = {
    "--suite-sky1": active.palette.sky1,
    "--suite-sky2": active.palette.sky2,
    "--suite-accent": active.palette.accent,
    "--suite-ink": active.palette.ink,
  } as CSSProperties;

  return (
    <div className="fw-world__stack fw-suite">
      <div className="fw-world__sectionhead">
        <div>
          <p className="fw-world__kicker">Suite specialists · Fourteen GWG-owned guides</p>
          <h2 className="fw-world__title">
            Fourteen suite specialists, <span>one record.</span>
          </h2>
          <p className="fw-world__lead">
            Your ten realm workers stay the personalizable department foundations. These fourteen
            specialists are GWG-owned guides for the rest of Wild Work Galaxy: Classroom Studio,
            ready flows, the Workforce Map, incident watch, connections and proof.
          </p>
        </div>
        <div className="fw-team__badges" aria-label="Suite specialist rules">
          <span><Lock /> GWG-owned, not personalizable</span>
          <span><BadgeCheck /> Named sign-off stays human</span>
        </div>
      </div>

      <div className="fw-suite__bar">
        <p className="fw-world__kicker">
          <Sparkles /> Pick a specialist
        </p>
        <span className="fw-suite__count">
          <b>14</b> suite specialists · <b>24</b> Wildworkers in all
        </span>
      </div>

      <div
        className="fw-suite__groups"
        role="tablist"
        aria-label="Suite specialists by platform area"
      >
        {SUITE_GROUPS.map((group) => (
          <div
            key={group.id}
            className={`fw-suite__group fw-suite__group--${group.id}`}
            role="presentation"
          >
            <div className="fw-suite__group-head" aria-hidden="true">
              <span>{group.label}</span>
              <small>{group.summary}</small>
            </div>
            <div className="fw-suite__tabs">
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
                    id={`fw-suite-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls="fw-suite-panel"
                    aria-label={`${item.name}, ${item.useCase} — ${group.label}`}
                    tabIndex={selected ? 0 : -1}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    className={`fw-suite__tab${selected ? " is-active" : ""}`}
                    style={
                      {
                        "--tab-sky1": item.palette.sky1,
                        "--tab-sky2": item.palette.sky2,
                      } as CSSProperties
                    }
                    onClick={() => setActiveId(item.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                  >
                    <span className="fw-suite__tab-pic" aria-hidden="true">
                      <ProofCrewCharacter name={item.id} size={40} decorative />
                    </span>
                    <span className="fw-suite__tab-copy">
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
        id="fw-suite-panel"
        className="fw-suite__stage"
        role="tabpanel"
        aria-labelledby={`fw-suite-tab-${active.id}`}
        style={palette}
      >
        <div className="fw-world__panel fw-suite__profile">
          <div className="fw-suite__portrait">
            <span className="fw-suite__orbit" aria-hidden="true" />
            <ProofCrewCharacter name={active.id} size={158} decorative />
            <small>{active.prop}</small>
          </div>
          <div className="fw-suite__meta">
            <span className="fw-pill fw-pill--gold">
              {active.groupLabel} · {active.useCase}
            </span>
            <b>{active.name}</b>
          </div>
          <blockquote className="fw-suite__speech">
            <p>“{active.line}”</p>
            <footer>
              <b>{active.name}</b> · {active.species} · {active.gwg}
            </footer>
          </blockquote>
          <ul className="fw-suite__chips" aria-label={`${active.name} suite areas`}>
            {active.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>

        <div className="fw-world__panel fw-suite__work">
          <div className="fw-suite__window">
            <header className="fw-suite__window-head">
              <span className="fw-suite__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <b>{active.windowTitle}</b>
              <small>{active.windowMeta}</small>
            </header>
            <div className="fw-suite__doc">
              <div className="fw-suite__doc-head">
                <span className="fw-suite__seal" aria-hidden="true">
                  <ProofCrewCharacter name={active.id} size={36} decorative />
                </span>
                <b>{active.name}</b>
                <span className={`fw-suite__stamp is-${active.stampTone}`}>{active.stamp}</span>
              </div>
              <ul className="fw-suite__rows">
                {active.rows.map((row) => (
                  <li key={row.label} className={`is-${row.state}`}>
                    <span className="fw-suite__rowicon" aria-hidden="true">
                      {row.state === "done" ? (
                        <Check size={13} strokeWidth={2.6} />
                      ) : row.state === "warn" ? (
                        <CircleAlert size={13} strokeWidth={2.2} />
                      ) : (
                        <Clock3 size={13} strokeWidth={2.2} />
                      )}
                    </span>
                    <span className="fw-suite__rowcopy">
                      <b>{row.label}</b>
                      <small>{row.meta}</small>
                    </span>
                    <em>
                      {row.state === "done" ? "Done" : row.state === "warn" ? "Review" : "Next"}
                    </em>
                  </li>
                ))}
              </ul>
              <p className="fw-suite__docfoot">
                <BadgeCheck aria-hidden="true" /> {active.footer}
              </p>
            </div>
          </div>
          <p className="fw-suite__atwork">{active.atWork}</p>
        </div>
      </div>

      <p className="fw-world__note">
        <Lock /> The ten realm workers remain the personalizable foundations. The fourteen suite
        specialists are fixed GWG guides; they help teams learn, communicate, finish tasks and keep
        the record.
      </p>
    </div>
  );
}
