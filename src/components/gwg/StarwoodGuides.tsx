import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { ArrowRight, Pause, Play, Sparkles } from "lucide-react";
import { cn } from "../../lib/utils";
import {
  PROOF_CREW,
  SUITE_CREW,
  type WildworkerName,
} from "./proofCrew";
import { PyxisPortrait } from "./PyxisPortraits";
import {
  PUBLIC_GUIDES,
  gestureFor,
  isBackendConsolePath,
  workspaceGuideFor,
  type GuideGesture,
  type PublicGuideKey,
  type StarwoodGuideAction,
  type StarwoodGuideContent,
} from "../../data/starwoodGuides";
import "./StarwoodGuideDock.css";
import "./StarwoodGuideRail.css";

type Tone = "light" | "night";
type CrewMeta = { name: string; role: string };

const ROTATE_MS = 8000;

const GESTURE_MOVES: Readonly<Record<GuideGesture, { label: string; parts: ReactNode }>> = {
  cards: {
    label: "Card shuffle",
    parts: (
      <>
        <i className="sw-tm__card sw-tm__card--a" />
        <i className="sw-tm__card sw-tm__card--b" />
        <i className="sw-tm__spark" />
      </>
    ),
  },
  level: {
    label: "Level sway",
    parts: (
      <>
        <i className="sw-tm__beam" />
        <i className="sw-tm__bubble" />
      </>
    ),
  },
  seal: {
    label: "Seal stamp",
    parts: (
      <>
        <i className="sw-tm__ring" />
        <i className="sw-tm__seal" />
        <i className="sw-tm__seal-star" />
      </>
    ),
  },
  flags: {
    label: "Flag wave",
    parts: (
      <>
        <i className="sw-tm__pole sw-tm__pole--a" />
        <i className="sw-tm__pole sw-tm__pole--b" />
        <i className="sw-tm__flag sw-tm__flag--blue" />
        <i className="sw-tm__flag sw-tm__flag--teal" />
      </>
    ),
  },
  lantern: {
    label: "Lantern glow",
    parts: (
      <>
        <i className="sw-tm__lantern-glow" />
        <i className="sw-tm__lantern-spark" />
      </>
    ),
  },
  shield: {
    label: "Shield tap",
    parts: (
      <>
        <i className="sw-tm__shield-ring" />
        <i className="sw-tm__shield" />
      </>
    ),
  },
  badge: {
    label: "Badge wave",
    parts: (
      <i className="sw-tm__badge">
        <i className="sw-tm__badge-star" />
      </i>
    ),
  },
  abacus: {
    label: "Abacus click",
    parts: (
      <>
        <i className="sw-tm__abacus" />
        <i className="sw-tm__bead sw-tm__bead--a" />
        <i className="sw-tm__bead sw-tm__bead--b" />
        <i className="sw-tm__bead sw-tm__bead--c" />
      </>
    ),
  },
  blocks: {
    label: "Block snap",
    parts: (
      <>
        <i className="sw-tm__block sw-tm__block--teal" />
        <i className="sw-tm__block sw-tm__block--gold" />
        <i className="sw-tm__block-spark" />
      </>
    ),
  },
  dial: {
    label: "Dial sweep",
    parts: (
      <>
        <span className="sw-tm__dial">
          <i className="sw-tm__dial-needle" />
          <i className="sw-tm__dial-pin" />
        </span>
      </>
    ),
  },
  parcel: {
    label: "Parcel hop",
    parts: (
      <>
        <i className="sw-tm__parcel-tick sw-tm__parcel-tick--a" />
        <i className="sw-tm__parcel-tick sw-tm__parcel-tick--b" />
        <i className="sw-tm__parcel" />
      </>
    ),
  },
  playbook: {
    label: "Page flip",
    parts: (
      <>
        <i className="sw-tm__playbook" />
        <i className="sw-tm__playbook-page" />
        <i className="sw-tm__playbook-spark" />
      </>
    ),
  },
  rulebook: {
    label: "Rulebook tap",
    parts: (
      <>
        <i className="sw-tm__rulebook" />
        <i className="sw-tm__rulebook-tick" />
      </>
    ),
  },
};

