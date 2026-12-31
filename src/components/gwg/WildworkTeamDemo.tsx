import { useState, type CSSProperties } from "react";
import {
  ArrowRight,
  Clock3,
  Lock,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import {
  ProofCrewCharacter,
  PROOF_CREW,
  type ProofCrewName,
  type SuiteCrewName,
  type WildworkerName,
} from "../../components/gwg/proofCrew";
import { CREW_AT_WORK } from "../../data/gwgWorkforceCharacters";
import { SUITE_CREW_AT_WORK } from "../../data/wildworkSuite";
import { realmFor } from "../../data/workerWorlds";
import { WORKER_FOUNDATIONS, findFoundation } from "../../convex/workerPersonalizationPolicy";
import {
  EXTERNAL_CONNECTIONS,
  SUITE_PROMPTS,
  TEAM_PROMPTS,
  TEAM_ROUTINES,
  routeDepartmentMessage,
  routeExternalWorker,
  routeImportedWorker,
  routeSuiteMessage,
  runTeamRoutine,
  type DepartmentRoute,
  type SuiteRoute,
  type TeamRoutine,
} from "../../lib/wildworkTeam";
import type { CompanyWorker } from "./WorkerBuildPanel";

type ActivityItem =
  | {
      id: string;
      kind: "route";
      at: string;
      route: DepartmentRoute | SuiteRoute;
      prompt: string;
    }
  | {
      id: string;
      kind: "routine";
      at: string;
      routine: TeamRoutine;
      workerName: string;
      department: string;
      status: "completed" | "needs_approval";
      message: string;
      handoffTo: string | null;
      compliance: string;
    };

const SEED_ROUTINE = runTeamRoutine("ops-queue")!;

const SEED_ACTIVITY: ActivityItem[] = [
  {
    id: "seed-1",
    kind: "route",
    at: "08:12",
    prompt: "Invoice INV-2048 is still unpaid. Which department owns it and what happens next?",
    route: routeDepartmentMessage("tally", "Invoice INV-2048 is still unpaid. Which department owns it and what happens next?"),
  },
  {
    id: "seed-2",
    kind: "routine",
    at: "07:30",
    ...SEED_ROUTINE,
  },
];

function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

type TeamTarget =
  | { kind: "realm"; id: ProofCrewName }
  | { kind: "suite"; id: SuiteCrewName }
  | { kind: "custom"; worker: CompanyWorker };

/** Portrait on a realm, suite or custom palette. Used in the ask panel and reply. */
function TeamPortrait({ id, size = 32 }: { id: WildworkerName; size?: number }) {
  const suite = SUITE_CREW_AT_WORK.find((row) => row.id === id);
  return (
    <span
      className={`fw-world__portrait${suite ? " fw-team__portrait--suite" : ` fw-world__portrait--${id}`}`}
      style={
        suite
          ? ({
              "--team-sky1": suite.palette.sky1,
              "--team-sky2": suite.palette.sky2,
            } as CSSProperties)
          : undefined
      }
    >
      <ProofCrewCharacter name={id} size={size} decorative />
    </span>
  );
}

export function WildworkTeamDemo({ companyWorkers = [] }: { companyWorkers?: CompanyWorker[] }) {
  const [target, setTarget] = useState<TeamTarget>({ kind: "realm", id: "tally" });
  const customWorker = target.kind === "custom" ? target.worker : null;
  const suiteCrew =
    target.kind === "suite"
      ? SUITE_CREW_AT_WORK.find((row) => row.id === target.id) ?? SUITE_CREW_AT_WORK[0]!
      : null;
  const realmId: ProofCrewName = target.kind === "realm" ? target.id : customWorker?.workerId ?? "dub";
  const [draft, setDraft] = useState(
    "Invoice INV-2048 is still unpaid. Which department owns it and what happens next?",
  );
  const [activity, setActivity] = useState<ActivityItem[]>(SEED_ACTIVITY);
  const [ranRoutines, setRanRoutines] = useState<string[]>(["ops-queue"]);

  const realm = realmFor(realmId);
  const foundation = WORKER_FOUNDATIONS.find((row) => row.defaultCharacter === realmId) ?? WORKER_FOUNDATIONS[0];
  const customFoundation = customWorker?.foundationKey ? findFoundation(customWorker.foundationKey) : null;
  const displayName = customWorker ? customWorker.name : suiteCrew ? suiteCrew.name : PROOF_CREW[realmId].name;
  const departmentLabel = customWorker
    ? customWorker.mode === "connect"
      ? "Connected worker"
      : customWorker.mode === "import"
        ? "Imported draft"
        : (customFoundation?.label ?? foundation.label)
    : suiteCrew
      ? suiteCrew.role
      : realm.department;
  const targetKicker = customWorker
    ? `${customWorker.mode === "connect" ? "Built in another app" : customWorker.mode === "import" ? "Imported from another tool" : customWorker.mode === "bot" ? "World of Workers bot" : "Built on the Pyxis foundation"} · ${customWorker.status}`
    : suiteCrew
      ? `${suiteCrew.groupLabel} · Pyxis-owned suite specialist`
      : `${realm.realm} · ${foundation.focus}`;
  const targetBadge = customWorker
    ? customWorker.mode === "connect"
      ? "Connected"
      : customWorker.mode === "import"
        ? "Imported draft"
        : customWorker.mode === "bot"
          ? "Ready-made bot"
          : "Company build"
    : suiteCrew
      ? "Pyxis-owned guide"
      : foundation.label;
  const targetCopy = customWorker
    ? customWorker.mode === "connect"
      ? "This agent or bot was built in another app and plugged into Pyxis. It reads only approved context and stops for a named reviewer."
      : customWorker.mode === "import"
        ? "This worker comes from an imported workflow or plan. It runs as Pyxis blocks only, never runs third-party code, and stops for a named reviewer before release."
        : customWorker.mode === "bot"
          ? `${foundation.function} This ready-made World of Workers bot uses our own character on the ${foundation.label} foundation. It drafts and routes, then stops for a named person.`
          : `${foundation.function} Built by your company on the ${foundation.label} foundation inside your security rules.`
    : suiteCrew
      ? suiteCrew.atWork
      : `${foundation.function} ${foundation.communication}`;
  const routines = customWorker || suiteCrew ? [] : TEAM_ROUTINES.filter((row) => row.departmentId === realmId);
  const latestRoute = activity.find(
    (row): row is Extract<ActivityItem, { kind: "route" }> =>
      row.kind === "route" && row.route.workerName === displayName,
  );
  const latestRoutine = customWorker || suiteCrew
    ? undefined
    : activity.find(
        (row): row is Extract<ActivityItem, { kind: "routine" }> =>
          row.kind === "routine" && row.routine.departmentId === realmId,
      );

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    let route: DepartmentRoute | SuiteRoute;
    if (target.kind === "custom") {
      const worker = target.worker;
      if (worker.mode === "connect") {
        route = routeExternalWorker(worker.name, clean);
      } else if (worker.mode === "import") {
        route = routeImportedWorker(
          worker.workerId,
          worker.name,
          worker.sourceLabel ?? "another tool",
          clean,
        );
      } else {
        const base = routeDepartmentMessage(worker.workerId, clean);
        const workerFoundation = worker.foundationKey ? findFoundation(worker.foundationKey) : null;
        route = {
          ...base,
          workerName: worker.name,
          department: workerFoundation?.label ?? base.department,
          reply: `${worker.name}: ${base.reply.replace(`${base.workerName}: `, "")}`,
        };
      }
    } else if (target.kind === "suite") {
      route = routeSuiteMessage(target.id, clean);
    } else {
      route = routeDepartmentMessage(target.id, clean);
    }
    setActivity((rows) => [
      { id: `route-${Date.now()}`, kind: "route", at: nowLabel(), route, prompt: clean },
      ...rows,
    ]);
    setDraft("");
  };

  const runRoutine = (routine: TeamRoutine) => {
    const outcome = runTeamRoutine(routine.id);
    if (!outcome) return;
    setRanRoutines((rows) => (rows.includes(routine.id) ? rows : [...rows, routine.id]));
    setActivity((rows) => [
      {
        id: `routine-${routine.id}-${Date.now()}`,
        kind: "routine",
        at: nowLabel(),
        ...outcome,
      },
      ...rows,
    ]);
  };

  return (
    <div className="fw-world__stack fw-team">
      <div className="fw-world__sectionhead">
        <div>
          <p className="fw-world__kicker">Team room · people, department workers and agents</p>
          <h2 className="fw-world__title">One team room. Every department in the loop.</h2>
          <p className="fw-world__lead">
            Ask a department worker. It answers from approved sources, hands the work to the next department with context,
            and stops for a named reviewer when a decision needs approval.
          </p>
        </div>
        <div className="fw-team__badges" aria-label="Team room rules">
          <span><ShieldCheck /> Company space only</span>
          <span><Lock /> People approve</span>
          <span><Workflow /> Shared routines</span>
        </div>
      </div>

      <div className="fw-team__layout">
        <aside className="fw-team__roster" aria-label="Wild Workers and suite guides">
          <p className="fw-team__roster-title">Choose a worker or guide</p>
          <p className="fw-team__roster-hint">Scroll this list to see the suite guides.</p>
          {CREW_AT_WORK.map((crew) => {
            const active = target.kind === "realm" && crew.id === target.id;
            return (
              <button
                key={crew.id}
                type="button"
                className={`fw-team__worker ${active ? "is-active" : ""}`}
                onClick={() => setTarget({ kind: "realm", id: crew.id })}
                aria-pressed={active}
              >
                <span className="fw-team__worker-art">
                  <ProofCrewCharacter name={crew.id} size={32} decorative />
                </span>
                <span className="fw-team__worker-copy">
                  <b>{PROOF_CREW[crew.id].name}</b>
                  <small>{crew.department}</small>
                </span>
                <span className="fw-team__worker-dot" aria-hidden="true" />
              </button>
            );
          })}
          <p className="fw-team__roster-title">Suite specialists · Pyxis-owned ({SUITE_CREW_AT_WORK.length})</p>
          {SUITE_CREW_AT_WORK.map((crew) => {
            const active = target.kind === "suite" && crew.id === target.id;
            return (
              <button
                key={crew.id}
                type="button"
                className={`fw-team__worker fw-team__worker--suite ${active ? "is-active" : ""}`}
                onClick={() => setTarget({ kind: "suite", id: crew.id })}
                aria-pressed={active}
              >
                <span
                  className="fw-team__worker-art"
                  style={{ background: `linear-gradient(160deg, ${crew.palette.sky1}, ${crew.palette.sky2})` }}
                >
                  <ProofCrewCharacter name={crew.id} size={32} decorative />
                </span>
                <span className="fw-team__worker-copy">
                  <b>{crew.name}</b>
                  <small>{crew.useCase} · Pyxis-owned</small>
                </span>
                <span className="fw-team__worker-dot" aria-hidden="true" />
              </button>
            );
          })}
          {companyWorkers.length > 0 ? (
            <>
              <p className="fw-team__roster-title">Your company workers ({companyWorkers.length})</p>
              {companyWorkers.map((worker) => {
                const active = target.kind === "custom" && target.worker.id === worker.id;
                const workerFoundation = worker.foundationKey ? findFoundation(worker.foundationKey) : null;
                return (
                  <button
                    key={worker.id}
                    type="button"
                    className={`fw-team__worker ${active ? "is-active" : ""}`}
                    onClick={() => setTarget({ kind: "custom", worker })}
                    aria-pressed={active}
                  >
                    <span className="fw-team__worker-art">
                      <ProofCrewCharacter name={worker.workerId} size={32} decorative />
                    </span>
                    <span className="fw-team__worker-copy">
                      <b>{worker.name}</b>
                      <small>
                        {worker.mode === "connect"
                          ? "Connected worker"
                          : worker.mode === "import"
                            ? "Imported draft"
                            : worker.mode === "bot"
                              ? "World of Workers bot"
                              : `${workerFoundation?.label ?? "Company"} foundation`}
                      </small>
                    </span>
                    <span className="fw-team__worker-dot" aria-hidden="true" />
                  </button>
                );
              })}
            </>
          ) : null}
        </aside>

        <div className="fw-team__main">
          <section className="fw-world__panel fw-team__ask" aria-labelledby="fw-team-ask-title">
            <div className="fw-team__askhead">
              <div className="fw-team__askid">
                <TeamPortrait id={suiteCrew ? suiteCrew.id : customWorker ? customWorker.workerId : realmId} size={42} />
                <div>
                  <p className="fw-world__kicker">{targetKicker}</p>
                  <h3 id="fw-team-ask-title" className="fw-world__h3">
                    Ask {displayName} · {departmentLabel}
                  </h3>
                </div>
              </div>
              <span className="fw-pill fw-pill--gold">{targetBadge}</span>
            </div>

            <p className="fw-world__cardcopy">{targetCopy}</p>

            <div className="fw-team__prompts" aria-label="Sample requests">
              {target.kind === "suite"
                ? SUITE_PROMPTS.map((prompt) => (
                    <button
                      key={prompt.label}
                      type="button"
                      className="fw-team__prompt"
                      onClick={() => {
                        setTarget({ kind: "suite", id: prompt.workerId });
                        setDraft(prompt.text);
                      }}
                    >
                      {prompt.label}
                    </button>
                  ))
                : TEAM_PROMPTS.map((prompt) => (
                    <button
                      key={prompt.label}
                      type="button"
                      className="fw-team__prompt"
                      onClick={() => {
                        setTarget({ kind: "realm", id: prompt.workerId });
                        setDraft(prompt.text);
                      }}
                    >
                      {prompt.label}
                    </button>
                  ))}
            </div>

            <div className="fw-team__composer">
              <label htmlFor="fw-team-message" className="sr-only">Message the worker</label>
              <textarea
                id="fw-team-message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                rows={3}
                maxLength={400}
                placeholder={`Ask ${displayName} a question or hand over a task…`}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage(draft);
                  }
                }}
              />
              <div className="fw-team__composer-foot">
                <small>Demo replies are deterministic and use sample data.</small>
                <button
                  type="button"
                  className="fw-button fw-button--solid"
                  onClick={() => sendMessage(draft)}
                  disabled={!draft.trim()}
                >
                  <Send /> Send to {displayName}
                </button>
              </div>
            </div>

            {latestRoute ? (
              <div className="fw-team__reply" aria-live="polite">
                <div className="fw-team__reply-head">
                  <TeamPortrait id={latestRoute.route.workerId} size={32} />
                  <div>
                    <b>{latestRoute.route.workerName} · {latestRoute.route.department}</b>
                    <small>
                      {latestRoute.route.kind === "approval"
                        ? "Approval needed before the action completes"
                        : latestRoute.route.handoffTo
                          ? `Handoff to ${latestRoute.route.handoffTo}`
                          : "Answered from approved company sources"}
                    </small>
                  </div>
                  <span
                    className={`fw-pill ${
                      latestRoute.route.kind === "approval"
                        ? "fw-pill--gold"
                        : latestRoute.route.kind === "handoff"
                          ? "fw-pill--teal"
                          : ""
                    }`}
                  >
                    {latestRoute.route.kind === "approval" ? "Named reviewer" : latestRoute.route.kind === "handoff" ? "Handoff" : "Answered"}
                  </span>
                </div>
                <p>{latestRoute.route.reply}</p>
                {latestRoute.route.steps.length > 0 ? (
                  <ol className="fw-team__steps">
                    {latestRoute.route.steps.map((step, index) => (
                      <li key={step}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                ) : null}
                <p className="fw-team__rule"><ShieldCheck /> {latestRoute.route.compliance}</p>
              </div>
            ) : null}
          </section>

          <section className="fw-world__panel" aria-labelledby="fw-team-routines-title">
            <div className="fw-team__sectionhead">
              <div>
                <p className="fw-world__kicker">
                  {customWorker
                    ? `Routines for ${displayName}`
                    : suiteCrew
                      ? `How ${displayName} works · ${suiteCrew.groupLabel}`
                      : `Routines ${displayName} runs for ${departmentLabel}`}
                </p>
                <h3 id="fw-team-routines-title" className="fw-world__h3">
                  {suiteCrew ? "A fixed Pyxis guide. One shared record." : "Teach the worker once. Run it on a schedule."}
                </h3>
              </div>
              <span className="fw-team__count">
                {suiteCrew ? "Pyxis-owned guide" : `${routines.length} ${routines.length === 1 ? "routine" : "routines"}`}
              </span>
            </div>
            {suiteCrew ? (
              <>
                <p className="fw-world__cardcopy">{suiteCrew.atWork}</p>
                <ul className="fw-team__suite-facts">
                  <li><b>Group</b><span>{suiteCrew.groupLabel} · {suiteCrew.useCase}</span></li>
                  <li><b>Signature</b><span>{suiteCrew.prop}</span></li>
                  <li><b>Areas</b><span>{suiteCrew.chips.join(" · ")}</span></li>
                </ul>
                <p className="fw-world__note">
                  <Lock /> Suite specialists are Pyxis-owned guides and cannot be personalized. Your ten department foundations and your own Wild Workers stay the same.
                </p>
              </>
            ) : routines.length === 0 ? (
              <p className="fw-world__empty">No routines yet. Your company teaches this worker a routine after a named expert approves it.</p>
            ) : (
            <div className="fw-team__routine-list">
              {routines.map((routine) => {
                const done = ranRoutines.includes(routine.id);
                return (
                  <article key={routine.id} className="fw-team__routine">
                    <div className="fw-team__routine-top">
                      <span className="fw-team__schedule"><Clock3 /> {routine.schedule}</span>
                      <span className={`fw-pill ${routine.needsApproval ? "fw-pill--gold" : "fw-pill--teal"}`}>
                        {routine.needsApproval ? "Needs approval" : "Runs clean"}
                      </span>
                    </div>
                    <b>{routine.title}</b>
                    <p>{routine.summary}</p>
                    <div className="fw-team__routine-foot">
                      <small>
                        <ArrowRight /> {routine.handoffTo ? `Passes context to ${routine.handoffTo}` : "Stays inside the department"}
                      </small>
                      <button
                        type="button"
                        className={`fw-button ${done ? "fw-button--ghost" : "fw-button--solid"}`}
                        onClick={() => runRoutine(routine)}
                      >
                        <Play /> {done ? "Run again" : "Run routine"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
            )}
            {latestRoutine ? (
              <div className="fw-team__outcome" aria-live="polite">
                <div className="fw-team__outcome-head">
                  <b>{latestRoutine.workerName} · {latestRoutine.department}</b>
                  <span className={`fw-pill ${latestRoutine.status === "needs_approval" ? "fw-pill--gold" : "fw-pill--teal"}`}>
                    {latestRoutine.status === "needs_approval" ? "Waiting for a named reviewer" : "Completed"}
                  </span>
                </div>
                <p>{latestRoutine.message}</p>
                <p className="fw-team__rule">
                  <ShieldCheck /> {latestRoutine.compliance}
                  {latestRoutine.handoffTo ? ` Handoff: ${latestRoutine.handoffTo}.` : ""}
                </p>
              </div>
            ) : null}
          </section>

          <div className="fw-team__lower">
            <section className="fw-world__panel fw-world__panel--dark" aria-labelledby="fw-team-log-title">
              <p className="fw-world__kicker fw-world__kicker--gold">Team activity</p>
              <h3 id="fw-team-log-title" className="fw-world__h3">Requests, routines and handoffs</h3>
              <div className="fw-team__log">
                {activity.slice(0, 5).map((item) =>
                  item.kind === "route" ? (
                    <article key={item.id} className="fw-team__log-item">
                      <span className="fw-team__log-time">{item.at}</span>
                      <div>
                        <b>{item.route.workerName} · {item.route.department}</b>
                        <small>{item.prompt}</small>
                        <p>
                          {item.route.kind === "approval"
                            ? "Sent to a named reviewer for approval."
                            : item.route.handoffTo
                              ? `Handed off to ${item.route.handoffTo} with context.`
                              : "Answered from approved sources."}
                        </p>
                      </div>
                      <span className="fw-pill">{item.route.kind === "approval" ? "Approval" : item.route.handoffTo ? "Handoff" : "Answer"}</span>
                    </article>
                  ) : (
                    <article key={item.id} className="fw-team__log-item">
                      <span className="fw-team__log-time">{item.at}</span>
                      <div>
                        <b>{item.workerName} · {item.department}</b>
                        <small>{item.routine.title}</small>
                        <p>{item.status === "needs_approval" ? "Routine ran and stopped for a named reviewer." : "Routine completed on schedule."}</p>
                      </div>
                      <span className="fw-pill">{item.status === "needs_approval" ? "Approval" : "Routine"}</span>
                    </article>
                  ),
                )}
              </div>
            </section>

            <section className="fw-world__panel" aria-labelledby="fw-team-connect-title">
              <p className="fw-world__kicker">Connections</p>
              <h3 id="fw-team-connect-title" className="fw-world__h3">Workers meet your team where the work happens.</h3>
              <p className="fw-world__cardcopy">
                Every department worker reads from approved sources and prepares work for a person to approve. Connect an
                external agent or bot built in another app to the same rules.
              </p>
              <ul className="fw-team__connections">
                {EXTERNAL_CONNECTIONS.map((item) => (
                  <li key={item.name}>
                    <span>{item.kind}</span>
                    <div>
                      <b>{item.name}</b>
                      <small>{item.note}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>

      <p className="fw-world__note">
        <Sparkles /> Demo only: the team room uses local sample data and deterministic replies. The signed-in platform keeps
        each company space isolated and records every approval with a named reviewer.
      </p>
    </div>
  );
}
