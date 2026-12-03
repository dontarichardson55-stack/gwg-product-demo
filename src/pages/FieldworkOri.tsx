import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

type Source = { id: string; title: string; meta: string };

type Reply = {
  label: string;
  title: string;
  body: string;
  sources: Source[];
};

type Turn =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "ori"; reply: Reply };

const stop: Reply = {
  label: "Stop conditions",
  title: "Two stop conditions.",
  body: "An unverified UN number or an incomplete shipper declaration stops the acceptance. A missing signature is incomplete. Everything else is a correction, not a refusal.",
  sources: [
    { id: "01", title: "Fracht DG desk SOP", meta: "§4.2 · acceptance gate" },
    { id: "02", title: "IATA DGR", meta: "1.5 · shipper responsibilities" },
    { id: "03", title: "CargoWise record", meta: "FRT-AIR-DG-014 · 12 Nov" },
  ],
};

const clock: Reply = {
  label: "24-month clock",
  title: "24 months to train. 36 to keep.",
  body: "Recurrent training is due within 24 months. The record is retained for 36. The gap is the audit window, not a grace period.",
  sources: [
    { id: "01", title: "Fracht DG desk SOP", meta: "§2.1 · recurrence" },
    { id: "02", title: "IATA DGR", meta: "1.5 · training records" },
    { id: "03", title: "Last approved decision", meta: "18 Nov 2026 · M. Keller" },
  ],
};

const record: Reply = {
  label: "Evidence record",
  title: "Three things stay.",
  body: "The standard, the task and the person accountable. FRT-SC-001 records baseline 46, measured 82, a delta of +36, three evidence items, and M. Keller's 18 November sign-off.",
  sources: [
    { id: "01", title: "Sealed scorecard", meta: "FRT-SC-001 · 18 Nov" },
    { id: "02", title: "Manager review", meta: "M. Keller · 18 Nov" },
    { id: "03", title: "Evidence index", meta: "03 items · read-only" },
  ],
};

const un: Reply = {
  label: "UN 3480 / PI 965",
  title: "The worked example is UN 3480.",
  body: "UN 3480 is Class 9 lithium-ion batteries. The air packing instruction is PI 965. The declaration, SDS and packing instruction must agree. A mismatch is a stop condition.",
  sources: [
    { id: "01", title: "Worked example", meta: "FRA / IAH · 38 kg" },
    { id: "02", title: "Fracht DG desk SOP", meta: "§3.1 · packing instruction" },
    { id: "03", title: "IATA DGR", meta: "PI 965 · Class 9" },
  ],
};

const sign: Reply = {
  label: "Who signed?",
  title: "M. Keller signed the review.",
  body: "Mira Keller, learning director, signed the 18 November review. The sealed record is read-only. A correction creates a new revision; it does not overwrite the signed record.",
  sources: [
    { id: "01", title: "Manager review", meta: "M. Keller · 18 Nov 2026" },
    { id: "02", title: "Sealed scorecard", meta: "FRT-SC-001 · read-only" },
    { id: "03", title: "Evidence index", meta: "03 items · immutable" },
  ],
};

const oriScope: Reply = {
  label: "Ori's boundary",
  title: "Read by default. Write with confirmation.",
  body: "I read the SOP, IATA DGR 1.5 and the training record, and I name what I used. I never write to the record on my own. Anything that changes the record asks for a second confirmation.",
  sources: [
    { id: "01", title: "GWG product guide", meta: "Ori · read / write boundary" },
    { id: "02", title: "Access policy", meta: "Learner · manager · admin" },
    { id: "03", title: "Audit log", meta: "Every read is attributed" },
  ],
};

const help: Reply = {
  label: "What can I ask?",
  title: "Ask the work, keep the source.",
  body: "Ask about stop conditions, the 24-month clock, UN 3480 and PI 965, the sealed record, who signed it, or how Ori's read/write boundary works. This demo uses scripted answers, so it responds immediately.",
  sources: [
    { id: "01", title: "Demo scope", meta: "Scripted · local · no live model" },
    { id: "02", title: "Fracht DG desk SOP", meta: "FRT-AIR-DG-014" },
    { id: "03", title: "IATA DGR", meta: "1.5 · training and records" },
  ],
};