function crewMeta(worker: WildworkerName): CrewMeta {
  return worker in PROOF_CREW
    ? PROOF_CREW[worker as keyof typeof PROOF_CREW]
    : SUITE_CREW[worker as keyof typeof SUITE_CREW];
}

/** Name and role for any Wild Worker, for surfaces outside this file. */
export function starwoodWorkerMeta(worker: WildworkerName): CrewMeta {
  return crewMeta(worker);
}

// The pill already says "Example"; strip the data prefix so the sentence shows once.
function exampleText(guide: StarwoodGuideContent): string {
  return guide.example.replace(/^Example:\s*/i, "");
}

/** The small trademark prop that plays with a guide's gesture. */
function TrademarkMove({ gesture }: { gesture: GuideGesture }) {
  return (
    <span className={cn("sw-tm", `sw-tm--${gesture}`)} aria-hidden="true">
      {GESTURE_MOVES[gesture].parts}
    </span>
  );
}

/**
 * The character stage. Portraits use the soft clay Pyxis Galaxy art with no
 * bubble around them, plus fireflies, sparks and the guide's own move.
 */
/** Only the dock and the calm rail pass a gesture; standard guides stay still. */
function GuideStage({
  guide,
  gesture,
  size = 84,
  className,
}: {
  guide: StarwoodGuideContent;
  gesture?: GuideGesture;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "sw-guide__stage",
        gesture && `sw-gesture sw-gesture--${gesture}`,
        className,
      )}
      aria-hidden="true"
    >
      <span className="sw-guide__firefly sw-guide__firefly--one" />
      <span className="sw-guide__firefly sw-guide__firefly--two" />
      <span className="sw-guide__spark sw-guide__spark--one" />
      <span className="sw-guide__spark sw-guide__spark--two" />
      <PyxisPortrait name={guide.worker} size={size} decorative className="sw-guide__portrait" />
      {gesture && <TrademarkMove gesture={gesture} />}
      <span className="sw-guide__ground" />
    </div>
  );
}

/** Name, role label, line in the worker's voice, and one concrete example. */
function GuideWords({ guide, meta }: { guide: StarwoodGuideContent; meta: CrewMeta }) {
  return (
    <>
      <p className="sw-guide__eyebrow">
        <Sparkles className="sw-guide__icon" aria-hidden="true" />
        <span className="sw-guide__name">{meta.name}</span>
        <span className="sw-guide__dot" aria-hidden="true">·</span>
        <span>{guide.label}</span>
      </p>
      <p className="sw-guide__line">&ldquo;{guide.line}&rdquo;</p>
      <p className="sw-guide__example">
        <span className="sw-guide__tag">Example</span>
        <span>{exampleText(guide)}</span>
      </p>
    </>
  );
}

function GuideActionLink({ action }: { action: StarwoodGuideAction }) {
  return (
    <Link to={action.to} className="sw-guide__action">
      <span>{action.label}</span>
      <ArrowRight className="size-3.5" aria-hidden="true" />
    </Link>
  );
}

/**
 * One Wild Worker guide. The character stands beside the words with no bubble.
 * Used on workspace pages, entry pages and the public site. Every guide keeps
 * its favorite trick: the prop moves, the character pops for attention, and a
 * small button replays the trick on demand.
 */
