/**
 * Browser voice helpers for Wildwork workers.
 *
 * Library voices map one-to-one to the pinned Kokoro-82M voice ids used by the
 * GWG media worker. In the public demo no audio leaves the browser:
 *  - "Hear voice" uses the browser speech engine with a matching system voice.
 *  - "Talk to your twin" uses browser speech recognition when available and a
 *    typed message otherwise.
 *  - "My own voice" records or accepts a short sample that plays back locally.
 *
 * Production realtime conversation uses GWG's media worker; see
 * docs/GWG-OPEN-SOURCE-BRIDGES.md for the LiveKit Agents and Pipecat analysis.
 */
import {
  DEFAULT_WORKER_VOICE,
  WORKER_VOICES,
  findWorkerVoice,
  type WorkerVoiceId,
  type WorkerVoiceProfile,
} from "../convex/workerVoicePolicy";

export type SpeechSupport = {
  /** Text-to-speech is available in this browser. */
  synthesis: boolean;
  /** Live microphone recognition is available in this browser. */
  recognition: boolean;
  /** Recording a voice sample is available in this browser. */
  recording: boolean;
};

type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function recognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function speechSupport(): SpeechSupport {
  if (typeof window === "undefined") {
    return { synthesis: false, recognition: false, recording: false };
  }
  return {
    synthesis: "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function",
    recognition: recognitionCtor() !== null,
    recording:
      typeof window.MediaRecorder === "function" &&
      typeof navigator !== "undefined" &&
      Boolean(navigator.mediaDevices?.getUserMedia),
  };
}

/** A friendly label for one of the six voices (library or own voice). */
export function voiceLabel(id: string | null | undefined): string {
  const profile = findWorkerVoice(id ?? DEFAULT_WORKER_VOICE);
  return profile ? profile.label : "Clear";
}

/** Shape passed to the browser speech engine for one voice profile. */
export type SpeechShape = {
  lang: string;
  rate: number;
  pitch: number;
  hint: "female" | "male" | "any";
  engineVoice: string | null;
};

export function speechShapeFor(profile: WorkerVoiceProfile): SpeechShape {
  const label = profile.note.toLowerCase();
  const hint: SpeechShape["hint"] = label.includes("female")
    ? "female"
    : label.includes("male")
      ? "male"
      : "any";
  return {
    lang: profile.lang ?? "en-us",
    rate: profile.speed ?? 1,
    pitch: profile.id === "warm" || profile.id === "bright" ? 1.08 : 0.96,
    hint,
    engineVoice: profile.engineVoice ?? null,
  };
}

/** Pick the closest installed system voice for a GWG voice profile. */
export function pickSystemVoice(
  voices: ArrayLike<{ name: string; lang: string }> | undefined,
  shape: SpeechShape,
): { name: string; lang: string } | null {
  const list = voices ? Array.from(voices) : [];
  if (list.length === 0) return null;
  const langPrefix = shape.lang.slice(0, 2).toLowerCase();
  const sameLang = list.filter((voice) => voice.lang.toLowerCase().startsWith(langPrefix));
  const pool = sameLang.length > 0 ? sameLang : list;
  const female = /\b(female|samantha|victoria|karen|moira|tessa|zira|aria|jenny|sonia|emma|bella|heart)\b/i;
  const male = /\b(male|daniel|alex|fred|david|george|mark|ryan|guy|michael)\b/i;
  if (shape.hint !== "any") {
    const re = shape.hint === "female" ? female : male;
    const match = pool.find((voice) => re.test(voice.name));
    if (match) return match;
  }
  return pool[0] ?? null;
}

export type SpeakHandle = { cancel: () => void };

/** Speak one line as a Wildwork worker using the browser speech engine. */
export function speakAsWorker(
  voice: WorkerVoiceId | string | null | undefined,
  text: string,
  handlers?: { onStart?: () => void; onEnd?: () => void; onUnsupported?: () => void },
): SpeakHandle {
  const clean = text.trim();
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    handlers?.onUnsupported?.();
    return { cancel: () => undefined };
  }
  const profile = findWorkerVoice(voice ?? DEFAULT_WORKER_VOICE) ?? WORKER_VOICES[0];
  const shape = speechShapeFor(profile);
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = shape.lang;
  utterance.rate = shape.rate;
  utterance.pitch = shape.pitch;
  const systemVoice = pickSystemVoice(synth.getVoices(), shape);
  if (systemVoice) utterance.voice = systemVoice as SpeechSynthesisVoice;
  utterance.onstart = () => handlers?.onStart?.();
  utterance.onend = () => handlers?.onEnd?.();
  utterance.onerror = () => handlers?.onEnd?.();
  synth.speak(utterance);
  return {
    cancel: () => {
      synth.cancel();
      handlers?.onEnd?.();
    },
  };
}

