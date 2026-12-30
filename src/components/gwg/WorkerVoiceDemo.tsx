import { useEffect, useMemo, useRef, useState } from "react";
import {
  AudioLines,
  Check,
  Mic,
  Play,
  Send,
  ShieldCheck,
  Square,
  Upload,
  Volume2,
} from "lucide-react";
import { ProofCrewCharacter, PROOF_CREW, type ProofCrewName } from "../../components/gwg/proofCrew";
import { WORKER_FOUNDATIONS } from "../../convex/workerPersonalizationPolicy";
import {
  WORKER_VOICES,
  type WorkerVoiceId,
} from "../../convex/workerVoicePolicy";
import {
  listenForWorker,
  speechSupport,
  voiceLabel,
  workerOpening,
  workerReply,
  workerReplyClip,
  workerVoiceFile,
  type WorkerReplyClip,
  type WorkerVoiceClip,
} from "../../lib/workerVoiceDialogue";

const BASE = import.meta.env.BASE_URL || "/";

type ChatLine = { id: string; from: "worker" | "you"; text: string; clip?: WorkerReplyClip };

const VOICE_REPOS = [
  { name: "Kokoro-82M", license: "Apache-2.0", role: "On-file voices: Clear, Calm, Warm, Bright, Steady (rendered as neural clips for the demo and classroom narration).", status: "In use" },
  { name: "LiveKit Agents", license: "Apache-2.0", role: "Recommended realtime speech-to-speech rooms with interruption and turn taking.", status: "Production adapter" },
  { name: "Pipecat", license: "BSD-2-Clause", role: "Alternative realtime voice pipeline with swappable speech, model and transport services.", status: "Production adapter" },
  { name: "OpenVoice", license: "MIT", role: "Tone and timbre cloning for an employee's own recorded voice sample.", status: "Own-voice candidate" },
  { name: "Chatterbox", license: "MIT", role: "Expressive zero-shot voice cloning from a short reference clip.", status: "Own-voice candidate" },
  { name: "F5-TTS", license: "MIT", role: "Reference-clip voice cloning and natural prosody.", status: "Own-voice candidate" },
  { name: "Piper", license: "MIT", role: "Fast local voices for low-resource devices and offline rooms.", status: "Edge candidate" },
];

