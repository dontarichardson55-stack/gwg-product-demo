import { WorkerPuck } from "./LandingGuides";
import { HERO_CREW } from "../../data/landingGuides";

/** Size and spot for each hero puck, in the same order as `HERO_CREW`. */
const HERO_PUCKS = [
  { className: "gx2-hb-worker--a", size: 44 },
  { className: "gx2-hb-worker--b", size: 40 },
  { className: "gx2-hb-worker--c", size: 42 },
] as const;

/**
 * Soft world-and-galaxy art behind the hero introduction.
 *
 * It sits behind the headline, lead and crew card as a pale backdrop so the
 * intro stays easy to read. Three Wild Worker faces sit low on the right, next
 * to the hills and the little boat, and all copy counts stay the same because
 * every mark here is decorative.
 */
export function HeroBackdrop() {
  return (
    <>
    <div className="gx2-hero__backdrop" aria-hidden="true">
      <svg
        className="gx2-hero__backdrop-art"
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMaxYMax slice"
        focusable="false"
      >
        <defs>
          <linearGradient id="gx2-hb-sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="0.52" stopColor="#eaf6f0" />
            <stop offset="1" stopColor="#cfe9e3" />
          </linearGradient>
          <radialGradient id="gx2-hb-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ffe9b0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gx2-hb-hill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fd0c2" />
            <stop offset="1" stopColor="#c9e7de" />
          </linearGradient>
        </defs>

        <rect width="1440" height="560" fill="url(#gx2-hb-sky)" />
        <circle cx="1160" cy="120" r="240" fill="url(#gx2-hb-glow)" />

        {/* dotted galaxy orbits */}
        <g fill="none" stroke="#17233d" strokeOpacity="0.16" strokeDasharray="2 9">
          <ellipse cx="1040" cy="268" rx="368" ry="182" />
          <ellipse cx="1040" cy="268" rx="252" ry="124" />
          <circle cx="1040" cy="268" r="72" />
        </g>

        {/* stars */}
        <g fill="#17233d" fillOpacity="0.24">
          <path d="M704 78 L706 86 L714 88 L706 90 L704 98 L702 90 L694 88 L702 86 Z" />
          <path d="M852 58 L854 65 L861 67 L854 69 L852 76 L850 69 L843 67 L850 65 Z" />
          <path d="M948 112 L950 119 L957 121 L950 123 L948 130 L946 123 L939 121 L946 119 Z" />
          <path d="M1244 60 L1246 67 L1253 69 L1246 71 L1244 78 L1242 71 L1235 69 L1242 67 Z" />
          <path d="M1352 158 L1354 164 L1360 166 L1354 168 L1352 174 L1350 168 L1344 166 L1350 164 Z" />
          <path d="M1010 42 L1012 47 L1017 49 L1012 51 L1010 56 L1008 51 L1003 49 L1008 47 Z" />
        </g>
        <g fill="#b9871c" fillOpacity="0.5">
          <circle cx="778" cy="142" r="2.4" />
          <circle cx="900" cy="84" r="2" />
          <circle cx="1120" cy="52" r="2.4" />
          <circle cx="1302" cy="104" r="2" />
          <circle cx="1402" cy="62" r="2.4" />
          <circle cx="986" cy="156" r="1.8" />
        </g>

        {/* ringed planet and crescent moon */}
        <g transform="translate(1244 136) rotate(-18)">
          <ellipse cx="0" cy="0" rx="68" ry="19" fill="none" stroke="#15786f" strokeOpacity="0.45" strokeWidth="5" />
          <circle r="36" fill="#efbf3e" />
          <circle cx="-12" cy="-9" r="4.6" fill="#17233d" fillOpacity="0.5" />
          <circle cx="11" cy="8" r="6.4" fill="#17233d" fillOpacity="0.32" />
          <circle cx="-3" cy="15" r="3" fill="#17233d" fillOpacity="0.28" />
        </g>
        <path
          d="M1338 200 A32 32 0 1 0 1368 252 A25 25 0 1 1 1338 200 Z"
          fill="#fffdf6"
          fillOpacity="0.9"
          stroke="#17233d"
          strokeOpacity="0.22"
        />

        {/* clouds */}
        <g fill="#fffdf8" fillOpacity="0.85">
          <ellipse cx="872" cy="122" rx="62" ry="19" />
          <ellipse cx="902" cy="104" rx="40" ry="16" />
          <ellipse cx="838" cy="110" rx="30" ry="12" />
          <ellipse cx="1186" cy="84" rx="48" ry="14" />
          <ellipse cx="1210" cy="72" rx="30" ry="11" />
        </g>

        {/* rolling hills */}
        <path
          d="M0 416 C 180 380 340 396 520 424 C 720 455 860 402 1060 392 C 1220 384 1340 404 1440 420 L1440 560 L0 560 Z"
          fill="#d8ece5"
        />
        <path
          d="M0 470 C 220 434 420 472 640 482 C 860 492 1040 434 1240 448 C 1320 454 1390 464 1440 472 L1440 560 L0 560 Z"
          fill="url(#gx2-hb-hill)"
          fillOpacity="0.72"
        />
        <path
          d="M0 516 C 260 496 470 536 760 520 C 1010 506 1220 512 1440 500 L1440 560 L0 560 Z"
          fill="#15786f"
          fillOpacity="0.24"
        />

        {/* winding path to the village */}
        <path
          d="M1412 560 C 1300 538 1122 536 1044 510 C 984 490 1042 476 1120 470 C 1216 462 1284 450 1352 426"
          fill="none"
          stroke="#fffdf8"
          strokeOpacity="0.72"
          strokeWidth="20"
          strokeLinecap="round"
        />

        {/* small trees */}
        <g>
          <rect x="116" y="462" width="5" height="22" rx="2" fill="#8a5a1e" fillOpacity="0.55" />
          <circle cx="118" cy="452" r="17" fill="#15786f" fillOpacity="0.34" />
          <circle cx="132" cy="458" r="12" fill="#15786f" fillOpacity="0.28" />
          <rect x="152" y="470" width="4" height="16" rx="2" fill="#8a5a1e" fillOpacity="0.5" />
          <circle cx="154" cy="462" r="12" fill="#15786f" fillOpacity="0.3" />
          <rect x="1076" y="430" width="5" height="20" rx="2" fill="#8a5a1e" fillOpacity="0.5" />
          <circle cx="1078" cy="420" r="15" fill="#15786f" fillOpacity="0.34" />
          <rect x="1102" y="438" width="4" height="16" rx="2" fill="#8a5a1e" fillOpacity="0.45" />
          <circle cx="1104" cy="430" r="11" fill="#15786f" fillOpacity="0.28" />
        </g>

        {/* tiny sailboat */}
        <g transform="translate(932 486)">
          <path d="M0 12 H44 L36 25 H8 Z" fill="#17233d" fillOpacity="0.45" />
          <path d="M22 0 V38 M22 3 C34 9 40 17 42 23 H22 Z" fill="#fffdf8" fillOpacity="0.92" />
          <path d="M22 7 V23 H8 C10 15 15 9 22 7 Z" fill="#efbf3e" fillOpacity="0.82" />
        </g>
      </svg>
      <span className="gx2-hero__backdrop-veil" />
    </div>
    {HERO_CREW.map((id, index) => {
      const puck = HERO_PUCKS[index % HERO_PUCKS.length]!;
      return (
        <span key={id} className={`gx2-hb-worker ${puck.className}`} aria-hidden="true">
          <WorkerPuck id={id} size={puck.size} />
        </span>
      );
    })}
    </>
  );
}
