import { useId, type ReactElement } from "react";
import { cn } from "../../lib/utils";
import {
  PROOF_CREW,
  SUITE_CREW,
  type WildworkerName,
} from "./proofCrew";

/**
 * Pyxis Galaxy characters — the public face of the Wild Workers.
 *
 * Every Wild Worker is a soft, toy-like creature: a rounded amorphous body
 * with a light-to-shade gradient, a glossy highlight, big expressive eyes and
 * one bold silhouette feature (horns, tufts, antennae, fins, tails, ears).
 * Some read as animals, some as friendly monsters, and several mix both with
 * a human touch (caps, ties, spectacles, headsets). The art is original vector
 * work with no background bubble: each character stands on its own with a
 * soft ground shadow, in a 120 x 120 box that reads down to 24px.
 */

const EDGE = "#33284f";
const EYE = "#231d33";

type ArtProps = { u: string };

const gid = (u: string, n: string) => `${u}-${n}`;

function Grad({
  id,
  light,
  base,
  deep,
}: {
  id: string;
  light: string;
  base: string;
  deep: string;
}) {
  return (
    <radialGradient id={id} cx="0.32" cy="0.2" r="0.94">
      <stop offset="0" stopColor={light} />
      <stop offset="0.56" stopColor={base} />
      <stop offset="1" stopColor={deep} />
    </radialGradient>
  );
}

function Shadow({
  cx = 60,
  cy = 111,
  rx = 29,
  ry = 5.2,
}: {
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
}) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#2a2440" opacity="0.16" />;
}

function Spec({
  cx,
  cy,
  rx,
  ry,
  rot = -24,
  o = 0.5,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rot?: number;
  o?: number;
}) {
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry}
      transform={`rotate(${rot} ${cx} ${cy})`}
      fill="#ffffff"
      opacity={o}
    />
  );
}

function Blush({
  x,
  y,
  rx = 7,
  ry = 4.4,
  color = "#F58E86",
  o = 0.5,
}: {
  x: number;
  y: number;
  rx?: number;
  ry?: number;
  color?: string;
  o?: number;
}) {
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={color} opacity={o} />;
}

function DotEye({
  x,
  y,
  rx = 4.9,
  ry = 6.3,
  color = EYE,
}: {
  x: number;
  y: number;
  rx?: number;
  ry?: number;
  color?: string;
}) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={color} />
      <circle cx={x - rx * 0.3} cy={y - ry * 0.36} r={ry * 0.34} fill="#ffffff" />
      <circle cx={x + rx * 0.32} cy={y + ry * 0.3} r={ry * 0.16} fill="#ffffff" opacity="0.8" />
    </g>
  );
}

function BigEye({
  x,
  y,
  r = 8,
  iris = "#3B2B5A",
}: {
  x: number;
  y: number;
  r?: number;
  iris?: string;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#FFFDF8" />
      <circle cx={x} cy={y + r * 0.05} r={r * 0.63} fill={iris} />
      <circle cx={x} cy={y + r * 0.08} r={r * 0.38} fill="#1E1830" />
      <circle cx={x - r * 0.28} cy={y - r * 0.3} r={r * 0.24} fill="#ffffff" />
      <circle cx={x + r * 0.32} cy={y + r * 0.28} r={r * 0.12} fill="#ffffff" opacity="0.85" />
      <circle cx={x} cy={y} r={r} fill="none" stroke={EDGE} strokeWidth={r * 0.26} />
    </g>
  );
}

