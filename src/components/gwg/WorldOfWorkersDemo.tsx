import { useEffect, useState } from "react";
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
  CREW_FLOW,
  CREW_FOR,
} from "../../data/gwgWorkforceCharacters";
import { WORKER_REALMS, WORKER_WORLD } from "../../data/workerWorlds";
import { WORKER_FOUNDATIONS } from "../../convex/workerPersonalizationPolicy";
import { WorkerTwinBuilder } from "./WorkerTwinBuilder";
import { WorkerProposalFlow } from "./WorkerProposalFlow";
import { WorkerVoiceDemo } from "./WorkerVoiceDemo";

type WorkerTab = "thesis" | "foundations" | "add" | "voice";

const TABS: [WorkerTab, string, string][] = [
  ["thesis", "Second workforce", "Why AI twins"],
  ["foundations", "Ten foundations", "Wildwork realms"],
  ["add", "Add a worker", "My Workers + approval"],
  ["voice", "Voice & conversation", "Talk instead of type"],
];

/* -------------------------------------------------------------------------- */
/* Tab 1 — The second workforce                                               */
/* -------------------------------------------------------------------------- */

function ThesisTab({ onGo }: { onGo: (tab: WorkerTab) => void }) {
  const points = [
    {
      title: "It learns how you learn",
      body: "The journey starts with what each employee already knows and how they learn, then builds the path to your written standard.",
    },
    {
      title: "It learns how you communicate",
      body: "Every AI twin speaks with a voice the employee chooses: one of the GWG library voices or a voice recorded from their own sample.",
    },
    {
      title: "It learns how you work",
      body: "Each worker is placed where the work happens: at the hard step, inside the workflow, beside the system your team already uses.",
    },
    {
      title: "It learns who you work with and how you decide",
      body: "People, agents and handoffs sit on one map. Decisions keep a named reviewer and a dated record; automation may draft, never sign.",
    },
  ];
  return (
    <div className="fw-world__stack">
      <div className="fw-world__hero">
        <div>
          <p className="fw-world__kicker">{WORKER_WORLD.eyebrow}</p>
          <h2 className="fw-world__title">
            Build a second workforce. <span>Not a copy of your staff.</span>
          </h2>
          <p className="fw-world__lead">{WORKER_WORLD.lead}</p>
          <p className="fw-world__sub">{WORKER_WORLD.note}</p>
          <div className="fw-world__actions">
            <button type="button" className="fw-button fw-button--solid" onClick={() => onGo("foundations")}>
              Meet the ten foundations <ChevronRight />
            </button>
            <button type="button" className="fw-button fw-button--ghost" onClick={() => onGo("voice")}>
              Voice and conversation <Volume2 />
            </button>
          </div>
        </div>
        <div className="fw-world__realm-pick" aria-label="Wildwork realms">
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
                <b>{crew.realm}</b>
                <small>{crew.name}</small>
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
          <p className="fw-world__kicker">How GWG personalizes the journey</p>
          <h3 className="fw-world__h3">Keep your systems. Start with the learner.</h3>
          <ol className="fw-world__flow">
            {CREW_FLOW.map((step) => (
              <li key={step.n}>
                <span>{step.n}</span>
                <div>
                  <b>{step.title}</b>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="fw-world__panel fw-world__panel--dark">
          <p className="fw-world__kicker fw-world__kicker--gold">What the ten characters are</p>
          <h3 className="fw-world__h3">Ten GWG foundation workers. One Wildwork.</h3>
          <p className="fw-world__cardcopy">
            The ten characters are the GWG foundation characters. Each one has a realm, a species and a fixed
            foundation: what it does, its workflow, its abilities and its learning components.
          </p>
          <ul className="fw-world__checks">
            <li><Check /> An employee can change a worker&apos;s name, look and voice on My Workers.</li>
            <li><Check /> Its abilities stay the same.</li>
            <li><Check /> Want a worker with a brand-new job? Anyone can propose one. Your admin reviews it, and GWG decides what to build.</li>
          </ul>
          <button type="button" className="fw-button fw-button--gold" onClick={() => onGo("add")}>
            See how a company adds a worker <Plus />
          </button>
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
              onClick={() => onGo(card.id === "company" ? "foundations" : card.id === "you" ? "add" : "thesis")}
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
/* Tab 2 — Ten foundations                                                    */
/* -------------------------------------------------------------------------- */

function FoundationsTab({ onGo }: { onGo: (tab: WorkerTab) => void }) {
  const [selected, setSelected] = useState<ProofCrewName>("dub");
  const crew = CREW_AT_WORK.find((row) => row.id === selected) ?? CREW_AT_WORK[0];
  const foundation = WORKER_FOUNDATIONS.find((row) => row.defaultCharacter === selected) ?? WORKER_FOUNDATIONS[0];
  return (
    <div className="fw-world__stack">
      <div className="fw-world__sectionhead">
        <div>
          <p className="fw-world__kicker">Wildwork · ten realms, one workforce</p>
          <h2 className="fw-world__title">The ten GWG foundation workers</h2>
          <p className="fw-world__lead">
            Every realm is its own dimension with a species, a landscape and a real job to do. The character is
            the look an employee can keep or change. The foundation is fixed.
          </p>
        </div>
        <button type="button" className="fw-button fw-button--ghost" onClick={() => onGo("add")}>
          Name your own AI twin <ChevronRight />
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
            {crew.name} <span>· {crew.role}</span>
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
              <b className="fw-world__subhead">Learning components</b>
              <p className="fw-world__small">{foundation.learningComponents.join(" · ")}</p>
            </div>
          </div>
          <p className="fw-world__note">
            <Lock /> An employee changes the name, look and voice only. The function, workflow, abilities and
            learning components stay the same for every worker.
          </p>
        </div>
      </div>

      <div className="fw-world__foundations" role="tablist" aria-label="Ten GWG foundations">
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
                <em>{row.name} · {row.role}</em>
                <span>{row.setting}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="fw-world__callout">
        <div>
          <p className="fw-world__kicker">Species and settings</p>
          <h3 className="fw-world__h3">A nature world, not a tool menu.</h3>
          <p className="fw-world__cardcopy">
            Wildwork is the World of Workers: a galaxy of ten linked realms. Each realm tells an employee what
            their AI twin is for without a manual: a lantern owl guides, a badger coach gives one hint, a
            raccoon proofer checks the evidence, an inkwell frog signs as a named reviewer.
          </p>
        </div>
        <div className="fw-world__species-list">
          {WORKER_REALMS.map((realm) => (
            <span key={realm.id}><b>{realm.realm}</b> · {realm.species}</span>
          ))}
        </div>
      </div>
    </div>
  );
}


/* -------------------------------------------------------------------------- */
/* Tab 3 — Add a worker                                                       */
/* -------------------------------------------------------------------------- */

function AddWorkerTab() {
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
      <WorkerProposalFlow />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* World of Workers demo tab                                                  */
/* -------------------------------------------------------------------------- */

export function WorldOfWorkersDemo() {
  const [searchParams] = useSearchParams();
  const requested = searchParams.get("tab");
  const initialTab: WorkerTab =
    requested === "foundations" || requested === "voice" || requested === "add" || requested === "thesis"
      ? requested
      : requested === "propose"
        ? "add"
        : "thesis";
  const [tab, setTab] = useState<WorkerTab>(initialTab);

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
          <h1 className="fw-world__heading">Wildwork</h1>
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
        {tab === "add" ? <AddWorkerTab /> : null}
        {tab === "voice" ? <WorkerVoiceDemo /> : null}
      </div>
    </div>
  );
}
