/**
 * Browser helpers for Wildwork worker voices.
 *
 * Library voices map one-to-one to the pinned Kokoro-82M voice ids (Apache-2.0)
 * used by GWG classroom narration. The public demo plays MP3 clips rendered
 * locally by the GWG media worker pipeline with those voice ids, so every
 * browser hears the same natural voice:
 *  - "Hear voice" plays the rendered sample clip for the chosen library voice.
 *  - The conversation room plays rendered clips for its scripted lines.
 *  - "My own voice" records or accepts a short sample that plays back locally.
 *
 * The conversation room uses browser speech recognition when available and a
 * typed message otherwise. Production realtime conversation uses GWG's media
 * worker; see docs/GWG-OPEN-SOURCE-BRIDGES.md for the LiveKit Agents and
 * Pipecat analysis.
 */
import {
  DEFAULT_WORKER_VOICE,
  findWorkerVoice,
  type WorkerVoiceId,
} from "../convex/workerVoicePolicy";

export type SpeechSupport = {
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
    return { recognition: false, recording: false };
  }
  return {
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

/** Sample line played by "Hear voice" on each library voice card. */
export const WORKER_VOICE_SAMPLE_TEXT =
  "Hello. I am your Wildwork worker. I meet you where the work happens and point to the next step.";

/**
 * Scripted lines for the public demo, keyed by the clip name in its MP3 file.
 * The lines stay name-free so the displayed text and the rendered voice clip
 * are always the same words.
 */
export const WORKER_REPLY_LINES = {
  "opening":
    "Hi. I am your Wildwork worker. Type a message, or use the microphone if your browser offers it.",
  "greeting":
    "Hello. I am your Wildwork worker. Tell me what you are working on and I will point to the next step.",
  "sign":
    "I can prepare the record for sign-off, but I never sign. A named reviewer signs after checking the evidence. What should I draft for you?",
  "learning-tutor":
    "I turn the written standard into a lesson, a drill and a practice path. Your named expert reviews the draft before it reaches a learner. What standard should we start with?",
  "operations-dispatch":
    "I route work orders, schedules and handoffs to the next owner and confirm each one arrives. Tell me what needs to move and to whom.",
  "sales-pitch":
    "I keep the pipeline current. Ask me to prep a call, chase a quiet opportunity or update the CRM from your notes.",
  "sales-pitch-help":
    "I prep the call from the account record, draft the follow-up in your voice and keep the CRM current. Any pricing or contract change goes to Finance and Legal for approval.",
  "people-harbor":
    "I answer from the approved people policy with the source attached, and route onboarding requests to the right owner. What does the employee need?",
  "legal-clause":
    "I read the contract or policy, mark the clauses and risk owner, and prepare a one-page summary for a named reviewer.",
  "legal-clause-sign":
    "I summarize the changed clauses and prepare the approval package. A named reviewer signs; I never sign or approve.",
  "it-trace":
    "I triage access and support requests, match the known fix and confirm resolution. Tell me the request and the role.",
  "procurement-source":
    "I compare vendor quotes against the purchasing policy and prepare the purchase for an authorized approver. Send me the request.",
  "customer-relay":
    "I track customer requests, route them to the right department worker and draft the status update for the account owner to approve.",
  "finance-ledger":
    "I follow invoices, expenses and the month-end close from the ledger. I can quote the entry, the cost owner and the date; a person approves every entry.",
  "marketing-spark":
    "I draft campaign briefs and content plans against the brand standard, then send them to the brand owner for approval. What are we launching?",
  "fallback":
    "I am your Wildwork worker. My department foundation fixes what I can do. Ask about the next step in your work.",
} as const;

export type WorkerReplyClip = keyof typeof WORKER_REPLY_LINES;
export type WorkerVoiceClip = "sample" | WorkerReplyClip;
export const WORKER_REPLY_CLIP_IDS = Object.keys(WORKER_REPLY_LINES) as WorkerReplyClip[];
export const WORKER_VOICE_CLIP_IDS: readonly WorkerVoiceClip[] = ["sample", ...WORKER_REPLY_CLIP_IDS];

/** The exact words spoken in one rendered clip. */
export function workerVoiceClipText(clip: WorkerVoiceClip): string {
  return clip === "sample" ? WORKER_VOICE_SAMPLE_TEXT : WORKER_REPLY_LINES[clip];
}

/** Site-relative path of the rendered neural clip for a library voice. */
export function workerVoiceFile(
  clip: WorkerVoiceClip,
  voice: WorkerVoiceId | string | null | undefined,
): string | null {
  const profile = findWorkerVoice(voice ?? DEFAULT_WORKER_VOICE);
  if (!profile || profile.kind !== "library") return null;
  return `audio/voices/${clip}-${profile.id}.mp3`;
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

/** Pick the scripted clip that answers one message for a department foundation. */
export function workerReplyClip(foundationKey: string, userText: string): WorkerReplyClip {
  const text = userText.toLowerCase();
  const greeting = /\b(hello|hi|hey|good morning|good afternoon)\b/.test(text);
  const askSign = /\b(sign|approve|signature|sign-off)\b/.test(text);
  const askHelp = /\b(help|explain|how|what|show|teach|guide)\b/.test(text);
  if (askSign && foundationKey !== "legal-clause") return "sign";
  if (greeting) return "greeting";
  switch (foundationKey) {
    case "learning-tutor":
      return "learning-tutor";
    case "operations-dispatch":
      return "operations-dispatch";
    case "sales-pitch":
      return askHelp ? "sales-pitch-help" : "sales-pitch";
    case "people-harbor":
      return "people-harbor";
    case "legal-clause":
      return askSign ? "legal-clause-sign" : "legal-clause";
    case "it-trace":
      return "it-trace";
    case "procurement-source":
      return "procurement-source";
    case "customer-relay":
      return "customer-relay";
    case "finance-ledger":
      return "finance-ledger";
    case "marketing-spark":
      return "marketing-spark";
    default:
      return "fallback";
  }
}

/** One deterministic reply from a Wildwork worker, keyed to its department foundation. */
export function workerReply(foundationKey: string, userText: string): string {
  return WORKER_REPLY_LINES[workerReplyClip(foundationKey, userText)];
}

/** Opening line a worker says when the talk panel opens. */
export function workerOpening(): string {
  return WORKER_REPLY_LINES.opening;
}
