import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useSearchParams } from "react-router";
import {
  Check,
  ChevronRight,
  Lock,
  Plus,
  Volume2,
} from "lucide-react";
import { ProofCrewCharacter, type ProofCrewName } from "../../components/gwg/proofCrew";
import { WildworkRealmScene } from "../../components/gwg/WildworkRealmScene";
import {
  CREW_ADD,
  CREW_AT_WORK,
  CREW_FOR,
  CREW_LEVELS,
} from "../../data/gwgWorkforceCharacters";
import { WORKER_REALMS, WORKER_WORLD } from "../../data/workerWorlds";
import { WORKER_FOUNDATIONS } from "../../convex/workerPersonalizationPolicy";
import { WildworkTeamDemo } from "./WildworkTeamDemo";
import { WorkerBuildPanel, type CompanyWorker } from "./WorkerBuildPanel";
import { WorkerTwinBuilder } from "./WorkerTwinBuilder";
import { WorkerProposalFlow } from "./WorkerProposalFlow";
import { WorkerVoiceDemo } from "./WorkerVoiceDemo";
import { WildworkSuiteDemo } from "./WildworkSuiteDemo";
import { WorldBotsPanel } from "./WorldBotsPanel";

type WorkerTab = "thesis" | "foundations" | "suite" | "team" | "bots" | "add" | "voice";

const TABS: [WorkerTab, string, string][] = [
  ["thesis", "One AI workforce", "Why Pyxis"],
  ["foundations", "Departments", "Ten realm workers"],
  ["suite", "Suite guides", "14 Pyxis specialists"],
  ["team", "Team room", "Work across teams"],
  ["bots", "Bots", "11 ready-made bots"],
  ["add", "Build & plug in", "My Workers + company build"],
  ["voice", "Voice & conversation", "Talk instead of type"],
];

/* -------------------------------------------------------------------------- */
/* Tab 1 — The World of Workers                                               */
/* -------------------------------------------------------------------------- */