export function StarwoodGuide({
  guide,
  tone = "light",
  className,
}: {
  guide: StarwoodGuideContent;
  tone?: Tone;
  className?: string;
}) {
  const meta = crewMeta(guide.worker);
  const gesture = gestureFor(guide);
  const [pop, setPop] = useState(0);
  const move = GESTURE_MOVES[gesture];
  return (
    <aside
      className={cn("sw-guide", "sw-guide--pop", tone === "night" && "sw-guide--night", className)}
      aria-label={`${meta.name}, ${guide.label}`}
      data-worker={guide.worker}
      data-gesture={gesture}
    >
      <div key={pop} className="sw-guide__stagecol">
        <GuideStage guide={guide} gesture={gesture} />
        <span className="sw-guide__move">{move.label}</span>
      </div>
      <div className="sw-guide__copy">
        <GuideWords guide={guide} meta={meta} />
        <button
          type="button"
          className="sw-guide__replay"
          onClick={() => setPop((value) => value + 1)}
          aria-label={`Replay ${meta.name}'s ${move.label}`}
        >
          <Sparkles className="size-3" aria-hidden="true" />
          <span>Show trick</span>
        </button>
      </div>
      {guide.action && <GuideActionLink action={guide.action} />}
    </aside>
  );
}

/**
 * Calm guide rail for the owner console and backend consoles. The same guide
 * stays on duty: it pops in once when the tab or route changes, then makes its
 * own trademark move for about a second and a half every 18 seconds. The rest
 * of the time it is still. There is no rotation and no extra control to read.
 */
export function StarwoodGuideRail({
  guide,
  tone = "light",
  className,
  resetKey,
}: {
  guide: StarwoodGuideContent;
  tone?: Tone;
  className?: string;
  /** Change this when the tab or route changes to replay the pop-in. */
  resetKey?: string;
}) {
  const meta = crewMeta(guide.worker);
  const gesture = gestureFor(guide);
  return (
    <aside
      className={cn("sw-guide sw-rail", tone === "night" && "sw-guide--night", className)}
      aria-label={`${meta.name}, ${guide.label}`}
      data-worker={guide.worker}
      data-gesture={gesture ?? "none"}
    >
      <div key={`${resetKey ?? ""}:${guide.worker}:${guide.label}`} className="sw-rail__body">
        <div className="sw-rail__stagecol">
          <GuideStage guide={guide} gesture={gesture} />
          {gesture && <span className="sw-rail__move">{GESTURE_MOVES[gesture].label}</span>}
        </div>
        <div className="sw-guide__copy">
          <GuideWords guide={guide} meta={meta} />
        </div>
        {guide.action && <GuideActionLink action={guide.action} />}
      </div>
    </aside>
  );
}

/**
 * Dashboard guide dock. One Wild Worker is on duty at a time, performs its
 * own small move with a concrete example, and rotates after a short rest.
 * Hover, focus or the pause button holds the rotation; reduced-motion users
 * get a still guide and choose another with the cast buttons.
 */
