import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { FIELDWORK_CASES } from "../data/fieldworkCases";
import type { OriReply, OriTopic } from "../lib/oriTypes";

export type LearningStyle = "example" | "short" | "source";

type Turn =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "ori"; reply: OriReply };

const defaultTopics: OriTopic[] = FIELDWORK_CASES[0].ori;

function welcomeFor(topics: OriTopic[]): OriReply {
  return {
    label: "Ori / ready",
    title: "Ask the work.",
    body: "I can explain the rule, the document and the signed record for this case. Type a question or start with a prompt below. Every answer names its source.",
    worked:
      "Start with a concrete decision: a request detail is missing, the review is close, and someone asks for an exception. Ask what the written standard allows.",
    sources: topics[0]?.sources ?? [
      { id: "01", title: "Quality check standard", meta: "Current case" },
      { id: "02", title: "Demo notes", meta: "Scripted · demo only · no live AI" },
      { id: "03", title: "Evidence index", meta: "read-only" },
    ],
  };
}

function fallbackFor(topics: OriTopic[]): OriReply {
  return {
    label: "Demo answer",
    title: "That one is outside the demo script.",
    body: `I can answer questions on these: ${topics
      .map((topic) => topic.label)
      .join(", ")}. Try one of those. This demo uses scripted answers, so it responds immediately and never retrieves live data.`,
    sources: [
      { id: "01", title: "Demo notes", meta: "Scripted · demo only · no live AI" },
      { id: "02", title: "Pyxis product guide", meta: "Ori · cited answers" },
    ],
  };
}

function helpFor(topics: OriTopic[]): OriReply {
  return {
    label: "What can I ask?",
    title: "Ask the work, keep the source.",
    body: `Ask about ${topics
      .map((topic) => topic.label)
      .join(", ")}. I answer in the style you chose and name the source behind each answer. This demo uses scripted answers, so there is no live model and no customer data.`,
    worked: `Try “${topics[0]?.question ?? "What stops this decision?"}”`,
    sources: [
      { id: "01", title: "Demo notes", meta: "Scripted · demo only · no live AI" },
      { id: "02", title: "Quality check standard", meta: "Current case" },
      { id: "03", title: "Access policy", meta: "Read by default" },
    ],
  };
}

function resolveOri(question: string, topics: OriTopic[]): OriReply {
  const q = question.toLowerCase().trim();

  if (/(^|\b)(hello|hi|help)(\b|$)|what can i ask/.test(q)) return helpFor(topics);

  let best: OriTopic | null = null;
  let bestScore = 0;
  for (const topic of topics) {
    const score = topic.keywords.reduce(
      (count, keyword) => (q.includes(keyword) ? count + 1 : count),
      0,
    );
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }

  return best ?? fallbackFor(topics);
}

function firstSentence(text: string) {
  const end = text.search(/[.!?](\s|$)/);
  return end === -1 ? text : text.slice(0, end + 1);
}

/**
 * Ori, the classroom coach.
 *
 * The answers are local and scripted. `topics` lets each case bring its own
 * rule, documents and sources without changing the chat behaviour; the default
 * set is the quality check case used by the studio.
 */
export function OriChat({
  style = "source",
  topics = defaultTopics,
  caseCode,
}: {
  style?: LearningStyle;
  topics?: readonly OriTopic[];
  caseCode?: string;
}) {
  const list = topics.length > 0 ? (topics as OriTopic[]) : defaultTopics;
  const [turns, setTurns] = useState<Turn[]>([
    { id: "welcome", role: "ori", reply: welcomeFor(list) },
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
    const reply = resolveOri(value, list);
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
              <p>{style === "short" ? firstSentence(turn.reply.body) : turn.reply.body}</p>
              {style === "example" && turn.reply.worked ? (
                <div className="fw-chat__worked">
                  <b>Worked example</b>
                  <p>{turn.reply.worked}</p>
                </div>
              ) : null}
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
        {list.map((topic) => (
          <button
            className="fw-chat__prompt"
            key={topic.label}
            type="button"
            onClick={() => ask(topic.question)}
          >
            {topic.label}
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
          placeholder="Ask about the rule, the document or the record…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit" aria-label="Send question" disabled={!draft.trim()}>
          <ArrowRight />
        </button>
      </form>
      <p className="fw-chat__note">
        Demo / scripted answers · cites sources · read-only
        {caseCode ? ` · ${caseCode}` : ""}
      </p>
    </div>
  );
}
