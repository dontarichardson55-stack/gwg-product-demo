import { useEffect, useRef, useState } from "react";
import { Headphones, Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import {
  CLASSROOM_NARRATION,
  type ClassroomNarrationKind,
  type ClassroomVoiceId,
} from "../../data/classroomNarration";

const BASE = import.meta.env.BASE_URL || "/";
const WAVE = [
  30, 52, 38, 68, 44, 82, 56, 90, 42, 72, 34, 64, 48, 86, 58, 94, 40, 74, 50, 80,
  36, 66, 46, 88, 54, 76, 32, 60,
];

const KIND_LABELS: Record<ClassroomNarrationKind, string> = {
  briefing: "Briefing",
  question: "Problem question",
  scenario: "Scenario",
};

function formatTime(value: number) {
  if (!Number.isFinite(value) || value <= 0) return "0:00";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/**
 * Narrated audio lessons for the virtual classroom.
 *
 * Plays the platform narrator presets (generated locally by the Pyxis media
 * worker neural voice engine) across every briefing, problem question and
 * scenario clip. Everything stays in this browser tab: no requests, no
 * persistence and no customer records.
 */
export function ClassroomNarration() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [clipId, setClipId] = useState(CLASSROOM_NARRATION.clips[0]!.id);
  const [voiceId, setVoiceId] = useState<ClassroomVoiceId>("clear");
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);

  const clip =
    CLASSROOM_NARRATION.clips.find((item) => item.id === clipId) ??
    CLASSROOM_NARRATION.clips[0]!;
  const voice =
    CLASSROOM_NARRATION.voices.find((item) => item.id === voiceId) ??
    CLASSROOM_NARRATION.voices[0]!;
  const src = `${BASE}${clip.files[voice.id]}`;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const syncDuration = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };
    // Metadata may load before React attaches its handler on a cached load.
    syncDuration();
    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("durationchange", syncDuration);
    return () => {
      audio.removeEventListener("loadedmetadata", syncDuration);
      audio.removeEventListener("durationchange", syncDuration);
      audio.pause();
    };
  }, [clip.id, voiceId]);

  const resetPlayback = () => {
    setPlaying(false);
    setStarted(false);
    setEnded(false);
    setFailed(false);
    setDuration(0);
    setCurrent(0);
  };

  const play = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setFailed(false);
    setStarted(true);
    setEnded(false);
    if (audio.ended) audio.currentTime = 0;
    void audio.play().catch(() => {
      setFailed(true);
      setStarted(false);
    });
  };

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) play();
    else audio.pause();
  };

  const restart = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    play();
  };

  const chooseClip = (next: string) => {
    if (next === clipId) return;
    audioRef.current?.pause();
    setClipId(next);
    resetPlayback();
  };

  const chooseVoice = (next: ClassroomVoiceId) => {
    if (next === voiceId) return;
    audioRef.current?.pause();
    setVoiceId(next);
    resetPlayback();
  };

  const playLabel = failed
    ? "Retry"
    : playing
      ? "Pause"
      : ended
        ? "Play again"
        : started
          ? "Resume"
          : "Play lesson";
  const playAction = failed
    ? "Try the audio lesson again"
    : playing
      ? "Pause the audio lesson"
      : ended
        ? "Play the audio lesson again"
        : started
          ? "Resume the audio lesson"
          : "Play the audio lesson";
  const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;

  return (
    <section
      className="fw-media fw-audio-lesson"
      aria-labelledby="fw-audio-title"
    >
      <div className="fw-media__head">
        <span className="fw-mono">{CLASSROOM_NARRATION.kicker}</span>
        <h3 id="fw-audio-title">{CLASSROOM_NARRATION.title}</h3>
        <p>{CLASSROOM_NARRATION.lead}</p>
      </div>
      <div className="fw-media__card fw-audio">
        <div className="fw-media__label">
          <Headphones size={13} strokeWidth={1.8} aria-hidden="true" />
          Narrated lesson · {voice.label}
          {duration ? ` · ${formatTime(duration)}` : ""}
        </div>

        <div
          className="fw-audio__clips"
          role="group"
          aria-label="Choose a briefing, question or scenario"
        >
          {CLASSROOM_NARRATION.clips.map((item) => (
            <button
              key={item.id}
              className="fw-clip"
              type="button"
              aria-pressed={item.id === clipId}
              onClick={() => chooseClip(item.id)}
            >
              <span>{KIND_LABELS[item.kind]}</span>
              <b>{item.label}</b>
            </button>
          ))}
        </div>
        <p className="fw-audio__clip-title">{clip.title}</p>

        <div
          className="fw-audio__voices"
          role="group"
          aria-label="Choose a Pyxis voice"
        >
          {CLASSROOM_NARRATION.voices.map((item) => (
            <button
              key={item.id}
              className="fw-voice"
              type="button"
              aria-pressed={item.id === voiceId}
              onClick={() => chooseVoice(item.id)}
            >
              <span>
                <Volume2 size={13} strokeWidth={1.8} aria-hidden="true" />
                <b>{item.label}</b>
              </span>
              <small>{item.note}</small>
            </button>
          ))}
        </div>

        <audio
          key={`${clip.id}-${voice.id}`}
          ref={audioRef}
          className="fw-audio__el"
          src={src}
          preload="metadata"
          onPlay={() => {
            setPlaying(true);
            setFailed(false);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setEnded(true);
          }}
          onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
          onError={() => {
            setFailed(true);
            setStarted(false);
          }}
        />

        <div className="fw-audio__console">
          <button
            className="fw-audio__play"
            type="button"
            aria-label={playAction}
            aria-pressed={playing}
            onClick={toggle}
          >
            {playing ? (
              <Pause size={15} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Play size={15} strokeWidth={2} aria-hidden="true" />
            )}
            {playLabel}
          </button>
          <button
            className="fw-audio__restart"
            type="button"
            aria-label="Restart the audio lesson"
            onClick={restart}
          >
            <RotateCcw size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <div
            className={`fw-audio__wave${playing ? " is-playing" : ""}`}
            aria-hidden="true"
          >
            {WAVE.map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
          <span className="fw-audio__time">
            {failed
              ? "Audio unavailable"
              : `${formatTime(current)} / ${formatTime(duration)}`}
          </span>
        </div>

        <div className="fw-audio__bar" aria-hidden="true">
          <i style={{ width: `${failed ? 0 : progress}%` }} />
        </div>

        <details className="fw-audio__transcript" key={`${clip.id}-transcript`}>
          <summary>Read the transcript</summary>
          <p>{clip.transcript}</p>
        </details>
        <p className="fw-audio__note">
          {failed
            ? "The audio file could not play in this browser. The transcript carries the same content."
            : CLASSROOM_NARRATION.note}
        </p>
      </div>
    </section>
  );
}
