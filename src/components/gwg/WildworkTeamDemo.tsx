import { useMemo, useState } from "react";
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
import { ProofCrewCharacter, PROOF_CREW, type ProofCrewName } from "../../components/gwg/proofCrew";
import { CREW_AT_WORK } from "../../data/gwgWorkforceCharacters";
import { realmFor } from "../../data/workerWorlds";
import { WORKER_FOUNDATIONS } from "../../convex/workerPersonalizationPolicy";
import {
  EXTERNAL_CONNECTIONS,
  TEAM_PROMPTS,
  TEAM_ROUTINES,
  routeDepartmentMessage,
  runTeamRoutine,
  type DepartmentRoute,
  type TeamRoutine,
} from "../../lib/wildworkTeam";

type ActivityItem =
  | {
      id: string;
      kind: "route";
      at: string;
      route: DepartmentRoute;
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
    workerName: "Dispatch",
    department: "Operations",
    status: "completed",
    routine: TEAM_ROUTINES.find((row) => row.id === "ops-queue")!,
    message: "Dispatch ran “Triage the morning work queue”. Open work orders are sorted by owner and due time; one blocked handoff is flagged for Customer Success.",
    handoffTo: "Customer Success",
    compliance: "Nothing changes hands without a confirmed handoff.",
  },
];

function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function WildworkTeamDemo() {
  const [targetId, setTargetId] = useState<ProofCrewName>("tally");
  const [draft, setDraft] = useState(
    "Invoice INV-2048 is still unpaid. Which department owns it and what happens next?",
  );
  const [activity, setActivity] = useState<ActivityItem[]>(SEED_ACTIVITY);
  const [ranRoutines, setRanRoutines] = useState<string[]>(["ops-queue"]);

  const realm = realmFor(targetId);
  const foundation = useMemo(
    () => WORKER_FOUNDATIONS.find((row) => row.defaultCharacter === targetId) ?? WORKER_FOUNDATIONS[0],
    [targetId],
  );
  const routines = TEAM_ROUTINES.filter((row) => row.departmentId === targetId);
  const latestRoute = activity.find((row) => row.kind === "route");
  const latestRoutine = activity.find((row) => row.kind === "routine");

  const sendMessage = (text: string, workerId: ProofCrewName = targetId) => {
    const clean = text.trim();
    if (!clean) return;
    const route = routeDepartmentMessage(workerId, clean);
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
        <aside className="fw-team__roster" aria-label="Department workers">
          <p className="fw-team__roster-title">Choose a department worker</p>
          {CREW_AT_WORK.map((crew) => {
            const active = crew.id === targetId;
            return (
              <button
                key={crew.id}
                type="button"
                className={`fw-team__worker ${active ? "is-active" : ""}`}
                onClick={() => setTargetId(crew.id)}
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
        </aside>

        <div className="fw-team__main">
          <section className="fw-world__panel fw-team__ask" aria-labelledby="fw-team-ask-title">
            <div className="fw-team__askhead">
              <div className="fw-team__askid">
                <span className={`fw-world__portrait fw-world__portrait--${targetId}`}>
                  <ProofCrewCharacter name={targetId} size={42} decorative />
                </span>
                <div>
                  <p className="fw-world__kicker">{realm.realm} · {foundation.focus}</p>
                  <h3 id="fw-team-ask-title" className="fw-world__h3">
                    Ask {PROOF_CREW[targetId].name} · {realm.department}
                  </h3>
                </div>
              </div>
              <span className="fw-pill fw-pill--gold">{foundation.label}</span>
            </div>

            <p className="fw-world__cardcopy">{foundation.function} {foundation.communication}</p>

            <div className="fw-team__prompts" aria-label="Sample requests">
              {TEAM_PROMPTS.slice(0, 4).map((prompt) => (
                <button
                  key={prompt.label}
                  type="button"
                  className="fw-team__prompt"
                  onClick={() => {
                    setTargetId(prompt.workerId);
                    setDraft(prompt.text);
                  }}
                >
                  {prompt.label}
                </button>
              ))}
            </div>

            <div className="fw-team__composer">
              <label htmlFor="fw-team-message" className="sr-only">Message the department worker</label>
              <textarea
                id="fw-team-message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                rows={3}
                maxLength={400}
                placeholder={`Ask ${PROOF_CREW[targetId].name} a question or hand over a task…`}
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
                  <Send /> Send to {PROOF_CREW[targetId].name}
                </button>
              </div>
            </div>

            {latestRoute ? (
              <div className="fw-team__reply" aria-live="polite">
                <div className="fw-team__reply-head">
                  <span className={`fw-world__portrait fw-world__portrait--${latestRoute.route.workerId}`}>
                    <ProofCrewCharacter name={latestRoute.route.workerId} size={32} decorative />
                  </span>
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
                <p className="fw-world__kicker">Routines {PROOF_CREW[targetId].name} runs for {realm.department}</p>
                <h3 id="fw-team-routines-title" className="fw-world__h3">Teach the worker once. Run it on a schedule.</h3>
              </div>
              <span className="fw-team__count">{routines.length} {routines.length === 1 ? "routine" : "routines"}</span>
            </div>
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
