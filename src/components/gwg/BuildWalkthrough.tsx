import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Layers,
  Lock,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import {
  walkthroughPayload,
  type WalkthroughPayload,
} from "../../../shared/buildWalkthrough.js";

export type WalkthroughSection = "build" | "platform" | "studio" | "process";

const BUILD_TARGETS: Record<string, WalkthroughSection> = {
  agents: "build",
  flows: "platform",
  classrooms: "studio",
  practice: "process",
  records: "build",
};

function isWalkthroughPayload(value: unknown): value is WalkthroughPayload {
  if (!value || typeof value !== "object") return false;
  const payload = value as Partial<WalkthroughPayload>;
  return (
    typeof payload.track === "string" &&
    typeof payload.trackLabel === "string" &&
    typeof payload.version === "string" &&
    Array.isArray(payload.tracks) &&
    payload.tracks.length > 0 &&
    Array.isArray(payload.steps) &&
    payload.steps.length > 0 &&
    Array.isArray(payload.stats) &&
    Array.isArray(payload.builds) &&
    Array.isArray(payload.release) &&
    Array.isArray(payload.limits)
  );
}

type WalkthroughSource = "loading" | "service" | "shared";

const SOURCE_LABELS: Record<WalkthroughSource, string> = {
  loading: "Loading",
  service: "Demo service",
  shared: "Shared sample",
};

/**
 * Guided walkthrough of what teams can build on Pyxis.
 *
 * The view reads the curated, read-only payload from GET /api/build-walkthrough
 * and falls back to the same shared content module when that route is not
 * available. The Worker and this view import one source:
 * shared/buildWalkthrough.js. It never calls a builder, a model or a record
 * endpoint.
 */