export function WorkerVoiceDemo() {
  const support = useMemo(() => speechSupport(), []);
  const [libraryVoice, setLibraryVoice] = useState<WorkerVoiceId>("clear");
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [customName, setCustomName] = useState<string | null>(null);
  const [customUrl, setCustomUrl] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const clipAudioRef = useRef<HTMLAudioElement | null>(null);

  const [twinName, setTwinName] = useState("Bright Guide");
  const [twinCharacter, setTwinCharacter] = useState<ProofCrewName>("dub");
  const [twinFoundation, setTwinFoundation] = useState("learning-tutor");
  const [talkVoice, setTalkVoice] = useState<WorkerVoiceId>("clear");
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [listening, setListening] = useState(false);
  const listenerRef = useRef<{ stop: () => void } | null>(null);
  const [draft, setDraft] = useState("");
  const [lines, setLines] = useState<ChatLine[]>([
    { id: "line-1", from: "worker", text: workerOpening(), clip: "opening" },
  ]);

  const foundation = WORKER_FOUNDATIONS.find((row) => row.key === twinFoundation) ?? WORKER_FOUNDATIONS[0];

  useEffect(() => {
    return () => {
      listenerRef.current?.stop();
      const clipAudio = clipAudioRef.current;
      if (clipAudio) {
        clipAudio.onended = null;
        clipAudio.onerror = null;
        clipAudio.pause();
      }
      if (streamRef.current) streamRef.current.getTracks().forEach((track) => track.stop());
    };
  }, []);

  useEffect(() => {
    return () => {
      if (customUrl) URL.revokeObjectURL(customUrl);
    };
  }, [customUrl]);

  const stopAll = () => {
    const clipAudio = clipAudioRef.current;
    if (clipAudio) {
      clipAudio.onended = null;
      clipAudio.onerror = null;
      clipAudio.pause();
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setSpeaking(null);
  };

  /** Play one rendered Kokoro clip. The UI key is the voice id or chat line id. */
  const playClip = (voice: WorkerVoiceId, clip: WorkerVoiceClip, key: string): boolean => {
    const file = workerVoiceFile(clip, voice);
    if (!file) return false;
    stopAll();
    const clipAudio = clipAudioRef.current ?? new Audio();
    clipAudioRef.current = clipAudio;
    clipAudio.src = `${BASE}${file}`;
    clipAudio.onended = () => setSpeaking((current) => (current === key ? null : current));
    clipAudio.onerror = () => {
      setSpeaking((current) => (current === key ? null : current));
      setNotice("This voice clip did not load. Refresh the page and try again.");
    };
    setSpeaking(key);
    void clipAudio.play().catch(() => {
      setSpeaking((current) => (current === key ? null : current));
      setNotice("Playback was blocked by the browser. Press the button again.");
    });
    return true;
  };

  const hearLibraryVoice = (id: WorkerVoiceId) => {
    setNotice(null);
    setLibraryVoice(id);
    if (!playClip(id, "sample", id)) {
      setNotice("This voice clip is not available. Refresh the page and try again.");
    }
  };

  const hearCustom = () => {
    setNotice(null);
    if (!customUrl) {
      setNotice("Record or upload a short sample first, then press Hear my voice.");
      return;
    }
    stopAll();
    setLibraryVoice("custom");
    setSpeaking("custom");
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = customUrl;
    audio.onended = () => setSpeaking(null);
    audio.onerror = () => {
      setSpeaking(null);
      setNotice("This browser cannot play the recorded format. Try a different audio file.");
    };
    void audio.play().catch(() => {
      setSpeaking(null);
      setNotice("Playback was blocked by the browser. Press Hear my voice again.");
    });
  };

  const startRecording = async () => {
    setNotice(null);
    if (!support.recording) {
      setNotice("Recording is not available in this browser. Use the upload field instead.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        if (blob.size === 0) {
          setNotice("No audio was captured. Try again and speak for a few seconds.");
          return;
        }
        setCustomUrl(URL.createObjectURL(blob));
        setCustomName("My recorded sample");
        setRecording(false);
        setNotice("Sample ready in this browser tab. Press Hear my voice to play it back.");
      };
      recorder.start();
      setRecording(true);
    } catch {
      setRecording(false);
      setNotice("Microphone permission was not granted. Allow the microphone or upload a sample instead.");
    }
  };

  const stopRecording = () => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
    else setRecording(false);
  };

  const onUpload = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("audio/")) {
      setNotice("Choose an audio file (for example MP3, WAV or M4A).");
      return;
    }
    setCustomUrl(URL.createObjectURL(file));
    setCustomName(file.name);
    setNotice("Sample loaded in this browser tab. Press Hear my voice to play it back.");
  };

  const speakReply = (id: string, clip: WorkerReplyClip | undefined) => {
    if (!clip) return;
    if (talkVoice === "custom") {
      if (!customUrl || !audioRef.current) {
        stopAll();
        setNotice("Record or upload a sample to hear My own voice, or pick a library voice for spoken replies.");
        return;
      }
      stopAll();
      setNotice(null);
      setSpeaking(id);
      const audio = audioRef.current;
      audio.src = customUrl;
      audio.onended = () => setSpeaking((current) => (current === id ? null : current));
      audio.onerror = () => {
        setSpeaking((current) => (current === id ? null : current));
        setNotice("The recorded sample did not play. Record or upload it again.");
      };
      void audio.play().catch(() => {
        setSpeaking((current) => (current === id ? null : current));
        setNotice("Playback was blocked by the browser. Press the button again.");
      });
      return;
    }
    setNotice(null);
    playClip(talkVoice, clip, id);
  };

  const sendMessage = (raw?: string) => {
    const value = (raw ?? draft).trim();
    if (!value) return;
    const youId = `you-${Date.now()}`;
    const replyId = `twin-${Date.now() + 1}`;
    const clip = workerReplyClip(twinFoundation, value);
    const reply = workerReply(twinFoundation, value);
    setLines((rows) => [
      ...rows,
      { id: youId, from: "you", text: value },
      { id: replyId, from: "worker", text: reply, clip },
    ]);
    setDraft("");
    if (autoSpeak) speakReply(replyId, clip);
  };

  const toggleMic = () => {
    if (listening) {
      listenerRef.current?.stop();
      listenerRef.current = null;
      setListening(false);
      return;
    }
    setNotice(null);
    const handle = listenForWorker(
      (transcript) => {
        setListening(false);
        listenerRef.current = null;
        sendMessage(transcript);
      },
      {
        onStart: () => setListening(true),
        onEnd: () => {
          setListening(false);
          listenerRef.current = null;
        },
        onError: (message) => {
          setListening(false);
          listenerRef.current = null;
          setNotice(message);
        },
      },
    );
    listenerRef.current = handle;
  };

  const chooseTwin = (value: string) => {
    const nextId = value as ProofCrewName;
    const nextFoundation = WORKER_FOUNDATIONS.find((row) => row.defaultCharacter === nextId) ?? WORKER_FOUNDATIONS[0];
    setTwinCharacter(nextId);
    setTwinFoundation(nextFoundation.key);
    setTwinName(PROOF_CREW[nextId].name);
    setLines([{ id: `line-${Date.now()}`, from: "worker", text: workerOpening(), clip: "opening" }]);
    stopAll();
  };

  return (
    <div className="fw-world__stack">
      <div className="fw-world__sectionhead">
        <div>
          <p className="fw-world__kicker">Voice &amp; conversation</p>
          <h2 className="fw-world__title">Give every Wildwork worker a voice. <span>Let people talk, not only type.</span></h2>
          <p className="fw-world__lead">
            An employee can use a voice on file from the GWG library or enroll one from their own recorded
            sample. In the conversation room they can type, speak with the microphone, and hear the reply.
          </p>
        </div>
        <div className="fw-world__support">
          <span className="fw-pill fw-pill--teal">
            <Volume2 /> Speech out: ready
          </span>
          <span className={`fw-pill ${support.recognition ? "fw-pill--teal" : "fw-pill--dark"}`}>
            <Mic /> Speech in: {support.recognition ? "ready" : "type instead"}
          </span>
          <span className={`fw-pill ${support.recording ? "fw-pill--teal" : "fw-pill--dark"}`}>
            <AudioLines /> Recording: {support.recording ? "ready" : "upload instead"}
          </span>
        </div>
      </div>

      {notice ? <p className="fw-world__notice" role="status">{notice}</p> : null}

      {/* Library voices */}
      <section className="fw-world__panel" aria-labelledby="fw-voices-title">
        <div className="fw-world__panelhead">
          <div>
            <p className="fw-world__kicker">On file · GWG library</p>
            <h3 id="fw-voices-title" className="fw-world__h3">Five voices on file, ready for any Wildwork worker</h3>
          </div>
          <button type="button" className="fw-button fw-button--ghost" onClick={stopAll}>
            <Square /> Stop audio
          </button>
        </div>
        <p className="fw-world__cardcopy">
          Library voices use Kokoro-82M (Apache-2.0), the same neural voice engine as GWG classroom narration.
          Each clip is rendered locally by the GWG media worker pipeline; this demo plays those recordings, so
          every browser hears the same natural voice. A voice changes how a worker sounds, never what it does.
        </p>
        <div className="fw-world__voicelib">
          {WORKER_VOICES.map((voice) => {
            const active = libraryVoice === voice.id;
            const isCustom = voice.kind === "custom";
            return (
              <article key={voice.id} className={`fw-world__voicecard ${active ? "is-active" : ""}`}>
                <div className="fw-world__voicecard-top">
                  <span className="fw-world__voiceicon"><AudioLines /></span>
                  <div>
                    <b>{voice.label}</b>
                    <small>{voice.note}</small>
                  </div>
                </div>
                {isCustom ? (
                  <p>
                    Record a short sample with the microphone or upload an audio file. The sample stays in this
                    browser tab; your Wildwork worker is saved with the voice choice &ldquo;My own voice&rdquo;.
                  </p>
                ) : (
                  <p>
                    Engine voice <code>{voice.engineVoice}</code> · {voice.lang} · rate {voice.speed}
                  </p>
                )}
                {isCustom ? (
                  <div className="fw-world__recorder">
                    <div className="fw-world__recorder-row">
                      {recording ? (
                        <button type="button" className="fw-button fw-button--gold" onClick={stopRecording}>
                          <Square /> Stop recording
                        </button>
                      ) : (
                        <button type="button" className="fw-button fw-button--solid" onClick={() => void startRecording()}>
                          <Mic /> Record a sample
                        </button>
                      )}
                      <label className="fw-world__upload">
                        <Upload /> Upload audio
                        <input
                          type="file"
                          accept="audio/*"
                          onChange={(event) => onUpload(event.target.files?.[0])}
                        />
                      </label>
                      <button
                        type="button"
                        className="fw-button fw-button--ghost"
                        onClick={hearCustom}
                        disabled={!customUrl}
                      >
                        <Play /> Hear my voice
                      </button>
                    </div>
                    <small>
                      {customName
                        ? `Sample: ${customName}`
                        : recording
                          ? "Recording… speak a sentence, then press Stop recording."
                          : "No sample yet. A sample makes the voice unmistakably yours."}
                    </small>
                    <audio ref={audioRef} controls={Boolean(customUrl)} className="fw-world__audio" />
                  </div>
                ) : (
                  <div className="fw-world__voicecard-foot">
                    <button
                      type="button"
                      className="fw-button fw-button--solid"
                      onClick={() => hearLibraryVoice(voice.id)}
                    >
                      {speaking === voice.id ? <Square /> : <Volume2 />}
                      {speaking === voice.id ? "Speaking…" : "Hear voice"}
                    </button>
                    <span className="fw-world__wave" aria-hidden="true">
                      {Array.from({ length: 12 }).map((_, index) => (
                        <i key={index} style={{ animationDelay: `${index * 70}ms` }} />
                      ))}
                    </span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
        <p className="fw-world__note">
          <ShieldCheck /> An employee&apos;s own voice stays private and is used only by their Wildwork worker. GWG
          stores the voice choice with the worker. In this build a recorded or uploaded sample stays in the
          browser; private sample storage, consent and deletion are production steps.
        </p>
      </section>

      {/* Talk instead of type */}
      <section className="fw-world__panel fw-world__panel--dark" aria-labelledby="fw-talk-title">
        <div className="fw-world__panelhead">
          <div>
            <p className="fw-world__kicker fw-world__kicker--gold">Conversation room</p>
            <h3 id="fw-talk-title" className="fw-world__h3">Talk to your Wildwork worker, or type if you prefer</h3>
          </div>
          <label className="fw-world__toggle">
            <input
              type="checkbox"
              checked={autoSpeak}
              onChange={(event) => setAutoSpeak(event.target.checked)}
            />
            <span>Speak replies out loud</span>
          </label>
        </div>
        <p className="fw-world__cardcopy">
          Pick a Wildwork character, give the worker a name and one of the ten fixed department foundations, then ask a
          question. Use the microphone button to speak when the browser supports speech recognition; the typed
          box is always available. The demo replies with a short script keyed to the chosen foundation and plays it
          in the chosen Kokoro voice.
        </p>

        <div className="fw-world__talkgrid">
          <div className="fw-world__talkcontrols">
            <div className="fw-world__field">
              <span>Character</span>
              <div className="fw-world__looks fw-world__looks--compact" role="radiogroup" aria-label="Pick a worker character">
                {(["dub", "coach", "proofer", "handy"] as ProofCrewName[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={twinCharacter === id}
                    aria-label={PROOF_CREW[id].name}
                    className={`fw-world__look ${twinCharacter === id ? "is-active" : ""}`}
                    onClick={() => chooseTwin(id)}
                  >
                    <ProofCrewCharacter name={id} size={32} decorative />
                    <small>{PROOF_CREW[id].name}</small>
                  </button>
                ))}
              </div>
            </div>
            <div className="fw-world__field">
              <label htmlFor="fw-talk-name">Worker name</label>
              <input
                id="fw-talk-name"
                value={twinName}
                onChange={(event) => setTwinName(event.target.value)}
                maxLength={40}
              />
            </div>
            <div className="fw-world__field">
              <label htmlFor="fw-talk-foundation">Fixed foundation</label>
              <select
                id="fw-talk-foundation"
                value={twinFoundation}
                onChange={(event) => setTwinFoundation(event.target.value)}
              >
                {WORKER_FOUNDATIONS.map((row) => (
                  <option key={row.key} value={row.key}>
                    {row.label} — {row.function.split(".")[0]}
                  </option>
                ))}
              </select>
            </div>
            <div className="fw-world__field">
              <label htmlFor="fw-talk-voice">Speaking voice</label>
              <select
                id="fw-talk-voice"
                value={talkVoice}
                onChange={(event) => setTalkVoice(event.target.value as WorkerVoiceId)}
              >
                {WORKER_VOICES.filter((voice) => voice.kind === "library").map((voice) => (
                  <option key={voice.id} value={voice.id}>{voice.label} — {voice.note}</option>
                ))}
                <option value="custom">My own voice (plays my sample){customUrl ? "" : " — no sample yet"}</option>
              </select>
            </div>
            <p className="fw-world__note">
              <ShieldCheck /> {foundation.label} foundation: {foundation.function}
            </p>
            <p className="fw-world__small">
              Speaking voice: {voiceLabel(talkVoice)}. {support.recognition
                ? "Microphone recognition is available in this browser."
                : "This browser has no microphone recognition, so use the typed box."}
            </p>
          </div>

          <div className="fw-world__chat">
            <div className="fw-world__chathead">
              <span className={`fw-world__portrait fw-world__portrait--${twinCharacter}`}>
                <ProofCrewCharacter name={twinCharacter} size={38} />
              </span>
              <div>
                <b>{twinName.trim() || "Your worker"}</b>
                <small>
                  {foundation.label} foundation · {talkVoice === "custom" ? voiceLabel(talkVoice) : `${voiceLabel(talkVoice)} voice`}
                </small>
              </div>
              <button type="button" className="fw-button fw-button--ghost" onClick={stopAll}>
                <Square /> Stop
              </button>
            </div>
            <div className="fw-world__messages" aria-live="polite">
              {lines.map((line) => (
                <div key={line.id} className={`fw-world__msg fw-world__msg--${line.from}`}>
                  {line.from === "worker" ? (
                    <span className="fw-world__msg-avatar">
                      <ProofCrewCharacter name={twinCharacter} size={26} decorative />
                    </span>
                  ) : null}
                  <p>{line.text}</p>
                  {line.from === "worker" ? (
                    <button
                      type="button"
                      className="fw-world__msg-speak"
                      aria-label="Hear this reply"
                      onClick={() => {
                        setAutoSpeak(true);
                        speakReply(line.id, line.clip);
                      }}
                    >
                      <Volume2 />
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
            <form
              className="fw-world__composer"
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
            >
              <button
                type="button"
                className={`fw-world__mic ${listening ? "is-live" : ""}`}
                onClick={toggleMic}
                aria-pressed={listening}
                aria-label={listening ? "Stop listening" : "Speak to your worker"}
                title={support.recognition ? "Speak instead of typing" : "Microphone recognition is not supported in this browser"}
              >
                {listening ? <Square /> : <Mic />}
              </button>
              <input
                aria-label="Message your Wildwork worker"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={listening ? "Listening…" : "Ask about the next step, a hint, evidence or sign-off"}
              />
              <button type="submit" className="fw-button fw-button--gold" disabled={!draft.trim()}>
                <Send /> Send
              </button>
            </form>
            <p className="fw-world__fine">
              {listening
                ? "Listening. Speak one sentence, then pause."
                : "Demo conversation runs in this browser: no audio leaves the page and no customer record is used."}
            </p>
          </div>
        </div>
      </section>

      {/* How voice and conversation work in production */}
      <div className="fw-world__split fw-world__split--wide">
        <section className="fw-world__panel">
          <p className="fw-world__kicker">How it works in production</p>
          <h3 className="fw-world__h3">From a written line to a spoken answer</h3>
          <ol className="fw-world__flow fw-world__flow--tight">
            <li>
              <span>01</span>
              <div>
                <b>The employee picks or enrolls a voice</b>
                <p>
                  Five library voices on file, or &ldquo;My own voice&rdquo; from a recorded or uploaded sample.
                  The voice choice is saved on the Wildwork worker in My Workers.
                </p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <b>The worker answers from its fixed foundation</b>
                <p>
                  The reply is shaped by the department foundation: Finance prepares entries for a person to
                  approve, Legal summarizes and never signs, and Learning drafts a lesson for a named expert.
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <b>People can listen, type or talk</b>
                <p>
                  Library voices render in the GWG media worker. For live spoken conversation, GWG adds a
                  realtime voice adapter so a person can interrupt, ask again or switch to typing.
                </p>
              </div>
            </li>
            <li>
              <span>04</span>
              <div>
                <b>Every action keeps a named reviewer</b>
                <p>
                  Voice never changes authority. Drafts still wait for a person, and a named reviewer signs
                  the record.
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section className="fw-world__panel">
          <p className="fw-world__kicker">Open-source voice research</p>
          <h3 className="fw-world__h3">Repos that give workers a voice, and let people talk</h3>
          <div className="fw-world__tablewrap">
            <table className="fw-world__table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>License</th>
                  <th>Role in GWG</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {VOICE_REPOS.map((repo) => (
                  <tr key={repo.name}>
                    <td><b>{repo.name}</b></td>
                    <td><code>{repo.license}</code></td>
                    <td>{repo.role}</td>
                    <td><span className="fw-pill fw-pill--outline">{repo.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fw-world__note">
            <Check /> Kokoro is already the engine behind GWG classroom narration in the media worker. LiveKit
            Agents and Pipecat are the two strongest open-source choices for realtime speech-to-speech
            conversation; the voice cloning projects support an employee&apos;s own voice with consent.
          </p>
        </section>
      </div>
    </div>
  );
}
