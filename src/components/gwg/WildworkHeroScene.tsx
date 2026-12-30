import { useRef, type CSSProperties, type PointerEvent } from "react";
import { BadgeCheck, Sparkles } from "lucide-react";
import { ProofCrewCharacter, type ProofCrewName } from "./proofCrew";
import { CREW_AT_WORK } from "../../data/gwgWorkforceCharacters";

/**
 * Hero illustration for the World of Workers.
 *
 * The scene is drawn in code with our own characters from proofCrew.tsx and
 * the ten realm palettes from workerWorlds.ts. It shows ten original realm
 * worlds in orbit around one Wild Work Galaxy core, the words WORLD OF WORKERS behind
 * them, and three depth layers that move with the pointer. No third-party art
 * or photo is used.
 */

const ORBIT_DEPTHS: Readonly<Record<ProofCrewName, { depth: number; size: number }>> = {
  dub: { depth: 1.2, size: 74 },
  doer: { depth: 0.8, size: 60 },
  coach: { depth: 1.1, size: 66 },
  gapz: { depth: 0.9, size: 64 },
  stan: { depth: 1.25, size: 70 },
  proofer: { depth: 0.85, size: 58 },
  sig: { depth: 1.15, size: 62 },
  handy: { depth: 0.95, size: 64 },
  tally: { depth: 1.3, size: 72 },
  scout: { depth: 0.8, size: 60 },
};

const STARS = Array.from({ length: 44 }, (_, index) => ({
  left: `${(index * 37 + 11) % 97}%`,
  top: `${(index * 61 + 7) % 93}%`,
  size: `${1 + ((index * 7) % 3) * 0.7}px`,
  delay: `${((index * 13) % 40) / 10}s`,
  duration: `${3 + ((index * 5) % 5)}s`,
  bright: index % 5 === 0,
}));

const WORLD_NAMES = CREW_AT_WORK.map((crew) => `${crew.realm} (${crew.species})`).join(", ");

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
      aria-label={`Illustrated Wild Work Galaxy: ten original realm worlds (${WORLD_NAMES}) orbit the Wild Work Galaxy core under the words World of Workers.`}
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
        {CREW_AT_WORK.map((crew, index) => {
          const angle = ((-90 + index * 36) * Math.PI) / 180;
          const x = 50 + 37 * Math.cos(angle);
          const y = 50 + 34 * Math.sin(angle);
          const place = ORBIT_DEPTHS[crew.id];
          return (
            <div
              key={crew.id}
              className="gx2-cosmos__world"
              style={
                {
                  "--x": `${x}%`,
                  "--y": `${y}%`,
                  "--size": `${place.size}px`,
                  "--depth": place.depth,
                  "--delay": `${-index * 1.15}s`,
                  "--sky1": crew.palette.sky1,
                  "--sky2": crew.palette.sky2,
                  "--accent": crew.palette.accent,
                } as CSSProperties
              }
            >
              <div className="gx2-cosmos__world-float">
                <span className="gx2-cosmos__orb">
                  <ProofCrewCharacter name={crew.id} size={56} decorative />
                  <span className="gx2-cosmos__shine" />
                </span>
                <span className="gx2-cosmos__code" data-code={`D${String(index + 1).padStart(2, "0")}`} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="gx2-cosmos__hud gx2-cosmos__hud--map" aria-hidden="true">
        <span>
          <Sparkles size={12} strokeWidth={2} /> Wild Work Galaxy
        </span>
        <b>10 Wildworkers</b>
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
