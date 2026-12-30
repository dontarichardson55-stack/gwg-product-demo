import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import {
  BadgeCheck,
  Check,
  CircleAlert,
  Clock3,
  Sparkles,
} from "lucide-react";
import { ProofCrewCharacter } from "./proofCrew";
import { WildworkAtWorkScene, type SpotlightWorkerId } from "./WildworkAtWorkScene";
import {
  OTHER_WILDWORKERS,
  WILDWORK_DIMENSIONS,
  WILDWORK_SPOTLIGHT,
} from "../../data/wildworkSpotlight";

/**
 * "At work" spotlight for the workforce development section.
 *
 * Five Wildworkers are grouped into three clickable dimensions: workforce
 * development (Tutor and Harbor), department workflow (Dispatch) and
 * compliance (Clause and Ledger). Pick a worker to see its own at-work scene,
 * first-person line and the work product it prepares. Only the selected panel
 * is rendered, so the page stays short and screen readers get one tab panel.
 */
export function WildworkSpotlight() {
  const [activeId, setActiveId] = useState<SpotlightWorkerId>("dub");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active =
    WILDWORK_SPOTLIGHT.find((item) => item.id === activeId) ?? WILDWORK_SPOTLIGHT[0]!;

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % WILDWORK_SPOTLIGHT.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + WILDWORK_SPOTLIGHT.length) % WILDWORK_SPOTLIGHT.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = WILDWORK_SPOTLIGHT.length - 1;
    else return;
    event.preventDefault();
    const item = WILDWORK_SPOTLIGHT[next]!;
    setActiveId(item.id);
    tabRefs.current[next]?.focus();
  }

  const palette = {
    "--spot-accent": active.palette.accent,
    "--spot-sky1": active.palette.sky1,
    "--spot-sky2": active.palette.sky2,
  } as CSSProperties;

  return (
    <div className="gw-spot" data-reveal>
      <div className="gw-spot__bar">
        <p className="gw-spot__label">
          <Sparkles size={14} strokeWidth={2} aria-hidden="true" />
          Wildworkers at work · pick a worker
        </p>
      </div>

      <div
        className="gw-spot__dims"
        role="tablist"
        aria-label="Wildworkers by dimension"
      >
        {WILDWORK_DIMENSIONS.map((dimension) => (
          <div
            key={dimension.id}
            className={`gw-dim gw-dim--${dimension.id}`}
            role="presentation"
          >
            <div className="gw-dim__head">
              <span className="gw-dim__label">{dimension.label}</span>
              <small className="gw-dim__summary">{dimension.summary}</small>
            </div>
            <div className="gw-dim__tabs">
              {dimension.workerIds.map((workerId) => {
                const item = WILDWORK_SPOTLIGHT.find((entry) => entry.id === workerId);
                if (!item) return null;
                const index = WILDWORK_SPOTLIGHT.findIndex((entry) => entry.id === item.id);
                const selected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`gw-spot-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls="gw-spot-panel"
                    tabIndex={selected ? 0 : -1}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    className={`gw-spot__tab${selected ? " is-active" : ""}`}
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
                    <span className="gw-spot__tab-pic" aria-hidden="true">
                      <ProofCrewCharacter name={item.id} size={38} decorative />
                    </span>
                    <span className="gw-spot__tab-name">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div
        key={active.id}
        id="gw-spot-panel"
        className="gw-spot__stage"
        role="tabpanel"
        aria-labelledby={`gw-spot-tab-${active.id}`}
        style={palette}
      >
        <div className="gw-spot__scene">
          <div className="gw-spot__art">
            <WildworkAtWorkScene id={active.id} />
          </div>
          <div className="gw-spot__tag">
            <span>
              {active.dimensionLabel} · {active.useCase}
            </span>
            <b>
              {active.name} · {active.department}
            </b>
          </div>
          <blockquote className="gw-spot__speech">
            <p>“{active.line}”</p>
            <footer>
              <span className="gw-spot__speech-pic" aria-hidden="true">
                <ProofCrewCharacter name={active.id} size={34} decorative />
              </span>
              <span>
                <b>{active.name}</b>
                <small>
                  {active.species} · {active.realm}
                </small>
              </span>
            </footer>
          </blockquote>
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
                  <ProofCrewCharacter name={active.id} size={44} decorative />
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
                      {row.state === "done" ? "Done" : row.state === "warn" ? "Review" : "Next"}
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
        Every Wildworker works across onboarding, training, continuous learning,
        workflow and compliance. A named person still decides.
      </p>

      <div className="gw-spot__others">
        <b>Also in Wildwork</b>
        <ul aria-label="More Wildworkers">
          {OTHER_WILDWORKERS.map((worker) => (
            <li key={worker.id}>
              <span>{worker.name}</span>
              <small>{worker.department}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