/** Start one-shot microphone recognition. Returns a stop function. */
export function listenForWorker(
  onResult: (transcript: string) => void,
  handlers?: { onStart?: () => void; onEnd?: () => void; onError?: (message: string) => void },
): { stop: () => void } | null {
  const Ctor = recognitionCtor();
  if (!Ctor) {
    handlers?.onError?.("This browser does not support microphone recognition. Type your message instead.");
    return null;
  }
  const recognizer = new Ctor();
  recognizer.lang = "en-US";
  recognizer.continuous = false;
  recognizer.interimResults = false;
  recognizer.maxAlternatives = 1;
  recognizer.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript?.trim() ?? "";
    if (transcript) onResult(transcript);
  };
  recognizer.onerror = (event) => {
    const code = event.error ?? "unknown";
    const message =
      code === "not-allowed" || code === "service-not-allowed"
        ? "Microphone permission was not granted. Type your message instead."
        : code === "no-speech"
          ? "No speech was heard. Try again or type your message."
          : "Microphone recognition stopped. Try again or type your message.";
    handlers?.onError?.(message);
  };
  recognizer.onend = () => handlers?.onEnd?.();
  try {
    recognizer.start();
    handlers?.onStart?.();
  } catch {
    handlers?.onError?.("Microphone recognition is already running.");
    return null;
  }
  return {
    stop: () => {
      try {
        recognizer.stop();
      } catch {
        // The recognizer already ended.
      }
    },
  };
}

/** One deterministic reply from a Wildwork worker, keyed to its department foundation. */
export function workerReply(
  workerName: string,
  foundationKey: string,
  userText: string,
): string {
  const name = workerName.trim() || "your Wildwork worker";
  const text = userText.toLowerCase();
  const greeting = /\b(hello|hi|hey|good morning|good afternoon)\b/.test(text);
  const askSign = /\b(sign|approve|signature|sign-off)\b/.test(text);
  const askHelp = /\b(help|explain|how|what|show|teach|guide)\b/.test(text);
  if (askSign && foundationKey !== "legal-clause") {
    return `I can prepare the record for sign-off, but I never sign. A named reviewer signs after checking the evidence. What should I draft for ${name}?`;
  }
  if (greeting) {
    return `Hello. I am ${name}, your Wildwork worker. Tell me what you are working on and I will point to the next step.`;
  }
  switch (foundationKey) {
    case "learning-tutor":
      return `I turn the written standard into a lesson, a drill and a practice path. Your named expert reviews the draft before it reaches a learner. What standard should we start with?`;
    case "operations-dispatch":
      return `I route work orders, schedules and handoffs to the next owner and confirm each one arrives. Tell me what needs to move and to whom.`;
    case "sales-pitch":
      return askHelp
        ? `I prep the call from the account record, draft the follow-up in your voice and keep the CRM current. Any pricing or contract change goes to Finance and Legal for approval.`
        : `I keep the pipeline current. Ask me to prep a call, chase a quiet opportunity or update the CRM from your notes.`;
    case "people-harbor":
      return `I answer from the approved people policy with the source attached, and route onboarding requests to the right owner. What does the employee need?`;
    case "legal-clause":
      return askSign
        ? `I summarize the changed clauses and prepare the approval package. A named reviewer signs; I never sign or approve.`
        : `I read the contract or policy, mark the clauses and risk owner, and prepare a one-page summary for a named reviewer.`;
    case "it-trace":
      return `I triage access and support requests, match the known fix and confirm resolution. Tell me the request and the role.`;
    case "procurement-source":
      return `I compare vendor quotes against the purchasing policy and prepare the purchase for an authorized approver. Send me the request.`;
    case "customer-relay":
      return `I track customer requests, route them to the right department worker and draft the status update for the account owner to approve.`;
    case "finance-ledger":
      return `I follow invoices, expenses and the month-end close from the ledger. I can quote the entry, the cost owner and the date; a person approves every entry.`;
    case "marketing-spark":
      return `I draft campaign briefs and content plans against the brand standard, then send them to the brand owner for approval. What are we launching?`;
    default:
      return `I am ${name}. My department foundation fixes what I can do. Ask about the next step in your work.`;
  }
}

/** Optional opening line a worker says when the talk panel opens. */
export function workerOpening(workerName: string, role: string): string {
  const name = workerName.trim() || "your Wildwork worker";
  return `Hi, I am ${name}, your ${role.toLowerCase()} Wildwork worker. Type a message, or use the microphone if your browser offers it.`;
}
