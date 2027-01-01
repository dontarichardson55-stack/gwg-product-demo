import { useId, type ReactNode } from "react";
import "../../gwg-world.css";

/**
 * The Starwood — the make-believe world that wraps the Pyxis intro.
 *
 * It follows one rule: few things, each one drawn with care. Two ancient trees
 * frame an open bright horizon sky. The left tree carries a timber archive treehouse, a
 * moss roof, a brass telescope and a glowing dimension door between its roots,
 * with Tutor the owl reading on a branch below. The right tree carries a
 * copper-roofed lantern lookout and a short rope bridge, with Dispatch the
 * courier running a parcel across it. Above them, three distant blue planets
 * fade into the bright horizon sky, beside one crescent moon, faint orbit arcs
 * and a few stars. No labels, no badges and no crowd of extra props.
 */

const INK = "#263744";
const PAPER = "#FBF7EE";

const CROWN_TONES = {
  deep: { sh: "#1D4B43", d: "#2B6A5B", m: "#3E8470", l: "#67AD91", h: "#97CDB0", vein: "#173F39" },
  mid: { sh: "#2A5B4D", d: "#417F6C", m: "#5C9B81", l: "#86BE9F", h: "#B2DAC0", vein: "#214A40" },
  sun: { sh: "#365F48", d: "#528561", m: "#76A477", l: "#A3C68D", h: "#CDE0AE", vein: "#2A4D3B" },
  gold: { sh: "#5F5E2D", d: "#878544", m: "#A89C4E", l: "#CBB964", h: "#EAD78A", vein: "#4C4B25" },
  night: { sh: "#1B3E44", d: "#2B5A60", m: "#3F7677", l: "#63A297", h: "#91C7B5", vein: "#16353A" },
} as const;

type CrownTone = keyof typeof CROWN_TONES;

function LeafCrown({
  x,
  y,
  s = 1,
  flip = false,
  tone = "deep",
}: {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  tone?: CrownTone;
}) {
  const p = CROWN_TONES[tone];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path
        d="M-118 18 C-138 0 -126 -28 -100 -34 C-102 -60 -78 -78 -52 -74 C-42 -98 -10 -110 16 -98 C36 -114 68 -106 80 -84 C106 -84 124 -62 120 -38 C140 -26 140 0 122 14 C110 34 84 38 64 30 C44 44 12 46 -10 36 C-32 46 -60 44 -76 32 C-96 36 -112 30 -118 18 Z"
        fill={p.sh}
      />
      <path
        d="M-112 10 C-128 -6 -116 -28 -94 -32 C-94 -54 -72 -70 -48 -66 C-40 -88 -10 -98 14 -86 C32 -100 62 -94 74 -74 C98 -74 114 -54 110 -32 C128 -22 128 -2 112 10 C100 26 78 30 60 24 C42 36 14 38 -6 28 C-28 38 -54 36 -68 26 C-86 30 -104 26 -112 10 Z"
        fill={p.m}
      />
      <ellipse cx="-62" cy="-34" rx="36" ry="23" transform="rotate(-18 -62 -34)" fill={p.l} opacity="0.8" />
      <ellipse cx="-10" cy="-62" rx="42" ry="25" transform="rotate(-8 -10 -62)" fill={p.l} opacity="0.7" />
      <ellipse cx="52" cy="-42" rx="34" ry="22" transform="rotate(16 52 -42)" fill={p.l} opacity="0.72" />
      <ellipse cx="6" cy="-8" rx="52" ry="26" fill={p.d} opacity="0.72" />
      <ellipse cx="-76" cy="-2" rx="24" ry="16" transform="rotate(-8 -76 -2)" fill={p.l} opacity="0.55" />
      <ellipse cx="78" cy="-8" rx="26" ry="17" transform="rotate(10 78 -8)" fill={p.l} opacity="0.5" />
      <ellipse cx="8" cy="-92" rx="28" ry="12" transform="rotate(-5 8 -92)" fill={p.h} opacity="0.82" />
      <ellipse cx="-52" cy="-62" rx="20" ry="10" transform="rotate(-22 -52 -62)" fill={p.h} opacity="0.7" />
      <ellipse cx="52" cy="-60" rx="17" ry="9" transform="rotate(18 52 -60)" fill={p.h} opacity="0.62" />
      <path
        d="M-88 22 C-46 36 36 36 90 20 C70 40 42 46 10 40 C-22 48 -62 44 -88 22 Z"
        fill={p.sh}
        opacity="0.62"
      />
      <g fill="none" stroke={p.vein} strokeWidth="2" strokeLinecap="round" opacity="0.34">
        <path d="M-96 -22 C-72 -36 -44 -44 -18 -46" />
        <path d="M-66 -46 C-50 -62 -30 -74 -6 -82" />
        <path d="M8 -34 C34 -46 62 -48 86 -40" />
        <path d="M-42 12 C-14 2 24 2 58 12" />
        <path d="M40 -68 C54 -80 68 -82 82 -78" />
      </g>
      <g>
        <ellipse cx="-118" cy="-4" rx="13" ry="6" transform="rotate(-34 -118 -4)" fill={p.h} opacity="0.85" />
        <ellipse cx="-98" cy="-54" rx="12" ry="5.5" transform="rotate(-58 -98 -54)" fill={p.l} opacity="0.88" />
        <ellipse cx="-48" cy="-88" rx="12" ry="5.5" transform="rotate(-36 -48 -88)" fill={p.h} opacity="0.8" />
        <ellipse cx="26" cy="-104" rx="12" ry="5.5" transform="rotate(-8 26 -104)" fill={p.l} opacity="0.9" />
        <ellipse cx="88" cy="-74" rx="12" ry="5.5" transform="rotate(36 88 -74)" fill={p.h} opacity="0.8" />
        <ellipse cx="122" cy="-22" rx="12" ry="5.5" transform="rotate(58 122 -22)" fill={p.l} opacity="0.85" />
        <ellipse cx="102" cy="24" rx="12" ry="5.5" transform="rotate(26 102 24)" fill={p.h} opacity="0.75" />
        <ellipse cx="28" cy="40" rx="12" ry="5" transform="rotate(6 28 40)" fill={p.l} opacity="0.8" />
        <ellipse cx="-54" cy="38" rx="12" ry="5" transform="rotate(-14 -54 38)" fill={p.h} opacity="0.7" />
      </g>
    </g>
  );
}

function Star4({
  x,
  y,
  r = 6,
  fill = "#EFBF3E",
  opacity = 1,
}: {
  x: number;
  y: number;
  r?: number;
  fill?: string;
  opacity?: number;
}) {
  return (
    <path
      d={`M${x} ${y - r} Q ${x + r * 0.2} ${y - r * 0.2} ${x + r} ${y} Q ${x + r * 0.2} ${y + r * 0.2} ${x} ${y + r} Q ${x - r * 0.2} ${y + r * 0.2} ${x - r} ${y} Q ${x - r * 0.2} ${y - r * 0.2} ${x} ${y - r} Z`}
      fill={fill}
      opacity={opacity}
    />
  );
}

function StarBlossom({
  x,
  y,
  s = 1,
  stem = 30,
  color = "#FFF9EC",
  center = "#EFBF3E",
  leaf = "#5E9F88",
}: {
  x: number;
  y: number;
  s?: number;
  stem?: number;
  color?: string;
  center?: string;
  leaf?: string;
}) {
  const petals = [0, 60, 120, 180, 240, 300];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d={`M0 0 C -3 ${-stem * 0.4} 2 ${-stem * 0.75} 0 ${-stem}`}
        fill="none"
        stroke="#4C8A72"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse cx="-7" cy={-stem * 0.45} rx="9" ry="3.6" fill={leaf} transform={`rotate(-32 -7 ${-stem * 0.45})`} />
      <ellipse cx="8" cy={-stem * 0.64} rx="8" ry="3.2" fill={leaf} opacity="0.85" transform={`rotate(28 8 ${-stem * 0.64})`} />
      <g transform={`translate(0 ${-stem})`}>
        {petals.map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-8.5"
            rx="4.2"
            ry="8"
            fill={color}
            stroke="#B9B6A4"
            strokeWidth="0.9"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle r="4.6" fill={center} stroke="#B9822B" strokeWidth="1" />
        <circle cx="-1.4" cy="-1.4" r="1.2" fill="#FFF6D2" opacity="0.8" />
      </g>
    </g>
  );
}

function HeroFern({
  x,
  y,
  s = 1,
  flip = false,
  c = "#3F7F6E",
  l = "#6FAE92",
}: {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  c?: string;
  l?: string;
}) {
  const fronds: Array<{ stem: string; leaves: Array<[number, number, number, number, number]> }> = [
    {
      stem: "M0 0 C-10 -28 -28 -52 -54 -66",
      leaves: [
        [-10, -16, -28, 10, 3.4],
        [-22, -33, -36, 11, 3.6],
        [-36, -47, -42, 10, 3.3],
        [-49, -60, -48, 8, 2.8],
        [-4, -25, 10, 9, 3.1],
        [-16, -40, 6, 10, 3.3],
        [-29, -53, 2, 9, 3.1],
        [-42, -63, -2, 8, 2.7],
      ],
    },
    {
      stem: "M0 0 C2 -38 -2 -74 -10 -104",
      leaves: [
        [2, -18, -12, 10, 3.2],
        [2, -36, -20, 11, 3.4],
        [-1, -56, -26, 10, 3.2],
        [-5, -76, -30, 9, 3],
        [-8, -94, -32, 7, 2.6],
        [1, -28, 22, 9, 3.1],
        [-1, -47, 18, 10, 3.2],
        [-4, -66, 16, 9, 3],
        [-7, -86, 12, 8, 2.7],
      ],
    },
    {
      stem: "M0 0 C12 -30 30 -52 56 -64",
      leaves: [
        [11, -17, 28, 10, 3.3],
        [23, -33, 36, 11, 3.5],
        [37, -47, 42, 10, 3.2],
        [50, -59, 48, 8, 2.7],
        [5, -25, -10, 9, 3],
        [17, -39, -6, 10, 3.2],
        [30, -52, -2, 9, 3],
        [43, -61, 2, 8, 2.6],
      ],
    },
    {
      stem: "M0 0 C16 -12 27 -25 25 -37 C23 -46 13 -47 10 -39 C8 -32 14 -28 18 -32",
      leaves: [],
    },
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {fronds.map((frond, index) => (
        <g key={index}>
          <path d={frond.stem} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" />
          {frond.leaves.map(([lx, ly, rot, rx, ry], j) => (
            <ellipse
              key={j}
              cx={lx}
              cy={ly}
              rx={rx}
              ry={ry}
              transform={`rotate(${rot} ${lx} ${ly})`}
              fill={j % 2 ? l : c}
            />
          ))}
        </g>
      ))}
    </g>
  );
}

