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

/** One deterministic reply from a Wildwork worker, keyed to its fixed foundation. */
export function workerReply(
  workerName: string,
  foundationKey: string,
  userText: string,
): string {
  const name = workerName.trim() || "your twin";
  const text = userText.toLowerCase();
  const greeting = /\b(hello|hi|hey|good morning|good afternoon)\b/.test(text);
  const askHelp = /\b(help|explain|how|what|show|teach|guide)\b/.test(text);
  const askSign = /\b(sign|approve|signature|sign-off)\b/.test(text);
  const askGap = /\b(gap|weak|struggle|hard|stuck)\b/.test(text);
  const askEvidence = /\b(evidence|proof|record|score|verify)\b/.test(text);
  const askHandoff = /\b(handoff|hand over|next owner|route|escalate)\b/.test(text);
  if (askSign && foundationKey !== "named-signature") {
    return `I can prepare the record for sign-off, but I never sign. A named reviewer signs after checking the evidence. What should I draft for ${name}?`;
  }
  if (greeting) {
    return `Hello. I am ${name}, your Wildwork twin. Tell me what you are working on and I will point to the next step.`;
  }
  switch (foundationKey) {
    case "proof-guide":
      return `Here is the next step: pick the one task in front of you, check the written standard for it, and start the practice. I will keep the path clear.`;
    case "workforce-doer":
      return `I place your role, workload and current work on one map. Nothing on that map is hidden from you, and rework is marked, not smoothed over.`;
    case "practice-coach":
      return askGap || askHelp
        ? `Try this hint, not the answer: name the rule that decides the step, then write one sentence on why. What rule are you checking?`
        : `I sit at the hard step. Ask me for one hint and I will give one hint, never the answer.`;
    case "skill-gap":
      return `I named the gap from your evidence. The learning path is open; practice one task, then we re-check. Gaps close on proof, not on clicks.`;
    case "standards-keeper":
      return `Your written standard is the fixed target. I record approved changes with a version and a date, and I never edit it in private.`;
    case "evidence-checker":
      return askEvidence
        ? `I verify the evidence and attach a dated record. Each item links to the standard, the reviewer and the date.`
        : `Bring me the work. I check it against the standard, attach the date and keep the record portable.`;
    case "named-signature":
      return `A named person reviews the evidence and signs. I can request the sign-off and record it; I never sign for anyone.`;
    case "handoff-carrier":
      return askHandoff
        ? `Give me the work item and the next owner. I move it, flag whether a person or an agent owns it, and confirm the handoff.`
        : `Handoffs are where work stalls. Tell me what needs to move and to whom, and I confirm each handoff.`;
    case "coordination-tally":
      return `I count wait time, rework and handoffs. If a record is missing, I mark it missing instead of filling the gap.`;
    case "onboarding-scout":
      return `I find the next step and prepare your daily brief from what you already know and what your role needs next.`;
    default:
      return `I am ${name}. Your foundation fixes what I can do. Ask about your next step at work.`;
  }
}

/** Optional opening line a worker says when the talk panel opens. */
export function workerOpening(workerName: string, role: string): string {
  const name = workerName.trim() || "your twin";
  return `Hi, I am ${name}, your ${role.toLowerCase()} twin. Type a message, or use the microphone if your browser offers it.`;
}
