import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { ArrowRight, Check, Download, X } from "lucide-react";
import { Brand } from "./FieldworkBrand";
import { ClassroomMedia } from "./FieldworkMedia";
import { OriChat, type LearningStyle } from "./FieldworkOri";
import {
  FIELDWORK_CASES,
  findFieldworkCase,
  type FieldworkCase,
} from "../data/fieldworkCases";

type Stage = "briefing" | "drill" | "checkpoint" | "seal";

const stages: { id: Stage; n: string; label: string; meta: string }[] = [
  { id: "briefing", n: "01", label: "Briefing", meta: "1 min" },
  { id: "drill", n: "02", label: "Drill", meta: "2 min" },
  { id: "checkpoint", n: "03", label: "Review", meta: "1 min" },
  { id: "seal", n: "04", label: "Sign", meta: "1 min" },
];

type CaseProgress = { approved: boolean; result: number | null; style: LearningStyle };
const EMPTY_PROGRESS: CaseProgress = { approved: false, result: null, style: "example" };

const styleOptions: { id: LearningStyle; label: string }[] = [
  { id: "example", label: "Worked example" },
  { id: "short", label: "Short answer" },
  { id: "source", label: "Full source" },
];

function firstNameInitial(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return name;
  return `${parts[0][0]}. ${parts.slice(1).join(" ")}`;
}

function CaseLibrary({
  activeId,
  onSelect,
  caseProgress,
}: {
  activeId: string;
  onSelect: (id: string) => void;
  caseProgress: Record<string, CaseProgress>;
}) {
  const active = findFieldworkCase(activeId);
  const stripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const selected = strip.querySelector<HTMLElement>(".fw-library__card--on");
    if (!selected || strip.scrollWidth <= strip.clientWidth) return;
    const stripBox = strip.getBoundingClientRect();
    const selectedBox = selected.getBoundingClientRect();
    strip.scrollTo({
      left:
        strip.scrollLeft +
        selectedBox.left -
        stripBox.left -
        (stripBox.width - selectedBox.width) / 2,
      behavior: "smooth",
    });
  }, [activeId]);
  return (
    <section className="fw-library" id="cases" aria-labelledby="fw-library-title">
      <div className="fw-library__head">
        <span className="fw-mono" id="fw-library-title">
          Case library / {String(FIELDWORK_CASES.length).padStart(2, "0")} ·{" "}
          {FIELDWORK_CASES.reduce((count, entry) => count + entry.decisions.length, 0)}{" "}
          decisions
        </span>
        <p>
          <b>Presenter cue</b> {active.cue}
        </p>
      </div>
      <div
        className="fw-library__grid"
        role="group"
        aria-label="Choose a classroom case"
        ref={stripRef}
      >
        {FIELDWORK_CASES.map((entry) => {
          const saved = caseProgress[entry.id];
          const state = saved?.approved
            ? "sealed"
            : saved?.result === entry.decisions.length
              ? "ready"
              : saved?.result != null
                ? "retry"
                : "open";
          const stateLabel =
            state === "sealed"
              ? "Signed"
              : state === "ready"
                ? "Drill 2/2"
                : state === "retry"
                  ? `Retry ${saved?.result}/2`
                  : "Open";
          return (
          <button
            className={`fw-library__card${
              entry.id === activeId ? " fw-library__card--on" : ""
            }`}
            key={entry.id}
            type="button"
            aria-pressed={entry.id === activeId}
            onClick={() => onSelect(entry.id)}
          >
            <span className="fw-library__top">
              <span className="fw-library__mode">
                {entry.n} / {entry.mode}
              </span>
              <span className={`fw-library__state fw-library__state--${state}`}>
                {stateLabel}
              </span>
            </span>
            <b>{entry.title}</b>
            <span className="fw-library__desk">{entry.desk}</span>
            <small>{entry.tagline}</small>
            <em>
              {entry.decisions.length} decisions · {entry.standard}
            </em>
          </button>
          );
        })}
      </div>
    </section>
  );
}

