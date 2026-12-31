/**
 * Audio lessons for the virtual classroom.
 *
 * Each clip (a briefing, a problem question or a scenario) is voiced by the
 * Pyxis media worker's neural voice engine (Kokoro-82M) in three narrator
 * presets. The MP3 files are generated from these transcripts and stored under
 * public/audio/classroom. After you edit a transcript, regenerate the audio:
 *
 *   bash scripts/setup-classroom-voice.sh   # once per machine
 *   bun scripts/regenerate-classroom-audio.ts
 *
 * tests/classroom-audio.test.ts fails when a transcript and its MP3 drift
 * apart. The transcript carries the same words as the audio.
 */

export type ClassroomVoiceId = "clear" | "calm" | "warm";

export type ClassroomVoice = {
  id: ClassroomVoiceId;
  label: string;
  note: string;
  /** Kokoro-82M voice id; matches services/media-worker/src/voices.ts. */
  modelVoice: string;
  /** Phonemizer language for this narrator. */
  lang: "en-us" | "en-gb";
};

export type ClassroomNarrationKind = "briefing" | "question" | "scenario";

export type ClassroomNarrationClip = {
  id: string;
  kind: ClassroomNarrationKind;
  label: string;
  title: string;
  transcript: string;
  /** MP3 path per voice profile, relative to the app base URL. */
  files: Record<ClassroomVoiceId, string>;
};

export function classroomAudioFile(
  clipId: string,
  voiceId: ClassroomVoiceId,
): string {
  return `audio/classroom/${clipId}-${voiceId}.mp3`;
}

export const CLASSROOM_NARRATION: {
  kicker: string;
  title: string;
  lead: string;
  note: string;
  voices: ClassroomVoice[];
  clips: ClassroomNarrationClip[];
} = {
  kicker: "Audio lesson / Three narrator voices",
  title: "Hear the lesson.",
  lead: "Three clips, three narrator voices from the Pyxis media worker. Choose a briefing, a problem question or a scenario, pick a voice, press play and check the quality.",
  note: "Platform voice sample · neural narration generated locally by the Pyxis media worker. Illustrative narration; the transcript carries the same content.",
  voices: [
    {
      id: "clear",
      label: "Clear",
      note: "US English · female · steady pace",
      modelVoice: "af_heart",
      lang: "en-us",
    },
    {
      id: "calm",
      label: "Calm",
      note: "US English · male · measured pace",
      modelVoice: "am_michael",
      lang: "en-us",
    },
    {
      id: "warm",
      label: "Warm",
      note: "UK English · female · warm, even pace",
      modelVoice: "bf_emma",
      lang: "en-gb",
    },
  ],
  clips: [
    {
      id: "quality-check",
      kind: "briefing",
      label: "Quality check",
      title: "Quality check briefing",
      transcript:
        "Quality check briefing. The written standard sets three checks: the request detail, the supporting record and a named sign-off. Two conditions stop a check: a missing request detail, or a supporting record that does not match. Everything else is a correction, not a refusal. Listen for the stop conditions, then mark them in the request pack. This is an illustrative audio lesson from Pyxis Classroom Studio.",
      files: {
        clear: classroomAudioFile("quality-check", "clear"),
        calm: classroomAudioFile("quality-check", "calm"),
        warm: classroomAudioFile("quality-check", "warm"),
      },
    },
    {
      id: "request-detail",
      kind: "question",
      label: "Unsigned request",
      title: "Problem question · The unsigned request detail",
      transcript:
        "Problem question. The request pack names item QC-0142. The request detail is unsigned, and the supporting record is one revision behind. The requester sends an email that approves the work and asks you to start before the cutoff. What do you do? Stop and return the request detail. An email is not a signature, and the cutoff does not change the standard.",
      files: {
        clear: classroomAudioFile("request-detail", "clear"),
        calm: classroomAudioFile("request-detail", "calm"),
        warm: classroomAudioFile("request-detail", "warm"),
      },
    },
    {
      id: "record-revision",
      kind: "scenario",
      label: "Corrected record",
      title: "Scenario · The corrected record",
      transcript:
        "Scenario. The request pack lists item QC-0142, but the original supporting record listed QC-0143. A corrected record now matches QC-0142. The request pack is signed, but it still cites the old record revision. What do you do? Hold the file and ask the requester to re-issue the request pack against the corrected record, then start. This is a correction, not a stop.",
      files: {
        clear: classroomAudioFile("record-revision", "clear"),
        calm: classroomAudioFile("record-revision", "calm"),
        warm: classroomAudioFile("record-revision", "warm"),
      },
    },
  ],
};
