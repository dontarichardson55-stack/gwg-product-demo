import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Check, Download, X } from "lucide-react";
import { Brand } from "./FieldworkBrand";
import { OriChat } from "./FieldworkOri";

type Stage = "briefing" | "drill" | "checkpoint" | "seal";

const stages: { id: Stage; n: string; label: string; meta: string }[] = [
  { id: "briefing", n: "01", label: "Briefing", meta: "5 min" },
  { id: "drill", n: "02", label: "Drill", meta: "15 min" },
  { id: "checkpoint", n: "03", label: "Checkpoint", meta: "10 min" },
  { id: "seal", n: "04", label: "Seal", meta: "5 min" },
];

const practiceItems = [
  { id: "un", title: "UN number verified", meta: "Shipper declaration · line 04" },
  { id: "sds", title: "Safety data sheet on file", meta: "Current revision · 2026" },
  { id: "pack", title: "Packing instruction matched", meta: "PI 965 · lithium ion" },
  { id: "weight", title: "Gross weight within limit", meta: "100 kg – 100 t · charter" },
  { id: "accept", title: "Acceptance checklist signed", meta: "DG desk · two-person rule" },
  { id: "decl", title: "Shipper declaration complete", meta: "Signature and date present" },
];

const stopConditions = new Set(["un", "decl"]);