const fallback: Reply = {
  label: "Demo answer",
  title: "That one is outside the demo script.",
  body: "I can answer questions about the DG acceptance gate, the 24-month recurrence clock, UN 3480 / PI 965, the sealed record, the reviewer, or Ori's permissions. Try one of those.",
  sources: [
    { id: "01", title: "Demo scope", meta: "Scripted · local · no live model" },
    { id: "02", title: "GWG product guide", meta: "Ori · cited answers" },
  ],
};

const prompts: { label: string; question: string }[] = [
  { label: "Stop conditions", question: "What stops a DG acceptance?" },
  { label: "24-month clock", question: "What is the 24-month clock?" },
  { label: "UN 3480 / PI 965", question: "What about UN 3480 and PI 965?" },
  { label: "Evidence record", question: "What is in the evidence record?" },
  { label: "Who signed?", question: "Who signed the review?" },
];

function resolveOri(question: string): Reply {
  const q = question.toLowerCase();

  if (/(who|sign|signed|reviewer|manager|keller)/.test(q)) return sign;
  if (/(stop|refus|block|unsigned|incomplete|declaration)/.test(q)) return stop;
  if (/(24|clock|recurr|month|36|retention|audit window)/.test(q)) return clock;
  if (/(3480|965|class 9|lithium|packing|sds)/.test(q)) return un;
  if (/(record|evidence|seal|scorecard|score|baseline|delta)/.test(q)) return record;
  if (/(ori|source|cite|write|permission|confirmation|boundary)/.test(q)) return oriScope;
  if (/(hello|hi|help|what can|ask|question)/.test(q)) return help;
  return fallback;
}

const welcome: Reply = {
  label: "Ori / ready",
  title: "Ask the work.",
  body: "I can explain the SOP, the 24-month clock, the worked example or the sealed record. Type a question or start with a prompt below. Every answer names its source.",
  sources: [
    { id: "01", title: "Fracht DG desk SOP", meta: "FRT-AIR-DG-014" },
    { id: "02", title: "IATA DGR", meta: "1.5 · training and records" },
    { id: "03", title: "Sealed scorecard", meta: "FRT-SC-001" },
  ],
};

export function OriChat() {
  const [turns, setTurns] = useState<Turn[]>([
    { id: "welcome", role: "ori", reply: welcome },
  ]);
  const [draft, setDraft] = useState("");
  const logRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [turns]);

  const ask = (question: string) => {
    const value = question.trim();
    if (!value) return;
    const reply = resolveOri(value);
    setTurns((previous) => [
      ...previous,
      { id: `you-${previous.length}`, role: "user", text: value },
      { id: `ori-${previous.length}`, role: "ori", reply },
    ]);
    setDraft("");
  };

  return (
    <div className="fw-chat">
      <div className="fw-chat__log" ref={logRef} aria-live="polite">
        {turns.map((turn) =>
          turn.role === "user" ? (
            <div className="fw-chat__msg fw-chat__msg--user" key={turn.id}>
              <span className="fw-chat__who">You</span>
              <p>{turn.text}</p>
            </div>
          ) : (
            <div className="fw-chat__msg fw-chat__msg--ori" key={turn.id}>
              <span className="fw-chat__who">Ori / cited</span>
              <h4>{turn.reply.title}</h4>
              <p>{turn.reply.body}</p>
              <div className="fw-chat__sources">
                {turn.reply.sources.map((source) => (
                  <div className="fw-chat__source" key={`${turn.id}-${source.id}`}>
                    <b>{source.id}</b>
                    <span>
                      {source.title}
                      <small>{source.meta}</small>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ),
        )}
      </div>

      <div className="fw-chat__prompts" aria-label="Suggested questions">
        {prompts.map((prompt) => (
          <button
            className="fw-chat__prompt"
            key={prompt.label}
            type="button"
            onClick={() => ask(prompt.question)}
          >
            {prompt.label}
            <ChevronRight />
          </button>
        ))}
      </div>

      <form
        className="fw-chat__form"
        onSubmit={(event) => {
          event.preventDefault();
          ask(draft);
        }}
      >
        <input
          aria-label="Ask Ori"
          placeholder="Ask about the SOP, the clock or the record…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit" aria-label="Send question" disabled={!draft.trim()}>
          <ArrowRight />
        </button>
      </form>
      <p className="fw-chat__note">Live demo / scripted answers · cites sources · read-only</p>
    </div>
  );
}
