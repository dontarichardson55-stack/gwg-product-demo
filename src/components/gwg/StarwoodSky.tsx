import { useId } from "react";

/**
 * The Starwood sky — the forest-galaxy motif from the Pyxis hero, drawn for
 * the platform. One ringed planet, one crescent moon, faint orbit arcs and a
 * sparse scatter of stars sit over a distant pine line. It is decorative only:
 * every platform surface that uses it keeps its own copy and controls on top.
 */

type StarwoodSkyProps = {
  tone?: "night" | "paper";
  variant?: "band" | "page";
  className?: string;
};

const starPath = (x: number, y: number, r: number) =>
  `M ${x} ${y - r} Q ${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q ${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q ${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q ${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r} Z`;

function Star({
  x,
  y,
  r,
  fill,
  opacity = 1,
}: {
  x: number;
  y: number;
  r: number;
  fill: string;
  opacity?: number;
}) {
  return <path d={starPath(x, y, r)} fill={fill} opacity={opacity} />;
}

function Pine({
  x,
  y,
  s = 1,
  fill,
  opacity = 1,
}: {
  x: number;
  y: number;
  s?: number;
  fill: string;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} opacity={opacity}>
      <path d="M0 -82 L24 -40 L12 -40 L36 0 L18 0 L46 44 L8 44 L8 70 L-8 70 L-8 44 L-46 44 L-18 0 L-36 0 L-12 -40 L-24 -40 Z" />
    </g>
  );
}