function BriefingPanel({ onDrill }: { onDrill: () => void }) {
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [checked, setChecked] = useState(false);

  const toggleMark = (id: string) => {
    setMarked((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setChecked(false);
  };

  const correct =
    marked.size === stopConditions.size &&
    [...marked].every((id) => stopConditions.has(id));

  return (
    <>
      <div className="fw-briefing__top">
        <span className="fw-mono">FRA / IAH · FRT-AIR-DG-014</span>
        <div className="fw-slide-count">
          <b>05</b>
          <span>min briefing</span>
        </div>
      </div>

      <div className="fw-briefing__title">
        <h2>
          The 24-month
          <br />
          <em>clock.</em>
        </h2>
        <p>
          Recurrent training is due within 24 months. Records are kept for 36. The
          difference is where most desks lose the thread.
        </p>
      </div>

      <div className="fw-route-visual">
        <div className="fw-route-visual__top">
          <span>Worked example / air export</span>
          <b>DG acceptance</b>
        </div>
        <div className="fw-route-diagram">
          <span className="fw-route-point">FRA</span>
          <span className="fw-route-track" />
          <span className="fw-route-point fw-route-point--empty">IAH</span>
        </div>
        <div className="fw-route-names">
          <span>Frankfurt / origin</span>
          <span>Houston / destination</span>
        </div>
        <div className="fw-route-visual__foot">
          <span>
            Charter <b>100 kg – 100 t</b>
          </span>
          <span>
            UN <b>3480</b>
          </span>
          <span>
            Class <b>9</b>
          </span>
          <span>
            Packing <b>PI 965</b>
          </span>
        </div>
      </div>

      <div className="fw-practice">
        <div className="fw-practice__head">
          <h3>Mark the two stop conditions.</h3>
          <div className="fw-practice__count">
            <b>{marked.size} / 6</b>
            <span>marked</span>
            <button
              className="fw-practice__clear"
              type="button"
              disabled={marked.size === 0}
              onClick={() => {
                setMarked(new Set());
                setChecked(false);
              }}
            >
              Clear
            </button>
          </div>
        </div>
        <div className="fw-practice__grid">
          {practiceItems.map((item) => {
            const isMarked = marked.has(item.id);
            return (
              <button
                className={`fw-practice__item${isMarked ? " fw-practice__item--on" : ""}`}
                key={item.id}
                type="button"
                aria-pressed={isMarked}
                onClick={() => toggleMark(item.id)}
              >
                <span className="fw-practice__tick" aria-hidden="true">
                  {isMarked ? <Check /> : ""}
                </span>
                <span>
                  <b>{item.title}</b>
                  <span>{item.meta}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="fw-practice__actions">
          <button
            className="fw-textlink"
            type="button"
            disabled={marked.size === 0}
            onClick={() => setChecked(true)}
          >
            Check answer <ArrowRight />
          </button>
          {checked ? (
            <span
              className={`fw-practice__feedback${
                correct ? " fw-practice__feedback--ok" : " fw-practice__feedback--review"
              }`}
              role="status"
            >
              {correct
                ? "Correct. An unverified UN number and an incomplete declaration both stop the acceptance."
                : "Not quite. The two stop conditions are the unverified UN number and the incomplete shipper declaration."}
            </span>
          ) : (
            <span className="fw-practice__note">Click to mark / quick check, not the drill</span>
          )}
        </div>
        <div className="fw-practice__actions">
          <button className="fw-textlink" type="button" onClick={onDrill}>
            Open the drill <ArrowRight />
          </button>
          <span className="fw-practice__note">Ori can explain any line</span>
        </div>
      </div>
    </>
  );
}

const drillScenarios = [
  {
    id: "declaration",
    tag: "Decision 01 / declaration",
    title: "The declaration is unsigned.",
    detail:
      "UN 3480 is verified. The SDS is current. The shipper declaration has no signature. The flight is in two hours.",
    options: [
      {
        id: "accept",
        label: "Accept and note the omission",
        detail: "The desk can chase the signature after uplift.",
        correct: false,
      },
      {
        id: "stop",
        label: "Stop the acceptance",
        detail: "Return the declaration to the shipper.",
        correct: true,
      },
      {
        id: "verify",
        label: "Accept if the UN number is verified",
        detail: "A second check covers the missing signature.",
        correct: false,
      },
    ],
    explanation:
      "An incomplete shipper declaration is a stop condition. A note does not make an unsigned declaration acceptable.",
    source: "SOP §4.2 · IATA DGR 1.5",
  },
  {
    id: "mismatch",
    tag: "Decision 02 / packing",
    title: "The SDS does not match the declaration.",
    detail:
      "The declaration lists UN 3480, Class 9, PI 965. The SDS lists UN 3481. The packing instruction otherwise matches.",
    options: [
      {
        id: "accept",
        label: "Accept — both are Class 9",
        detail: "The difference is only the UN number.",
        correct: false,
      },
      {
        id: "stop",
        label: "Stop and query the shipper",
        detail: "The declaration and SDS must describe the same goods.",
        correct: true,
      },
      {
        id: "change",
        label: "Change the SDS to UN 3480",
        detail: "The desk can align the records itself.",
        correct: false,
      },
    ],
    explanation:
      "The declaration and SDS must agree. A mismatch is a stop condition, not a desk correction. Return it to the shipper for a corrected declaration and SDS.",
    source: "SOP §4.2 · IATA DGR 1.5 · PI 965",
  },
];

function DrillPanel({ onCheckpoint }: { onCheckpoint: () => void }) {
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const scenario = drillScenarios[step];
  const selected = scenario.options.find((option) => option.id === pick);

  const choose = (option: (typeof scenario.options)[number]) => {
    if (pick) return;
    setPick(option.id);
    if (option.correct) setScore((value) => value + 1);
  };

  const next = () => {
    if (step + 1 < drillScenarios.length) {
      setStep((value) => value + 1);
      setPick(null);
    } else {
      setDone(true);
    }
  };

  const restart = () => {
    setStep(0);
    setPick(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="fw-drill fw-drill--done">
        <span className="fw-kicker">Drill complete / 02 decisions</span>
        <h2>
          {score} of {drillScenarios.length} <em>clean decisions.</em>
        </h2>
        <p>
          {score === drillScenarios.length
            ? "The stop conditions held. The evidence is ready for the checkpoint."
            : "Review the stop conditions before the checkpoint. A note cannot replace a missing declaration."}
        </p>
        <div className="fw-drill__actions">
          <button className="fw-button" type="button" onClick={onCheckpoint}>
            Go to checkpoint <ArrowRight />
          </button>
          <button className="fw-textlink" type="button" onClick={restart}>
            Restart drill <ArrowRight />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fw-drill">
      <div className="fw-briefing__top">
        <span className="fw-mono">{scenario.tag}</span>
        <div className="fw-slide-count">
          <b>{String(step + 1).padStart(2, "0")}</b>
          <span>of 02</span>
        </div>
      </div>

      <div className="fw-drill__case">
        <span className="fw-mono">Case / FRT-AIR-DG-014</span>
        <h2>{scenario.title}</h2>
        <p>{scenario.detail}</p>
      </div>

      <div className="fw-drill__options" role="group" aria-label="Choose a decision">
        {scenario.options.map((option) => {
          const state =
            pick === null
              ? ""
              : option.correct
                ? " fw-drill__option--correct"
                : option.id === pick
                  ? " fw-drill__option--wrong"
                  : " fw-drill__option--muted";
          return (
            <button
              className={`fw-drill__option${state}`}
              key={option.id}
              type="button"
              aria-pressed={pick === option.id}
              onClick={() => choose(option)}
            >
              <span className="fw-drill__mark" aria-hidden="true">
                {pick && option.correct ? <Check /> : pick === option.id ? <X /> : ""}
              </span>
              <span>
                <b>{option.label}</b>
                <span>{option.detail}</span>
              </span>
            </button>
          );
        })}
      </div>

      {selected ? (
        <div
          className={`fw-drill__feedback${
            selected.correct ? " fw-drill__feedback--ok" : " fw-drill__feedback--review"
          }`}
          role="status"
        >
          <b>{selected.correct ? "Correct." : "Review the decision."}</b>
          <p>{scenario.explanation}</p>
          <span className="fw-mono">Source / {scenario.source}</span>
        </div>
      ) : (
        <p className="fw-drill__hint">Choose one. The source opens after the decision.</p>
      )}

      <div className="fw-drill__actions">
        <button className="fw-button" type="button" disabled={!pick} onClick={next}>
          {step + 1 === drillScenarios.length ? "Finish drill" : "Next decision"} <ArrowRight />
        </button>
        <span className="fw-mono">
          Score / {score} of {drillScenarios.length}
        </span>
      </div>
    </div>
  );
}

const checkpointItems = [
  { label: "Shipper declaration", meta: "Signed · 18 Nov", ready: true },
  { label: "UN number verified", meta: "UN 3480 · declaration + SDS", ready: true },
  { label: "Packing instruction", meta: "PI 965 · matched", ready: true },
  { label: "Manager sign-off", meta: "M. Keller", ready: false },
];

function CheckpointPanel({
  ready,
  onApprove,
  onSeal,
}: {
  ready: boolean;
  onApprove: () => void;
  onSeal: () => void;
}) {
  return (
    <div className="fw-checkpoint">
      <div className="fw-briefing__top">
        <span className="fw-mono">Checkpoint / manager review</span>
        <div className="fw-slide-count">
          <b>10</b>
          <span>min review</span>
        </div>
      </div>

      <div className="fw-briefing__title">
        <h2>
          Bring the evidence
          <br />
          <em>together.</em>
        </h2>
        <p>
          The manager sees the decision, the source and the open question. The review is
          a conversation about the work, not a completion badge.
        </p>
      </div>

      <div className="fw-checkpoint__grid">
        <article className="fw-checkpoint__reviewer">
          <span className="fw-mono">Reviewer / learning director</span>
          <div className="fw-checkpoint__person">
            <span>MK</span>
            <div>
              <b>Mira Keller</b>
              <small>Fracht Group · Basel</small>
            </div>
          </div>
          <blockquote>
            “Show me the declaration and the packing instruction. I do not need the
            completion badge.”
          </blockquote>
          <span className="fw-mono">Review / 18 Nov 2026</span>
        </article>

        <div className="fw-checkpoint__evidence">
          <div className="fw-checkpoint__evidence-head">
            <span>Evidence / 03 items</span>
            <b>{ready ? "Ready to seal" : "1 open"}</b>
          </div>
          {checkpointItems.map((item) => {
            const isReady = item.ready || (item.label === "Manager sign-off" && ready);
            return (
              <div className="fw-checkpoint__item" key={item.label}>
                <span className={isReady ? "is-ready" : "is-open"} aria-hidden="true">
                  {isReady ? <Check /> : ""}
                </span>
                <div>
                  <b>{item.label}</b>
                  <small>{isReady ? item.meta : "Pending manager sign-off"}</small>
                </div>
                <em>{isReady ? "ready" : "open"}</em>
              </div>
            );
          })}
        </div>
      </div>

      <div className="fw-checkpoint__actions">
        <button className="fw-button" type="button" disabled={ready} onClick={onApprove}>
          {ready ? "Checkpoint approved" : "Approve checkpoint"} <Check />
        </button>
        <button className="fw-textlink" type="button" onClick={onSeal}>
          Open the seal <ArrowRight />
        </button>
      </div>
    </div>
  );
}

function SealPanel({ ready, onReplay }: { ready: boolean; onReplay: () => void }) {
  const status = ready ? "Sealed" : "Draft";
  const download = () => {
    const record = [
      "GWG / FIELDWORK — EVIDENCE RECORD",
      "",
      "Record: FRT-SC-001",
      "Learner: M. Brunner",
      "Desk: Air export · Basel DG",
      "Standard: IATA DGR 1.5 / FRT-AIR-DG-014",
      "Baseline: 46",
      "Measured: 82",
      "Delta: +36",
      "Evidence: 03 items",
      "Manager: M. Keller",
      "Review: 18 Nov 2026",
      `Status: ${status.toUpperCase()}`,
      "",
      "This is an illustrative demo record. It is not a Fracht controlled document",
      "and not a compliance certification.",
    ].join("\n");
    const blob = new Blob([record], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "FRT-SC-001-evidence-record.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  return (
    <div className="fw-sealpanel">
      <div className="fw-briefing__top">
        <span className="fw-mono">Seal / evidence record</span>
        <div className={`fw-state-pill${ready ? "" : " fw-state-pill--draft"}`}>{status}</div>
      </div>

      <div className="fw-briefing__title">
        <h2>
          Seal what
          <br />
          <em>changed.</em>
        </h2>
        <p>
          A dated scorecard that names the standard, the task and the person accountable.
          The public demo can download the illustrative record.
        </p>
      </div>

      <article className="fw-sealcard">
        <div className="fw-sealcard__head">
          <div>
            <span className="fw-mono">FRT-SC-001 · 18 Nov 2026</span>
            <h3>
              DG acceptance
              <br />
              <em>Basel DG desk</em>
            </h3>
          </div>
          <div className="fw-seal">
            <span>
              GWG
              <br />
              verified
            </span>
            <b>82</b>
          </div>
        </div>
        <div className="fw-sealcard__rows">
          <div>
            <span>Baseline</span>
            <b>46 / aware</b>
          </div>
          <div>
            <span>Measured</span>
            <b>82 / applied</b>
          </div>
          <div>
            <span>Delta</span>
            <b>+36</b>
          </div>
          <div>
            <span>Evidence</span>
            <b>03 items</b>
          </div>
          <div>
            <span>Standard</span>
            <b>IATA DGR 1.5</b>
          </div>
          <div>
            <span>Manager</span>
            <b>M. Keller</b>
          </div>
        </div>
        <div className="fw-sealcard__foot">
          <span>Read-only after sealing</span>
          <b>{ready ? "Signed and sealed" : "Draft · checkpoint open"}</b>
        </div>
      </article>

      <div className="fw-sealpanel__actions">
        <button className="fw-button" type="button" onClick={download}>
          Download record <Download />
        </button>
        <button className="fw-textlink" type="button" onClick={onReplay}>
          Replay briefing <ArrowRight />
        </button>
        {!ready ? (
          <span className="fw-mono fw-sealpanel__note">
            Draft only — approve the checkpoint to seal.
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function ClassroomStudy() {
  const [stage, setStage] = useState<Stage>("briefing");
  const [checkpointReady, setCheckpointReady] = useState(false);
  const [traceOpen, setTraceOpen] = useState(false);
  const stageIndex = stages.findIndex((item) => item.id === stage);

  return (
    <div className="fw-app fw-classroom">
      <header className="fw-appbar">
        <div className="fw-appbar__left">
          <Link to="/" className="fw-appbar__brand" aria-label="GWG home">
            <Brand size={25} />
          </Link>
          <div className="fw-appbar__context">
            <b>Fracht Group</b>
            <i />
            <span>Guest workspace</span>
          </div>
          <nav className="fw-appbar__nav" aria-label="Workspace">
            <a
              href="#stage"
              aria-current={stage === "briefing" || stage === "drill" ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault();
                setStage("briefing");
              }}
            >
              Classroom
            </a>
            <Link to="/walkthrough">Studio</Link>
            <a
              href="#stage"
              aria-current={stage === "checkpoint" || stage === "seal" ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault();
                setStage("checkpoint");
              }}
            >
              Evidence
            </a>
          </nav>
        </div>
        <div className="fw-appbar__right">
          <span className="fw-appbar__session">Session 02 / 03</span>
          <Link className="fw-appbar__exit" to="/">
            Exit <X />
          </Link>
        </div>
      </header>

      <div className="fw-classroom__head">
        <div className="fw-classroom__title">
          <p className="fw-kicker">Virtual classroom / 04</p>
          <h1>
            DG acceptance <em>— session two</em>
          </h1>
        </div>
        <div className="fw-classroom__meta">
          <div>
            <span>Desk</span>
            <b>Air export · Basel</b>
          </div>
          <div>
            <span>Format</span>
            <b>Briefing · 5 min</b>
          </div>
          <div>
            <span>Cohort</span>
            <b>28 learners</b>
          </div>
        </div>
      </div>

      <div className="fw-classroom__layout">
        <aside className="fw-spine" aria-label="Session route">
          <div className="fw-spine__label">Session route / 04</div>
          <ol className="fw-spine__list">
            {stages.map((item, index) => (
              <li
                className={`fw-spine__item${stage === item.id ? " fw-spine__item--active" : ""}`}
                key={item.id}
              >
                <button
                  className="fw-spine__button"
                  type="button"
                  aria-current={stage === item.id ? "step" : undefined}
                  onClick={() => setStage(item.id)}
                >
                  <b>{item.n}</b>
                  <div>
                    <span>{item.label}</span>
                    <small>
                      {item.meta} ·{" "}
                      {index < stageIndex ? "done" : index === stageIndex ? "current" : "ready"}
                    </small>
                  </div>
                </button>
              </li>
            ))}
          </ol>
          <div className="fw-spine__progress">
            <span>
              <span>Session progress</span>
              <span>{Math.round(((stageIndex + 1) / stages.length) * 100)}%</span>
            </span>
            <div className="fw-spine__bar">
              <i style={{ width: `${((stageIndex + 1) / stages.length) * 100}%` }} />
            </div>
          </div>
        </aside>

        <section className="fw-briefing" id="stage" aria-live="polite">
          {stage === "briefing" ? (
            <BriefingPanel onDrill={() => setStage("drill")} />
          ) : null}
          {stage === "drill" ? (
            <DrillPanel onCheckpoint={() => setStage("checkpoint")} />
          ) : null}
          {stage === "checkpoint" ? (
            <CheckpointPanel
              ready={checkpointReady}
              onApprove={() => setCheckpointReady(true)}
              onSeal={() => setStage("seal")}
            />
          ) : null}
          {stage === "seal" ? (
            <SealPanel ready={checkpointReady} onReplay={() => setStage("briefing")} />
          ) : null}
        </section>

        <aside className="fw-ori" aria-label="Ori learning coach">
          <div className="fw-ori__head">
            <div className="fw-ori__name">Ori</div>
            <div className="fw-ori__status">
              <i />
              Live demo · 4 sources
            </div>
          </div>
          <div className="fw-ori__body">
            <div className="fw-ori__intro">
              <span className="fw-mono">Learning coach / cited</span>
              <h3>
                Ask the work.
                <br />
                <em>Keep the source.</em>
              </h3>
              <p>
                Ask the SOP, the clock, the worked example or the sealed record. Ori
                answers immediately in this demo and names what it used.
              </p>
            </div>

            <OriChat />

            <div className="fw-trace">
              <button
                className="fw-trace__toggle"
                type="button"
                aria-expanded={traceOpen}
                onClick={() => setTraceOpen((value) => !value)}
              >
                <span>Show the trace</span>
                <span aria-hidden="true">{traceOpen ? "−" : "+"}</span>
              </button>
              {traceOpen ? (
                <div className="fw-trace__list">
                  <div className="fw-trace__row">
                    <div>
                      <b>Retrieve / DG acceptance</b>
                      <span>SOP §4.2 · IATA 1.5</span>
                    </div>
                    <i>42 ms</i>
                  </div>
                  <div className="fw-trace__row">
                    <div>
                      <b>Check / training record</b>
                      <span>FRT-AIR-DG-014 · read-only</span>
                    </div>
                    <i>18 ms</i>
                  </div>
                  <div className="fw-trace__row">
                    <div>
                      <b>Compose / cited answer</b>
                      <span>3 sources ranked</span>
                    </div>
                    <i>ready</i>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
          <div className="fw-ori__foot">
            <span className="fw-mono">Permission / read by default</span>
            Anything that writes to the record asks for a second confirmation.
          </div>
        </aside>
      </div>
    </div>
  );
}
