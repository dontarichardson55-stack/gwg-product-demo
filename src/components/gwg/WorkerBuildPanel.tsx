import { useState, type Dispatch, type SetStateAction } from "react";
import { Bot, Check, Lock, PlugZap, Plus, ShieldCheck, Sparkles } from "lucide-react";
import { ProofCrewCharacter, PROOF_CREW } from "../../components/gwg/proofCrew";
import { WORKER_FOUNDATIONS, findFoundation } from "../../convex/workerPersonalizationPolicy";
import { EXTERNAL_CONNECTIONS } from "../../lib/wildworkTeam";

type BuilderMode = "foundation" | "connect";

export type CompanyWorker = {
  id: string;
  name: string;
  mode: BuilderMode;
  detail: string;
  status: string;
  workerId: keyof typeof PROOF_CREW;
  foundationKey: string;
  routine: string;
};

type WorkerBuildPanelProps = {
  workers: CompanyWorker[];
  setWorkers: Dispatch<SetStateAction<CompanyWorker[]>>;
};

const PERMISSIONS = [
  "Answer from approved sources",
  "Draft replies for a person to send",
  "Route requests and hand off with context",
];

/** Company builders: build on the GWG foundation inside the rules, or plug in an external bot. */
export function WorkerBuildPanel({ workers, setWorkers }: WorkerBuildPanelProps) {
  const [mode, setMode] = useState<BuilderMode>("foundation");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [buildName, setBuildName] = useState("");
  const [buildFoundation, setBuildFoundation] = useState(WORKER_FOUNDATIONS[0].key);
  const [buildRoutine, setBuildRoutine] = useState(WORKER_FOUNDATIONS[0].routines[0] ?? "");

  const [connectName, setConnectName] = useState("");
  const [connectType, setConnectType] = useState("Agent");
  const [connectChannel, setConnectChannel] = useState(EXTERNAL_CONNECTIONS[0].name);
  const [connectPermission, setConnectPermission] = useState(PERMISSIONS[0]);

  const foundation = findFoundation(buildFoundation) ?? WORKER_FOUNDATIONS[0];

  const pickFoundation = (key: string) => {
    const next = findFoundation(key);
    if (!next) return;
    setBuildFoundation(next.key);
    setBuildRoutine(next.routines[0] ?? "");
  };

  const addFoundationWorker = () => {
    setError(null);
    setNotice(null);
    const name = buildName.trim();
    if (name.length < 2) return setError("Give the new worker a name of at least 2 characters.");
    if (workers.some((row) => row.name.toLowerCase() === name.toLowerCase())) {
      return setError("Your company already has a worker with that name.");
    }
    const created: CompanyWorker = {
      id: `company-worker-${Date.now()}`,
      name,
      mode: "foundation",
      detail: `${foundation.label} foundation · ${buildRoutine}`,
      status: "Draft · needs expert approval",
      workerId: foundation.defaultCharacter,
      foundationKey: foundation.key,
      routine: buildRoutine,
    };
    setWorkers((rows) => [created, ...rows]);
    setBuildName("");
    setNotice(
      `${name} is configured on the ${foundation.label} foundation. It inherits the fixed workflow, tools and security rules. A named expert approves it before release.`,
    );
  };

  const connectExternalWorker = () => {
    setError(null);
    setNotice(null);
    const name = connectName.trim();
    if (name.length < 2) return setError("Give the external agent or bot a name of at least 2 characters.");
    if (workers.some((row) => row.name.toLowerCase() === name.toLowerCase())) {
      return setError("Your company already has a worker with that name.");
    }
    const created: CompanyWorker = {
      id: `company-worker-${Date.now()}`,
      name,
      mode: "connect",
      detail: `${connectType} built in another app · ${connectChannel} · ${connectPermission}`,
      status: "Connected · approval required",
      workerId: "handy",
      foundationKey: "",
      routine: "",
    };
    setWorkers((rows) => [created, ...rows]);
    setConnectName("");
    setNotice(
      `${name} accepted the connection check in this demo. In production, GWG checks identity, access and approval rules before any live company data moves.`,
    );
  };

  return (
    <section className="fw-world__panel fw-build" aria-labelledby="fw-build-title">
      <div className="fw-world__sectionhead">
        <div>
          <p className="fw-world__kicker">Company builders · build here or plug in</p>
          <h3 id="fw-build-title" className="fw-world__h3">Build your own worker, or plug in one you built elsewhere.</h3>
          <p className="fw-world__cardcopy">
            The ten realm workers are the GWG foundation. Your team can build agents, bots, curriculum or an LMS on our
            foundation inside your security rules, or connect an agent or bot built in another app to the same workers,
            approvals and record.
          </p>
        </div>
      </div>

      <div className="fw-build__modes" role="tablist" aria-label="Company build options">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "foundation"}
          className={`fw-build__mode ${mode === "foundation" ? "is-active" : ""}`}
          onClick={() => {
            setMode("foundation");
            setError(null);
            setNotice(null);
          }}
        >
          <Bot />
          <span>
            <b>Build on the GWG foundation</b>
            <small>Agents, bots, curriculum and your own LMS</small>
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "connect"}
          className={`fw-build__mode ${mode === "connect" ? "is-active" : ""}`}
          onClick={() => {
            setMode("connect");
            setError(null);
            setNotice(null);
          }}
        >
          <PlugZap />
          <span>
            <b>Plug in an external agent or bot</b>
            <small>Built in another app, connected to GWG</small>
          </span>
        </button>
      </div>

      {mode === "foundation" ? (
        <div className="fw-build__form">
          <div className="fw-world__field">
            <label htmlFor="fw-build-name">New worker name</label>
            <input
              id="fw-build-name"
              value={buildName}
              onChange={(event) => setBuildName(event.target.value)}
              maxLength={32}
              placeholder="e.g. Close Desk"
            />
          </div>
          <div className="fw-world__field">
            <label htmlFor="fw-build-foundation">Starting foundation</label>
            <select
              id="fw-build-foundation"
              value={buildFoundation}
              onChange={(event) => pickFoundation(event.target.value)}
            >
              {WORKER_FOUNDATIONS.map((row) => (
                <option key={row.key} value={row.key}>
                  {row.label} · {row.focus}
                </option>
              ))}
            </select>
          </div>
          <div className="fw-world__field">
            <label htmlFor="fw-build-routine">First routine</label>
            <select id="fw-build-routine" value={buildRoutine} onChange={(event) => setBuildRoutine(event.target.value)}>
              {foundation.routines.map((routine) => (
                <option key={routine} value={routine}>{routine}</option>
              ))}
            </select>
          </div>
          <div className="fw-build__preview">
            <span className="fw-build__preview-art">
              <ProofCrewCharacter name={foundation.defaultCharacter} size={42} decorative />
            </span>
            <div>
              <b>{PROOF_CREW[foundation.defaultCharacter].name} foundation · {foundation.focus}</b>
              <p>{foundation.function}</p>
              <ul>
                {foundation.workflow.map((step) => (
                  <li key={step}><Check /> {step}</li>
                ))}
              </ul>
              <small><Lock /> Inherits company space, role access and named approval. Your team configures it; GWG does not build it for you.</small>
            </div>
          </div>
          <div className="fw-build__actions">
            <button type="button" className="fw-button fw-button--solid" onClick={addFoundationWorker}>
              <Plus /> Add company worker
            </button>
            <small><ShieldCheck /> Agents draft and route. People approve and sign.</small>
          </div>
        </div>
      ) : (
        <div className="fw-build__form">
          <div className="fw-world__field">
            <label htmlFor="fw-connect-name">Agent or bot name</label>
            <input
              id="fw-connect-name"
              value={connectName}
              onChange={(event) => setConnectName(event.target.value)}
              maxLength={40}
              placeholder="e.g. Salesforce Sales Agent"
            />
          </div>
          <div className="fw-world__field">
            <label htmlFor="fw-connect-type">What did your team build?</label>
            <select id="fw-connect-type" value={connectType} onChange={(event) => setConnectType(event.target.value)}>
              <option>Agent</option>
              <option>Bot</option>
              <option>Workflow</option>
            </select>
          </div>
          <div className="fw-world__field">
            <label htmlFor="fw-connect-channel">Connect through</label>
            <select id="fw-connect-channel" value={connectChannel} onChange={(event) => setConnectChannel(event.target.value)}>
              {EXTERNAL_CONNECTIONS.map((item) => (
                <option key={item.name} value={item.name}>{item.name}</option>
              ))}
            </select>
          </div>
          <div className="fw-world__field">
            <label htmlFor="fw-connect-permission">Allowed action</label>
            <select
              id="fw-connect-permission"
              value={connectPermission}
              onChange={(event) => setConnectPermission(event.target.value)}
            >
              {PERMISSIONS.map((permission) => (
                <option key={permission} value={permission}>{permission}</option>
              ))}
            </select>
          </div>
          <div className="fw-build__preview">
            <span className="fw-build__preview-art">
              <PlugZap size={30} aria-hidden="true" />
            </span>
            <div>
              <b>Plug-in rules stay the same</b>
              <ul>
                <li><Check /> Runs inside your isolated company space.</li>
                <li><Check /> Access follows the role of the person it works for.</li>
                <li><Check /> Drafts and routes only; a named person approves any action.</li>
                <li><Check /> Every handoff and approval keeps a dated record.</li>
              </ul>
              <small><Lock /> Human approval is locked on for every connected agent or bot.</small>
            </div>
          </div>
          <div className="fw-build__actions">
            <button type="button" className="fw-button fw-button--solid" onClick={connectExternalWorker}>
              <PlugZap /> Test and connect
            </button>
            <small><ShieldCheck /> Demo connection check only. No live data moves.</small>
          </div>
        </div>
      )}

      {error ? <p className="fw-world__error" role="alert">{error}</p> : null}
      {notice ? <p className="fw-build__notice" role="status"><Sparkles /> {notice}</p> : null}

      {workers.length > 0 ? (
        <div className="fw-build__list">
          <h4>Company workers ({workers.length})</h4>
          {workers.map((worker) => (
            <article key={worker.id} className="fw-build__row">
              <ProofCrewCharacter name={worker.workerId} size={32} decorative />
              <div>
                <b>{worker.name}</b>
                <small>{worker.detail}</small>
              </div>
              <span className="fw-pill fw-pill--teal">{worker.status}</span>
            </article>
          ))}
        </div>
      ) : null}

      <p className="fw-world__note">
        <Sparkles /> Demo only: company workers stay in this browser tab and join the team room. In the signed-in platform, approved new-role ideas
        join your company build queue, and your team configures the worker on the foundation or connects an external bot
        inside the platform security rules.
      </p>
    </section>
  );
}