function Star({
  x,
  y,
  r = 6,
  fill = "#EFBF3E",
}: {
  x: number;
  y: number;
  r?: number;
  fill?: string;
}) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.46 : r;
    return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`;
  }).join(" ");
  return <polygon points={points} fill={fill} stroke={EDGE} strokeWidth="1.4" strokeLinejoin="round" />;
}

/* --------------------------------------------------------------------------
   Department workers (realm crew)
   -------------------------------------------------------------------------- */

/** Tutor — honey owl sprite: ear tufts, round spectacles, lesson card. */
function TutorArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#FFF0C4" base="#F2BE5E" deep="#C8872F" />
      </defs>
      <Shadow />
      {/* ear tufts */}
      <path d="M37 40 C32 30 29 21 28 13 C37 17 46 24 52 33 Z" fill="#E7A63E" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M83 40 C88 30 91 21 92 13 C83 17 74 24 68 33 Z" fill="#E7A63E" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      {/* body */}
      <path d="M60 34 C84 34 100 56 98 82 C96 101 81 111 60 111 C39 111 24 101 22 82 C20 56 36 34 60 34 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={41} cy={54} rx={7} ry={13} rot={-26} o={0.4} />
      <ellipse cx="60" cy="88" rx="25" ry="21" fill="#FFF4DB" opacity="0.95" />
      <path d="M50 84 q10 8 20 0 M48 94 q12 8 24 0" fill="none" stroke="#E8C98A" strokeWidth="2" strokeLinecap="round" />
      {/* wing arms */}
      <path d="M88 78 C99 75 105 67 104 55 C97 62 91 67 84 69 Z" fill="#DD9B3E" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M32 78 C21 84 18 98 27 106 C31 97 34 88 38 81 Z" fill="#DD9B3E" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      {/* face discs + spectacles */}
      <circle cx="46" cy="60" r="17" fill="#FFF8E8" />
      <circle cx="74" cy="60" r="17" fill="#FFF8E8" />
      <BigEye x={46} y={60} r={8.2} iris="#8A5300" />
      <BigEye x={74} y={60} r={8.2} iris="#8A5300" />
      <circle cx="46" cy="60" r="12.6" fill="none" stroke="#B8791F" strokeWidth="2.6" />
      <circle cx="74" cy="60" r="12.6" fill="none" stroke="#B8791F" strokeWidth="2.6" />
      <path d="M58.6 60 H61.4" stroke="#B8791F" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M60 64 L54.8 72 Q60 76.4 65.2 72 Z" fill="#E88F2E" stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
      <Blush x={33} y={74} rx={6} ry={3.8} color="#F08A5C" o={0.5} />
      <Blush x={87} y={74} rx={6} ry={3.8} color="#F08A5C" o={0.5} />
      {/* lesson card */}
      <g transform="rotate(10 100 48)">
        <rect x="88" y="34" width="27" height="30" rx="6" fill="#26A69A" stroke={EDGE} strokeWidth="2.2" />
        <rect x="92" y="39" width="19" height="8" rx="3" fill="#D7F5EF" />
        <circle cx="96" cy="54" r="2.6" fill="#F8D879" />
        <path d="M101 53 H109 M101 58 H107" stroke="#D7F5EF" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* feet */}
      <ellipse cx="48" cy="110" rx="9" ry="4.4" fill="#E8A23C" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="72" cy="110" rx="9" ry="4.4" fill="#E8A23C" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Harbor — lavender cloud puff: scalloped fluff, sprout, welcome flag. */
function HarborArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#F1E9FF" base="#B79CF5" deep="#7656D6" />
      </defs>
      <Shadow />
      {/* sprout */}
      <path d="M60 35 C59 26 61 20 65 15" fill="none" stroke="#3D8B6E" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M62 20 C54 13 46 17 46 24 C53 27 59 24 62 20 Z" fill="#6DBB93" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M64 18 C72 11 80 15 80 22 C73 25 67 22 64 18 Z" fill="#4FA381" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      {/* flag arm */}
      <path d="M93 70 C99 62 101 54 101 46" fill="none" stroke="#A88BE0" strokeWidth="10" strokeLinecap="round" />
      <path d="M102 46 L111 16" stroke="#8A6A4A" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M111 18 C122 20 126 27 119 31 C126 35 121 42 110 38 Z" fill="#EFBF3E" stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
      {/* cloud body */}
      <path d="M60 31 C72 27 83 35 84 46 C99 48 109 62 105 77 C103 94 89 106 73 107 C65 113 49 113 41 108 C24 105 12 93 14 77 C14 62 24 51 36 48 C38 38 48 29 60 31 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={40} cy={56} rx={9} ry={14} rot={-28} o={0.42} />
      <ellipse cx="60" cy="86" rx="24" ry="19" fill="#E9DEFF" opacity="0.72" />
      {/* left arm wave */}
      <path d="M26 74 C18 70 13 62 13 54" fill="none" stroke="#A88BE0" strokeWidth="9.5" strokeLinecap="round" />
      <circle cx="13" cy="52" r="5.8" fill="#C6B2F4" stroke={EDGE} strokeWidth="2" />
      {/* face */}
      <DotEye x={47} y={70} rx={5.4} ry={6.8} />
      <DotEye x={73} y={70} rx={5.4} ry={6.8} />
      <Blush x={34} y={80} rx={7.4} ry={4.4} color="#F58EB8" o={0.6} />
      <Blush x={86} y={80} rx={7.4} ry={4.4} color="#F58EB8" o={0.6} />
      <path d="M53 83 Q60 90 67 83" fill="none" stroke={EDGE} strokeWidth="2.6" strokeLinecap="round" />
      <Star x={60} y={96} r={6.4} fill="#EFBF3E" />
      {/* feet */}
      <ellipse cx="47" cy="110" rx="9" ry="4.4" fill="#8D73CF" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="73" cy="110" rx="9" ry="4.4" fill="#8D73CF" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Dispatch — teal harbor courier: ringed tail, cap, parcel. */
function DispatchArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#D9F4FF" base="#57B6D6" deep="#1E7392" />
      </defs>
      <Shadow />
      {/* ringed tail */}
      <path d="M30 98 C12 92 6 74 14 60 C20 72 24 84 36 88 Z" fill="#57B6D6" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M13 70 C18 70 22 72 25 75 M18 80 C22 81 27 82 31 85" stroke="#F6E3C2" strokeWidth="4" strokeLinecap="round" />
      {/* body */}
      <path d="M60 42 C80 42 94 60 94 82 C94 100 80 110 60 110 C40 110 26 100 26 82 C26 60 40 42 60 42 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={42} cy={60} rx={7} ry={12} rot={-24} o={0.45} />
      <ellipse cx="60" cy="87" rx="23" ry="20" fill="#F6E7CB" opacity="0.96" />
      {/* ears */}
      <circle cx="32" cy="42" r="10" fill="#45A9C9" stroke={EDGE} strokeWidth="2.4" />
      <circle cx="32" cy="42" r="5.2" fill="#F3B2A4" />
      <circle cx="88" cy="42" r="10" fill="#45A9C9" stroke={EDGE} strokeWidth="2.4" />
      <circle cx="88" cy="42" r="5.2" fill="#F3B2A4" />
      {/* face */}
      <BigEye x={46} y={61} r={8.6} iris="#0E5F96" />
      <BigEye x={74} y={61} r={8.6} iris="#0E5F96" />
      <circle cx="46" cy="61" r="12.6" fill="none" stroke="#0F5A73" strokeWidth="2.2" opacity="0.8" />
      <circle cx="74" cy="61" r="12.6" fill="none" stroke="#0F5A73" strokeWidth="2.2" opacity="0.8" />
      <ellipse cx="60" cy="74" rx="11" ry="8" fill="#FFF3DC" />
      <ellipse cx="60" cy="70.5" rx="4.2" ry="2.8" fill="#E8835E" stroke={EDGE} strokeWidth="1.4" />
      <path d="M60 73.4 V76 M55.6 78 Q60 81.4 64.4 78" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
      <Blush x={36} y={73} rx={5.4} ry={3.4} color="#F08A5C" o={0.45} />
      <Blush x={84} y={73} rx={5.4} ry={3.4} color="#F08A5C" o={0.45} />
      {/* courier cap */}
      <path d="M36 36 C40 22 62 18 76 26 L88 28 C92 31 90 36 84 37 L40 42 C36 42 34 39 36 36 Z" fill="#15786F" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="52" cy="26" r="4.2" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.6" />
      {/* scarf */}
      <path d="M36 84 C48 92 72 92 84 84" fill="none" stroke="#EFBF3E" strokeWidth="6.4" strokeLinecap="round" />
      <path d="M40 90 C31 91 25 88 20 82" fill="none" stroke="#EFBF3E" strokeWidth="5.2" strokeLinecap="round" />
      {/* parcel + arm */}
      <path d="M80 84 C90 84 95 90 96 96" fill="none" stroke="#45A9C9" strokeWidth="8.5" strokeLinecap="round" />
      <g transform="rotate(-8 96 98)">
        <rect x="78" y="86" width="29" height="23" rx="5" fill="#F6E3C2" stroke={EDGE} strokeWidth="2.2" />
        <path d="M92.5 86 V109" stroke="#E8835E" strokeWidth="3.2" />
        <path d="M78 96 H107" stroke="#E8835E" strokeWidth="2.8" opacity="0.75" />
        <path d="M92.5 86 C87 80 83 80 81 82 M92.5 86 C98 80 102 80 104 82" fill="none" stroke="#E8835E" strokeWidth="2" strokeLinecap="round" />
      </g>
      <ellipse cx="48" cy="109" rx="9" ry="4.4" fill="#15786F" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="70" cy="109" rx="9" ry="4.4" fill="#15786F" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Clause — pale-blue heron-dragon: long neck, gold beak, monocle, rolled contract. */
function ClauseArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#F2FAFD" base="#B8DBE8" deep="#7AAEC4" />
      </defs>
      <Shadow cx={58} cy={111} rx={27} />
      {/* tail feathers */}
      <path d="M36 92 C22 95 14 104 15 114 C26 113 36 107 42 99 Z" fill="#8DB6C8" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      {/* body */}
      <path d="M60 56 C82 58 94 80 90 96 C86 108 72 112 58 109 C42 105 32 92 36 76 C39 64 48 57 60 56 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={48} cy={74} rx={7} ry={11} rot={-28} o={0.45} />
      <path d="M62 68 C76 72 82 86 78 98 C74 106 64 107 58 102 C54 90 56 78 62 68 Z" fill="#F8F3E8" opacity="0.9" />
      {/* neck */}
      <path d="M64 66 C63 52 68 41 76 33" fill="none" stroke="#B8DBE8" strokeWidth="14" strokeLinecap="round" />
      <path d="M66 62 C66 51 70 42 77 35" fill="none" stroke="#E6F4F9" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      {/* head */}
      <circle cx="84" cy="28" r="13" fill="#C6E4EF" stroke={EDGE} strokeWidth="2.4" />
      <path d="M76 18 C70 10 64 10 58 12 C64 16 68 20 74 24 Z" fill="#8DB6C8" stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M80 15 C80 8 84 5 89 4" fill="none" stroke="#8DB6C8" strokeWidth="3" strokeLinecap="round" />
      {/* beak */}
      <path d="M96 26 L117 32 L96 36 Z" fill="#EFB84A" stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M100 31 L113 32" stroke="#C9922F" strokeWidth="1.6" strokeLinecap="round" />
      <BigEye x={88} y={26} r={5.8} iris="#15786F" />
      <circle cx="88" cy="26" r="8.6" fill="none" stroke="#B8791F" strokeWidth="2" />
      <path d="M80 30 C76 34 73 41 73 46" fill="none" stroke="#B8791F" strokeWidth="1.5" strokeLinecap="round" />
      {/* tie */}
      <path d="M68 64 L78 68 L74 74 L80 84 L70 80 L66 72 Z" fill="#15786F" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      {/* wing + rolled contract */}
      <path d="M80 90 C90 88 98 82 102 74 C96 78 88 82 78 82 Z" fill="#8DB6C8" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <g transform="rotate(-22 107 78)">
        <rect x="100" y="62" width="14" height="34" rx="7" fill="#FFF8E9" stroke={EDGE} strokeWidth="2" />
        <rect x="100" y="74" width="14" height="6" fill="#E8835E" />
        <path d="M103 67 H111 M103 85 H110" stroke="#B3BEC4" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <ellipse cx="48" cy="110" rx="9" ry="4.2" fill="#E0A23E" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="70" cy="110" rx="9" ry="4.2" fill="#E0A23E" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Ledger — caramel bear-golem: round ears, vest, ledger and pencil. */
function LedgerArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#FBE3BE" base="#CB9160" deep="#8B5A32" />
      </defs>
      <Shadow />
      {/* ears */}
      <circle cx="32" cy="36" r="11" fill="#B47C4E" stroke={EDGE} strokeWidth="2.4" />
      <circle cx="32" cy="36" r="5.6" fill="#F3C9A8" />
      <circle cx="88" cy="36" r="11" fill="#B47C4E" stroke={EDGE} strokeWidth="2.4" />
      <circle cx="88" cy="36" r="5.6" fill="#F3C9A8" />
      {/* body */}
      <path d="M60 36 C82 36 96 56 94 82 C92 101 80 111 60 111 C40 111 28 101 26 82 C24 56 38 36 60 36 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={40} cy={54} rx={7} ry={12} rot={-26} o={0.4} />
      {/* vest */}
      <path d="M28 76 C28 92 32 104 40 110 C38 98 40 86 46 74 Z" fill="#2C8C83" stroke={EDGE} strokeWidth="1.8" />
      <path d="M92 76 C92 92 88 104 80 110 C82 98 80 86 74 74 Z" fill="#2C8C83" stroke={EDGE} strokeWidth="1.8" />
      <ellipse cx="60" cy="90" rx="20" ry="17" fill="#FBE3BE" opacity="0.92" />
      {/* muzzle */}
      <ellipse cx="60" cy="72" rx="16" ry="12" fill="#F7E7CF" />
      <BigEye x={44} y={56} r={7} iris="#6B4226" />
      <BigEye x={76} y={56} r={7} iris="#6B4226" />
      <path d="M52 68 Q60 63.4 68 68 Q64 73 60 72 Q56 73 52 68 Z" fill={EYE} />
      <path d="M60 72 V77 M55 79 Q60 83 65 79" fill="none" stroke={EYE} strokeWidth="2" strokeLinecap="round" />
      <Blush x={35} y={72} rx={5.6} ry={3.6} color="#F08A5C" o={0.45} />
      <Blush x={85} y={72} rx={5.6} ry={3.6} color="#F08A5C" o={0.45} />
      {/* ledger arm */}
      <path d="M30 84 C22 86 17 92 15 98" fill="none" stroke="#BE8758" strokeWidth="9" strokeLinecap="round" />
      <g transform="rotate(-4 22 98)">
        <rect x="2" y="80" width="37" height="31" rx="5" fill="#15786F" stroke={EDGE} strokeWidth="2.2" />
        <rect x="7" y="85" width="13" height="21" rx="2" fill="#FFF8E9" />
        <rect x="21" y="85" width="13" height="21" rx="2" fill="#FFF8E9" />
        <path d="M10 91 H17 M10 96 H17 M10 101 H15 M24 91 H31 M24 96 H31 M24 101 H29" stroke="#9AA7AD" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M18.5 82 V106" stroke="#0F5F58" strokeWidth="2.2" />
      </g>
      {/* pencil arm */}
      <path d="M80 82 C89 84 93 90 94 96" fill="none" stroke="#BE8758" strokeWidth="9" strokeLinecap="round" />
      <path d="M92 96 L102 78" stroke="#EFBF3E" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M102 78 L105 71 L99 75 Z" fill={EYE} />
      <circle cx="92" cy="106" r="5" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.8" />
      <path d="M92 103.4 V108.6 M89.6 106 H94.4" stroke="#B9822B" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="48" cy="110" rx="9.4" ry="4.6" fill="#8B5A32" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="72" cy="110" rx="9.4" ry="4.6" fill="#8B5A32" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Spark — coral fox-imp: huge ears, twin tails, paintbrush and sketchbook. */
function SparkArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#FFD9B8" base="#F29058" deep="#C5582C" />
      </defs>
      <Shadow />
      {/* side tail */}
      <path d="M74 92 C92 82 110 86 114 100 C106 108 92 110 80 106 C86 102 84 96 74 92 Z" fill="#E38B57" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M104 91 C110 92 112 95 112 99 C108 103 102 104 98 104 C101 100 103 95 104 91 Z" fill="#FBEBD8" />
      {/* body */}
      <path d="M60 44 C79 44 92 62 91 84 C90 101 78 110 60 110 C42 110 30 101 29 84 C28 62 41 44 60 44 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={42} cy={62} rx={6.5} ry={11} rot={-24} o={0.42} />
      <ellipse cx="60" cy="89" rx="21" ry="18" fill="#FFF1DE" opacity="0.95" />
      {/* ears */}
      <path d="M36 48 L24 14 L54 34 Z" fill="#EE8752" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M36 42 L29 24 L45 35 Z" fill="#3B2E44" />
      <path d="M84 48 L96 14 L66 34 Z" fill="#EE8752" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M84 42 L91 24 L75 35 Z" fill="#3B2E44" />
      {/* face */}
      <BigEye x={46} y={62} r={7.4} iris="#8A4B1E" />
      <BigEye x={74} y={62} r={7.4} iris="#8A4B1E" />
      <path d="M46 48 L56 53 M74 48 L64 53" stroke={EDGE} strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="60" cy="77" rx="14" ry="10" fill="#FBEBD8" />
      <path d="M54 73 Q60 70 66 73 Q63 77 60 76 Q57 77 54 73 Z" fill={EYE} />
      <path d="M60 76 V80 M53 81 Q60 87 67 81" fill="none" stroke={EDGE} strokeWidth="2" strokeLinecap="round" />
      <path d="M66 82 L68 86 L70 82 Z" fill="#fff" stroke={EDGE} strokeWidth="1.2" />
      <Blush x={34} y={74} rx={5.4} ry={3.4} color="#F26F5C" o={0.45} />
      <Blush x={86} y={74} rx={5.4} ry={3.4} color="#F26F5C" o={0.45} />
      {/* scarf */}
      <path d="M36 86 Q60 95 84 84" fill="none" stroke="#15786F" strokeWidth="6.4" strokeLinecap="round" />
      <path d="M82 90 C88 94 91 100 92 106 L84 105 C84 100 82 96 78 93 Z" fill="#15786F" stroke={EDGE} strokeWidth="1.8" />
      {/* brush arm */}
      <path d="M82 82 C92 80 98 74 101 66" fill="none" stroke="#EA8A55" strokeWidth="8.5" strokeLinecap="round" />
      <circle cx="101" cy="65" r="5.4" fill="#F7B78E" stroke={EDGE} strokeWidth="1.8" />
      <path d="M103 62 L115 44" stroke="#B9822B" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M115 44 C119 39 123 41 122 46 C119 48 116 47 115 44 Z" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.6" />
      {/* sketchbook */}
      <g transform="rotate(-7 28 106)">
        <rect x="4" y="96" width="34" height="21" rx="4" fill="#FFF8E9" stroke={EDGE} strokeWidth="2" />
        <path d="M10 102 H30 M10 107 H26 M10 112 H21" stroke="#A9B4BA" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="31" cy="110" r="3.2" fill="#E8835E" opacity="0.85" />
      </g>
      <ellipse cx="47" cy="110" rx="8.5" ry="4.2" fill="#4A3A50" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="73" cy="110" rx="8.5" ry="4.2" fill="#4A3A50" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Sentinel — sandy meerkat watcher: alert ears, headlamp, glowing lantern. */
function SentinelArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#FFF4DA" base="#DDB77F" deep="#9C7444" />
      </defs>
      <Shadow cx={56} cy={111} rx={26} />
      {/* lantern glow */}
      <circle cx="101" cy="74" r="26" fill="#F8D36A" opacity="0.28" />
      {/* body */}
      <path d="M56 46 C74 46 86 62 85 82 C84 99 74 110 56 110 C38 110 28 99 27 82 C26 62 38 46 56 46 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={40} cy={64} rx={6} ry={10} rot={-24} o={0.42} />
      <ellipse cx="56" cy="88" rx="18" ry="17" fill="#FFF3D9" opacity="0.9" />
      {/* ears */}
      <circle cx="34" cy="42" r="8" fill="#C79B62" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="34" cy="42" r="4" fill="#F5C7AE" />
      <circle cx="78" cy="42" r="8" fill="#C79B62" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="78" cy="42" r="4" fill="#F5C7AE" />
      {/* head patches + eyes */}
      <ellipse cx="44" cy="60" rx="10" ry="11" fill="#6E5334" opacity="0.85" />
      <ellipse cx="68" cy="60" rx="10" ry="11" fill="#6E5334" opacity="0.85" />
      <BigEye x={44} y={60} r={6.6} iris="#3A2A18" />
      <BigEye x={68} y={60} r={6.6} iris="#3A2A18" />
      <ellipse cx="56" cy="74" rx="11" ry="8" fill="#FFF3D9" />
      <ellipse cx="56" cy="70" rx="4" ry="2.8" fill="#3A2A18" />
      <path d="M56 72.6 V75 M52 77 Q56 80 60 77" fill="none" stroke={EDGE} strokeWidth="1.8" strokeLinecap="round" />
      {/* headlamp tuft */}
      <path d="M52 38 C52 30 56 25 60 22" fill="none" stroke="#9C7444" strokeWidth="3" strokeLinecap="round" />
      <circle cx="61" cy="20" r="4.6" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.8" />
      <circle cx="60" cy="19" r="1.6" fill="#FFF6D0" />
      {/* scarf */}
      <path d="M32 84 Q56 92 80 84" fill="none" stroke="#15786F" strokeWidth="6" strokeLinecap="round" />
      {/* lantern arm */}
      <path d="M80 82 C90 82 96 80 100 76" fill="none" stroke="#D2AC73" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M100 76 V64" stroke="#8A6A4A" strokeWidth="3" strokeLinecap="round" />
      <rect x="93" y="62" width="16" height="22" rx="6" fill="#F8D36A" stroke={EDGE} strokeWidth="2" />
      <rect x="96" y="66" width="10" height="14" rx="4" fill="#FFF6D0" />
      <path d="M91 62 H111 M95 84 H107" stroke="#8A6A4A" strokeWidth="2.6" strokeLinecap="round" />
      {/* feet */}
      <ellipse cx="46" cy="110" rx="8.5" ry="4.2" fill="#8F6E47" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="66" cy="110" rx="8.5" ry="4.2" fill="#8F6E47" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Pitch — lime badger showman: bold face stripes, bow tie, little megaphone. */
function PitchArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#F2FBD9" base="#A3DB84" deep="#4E9B55" />
      </defs>
      <Shadow />
      {/* body */}
      <path d="M60 38 C82 38 96 58 94 82 C92 101 80 111 60 111 C40 111 28 101 26 82 C24 58 38 38 60 38 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={40} cy={56} rx={7} ry={12} rot={-26} o={0.45} />
      <ellipse cx="60" cy="90" rx="21" ry="17" fill="#F8FCE8" opacity="0.9" />
      {/* ears */}
      <circle cx="30" cy="42" r="9" fill="#435C3A" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="90" cy="42" r="9" fill="#435C3A" stroke={EDGE} strokeWidth="2.2" />
      {/* badger stripes */}
      <path d="M60 34 C50 34 42 40 40 48 C48 46 54 44 60 44 Z" fill="#34492F" />
      <path d="M60 34 C70 34 78 40 80 48 C72 46 66 44 60 44 Z" fill="#34492F" />
      <path d="M60 34 C54 42 52 56 54 66 L60 62 L66 66 C68 56 66 42 60 34 Z" fill="#FFFDF5" opacity="0.92" />
      <BigEye x={44} y={60} r={7.6} iris="#2F6B3A" />
      <BigEye x={76} y={60} r={7.6} iris="#2F6B3A" />
      <ellipse cx="60" cy="76" rx="13" ry="10" fill="#FFFDF5" />
      <ellipse cx="60" cy="71.6" rx="4.8" ry="3.4" fill="#2A2A32" />
      <path d="M60 74.6 V77 M51 80 Q60 89 69 80 Z" fill="#E8835E" stroke={EDGE} strokeWidth="1.9" strokeLinejoin="round" />
      <Blush x={33} y={74} rx={5.4} ry={3.4} color="#F08A5C" o={0.45} />
      <Blush x={87} y={74} rx={5.4} ry={3.4} color="#F08A5C" o={0.45} />
      {/* bow tie */}
      <path d="M50 90 L60 95 L50 100 Z M70 90 L60 95 L70 100 Z" fill="#E8835E" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="60" cy="95" r="3.2" fill="#F7C36A" stroke={EDGE} strokeWidth="1.4" />
      {/* megaphone */}
      <path d="M84 88 C92 86 98 82 102 78" fill="none" stroke="#93CF7B" strokeWidth="8.5" strokeLinecap="round" />
      <g transform="rotate(-18 104 76)">
        <path d="M96 70 L118 60 L118 92 L96 82 Z" fill="#EFBF3E" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
        <ellipse cx="96" cy="76" rx="4" ry="6.4" fill="#E8835E" stroke={EDGE} strokeWidth="1.8" />
        <path d="M120 62 C126 64 127 68 127 72" fill="none" stroke="#E8835E" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <ellipse cx="48" cy="110" rx="9" ry="4.4" fill="#3E7A44" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="72" cy="110" rx="9" ry="4.4" fill="#3E7A44" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Trace — blue-grey raccoon tinkerer: mask, antenna headset, wrench. */
function TraceArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#EAF3FC" base="#9BB2CE" deep="#4E6587" />
      </defs>
      <Shadow />
      {/* striped tail */}
      <path d="M28 96 C12 92 6 78 12 64 C20 72 24 84 36 88 Z" fill="#8FA6C2" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M11 74 C16 74 20 76 23 79 M15 84 C19 85 24 86 28 89" stroke="#3D4F6E" strokeWidth="3.6" strokeLinecap="round" />
      {/* body */}
      <path d="M60 42 C80 42 94 60 93 82 C92 100 79 110 60 110 C41 110 28 100 27 82 C26 60 40 42 60 42 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={41} cy={60} rx={7} ry={12} rot={-24} o={0.42} />
      <ellipse cx="60" cy="88" rx="22" ry="19" fill="#E4EEF9" opacity="0.9" />
      {/* ears + antennae */}
      <circle cx="32" cy="42" r="9" fill="#7E97B8" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="88" cy="42" r="9" fill="#7E97B8" stroke={EDGE} strokeWidth="2.2" />
      <path d="M40 34 C38 24 36 18 32 12" fill="none" stroke="#3D4F6E" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="31" cy="11" r="4.4" fill="#2AA79B" stroke={EDGE} strokeWidth="1.8" />
      <path d="M80 34 C82 25 85 19 90 14" fill="none" stroke="#3D4F6E" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="91" cy="13" r="4.4" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.8" />
      {/* mask */}
      <path d="M32 56 C40 48 52 50 60 56 C68 50 80 48 88 56 C86 68 74 72 60 66 C46 72 34 68 32 56 Z" fill="#3D4F6E" />
      <BigEye x={45} y={60} r={7} iris="#2AA79B" />
      <BigEye x={75} y={60} r={7} iris="#2AA79B" />
      <ellipse cx="60" cy="75" rx="12" ry="9" fill="#F2F7FC" />
      <ellipse cx="60" cy="71" rx="4" ry="2.8" fill={EYE} />
      <path d="M60 73.6 V76 M56 78 Q60 81 64 78" fill="none" stroke={EDGE} strokeWidth="1.8" strokeLinecap="round" />
      {/* headset */}
      <path d="M32 56 C28 44 36 34 48 30" fill="none" stroke="#2A3B55" strokeWidth="3" strokeLinecap="round" />
      <rect x="24" y="52" width="8" height="13" rx="4" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.8" />
      <path d="M30 64 C34 72 42 76 48 76" fill="none" stroke="#2A3B55" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="49" cy="76" r="2.8" fill="#E8835E" stroke={EDGE} strokeWidth="1.4" />
      {/* wrench */}
      <path d="M82 86 C91 86 96 80 98 74" fill="none" stroke="#8FA6C2" strokeWidth="8.5" strokeLinecap="round" />
      <g transform="rotate(30 102 68)">
        <path d="M98 64 H106 V76 H102 V86 H98 V76 H94 V64 Z" fill="#2AA79B" stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
        <path d="M96 64 H104" stroke={EDGE} strokeWidth="3" />
      </g>
      <ellipse cx="48" cy="110" rx="8.6" ry="4.2" fill="#3D4F6E" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="72" cy="110" rx="8.6" ry="4.2" fill="#3D4F6E" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Source — mint frog-slime: eye bumps, leaf sprout, clipboard. */
function SourceArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#F0FBEA" base="#98D692" deep="#3E8F65" />
      </defs>
      <Shadow rx={33} />
      {/* body */}
      <path d="M60 44 C86 44 102 62 100 84 C98 102 82 110 60 110 C38 110 22 102 20 84 C18 62 34 44 60 44 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={36} cy={66} rx={8} ry={12} rot={-26} o={0.45} />
      <ellipse cx="60" cy="90" rx="27" ry="16" fill="#EAFBE2" opacity="0.9" />
      <circle cx="44" cy="88" r="4" fill="#6FBF7B" opacity="0.5" />
      <circle cx="76" cy="94" r="5" fill="#6FBF7B" opacity="0.45" />
      {/* eye bumps */}
      <circle cx="42" cy="44" r="15" fill="#8FD08A" stroke={EDGE} strokeWidth="2.4" />
      <circle cx="78" cy="44" r="15" fill="#8FD08A" stroke={EDGE} strokeWidth="2.4" />
      <BigEye x={42} y={44} r={9} iris="#2F6B3A" />
      <BigEye x={78} y={44} r={9} iris="#2F6B3A" />
      {/* leaf sprout */}
      <path d="M60 32 C60 24 64 18 70 14" fill="none" stroke="#3D8B6E" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M66 20 C58 14 50 17 49 24 C56 27 62 25 66 20 Z" fill="#6DBB93" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      {/* wide smile */}
      <path d="M38 70 Q60 82 82 68" fill="none" stroke={EDGE} strokeWidth="3" strokeLinecap="round" />
      <path d="M46 74 Q60 80 74 73" fill="#4A8C62" stroke={EDGE} strokeWidth="1.6" strokeLinejoin="round" />
      <Blush x={28} y={66} rx={6} ry={3.8} color="#F08A8A" o={0.5} />
      <Blush x={92} y={64} rx={6} ry={3.8} color="#F08A8A" o={0.5} />
      {/* clipboard */}
      <path d="M20 78 C14 84 12 92 14 100" fill="none" stroke="#8FD08A" strokeWidth="8" strokeLinecap="round" />
      <g transform="rotate(-6 18 94)">
        <rect x="2" y="76" width="30" height="36" rx="5" fill="#FFF8E9" stroke={EDGE} strokeWidth="2.2" />
        <rect x="9" y="72" width="16" height="8" rx="3" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.6" />
        <path d="M7 88 l2.6 2.8 l5 -5.6 M7 98 l2.6 2.8 l5 -5.6 M19 89 H27 M19 99 H25" fill="none" stroke="#15786F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <ellipse cx="46" cy="110" rx="10" ry="4.4" fill="#4E9B70" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="74" cy="110" rx="10" ry="4.4" fill="#4E9B70" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Relay — warm orange lemur host: ringed tail, headset, paper plane. */
function RelayArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#FFEED8" base="#F4A65A" deep="#C4702F" />
      </defs>
      <Shadow />
      {/* ringed tail */}
      <path d="M86 100 C104 98 116 84 112 68 C104 78 98 88 84 90 Z" fill="#F4A65A" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M104 84 C108 82 111 79 112 75 M98 92 C102 91 106 89 108 86" stroke="#FFF8E9" strokeWidth="3.6" strokeLinecap="round" />
      {/* body */}
      <path d="M60 42 C80 42 94 60 93 82 C92 100 79 110 60 110 C41 110 28 100 27 82 C26 60 40 42 60 42 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={41} cy={60} rx={7} ry={12} rot={-24} o={0.45} />
      <ellipse cx="60" cy="88" rx="22" ry="19" fill="#FFF3DE" opacity="0.94" />
      {/* ears */}
      <circle cx="30" cy="44" r="10" fill="#EE9A4C" stroke={EDGE} strokeWidth="2.4" />
      <circle cx="30" cy="44" r="5.2" fill="#FFD9B0" />
      <circle cx="90" cy="44" r="10" fill="#EE9A4C" stroke={EDGE} strokeWidth="2.4" />
      <circle cx="90" cy="44" r="5.2" fill="#FFD9B0" />
      {/* face */}
      <ellipse cx="60" cy="62" rx="26" ry="22" fill="#FFF1DC" opacity="0.9" />
      <BigEye x={44} y={60} r={7.6} iris="#7A4318" />
      <BigEye x={76} y={60} r={7.6} iris="#7A4318" />
      <path d="M44 47 L54 51 M76 47 L66 51" stroke={EDGE} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="60" cy="73" rx="4.6" ry="3.2" fill="#5A3A20" />
      <path d="M60 76 V78.6 M50 80 Q60 88 70 80 Z" fill="#E8835E" stroke={EDGE} strokeWidth="1.9" strokeLinejoin="round" />
      <Blush x={33} y={72} rx={5.4} ry={3.4} color="#F08A5C" o={0.45} />
      <Blush x={87} y={72} rx={5.4} ry={3.4} color="#F08A5C" o={0.45} />
      {/* headset */}
      <path d="M30 54 C28 38 42 28 60 28 C78 28 92 38 90 54" fill="none" stroke="#2A3B55" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="23" y="50" width="8" height="14" rx="4" fill="#15786F" stroke={EDGE} strokeWidth="1.8" />
      <rect x="89" y="50" width="8" height="14" rx="4" fill="#15786F" stroke={EDGE} strokeWidth="1.8" />
      <path d="M92 62 C92 70 86 78 76 80" fill="none" stroke="#2A3B55" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="75" cy="80" r="2.8" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.4" />
      {/* paper plane */}
      <path d="M80 84 C90 84 98 78 102 70" fill="none" stroke="#F4A65A" strokeWidth="8.5" strokeLinecap="round" />
      <g transform="rotate(12 106 62)">
        <path d="M98 60 L118 52 L108 70 L106 62 Z" fill="#FFF8E9" stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
        <path d="M106 62 L110 68" stroke={EDGE} strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <ellipse cx="48" cy="110" rx="8.8" ry="4.2" fill="#A55A22" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="72" cy="110" rx="8.8" ry="4.2" fill="#A55A22" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Gauge — olive goat-satyr: curled ram horns, beard, caliper and staff. */
function GaugeArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#FCF8E6" base="#CDD5A2" deep="#8A9655" />
      </defs>
      <Shadow />
      {/* horns */}
      <path d="M36 40 C18 36 10 22 18 12 C26 16 32 24 34 32" fill="none" stroke="#C79A4E" strokeWidth="9" strokeLinecap="round" />
      <path d="M36 40 C18 36 10 22 18 12" fill="none" stroke="#E7BC6E" strokeWidth="4" strokeLinecap="round" />
      <path d="M84 40 C102 36 110 22 102 12 C94 16 88 24 86 32" fill="none" stroke="#C79A4E" strokeWidth="9" strokeLinecap="round" />
      <path d="M84 40 C102 36 110 22 102 12" fill="none" stroke="#E7BC6E" strokeWidth="4" strokeLinecap="round" />
      {/* body */}
      <path d="M60 40 C82 40 96 60 94 82 C92 101 80 111 60 111 C40 111 28 101 26 82 C24 60 38 40 60 40 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={41} cy={58} rx={7} ry={12} rot={-26} o={0.5} />
      <ellipse cx="60" cy="90" rx="21" ry="17" fill="#FBF8E8" opacity="0.9" />
      {/* ears */}
      <ellipse cx="27" cy="58" rx="10" ry="6" fill="#BCC58C" stroke={EDGE} strokeWidth="2.2" transform="rotate(-20 27 58)" />
      <ellipse cx="93" cy="58" rx="10" ry="6" fill="#BCC58C" stroke={EDGE} strokeWidth="2.2" transform="rotate(20 93 58)" />
      {/* face */}
      <BigEye x={46} y={58} r={7} iris="#4E5F2A" />
      <BigEye x={74} y={58} r={7} iris="#4E5F2A" />
      <path d="M38 46 L52 50 M82 46 L68 50" stroke={EDGE} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="60" cy="71" rx="11" ry="8" fill="#FBF8E8" />
      <path d="M55 68 Q60 65 65 68 Q63 71.6 60 71 Q57 71.6 55 68 Z" fill={EYE} />
      <path d="M60 71 V76 M56 78 Q60 81 64 78" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
      <path d="M56 82 C55 89 58 93 60 94 C62 93 65 89 64 82 Z" fill="#F4F0DA" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      <Blush x={33} y={70} rx={5} ry={3.2} color="#F08A5C" o={0.42} />
      <Blush x={87} y={70} rx={5} ry={3.2} color="#F08A5C" o={0.42} />
      {/* caliper */}
      <g transform="rotate(10 98 78)">
        <path d="M94 58 L100 88" stroke="#B9822B" strokeWidth="4.4" strokeLinecap="round" />
        <path d="M94 58 C106 60 110 72 104 82" fill="none" stroke="#D9A441" strokeWidth="4" strokeLinecap="round" />
        <circle cx="104" cy="82" r="3" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.4" />
      </g>
      {/* staff */}
      <path d="M20 104 C16 88 16 72 20 58" fill="none" stroke="#A88A5A" strokeWidth="4.6" strokeLinecap="round" />
      <circle cx="20" cy="56" r="5" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.8" />
      <ellipse cx="48" cy="110" rx="9" ry="4.6" fill="#77823F" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="72" cy="110" rx="9" ry="4.6" fill="#77823F" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Compass — sky-blue goose navigator: aviator cap, goggles, brass compass. */
function CompassArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#F0F9FF" base="#A7D4F2" deep="#5E97C4" />
      </defs>
      <Shadow cx={58} />
      {/* body */}
      <path d="M60 50 C82 50 96 66 94 86 C92 102 80 110 60 110 C40 110 28 102 26 86 C24 66 38 50 60 50 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={40} cy={68} rx={7} ry={12} rot={-26} o={0.45} />
      <ellipse cx="60" cy="90" rx="22" ry="16" fill="#F5FAFD" opacity="0.92" />
      {/* tail */}
      <path d="M30 92 C18 94 12 100 10 108 C20 108 28 104 34 98 Z" fill="#8CBFE2" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      {/* neck + head */}
      <path d="M62 62 C62 48 66 38 72 30" fill="none" stroke="#A7D4F2" strokeWidth="14" strokeLinecap="round" />
      <path d="M64 56 C64 46 67 38 72 32" fill="none" stroke="#E2F3FF" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      <circle cx="78" cy="26" r="14" fill="#C2E2F6" stroke={EDGE} strokeWidth="2.4" />
      {/* beak */}
      <path d="M90 24 L112 30 L90 35 Z" fill="#EFB84A" stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
      <BigEye x={82} y={25} r={5.8} iris="#0E5F96" />
      {/* aviator cap + goggles */}
      <path d="M64 21 C66 8 88 6 93 19 L96 24 L66 26 Z" fill="#8A5A3A" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M62 22 C58 24 56 30 57 36" fill="none" stroke="#8A5A3A" strokeWidth="5" strokeLinecap="round" />
      <circle cx="70" cy="13" r="6" fill="#BFE3F2" stroke="#6B4A2E" strokeWidth="2.4" />
      <circle cx="84" cy="11" r="6" fill="#BFE3F2" stroke="#6B4A2E" strokeWidth="2.4" />
      <path d="M76 11 H78" stroke="#6B4A2E" strokeWidth="2.2" />
      <path d="M68 11 l2 -2 M82 9 l2 -2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
      {/* wing + compass */}
      <path d="M80 88 C90 86 97 80 100 72 C94 77 86 80 78 80 Z" fill="#8CBFE2" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="100" cy="82" r="13" fill="#EFBF3E" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="100" cy="82" r="8.4" fill="#FFF8E9" stroke={EDGE} strokeWidth="1.6" />
      <path d="M100 75 L103 82 L100 89 L97 82 Z" fill="#E8835E" stroke={EDGE} strokeWidth="1.2" />
      <circle cx="100" cy="82" r="1.8" fill={EDGE} />
      <ellipse cx="47" cy="110" rx="9" ry="4.2" fill="#E0A23E" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="71" cy="110" rx="9" ry="4.2" fill="#E0A23E" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Forge — amber studio beaver: buck teeth, beret, palette and paddle tail. */
function ForgeArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#FDEBCB" base="#DBA05C" deep="#91602F" />
      </defs>
      <Shadow />
      {/* paddle tail */}
      <path d="M26 98 C12 100 4 108 6 114 C16 114 28 110 34 104 Z" fill="#B47C4E" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M12 108 l6 -2 M18 110 l6 -3" stroke="#8E5E36" strokeWidth="1.6" strokeLinecap="round" />
      {/* body */}
      <path d="M60 38 C82 38 96 58 94 82 C92 101 80 111 60 111 C40 111 28 101 26 82 C24 58 38 38 60 38 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={40} cy={56} rx={7} ry={12} rot={-26} o={0.42} />
      <ellipse cx="60" cy="90" rx="22" ry="17" fill="#FDEBCB" opacity="0.9" />
      {/* ears + beret */}
      <circle cx="30" cy="42" r="9" fill="#C68B4E" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="30" cy="42" r="4.4" fill="#F5C9A8" />
      <circle cx="90" cy="42" r="9" fill="#C68B4E" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="90" cy="42" r="4.4" fill="#F5C9A8" />
      <path d="M38 34 C44 20 72 16 84 28 C90 34 86 40 78 40 L42 44 C37 43 36 38 38 34 Z" fill="#7C5BC4" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M70 19 C74 16 78 18 79 21" fill="none" stroke={EDGE} strokeWidth="2.4" strokeLinecap="round" />
      {/* face */}
      <BigEye x={45} y={60} r={7} iris="#6B4226" />
      <BigEye x={75} y={60} r={7} iris="#6B4226" />
      <path d="M38 48 L52 52 M82 48 L68 52" stroke={EDGE} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="60" cy="74" rx="14" ry="10" fill="#F9E6CD" />
      <ellipse cx="60" cy="70" rx="5" ry="3.4" fill={EYE} />
      <path d="M52 76 H68 V82 Q60 87 52 82 Z" fill="#FFFDF6" stroke={EDGE} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M60 76 V83" stroke={EDGE} strokeWidth="1.6" />
      <Blush x={33} y={72} rx={5.2} ry={3.2} color="#F08A5C" o={0.42} />
      <Blush x={87} y={72} rx={5.2} ry={3.2} color="#F08A5C" o={0.42} />
      {/* palette arm */}
      <path d="M82 84 C91 84 96 80 99 74" fill="none" stroke="#D3904E" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M90 70 C104 64 116 72 114 84 C112 96 98 100 92 92 C88 86 90 80 98 80 C98 76 94 74 90 76 Z" fill="#F5E2C2" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="100" cy="74" r="3" fill="#E8835E" />
      <circle cx="108" cy="78" r="3" fill="#2AA79B" />
      <circle cx="107" cy="88" r="3" fill="#EFBF3E" />
      <circle cx="98" cy="90" r="3" fill="#7C5BC4" />
      <ellipse cx="48" cy="110" rx="9" ry="4.4" fill="#7A4E28" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="72" cy="110" rx="9" ry="4.4" fill="#7A4E28" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Sage — rust red panda coach: white face mask, round glasses, open book. */
function SageArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#FFE4D2" base="#E8865A" deep="#A94B2E" />
      </defs>
      <Shadow />
      {/* striped tail */}
      <path d="M82 96 C98 94 108 82 106 68 C96 76 90 86 80 88 Z" fill="#D9714A" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M98 86 C102 84 105 81 106 77 M92 92 C96 91 100 89 102 86" stroke="#FBE3D0" strokeWidth="3.6" strokeLinecap="round" />
      {/* body */}
      <path d="M60 42 C80 42 94 60 93 82 C92 100 79 110 60 110 C41 110 28 100 27 82 C26 60 40 42 60 42 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={41} cy={60} rx={7} ry={12} rot={-24} o={0.42} />
      <ellipse cx="60" cy="88" rx="22" ry="19" fill="#FBE3D0" opacity="0.94" />
      {/* ears */}
      <circle cx="31" cy="40" r="11" fill="#C9603A" stroke={EDGE} strokeWidth="2.4" />
      <circle cx="31" cy="40" r="5.6" fill="#FFF3E6" />
      <circle cx="89" cy="40" r="11" fill="#C9603A" stroke={EDGE} strokeWidth="2.4" />
      <circle cx="89" cy="40" r="5.6" fill="#FFF3E6" />
      {/* face mask */}
      <path d="M34 54 C40 44 52 46 60 52 C68 46 80 44 86 54 C90 66 78 74 60 70 C42 74 30 66 34 54 Z" fill="#FFF3E6" />
      <BigEye x={46} y={60} r={7} iris="#5A2D1C" />
      <BigEye x={74} y={60} r={7} iris="#5A2D1C" />
      <circle cx="46" cy="60" r="11" fill="none" stroke="#B8791F" strokeWidth="2.4" />
      <circle cx="74" cy="60" r="11" fill="none" stroke="#B8791F" strokeWidth="2.4" />
      <path d="M57 59 H63" stroke="#B8791F" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="60" cy="74" rx="12" ry="8" fill="#FFF8EE" />
      <path d="M55 71 Q60 68 65 71 Q62 75 60 74 Q58 75 55 71 Z" fill={EYE} />
      <path d="M60 74 V77 M55 79 Q60 83 65 79" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
      <Blush x={33} y={72} rx={5} ry={3.2} color="#F08A5C" o={0.42} />
      <Blush x={87} y={72} rx={5} ry={3.2} color="#F08A5C" o={0.42} />
      {/* open book */}
      <g transform="rotate(-5 20 100)">
        <path d="M2 94 C8 89 15 89 20 93 C25 89 32 89 38 94 V112 C32 108 25 108 20 112 C15 108 8 108 2 112 Z" fill="#FFF8E9" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M20 93 V111" stroke={EDGE} strokeWidth="1.8" />
        <path d="M6 98 H15 M6 102 H15 M25 98 H34 M25 102 H33" stroke="#A9B4BA" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M20 93 V104 L24 101 L20 98" fill="#E8835E" />
      </g>
      <ellipse cx="48" cy="110" rx="8.4" ry="4" fill="#7A3A22" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="66" cy="110" rx="8.4" ry="4" fill="#7A3A22" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Recall — lilac elephant: big floppy ears, curled trunk, star medal. */
function RecallArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#F2EEFF" base="#A99EEA" deep="#6658B8" />
      </defs>
      <Shadow rx={33} />
      {/* ears */}
      <ellipse cx="26" cy="58" rx="19" ry="24" fill="#B7A8EE" stroke={EDGE} strokeWidth="2.4" transform="rotate(-14 26 58)" />
      <ellipse cx="26" cy="58" rx="11" ry="15" fill="#E4D8FA" transform="rotate(-14 26 58)" />
      <ellipse cx="94" cy="58" rx="19" ry="24" fill="#B7A8EE" stroke={EDGE} strokeWidth="2.4" transform="rotate(14 94 58)" />
      <ellipse cx="94" cy="58" rx="11" ry="15" fill="#E4D8FA" transform="rotate(14 94 58)" />
      {/* body */}
      <path d="M60 38 C82 38 96 58 94 82 C92 101 80 111 60 111 C40 111 28 101 26 82 C24 58 38 38 60 38 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={42} cy={54} rx={7} ry={11} rot={-24} o={0.45} />
      <ellipse cx="60" cy="90" rx="22" ry="17" fill="#EFEAFF" opacity="0.9" />
      {/* face */}
      <BigEye x={44} y={58} r={7.6} iris="#4C3D9A" />
      <BigEye x={76} y={58} r={7.6} iris="#4C3D9A" />
      <path d="M37 46 L51 50 M83 46 L69 50" stroke={EDGE} strokeWidth="2.2" strokeLinecap="round" />
      {/* trunk */}
      <path d="M60 64 C56 74 56 84 64 88 C72 90 78 84 74 78" fill="none" stroke="#9C8FE4" strokeWidth="13" strokeLinecap="round" />
      <path d="M60 64 C56 74 56 84 64 88 C72 90 78 84 74 78" fill="none" stroke="#C9BFF5" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <circle cx="74" cy="78" r="4.2" fill="#7A68D0" opacity="0.7" />
      <Blush x={36} y={72} rx={6} ry={3.8} color="#F58EB8" o={0.55} />
      <Blush x={86} y={72} rx={6} ry={3.8} color="#F58EB8" o={0.55} />
      {/* star medal */}
      <path d="M34 84 C44 88 54 90 60 92" fill="none" stroke="#EFBF3E" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="30" cy="96" r="11" fill="#EFBF3E" stroke={EDGE} strokeWidth="2.2" />
      <Star x={30} y={96} r={6.4} fill="#FFF8E9" />
      {/* feet */}
      <ellipse cx="46" cy="110" rx="10" ry="4.6" fill="#7A68D0" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="74" cy="110" rx="10" ry="4.6" fill="#7A68D0" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Atlas — forest elk librarian: branching antlers, glasses, open book. */
function AtlasArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#F2FBE4" base="#A8CC94" deep="#5C8754" />
      </defs>
      <Shadow />
      {/* antlers */}
      <path d="M38 38 C26 34 20 26 20 14 M28 28 C22 26 16 26 12 22 M24 20 C26 14 24 10 20 6" fill="none" stroke="#C79A4E" strokeWidth="5.4" strokeLinecap="round" />
      <path d="M82 38 C94 34 100 26 100 14 M92 28 C98 26 104 26 108 22 M96 20 C94 14 96 10 100 6" fill="none" stroke="#C79A4E" strokeWidth="5.4" strokeLinecap="round" />
      {/* body */}
      <path d="M60 42 C80 42 94 60 93 82 C92 100 79 110 60 110 C41 110 28 100 27 82 C26 60 40 42 60 42 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={41} cy={60} rx={7} ry={12} rot={-24} o={0.45} />
      <ellipse cx="60" cy="88" rx="22" ry="19" fill="#F1FAE4" opacity="0.94" />
      {/* ears */}
      <ellipse cx="28" cy="56" rx="10" ry="6" fill="#8FB87C" stroke={EDGE} strokeWidth="2.2" transform="rotate(-26 28 56)" />
      <ellipse cx="92" cy="56" rx="10" ry="6" fill="#8FB87C" stroke={EDGE} strokeWidth="2.2" transform="rotate(26 92 56)" />
      {/* face */}
      <BigEye x={46} y={58} r={7} iris="#33552F" />
      <BigEye x={74} y={58} r={7} iris="#33552F" />
      <circle cx="46" cy="58" r="11" fill="none" stroke="#8A6A3A" strokeWidth="2.4" />
      <circle cx="74" cy="58" r="11" fill="none" stroke="#8A6A3A" strokeWidth="2.4" />
      <path d="M57 57 H63" stroke="#8A6A3A" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="60" cy="74" rx="13" ry="9" fill="#FBF7EA" />
      <ellipse cx="60" cy="70.6" rx="5" ry="3.4" fill={EYE} />
      <path d="M60 74 V77 M55 79 Q60 83 65 79" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
      <Blush x={33} y={72} rx={5.2} ry={3.2} color="#F08A5C" o={0.42} />
      <Blush x={87} y={72} rx={5.2} ry={3.2} color="#F08A5C" o={0.42} />
      {/* open book */}
      <g transform="rotate(5 96 94)">
        <path d="M78 84 C85 79 93 79 98 83 C103 79 111 79 118 84 V106 C111 102 103 102 98 106 C93 102 85 102 78 106 Z" fill="#FFF8E9" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M98 83 V105" stroke={EDGE} strokeWidth="1.8" />
        <path d="M82 89 H93 M82 93 H93 M103 89 H114 M103 93 H112" stroke="#A9B4BA" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <ellipse cx="48" cy="110" rx="9" ry="4.4" fill="#4C7446" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="70" cy="110" rx="9" ry="4.4" fill="#4C7446" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Signal — golden hare: long ears, antenna bead, bow tie and radar flag. */
function SignalArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#FFF9D6" base="#F5CE5E" deep="#C19228" />
      </defs>
      <Shadow />
      {/* ears + antenna */}
      <path d="M43 42 C38 28 36 16 40 8 C48 14 52 28 52 40 Z" fill="#F2C556" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M43 36 C40 26 40 18 42 13 C46 18 48 28 48 36 Z" fill="#F9A9A0" />
      <path d="M70 40 C74 28 82 20 90 18 C90 28 84 38 76 44 Z" fill="#F2C556" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M76 38 C80 30 84 25 87 23 C87 29 83 35 78 40 Z" fill="#F9A9A0" />
      <path d="M88 18 C92 12 94 10 96 6" fill="none" stroke="#B9822B" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="97" cy="5" r="4.4" fill="#2AA79B" stroke={EDGE} strokeWidth="1.8" />
      {/* body */}
      <path d="M60 42 C80 42 94 60 93 82 C92 100 79 110 60 110 C41 110 28 100 27 82 C26 60 40 42 60 42 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={41} cy={60} rx={7} ry={12} rot={-24} o={0.48} />
      <ellipse cx="60" cy="88" rx="22" ry="19" fill="#FFF6D8" opacity="0.92" />
      {/* face */}
      <BigEye x={45} y={60} r={7.6} iris="#6E5016" />
      <BigEye x={75} y={60} r={7.6} iris="#6E5016" />
      <ellipse cx="60" cy="73" rx="11" ry="8" fill="#FFFDF2" />
      <path d="M55 70 Q60 67 65 70 Q62 74 60 73 Q58 74 55 70 Z" fill="#E8835E" stroke={EDGE} strokeWidth="1.5" />
      <path d="M60 73.4 V76.6 M55.6 78 Q60 82 64.4 78" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
      <path d="M57 77.6 H63" stroke="#FFFDF2" strokeWidth="2.6" />
      <Blush x={33} y={72} rx={5.4} ry={3.4} color="#F08A5C" o={0.48} />
      <Blush x={87} y={72} rx={5.4} ry={3.4} color="#F08A5C" o={0.48} />
      {/* bow tie */}
      <path d="M50 86 L60 91 L50 96 Z M70 86 L60 91 L70 96 Z" fill="#15786F" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="60" cy="91" r="3" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.4" />
      {/* radar flag */}
      <path d="M84 86 C93 84 98 78 100 72" fill="none" stroke="#F0C24E" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M101 74 V40" stroke="#8A6A4A" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M101 42 C112 40 118 47 112 52 C118 57 112 64 101 60 Z" fill="#E8835E" stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="108" cy="52" r="3.2" fill="#FFF8E9" />
      <ellipse cx="48" cy="110" rx="9.4" ry="4.6" fill="#A57B1C" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="72" cy="110" rx="9.4" ry="4.6" fill="#A57B1C" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Weaver — teal otter with four busy arms weaving a map of coloured threads. */
function WeaverArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#E6FAF8" base="#5FC0C0" deep="#256F85" />
      </defs>
      <Shadow />
      {/* tail */}
      <path d="M32 100 C16 98 6 88 8 78 C18 86 24 92 38 92 Z" fill="#2C8C9C" stroke={EDGE} strokeWidth="2.4" strokeLinejoin="round" />
      {/* body */}
      <path d="M60 42 C80 42 94 60 93 82 C92 100 79 110 60 110 C41 110 28 100 27 82 C26 60 40 42 60 42 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={41} cy={60} rx={7} ry={12} rot={-24} o={0.45} />
      <ellipse cx="60" cy="88" rx="22" ry="19" fill="#DDF5F2" opacity="0.92" />
      {/* ears */}
      <circle cx="32" cy="44" r="8" fill="#3EA3AE" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="32" cy="44" r="4" fill="#F0B8A8" />
      <circle cx="88" cy="44" r="8" fill="#3EA3AE" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="88" cy="44" r="4" fill="#F0B8A8" />
      {/* face */}
      <BigEye x={46} y={58} r={7.4} iris="#14506A" />
      <BigEye x={74} y={58} r={7.4} iris="#14506A" />
      <ellipse cx="60" cy="73" rx="13" ry="9.5" fill="#F4FCFB" />
      <path d="M55 70 Q60 67 65 70 Q62 74 60 73 Q58 74 55 70 Z" fill={EYE} />
      <path d="M60 73 V77 M55 79 Q60 82.6 65 79" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
      <path d="M40 68 H32 M40 72 H33 M80 68 H88 M80 72 H87" stroke={EDGE} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
      {/* little arms weaving */}
      <path d="M30 88 C18 84 10 76 8 66" fill="none" stroke="#4FB4BE" strokeWidth="7" strokeLinecap="round" />
      <path d="M90 88 C102 84 110 76 112 66" fill="none" stroke="#4FB4BE" strokeWidth="7" strokeLinecap="round" />
      <path d="M34 98 C22 100 14 98 8 92" fill="none" stroke="#4FB4BE" strokeWidth="7" strokeLinecap="round" />
      <path d="M86 98 C98 100 106 98 112 92" fill="none" stroke="#4FB4BE" strokeWidth="7" strokeLinecap="round" />
      <circle cx="8" cy="66" r="4.4" fill="#8AD8DE" stroke={EDGE} strokeWidth="1.8" />
      <circle cx="112" cy="66" r="4.4" fill="#8AD8DE" stroke={EDGE} strokeWidth="1.8" />
      <circle cx="8" cy="92" r="4.4" fill="#8AD8DE" stroke={EDGE} strokeWidth="1.8" />
      <circle cx="112" cy="92" r="4.4" fill="#8AD8DE" stroke={EDGE} strokeWidth="1.8" />
      {/* woven map threads */}
      <path d="M10 66 C30 58 42 74 60 70 C80 66 94 58 110 66" fill="none" stroke="#E8835E" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M10 78 C28 86 44 74 60 80 C78 86 94 82 110 78" fill="none" stroke="#EFBF3E" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M10 92 C28 82 44 96 60 92 C78 88 92 98 110 92" fill="none" stroke="#8A7BC8" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="60" cy="80" r="5.4" fill="#FFF8E9" stroke={EDGE} strokeWidth="1.8" />
      <path d="M57.6 80 l1.6 1.8 l3 -3.4" fill="none" stroke="#15786F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="48" cy="110" rx="8.4" ry="4.2" fill="#1E6378" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="72" cy="110" rx="8.4" ry="4.2" fill="#1E6378" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Meter — slate mole analyst: pink nose, belly dial, clipboard. */
function MeterArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#EEEBF9" base="#A9A2CC" deep="#5F5888" />
      </defs>
      <Shadow rx={33} />
      {/* body */}
      <path d="M60 42 C84 42 100 60 98 82 C96 101 82 111 60 111 C38 111 24 101 22 82 C20 60 36 42 60 42 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={38} cy={60} rx={8} ry={12} rot={-24} o={0.45} />
      {/* belly dial */}
      <circle cx="60" cy="90" r="18" fill="#FFF8E9" stroke={EDGE} strokeWidth="2.2" />
      <path d="M46 93 A14 14 0 0 1 74 93" fill="none" stroke="#D8D3E8" strokeWidth="4" strokeLinecap="round" />
      <path d="M46 93 A14 14 0 0 1 64 81" fill="none" stroke="#2AA79B" strokeWidth="4" strokeLinecap="round" />
      <path d="M60 92 L68 83" stroke="#E8835E" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="60" cy="92" r="3" fill={EDGE} />
      <path d="M51 99 H69" stroke="#A9A2CC" strokeWidth="2.4" strokeLinecap="round" />
      {/* face */}
      <BigEye x={44} y={56} r={4.6} iris="#3A3560" />
      <BigEye x={76} y={56} r={4.6} iris="#3A3560" />
      <path d="M36 48 L50 51 M84 48 L70 51" stroke={EDGE} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="60" cy="67" rx="11" ry="8" fill="#F5F2FC" />
      <ellipse cx="60" cy="63.6" rx="5" ry="3.8" fill="#E8949C" stroke={EDGE} strokeWidth="1.6" />
      <path d="M60 67.4 V70 M55 72 Q60 75.6 65 72" fill="none" stroke={EDGE} strokeWidth="1.8" strokeLinecap="round" />
      <Blush x={33} y={66} rx={5.2} ry={3.2} color="#F08AB0" o={0.45} />
      <Blush x={87} y={66} rx={5.2} ry={3.2} color="#F08AB0" o={0.45} />
      {/* tiny paws + clipboard */}
      <ellipse cx="24" cy="94" rx="5" ry="4" fill="#8E86B8" stroke={EDGE} strokeWidth="1.8" />
      <ellipse cx="96" cy="94" rx="5" ry="4" fill="#8E86B8" stroke={EDGE} strokeWidth="1.8" />
      <g transform="rotate(8 100 78)">
        <rect x="88" y="62" width="24" height="30" rx="4" fill="#FFF8E9" stroke={EDGE} strokeWidth="2" />
        <rect x="94" y="59" width="12" height="7" rx="3" fill="#2AA79B" stroke={EDGE} strokeWidth="1.6" />
        <path d="M93 74 l2 2.2 l4 -4.4 M93 82 l2 2.2 l4 -4.4 M100 76 H108 M100 84 H107" fill="none" stroke="#15786F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <ellipse cx="46" cy="110" rx="10" ry="4.4" fill="#4F4878" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="74" cy="110" rx="10" ry="4.4" fill="#4F4878" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Verifier — plum tortoise auditor: shell rosette, monocle, hand stamp. */
function VerifierArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#F6EEFF" base="#BCA2EC" deep="#6C4CA8" />
      </defs>
      <Shadow rx={33} />
      {/* shell */}
      <path d="M22 94 C20 72 36 54 60 54 C84 54 100 72 98 94 C86 102 34 102 22 94 Z" fill="#7C5BC4" stroke={EDGE} strokeWidth="2.5" />
      <path d="M34 82 C38 70 48 64 60 64 C72 64 82 70 86 82" fill="none" stroke="#CDBBF0" strokeWidth="3" strokeLinecap="round" />
      <circle cx="60" cy="78" r="7.4" fill="#EFBF3E" stroke={EDGE} strokeWidth="2" />
      <path d="M56.6 78 l2.2 2.4 l4 -4.6" fill="none" stroke="#4C3D1E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* body + head */}
      <path d="M60 38 C80 38 94 56 93 78 C92 98 79 110 60 110 C41 110 28 98 27 78 C26 56 40 38 60 38 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={41} cy={54} rx={7} ry={11} rot={-24} o={0.45} />
      <BigEye x={46} y={58} r={7.4} iris="#4C2E86" />
      <BigEye x={74} y={58} r={7.4} iris="#4C2E86" />
      <circle cx="74" cy="58" r="11.4" fill="none" stroke="#B8791F" strokeWidth="2.4" />
      <path d="M84 62 C88 68 88 74 86 80" fill="none" stroke="#B8791F" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M38 46 L51 51 M38 46 L51 51" stroke={EDGE} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M82 46 L70 51" stroke={EDGE} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M52 74 Q60 70 68 74" fill="none" stroke={EDGE} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M56 80 Q60 82.6 64 80" fill="none" stroke={EDGE} strokeWidth="2" strokeLinecap="round" />
      <Blush x={34} y={68} rx={5.2} ry={3.2} color="#F58EB8" o={0.5} />
      <Blush x={86} y={68} rx={5.2} ry={3.2} color="#F58EB8" o={0.5} />
      {/* hand stamp */}
      <path d="M84 88 C92 88 96 82 98 76" fill="none" stroke="#B49AE2" strokeWidth="8" strokeLinecap="round" />
      <g transform="rotate(16 102 72)">
        <rect x="97" y="60" width="10" height="16" rx="4" fill="#C79A4E" stroke={EDGE} strokeWidth="2" />
        <rect x="92" y="74" width="20" height="9" rx="3" fill="#E8835E" stroke={EDGE} strokeWidth="2" />
      </g>
      <ellipse cx="46" cy="110" rx="9.4" ry="4.4" fill="#5A3D92" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="74" cy="110" rx="9.4" ry="4.4" fill="#5A3D92" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Companion — chubby capybara guide: tiny ears, teal bandana, glowing star. */
function CompanionArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#FCEFD6" base="#D0A26A" deep="#8A5F35" />
      </defs>
      <Shadow rx={33} />
      {/* tiny ears */}
      <circle cx="40" cy="34" r="8" fill="#B98A55" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="40" cy="34" r="4" fill="#E9938A" />
      <circle cx="80" cy="34" r="8" fill="#B98A55" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="80" cy="34" r="4" fill="#E9938A" />
      {/* body */}
      <path d="M60 38 C86 38 102 58 100 84 C98 102 82 111 60 111 C38 111 22 102 20 84 C18 58 34 38 60 38 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={36} cy={56} rx={8} ry={12} rot={-26} o={0.42} />
      <ellipse cx="60" cy="92" rx="25" ry="16" fill="#FBEED8" opacity="0.9" />
      {/* face */}
      <BigEye x={43} y={58} r={6.6} iris="#5A3A20" />
      <BigEye x={77} y={58} r={6.6} iris="#5A3A20" />
      <path d="M35 48 L48 52 M85 48 L72 52" stroke={EDGE} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="60" cy="72" rx="17" ry="12" fill="#FBEED8" />
      <ellipse cx="55" cy="69" rx="3" ry="2.2" fill="#5A3A20" />
      <ellipse cx="65" cy="69" rx="3" ry="2.2" fill="#5A3A20" />
      <path d="M60 71 V76 M54 78 Q60 83 66 78" fill="none" stroke={EDGE} strokeWidth="2" strokeLinecap="round" />
      <Blush x={28} y={70} rx={6} ry={3.8} color="#F08A8A" o={0.5} />
      <Blush x={92} y={70} rx={6} ry={3.8} color="#F08A8A" o={0.5} />
      {/* bandana */}
      <path d="M30 88 Q60 98 90 88" fill="none" stroke="#15786F" strokeWidth="6.4" strokeLinecap="round" />
      <path d="M86 92 C92 96 95 102 96 108 L88 108 C88 102 86 98 82 95 Z" fill="#15786F" stroke={EDGE} strokeWidth="1.8" />
      {/* glowing star */}
      <path d="M24 88 C16 84 12 78 10 70" fill="none" stroke="#C89A62" strokeWidth="8" strokeLinecap="round" />
      <path d="M10 70 V54" stroke="#B9822B" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="10" cy="46" r="13" fill="#F8D36A" opacity="0.3" />
      <Star x={10} y={46} r={10} fill="#EFBF3E" />
      <ellipse cx="44" cy="110" rx="10" ry="4.4" fill="#7A5228" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="76" cy="110" rx="10" ry="4.4" fill="#7A5228" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Bridge — blue seal connector: white belly, whiskers, paired golden links. */
function BridgeArt({ u }: ArtProps) {
  const b = gid(u, "b");
  return (
    <g>
      <defs>
        <Grad id={b} light="#EAF8FF" base="#84C4E8" deep="#3A7EB0" />
      </defs>
      <Shadow />
      {/* tail fins */}
      <path d="M40 102 C28 104 20 110 18 116 C28 116 38 112 46 108 Z" fill="#5CA6D2" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M80 102 C92 104 100 110 102 116 C92 116 82 112 74 108 Z" fill="#5CA6D2" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      {/* body */}
      <path d="M60 40 C82 40 96 58 95 82 C94 100 80 110 60 110 C40 110 26 100 25 82 C24 58 38 40 60 40 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={41} cy={58} rx={7} ry={12} rot={-24} o={0.46} />
      <ellipse cx="60" cy="90" rx="23" ry="18" fill="#F2FAFF" opacity="0.92" />
      {/* face */}
      <BigEye x={45} y={58} r={8} iris="#14456E" />
      <BigEye x={75} y={58} r={8} iris="#14456E" />
      <ellipse cx="60" cy="72" rx="9" ry="6.6" fill="#F4FBFF" />
      <ellipse cx="60" cy="68.6" rx="4.6" ry="3.2" fill={EYE} />
      <path d="M60 71.4 V74 M54 77 Q60 81.6 66 77" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
      <path d="M36 66 H26 M36 70 H27 M84 66 H94 M84 70 H93" stroke={EDGE} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
      <Blush x={34} y={72} rx={5.2} ry={3.4} color="#F58EB8" o={0.5} />
      <Blush x={86} y={72} rx={5.2} ry={3.4} color="#F58EB8" o={0.5} />
      {/* flippers + golden links */}
      <path d="M26 90 C14 92 8 96 4 102 C14 104 24 102 32 98 Z" fill="#6CB4DC" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M86 86 C94 84 100 78 102 72" fill="none" stroke="#6CB4DC" strokeWidth="8.5" strokeLinecap="round" />
      <circle cx="107" cy="66" r="9" fill="none" stroke="#EFBF3E" strokeWidth="5" />
      <circle cx="107" cy="66" r="9" fill="none" stroke={EDGE} strokeWidth="1.4" opacity="0.5" />
      <circle cx="113" cy="78" r="9" fill="none" stroke="#E8A23C" strokeWidth="5" />
      <circle cx="113" cy="78" r="9" fill="none" stroke={EDGE} strokeWidth="1.4" opacity="0.5" />
      <ellipse cx="48" cy="110" rx="9" ry="4.4" fill="#2E6E9E" stroke={EDGE} strokeWidth="2" />
      <ellipse cx="72" cy="110" rx="9" ry="4.4" fill="#2E6E9E" stroke={EDGE} strokeWidth="2" />
    </g>
  );
}

/** Steward — golden lion majordomo: cloud mane, collar and tie, shield with a check. */
function StewardArt({ u }: ArtProps) {
  const m = gid(u, "m");
  const b = gid(u, "b");
  const mane = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <g>
      <defs>
        <Grad id={m} light="#FFE9B8" base="#E2A54C" deep="#A76A22" />
        <Grad id={b} light="#FFE9B8" base="#E8A23C" deep="#B0691E" />
      </defs>
      <Shadow />
      {/* cloud mane */}
      {mane.map((deg) => {
        const r = (deg * Math.PI) / 180;
        return (
          <circle key={deg} cx={60 + Math.cos(r) * 27} cy={55 + Math.sin(r) * 26} r="12.5" fill="#E2A54C" stroke={EDGE} strokeWidth="2.2" />
        );
      })}
      <circle cx="60" cy="55" r="31" fill={`url(#${m})`} stroke={EDGE} strokeWidth="2.5" />
      <Spec cx={36} cy={30} rx={9} ry={5} rot={-30} o={0.45} />
      {/* ears + face */}
      <circle cx="34" cy="42" r="7" fill="#F2C878" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="86" cy="42" r="7" fill="#F2C878" stroke={EDGE} strokeWidth="2.2" />
      <ellipse cx="60" cy="54" rx="23" ry="21" fill="#F8D48A" stroke={EDGE} strokeWidth="2.2" />
      <BigEye x={49} y={51} r={6.8} iris="#6E4414" />
      <BigEye x={71} y={51} r={6.8} iris="#6E4414" />
      <path d="M40 40 L53 44 M80 40 L67 44" stroke={EDGE} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="60" cy="64" rx="13" ry="9.6" fill="#FFF4DC" />
      <path d="M54 60.6 Q60 57.4 66 60.6 Q63 64.6 60 63.6 Q57 64.6 54 60.6 Z" fill="#8A4E22" />
      <path d="M60 63.6 V67.4 M55 69.4 Q60 73.4 65 69.4" fill="none" stroke={EDGE} strokeWidth="2" strokeLinecap="round" />
      <Blush x={39} y={62} rx={5} ry={3.2} color="#F08A5C" o={0.45} />
      <Blush x={81} y={62} rx={5} ry={3.2} color="#F08A5C" o={0.45} />
      {/* body with collar and tie */}
      <path d="M60 78 C80 78 94 90 94 104 C94 110 88 112 80 112 L40 112 C32 112 26 110 26 104 C26 90 40 78 60 78 Z" fill={`url(#${b})`} stroke={EDGE} strokeWidth="2.5" />
      <path d="M46 82 L60 90 L74 82 L70 96 L60 91 L50 96 Z" fill="#FFF8E9" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M55 91 L60 90 L65 91 L63 104 L60 108 L57 104 Z" fill="#15786F" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      {/* shield with check */}
      <g transform="rotate(-8 26 96)">
        <path d="M10 84 H42 V100 C42 110 32 116 26 118 C20 116 10 110 10 100 Z" fill="#15786F" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M14 88 H38 V100 C38 107 31 111 26 113 C21 111 14 107 14 100 Z" fill="#2AA79B" />
        <path d="M18 98 l5 5 l10 -11" fill="none" stroke="#FFF8E9" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M86 94 C94 92 98 86 100 80" fill="none" stroke="#E2A03C" strokeWidth="8" strokeLinecap="round" />
      <circle cx="101" cy="76" r="5" fill="#F2C878" stroke={EDGE} strokeWidth="1.8" />
    </g>
  );
}

