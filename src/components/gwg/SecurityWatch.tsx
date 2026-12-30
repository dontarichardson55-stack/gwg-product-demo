import { BadgeCheck, LockKeyhole, ShieldCheck } from "lucide-react";
import { ProofCrewCharacter } from "./proofCrew";
import { SECURITY_WATCH, wildworkerMeta } from "../../data/landingGuides";

const CHIP_ICONS = [ShieldCheck, LockKeyhole, BadgeCheck] as const;

/**
 * Small landing section for Sentinel, the security watcher.
 *
 * Sentinel stays on watch so every Wildworker keeps to its task and company
 * information stays protected. A named person still reviews anything unusual.
 */
export function SecurityWatch() {
  const watch = SECURITY_WATCH;
  const meta = wildworkerMeta(watch.worker);
  return (
    <section
      id="security"
      className="gx2-band gx2-security"
      aria-labelledby="gx2-security-title"
      data-reveal
    >
      <div className="gx2-shell">
        <div className="gx2-security__panel">
          <div className="gx2-security__copy">
            <p className="gx2-sec-eyebrow">{watch.eyebrow}</p>
            <h2 id="gx2-security-title">
              {watch.title} <span>{watch.titleAccent}</span>
            </h2>
            <p className="gx2-security__line">{watch.line}</p>
            <ul className="gx2-security__chips" aria-label="How Sentinel keeps watch">
              {watch.chips.map((chip, index) => {
                const Icon = CHIP_ICONS[index] ?? ShieldCheck;
                return (
                  <li key={chip}>
                    <Icon size={15} strokeWidth={2} aria-hidden="true" />
                    {chip}
                  </li>
                );
              })}
            </ul>
          </div>
          <div
            className="gx2-security__visual"
            role="img"
            aria-label={`${meta.name}, ${meta.role.toLowerCase()}, stands on watch with a shield, a padlock and an on-task checklist.`}
          >
            <svg
              className="gx2-security__art"
              viewBox="0 0 460 300"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <radialGradient id="gx2-sec-glow" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.8" />
                  <stop offset="1" stopColor="#ffe9b0" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="136" cy="148" r="152" fill="url(#gx2-sec-glow)" />
              {/* watch rings */}
              <g fill="none" stroke="#17233d" strokeOpacity="0.16" strokeDasharray="2 8">
                <circle cx="136" cy="148" r="78" />
                <circle cx="136" cy="148" r="104" />
                <circle cx="136" cy="148" r="130" />
              </g>
              {/* stars */}
              <g fill="#17233d" fillOpacity="0.24">
                <path d="M44 54 L46 61 L53 63 L46 65 L44 72 L42 65 L35 63 L42 61 Z" />
                <path d="M236 44 L238 50 L244 52 L238 54 L236 60 L234 54 L228 52 L234 50 Z" />
                <circle cx="86" cy="38" r="2" />
                <circle cx="292" cy="34" r="2.2" />
              </g>
              {/* hills */}
              <path
                d="M0 232 C 86 212 162 234 244 240 C 326 246 392 222 460 228 L460 300 L0 300 Z"
                fill="#9bd4c6"
                fillOpacity="0.45"
              />
              <path
                d="M0 266 C 120 250 220 274 330 270 C 390 268 430 260 460 258 L460 300 L0 300 Z"
                fill="#15786f"
                fillOpacity="0.2"
              />
              {/* shield badge */}
              <g transform="translate(348 74) rotate(6)">
                <path
                  d="M0 -34 L28 -24 V2 C28 22 14 34 0 40 C-14 34 -28 22 -28 2 V-24 Z"
                  fill="#15786f"
                  stroke="#17233d"
                  strokeWidth="2.4"
                />
                <path
                  d="M-11 2 L-3 11 L13 -8"
                  fill="none"
                  stroke="#fffdf8"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              {/* on-task checklist card */}
              <g transform="translate(258 150) rotate(-4)">
                <rect
                  x="0"
                  y="0"
                  width="98"
                  height="88"
                  rx="12"
                  fill="#fffdf8"
                  stroke="#17233d"
                  strokeWidth="2.2"
                />
                <rect x="12" y="12" width="42" height="6" rx="3" fill="#17233d" fillOpacity="0.55" />
                {[34, 52, 70].map((y, row) => (
                  <g key={y}>
                    <circle cx="20" cy={y} r="6.5" fill={row < 2 ? "#15786f" : "#efbf3e"} />
                    <path
                      d={row < 2 ? `M16.5 ${y} l2.4 2.6 l4.2 -5` : `M20 ${y - 2.6} v3.4 l2.4 1.6`}
                      fill="none"
                      stroke="#fffdf8"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect x="33" y={y - 3} width={row === 2 ? 44 : 55} height="6" rx="3" fill="#17233d" fillOpacity="0.22" />
                  </g>
                ))}
              </g>
              {/* padlock */}
              <g transform="translate(378 206) rotate(6)">
                <path
                  d="M-10 -8 V-16 A10 10 0 0 1 10 -16 V-8"
                  fill="none"
                  stroke="#17233d"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <rect
                  x="-17"
                  y="-8"
                  width="34"
                  height="28"
                  rx="7"
                  fill="#efbf3e"
                  stroke="#17233d"
                  strokeWidth="2.2"
                />
                <circle cx="0" cy="5" r="4" fill="#17233d" />
                <path d="M0 8 V15" stroke="#17233d" strokeWidth="2.6" strokeLinecap="round" />
              </g>
            </svg>
            <span className="gx2-security__portrait">
              <ProofCrewCharacter name={watch.worker} size={118} decorative />
            </span>
            <span className="gx2-security__tag">
              <b>{meta.name}</b>
              <small>{watch.tag}</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