function HangingSpark({
  x,
  y,
  r = 5,
  fill = "#EFBF3E",
  opacity = 0.9,
}: {
  x: number;
  y: number;
  r?: number;
  fill?: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <Star x={x} y={y} r={r} fill={fill} />
      <circle cx={x} cy={y} r={r * 2.2} fill={fill} opacity="0.12" />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* Night sky (owner console, dashboard canopy)                                */
/* -------------------------------------------------------------------------- */

function NightBand({ uid }: { uid: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow-a`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3E8470" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#3E8470" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-glow-b`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EFBF3E" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#EFBF3E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-planet`} cx="34%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#78B69C" />
          <stop offset="46%" stopColor="#3E8470" />
          <stop offset="100%" stopColor="#1B4B45" />
        </radialGradient>
      </defs>

      <ellipse cx="1120" cy="170" rx="460" ry="250" fill={`url(#${uid}-glow-a)`} />
      <ellipse cx="1320" cy="70" rx="300" ry="200" fill={`url(#${uid}-glow-b)`} />

      {/* Orbit arcs around the planet */}
      <g fill="none" strokeLinecap="round">
        <ellipse cx="1200" cy="150" rx="308" ry="102" transform="rotate(-17 1200 150)" stroke="#EFBF3E" strokeOpacity="0.2" />
        <ellipse cx="1200" cy="150" rx="404" ry="144" transform="rotate(-17 1200 150)" stroke="#A8D6C0" strokeOpacity="0.13" strokeDasharray="2 9" />
        <path d="M 560 338 C 760 250 900 300 1090 218" stroke="#EFBF3E" strokeOpacity="0.16" strokeDasharray="1 8" />
        <path d="M 760 56 C 840 20 930 14 1010 26" stroke="#A8D6C0" strokeOpacity="0.18" strokeDasharray="1 7" />
      </g>

      {/* Ringed planet */}
      <g transform="translate(1200 150)">
        <g transform="rotate(-17)">
          <ellipse rx="142" ry="30" fill="none" stroke="#C99A45" strokeWidth="7" strokeOpacity="0.5" />
          <ellipse rx="168" ry="38" fill="none" stroke="#EFBF3E" strokeWidth="2" strokeOpacity="0.35" />
          <circle r="62" fill={`url(#${uid}-planet)`} />
          <path d="M -55 -18 C -28 -38 28 -42 54 -22 C 24 -30 -20 -28 -46 -12 Z" fill="#B2DAC0" opacity="0.24" />
          <path d="M -58 12 C -26 34 24 38 58 16 C 30 24 -22 22 -50 4 Z" fill="#143C39" opacity="0.36" />
          <circle cx="-20" cy="-22" r="9" fill="#CDE7D7" opacity="0.5" />
          <circle cx="24" cy="18" r="6" fill="#0F3336" opacity="0.3" />
          <path d="M -142 0 A 142 30 0 0 0 142 0" fill="none" stroke="#F2C85A" strokeWidth="8" strokeLinecap="round" />
          <path d="M -124 0 A 124 24 0 0 0 124 0" fill="none" stroke="#8A6410" strokeWidth="2" strokeOpacity="0.5" />
        </g>
        <Star x={-88} y={-72} r={7} fill="#FFF3CF" opacity={0.85} />
      </g>

      {/* Crescent moon */}
      <g transform="translate(952 64)">
        <circle r="38" fill="#F1D58B" opacity="0.1" />
        <path d="M 20 -30 A 34 34 0 1 0 20 30 A 27 27 0 1 1 20 -30 Z" fill="#F6E9C8" />
        <circle cx="28" cy="-8" r="2.4" fill="#EFBF3E" opacity="0.8" />
      </g>

      {/* Sparse stars */}
      <g>
        <Star x={690} y={48} r={4.5} fill="#F6E9C8" opacity={0.65} />
        <Star x={778} y={112} r={3.5} fill="#EFBF3E" opacity={0.7} />
        <Star x={874} y={36} r={5.5} fill="#EFBF3E" opacity={0.82} />
        <Star x={1042} y={128} r={3} fill="#F6E9C8" opacity={0.6} />
        <Star x={1322} y={286} r={6} fill="#EFBF3E" opacity={0.85} />
        <Star x={1404} y={54} r={4} fill="#FFF3CF" opacity={0.78} />
        <Star x={612} y={132} r={3} fill="#A8D6C0" opacity={0.6} />
        <Star x={1110} y={42} r={3.2} fill="#F6E9C8" opacity={0.55} />
        <circle cx="732" cy="182" r="1.8" fill="#F6E9C8" opacity="0.5" />
        <circle cx="1012" cy="200" r="1.6" fill="#EFBF3E" opacity="0.65" />
        <circle cx="1270" cy="60" r="1.8" fill="#FFF3CF" opacity="0.55" />
        <circle cx="1390" cy="184" r="1.6" fill="#A8D6C0" opacity="0.5" />
        <circle cx="836" cy="258" r="1.7" fill="#F6E9C8" opacity="0.45" />
        <circle cx="1210" cy="330" r="1.8" fill="#EFBF3E" opacity="0.5" />
      </g>

      {/* Distant pine line */}
      <path d="M 880 420 C 990 386 1110 398 1210 374 C 1300 352 1380 356 1440 336 L 1440 420 Z" fill="#0A2123" opacity="0.5" />
      <g>
        <Pine x={1052} y={398} s={0.62} fill="#081C1E" opacity={0.7} />
        <Pine x={1126} y={408} s={0.78} fill="#081C1E" opacity={0.78} />
        <Pine x={1220} y={396} s={0.56} fill="#071A1C" opacity={0.7} />
        <Pine x={1308} y={390} s={0.82} fill="#071A1C" opacity={0.8} />
        <Pine x={1402} y={372} s={0.68} fill="#06181A" opacity={0.82} />
      </g>
      <HangingSpark x={1178} y={334} r={3.4} fill="#EFBF3E" opacity={0.75} />
      <HangingSpark x={1342} y={322} r={2.8} fill="#EFBF3E" opacity={0.65} />
    </>
  );
}

function NightPage({ uid }: { uid: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow-a`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2F6F61" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#2F6F61" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-glow-b`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EFBF3E" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#EFBF3E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-glow-c`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8C7AC8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#8C7AC8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-planet`} cx="34%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#78B69C" />
          <stop offset="46%" stopColor="#3E8470" />
          <stop offset="100%" stopColor="#1B4B45" />
        </radialGradient>
        <mask id={`${uid}-moon`}>
          <rect x="-60" y="-60" width="120" height="120" fill="white" />
          <circle cx="16" cy="-8" r="36" fill="black" />
        </mask>
      </defs>

      <ellipse cx="1100" cy="230" rx="580" ry="380" fill={`url(#${uid}-glow-a)`} />
      <ellipse cx="1320" cy="90" rx="360" ry="280" fill={`url(#${uid}-glow-b)`} />
      <ellipse cx="240" cy="120" rx="320" ry="220" fill={`url(#${uid}-glow-c)`} />

      <g fill="none" strokeLinecap="round">
        <ellipse cx="1170" cy="214" rx="372" ry="126" transform="rotate(-18 1170 214)" stroke="#EFBF3E" strokeOpacity="0.2" />
        <ellipse cx="1170" cy="214" rx="482" ry="174" transform="rotate(-18 1170 214)" stroke="#A8D6C0" strokeOpacity="0.12" strokeDasharray="2 11" />
        <path d="M 360 470 C 590 330 800 400 1040 260" stroke="#EFBF3E" strokeOpacity="0.15" strokeDasharray="1 10" />
        <path d="M 690 86 C 790 32 918 22 1022 44" stroke="#A8D6C0" strokeOpacity="0.18" strokeDasharray="1 8" />
      </g>

      <g transform="translate(1170 214)">
        <g transform="rotate(-18)">
          <ellipse rx="184" ry="40" fill="none" stroke="#C99A45" strokeWidth="9" strokeOpacity="0.5" />
          <ellipse rx="218" ry="50" fill="none" stroke="#EFBF3E" strokeWidth="2.5" strokeOpacity="0.34" />
          <circle r="82" fill={`url(#${uid}-planet)`} />
          <path d="M -72 -24 C -38 -50 38 -54 72 -28 C 30 -40 -28 -38 -60 -16 Z" fill="#B2DAC0" opacity="0.24" />
          <path d="M -76 16 C -34 46 32 50 76 20 C 38 32 -30 28 -64 4 Z" fill="#143C39" opacity="0.36" />
          <circle cx="-26" cy="-30" r="12" fill="#CDE7D7" opacity="0.48" />
          <circle cx="32" cy="24" r="8" fill="#0F3336" opacity="0.3" />
          <path d="M -184 0 A 184 40 0 0 0 184 0" fill="none" stroke="#F2C85A" strokeWidth="10" strokeLinecap="round" />
          <path d="M -160 0 A 160 32 0 0 0 160 0" fill="none" stroke="#8A6410" strokeWidth="2.5" strokeOpacity="0.5" />
        </g>
        <Star x={-112} y={-96} r={9} fill="#FFF3CF" opacity={0.86} />
      </g>

      <g transform="translate(872 116)">
        <circle r="54" fill="#F1D58B" opacity="0.1" />
        <g mask={`url(#${uid}-moon)`}>
          <circle r="48" fill="#F6E9C8" />
        </g>
        <circle cx="38" cy="-10" r="3" fill="#EFBF3E" opacity="0.85" />
      </g>

      <g>
        <Star x={520} y={86} r={6} fill="#F6E9C8" opacity={0.62} />
        <Star x={654} y={176} r={4} fill="#EFBF3E" opacity={0.68} />
        <Star x={746} y={54} r={6.5} fill="#EFBF3E" opacity={0.8} />
        <Star x={1022} y={76} r={4} fill="#FFF3CF" opacity={0.72} />
        <Star x={1348} y={448} r={7} fill="#EFBF3E" opacity={0.82} />
        <Star x={422} y={220} r={4} fill="#A8D6C0" opacity={0.6} />
        <Star x={1382} y={104} r={5} fill="#FFF3CF" opacity={0.72} />
        <circle cx="604" cy="286" r="2" fill="#F6E9C8" opacity="0.5" />
        <circle cx="936" cy="256" r="2" fill="#EFBF3E" opacity="0.6" />
        <circle cx="1288" cy="72" r="2.2" fill="#FFF3CF" opacity="0.55" />
        <circle cx="1430" cy="292" r="2" fill="#A8D6C0" opacity="0.5" />
        <circle cx="336" cy="96" r="1.8" fill="#F6E9C8" opacity="0.42" />
        <circle cx="1142" cy="486" r="2" fill="#EFBF3E" opacity="0.5" />
        <circle cx="682" cy="360" r="1.8" fill="#A8D6C0" opacity="0.4" />
      </g>

      {/* Forest horizon with the dimension door between the roots */}
      <path d="M 0 760 C 140 710 290 730 420 706 C 590 674 740 742 900 716 C 1080 690 1240 726 1440 668 L 1440 900 L 0 900 Z" fill="#0A2224" opacity="0.68" />
      <path d="M 0 806 C 210 770 380 800 560 774 C 760 746 930 792 1120 762 C 1270 740 1360 756 1440 738 L 1440 900 L 0 900 Z" fill="#081D1F" opacity="0.75" />
      <g>
        <Pine x={124} y={790} s={0.86} fill="#071A1C" opacity={0.82} />
        <Pine x={212} y={770} s={1.05} fill="#071A1C" opacity={0.86} />
        <Pine x={314} y={786} s={0.72} fill="#081C1E" opacity={0.78} />
        <Pine x={430} y={750} s={0.58} fill="#081C1E" opacity={0.62} />
        <Pine x={1010} y={758} s={0.66} fill="#081C1E" opacity={0.68} />
        <Pine x={1274} y={748} s={0.88} fill="#071A1C" opacity={0.82} />
        <Pine x={1368} y={730} s={1.08} fill="#071A1C" opacity={0.86} />
      </g>
      <g transform="translate(356 786)">
        <ellipse cx="0" cy="24" rx="58" ry="16" fill="#EFBF3E" opacity="0.16" />
        <path d="M -22 34 L -22 -10 C -22 -36 22 -36 22 -10 L 22 34 Z" fill="#143C39" stroke="#EFBF3E" strokeOpacity="0.55" strokeWidth="2" />
        <path d="M -13 34 L -13 -8 C -13 -25 13 -25 13 -8 L 13 34 Z" fill="#F0C65C" opacity="0.7" />
        <path d="M 0 34 L 0 -18" stroke="#8A6410" strokeWidth="1.4" opacity="0.65" />
        <circle cx="0" cy="4" r="2.4" fill="#FFF3CF" />
      </g>
      <HangingSpark x={1188} y={668} r={4} fill="#EFBF3E" opacity={0.72} />
      <HangingSpark x={252} y={706} r={3.4} fill="#EFBF3E" opacity={0.68} />
      <HangingSpark x={704} y={682} r={3} fill="#F6E9C8" opacity={0.55} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Paper sky (sign-in, verification, light workspace)                         */
/* -------------------------------------------------------------------------- */

function PaperPage({ uid }: { uid: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow-a`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#15786F" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#15786F" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-glow-b`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EFBF3E" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#EFBF3E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-planet`} cx="34%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#B2DAC0" />
          <stop offset="48%" stopColor="#78B69C" />
          <stop offset="100%" stopColor="#3E8470" />
        </radialGradient>
        <mask id={`${uid}-moon`}>
          <rect x="-60" y="-60" width="120" height="120" fill="white" />
          <circle cx="15" cy="-8" r="33" fill="black" />
        </mask>
      </defs>

      <ellipse cx="1180" cy="150" rx="470" ry="340" fill={`url(#${uid}-glow-b)`} />
      <ellipse cx="150" cy="130" rx="420" ry="300" fill={`url(#${uid}-glow-a)`} />
      <ellipse cx="720" cy="860" rx="540" ry="240" fill={`url(#${uid}-glow-a)`} opacity="0.55" />

      <g fill="none" strokeLinecap="round">
        <ellipse cx="1176" cy="168" rx="318" ry="106" transform="rotate(-17 1176 168)" stroke="#15786F" strokeOpacity="0.16" />
        <ellipse cx="1176" cy="168" rx="414" ry="150" transform="rotate(-17 1176 168)" stroke="#B9822B" strokeOpacity="0.24" strokeDasharray="2 10" />
        <path d="M 452 442 C 650 310 854 374 1070 240" stroke="#B9822B" strokeOpacity="0.22" strokeDasharray="1 9" />
        <path d="M 690 94 C 792 38 916 30 1016 52" stroke="#15786F" strokeOpacity="0.22" strokeDasharray="1 7" />
        <path d="M 86 560 C 252 520 356 578 500 548" stroke="#15786F" strokeOpacity="0.13" strokeDasharray="1 8" />
      </g>

      <g transform="translate(1176 168)">
        <g transform="rotate(-17)">
          <ellipse rx="160" ry="35" fill="none" stroke="#D9A441" strokeWidth="6" strokeOpacity="0.55" />
          <ellipse rx="190" ry="44" fill="none" stroke="#B9822B" strokeWidth="2" strokeOpacity="0.3" />
          <circle r="70" fill={`url(#${uid}-planet)`} opacity="0.9" />
          <path d="M -62 -20 C -32 -44 32 -48 62 -24 C 26 -36 -24 -34 -52 -14 Z" fill="#FFFDF8" opacity="0.32" />
          <path d="M -64 14 C -28 40 28 44 64 18 C 32 28 -26 24 -54 4 Z" fill="#1B4B45" opacity="0.2" />
          <circle cx="-22" cy="-26" r="10" fill="#FFFDF8" opacity="0.45" />
          <path d="M -160 0 A 160 35 0 0 0 160 0" fill="none" stroke="#B9822B" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.75" />
        </g>
        <Star x={-94} y={-80} r={7.5} fill="#EFBF3E" opacity={0.85} />
      </g>

      <g transform="translate(236 138)">
        <circle r="46" fill="#EFBF3E" opacity="0.12" />
        <g mask={`url(#${uid}-moon)`}>
          <circle r="41" fill="#EFBF3E" opacity="0.9" />
        </g>
        <Star x={46} y={-28} r={5} fill="#B9822B" opacity={0.75} />
      </g>

      <g>
        <Star x={534} y={74} r={5} fill="#B9822B" opacity={0.55} />
        <Star x={642} y={168} r={3.5} fill="#15786F" opacity={0.45} />
        <Star x={780} y={48} r={6} fill="#EFBF3E" opacity={0.75} />
        <Star x={1016} y={96} r={3.6} fill="#B9822B" opacity={0.58} />
        <Star x={1376} y={386} r={6} fill="#EFBF3E" opacity={0.72} />
        <Star x={420} y={252} r={3.4} fill="#15786F" opacity={0.42} />
        <Star x={1394} y={84} r={4.4} fill="#EFBF3E" opacity={0.68} />
        <Star x={92} y={362} r={4} fill="#15786F" opacity={0.36} />
        <circle cx="624" cy="286" r="1.8" fill="#B9822B" opacity="0.42" />
        <circle cx="938" cy="246" r="1.8" fill="#15786F" opacity="0.4" />
        <circle cx="1320" cy="66" r="2" fill="#B9822B" opacity="0.42" />
        <circle cx="728" cy="392" r="1.6" fill="#15786F" opacity="0.32" />
        <circle cx="146" cy="286" r="1.8" fill="#B9822B" opacity="0.38" />
      </g>

      {/* Soft pine and fern line at the foot of the page */}
      <path d="M 0 828 C 180 786 330 812 510 784 C 700 754 870 810 1060 780 C 1230 752 1340 782 1440 756 L 1440 900 L 0 900 Z" fill="#DCEDE4" opacity="0.55" />
      <g opacity="0.5">
        <Pine x={86} y={826} s={0.7} fill="#9CC4B2" />
        <Pine x={152} y={806} s={0.88} fill="#8FB9A6" />
        <Pine x={222} y={822} s={0.6} fill="#A8CCBB" />
        <Pine x={1318} y={806} s={0.82} fill="#9CC4B2" />
        <Pine x={1386} y={792} s={0.98} fill="#8FB9A6" />
        <Pine x={1250} y={822} s={0.58} fill="#A8CCBB" />
      </g>
      <g fill="none" stroke="#5E9F88" strokeLinecap="round" strokeOpacity="0.26">
        <path d="M 22 900 C 36 850 48 806 86 772" strokeWidth="2.2" />
        <path d="M 48 832 C 70 816 88 810 110 812" strokeWidth="1.6" />
        <path d="M 40 862 C 62 846 82 842 102 846" strokeWidth="1.6" />
        <path d="M 1418 900 C 1404 852 1392 808 1354 774" strokeWidth="2.2" />
        <path d="M 1392 834 C 1370 818 1352 812 1330 814" strokeWidth="1.6" />
        <path d="M 1400 862 C 1378 846 1358 842 1338 846" strokeWidth="1.6" />
      </g>
      <g opacity="0.55">
        <circle cx="88" cy="760" r="4.6" fill="#F6D77A" />
        <circle cx="88" cy="760" r="1.8" fill="#B9822B" />
        <circle cx="1354" cy="762" r="4.6" fill="#F6D77A" />
        <circle cx="1354" cy="762" r="1.8" fill="#B9822B" />
      </g>
      <HangingSpark x={1130} y={672} r={3.4} fill="#EFBF3E" opacity={0.6} />
      <HangingSpark x={286} y={650} r={3} fill="#B9822B" opacity={0.5} />
    </>
  );
}

export function StarwoodSky({
  tone = "paper",
  variant = "page",
  className,
}: StarwoodSkyProps) {
  const rawId = useId();
  const uid = `sw${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const night = tone === "night";
  const band = variant === "band";
  return (
    <svg
      className={className}
      viewBox={band ? "0 0 1440 420" : "0 0 1440 900"}
      preserveAspectRatio={band ? "xMaxYMid slice" : night ? "xMaxYMin slice" : "xMaxYMin slice"}
      aria-hidden="true"
      focusable="false"
    >
      {night ? (
        band ? <NightBand uid={uid} /> : <NightPage uid={uid} />
      ) : (
        <PaperPage uid={uid} />
      )}
    </svg>
  );
}

export default StarwoodSky;