export function BuildWalkthrough({
  onOpenSection,
}: {
  onOpenSection?: (section: WalkthroughSection) => void;
}) {
  const [trackId, setTrackId] = useState("overview");
  const [payload, setPayload] = useState<WalkthroughPayload>(() =>
    walkthroughPayload("overview"),
  );
  const [source, setSource] = useState<WalkthroughSource>("loading");
  const [stepIndex, setStepIndex] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let alive = true;
    (async () => {
      try {
        const response = await fetch(
          `/api/build-walkthrough?track=${encodeURIComponent(trackId)}`,
          {
            method: "GET",
            headers: { accept: "application/json" },
            signal: controller.signal,
          },
        );
        const type = response.headers.get("content-type") ?? "";
        if (!response.ok || !type.includes("application/json")) {
          throw new Error("Walkthrough service unavailable.");
        }
        const data: unknown = await response.json();
        if (!isWalkthroughPayload(data)) throw new Error("Unexpected walkthrough payload.");
        if (!alive) return;
        setPayload(data);
        setSource("service");
      } catch {
        if (!alive || controller.signal.aborted) return;
        setPayload(walkthroughPayload(trackId));
        setSource("shared");
      }
    })();
    return () => {
      alive = false;
      controller.abort();
    };
  }, [trackId, reloadKey]);

  const view = payload;
  const safeIndex = Math.min(stepIndex, view.steps.length - 1);
  const step = view.steps[safeIndex]!;
  const lastIndex = view.steps.length - 1;
  const progress = Math.round(((safeIndex + 1) / view.steps.length) * 100);

  const chooseTrack = (next: string) => {
    if (next === trackId) return;
    setTrackId(next);
    setStepIndex(0);
    setPayload(walkthroughPayload(next));
    setSource("loading");
  };

  const reload = () => {
    setSource("loading");
    setReloadKey((value) => value + 1);
  };

  const moveTrack = (offset: number) => {
    const index = view.tracks.findIndex((item) => item.id === view.track);
    const next = view.tracks[(index + offset + view.tracks.length) % view.tracks.length];
    if (!next) return;
    chooseTrack(next.id);
    requestAnimationFrame(() => {
      document.getElementById(`tour-tab-${next.id}`)?.focus();
    });
  };

  return (
    <div className="fw-panel fw-platform fw-tour">
      <div className="fw-studio__title fw-panel__title">
        <div>
          <p className="fw-kicker">Build on Pyxis · Guided walkthrough</p>
          <h1>
            See how a team builds.
            <br />
            <em>Then see what it keeps.</em>
          </h1>
          <p>
            A guided tour of what your teams can build on Pyxis and how a release earns its
            approval. Pick a track, walk the four steps and open the matching working view.
          </p>
        </div>
        <div className="fw-tour__tags">
          <span className="fw-panel__tag">Demo only</span>
          <span className={`fw-tour__source is-${source}`} role="status">
            {source === "service" ? (
              <Check />
            ) : source === "shared" ? (
              <Layers />
            ) : (
              <RefreshCw />
            )}
            {SOURCE_LABELS[source]}
          </span>
        </div>
      </div>

      <div className="fw-tour__notice">
        <Lock />
        <span>{view.notice}</span>
        <em className="fw-mono">v{view.version}</em>
      </div>

      <div className="fw-panel__stats">
        {view.stats.map((stat) => (
          <div className="fw-panel__stat" key={stat.label}>
            <span>{stat.label}</span>
            <b>{stat.value}</b>
            <small>{stat.note}</small>
          </div>
        ))}
      </div>

      <div className="fw-platform__tabs" role="tablist" aria-label="Walkthrough tracks">
        {view.tracks.map((track) => (
          <button
            key={track.id}
            id={`tour-tab-${track.id}`}
            type="button"
            role="tab"
            aria-selected={view.track === track.id}
            aria-controls="tour-panel"
            tabIndex={view.track === track.id ? 0 : -1}
            className={view.track === track.id ? "is-active" : undefined}
            onClick={() => chooseTrack(track.id)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                moveTrack(1);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                moveTrack(-1);
              }
            }}
          >
            {track.label}
          </button>
        ))}
      </div>

      <div className="fw-tour__grid">
        <aside className="fw-tour__rail">
          <div className="fw-tour__rail-head">
            <span className="fw-mono">Track · {view.trackLabel}</span>
            <p>{view.trackSummary}</p>
          </div>
          <ol className="fw-tour__steps" aria-label={`${view.trackLabel} steps`}>
            {view.steps.map((item, index) => (
              <li key={item.n}>
                <button
                  type="button"
                  className={index === safeIndex ? "is-active" : undefined}
                  aria-current={index === safeIndex ? "step" : undefined}
                  onClick={() => setStepIndex(index)}
                >
                  <span className="fw-tour__step-n">{item.n}</span>
                  <span>
                    <b>{item.title}</b>
                    <small>{item.gate}</small>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </aside>

        <section
          className="fw-tour__stage"
          id="tour-panel"
          role="tabpanel"
          aria-labelledby={`tour-tab-${view.track}`}
          aria-live="polite"
        >
          <div className="fw-tour__stage-top">
            <span className="fw-mono">
              Step {step.n} / {String(view.steps.length).padStart(2, "0")}
            </span>
            <span className="fw-platform__pill is-approved">
              <ShieldCheck /> {step.gate}
            </span>
          </div>
          <h2>{step.title}</h2>
          <p>{step.detail}</p>
          <div className="fw-tour__meter" aria-hidden="true">
            <i style={{ width: `${progress}%` }} />
          </div>
          <dl className="fw-tour__facts">
            <div>
              <dt>Source</dt>
              <dd>{SOURCE_LABELS[source]}</dd>
            </div>
            <div>
              <dt>Mode</dt>
              <dd>Read-only tour</dd>
            </div>
          </dl>
          <div className="fw-tour__nav">
            <button
              className="fw-button fw-button--ghost"
              type="button"
              disabled={safeIndex === 0}
              onClick={() => setStepIndex((index) => Math.max(0, index - 1))}
            >
              <ArrowLeft /> Back
            </button>
            {safeIndex === lastIndex ? (
              <button
                className="fw-button"
                type="button"
                onClick={() => setStepIndex(0)}
              >
                Restart track <RefreshCw />
              </button>
            ) : (
              <button
                className="fw-button"
                type="button"
                onClick={() => setStepIndex((index) => Math.min(lastIndex, index + 1))}
              >
                Next step <ArrowRight />
              </button>
            )}
          </div>
        </section>
      </div>

      <section className="fw-panel__block">
        <div className="fw-panel__block-head">
          <div>
            <span className="fw-mono">Release path</span>
            <h2>Two gates before anything goes live.</h2>
          </div>
          <span className="fw-panel__demo">Illustrative</span>
        </div>
        <ol className="fw-tour__release">
          {view.release.map((gate, index) => (
            <li key={gate.n} data-gate={index === 1 || index === 2 ? "true" : undefined}>
              <span>{gate.n}</span>
              <b>{gate.label}</b>
              <p>{gate.detail}</p>
            </li>
          ))}
        </ol>
        <p className="fw-panel__note">
          Automation may draft. People approve. A named reviewer signs.
        </p>
      </section>

      <section className="fw-panel__block">
        <div className="fw-panel__block-head">
          <div>
            <span className="fw-mono">What you can build</span>
            <h2>Five ways teams build on one foundation.</h2>
          </div>
          <span className="fw-panel__demo">Demo only</span>
        </div>
        <div className="fw-tour__builds">
          {view.builds.map((build) => (
            <article className="fw-tour__build" key={build.id}>
              <span className="fw-mono">{build.meta}</span>
              <h3>{build.title}</h3>
              <p>{build.summary}</p>
              <div className="fw-tour__build-gate">
                <ShieldCheck />
                <span>{build.gate}</span>
              </div>
              <button
                className="fw-tour__open"
                type="button"
                onClick={() => onOpenSection?.(BUILD_TARGETS[build.id] ?? "build")}
              >
                {build.view} <ArrowRight />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="fw-panel__block">
        <div className="fw-panel__block-head">
          <div>
            <span className="fw-mono">Demo limits</span>
            <h2>What this walkthrough does not do.</h2>
          </div>
          <span className="fw-panel__demo">Read-only</span>
        </div>
        <ul className="fw-tour__limits">
          {view.limits.map((limit) => (
            <li key={limit}>
              <Lock />
              <span>{limit}</span>
            </li>
          ))}
        </ul>
        <div className="fw-tour__service">
          <span className="fw-mono">GET /api/build-walkthrough?track={view.track}</span>
          <span>
            {source === "service"
              ? "Served by the demo Worker as read-only JSON. No database, no writes, no account data."
              : source === "shared"
                ? "Shared sample shown because the demo service was not reachable here."
                : "Checking the demo service…"}
          </span>
        </div>
        <div className="fw-panel__actions">
          <button
            className="fw-button"
            type="button"
            onClick={() => onOpenSection?.("build")}
          >
            Open Build on Pyxis views <ArrowRight />
          </button>
          <button className="fw-button fw-button--ghost" type="button" onClick={reload}>
            Reload walkthrough <RefreshCw />
          </button>
        </div>
      </section>
    </div>
  );
}