const PORTRAITS: Record<WildworkerName, (props: ArtProps) => ReactElement> = {
  dub: TutorArt,
  gapz: HarborArt,
  doer: DispatchArt,
  stan: ClauseArt,
  tally: LedgerArt,
  scout: SparkArt,
  sentinel: SentinelArt,
  coach: PitchArt,
  proofer: TraceArt,
  sig: SourceArt,
  handy: RelayArt,
  gauge: GaugeArt,
  compass: CompassArt,
  forge: ForgeArt,
  sage: SageArt,
  recall: RecallArt,
  atlas: AtlasArt,
  signal: SignalArt,
  weaver: WeaverArt,
  meter: MeterArt,
  verifier: VerifierArt,
  companion: CompanionArt,
  bridge: BridgeArt,
  steward: StewardArt,
};

/**
 * One Pyxis Galaxy character for any of the 24 Wild Workers.
 * The character stands on its own with no background bubble. Use `decorative`
 * when the name is already shown beside it.
 */
export function PyxisPortrait({
  name,
  size = 48,
  className,
  decorative = false,
}: {
  name: WildworkerName;
  size?: number;
  className?: string;
  decorative?: boolean;
}) {
  const raw = useId();
  const u = `pxp-${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  const meta =
    name in PROOF_CREW
      ? PROOF_CREW[name as keyof typeof PROOF_CREW]
      : SUITE_CREW[name as keyof typeof SUITE_CREW];
  const Art = PORTRAITS[name];
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={cn("px-creature shrink-0", className)}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : `${meta.name} — ${meta.role}`}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    >
      {decorative ? null : <title>{`${meta.name} — ${meta.role}`}</title>}
      <g transform="translate(6 6) scale(0.9)">
        <Art u={u} />
      </g>
    </svg>
  );
}

