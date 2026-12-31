/**
 * Worker voice policy — pure data and pure checks.
 *
 * Every Wild Worker speaks with one voice. An employee can choose a voice
 * from the Pyxis library (pinned Kokoro-82M voice ids used by the media worker)
 * or enroll their own private voice from a recorded sample.
 *
 * No runtime, network, request context, reads or writes: the backend mutations
 * and the employee UI both read this module.
 */
export const WORKER_VOICE_IDS = ["clear", "calm", "warm", "bright", "steady", "custom"] as const;

export type WorkerVoiceId = (typeof WORKER_VOICE_IDS)[number];

export type WorkerVoiceProfile = {
  id: WorkerVoiceId;
  label: string;
  note: string;
  kind: "library" | "custom";
  /** Pinned Kokoro-82M voice id. Present for library voices only. */
  engineVoice?: string;
  lang?: "en-us" | "en-gb";
  speed?: number;
};

/** On-file Pyxis voices use the same Kokoro-82M engine as classroom narration. */
export const WORKER_VOICES: readonly WorkerVoiceProfile[] = [
  {
    id: "clear",
    label: "Clear",
    note: "US English · female · steady pace",
    kind: "library",
    engineVoice: "af_heart",
    lang: "en-us",
    speed: 1,
  },
  {
    id: "calm",
    label: "Calm",
    note: "US English · male · measured pace",
    kind: "library",
    engineVoice: "am_michael",
    lang: "en-us",
    speed: 0.94,
  },
  {
    id: "warm",
    label: "Warm",
    note: "UK English · female · warm, even pace",
    kind: "library",
    engineVoice: "bf_emma",
    lang: "en-gb",
    speed: 0.98,
  },
  {
    id: "bright",
    label: "Bright",
    note: "US English · female · brisk, clear pace",
    kind: "library",
    engineVoice: "af_bella",
    lang: "en-us",
    speed: 1.04,
  },
  {
    id: "steady",
    label: "Steady",
    note: "UK English · male · low, measured pace",
    kind: "library",
    engineVoice: "bm_george",
    lang: "en-gb",
    speed: 0.95,
  },
  {
    id: "custom",
    label: "My own voice",
    note: "A private voice you record or upload",
    kind: "custom",
  },
];

export const DEFAULT_WORKER_VOICE: WorkerVoiceId = "clear";

export const WORKER_VOICE_RULES: readonly string[] = [
  "Choose one of the Pyxis library voices or enroll your own voice.",
  "A voice changes how the worker sounds. It never changes what the worker does.",
  "Your own voice stays private to your account and is used only by your worker.",
];

export type WorkerVoiceCheck =
  | { ok: true; value: WorkerVoiceId }
  | { ok: false; code: "invalid_voice"; message: string };

export function findWorkerVoice(id: string): WorkerVoiceProfile | null {
  return WORKER_VOICES.find((voice) => voice.id === id) ?? null;
}

export function validateWorkerVoice(raw: string): WorkerVoiceCheck {
  const value = raw.trim().toLowerCase();
  if ((WORKER_VOICE_IDS as readonly string[]).includes(value)) {
    return { ok: true, value: value as WorkerVoiceId };
  }
  return {
    ok: false,
    code: "invalid_voice",
    message: "Choose a Pyxis voice from the list or enroll your own voice.",
  };
}
