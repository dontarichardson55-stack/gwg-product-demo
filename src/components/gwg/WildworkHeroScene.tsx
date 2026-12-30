import { useRef, type CSSProperties, type PointerEvent } from "react";
import { BadgeCheck, Sparkles } from "lucide-react";
import { ProofCrewCharacter, type WildworkerName } from "./proofCrew";
import { CREW_AT_WORK } from "../../data/gwgWorkforceCharacters";
import { SUITE_CREW_AT_WORK } from "../../data/wildworkSuite";

/**
 * Hero illustration for the World of Workers.
 *
 * The scene is drawn in code with our own characters from proofCrew.tsx and
 * the palettes from workerWorlds.ts and wildworkSuite.ts. It shows all 24
 * Wildworkers — ten realm workers and fourteen suite specialists — orbit one
 * Wild Work Galaxy core: 14 outer and 10 inner on every width, the words
 * WORLD OF WORKERS behind them, and depth layers that move with the pointer.
 * No third-party art or photo is used.
 */

const REALM_CREW = new Map(CREW_AT_WORK.map((crew) => [crew.id, crew]));
const SUITE_CREW = new Map(SUITE_CREW_AT_WORK.map((crew) => [crew.id, crew]));

/** Alternating realm and suite workers keep both wings balanced around the core. */
const HERO_ORDER: readonly WildworkerName[] = [
  "dub",
  "gauge",
  "doer",
  "compass",
  "coach",
  "forge",
  "gapz",
  "sage",
  "stan",
  "recall",
  "proofer",
  "atlas",
  "sig",
  "signal",
  "handy",
  "weaver",
  "tally",
  "sentinel",
  "scout",
  "meter",
  "verifier",
  "steward",
  "companion",
  "bridge",
];

/** Two rings on every width: 14 outer worlds and 10 inner worlds, keeping D and S codes in ascending order. */
const OUTER_RING_COUNT = 14;
const INNER_RING_COUNT = 10;

type HeroWorker = {
  id: WildworkerName;
  code: string;
  palette: { sky1: string; sky2: string; accent: string; ink: string };
};

const HERO_WORKERS: readonly HeroWorker[] = HERO_ORDER.map((id) => {
  const realm = REALM_CREW.get(id as never);
  const suite = SUITE_CREW.get(id as never);
  const crew = realm ?? suite;
  if (!crew) throw new Error(`No Wildwork hero data exists for ${id}.`);
  return {
    id,
    code: `${realm ? "D" : "S"}${String(
      (realm ? CREW_AT_WORK.findIndex((entry) => entry.id === id) : SUITE_CREW_AT_WORK.findIndex((entry) => entry.id === id)) + 1,
    ).padStart(2, "0")}`,
    palette: crew.palette,
  };
});

const STARS = Array.from({ length: 44 }, (_, index) => ({
  left: `${(index * 37 + 11) % 97}%`,
  top: `${(index * 61 + 7) % 93}%`,
  size: `${1 + ((index * 7) % 3) * 0.7}px`,
  delay: `${((index * 13) % 40) / 10}s`,
  duration: `${3 + ((index * 5) % 5)}s`,
  bright: index % 5 === 0,
}));

const WORLD_NAMES = [
  ...CREW_AT_WORK.map((crew) => `${crew.realm} (${crew.species})`),
  ...SUITE_CREW_AT_WORK.map((crew) => `${crew.name} (${crew.species})`),
].join(", ");