function LearnerRoute({
  style,
  onStyle,
  next,
  caseFile,
  onNextCase,
}: {
  style: LearningStyle;
  onStyle: (next: LearningStyle) => void;
  next: string;
  caseFile: FieldworkCase;
  onNextCase?: () => void;
}) {
  return (
    <div className="fw-routecard">
      <span className="fw-mono">Your plan / personal</span>
      <div className="fw-routecard__who">
        <b>{caseFile.learner.name}</b>
        <span>{caseFile.learner.route}</span>
      </div>
      <span className="fw-routecard__style-label">Preferred format</span>
      <div
        className="fw-routecard__style"
        role="group"
        aria-label="How the learner prefers to learn"
      >
        {styleOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={style === option.id}
            onClick={() => onStyle(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <dl>
        <div>
          <dt>Baseline</dt>
          <dd>{caseFile.seal.baseline} / aware</dd>
        </div>
        <div>
          <dt>Next step</dt>
          <dd>
            {onNextCase ? (
              <button className="fw-routecard__next" type="button" onClick={onNextCase}>
                {next} <ArrowRight />
              </button>
            ) : (
              next
            )}
          </dd>
        </div>
      </dl>
      <p>The start is fixed. Ori answers in the form you chose, and private practice shapes the plan; the evidence does not change. A named reviewer signs.</p>
    </div>
  );
}

function CasePacket({ caseFile }: { caseFile: FieldworkCase }) {
  return (
    <section className="fw-media fw-packet" aria-labelledby="fw-packet-title">
      <div className="fw-media__head">
        <span className="fw-mono">
          Document packet / {String(caseFile.packet.length).padStart(2, "0")}
        </span>
        <h3 id="fw-packet-title">The paper in front of you.</h3>
        <p>{caseFile.packetNote}</p>
      </div>
      {caseFile.packet.map((doc) => (
        <div
          className={`fw-media__card fw-packet__doc${
            doc.tone ? ` fw-packet__doc--${doc.tone}` : ""
          }`}
          key={doc.label}
        >
          <div className="fw-media__label">{doc.kind}</div>
          <b>{doc.label}</b>
          <span>{doc.meta}</span>
          <em>{doc.state}</em>
        </div>
      ))}
    </section>
  );
}

function BriefingPanel({
  caseFile,
  onDrill,
}: {
  caseFile: FieldworkCase;
  onDrill: () => void;
}) {
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [checked, setChecked] = useState(false);
  const { practice } = caseFile;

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
    marked.size === practice.keys.length &&
    [...marked].every((id) => practice.keys.includes(id));

  return (
    <>
      <div className="fw-briefing__top">
        <span className="fw-mono">
          {caseFile.route.from} / {caseFile.route.to} · {caseFile.code}
        </span>
        <div className="fw-slide-count">
          <b>05</b>
          <span>min briefing</span>
        </div>
      </div>

      <div className="fw-briefing__title">
        <h2>
          {caseFile.headline[0]}
          <br />
          <em>{caseFile.headline[1]}</em>
        </h2>
        <p>{caseFile.summary}</p>
      </div>

      <p className="fw-briefing__note">
        Illustrative example · invented records · not a Fracht-controlled
        procedure.
      </p>

      <div className="fw-route-visual">
        <div className="fw-route-visual__top">
          <span>{caseFile.routeMode}</span>
          <b>{caseFile.title}</b>
        </div>
        <div className="fw-route-diagram">
          <span className="fw-route-point">{caseFile.route.from}</span>
          <span className="fw-route-track" />
          <span className="fw-route-point fw-route-point--empty">{caseFile.route.to}</span>
        </div>
        <div className="fw-route-names">
          <span>{caseFile.route.fromLabel}</span>
          <span>{caseFile.route.toLabel}</span>
        </div>
        <div className="fw-route-visual__foot">
          {caseFile.route.facts.map((fact) => (
            <span key={fact.label}>
              {fact.label} <b>{fact.value}</b>
            </span>
          ))}
        </div>
      </div>

      <div className="fw-casefile" aria-label="Four pressures">
        <div className="fw-casefile__head">
          <span className="fw-mono">
            Four pressures / {String(caseFile.exception.length).padStart(2, "0")}
          </span>
          <b>One decision, four pressures</b>
        </div>
        <div className="fw-casefile__grid">
          {caseFile.exception.map((flag, index) => (
            <div
              className={`fw-casefile__item${
                flag.tone ? ` fw-casefile__item--${flag.tone}` : ""
              }`}
              key={flag.label}
            >
              <b>
                <span className="fw-casefile__n">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                {flag.label}
              </b>
              <span className="fw-casefile__state">{flag.state}</span>
            </div>
          ))}
        </div>
      </div>

      {caseFile.media === "audio" ? (
        <ClassroomMedia />
      ) : (
        <CasePacket caseFile={caseFile} />
      )}

      <div className="fw-practice">
        <div className="fw-practice__head">
          <h3>{practice.prompt}</h3>
          <div className="fw-practice__count">
            <b>
              {marked.size} / {practice.items.length}
            </b>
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
          {practice.items.map((item) => {
            const isMarked = marked.has(item.id);
            return (
              <button
                className={`fw-practice__item${
                  isMarked ? " fw-practice__item--on" : ""
                }`}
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
              {correct ? practice.ok : practice.review}
            </span>
          ) : (
            <span className="fw-practice__note">{practice.note}</span>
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

function DrillPanel({
  caseFile,
  onResult,
  onCheckpoint,
  sealed,
}: {
  caseFile: FieldworkCase;
  onResult: (result: number | null) => void;
  onCheckpoint: () => void;
  sealed: boolean;
}) {
  const scenarios = caseFile.decisions;
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const scenario = scenarios[step];
  const selected = scenario.options.find((option) => option.id === pick);

  const choose = (option: (typeof scenario.options)[number]) => {
    if (pick !== null) return;
    // A first pick starts a new attempt and clears any earlier unapproved drill
    // result, so the checkpoint cannot stay open on a stale 2/2.
    if (step === 0) onResult(null);
    setPick(option.id);
    if (option.correct) setScore((value) => value + 1);
  };

  const next = () => {
    if (step + 1 < scenarios.length) {
      setStep((value) => value + 1);
      setPick(null);
    } else {
      setDone(true);
      onResult(score);
    }
  };

  const restart = () => {
    setStep(0);
    setPick(null);
    setScore(0);
    setDone(false);
    onResult(null);
  };

  if (done) {
    return (
      <div className={`fw-drill fw-drill--done${sealed ? " fw-drill--replay" : ""}`}>
        <span className="fw-kicker">
          {sealed
            ? "Practice replay / record unchanged"
            : `Drill complete / ${String(scenarios.length).padStart(2, "0")} decisions`}
        </span>
        <h2>
          {score} of {scenarios.length} <em>clean decisions.</em>
        </h2>
        <p>
          {sealed
            ? "This replay does not touch the signed record. The 2/2, the review approval and the signature still stand."
            : score === scenarios.length
              ? "Both decisions held. The evidence is ready for the review."
              : "Review both decisions. A correction still has to be made before the record can be signed."}
        </p>
        <div className="fw-drill__actions">
          {sealed ? (
            <>
              <button className="fw-button" type="button" onClick={onCheckpoint}>
                View the review <ArrowRight />
              </button>
              <button className="fw-textlink" type="button" onClick={restart}>
                Replay again <ArrowRight />
              </button>
              <span className="fw-mono">Signed record / read-only</span>
            </>
          ) : score === scenarios.length ? (
            <>
              <button className="fw-button" type="button" onClick={onCheckpoint}>
                Go to review <ArrowRight />
              </button>
              <button className="fw-textlink" type="button" onClick={restart}>
                Restart drill <ArrowRight />
              </button>
            </>
          ) : (
            <>
              <button className="fw-button" type="button" onClick={restart}>
                Retry the drill <ArrowRight />
              </button>
              <span className="fw-mono">A clean 2/2 is required for the review.</span>
            </>
          )}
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
          <span>of {String(scenarios.length).padStart(2, "0")}</span>
        </div>
      </div>

      {sealed ? (
        <div className="fw-drill__replay">
          <b>Practice replay.</b> The record is signed; this run does not change it.
        </div>
      ) : null}

      <div className="fw-drill__case">
        <span className="fw-mono">Case / {caseFile.code}</span>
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
              disabled={pick !== null}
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
          {step + 1 === scenarios.length ? "Finish drill" : "Next decision"} <ArrowRight />
        </button>
        <span className="fw-mono">
          Score / {score} of {scenarios.length}
        </span>
      </div>
    </div>
  );
}

function CheckpointPanel({
  caseFile,
  ready,
  canApprove,
  onApprove,
  onSeal,
}: {
  caseFile: FieldworkCase;
  ready: boolean;
  canApprove: boolean;
  onApprove: () => void;
  onSeal: () => void;
}) {
  const reviewer = caseFile.reviewer;
  return (
    <div className="fw-checkpoint">
      <div className="fw-briefing__top">
        <span className="fw-mono">Review / manager sign-off</span>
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
          a conversation about the work, not a completion badge; it is evidence for a named
          reviewer, not a verdict from an automated helper.
        </p>
      </div>

      <div className="fw-checkpoint__grid">
        <article className="fw-checkpoint__reviewer">
          <span className="fw-mono">{reviewer.role}</span>
          <div className="fw-checkpoint__person">
            <span>{reviewer.initials}</span>
            <div>
              <b>{reviewer.name}</b>
              <small>{reviewer.office}</small>
            </div>
          </div>
          <blockquote>{reviewer.quote}</blockquote>
          <span className="fw-mono">Review / {reviewer.date}</span>
        </article>

        <div className="fw-checkpoint__evidence">
          <div className="fw-checkpoint__evidence-head">
            <span>Evidence / 03 items</span>
            <b>{ready ? "Ready to sign" : "1 open"}</b>
          </div>
          {caseFile.checkpoint.map((item) => (
            <div className="fw-checkpoint__item" key={item.label}>
              <span className="is-ready" aria-hidden="true">
                <Check />
              </span>
              <div>
                <b>{item.label}</b>
                <small>{item.meta}</small>
              </div>
              <em>ready</em>
            </div>
          ))}
          <div className="fw-checkpoint__item">
            <span className={ready ? "is-ready" : "is-open"} aria-hidden="true">
              {ready ? <Check /> : ""}
            </span>
            <div>
              <b>Manager sign-off</b>
              <small>
                {ready
                  ? `${firstNameInitial(reviewer.name)} · ${reviewer.date}`
                  : "Pending manager sign-off"}
              </small>
            </div>
            <em>{ready ? "ready" : "open"}</em>
          </div>
        </div>
      </div>

      <div className="fw-checkpoint__actions">
        <button
          className="fw-button"
          type="button"
          disabled={ready || !canApprove}
          onClick={onApprove}
        >
          {ready
            ? "Review approved"
            : canApprove
              ? "Approve review"
              : "Complete the drill first"}{" "}
          <Check />
        </button>
        <button className="fw-textlink" type="button" onClick={onSeal}>
          Open the sign-off <ArrowRight />
        </button>
        {!ready && !canApprove ? (
          <span className="fw-mono fw-checkpoint__note">
            A clean 2/2 drill is required for sign-off.
          </span>
        ) : null}
      </div>
    </div>
  );
}

function SealPanel({
  caseFile,
  ready,
  onReplay,
}: {
  caseFile: FieldworkCase;
  ready: boolean;
  onReplay: () => void;
}) {
  const status = ready ? "Signed" : "In review";
  const { seal, reviewer, learner } = caseFile;
  const delta = seal.measured - seal.baseline;
  const shortManager = firstNameInitial(reviewer.name);

  const download = () => {
    const record = [
      "GWG / FIELDWORK — EVIDENCE RECORD",
      "",
      `Record: ${seal.record}`,
      `Learner: ${learner.name}`,
      `Desk: ${seal.desk}`,
      `Case: ${caseFile.title} / ${caseFile.code}`,
      `Standard: ${seal.standard}`,
      `Baseline: ${seal.baseline}`,
      `Measured: ${seal.measured}`,
      `Delta: +${delta}`,
      "Evidence: 03 items",
      `Manager: ${shortManager}`,
      `Review: ${seal.review}`,
      `Status: ${status.toUpperCase()}`,
      "",
      "This is an illustrative demo record. It is not a Fracht-controlled document",
      "and not a compliance certification.",
    ].join("\n");
    const blob = new Blob([record], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${seal.record}-evidence-record.txt`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  return (
    <div className="fw-sealpanel">
      <div className="fw-briefing__top">
        <span className="fw-mono">Signature / evidence record</span>
        <div className={`fw-state-pill${ready ? "" : " fw-state-pill--draft"}`}>{status}</div>
      </div>

      <div className="fw-briefing__title">
        <h2>
          Sign what
          <br />
          <em>changed.</em>
        </h2>
        <p>
          A dated scorecard that names the standard, the task and the person accountable.
          A named reviewer signs; an automated helper cannot. The public demo can download the
          illustrative record.
        </p>
      </div>

      <article className="fw-sealcard">
        <div className="fw-sealcard__head">
          <div>
            <span className="fw-mono">
              {seal.record} · {seal.review}
            </span>
            <h3>
              {seal.title}
              <br />
              <em>{seal.desk}</em>
            </h3>
          </div>
          <div className="fw-seal">
            <span>
              GWG
              <br />
              record
            </span>
            <b>{seal.measured}</b>
          </div>
        </div>
        <div className="fw-sealcard__rows">
          <div>
            <span>Baseline</span>
            <b>{seal.baseline} / aware</b>
          </div>
          <div>
            <span>Measured</span>
            <b>{seal.measured} / applied</b>
          </div>
          <div>
            <span>Delta</span>
            <b>+{delta}</b>
          </div>
          <div>
            <span>Evidence</span>
            <b>03 items</b>
          </div>
          <div>
            <span>Standard</span>
            <b>{seal.standard}</b>
          </div>
          <div>
            <span>Manager</span>
            <b>{shortManager}</b>
          </div>
        </div>
        <div className="fw-sealcard__foot">
          <span>Read-only after signing</span>
          <b>{ready ? "Signed and dated" : "In review · awaiting signature"}</b>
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
            In review — approve the review, then sign.
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function ClassroomStudy() {
  const [params, setParams] = useSearchParams();
  const [caseId, setCaseId] = useState(
    () => findFieldworkCase(params.get("case") ?? "").id,
  );
  const caseFile = findFieldworkCase(caseId);
  const caseIndex = FIELDWORK_CASES.findIndex((entry) => entry.id === caseFile.id);
  const nextCase = FIELDWORK_CASES[(caseIndex + 1) % FIELDWORK_CASES.length];
  const [caseProgress, setCaseProgress] = useState<Record<string, CaseProgress>>({});
  const current = caseProgress[caseFile.id] ?? EMPTY_PROGRESS;
  const checkpointReady = current.approved;
  const drillResult = current.result;
  const style = current.style;
  const drillDone = drillResult === caseFile.decisions.length;
  const [stage, setStage] = useState<Stage>("briefing");
  const [traceOpen, setTraceOpen] = useState(false);
  const stageIndex = stages.findIndex((item) => item.id === stage);

  const updateProgress = (patch: Partial<CaseProgress>) => {
    setCaseProgress((previous) => ({
      ...previous,
      [caseFile.id]: { ...(previous[caseFile.id] ?? EMPTY_PROGRESS), ...patch },
    }));
  };

  const selectCase = (next: string) => {
    if (next === caseFile.id) return;
    setCaseId(next);
    setStage("briefing");
    setTraceOpen(false);
    setParams((previous) => {
      const nextParams = new URLSearchParams(previous);
      nextParams.set("case", next);
      return nextParams;
    });
  };

  useEffect(() => {
    const fromUrl = findFieldworkCase(params.get("case") ?? "").id;
    if (fromUrl === caseId) return;
    setCaseId(fromUrl);
    setStage("briefing");
    setTraceOpen(false);
  }, [params, caseId]);

  const statusFor = (item: (typeof stages)[number], index: number) => {
    if (index === stageIndex) return "current";
    if (checkpointReady) return "done";
    if (item.id === "drill" && drillDone) return "done";
    if (index > stageIndex) return "ready";
    if (item.id === "checkpoint" && !checkpointReady) return "open";
    return "done";
  };
  const stageProgress = Math.round((stageIndex / stages.length) * 100);
  const progress = checkpointReady
    ? 100
    : Math.max(drillDone ? 50 : 0, stageProgress);
  const nextStep = checkpointReady
    ? stage === "seal"
      ? `Next case · ${nextCase.title}`
      : "Sign · download the record"
    : drillDone
      ? "Review · defend the decision"
      : `Drill · ${caseFile.decisions.length} decisions`;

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
            <span>Workspace · demo data</span>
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
          <a
            className="fw-appbar__cases"
            href="#cases"
            onClick={(event) => {
              event.preventDefault();
              document
                .getElementById("cases")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            Cases
          </a>
          <span className="fw-appbar__session">
            Case {caseFile.n} / {String(FIELDWORK_CASES.length).padStart(2, "0")}
          </span>
          <Link className="fw-appbar__exit" to="/">
            Exit <X />
          </Link>
        </div>
      </header>

      <div className="fw-classroom__head">
        <div className="fw-classroom__title">
          <p className="fw-kicker">Fracht Group · demo data · virtual classroom / 04</p>
          <h1>
            {caseFile.title} <em>— case {caseFile.n}</em>
          </h1>
        </div>
        <div className="fw-classroom__meta">
          <div>
            <span>Desk</span>
            <b>{caseFile.desk}</b>
          </div>
          <div>
            <span>Format</span>
            <b>
              {stages[stageIndex].label} · {stages[stageIndex].meta}
            </b>
          </div>
          <div>
            <span>Cohort</span>
            <b>{caseFile.cohort} learners</b>
          </div>
        </div>
      </div>

      <CaseLibrary
        activeId={caseFile.id}
        onSelect={selectCase}
        caseProgress={caseProgress}
      />

      <div className="fw-classroom__layout">
        <aside className="fw-spine" aria-label="Case steps">
          <div className="fw-spine__label">Case steps / 04</div>
          <ol className="fw-spine__list">
            {stages.map((item, index) => (
              <li
                className={`fw-spine__item${
                  stage === item.id ? " fw-spine__item--active" : ""
                }`}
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
                      {item.meta} · {statusFor(item, index)}
                    </small>
                  </div>
                </button>
              </li>
            ))}
          </ol>
          <div className="fw-spine__progress">
            <span>
              <span>Case progress</span>
              <span>{progress}%</span>
            </span>
            <div className="fw-spine__bar">
              <i style={{ width: `${progress}%` }} />
            </div>
          </div>

          <LearnerRoute
            style={style}
            onStyle={(next) => updateProgress({ style: next })}
            next={nextStep}
            caseFile={caseFile}
            onNextCase={
              checkpointReady && stage === "seal"
                ? () => selectCase(nextCase.id)
                : undefined
            }
          />
        </aside>

        <section className="fw-briefing" id="stage" aria-live="polite">
          {stage === "briefing" ? (
            <BriefingPanel
              key={caseFile.id}
              caseFile={caseFile}
              onDrill={() => setStage("drill")}
            />
          ) : null}
          {stage === "drill" ? (
            <DrillPanel
              key={caseFile.id}
              caseFile={caseFile}
              onResult={(result) => {
                if (!checkpointReady) updateProgress({ result });
              }}
              onCheckpoint={() => setStage("checkpoint")}
              sealed={checkpointReady}
            />
          ) : null}
          {stage === "checkpoint" ? (
            <CheckpointPanel
              caseFile={caseFile}
              ready={checkpointReady}
              canApprove={drillDone}
              onApprove={() => updateProgress({ approved: true })}
              onSeal={() => setStage("seal")}
            />
          ) : null}
          {stage === "seal" ? (
            <SealPanel
              caseFile={caseFile}
              ready={checkpointReady}
              onReplay={() => setStage("briefing")}
            />
          ) : null}
        </section>

        <aside className="fw-ori" aria-label="Ori learning coach">
          <div className="fw-ori__head">
            <div className="fw-ori__name">Ori</div>
            <div className="fw-ori__status">
              <i />
              Demo response · cited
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
                Ask the case: the rule, the document, the record or the sign-off. Ori
                answers immediately and follows the style you chose in your plan.
              </p>
            </div>

            <OriChat key={caseFile.id} style={style} topics={caseFile.ori} caseCode={caseFile.code} />

            <div className="fw-trace">
              <button
                className="fw-trace__toggle"
                type="button"
                aria-expanded={traceOpen}
                onClick={() => setTraceOpen((value) => !value)}
              >
                <span>Show the sources</span>
                <span aria-hidden="true">{traceOpen ? "−" : "+"}</span>
              </button>
              {traceOpen ? (
                <div className="fw-trace__list">
                  {caseFile.trace.map((row) => (
                    <div className="fw-trace__row" key={row.title}>
                      <div>
                        <b>{row.title}</b>
                        <span>{row.meta}</span>
                      </div>
                      <i>{row.tag}</i>
                    </div>
                  ))}
                  <p className="fw-trace__note">
                    Illustrative source view. No live search or customer data.
                  </p>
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