function ThesisTab({ onGo }: { onGo: (tab: WorkerTab) => void }) {
  const points = [
    {
      title: "Starts from what people already know",
      body: "We start with what each person knows and how they learn, then build paths from your standards. Your team can build agents, bots, curriculum and its own LMS on our foundation.",
    },
    {
      title: "Speaks with a voice your people choose",
      body: "Every Wild Worker speaks with a voice the employee chooses. Workers share context across departments, so your people and agents communicate better too.",
    },
    {
      title: "Sits inside the tools your teams use",
      body: "Each worker sits where the work happens: email, calendar, CRM and the tools your teams already use.",
    },
    {
      title: "Leaves every decision with a named person",
      body: "People, agents and department workers share one room. Agents draft and route; a named reviewer approves and signs.",
    },
  ];
  return (
    <div className="fw-world__stack">
      <div className="fw-world__hero">
        <div>
          <p className="fw-world__kicker">{WORKER_WORLD.eyebrow}</p>
          <h2 className="fw-world__title">
            Your people and agents, <span>working as one team.</span>
          </h2>
          <p className="fw-world__lead">{WORKER_WORLD.lead}</p>
          <p className="fw-world__sub">{WORKER_WORLD.note}</p>
          <div className="fw-world__actions">
            <button type="button" className="fw-button fw-button--solid" onClick={() => onGo("foundations")}>
              Meet the ten department workers <ChevronRight />
            </button>
            <button type="button" className="fw-button fw-button--ghost" onClick={() => onGo("suite")}>
              Meet the fourteen suite guides <ChevronRight />
            </button>
            <button type="button" className="fw-button fw-button--ghost" onClick={() => onGo("team")}>
              Open the team room <ChevronRight />
            </button>
            <button type="button" className="fw-button fw-button--ghost" onClick={() => onGo("voice")}>
              Voice and conversation <Volume2 />
            </button>
          </div>
        </div>
        <div className="fw-world__realm-pick" aria-label="Pyxis department realms">
          {CREW_AT_WORK.map((crew, index) => (
            <button
              key={crew.id}
              type="button"
              className="fw-world__realm-chip"
              onClick={() => onGo("foundations")}
              style={{ animationDelay: `${index * 55}ms` }}
            >
              <span className={`fw-world__portrait fw-world__portrait--${crew.id}`}>
                <ProofCrewCharacter name={crew.id} size={40} decorative />
              </span>
              <span>
                <b>{crew.department}</b>
                <small>{crew.name} · {crew.realm}</small>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="fw-world__grid fw-world__grid--4">
        {points.map((point) => (
          <article key={point.title} className="fw-world__card">
            <span className="fw-world__dot" aria-hidden="true" />
            <h3>{point.title}</h3>
            <p>{point.body}</p>
          </article>
        ))}
      </div>

      <div className="fw-world__split">
        <div className="fw-world__panel">
          <p className="fw-world__kicker">The three levels of Pyxis</p>
          <h3 className="fw-world__h3">Know your people, work inside their tools, prove the work.</h3>
          <ol className="fw-world__flow">
            {CREW_LEVELS.map((step) => (
              <li key={step.n}>
                <span>{step.n}</span>
                <div>
                  <b>{step.level} · {step.title}</b>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="fw-world__panel fw-world__panel--dark">
          <p className="fw-world__kicker fw-world__kicker--gold">Ten departments. Ten realm workers.</p>
          <h3 className="fw-world__h3">Every department has its own worker.</h3>
          <p className="fw-world__cardcopy">
            Accounting talks to Marketing. Sales talks to Legal. Each department has a realm worker with a fixed job,
            workflow, tools and routines, and every employee names a personal Wild Worker from that foundation.
          </p>
          <ul className="fw-world__checks">
            <li><Check /> An employee can change a worker&apos;s name, look and voice on My Workers.</li>
            <li><Check /> The department job, tools and learning standard stay the same.</li>
            <li><Check /> Your team builds new workers on our foundation inside your security rules, or plugs in an agent or bot built in another app.</li>
          </ul>
          <div className="fw-world__actions">
            <button type="button" className="fw-button fw-button--gold" onClick={() => onGo("add")}>
              Build or plug in a worker <Plus />
            </button>
            <button type="button" className="fw-button fw-button--ghost" onClick={() => onGo("suite")}>
              Meet the fourteen suite guides <ChevronRight />
            </button>
          </div>
        </div>
      </div>

      <div className="fw-world__grid fw-world__grid--3">
        {CREW_FOR.map((card) => (
          <article key={card.id} className="fw-world__forcard">
            <small>{card.label}</small>
            <b>{card.title}</b>
            <p>{card.body}</p>
            <button
              type="button"
              className="fw-world__link"
              onClick={() => onGo(card.id === "company" ? "add" : card.id === "you" ? "add" : "team")}
            >
              {card.cta} <ChevronRight />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Tab 2 — Ten department realms                                              */
/* -------------------------------------------------------------------------- */

function FoundationsTab({ onGo }: { onGo: (tab: WorkerTab) => void }) {
  const [selected, setSelected] = useState<ProofCrewName>("dub");
  const crew = CREW_AT_WORK.find((row) => row.id === selected) ?? CREW_AT_WORK[0];
  const foundation = WORKER_FOUNDATIONS.find((row) => row.defaultCharacter === selected) ?? WORKER_FOUNDATIONS[0];
  return (
    <div className="fw-world__stack">
      <div className="fw-world__sectionhead">
        <div>
          <p className="fw-world__kicker">Pyxis · ten departments, one AI workforce</p>
          <h2 className="fw-world__title">Ten department workers, one team</h2>
          <p className="fw-world__lead">
            Every realm is a company department with its own worker, species and landscape. The job is fixed by Pyxis.
            The name, look and voice belong to the employee.
          </p>
        </div>
        <button type="button" className="fw-button fw-button--ghost" onClick={() => onGo("add")}>
          Name your own Wild Worker <ChevronRight />
        </button>
      </div>

      <div className="fw-world__detail">
        <div className="fw-world__detail-scene">
          <WildworkRealmScene id={crew.id} />
          <div className="fw-world__detail-badge">
            <ProofCrewCharacter name={crew.id} size={54} />
          </div>
        </div>
        <div className="fw-world__detail-copy">
          <span className="fw-pill fw-pill--gold">{crew.dimension} · {crew.realm}</span>
          <h3>
            {crew.name} <span>· {crew.department}</span>
          </h3>
          <p className="fw-world__species">{crew.species} · {crew.setting}</p>
          <p>{foundation.function}</p>
          <div className="fw-world__detail-grid">
            <div>
              <b>Fixed workflow</b>
              <ol>
                {foundation.workflow.map((step, index) => (
                  <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>
                ))}
              </ol>
            </div>
            <div>
              <b>Fixed abilities</b>
              <ul>
                {foundation.capabilities.map((item) => (
                  <li key={item}><Check /> {item}</li>
                ))}
              </ul>
              <b className="fw-world__subhead">Tools</b>
              <p className="fw-world__small">{foundation.tools.join(" · ")}</p>
            </div>
            <div>
              <b>Routines</b>
              <ul>
                {foundation.routines.map((item) => (
                  <li key={item}><Check /> {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <b>Communication and handoff</b>
              <p className="fw-world__small">{foundation.communication}</p>
              <b className="fw-world__subhead">Learning standard</b>
              <p className="fw-world__small">{foundation.learningComponents.join(" · ")}</p>
            </div>
          </div>
          <p className="fw-world__note">
            <Lock /> An employee changes the name, look and voice only. The department job, workflow, tools, routines
            and learning standard stay the same for every worker.
          </p>
        </div>
      </div>

      <div className="fw-world__foundations" role="tablist" aria-label="Ten department realm workers">
        {CREW_AT_WORK.map((row) => {
          const active = row.id === selected;
          return (
            <button
              key={row.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`fw-world__foundation ${active ? "is-active" : ""}`}
              onClick={() => setSelected(row.id)}
            >
              <span className="fw-world__foundation-art">
                <WildworkRealmScene id={row.id} decorative />
              </span>
              <span className="fw-world__foundation-copy">
                <small>{row.dimension}</small>
                <b>{row.realm}</b>
                <em>{row.name} · {row.department}</em>
                <span>{row.setting}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="fw-world__callout">
        <div>
          <p className="fw-world__kicker">Departments, not process steps</p>
          <h3 className="fw-world__h3">Accounting talks to Marketing. Sales talks to Legal.</h3>
          <p className="fw-world__cardcopy">
            Pyxis gives every department its own worker and one shared way to work. Finance answers Sales with the
            invoice and its owner. Sales asks Legal for a contract check. Legal stops for a named reviewer. Each realm
            makes the handoff easy to see, so people and agents know who owns the next step.
          </p>
        </div>
        <div className="fw-world__species-list">
          {WORKER_REALMS.map((realm) => (
            <span key={realm.id}><b>{realm.realm}</b> · {realm.workerName} · {realm.species}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Tab 3 — Team room                                                          */
/* -------------------------------------------------------------------------- */

function TeamTab({ companyWorkers }: { companyWorkers: CompanyWorker[] }) {
  return <WildworkTeamDemo companyWorkers={companyWorkers} />;
}

/* -------------------------------------------------------------------------- */
/* Tab 4 — Build, plug in and add a worker                                    */
/* -------------------------------------------------------------------------- */

function AddWorkerTab({
  companyWorkers,
  setCompanyWorkers,
}: {
  companyWorkers: CompanyWorker[];
  setCompanyWorkers: Dispatch<SetStateAction<CompanyWorker[]>>;
}) {
  return (
    <div className="fw-world__stack">
      <div className="fw-world__sectionhead">
        <div>
          <p className="fw-world__kicker">{CREW_ADD.eyebrow}</p>
          <h2 className="fw-world__title">{CREW_ADD.title}</h2>
          <p className="fw-world__lead">{CREW_ADD.body}</p>
        </div>
      </div>
      <ol className="fw-world__steps">
        {CREW_ADD.steps.map((step, index) => (
          <li key={step}>
            <span>{index + 1}</span>
            <b>{step}</b>
          </li>
        ))}
      </ol>
      <WorkerTwinBuilder />
      <WorkerBuildPanel workers={companyWorkers} setWorkers={setCompanyWorkers} />
      <WorkerProposalFlow />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* World of Workers demo tab                                                  */
/* -------------------------------------------------------------------------- */

function tabFromQuery(requested: string | null): WorkerTab {
  if (requested === "foundations" || requested === "departments") return "foundations";
  if (requested === "suite" || requested === "specialists") return "suite";
  if (requested === "team") return "team";
  if (requested === "bots") return "bots";
  if (requested === "voice") return "voice";
  if (requested === "add" || requested === "propose" || requested === "build") return "add";
  return "thesis";
}

export function WorldOfWorkersDemo() {
  const [searchParams] = useSearchParams();
  const requested = searchParams.get("tab");
  const [tab, setTab] = useState<WorkerTab>(() => tabFromQuery(requested));
  const [companyWorkers, setCompanyWorkers] = useState<CompanyWorker[]>([]);

  useEffect(() => {
    if (requested !== "propose") return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("fw-propose-title")?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [requested]);

  return (
    <div className="fw-world">
      <header className="fw-world__bar">
        <div>
          <p className="fw-world__eyebrow">Platform tour · World of Workers</p>
          <h1 className="fw-world__heading">Pyxis</h1>
        </div>
        <div className="fw-world__tabs" role="tablist" aria-label="World of Workers sections">
          {TABS.map(([id, label, hint]) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`fw-world-tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`fw-world-panel-${id}`}
              className={tab === id ? "is-active" : ""}
              onClick={() => setTab(id)}
            >
              <b>{label}</b>
              <small>{hint}</small>
            </button>
          ))}
        </div>
      </header>
      <div
        className="fw-world__panelwrap"
        role="tabpanel"
        id={`fw-world-panel-${tab}`}
        aria-labelledby={`fw-world-tab-${tab}`}
      >
        {tab === "thesis" ? <ThesisTab onGo={setTab} /> : null}
        {tab === "foundations" ? <FoundationsTab onGo={setTab} /> : null}
        {tab === "suite" ? <WildworkSuiteDemo /> : null}
        <div hidden={tab !== "team"}>
          <TeamTab companyWorkers={companyWorkers} />
        </div>
        <div hidden={tab !== "bots"}>
          <WorldBotsPanel workers={companyWorkers} setWorkers={setCompanyWorkers} />
        </div>
        <div hidden={tab !== "add"}>
          <AddWorkerTab companyWorkers={companyWorkers} setCompanyWorkers={setCompanyWorkers} />
        </div>
        {tab === "voice" ? <WorkerVoiceDemo /> : null}
      </div>
    </div>
  );
}