export function WildworkHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = sceneRef.current;
    if (!node || event.pointerType === "touch") return;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    node.style.setProperty("--cosmos-x", x.toFixed(2));
    node.style.setProperty("--cosmos-y", y.toFixed(2));
  };

  const resetTilt = () => {
    sceneRef.current?.style.setProperty("--cosmos-x", "0");
    sceneRef.current?.style.setProperty("--cosmos-y", "0");
  };

  return (
    <div
      ref={sceneRef}
      className="gx2-cosmos"
      role="img"
      aria-label={`Illustrated Wild Work Galaxy: ten realm worlds and fourteen suite specialists (${WORLD_NAMES}) orbit the Wild Work Galaxy core under the words World of Workers.`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="gx2-cosmos__space" aria-hidden="true">
        <span className="gx2-cosmos__nebula gx2-cosmos__nebula--a" />
        <span className="gx2-cosmos__nebula gx2-cosmos__nebula--b" />
        <span className="gx2-cosmos__nebula gx2-cosmos__nebula--c" />
        <div className="gx2-cosmos__stars gx2-cosmos__stars--far">
          {STARS.slice(0, 26).map((star, index) => (
            <span
              key={index}
              style={
                {
                  "--sx": star.left,
                  "--sy": star.top,
                  "--ss": star.size,
                  "--sd": star.delay,
                  "--st": star.duration,
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div className="gx2-cosmos__stars gx2-cosmos__stars--near">
          {STARS.slice(26).map((star, index) => (
            <span
              key={index}
              className={star.bright ? "is-bright" : undefined}
              style={
                {
                  "--sx": star.left,
                  "--sy": star.top,
                  "--ss": star.size,
                  "--sd": star.delay,
                  "--st": star.duration,
                } as CSSProperties
              }
            />
          ))}
        </div>
        <svg className="gx2-cosmos__orbits" viewBox="0 0 400 400" aria-hidden="true">
          <ellipse cx="200" cy="200" rx="172" ry="154" />
          <ellipse cx="200" cy="200" rx="136" ry="122" />
          <ellipse cx="200" cy="200" rx="96" ry="86" />
        </svg>
        <span className="gx2-cosmos__shoot" />
      </div>

      <div className="gx2-cosmos__wordmark">
        <span>WORLD OF</span>
        <span>WORKERS</span>
      </div>

      <div className="gx2-cosmos__layer gx2-cosmos__layer--core" aria-hidden="true">
        <div className="gx2-cosmos__core">
          <span className="gx2-cosmos__core-halo" />
          <span className="gx2-cosmos__core-ring" />
          <span className="gx2-cosmos__core-face">
            <Sparkles size={28} strokeWidth={1.7} />
          </span>
        </div>
      </div>

      <div className="gx2-cosmos__layer gx2-cosmos__layer--worlds" aria-hidden="true">
        {HERO_WORKERS.map((crew, index) => {
          // 24 Wildworkers: 14 on the outer ring and 10 on the inner ring. The
          // inner ring is staggered by half a step so the two rows breathe.
          const onOuterRing = index < OUTER_RING_COUNT;
          const ringCount = onOuterRing ? OUTER_RING_COUNT : INNER_RING_COUNT;
          const ringIndex = onOuterRing ? index : index - OUTER_RING_COUNT;
          const ringStep = onOuterRing ? 0 : 0.5;
          const ringAngle =
            ((-90 + ((ringIndex + ringStep) * 360) / ringCount) * Math.PI) / 180;
          const x = 50 + (onOuterRing ? 43 : 27) * Math.cos(ringAngle);
          const y = 50 + (onOuterRing ? 40 : 26) * Math.sin(ringAngle);
          const size = 40 + ((index * 5) % 4) * 4;
          const depth = 0.78 + ((index * 3) % 5) * 0.1;
          return (
            <div
              key={crew.id}
              className="gx2-cosmos__world"
              style={
                {
                  "--x": `${x}%`,
                  "--y": `${y}%`,
                  "--size": `${size}px`,
                  "--depth": depth,
                  "--delay": `${-index * 0.55}s`,
                  "--sky1": crew.palette.sky1,
                  "--sky2": crew.palette.sky2,
                  "--accent": crew.palette.accent,
                } as CSSProperties
              }
            >
              <div className="gx2-cosmos__world-float">
                <span className="gx2-cosmos__orb">
                  <ProofCrewCharacter name={crew.id} size={48} decorative />
                  <span className="gx2-cosmos__shine" />
                </span>
                <span className="gx2-cosmos__code" data-code={crew.code} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="gx2-cosmos__hud gx2-cosmos__hud--map" aria-hidden="true">
        <span>
          <Sparkles size={12} strokeWidth={2} /> Wild Work Galaxy
        </span>
        <b>24 Wildworkers</b>
      </div>
      <div className="gx2-cosmos__hud gx2-cosmos__hud--record" aria-hidden="true">
        <span>
          <BadgeCheck size={12} strokeWidth={2} /> Signed record
        </span>
        <b>Named reviewer</b>
        <code>WWG-7K2M</code>
      </div>
    </div>
  );
}