export function StarwoodGuideDock({
  guides,
  className,
}: {
  guides: readonly StarwoodGuideContent[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  // Mouse and touch clicks also focus a button. Only keyboard focus should hold
  // the rotation, so pointer-initiated focus is tracked and ignored.
  const pointerFocus = useRef(false);
  const safeIndex = guides.length ? index % guides.length : 0;
  const active = guides[safeIndex];

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(query.matches);
    sync();
    if (typeof query.addEventListener === "function") {
      query.addEventListener("change", sync);
      return () => query.removeEventListener("change", sync);
    }
    query.addListener(sync);
    return () => query.removeListener(sync);
  }, []);

  useEffect(() => {
    if (paused || holding || reduceMotion || guides.length < 2) return;
    const timer = window.setTimeout(() => {
      setIndex((value) => (value + 1) % guides.length);
    }, ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [guides.length, holding, index, paused, reduceMotion]);

  if (!active) return null;

  const meta = crewMeta(active.worker);
  const activeGesture = gestureFor(active);
  const canRotate = guides.length > 1 && !reduceMotion;
  const hold = (value: boolean) => setHolding(value);
  const togglePaused = () => {
    if (paused) hold(false);
    setPaused((value) => !value);
  };
  const clearPointerFocus = () => {
    window.setTimeout(() => {
      pointerFocus.current = false;
    }, 0);
  };

  return (
    <aside
      className={cn("sw-dock", className)}
      aria-label="Wild Worker on duty"
      data-worker={active.worker}
      data-gesture={activeGesture ?? "none"}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") hold(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") hold(false);
      }}
      onPointerDown={() => {
        pointerFocus.current = true;
      }}
      onPointerUp={clearPointerFocus}
      onPointerCancel={clearPointerFocus}
      onFocusCapture={(event) => {
        if (pointerFocus.current) return;
        const target = event.target as HTMLElement;
        if (typeof target.matches === "function" && target.matches(":focus-visible")) {
          hold(true);
        }
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) hold(false);
      }}
    >
      <div key={active.worker} className="sw-dock__body">
        <div className="sw-dock__stage-col">
          <GuideStage guide={active} gesture={activeGesture} size={104} className="sw-dock__stage" />
          {activeGesture && (
            <span className="sw-dock__move">{GESTURE_MOVES[activeGesture].label}</span>
          )}
        </div>
        <div className="sw-dock__copy">
          <GuideWords guide={active} meta={meta} />
        </div>
        <div className="sw-dock__action-col">
          {active.action && <GuideActionLink action={active.action} />}
        </div>
      </div>
      <div className="sw-dock__tabs">
        <div className="sw-dock__tablist" role="group" aria-label="Choose a Wild Worker guide">
          {guides.map((guide, guideIndex) => {
            const guideMeta = crewMeta(guide.worker);
            const isActive = guideIndex === safeIndex;
            return (
              <button
                key={guide.worker}
                type="button"
                className={cn("sw-dock__tab", isActive && "is-active")}
                aria-pressed={isActive}
                aria-label={`Show ${guideMeta.name}, ${guide.label}`}
                onClick={() => setIndex(guideIndex)}
              >
                <span className="sw-dock__avatar" aria-hidden="true">
                  <PyxisPortrait name={guide.worker} size={26} decorative />
                </span>
                <span>{guideMeta.name}</span>
              </button>
            );
          })}
        </div>
        {canRotate && (
          <button
            type="button"
            className="sw-dock__pause"
            onClick={togglePaused}
            aria-label={paused ? "Play guide rotation" : "Pause guide rotation"}
            title={paused ? "Play guide rotation" : "Pause guide rotation"}
          >
            {paused ? (
              <Play className="size-3.5" aria-hidden="true" />
            ) : (
              <Pause className="size-3.5" aria-hidden="true" />
            )}
            <span>{paused ? "Play" : "Pause"}</span>
          </button>
        )}
      </div>
    </aside>
  );
}

/**
 * Route-aware guide for the workspace shell and standalone backend consoles.
 * Pass `pathname` when the shell already knows the route; otherwise the
 * current router location is used, so pages never repeat route strings.
 * Backend consoles get the calm rail guide when the data module marks the route.
 */
export function StarwoodPageGuide({
  pathname,
  tone = "light",
  className,
}: {
  pathname?: string;
  tone?: Tone;
  className?: string;
}) {
  const location = useLocation();
  const path = pathname ?? location.pathname;
  const clean = path.split("?")[0].replace(/\/+$/, "") || "/";
  const backendRail = isBackendConsolePath(clean);
  const guide = workspaceGuideFor(path);
  if (backendRail) {
    return (
      <StarwoodGuideRail
        resetKey={clean}
        guide={guide}
        tone={tone}
        className={cn("sw-page-guide", "sw-page-guide--rail", className)}
      />
    );
  }
  return (
    <StarwoodGuide
      guide={guide}
      tone={tone}
      className={cn("sw-page-guide", className)}
    />
  );
}

/** Public entry-page guide for one of the fixed public entries in PUBLIC_GUIDES. */
export function StarwoodPublicGuide({
  page,
  tone = "light",
  className,
}: {
  page: PublicGuideKey;
  tone?: Tone;
  className?: string;
}) {
  return <StarwoodGuide guide={PUBLIC_GUIDES[page]} tone={tone} className={className} />;
}