function HangingLantern({
  x,
  y,
  s = 1,
  drop = 22,
}: {
  x: number;
  y: number;
  s?: number;
  drop?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0 0 V${drop}`} stroke="#6B4E3A" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="0" cy={drop + 16} r="20" fill="#F6D88A" opacity="0.2" />
      <path
        d={`M-6 ${drop + 8} H6 L8 ${drop + 24} H-8 Z`}
        fill="#F8D98C"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d={`M-8 ${drop + 8} L0 ${drop + 1} L8 ${drop + 8} Z`}
        fill="#2F7D6B"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="0" cy={drop + 16} r="3" fill="#FFF6D2" />
      <path d={`M-5 ${drop + 25} H5`} stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

function HangingVine({
  x,
  y,
  len,
  sway = 10,
  star = false,
}: {
  x: number;
  y: number;
  len: number;
  sway?: number;
  star?: boolean;
}) {
  const leaves = [0.18, 0.34, 0.5, 0.66, 0.82];
  return (
    <g>
      <path
        d={`M${x} ${y} C ${x + sway} ${y + len * 0.35} ${x - sway} ${y + len * 0.65} ${x + sway * 0.4} ${y + len}`}
        fill="none"
        stroke="#3E7F68"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {leaves.map((t, i) => {
        const lx = x + Math.sin(t * Math.PI * 2) * sway * 0.8;
        const ly = y + len * t;
        return (
          <g key={i}>
            <ellipse
              cx={lx - 7}
              cy={ly}
              rx="7"
              ry="3.2"
              fill={i % 2 ? "#67AD91" : "#3E8470"}
              transform={`rotate(-34 ${lx - 7} ${ly})`}
            />
            <ellipse
              cx={lx + 7}
              cy={ly + 5}
              rx="7"
              ry="3.2"
              fill={i % 2 ? "#3E8470" : "#67AD91"}
              transform={`rotate(32 ${lx + 7} ${ly + 5})`}
            />
          </g>
        );
      })}
      {star && <Star4 x={x + sway * 0.4} y={y + len + 5} r={5.5} fill="#F6D88A" />}
    </g>
  );
}

function GlowDots({ points }: { points: ReadonlyArray<[number, number, number?]> }) {
  return (
    <g>
      {points.map(([x, y, r = 2.4], index) => (
        <g key={index}>
          <circle cx={x} cy={y} r={r * 3.4} fill="#FFF0B8" opacity="0.16" />
          <circle cx={x} cy={y} r={r} fill="#FFF3C4" opacity="0.9" />
        </g>
      ))}
    </g>
  );
}

/* --------------------------------------------------------------------------
   Left tree: archive treehouse, dimension door and Tutor
   -------------------------------------------------------------------------- */

function StarwoodArchive({ tutor }: { tutor: ReactNode }) {
  return (
    <g>
      {/* root mound */}
      <path
        d="M-10 690 C 36 656 92 646 150 652 C 214 640 286 654 340 684 C 370 700 398 710 438 712 L 438 728 L -10 728 Z"
        fill="#8FC2A9"
      />
      <path
        d="M-10 706 C 62 682 128 682 188 692 C 262 674 342 688 438 714 L 438 728 L -10 728 Z"
        fill="#5E9F88"
      />
      <path
        d="M 6 694 C 70 676 132 674 186 684 C 258 668 326 678 384 696"
        fill="none"
        stroke="#A7D2BC"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* portal glow behind the roots */}
      <circle cx="130" cy="616" r="94" fill="#F6D88A" opacity="0.16" />
      <circle cx="130" cy="616" r="58" fill="#6FD0C0" opacity="0.16" />

      {/* roots */}
      <path
        d="M 128 640 C 96 658 62 684 22 700 C 56 710 102 704 144 688 Z"
        fill="#7C5B43"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M 240 640 C 284 656 328 680 374 694 C 338 704 286 700 232 686 Z"
        fill="#755540"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M 206 666 C 238 682 270 696 308 706 C 270 712 230 708 190 696 Z"
        fill="#8A6549"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M 44 696 C 72 682 98 668 120 650" fill="none" stroke="#B58B62" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      <path d="M 262 682 C 300 692 330 700 354 696" fill="none" stroke="#B58B62" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />

      {/* great trunk */}
      <path
        d="M 34 704 C 62 680 96 660 114 634 C 126 612 130 584 132 552 C 134 506 138 460 146 418 C 150 388 154 352 160 316 C 164 286 172 262 184 238 L 226 250 C 216 282 210 314 208 346 C 206 386 206 420 212 458 C 218 498 224 540 238 578 C 248 606 266 634 294 656 C 318 674 352 688 392 700 C 320 706 240 710 176 712 C 120 714 72 712 34 704 Z"
        fill="#8E6A4B"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* trunk shadow side */}
      <path
        d="M 208 346 C 206 386 206 420 212 458 C 218 498 224 540 238 578 C 248 606 266 634 294 656 C 318 674 352 688 392 700 C 346 704 300 706 258 706 C 250 664 232 622 222 570 C 212 520 204 468 202 420 C 200 392 202 366 208 346 Z"
        fill="#5C4333"
        opacity="0.45"
      />
      {/* bark ridges */}
      <g fill="none" strokeLinecap="round">
        <path d="M 166 300 C 158 380 154 440 160 510" stroke="#C59B6E" strokeWidth="2.6" opacity="0.55" />
        <path d="M 184 270 C 176 340 172 410 178 480" stroke="#4E392B" strokeWidth="2" opacity="0.35" />
        <path d="M 198 292 C 194 360 194 430 202 500" stroke="#C59B6E" strokeWidth="2.2" opacity="0.45" />
        <path d="M 172 560 C 180 610 190 650 214 682" stroke="#4E392B" strokeWidth="2.2" opacity="0.35" />
        <path d="M 142 640 C 130 668 104 686 76 698" stroke="#D3A878" strokeWidth="2.4" opacity="0.55" />
        <path d="M 262 650 C 300 664 330 682 358 694" stroke="#4E392B" strokeWidth="2" opacity="0.32" />
        <path d="M 156 336 C 152 378 150 414 152 450" stroke="#4E392B" strokeWidth="1.6" opacity="0.25" />
        <path d="M 206 520 C 214 552 224 580 234 602" stroke="#D3A878" strokeWidth="1.8" opacity="0.4" />
      </g>
      {/* knot */}
      <g transform="translate(174 430)">
        <ellipse rx="9" ry="13" fill="#5C4333" opacity="0.55" />
        <path d="M-4 -7 C 5 -8 7 2 1 6 C -4 9 -8 3 -5 -2" fill="none" stroke="#C59B6E" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
      </g>
      {/* moss on the trunk */}
      <path d="M 132 548 C 138 520 146 498 158 478 C 160 496 156 516 148 538 C 150 558 146 578 138 594 C 132 580 130 564 132 548 Z" fill="#6BA88A" opacity="0.85" />
      <path d="M 150 652 C 170 646 194 650 212 662 C 196 672 170 674 152 668 Z" fill="#6BA88A" opacity="0.8" />
      <g fill="#A6D4B8" opacity="0.7">
        <circle cx="143" cy="520" r="2.4" />
        <circle cx="150" cy="540" r="1.8" />
        <circle cx="138" cy="560" r="2" />
        <circle cx="164" cy="660" r="2.2" />
      </g>

      {/* dimension door between the roots */}
      <path d="M 84 670 C 80 626 84 584 102 562 C 116 544 144 542 160 560 C 180 582 180 624 176 670 Z" fill="#3A4A44" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M 95 670 C 92 632 96 596 110 580 C 120 568 140 567 152 580 C 166 596 167 632 163 670 Z" fill="#0E6064" />
      <path d="M 97 670 C 95 640 98 610 110 594 C 120 582 140 582 151 594 C 162 610 164 640 161 670 Z" fill="#177D7C" opacity="0.75" />
      <ellipse cx="129" cy="655" rx="25" ry="17" fill="#55C5B4" opacity="0.72" />
      <ellipse cx="129" cy="660" rx="17" ry="9" fill="#F8D98C" opacity="0.8" />
      {/* far trees and stars inside the door */}
      <path d="M 112 670 L 117 652 L 121 660 L 125 644 L 129 660 L 133 650 L 137 670 Z" fill="#0A4448" opacity="0.9" />
      <path d="M 138 670 L 142 656 L 146 670 Z" fill="#0A4448" opacity="0.75" />
      <g fill="#FFF6D2">
        <circle cx="112" cy="616" r="1.6" />
        <circle cx="130" cy="602" r="1.9" />
        <circle cx="146" cy="622" r="1.5" />
        <circle cx="122" cy="632" r="1.3" />
        <Star4 x={138} y={610} r={4} fill="#FFF2BE" />
      </g>
      <path d="M 100 630 C 112 616 144 614 158 628" fill="none" stroke="#C8F0E4" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
      {/* carved arch frame: roots tightening around the door */}
      <path d="M 82 670 C 78 622 82 580 100 558 C 116 538 146 538 164 558 C 184 582 184 626 180 670" fill="none" stroke="#7C5B43" strokeWidth="7" strokeLinejoin="round" />
      <path d="M 86 654 C 84 616 88 584 102 566" fill="none" stroke="#C0966A" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      {/* rune stars on the lintel */}
      <Star4 x={118} y={556} r={4.4} fill="#EFBF3E" />
      <circle cx="130" cy="550" r="2" fill="#EFBF3E" />
      <Star4 x={142} y={556} r={4.4} fill="#EFBF3E" />
      {/* light spilling from the door */}
      <ellipse cx="152" cy="676" rx="58" ry="11" fill="#FCE3A0" opacity="0.36" />
      {/* steps */}
      <path d="M 166 670 C 180 668 202 668 218 672 C 212 680 180 682 168 678 Z" fill="#E8D7B8" stroke="#8A7A61" strokeWidth="1.8" />
      <path d="M 190 682 C 208 680 232 682 246 686 C 238 694 204 694 190 690 Z" fill="#DCC8A6" stroke="#8A7A61" strokeWidth="1.8" />

      {/* winding steps up the trunk from the door to the deck */}
      <g stroke={INK} strokeWidth="1.7" strokeLinejoin="round">
        {[
          [216, 648, 38, 7],
          [224, 624, 36, 6],
          [210, 602, 38, 6],
          [202, 580, 36, 5],
          [194, 558, 34, 5],
          [188, 536, 34, 4],
          [184, 514, 36, 4],
        ].map(([x, y, w, h], index) => (
          <g key={index}>
            <path d={`M${x} ${y} h${w} l6 -${h} h-${w} z`} fill={index % 2 ? "#D9B27C" : "#E4C18C"} />
            <path d={`M${x + 4} ${y - 1} l4 -${h + 1}`} stroke="#8A6646" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <path d="M 258 652 C 274 612 252 560 230 512" fill="none" stroke="#8A6A4A" strokeWidth="2.8" strokeLinecap="round" />
      <g stroke="#8A6A4A" strokeWidth="2.4" strokeLinecap="round">
        <path d="M 252 648 V 626 M 252 596 V 576 M 240 552 V 534 M 232 512 V 498" />
      </g>

      {/* canopy branches */}
      <g fill="none" stroke="#7B5B43" strokeLinecap="round">
        <path d="M 190 262 C 160 228 118 206 74 188" strokeWidth="14" />
        <path d="M 198 264 C 218 220 250 196 292 184" strokeWidth="10" />
        <path d="M 170 240 C 150 190 130 158 100 132" strokeWidth="8" />
        <path d="M 202 262 C 196 216 204 176 222 148" strokeWidth="7" />
        <path d="M 190 262 C 160 228 118 206 74 188" stroke="#B58B62" strokeWidth="2.4" opacity="0.55" />
      </g>

      {/* canopy */}
      <LeafCrown x={52} y={146} s={1.12} tone="deep" />
      <LeafCrown x={158} y={112} s={0.92} tone="mid" />
      <LeafCrown x={270} y={170} s={0.8} tone="sun" />
      <LeafCrown x={28} y={224} s={0.7} tone="mid" />
      <LeafCrown x={226} y={222} s={0.56} tone="gold" />
      <HangingVine x={34} y={236} len={78} sway={10} star />
      <HangingVine x={104} y={236} len={54} sway={8} />
      <HangingVine x={6} y={210} len={112} sway={12} />
      <HangingVine x={188} y={196} len={40} sway={7} />
      <Star4 x={250} y={98} r={7} fill="#F6D88A" />
      <Star4 x={318} y={196} r={5} fill="#FFF6D2" />

      {/* treehouse deck and branch */}
      <path d="M 192 520 C 242 504 318 500 396 504 L 396 520 C 324 518 254 524 208 538 Z" fill="#8A6646" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 204 552 C 242 538 282 526 320 514" fill="none" stroke="#7B5B43" strokeWidth="8" strokeLinecap="round" />
      <g>
        <rect x="180" y="494" width="218" height="11" rx="3" fill="#D7AE76" stroke={INK} strokeWidth="2.2" />
        <path d="M 198 494 V 505 M 218 494 V 505 M 238 494 V 505 M 258 494 V 505 M 278 494 V 505 M 298 494 V 505 M 318 494 V 505 M 338 494 V 505 M 358 494 V 505 M 378 494 V 505" stroke={INK} strokeWidth="1.2" opacity="0.35" />
        <path d="M 184 506 H 394" stroke="#7E5C40" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
        {/* deck shadow */}
        <path d="M 212 508 C 258 520 326 516 396 508 L 396 516 C 328 522 252 526 208 514 Z" fill={INK} opacity="0.14" />
      </g>

      {/* archive cabin */}
      <path d="M 212 496 L 214 374 C 236 364 310 362 344 372 L 348 496 Z" fill="#F4DDB4" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 214 462 C 260 470 310 468 348 458 L 348 496 L 212 496 Z" fill="#DDBA83" opacity="0.75" />
      {/* plank lines */}
      <g fill="none" stroke="#B88E5C" strokeWidth="1.4" opacity="0.55" strokeLinecap="round">
        <path d="M 228 374 C 226 410 226 446 228 482" />
        <path d="M 242 370 C 240 408 240 444 242 482" />
        <path d="M 258 367 C 256 406 256 444 258 482" />
        <path d="M 318 367 C 320 406 320 444 318 482" />
        <path d="M 332 370 C 334 408 334 444 332 482" />
        <path d="M 218 448 C 258 454 308 452 344 444" />
      </g>
      {/* corner posts */}
      <path d="M 210 496 V 374 H 219 V 496 Z" fill="#7E5C40" stroke={INK} strokeWidth="1.8" />
      <path d="M 340 496 V 372 H 350 V 496 Z" fill="#7E5C40" stroke={INK} strokeWidth="1.8" />
      {/* stone footing */}
      <g fill="#CBBBA3" stroke="#8F806D" strokeWidth="1.2">
        <rect x="216" y="484" width="22" height="11" rx="3" />
        <rect x="240" y="484" width="26" height="11" rx="3" />
        <rect x="268" y="485" width="22" height="10" rx="3" />
        <rect x="292" y="485" width="24" height="10" rx="3" />
        <rect x="318" y="484" width="26" height="11" rx="3" />
      </g>

      {/* arched door */}
      <path d="M 226 496 V 446 C 226 426 264 426 264 446 V 496 Z" fill="#6B4E3A" stroke={INK} strokeWidth="2.2" />
      <path d="M 231 496 V 448 C 231 433 259 433 259 448 V 496 Z" fill="#24756C" stroke={INK} strokeWidth="1.8" />
      <path d="M 240 496 V 438 M 250 496 V 438" stroke="#0F5952" strokeWidth="1.5" opacity="0.75" />
      <path d="M 236 462 V 448 C 236 439 254 439 254 448 V 462 Z" fill="#FCE3A0" stroke={INK} strokeWidth="1.4" />
      <circle cx="254" cy="474" r="2.6" fill="#EFBF3E" stroke={INK} strokeWidth="1" />
      <path d="M 224 496 H 266" stroke="#8A6A4A" strokeWidth="3" strokeLinecap="round" />

      {/* main round window with shutters */}
      <circle cx="300" cy="424" r="43" fill="#F6D88A" opacity="0.24" />
      <circle cx="300" cy="424" r="30" fill="#B9822B" stroke={INK} strokeWidth="2.2" />
      <circle cx="300" cy="424" r="24" fill="#FBE3A4" stroke={INK} strokeWidth="1.8" />
      <path d="M 290 411 C 294 405 304 403 312 406" fill="none" stroke="#FFF6D8" strokeWidth="3.2" strokeLinecap="round" opacity="0.9" />
      <path d="M 300 400 V 448 M 276 424 H 324" stroke="#8A5A32" strokeWidth="2.2" />
      <circle cx="300" cy="424" r="4.2" fill="#B9822B" stroke={INK} strokeWidth="1.2" />
      {/* shutters */}
      <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
        <path d="M 266 402 L 276 405 V 443 L 266 446 Z" fill="#2F877B" />
        <path d="M 324 405 L 334 402 V 446 L 324 443 Z" fill="#2F877B" />
        <path d="M 268 412 H 274 M 268 422 H 274 M 268 432 H 274 M 326 412 H 332 M 326 422 H 332 M 326 432 H 332" stroke="#175A52" strokeWidth="1.4" opacity="0.8" />
      </g>
      {/* window box */}
      <rect x="270" y="454" width="60" height="10" rx="3" fill="#8A6646" stroke={INK} strokeWidth="1.8" />
      <path d="M 280 454 V 446 M 292 454 V 444 M 304 454 V 447 M 318 454 V 444" stroke="#3E7F68" strokeWidth="2" strokeLinecap="round" />
      <circle cx="280" cy="444" r="3.2" fill="#F7C6CF" />
      <circle cx="292" cy="442" r="3.4" fill="#FFF9EC" />
      <circle cx="304" cy="445" r="3.2" fill="#FBE08A" />
      <circle cx="318" cy="442" r="3.4" fill="#F7C6CF" />

      {/* small upper round window */}
      <circle cx="296" cy="388" r="11" fill="#B9822B" stroke={INK} strokeWidth="1.8" />
      <circle cx="296" cy="388" r="7.4" fill="#FBE3A4" stroke={INK} strokeWidth="1.3" />
      <path d="M 296 381 V 395 M 289 388 H 303" stroke="#8A5A32" strokeWidth="1.6" />

      {/* sweeping moss roof */}
      <path
        d="M 180 360 C 200 330 232 306 268 294 C 310 280 348 292 380 324 L 394 343 C 366 341 348 351 334 366 C 314 345 288 335 262 339 C 236 343 212 353 196 372 Z"
        fill="#2F7D6B"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 196 356 C 216 329 242 312 272 302 C 308 290 340 300 366 322 C 338 308 308 304 280 312 C 250 320 222 338 204 362 Z"
        fill="#6CB095"
        opacity="0.64"
      />
      <path d="M 280 292 C 322 282 354 298 380 324 L 394 343 C 370 342 352 350 338 362 C 326 342 304 330 286 326 Z" fill="#1E5B4F" opacity="0.35" />
      {/* shingle scallops */}
      <g fill="none" stroke="#1E5B4F" strokeWidth="2" strokeLinecap="round" opacity="0.62">
        <path d="M 214 346 q 11 9 22 0 M 236 334 q 11 9 22 0 M 258 322 q 11 9 22 0 M 282 314 q 11 9 22 0 M 306 314 q 11 9 22 0 M 330 324 q 11 8 22 0 M 352 338 q 10 7 20 0" />
        <path d="M 224 358 q 11 8 22 0 M 246 346 q 11 8 22 0 M 270 336 q 11 8 22 0 M 294 332 q 11 8 22 0 M 320 336 q 11 8 22 0" />
      </g>
      <path d="M 180 360 C 200 330 232 306 268 294 C 310 280 348 292 380 324" fill="none" stroke="#9AD0B2" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <path d="M 196 372 C 212 353 236 343 262 339 C 288 335 314 345 334 366 C 348 351 366 341 394 343" fill="none" stroke="#C9774E" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M 184 358 C 176 354 174 346 180 342 C 184 346 186 350 188 354" fill="none" stroke="#C9774E" strokeWidth="3" strokeLinecap="round" />
      {/* moss tufts on the eave */}
      <g fill="#76B399">
        <circle cx="228" cy="360" r="4.4" />
        <circle cx="236" cy="357" r="3.2" />
        <circle cx="356" cy="354" r="4" />
        <circle cx="365" cy="350" r="3" />
      </g>

      {/* pennant finial */}
      <path d="M 326 290 V 258" stroke="#6B4E3A" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 326 260 L 356 269 L 326 278 Z" fill="#E8835E" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="335" cy="269" r="2.4" fill="#FBE08A" />
      <path d="M 326 258 l-2 4 l4 0 z" fill="#EFBF3E" />

      {/* copper stovepipe and smoke */}
      <rect x="246" y="258" width="14" height="54" fill="#B86B4C" stroke={INK} strokeWidth="2" />
      <rect x="242" y="252" width="22" height="7" rx="2" fill="#8A4F38" stroke={INK} strokeWidth="1.8" />
      <path d="M 250 270 H 258 M 250 288 H 258" stroke="#E2A583" strokeWidth="1.8" opacity="0.7" />
      <path d="M 253 244 C 240 234 266 224 250 210 C 238 200 258 194 252 184" fill="none" stroke="#8E9E9C" strokeWidth="3" strokeLinecap="round" opacity="0.55" />

      {/* brass telescope on the deck */}
      <g transform="translate(362 494)">
        <path d="M0 0 L-14 -32 M0 0 L14 -32 M0 0 L0 -38" stroke="#6B4E3A" strokeWidth="2.4" strokeLinecap="round" />
        <g transform="rotate(-28 0 -42)">
          <rect x="-22" y="-47" width="46" height="10" rx="5" fill="#D9A441" stroke={INK} strokeWidth="2" />
          <rect x="6" y="-49" width="10" height="14" rx="2" fill="#F7E1A1" stroke={INK} strokeWidth="1.7" />
          <rect x="-18" y="-47" width="7" height="10" fill="#2F877B" stroke={INK} strokeWidth="1.4" />
          <rect x="-28" y="-45" width="8" height="6" rx="2" fill="#8A5A32" stroke={INK} strokeWidth="1.5" />
        </g>
        <circle cx="0" cy="-42" r="4" fill="#EFBF3E" stroke={INK} strokeWidth="1.4" />
      </g>
      <Star4 x={390} y={442} r={5} fill="#F6D88A" opacity={0.9} />

      {/* deck railing on the right */}
      <g fill="none" stroke="#7E5C40" strokeWidth="2.4" strokeLinecap="round">
        <path d="M 350 494 V 474 M 370 494 V 472 M 390 494 V 474" />
        <path d="M 346 476 C 362 470 378 470 394 474" />
      </g>
      <circle cx="350" cy="473" r="2.6" fill="#EFBF3E" />
      <circle cx="390" cy="473" r="2.6" fill="#EFBF3E" />

      {/* hanging lanterns from the eave */}
      <HangingLantern x={398} y={346} s={0.86} drop={20} />
      <path d="M 394 344 C 408 366 408 394 398 420" fill="none" stroke="#6B4E3A" strokeWidth="1.7" strokeLinecap="round" />
      <HangingLantern x={402} y={384} s={0.68} drop={10} />
      <HangingLantern x={400} y={414} s={0.6} drop={8} />

      {/* ivy on the cabin corner */}
      <g>
        <path d="M 344 490 C 352 462 338 438 346 410 C 352 392 344 378 348 362" fill="none" stroke="#3B7F5E" strokeWidth="3" strokeLinecap="round" />
        {[
          [352, 470, 34],
          [342, 448, -30],
          [352, 428, 28],
          [342, 408, -24],
          [350, 388, 22],
          [344, 372, -18],
        ].map(([lx, ly, rot], i) => (
          <ellipse key={i} cx={lx} cy={ly} rx="7.5" ry="3.4" transform={`rotate(${rot} ${lx} ${ly})`} fill={i % 2 ? "#67AD91" : "#3E8470"} />
        ))}
        <circle cx="348" cy="438" r="3.4" fill="#F7C6CF" opacity="0.9" />
        <circle cx="352" cy="400" r="3" fill="#FBE08A" opacity="0.9" />
      </g>

      {/* small hanging deck sign */}
      <g>
        <path d="M 368 508 V 520 M 390 508 V 520" stroke="#6B4E3A" strokeWidth="1.6" />
        <rect x="362" y="520" width="34" height="20" rx="4" fill="#F2DAB0" stroke={INK} strokeWidth="1.8" />
        <path d="M 369 527 C 373 524 377 524 379 527 C 381 524 385 524 389 527 V 535 C 385 532 381 532 379 535 C 377 532 373 532 369 535 Z" fill="none" stroke="#15786F" strokeWidth="1.6" strokeLinejoin="round" />
        <Star4 x={379} y={524} r={2.6} fill="#EFBF3E" />
      </g>

      {/* branch for Tutor */}
      <path d="M 204 592 C 244 600 292 608 344 606 C 366 606 384 604 400 598 L 400 609 C 374 619 336 621 292 621 C 254 621 224 614 202 606 Z" fill="#946F4C" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M 216 596 C 260 607 330 610 392 602" fill="none" stroke="#C69A6B" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      <path d="M 340 612 C 350 608 360 610 366 614 C 356 618 346 618 340 612 Z" fill="#6BA88A" />
      <ellipse cx="398" cy="602" rx="9" ry="4" transform="rotate(-24 398 602)" fill="#67AD91" />
      <ellipse cx="407" cy="612" rx="8" ry="3.6" transform="rotate(22 407 612)" fill="#3E8470" />

      {/* Tutor on the branch */}
      <g transform="translate(228 462) scale(0.76)">{tutor}</g>
      <ellipse cx="300" cy="604" rx="56" ry="5" fill={INK} opacity="0.1" />

      {/* foreground plants */}
      <HeroFern x={28} y={706} s={1.12} c="#357563" l="#6FAE92" />
      <HeroFern x={316} y={716} s={0.9} flip c="#3F7F6E" l="#76B399" />
      <HeroFern x={404} y={710} s={0.8} c="#3F7F6E" l="#6FAE92" />
      <StarBlossom x={76} y={690} s={0.95} stem={34} color="#FBE7B2" center="#E8835E" />
      <StarBlossom x={272} y={698} s={0.82} stem={28} color="#FFF9EC" center="#EFBF3E" />
      <StarBlossom x={398} y={682} s={0.8} stem={30} color="#F7C6CF" center="#E8835E" />
      <StarBlossom x={194} y={706} s={0.6} stem={18} color="#D9EDE7" center="#EFBF3E" />
      <g stroke="#5A9A8A" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" fill="none">
        <path d="M 54 690 l -4 -11 M 62 692 l 0 -13 M 70 690 l 4 -10 M 292 700 l -4 -11 M 300 702 l 0 -13 M 308 700 l 4 -10 M 374 690 l -4 -10 M 382 692 l 0 -12 M 390 690 l 4 -9" />
      </g>
      <g fill="#C9B79A">
        <ellipse cx="230" cy="700" rx="11" ry="4.4" />
        <ellipse cx="250" cy="706" rx="8" ry="3.4" fill="#A9B9AC" />
        <ellipse cx="12" cy="712" rx="12" ry="4.4" fill="#A9B9AC" />
      </g>
      <GlowDots points={[[58, 594, 2.2], [232, 540, 2], [360, 462, 2.2], [90, 660, 1.8], [388, 596, 2]]} />
    </g>
  );
}

/* --------------------------------------------------------------------------
   Right tree: lantern lookout, rope bridge and Dispatch
   -------------------------------------------------------------------------- */

function StarwoodLookout({ dispatch }: { dispatch: ReactNode }) {
  const bridgePoints = Array.from({ length: 12 }, (_, index) => {
    const t = index / 11;
    const u = 1 - t;
    const x = u * u * 118 + 2 * u * t * 58 + t * t * 6;
    const y = u * u * 520 + 2 * u * t * 548 + t * t * 544;
    const dx = 2 * u * (58 - 118) + 2 * t * (6 - 58);
    const dy = 2 * u * (548 - 520) + 2 * t * (544 - 548);
    return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
  });
  const rope = "M 118 520 Q 58 548 6 544";
  const handrail = "M 118 490 Q 58 518 6 514";

  return (
    <g>
      {/* root mound */}
      <path
        d="M -10 700 C 40 680 110 674 170 686 C 230 668 300 662 360 676 C 392 684 416 698 438 704 L 438 728 L -10 728 Z"
        fill="#8FC2A9"
      />
      <path
        d="M -10 714 C 80 692 160 696 226 706 C 300 690 372 696 438 716 L 438 728 L -10 728 Z"
        fill="#5E9F88"
      />
      <path
        d="M 42 700 C 110 684 178 684 236 696 C 296 680 356 682 408 696"
        fill="none"
        stroke="#A7D2BC"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* roots */}
      <path
        d="M 304 646 C 268 662 226 684 176 700 C 216 710 270 706 316 690 Z"
        fill="#6F513C"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M 382 642 C 404 660 424 680 440 694 L 440 710 C 412 702 384 684 360 664 Z"
        fill="#7A5A43"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M 196 698 C 234 686 268 670 296 652" fill="none" stroke="#B58B62" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />

      {/* tall trunk */}
      <path
        d="M 300 706 C 286 678 280 650 284 614 C 288 568 296 520 300 470 C 304 420 308 366 314 312 C 318 276 326 246 338 216 L 382 232 C 370 264 364 300 362 340 C 360 392 358 438 362 486 C 366 534 376 578 392 616 C 404 646 420 668 440 684 L 440 710 C 402 714 352 712 300 706 Z"
        fill="#7A5A43"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M 314 312 C 308 366 304 420 300 470 C 296 520 288 568 284 614 C 280 650 286 678 300 706 L 330 708 C 318 664 316 620 320 580 C 326 526 332 480 334 432 C 336 388 340 344 348 310 Z"
        fill="#4E392B"
        opacity="0.42"
      />
      <g fill="none" strokeLinecap="round">
        <path d="M 352 292 C 346 360 342 430 344 500" stroke="#C59B6E" strokeWidth="2.4" opacity="0.5" />
        <path d="M 336 302 C 330 372 328 440 330 508" stroke="#4E392B" strokeWidth="2" opacity="0.32" />
        <path d="M 360 540 C 368 586 382 630 398 660" stroke="#C59B6E" strokeWidth="2.2" opacity="0.45" />
        <path d="M 300 628 C 312 652 330 676 350 696" stroke="#4E392B" strokeWidth="2" opacity="0.3" />
        <path d="M 322 590 C 318 632 322 670 334 704" stroke="#D3A878" strokeWidth="2.2" opacity="0.45" />
      </g>
      <g transform="translate(344 418)">
        <ellipse rx="8" ry="12" fill="#4E392B" opacity="0.5" />
        <path d="M-4 -6 C 4 -7 6 2 1 5 C -4 8 -7 3 -4 -2" fill="none" stroke="#C59B6E" strokeWidth="1.7" strokeLinecap="round" opacity="0.55" />
      </g>
      <path d="M 358 486 C 370 500 364 530 372 560" fill="none" stroke="#6BA88A" strokeWidth="9" strokeLinecap="round" opacity="0.8" />

      {/* canopy branches */}
      <g fill="none" strokeLinecap="round">
        <path d="M 338 238 C 364 202 398 178 434 162" stroke="#6B4E3A" strokeWidth="13" />
        <path d="M 348 236 C 332 192 304 166 272 148" stroke="#6B4E3A" strokeWidth="9" />
        <path d="M 360 266 C 392 232 416 220 440 214" stroke="#6B4E3A" strokeWidth="8" />
        <path d="M 338 238 C 364 202 398 178 434 162" stroke="#B58B62" strokeWidth="2.2" opacity="0.5" />
      </g>

      {/* canopy */}
      <LeafCrown x={328} y={122} s={1.08} tone="night" />
      <LeafCrown x={246} y={158} s={0.82} tone="deep" />
      <LeafCrown x={404} y={208} s={0.7} tone="sun" />
      <LeafCrown x={296} y={78} s={0.62} tone="mid" />
      <HangingVine x={224} y={192} len={62} sway={8} star />
      <HangingVine x={392} y={204} len={74} sway={10} />
      <HangingVine x={424} y={160} len={88} sway={9} star />
      <Star4 x={250} y={92} r={5.5} fill="#F6D88A" />
      <Star4 x={374} y={150} r={4.6} fill="#FFF6D2" />

      {/* rope bridge (behind the deck) */}
      <g>
        {/* bridge shadow */}
        <path d="M 118 530 Q 58 560 6 556" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" opacity="0.1" />
        {bridgePoints.map((point, index) => (
          <rect
            key={index}
            x={point.x - 7}
            y={point.y - 2.4}
            width="14"
            height="4.8"
            rx="1.6"
            fill={index % 2 ? "#D7AE76" : "#E4C18C"}
            stroke={INK}
            strokeWidth="1.3"
            transform={`rotate(${point.angle} ${point.x} ${point.y})`}
          />
        ))}
        <path d={rope} fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        <path d={rope} fill="none" stroke="#C69A6B" strokeWidth="2" strokeLinecap="round" />
        <path d={handrail} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d={handrail} fill="none" stroke="#C69A6B" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M 112 494 V 523 M 92 500 V 537 M 72 505 V 543 M 50 508 V 546 M 28 508 V 545" stroke="#8A6A4A" strokeWidth="1.7" strokeLinecap="round" />
      </g>

      {/* anchor post with lantern */}
      <g>
        <path d="M 4 548 L 12 542 L 22 548 L 22 668 L 4 668 Z" fill="#8A6646" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 8 556 C 10 580 10 604 8 630" fill="none" stroke="#C69A6B" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <path d="M 20 552 C 32 552 38 560 38 568" fill="none" stroke="#6B4E3A" strokeWidth="3" strokeLinecap="round" />
        <HangingLantern x={38} y={566} s={0.86} drop={10} />
        <path d="M 4 660 C 14 656 24 660 28 668 L 4 668 Z" fill="#6BA88A" opacity="0.85" />
        <path d="M 6 610 C 20 606 30 612 28 622 C 18 626 8 622 6 610 Z" fill="#F2DAB0" stroke={INK} strokeWidth="1.6" />
        <path d="M 12 615 l 4 3 l -4 3 M 18 615 l 4 3 l -4 3" fill="none" stroke="#15786F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* deck and supports */}
      <path d="M 130 552 C 190 538 264 530 330 534 L 330 548 C 266 544 196 552 142 566 Z" fill="#755540" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <g>
        <rect x="104" y="512" width="252" height="11" rx="3" fill="#D7AE76" stroke={INK} strokeWidth="2.2" />
        <path d="M 122 512 V 523 M 142 512 V 523 M 162 512 V 523 M 182 512 V 523 M 202 512 V 523 M 222 512 V 523 M 242 512 V 523 M 262 512 V 523 M 282 512 V 523 M 302 512 V 523 M 322 512 V 523 M 342 512 V 523" stroke={INK} strokeWidth="1.2" opacity="0.35" />
        <path d="M 108 524 H 352" stroke="#7E5C40" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
        <path d="M 136 526 C 188 538 270 534 352 524 L 352 533 C 272 541 188 545 130 531 Z" fill={INK} opacity="0.14" />
      </g>

      {/* lower tower room */}
      <path d="M 184 512 C 180 476 182 442 190 416 C 220 406 300 404 332 414 C 340 440 342 474 338 512 Z" fill="#EFD6AD" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 184 482 C 226 490 294 488 340 478 L 338 512 L 184 512 Z" fill="#D8B27C" opacity="0.72" />
      <g fill="none" stroke="#B88E5C" strokeWidth="1.4" opacity="0.55" strokeLinecap="round">
        <path d="M 204 416 C 200 446 200 474 204 500" />
        <path d="M 224 412 C 220 444 220 474 224 502" />
        <path d="M 304 412 C 308 444 308 474 304 502" />
        <path d="M 324 416 C 330 446 330 474 326 500" />
        <path d="M 188 456 C 230 462 294 460 338 452" />
      </g>
      <path d="M 180 512 C 180 478 182 444 190 416 L 199 416 C 191 446 189 478 189 512 Z" fill="#6B4E3A" stroke={INK} strokeWidth="1.8" />
      <path d="M 330 512 C 334 478 333 444 332 414 L 342 414 C 344 444 344 478 340 512 Z" fill="#6B4E3A" stroke={INK} strokeWidth="1.8" />
      {/* stone footing */}
      <g fill="#CBBBA3" stroke="#8F806D" strokeWidth="1.2">
        <rect x="190" y="500" width="26" height="11" rx="3" />
        <rect x="218" y="500" width="28" height="11" rx="3" />
        <rect x="248" y="501" width="26" height="10" rx="3" />
        <rect x="276" y="501" width="26" height="10" rx="3" />
        <rect x="304" y="500" width="28" height="11" rx="3" />
      </g>

      {/* arched door */}
      <path d="M 200 512 V 468 C 200 450 228 450 228 468 V 512 Z" fill="#6B4E3A" stroke={INK} strokeWidth="2" />
      <path d="M 204 512 V 470 C 204 457 224 457 224 470 V 512 Z" fill="#24756C" stroke={INK} strokeWidth="1.7" />
      <path d="M 210 512 V 463 M 218 512 V 463" stroke="#0F5952" strokeWidth="1.4" opacity="0.75" />
      <circle cx="220" cy="488" r="2.4" fill="#EFBF3E" stroke={INK} strokeWidth="1" />
      <path d="M 198 512 H 230" stroke="#8A6A4A" strokeWidth="3" strokeLinecap="round" />

      {/* main arched window with glow */}
      <circle cx="274" cy="462" r="46" fill="#F6D88A" opacity="0.24" />
      <path d="M 244 494 V 460 C 244 430 304 430 304 460 V 494 Z" fill="#B9822B" stroke={INK} strokeWidth="2.2" />
      <path d="M 250 494 V 462 C 250 438 298 438 298 462 V 494 Z" fill="#FBE3A4" stroke={INK} strokeWidth="1.8" />
      <path d="M 260 452 C 264 446 274 444 282 447" fill="none" stroke="#FFF6D8" strokeWidth="3.2" strokeLinecap="round" opacity="0.9" />
      {/* books in the window */}
      <g stroke="#8A5A32" strokeWidth="1.6" strokeLinecap="round" opacity="0.7">
        <path d="M 262 486 V 472 M 268 486 V 469 M 284 486 V 471 M 289 486 V 474" />
      </g>
      <path d="M 274 438 V 494 M 250 468 H 298" stroke="#8A5A32" strokeWidth="2.2" />
      {/* shutters */}
      <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
        <path d="M 232 442 L 243 446 V 490 L 232 494 Z" fill="#2F877B" />
        <path d="M 305 446 L 316 442 V 494 L 305 490 Z" fill="#2F877B" />
        <path d="M 234 452 H 241 M 234 464 H 241 M 234 476 H 241 M 307 452 H 314 M 307 464 H 314 M 307 476 H 314" stroke="#175A52" strokeWidth="1.4" opacity="0.8" />
      </g>
      {/* window box */}
      <rect x="242" y="495" width="64" height="10" rx="3" fill="#8A6646" stroke={INK} strokeWidth="1.8" />
      <path d="M 252 495 V 487 M 264 495 V 485 M 278 495 V 488 M 294 495 V 485" stroke="#3E7F68" strokeWidth="2" strokeLinecap="round" />
      <circle cx="252" cy="485" r="3.2" fill="#FBE08A" />
      <circle cx="264" cy="483" r="3.4" fill="#F7C6CF" />
      <circle cx="278" cy="486" r="3.2" fill="#FFF9EC" />
      <circle cx="294" cy="483" r="3.4" fill="#FBE08A" />

      {/* divider eave / gallery floor */}
      <path d="M 168 422 C 208 404 322 402 356 420 L 348 434 C 314 418 212 420 178 436 Z" fill="#3C8B7B" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <g fill="#C9774E">
        <circle cx="192" cy="421" r="2" />
        <circle cx="226" cy="414" r="2" />
        <circle cx="268" cy="411" r="2" />
        <circle cx="310" cy="412" r="2" />
        <circle cx="340" cy="419" r="2" />
      </g>

      {/* upper lantern gallery */}
      <path d="M 218 404 L 222 332 C 240 322 298 322 318 332 L 324 404 Z" fill="#F1D9B0" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 218 404 L 222 332 L 231 330 L 228 404 Z" fill="#7E5C40" stroke={INK} strokeWidth="1.8" />
      <path d="M 316 404 L 318 332 L 327 334 L 325 404 Z" fill="#7E5C40" stroke={INK} strokeWidth="1.8" />
      {/* two slim gallery windows */}
      <g>
        <path d="M 238 388 V 356 C 238 346 254 346 254 356 V 388 Z" fill="#FBE3A4" stroke={INK} strokeWidth="1.8" />
        <path d="M 246 350 V 388 M 238 370 H 254" stroke="#8A5A32" strokeWidth="1.7" />
        <path d="M 284 388 V 356 C 284 346 300 346 300 356 V 388 Z" fill="#FBE3A4" stroke={INK} strokeWidth="1.8" />
        <path d="M 292 350 V 388 M 284 370 H 300" stroke="#8A5A32" strokeWidth="1.7" />
        <circle cx="268" cy="372" r="10" fill="#B9822B" stroke={INK} strokeWidth="1.7" />
        <circle cx="268" cy="372" r="6.4" fill="#FBE3A4" stroke={INK} strokeWidth="1.2" />
        <path d="M 268 366 V 378 M 262 372 H 274" stroke="#8A5A32" strokeWidth="1.5" />
      </g>
      {/* gallery balcony floor + railing */}
      <rect x="168" y="398" width="188" height="9" rx="3" fill="#D7AE76" stroke={INK} strokeWidth="2" />
      <g fill="none" stroke="#7E5C40" strokeWidth="2.3" strokeLinecap="round">
        <path d="M 172 398 V 380 M 204 398 V 378 M 238 398 V 378 M 290 398 V 378 M 322 398 V 378 M 352 398 V 380" />
        <path d="M 168 382 C 210 376 314 374 356 380" />
      </g>
      <g fill="#EFBF3E">
        <circle cx="172" cy="379" r="2.4" />
        <circle cx="352" cy="379" r="2.4" />
      </g>

      {/* copper pagoda roof */}
      <path
        d="M 154 306 C 184 302 208 292 226 270 C 244 250 258 236 272 226 C 288 238 304 254 322 274 C 340 294 362 302 388 300 L 372 326 C 350 322 330 330 314 342 C 296 328 280 322 266 324 C 246 322 226 332 206 346 L 190 322 Z"
        fill="#C86F4C"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 272 226 C 288 238 304 254 322 274 C 340 294 362 302 388 300 L 372 326 C 350 322 330 330 314 342 C 296 328 280 322 266 324 Z"
        fill="#9E4F39"
        opacity="0.5"
      />
      <path
        d="M 232 278 C 244 258 258 242 272 232 C 280 242 288 252 296 264 C 280 252 264 250 250 260 C 242 266 236 274 232 278 Z"
        fill="#F0B58F"
        opacity="0.55"
      />
      {/* patina strips */}
      <path d="M 160 307 C 190 303 212 290 230 270 C 248 250 260 238 272 228 C 286 240 302 256 320 275 C 338 294 360 302 384 301" fill="none" stroke="#66B29E" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <path d="M 190 322 C 208 310 226 302 246 300 M 296 300 C 318 304 338 314 354 324" fill="none" stroke="#66B29E" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      {/* roof tiles */}
      <g fill="none" stroke="#7E3E2E" strokeWidth="2" strokeLinecap="round" opacity="0.6">
        <path d="M 210 304 q 10 9 20 0 M 230 288 q 10 9 20 0 M 250 272 q 10 9 20 0 M 288 266 q 10 9 20 0 M 308 282 q 10 9 20 0 M 328 298 q 10 8 20 0" />
        <path d="M 218 320 q 10 8 20 0 M 238 306 q 10 8 20 0 M 260 294 q 10 8 20 0 M 300 294 q 10 8 20 0 M 322 308 q 10 8 20 0 M 342 320 q 10 7 20 0" />
      </g>
      {/* upturned eave curls */}
      <path d="M 154 306 C 142 302 138 290 146 282 C 150 288 154 294 160 298" fill="none" stroke="#C86F4C" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M 388 300 C 400 296 404 284 396 276 C 392 282 388 288 382 292" fill="none" stroke="#C86F4C" strokeWidth="3.4" strokeLinecap="round" />
      <g fill="#EFBF3E" stroke={INK} strokeWidth="1.2">
        <circle cx="146" cy="281" r="3.2" />
        <circle cx="396" cy="275" r="3.2" />
      </g>

      {/* star finial */}
      <path d="M 272 226 V 194" stroke="#6B4E3A" strokeWidth="2.8" strokeLinecap="round" />
      <Star4 x={272} y={184} r={13} fill="#F6D88A" />
      <circle cx="272" cy="184" r="4.6" fill="#E8835E" stroke={INK} strokeWidth="1.4" />
      <path d="M 258 200 C 264 194 280 194 286 200" fill="none" stroke="#EFBF3E" strokeWidth="2.6" strokeLinecap="round" />

      {/* hanging star lanterns from the eaves */}
      <HangingLantern x={164} y={340} s={0.9} drop={22} />
      <HangingLantern x={380} y={334} s={0.9} drop={20} />
      <path d="M 172 398 V 414 M 200 398 V 410 M 342 398 V 410 M 350 398 V 416" stroke="#6B4E3A" strokeWidth="1.6" />
      <g>
        <path d="M 172 414 l 6 6 l -6 6 l -6 -6 z" fill="#F8D98C" stroke={INK} strokeWidth="1.4" />
        <path d="M 200 410 l 5 5 l -5 5 l -5 -5 z" fill="#F8D98C" stroke={INK} strokeWidth="1.3" />
        <path d="M 342 410 l 5 5 l -5 5 l -5 -5 z" fill="#F8D98C" stroke={INK} strokeWidth="1.3" />
        <path d="M 350 416 l 6 6 l -6 6 l -6 -6 z" fill="#F8D98C" stroke={INK} strokeWidth="1.4" />
      </g>
      {/* star mobile under the roof */}
      <path d="M 268 324 V 344 M 290 320 V 338" stroke="#6B4E3A" strokeWidth="1.5" />
      <Star4 x={268} y={348} r={5.5} fill="#FBE08A" />
      <Star4 x={290} y={342} r={4.2} fill="#F7C6CF" />

      {/* ivy on the right post and trunk */}
      <g>
        <path d="M 348 508 C 360 480 350 454 358 430 C 364 410 358 392 364 372" fill="none" stroke="#3B7F5E" strokeWidth="3" strokeLinecap="round" />
        {[
          [358, 492, 28],
          [350, 468, -28],
          [360, 446, 26],
          [352, 424, -22],
          [362, 402, 20],
        ].map(([lx, ly, rot], i) => (
          <ellipse key={i} cx={lx} cy={ly} rx="8" ry="3.4" transform={`rotate(${rot} ${lx} ${ly})`} fill={i % 2 ? "#67AD91" : "#3E8470"} />
        ))}
        <circle cx="354" cy="458" r="3.2" fill="#FBE08A" opacity="0.9" />
        <circle cx="360" cy="416" r="3" fill="#F7C6CF" opacity="0.9" />
      </g>

      {/* rope ladder from the right of the deck */}
      <g>
        <path d="M 358 522 C 364 574 374 630 386 686" fill="none" stroke="#8A6A4A" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 370 522 C 376 574 386 630 398 686" fill="none" stroke="#8A6A4A" strokeWidth="2.8" strokeLinecap="round" />
        {[544, 570, 596, 622, 648, 672].map((y, index) => {
          const x1 = 360 + (y - 522) * 0.17;
          const x2 = 372 + (y - 522) * 0.17;
          return (
            <path
              key={y}
              d={`M ${x1.toFixed(1)} ${y} L ${(x2 + 2).toFixed(1)} ${y - 4}`}
              stroke={index % 2 ? "#D7AE76" : "#E4C18C"}
              strokeWidth="4.4"
              strokeLinecap="round"
            />
          );
        })}
        <path d="M 384 522 C 392 520 400 524 402 532" fill="none" stroke="#6B4E3A" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Dispatch crossing the bridge */}
      <g transform="translate(20 436) scale(0.78)">{dispatch}</g>
      <ellipse cx="72" cy="548" rx="46" ry="4.4" fill={INK} opacity="0.1" />

      {/* foreground plants */}
      <HeroFern x={176} y={712} s={1.06} flip c="#357563" l="#6FAE92" />
      <HeroFern x={388} y={716} s={0.95} c="#3F7F6E" l="#76B399" />
      <HeroFern x={326} y={702} s={0.68} flip c="#3F7F6E" l="#6FAE92" />
      <StarBlossom x={212} y={698} s={0.95} stem={32} color="#F7C6CF" center="#E8835E" />
      <StarBlossom x={156} y={706} s={0.78} stem={26} color="#FFF9EC" center="#EFBF3E" />
      <StarBlossom x={412} y={688} s={0.82} stem={30} color="#FBE7B2" center="#E8835E" />
      <StarBlossom x={292} y={712} s={0.62} stem={18} color="#D9EDE7" center="#EFBF3E" />
      <g stroke="#5A9A8A" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" fill="none">
        <path d="M 188 698 l -4 -11 M 196 700 l 0 -13 M 204 698 l 4 -10 M 366 702 l -4 -10 M 374 704 l 0 -12 M 382 702 l 4 -9 M 58 704 l -4 -10 M 66 706 l 0 -12" />
      </g>
      <g fill="#C9B79A">
        <ellipse cx="32" cy="706" rx="10" ry="4" />
        <ellipse cx="346" cy="698" rx="11" ry="4.4" fill="#A9B9AC" />
        <ellipse cx="240" cy="708" rx="9" ry="3.6" fill="#A9B9AC" />
      </g>
      <GlowDots points={[[108, 472, 2], [336, 360, 2.2], [150, 606, 2], [400, 552, 2.2], [228, 652, 1.8]]} />
    </g>
  );
}

/* --------------------------------------------------------------------------
   Distant planets: three far worlds that fade into the bright blue horizon.
   A big cerulean cloud world rises behind the right treeline. A smaller
   cratered periwinkle world and a tiny pale-blue far world sit higher in the
   sky. Their lower edges melt into pale horizon haze, and their ivory cloud,
   soft cerulean and ink-blue rim match the Starwood palette. The sky stays
   bright, with no dark night, no sun and no planetary rings.
   -------------------------------------------------------------------------- */

type PlanetKind = "cloud" | "cratered" | "far";

function DistantPlanet({
  kind,
  x,
  y,
  r,
  rotate = 0,
}: {
  kind: PlanetKind;
  x: number;
  y: number;
  r: number;
  rotate?: number;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `world-${kind}-${name}-${uid}`;
  return (
    <g
      data-planet={kind}
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${r / 100})`}
    >
      <defs>
        {kind !== "far" && (
          <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.45" stopColor="#B8DAEA" stopOpacity="0.34" />
            <stop offset="1" stopColor="#B8DAEA" stopOpacity="0" />
          </radialGradient>
        )}
        {kind === "cloud" && (
          <>
            <radialGradient id={id("body")} cx="0.34" cy="0.28" r="0.84">
              <stop offset="0" stopColor="#F0F9FB" />
              <stop offset="0.26" stopColor="#C7E2EE" />
              <stop offset="0.54" stopColor="#95BFD8" />
              <stop offset="0.78" stopColor="#709CBC" />
              <stop offset="1" stopColor="#527B9C" />
            </radialGradient>
            <radialGradient id={id("depth")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0.5" stopColor="#3F6E98" stopOpacity="0" />
              <stop offset="0.8" stopColor="#3F6E98" stopOpacity="0.18" />
              <stop offset="1" stopColor="#315B85" stopOpacity="0.45" />
            </radialGradient>
            <linearGradient id={id("edge")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#39627F" stopOpacity="0.52" />
              <stop offset="0.62" stopColor="#4C7896" stopOpacity="0.3" />
              <stop offset="1" stopColor="#6C9BB8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={id("fade")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="0.42" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="0.62" stopColor="#FFFFFF" stopOpacity="0.86" />
              <stop offset="0.8" stopColor="#FFFFFF" stopOpacity="0.52" />
              <stop offset="0.93" stopColor="#FFFFFF" stopOpacity="0.16" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <mask
              id={id("mask")}
              maskUnits="userSpaceOnUse"
              x="-110"
              y="-110"
              width="220"
              height="220"
            >
              <rect
                x="-110"
                y="-110"
                width="220"
                height="220"
                fill={`url(#${id("fade")})`}
              />
            </mask>
            <clipPath id={id("clip")}>
              <circle r="100" />
            </clipPath>
          </>
        )}
        {kind === "cratered" && (
          <>
            <radialGradient id={id("body")} cx="0.34" cy="0.28" r="0.84">
              <stop offset="0" stopColor="#F4F6FD" />
              <stop offset="0.28" stopColor="#D2DDF2" />
              <stop offset="0.58" stopColor="#AEBFDE" />
              <stop offset="0.82" stopColor="#92A6CD" />
              <stop offset="1" stopColor="#8094BE" />
            </radialGradient>
            <radialGradient id={id("depth")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0.55" stopColor="#586C99" stopOpacity="0" />
              <stop offset="0.86" stopColor="#586C99" stopOpacity="0.14" />
              <stop offset="1" stopColor="#465B88" stopOpacity="0.3" />
            </radialGradient>
            <linearGradient id={id("edge")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#465B88" stopOpacity="0.5" />
              <stop offset="0.6" stopColor="#596F9B" stopOpacity="0.26" />
              <stop offset="1" stopColor="#8498BF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={id("fade")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="0.54" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="0.76" stopColor="#FFFFFF" stopOpacity="0.86" />
              <stop offset="0.91" stopColor="#FFFFFF" stopOpacity="0.36" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <mask
              id={id("mask")}
              maskUnits="userSpaceOnUse"
              x="-110"
              y="-110"
              width="220"
              height="220"
            >
              <rect
                x="-110"
                y="-110"
                width="220"
                height="220"
                fill={`url(#${id("fade")})`}
              />
            </mask>
            <clipPath id={id("clip")}>
              <circle r="100" />
            </clipPath>
          </>
        )}
        {kind === "far" && (
          <>
            <radialGradient id={id("body")} cx="0.34" cy="0.28" r="0.86">
              <stop offset="0" stopColor="#F7FBFC" />
              <stop offset="0.38" stopColor="#D2E7F0" />
              <stop offset="0.7" stopColor="#A9CADD" />
              <stop offset="1" stopColor="#88B1CB" />
            </radialGradient>
            <linearGradient id={id("fade")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="0.42" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="0.68" stopColor="#FFFFFF" stopOpacity="0.58" />
              <stop offset="0.87" stopColor="#FFFFFF" stopOpacity="0.16" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <mask
              id={id("mask")}
              maskUnits="userSpaceOnUse"
              x="-110"
              y="-110"
              width="220"
              height="220"
            >
              <rect
                x="-110"
                y="-110"
                width="220"
                height="220"
                fill={`url(#${id("fade")})`}
              />
            </mask>
          </>
        )}
      </defs>

      {kind === "cloud" && (
        <>
          <circle r="138" fill={`url(#${id("halo")})`} opacity="0.55" />
          <g mask={`url(#${id("mask")})`}>
            <circle r="100" fill={`url(#${id("body")})`} />
            <g clipPath={`url(#${id("clip")})`}>
              <path
                d="M -66 -26 C -48 -52 -20 -58 2 -44 C 18 -34 26 -10 14 6 C 2 22 -20 24 -36 14 C -54 2 -70 -8 -66 -26 Z"
                fill="#6E9FBE"
                opacity="0.36"
              />
              <path
                d="M 22 28 C 38 18 60 22 68 38 C 56 54 34 56 20 44 Z"
                fill="#6B9CBC"
                opacity="0.3"
              />
              <path
                d="M -8 -66 C 12 -42 46 -38 78 -52"
                fill="none"
                stroke="#E8F5FA"
                strokeWidth="10"
                strokeLinecap="round"
                opacity="0.34"
              />
              <path
                d="M -92 -34 C -66 -68 -14 -82 40 -66 C 62 -59 82 -46 94 -28 C 66 -44 34 -52 2 -48 C -34 -44 -66 -26 -82 -6 Z"
                fill="#F8FCFA"
                opacity="0.46"
              />
              <path
                d="M -96 18 C -72 42 -38 54 2 56 C 36 58 66 46 88 28 C 58 38 26 40 -4 34 C -42 28 -72 10 -96 18 Z"
                fill="#E8F5F9"
                opacity="0.4"
              />
              <path
                d="M -54 2 C -34 -12 -8 -14 10 -6 C -10 -2 -34 4 -54 2 Z"
                fill="#FFFFFF"
                opacity="0.42"
              />
              <path
                d="M 18 -26 C 34 -34 52 -32 64 -22 C 48 -24 32 -22 18 -26 Z"
                fill="#FFFFFF"
                opacity="0.36"
              />
              <path
                d="M -86 42 C -60 58 -28 68 4 70"
                fill="none"
                stroke="#5B87AA"
                strokeWidth="9"
                strokeLinecap="round"
                opacity="0.2"
              />
            </g>
            <circle r="100" fill={`url(#${id("depth")})`} />
            <path
              d="M -66 -46 C -48 -68 -20 -82 10 -84"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.36"
            />
            <circle r="100" fill="none" stroke={`url(#${id("edge")})`} strokeWidth="2.2" />
          </g>
        </>
      )}

      {kind === "cratered" && (
        <>
          <circle r="140" fill={`url(#${id("halo")})`} opacity="0.55" />
          <g mask={`url(#${id("mask")})`}>
            <circle r="100" fill={`url(#${id("body")})`} />
            <g clipPath={`url(#${id("clip")})`}>
              <circle cx="-68" cy="-58" r="40" fill="#7E93BE" opacity="0.22" />
              <path
                d="M -92 -72 C -80 -90 -55 -92 -40 -80"
                fill="none"
                stroke="#F2F6FE"
                strokeWidth="7.5"
                strokeLinecap="round"
                opacity="0.5"
              />
              <circle cx="60" cy="18" r="27.5" fill="#7E93BE" opacity="0.2" />
              <path
                d="M 40 7 C 50 -5 65 -5 78 2"
                fill="none"
                stroke="#F2F6FE"
                strokeWidth="6"
                strokeLinecap="round"
                opacity="0.44"
              />
              <circle cx="115" cy="-85" r="17.5" fill="#7E93BE" opacity="0.18" />
              <circle cx="-110" cy="58" r="22.5" fill="#7E93BE" opacity="0.2" />
              <circle cx="10" cy="108" r="32.5" fill="#7E93BE" opacity="0.17" />
              <path
                d="M -190 -75 C -120 -150 -20 -172 90 -150"
                fill="none"
                stroke="#FAFCFF"
                strokeWidth="22.5"
                strokeLinecap="round"
                opacity="0.28"
              />
            </g>
            <circle r="100" fill={`url(#${id("depth")})`} />
            <path
              d="M -70 -48 C -50 -72 -18 -85 15 -85"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.58"
            />
            <circle r="100" fill="none" stroke={`url(#${id("edge")})`} strokeWidth="3" />
          </g>
        </>
      )}

      {kind === "far" && (
        <g mask={`url(#${id("mask")})`} opacity="0.8">
          <circle r="100" fill={`url(#${id("body")})`} />
          <path
            d="M -80 -20 C -33 -53 33 -53 80 -20"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="15"
            strokeLinecap="round"
            opacity="0.36"
          />
          <path
            d="M -67 40 C -20 67 33 67 73 33"
            fill="none"
            stroke="#6F9EBB"
            strokeWidth="13"
            strokeLinecap="round"
            opacity="0.24"
          />
          <path
            d="M -60 -47 C -33 -73 0 -80 33 -73"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="9"
            strokeLinecap="round"
            opacity="0.52"
          />
        </g>
      )}
    </g>
  );
}

/* --------------------------------------------------------------------------
   Sky, distant planets, moon, orbits and stars
   -------------------------------------------------------------------------- */

function StarwoodSky() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `fgx-${name}-${uid}`;
  return (
    <svg
      className="px-forest__sky"
      viewBox="0 0 1440 860"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id("dawn")} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#D6E8F2" stopOpacity="0.92" />
          <stop offset="0.38" stopColor="#EBF3F2" stopOpacity="0.55" />
          <stop offset="0.64" stopColor="#FBF7EE" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={PAPER} stopOpacity="1" />
          <stop offset="0.62" stopColor={PAPER} stopOpacity="0.82" />
          <stop offset="1" stopColor={PAPER} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("teal")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#B9DFD2" stopOpacity="0.62" />
          <stop offset="1" stopColor="#B9DFD2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("distance")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8FBFDA" stopOpacity="0.62" />
          <stop offset="0.52" stopColor="#B6D7E8" stopOpacity="0.34" />
          <stop offset="1" stopColor="#D9EAF1" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("distanceSoft")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#A6CCE1" stopOpacity="0.46" />
          <stop offset="0.58" stopColor="#C9E2ED" stopOpacity="0.22" />
          <stop offset="1" stopColor="#E7F1F3" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("horizon")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B3D5E7" stopOpacity="0" />
          <stop offset="0.58" stopColor="#B5D7E8" stopOpacity="0.3" />
          <stop offset="1" stopColor="#FBF7EE" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("band")} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0" stopColor="#C7E4F0" stopOpacity="0" />
          <stop offset="0.35" stopColor="#D7EAF0" stopOpacity="0.5" />
          <stop offset="0.7" stopColor="#F4E7CE" stopOpacity="0.36" />
          <stop offset="1" stopColor="#F4E2B8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("moon")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FBE2A5" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FBE2A5" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1440" height="860" fill={`url(#${id("dawn")})`} />
      <ellipse cx="214" cy="424" rx="360" ry="300" fill={`url(#${id("teal")})`} />
      <ellipse cx="1120" cy="280" rx="640" ry="340" fill={`url(#${id("distance")})`} />
      <ellipse cx="200" cy="340" rx="430" ry="230" fill={`url(#${id("distanceSoft")})`} />
      <ellipse cx="1310" cy="646" rx="280" ry="230" fill={`url(#${id("teal")})`} opacity="0.8" />
      <rect y="225" width="1440" height="365" fill={`url(#${id("horizon")})`} />
      <ellipse cx="720" cy="424" rx="520" ry="352" fill={`url(#${id("halo")})`} />

      {/* milky band across the top */}
      <path
        d="M 40 200 C 330 44 760 28 1140 94 C 1288 118 1392 154 1440 188 L 1440 268 C 1308 210 1124 176 900 164 C 610 148 332 184 40 282 Z"
        fill={`url(#${id("band")})`}
        opacity="0.7"
      />

      {/* faint orbits */}
      <g fill="none" stroke="#17233d" strokeOpacity="0.15" strokeDasharray="2 10" strokeLinecap="round">
        <ellipse cx="720" cy="430" rx="664" ry="326" transform="rotate(-5 720 430)" />
        <ellipse cx="720" cy="430" rx="512" ry="246" transform="rotate(4 720 430)" opacity="0.72" />
      </g>
      {/* stars, kept off the headline */}
      <g>
        <Star4 x={302} y={84} r={7} fill="#EFBF3E" />
        <Star4 x={438} y={142} r={5} fill="#15786F" opacity={0.75} />
        <Star4 x={932} y={62} r={6} fill="#EFBF3E" />
        <Star4 x={1076} y={114} r={5} fill="#17233D" opacity={0.5} />
        <Star4 x={1308} y={72} r={8} fill="#EFBF3E" />
        <Star4 x={1392} y={244} r={6} fill="#15786F" opacity={0.8} />
        <Star4 x={146} y={288} r={6} fill="#EFBF3E" opacity={0.85} />
        <Star4 x={82} y={474} r={5} fill="#17233D" opacity={0.4} />
        <Star4 x={1360} y={616} r={6} fill="#EFBF3E" opacity={0.85} />
        <Star4 x={1318} y={712} r={5} fill="#15786F" opacity={0.7} />
        <Star4 x={360} y={198} r={4} fill="#17233D" opacity={0.35} />
        <Star4 x={966} y={190} r={4} fill="#EFBF3E" opacity={0.8} />
      </g>
      <g fill="#17233D" fillOpacity="0.3">
        <circle cx="248" cy="130" r="2.4" />
        <circle cx="844" cy="96" r="2.2" />
        <circle cx="992" cy="150" r="2" />
        <circle cx="1408" cy="132" r="2.4" />
        <circle cx="1280" cy="292" r="2.2" />
        <circle cx="66" cy="362" r="2.2" />
        <circle cx="122" cy="632" r="2" />
        <circle cx="1408" cy="486" r="2.4" />
        <circle cx="348" cy="80" r="1.8" />
        <circle cx="1064" cy="70" r="1.8" />
      </g>
      <g fill="#B9871C" fillOpacity="0.6">
        <circle cx="388" cy="96" r="2.4" />
        <circle cx="904" cy="128" r="2.2" />
        <circle cx="1132" cy="66" r="2.4" />
        <circle cx="1346" cy="168" r="2" />
        <circle cx="230" cy="218" r="2.2" />
        <circle cx="60" cy="556" r="2" />
        <circle cx="1384" cy="692" r="2.2" />
        <circle cx="1012" cy="82" r="1.8" />
      </g>

      {/* distant planets fading into the blue horizon sky */}
      <DistantPlanet kind="far" x={486} y={170} r={15} rotate={-12} />
      <DistantPlanet kind="cratered" x={700} y={108} r={40} rotate={14} />
      <DistantPlanet kind="cloud" x={1148} y={238} r={100} rotate={-8} />

      {/* soft horizon cloud veils */}
      <g>
        <path
          d="M 770 314 C 862 284 984 286 1082 300 C 1154 310 1224 312 1306 294 C 1254 324 1154 338 1058 328 C 958 318 866 334 770 314 Z"
          fill="#F8FBF7"
          opacity="0.5"
        />
        <path
          d="M 936 344 C 1008 326 1090 330 1166 342 C 1216 350 1262 348 1310 336 C 1268 364 1186 372 1106 362 C 1040 354 992 360 936 344 Z"
          fill="#D7EAF2"
          opacity="0.45"
        />
        <path
          d="M 60 304 C 148 280 242 284 324 298 C 264 318 176 320 100 330 C 82 326 68 320 60 304 Z"
          fill="#F8FBF7"
          opacity="0.42"
        />
        <path
          d="M 480 212 C 552 198 628 200 704 210 C 646 222 566 226 500 224 C 490 220 484 216 480 212 Z"
          fill="#FFFFFF"
          opacity="0.25"
        />
      </g>

      {/* crescent moon */}
      <g transform="translate(292 146)">
        <circle r="66" fill={`url(#${id("moon")})`} />
        <path
          d="M 12 -36 A 38 38 0 1 0 34 28 A 29 29 0 1 1 12 -36 Z"
          fill="#FFFDF6"
          stroke="#17233d"
          strokeOpacity="0.25"
          strokeWidth="1.8"
        />
        <Star4 x={44} y={-32} r={5.4} fill="#EFBF3E" />
      </g>
    </svg>
  );
}

function StarwoodCompact({ tutor, dispatch }: { tutor: ReactNode; dispatch: ReactNode }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `fgxc-${name}-${uid}`;
  return (
    <svg
      className="px-forest__compact"
      viewBox="0 0 760 560"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={id("halo")} cx="0.5" cy="0.46" r="0.66">
          <stop offset="0" stopColor="#FFFDF7" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#F1F4E8" stopOpacity="0.6" />
          <stop offset="1" stopColor="#E4F0E7" stopOpacity="0.15" />
        </radialGradient>
        <radialGradient id={id("teal")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#B9DFD2" stopOpacity="0.65" />
          <stop offset="1" stopColor="#B9DFD2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("distance")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8FBFDA" stopOpacity="0.6" />
          <stop offset="0.52" stopColor="#B6D7E8" stopOpacity="0.32" />
          <stop offset="1" stopColor="#D9EAF1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D9EAF2" stopOpacity="0.88" />
          <stop offset="0.45" stopColor="#EEF4F2" stopOpacity="0.4" />
          <stop offset="0.7" stopColor="#FBF7EE" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("ground")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9BCBB6" />
          <stop offset="1" stopColor="#78B29D" />
        </linearGradient>
      </defs>

      <rect width="760" height="560" fill="#FBF7EE" />
      <rect width="760" height="560" fill={`url(#${id("sky")})`} />
      <ellipse cx="380" cy="286" rx="380" ry="280" fill={`url(#${id("halo")})`} />
      <ellipse cx="150" cy="290" rx="210" ry="190" fill={`url(#${id("teal")})`} />
      <ellipse cx="402" cy="170" rx="330" ry="190" fill={`url(#${id("distance")})`} />

      {/* distant ridge */}
      <path
        d="M 0 438 C 110 410 190 430 280 444 C 360 456 430 430 500 438 C 590 448 670 424 760 436 L 760 560 L 0 560 Z"
        fill={`url(#${id("ground")})`}
        opacity="0.78"
      />
      <g fill="#A6D2BE" opacity="0.8">
        {[34, 92, 150, 242, 516, 584, 650, 712].map((x, index) => (
          <g key={x} transform={`translate(${x} ${424 + (index % 3) * 6})`}>
            <rect x="-2" y="-22" width="4" height="26" rx="2" fill="#7EAE98" />
            <path d="M0 -54 L16 -16 H-16 Z" fill={index % 2 ? "#9ACAB4" : "#8DC0AA"} />
            <path d="M0 -38 L12 -8 H-12 Z" fill={index % 2 ? "#8DC0AA" : "#9ACAB4"} />
          </g>
        ))}
      </g>

      {/* orbit lines and moon */}
      <g fill="none" stroke="#17233d" strokeOpacity="0.16" strokeDasharray="2 9" strokeLinecap="round">
        <ellipse cx="390" cy="270" rx="330" ry="176" transform="rotate(-6 390 270)" />
        <ellipse cx="390" cy="270" rx="246" ry="128" transform="rotate(4 390 270)" opacity="0.7" />
      </g>
      <g transform="translate(166 106)">
        <circle r="46" fill="#FBE2A5" opacity="0.28" />
        <path d="M 8 -25 A 27 27 0 1 0 24 20 A 20 20 0 1 1 8 -25 Z" fill="#FFFDF6" stroke="#17233d" strokeOpacity="0.25" strokeWidth="1.5" />
      </g>

      {/* distant planets in the open sky between the two trees */}
      <DistantPlanet kind="far" x={358} y={38} r={11} rotate={-12} />
      <DistantPlanet kind="cratered" x={288} y={70} r={20} rotate={14} />
      <DistantPlanet kind="cloud" x={404} y={110} r={48} rotate={-8} />

      {/* soft horizon cloud veils */}
      <g>
        <path
          d="M 220 178 C 270 162 334 164 384 174 C 430 182 470 180 506 170 C 462 192 396 198 342 190 C 296 184 256 188 220 178 Z"
          fill="#F8FBF7"
          opacity="0.44"
        />
        <path
          d="M 318 198 C 362 186 408 188 448 196 C 484 202 510 200 532 192 C 502 212 446 218 400 210 C 362 206 340 208 318 198 Z"
          fill="#D7EAF2"
          opacity="0.36"
        />
      </g>

      {/* a small path of stars linking the two worlds */}
      <g>
        <Star4 x={392} y={188} r={5} fill="#EFBF3E" />
        <Star4 x={366} y={244} r={3.6} fill="#15786F" opacity={0.75} />
        <Star4 x={414} y={302} r={4.2} fill="#EFBF3E" opacity={0.85} />
        <Star4 x={384} y={350} r={3.2} fill="#17233D" opacity={0.4} />
        <circle cx="402" cy="396" r="2" fill="#F0C356" />
      </g>
      <g>
        <Star4 x={236} y={46} r={5.4} fill="#EFBF3E" />
        <Star4 x={528} y={52} r={5} fill="#15786F" opacity={0.75} />
        <Star4 x={674} y={106} r={6} fill="#EFBF3E" />
        <Star4 x={62} y={122} r={5} fill="#EFBF3E" opacity={0.85} />
        <Star4 x={722} y={244} r={4.6} fill="#17233D" opacity={0.4} />
        <Star4 x={44} y={284} r={4.4} fill="#15786F" opacity={0.7} />
        <Star4 x={712} y={394} r={4.2} fill="#EFBF3E" opacity={0.85} />
      </g>
      <g fill="#17233D" fillOpacity="0.28">
        <circle cx="216" cy="48" r="2" />
        <circle cx="486" cy="116" r="2" />
        <circle cx="618" cy="72" r="2" />
        <circle cx="96" cy="196" r="2" />
        <circle cx="694" cy="182" r="2" />
        <circle cx="46" cy="380" r="2" />
      </g>

      {/* the two trees, scaled to fit side by side */}
      <g transform="translate(10 26) scale(0.72)">
        <StarwoodArchive tutor={tutor} />
      </g>
      <g transform="translate(444 26) scale(0.72)">
        <StarwoodLookout dispatch={dispatch} />
      </g>

      {/* soft mist at the base */}
      <ellipse cx="380" cy="552" rx="230" ry="24" fill="#FBF7EE" opacity="0.36" />
    </svg>
  );
}

export function ForestGalaxyHero({
  variant = "landing",
  tutor,
  dispatch,
}: {
  variant?: "landing" | "workers";
  tutor: ReactNode;
  dispatch: ReactNode;
}) {
  return (
    <div
      className={`px-forest px-forest--${variant}`}
      role="img"
      aria-label="The Wild World: a quiet forest-galaxy clearing at dawn. On the left, a great old tree holds a timber archive treehouse with a moss roof, a brass telescope and a glowing dimension door between its roots, while Tutor the owl sits on a branch with a lesson scroll. On the right, a tall tree holds a copper-roofed lantern lookout with an arched window and hanging star lanterns, while Dispatch the courier runs a parcel across a short rope bridge toward the deck. Between the trees, three distant blue planets fade into the bright horizon sky, with a crescent moon, faint orbit lines and a few stars. Ferns and starflowers grow at the foot of the trees."
    >
      <StarwoodSky />
      <svg
        className="px-forest__side px-forest__side--left"
        viewBox="0 0 430 720"
        preserveAspectRatio="xMinYMax meet"
        aria-hidden="true"
        focusable="false"
      >
        <StarwoodArchive tutor={tutor} />
      </svg>
      <svg
        className="px-forest__side px-forest__side--right"
        viewBox="0 0 430 720"
        preserveAspectRatio="xMaxYMax meet"
        aria-hidden="true"
        focusable="false"
      >
        <StarwoodLookout dispatch={dispatch} />
      </svg>
      <StarwoodCompact tutor={tutor} dispatch={dispatch} />
    </div>
  );
}
