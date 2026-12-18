import { useEffect, useRef, useState } from "react";
import { Headphones, Pause, Play, RotateCcw } from "lucide-react";

const transcript =
  "DG acceptance. The 24-month clock. Recurrent training is due within 24 months. Records are kept for 36. Two conditions stop an acceptance: an unverified UN number, or an incomplete shipper declaration. Everything else is a correction, not a refusal. When you are ready, mark the two stop conditions. This is an illustrative audio example for the GWG demo.";

function formatTime(value: number) {
  if (!Number.isFinite(value) || value <= 0) return "0:00";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function ClassroomMedia() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const play = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setStarted(true);
    void audio.play().catch(() => setFailed(true));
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

  const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;

  return (
    <section className="fw-media" aria-labelledby="fw-media-title">
      <div className="fw-media__head">
        <span className="fw-mono">Example / two formats</span>
        <h3 id="fw-media-title">Same decision. Two ways in.</h3>
        <p>
          Listen to the rule or read the decision map. Then apply it to the
          four pressures in the drill.
        </p>
      </div>

      <div className="fw-media__card fw-audio">
        <div className="fw-media__label">
          <Headphones size={13} strokeWidth={1.8} aria-hidden="true" />
          Audio example {duration ? `· ${formatTime(duration)}` : "· illustrative"}
        </div>
        <audio
          ref={audioRef}
          className="fw-audio__el"
          src={`${import.meta.env.BASE_URL}audio/dg-acceptance.mp3`}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
          onError={() => setFailed(true)}
        />
        <div className="fw-audio__controls">
          <button
            className="fw-audio__play"
            type="button"
            aria-label={playing ? "Pause the audio example" : "Play the audio example"}
            aria-pressed={playing}
            onClick={toggle}
          >
            {playing ? (
              <Pause size={15} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Play size={15} strokeWidth={2} aria-hidden="true" />
            )}
            {playing ? "Pause" : started ? "Resume" : "Play audio"}
          </button>
          <button
            className="fw-audio__restart"
            type="button"
            aria-label="Restart the audio example"
            onClick={restart}
          >
            <RotateCcw size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <span className="fw-audio__time">
            {failed ? "Audio unavailable" : `${formatTime(current)} / ${formatTime(duration)}`}
          </span>
        </div>
        <div className="fw-audio__bar" aria-hidden="true">
          <i style={{ width: `${failed ? 0 : progress}%` }} />
        </div>
        <details className="fw-audio__transcript">
          <summary>Read the transcript</summary>
          <p>{transcript}</p>
        </details>
        <p className="fw-audio__note">
          {failed
            ? "The audio file could not play in this browser. The transcript carries the same content."
            : "Illustrative narration. The transcript carries the same content."}
        </p>
      </div>

      <figure className="fw-media__card fw-visual">
        <div className="fw-media__label">Visual example · decision map</div>
        <svg
          viewBox="0 0 420 300"
          role="img"
          aria-labelledby="fw-map-title fw-map-desc"
        >
          <title id="fw-map-title">DG acceptance decision map</title>
          <desc id="fw-map-desc">
            A document arrives. If the UN number is not verified, stop. If the
            declaration is incomplete, stop. If the packing instruction does not
            match, correct it. When all three agree, accept and sign the record.
          </desc>
          <defs>
            <marker
              id="fw-map-arrow"
              viewBox="0 0 8 8"
              refX="6"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8 z" fill="#5b6872" />
            </marker>
          </defs>

          <rect x="12" y="8" width="270" height="32" fill="#12224a" />
          <text x="24" y="28" fill="#fbf8f0" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            Document arrives
          </text>

          <path d="M147 40 V52" stroke="#5b6872" strokeWidth="1.2" markerEnd="url(#fw-map-arrow)" />

          <rect x="12" y="54" width="270" height="32" fill="#fbf8f0" stroke="#c9c2b2" />
          <text x="24" y="74" fill="#12224a" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            UN number verified?
          </text>
          <path d="M282 70 H298" stroke="#5b6872" strokeWidth="1.2" markerEnd="url(#fw-map-arrow)" />
          <text x="285" y="64" fill="#5b6872" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            no
          </text>
          <rect x="300" y="54" width="108" height="32" fill="#a33a2b" />
          <text x="312" y="74" fill="#fff" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            STOP
          </text>

          <path d="M147 86 V98" stroke="#5b6872" strokeWidth="1.2" markerEnd="url(#fw-map-arrow)" />
          <text x="152" y="96" fill="#5b6872" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            yes
          </text>

          <rect x="12" y="100" width="270" height="32" fill="#fbf8f0" stroke="#c9c2b2" />
          <text x="24" y="120" fill="#12224a" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            Declaration complete?
          </text>
          <path d="M282 116 H298" stroke="#5b6872" strokeWidth="1.2" markerEnd="url(#fw-map-arrow)" />
          <text x="285" y="110" fill="#5b6872" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            no
          </text>
          <rect x="300" y="100" width="108" height="32" fill="#a33a2b" />
          <text x="312" y="120" fill="#fff" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            STOP
          </text>

          <path d="M147 132 V144" stroke="#5b6872" strokeWidth="1.2" markerEnd="url(#fw-map-arrow)" />
          <text x="152" y="142" fill="#5b6872" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            yes
          </text>

          <rect x="12" y="146" width="270" height="32" fill="#fbf8f0" stroke="#c9c2b2" />
          <text x="24" y="166" fill="#12224a" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            Packing instruction matches?
          </text>
          <path d="M282 162 H298" stroke="#5b6872" strokeWidth="1.2" markerEnd="url(#fw-map-arrow)" />
          <text x="285" y="156" fill="#5b6872" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            no
          </text>
          <rect x="300" y="146" width="108" height="32" fill="#8a5a12" />
          <text x="312" y="166" fill="#fff" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            CORRECT
          </text>

          <path d="M147 178 V190" stroke="#5b6872" strokeWidth="1.2" markerEnd="url(#fw-map-arrow)" />
          <text x="152" y="188" fill="#5b6872" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            yes
          </text>

          <rect x="12" y="192" width="396" height="34" fill="#2f654b" />
          <text x="24" y="213" fill="#fff" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            ACCEPT
          </text>
          <text x="80" y="213" fill="#dcebe1" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            all three agree · signed and dated
          </text>

          <text x="12" y="248" fill="#5b6872" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            Two stop conditions. Everything else is a correction.
          </text>
          <text x="12" y="266" fill="#5b6872" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            Illustrative example. Not a customer procedure.
          </text>
        </svg>
      </figure>
    </section>
  );
}
