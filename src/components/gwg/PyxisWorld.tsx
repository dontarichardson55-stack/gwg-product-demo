import { useEffect, useId, useState, type CSSProperties } from "react";
import "../../gwg-world.css";
import {
  LANDING_WORLD_CAPTIONS,
  WORKERS_WORLD_CAPTIONS,
  type WorldCaption,
} from "../../data/pyxis";
import { PyxisPortrait } from "./PyxisPortraits";
import type { WildworkerName } from "./proofCrew";

/**
 * The Wild World — the illustrated banner for Pyxis.
 *
 * One wide scene: a soft morning valley with a village, a harbor, a winding
 * path and a watchtower. A few Wild Workers live in it at different sizes and
 * in the middle of their jobs: Clause reads a contract, Dispatch runs a parcel
 * up the path, Tutor points at a lesson card, Ledger carries its ledger by the
 * harbor, Harbor waves a welcome flag and Spark sketches on a rock.
 *
 * Every piece is original code-drawn vector art with thin ink lines and soft
 * washes. No bubbles, no orbiting badges and no third-party images. The same
 * scene powers the landing page and the Wild Workers page.
 */

const INK = "#263744";
const EDGE = "#33284f";
const SW = 2.4;

/* --------------------------------------------------------------------------
   Full-body Wild Workers (local coordinates; ground around y = 140..178).
   Soft clay shading: radial gradients, glossy highlights, big glossy eyes
   and a soft plum edge, in the same style as the Pyxis Galaxy portraits.
   -------------------------------------------------------------------------- */

export function TutorFigure() {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (n: string) => `pxf-${n}-${u}`;
  return (
    <g>
      <defs>
        <radialGradient id={g("body")} cx="36%" cy="24%" r="88%">
          <stop offset="0" stopColor="#FBE4B0" />
          <stop offset="0.58" stopColor="#EDBF6A" />
          <stop offset="1" stopColor="#C28C3A" />
        </radialGradient>
        <radialGradient id={g("head")} cx="36%" cy="24%" r="86%">
          <stop offset="0" stopColor="#FCE8B8" />
          <stop offset="0.58" stopColor="#F0C675" />
          <stop offset="1" stopColor="#CEA04A" />
        </radialGradient>
        <linearGradient id={g("card")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFDF6" />
          <stop offset="1" stopColor="#F7EBD2" />
        </linearGradient>
      </defs>
      <ellipse cx="64" cy="176" rx="50" ry="8.5" fill={EDGE} opacity="0.13" />
      {/* three-book stack */}
      <rect x="26" y="160" width="78" height="14" rx="5" fill="#0F5F58" stroke={EDGE} strokeWidth="2.2" />
      <rect x="30" y="163" width="70" height="4.4" rx="2.2" fill="#3E9C92" />
      <rect x="34" y="148" width="62" height="13" rx="4.5" fill="#D26E45" stroke={EDGE} strokeWidth="2.2" />
      <rect x="38" y="150.6" width="54" height="4" rx="2" fill="#F3A181" />
      <rect x="42" y="138" width="46" height="11" rx="4" fill="#E8B04A" stroke={EDGE} strokeWidth="2" />
      <path d="M50 139 V148 M80 139 V148" stroke={EDGE} strokeWidth="1.4" opacity="0.35" />
      {/* tail */}
      <path d="M54 142 C48 154 52 162 64 164 C74 162 78 154 72 144 Z" fill="#D99A3F" stroke={EDGE} strokeWidth="2" />
      {/* body */}
      <ellipse cx="64" cy="106" rx="39" ry="46" fill={`url(#${g("body")})`} stroke={EDGE} strokeWidth={SW} />
      <ellipse cx="64" cy="118" rx="25" ry="28" fill="#FFF4DE" />
      <path d="M56 108 q8 7 16 0 M54 120 q10 8 20 0 M58 132 q6 5 12 0" fill="none" stroke="#E2B55F" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="40" cy="80" rx="8" ry="14" transform="rotate(-28 40 80)" fill="#FFFFFF" opacity="0.34" />
      {/* ear tufts */}
      <path d="M32 46 L25 18 L50 35 Z" fill="#D99A3F" stroke={EDGE} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M96 46 L103 18 L78 35 Z" fill="#D99A3F" stroke={EDGE} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M33 38 L30 26 L41 34 Z" fill="#F5C9A8" />
      <path d="M95 38 L98 26 L87 34 Z" fill="#F5C9A8" />
      {/* head */}
      <circle cx="64" cy="66" r="37" fill={`url(#${g("head")})`} stroke={EDGE} strokeWidth={SW} />
      <ellipse cx="45" cy="44" rx="14" ry="7" transform="rotate(-30 45 44)" fill="#FFFFFF" opacity="0.4" />
      {/* face discs */}
      <circle cx="49" cy="64" r="18.5" fill="#FFF9EC" />
      <circle cx="79" cy="64" r="18.5" fill="#FFF9EC" />
      {/* big glossy eyes */}
      <circle cx="50" cy="66" r="7.4" fill="#231d33" />
      <circle cx="78" cy="66" r="7.4" fill="#231d33" />
      <circle cx="52.6" cy="63.4" r="2.4" fill="#FFFFFF" />
      <circle cx="80.6" cy="63.4" r="2.4" fill="#FFFFFF" />
      <circle cx="47.6" cy="69" r="1.1" fill="#FFFFFF" opacity="0.75" />
      <circle cx="75.6" cy="69" r="1.1" fill="#FFFFFF" opacity="0.75" />
      {/* spectacles */}
      <circle cx="50" cy="66" r="12.6" fill="none" stroke="#B9822B" strokeWidth="2.2" />
      <circle cx="78" cy="66" r="12.6" fill="none" stroke="#B9822B" strokeWidth="2.2" />
      <path d="M62.6 66 H65.4" stroke="#B9822B" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M37.4 64 L31 61 M90.6 64 L97 61" stroke="#B9822B" strokeWidth="1.8" strokeLinecap="round" />
      {/* cheeks */}
      <circle cx="33" cy="80" r="5.6" fill="#F08A5C" opacity="0.5" />
      <circle cx="95" cy="80" r="5.6" fill="#F08A5C" opacity="0.5" />
      {/* beak */}
      <path d="M64 70 L56.6 82 Q64 87.6 71.4 82 Z" fill="#E79C3B" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M59.6 78.6 Q64 81.4 68.4 78.6" fill="none" stroke="#B9741F" strokeWidth="1.4" strokeLinecap="round" />
      {/* tucked wing */}
      <path d="M28 92 C19 104 21 122 32 134 C36 124 36 108 40 96 Z" fill="#D99A3F" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      {/* raised wing + pointer */}
      <path d="M100 96 C112 92 120 82 120 70 C114 76 106 82 96 86 Z" fill="#D99A3F" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M119 70 L140 52" stroke="#8A6A4A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="141" cy="51" r="3.4" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.4" />
      {/* floating lesson card */}
      <ellipse cx="120" cy="62" rx="22" ry="4" fill={EDGE} opacity="0.08" />
      <g transform="rotate(8 120 34)">
        <rect x="95" y="10" width="52" height="50" rx="9" fill={`url(#${g("card")})`} stroke={EDGE} strokeWidth="2.2" />
        <rect x="95" y="10" width="52" height="14" rx="7" fill="#15786F" />
        <circle cx="105" cy="34" r="4.6" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.2" />
        <path d="M103.2 34 l1.5 1.6 l2.8 -3" stroke={EDGE} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M113 34 H138 M113 41.6 H133" stroke="#8B9AA1" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="105" cy="49" r="4.6" fill="#E9EEF0" />
        <path d="M113 49 H131" stroke="#B8C4C9" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <path d="M152 16 l2 4.6 l4.6 2 l-4.6 2 l-2 4.6 l-2 -4.6 l-4.6 -2 l4.6 -2 Z" fill="#EFBF3E" />
      {/* feet */}
      <ellipse cx="52" cy="148" rx="8" ry="4.4" fill="#C98F3A" stroke={EDGE} strokeWidth="1.8" />
      <ellipse cx="76" cy="148" rx="8" ry="4.4" fill="#C98F3A" stroke={EDGE} strokeWidth="1.8" />
    </g>
  );
}

export function HarborFigure() {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (n: string) => `pxf-${n}-${u}`;
  const fluff = [0, 40, 80, 120, 160, 200, 240, 280, 320];
  return (
    <g>
      <defs>
        <radialGradient id={g("fluff")} cx="34%" cy="22%" r="88%">
          <stop offset="0" stopColor="#EBE2FF" />
          <stop offset="0.55" stopColor="#B49BEA" />
          <stop offset="1" stopColor="#7C63C4" />
        </radialGradient>
        <radialGradient id={g("belly")} cx="38%" cy="26%" r="84%">
          <stop offset="0" stopColor="#FCF8FF" />
          <stop offset="0.6" stopColor="#DDD0F7" />
          <stop offset="1" stopColor="#B6A3E4" />
        </radialGradient>
        <linearGradient id={g("flag")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBE08A" />
          <stop offset="1" stopColor="#EBAE32" />
        </linearGradient>
      </defs>
      <ellipse cx="56" cy="140" rx="44" ry="8.5" fill={EDGE} opacity="0.13" />
      {/* feet */}
      <ellipse cx="42" cy="134" rx="12.5" ry="7.4" fill="#7C63C4" stroke={EDGE} strokeWidth="2.2" />
      <ellipse cx="68" cy="134" rx="12.5" ry="7.4" fill="#7C63C4" stroke={EDGE} strokeWidth="2.2" />
      {/* cloud-fluff silhouette: outline pass then fill pass */}
      {fluff.map((deg) => {
        const r = (deg * Math.PI) / 180;
        return <circle key={`o-${deg}`} cx={56 + Math.cos(r) * 31} cy={90 + Math.sin(r) * 31} r="13.4" fill={EDGE} />;
      })}
      {fluff.map((deg) => {
        const r = (deg * Math.PI) / 180;
        return <circle key={`f-${deg}`} cx={56 + Math.cos(r) * 31} cy={90 + Math.sin(r) * 31} r="11" fill={`url(#${g("fluff")})`} />;
      })}
      <circle cx="56" cy="90" r="36" fill={`url(#${g("fluff")})`} stroke={EDGE} strokeWidth={SW} />
      <ellipse cx="56" cy="102" rx="21" ry="19" fill={`url(#${g("belly")})`} />
      <circle cx="38" cy="62" r="8" fill="#FFFFFF" opacity="0.32" />
      <circle cx="30" cy="74" r="4" fill="#FFFFFF" opacity="0.24" />
      {/* sprout */}
      <path d="M56 55 C55 46 58 40 62 36" fill="none" stroke="#3D8B6E" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M58 42 C50 36 44 40 44 46 C50 48 56 46 58 42 Z" fill="#6DBB93" stroke={EDGE} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M60 40 C68 33 74 37 74 43 C68 46 62 44 60 40 Z" fill="#4FA381" stroke={EDGE} strokeWidth="1.6" strokeLinejoin="round" />
      {/* waving arm */}
      <path d="M28 86 C16 80 10 68 12 58" fill="none" stroke={EDGE} strokeWidth="16" strokeLinecap="round" />
      <path d="M28 86 C16 80 10 68 12 58" fill="none" stroke="#B49BEA" strokeWidth="11.4" strokeLinecap="round" />
      <circle cx="12" cy="56" r="7.4" fill="#C3AEF0" stroke={EDGE} strokeWidth="2.2" />
      {/* flag arm */}
      <path d="M84 92 C94 92 100 86 102 78" fill="none" stroke={EDGE} strokeWidth="16" strokeLinecap="round" />
      <path d="M84 92 C94 92 100 86 102 78" fill="none" stroke="#B49BEA" strokeWidth="11.4" strokeLinecap="round" />
      <circle cx="102" cy="77" r="7.4" fill="#C3AEF0" stroke={EDGE} strokeWidth="2.2" />
      <path d="M103 78 L112 36" stroke="#8A6A4A" strokeWidth="4" strokeLinecap="round" />
      <path d="M112 38 C124 40 128 48 120 52 C128 56 122 64 111 60 Z" fill={`url(#${g("flag")})`} stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      {/* big glossy eyes */}
      <circle cx="45" cy="86" r="5.8" fill="#231d33" />
      <circle cx="67" cy="86" r="5.8" fill="#231d33" />
      <circle cx="47" cy="84" r="1.9" fill="#FFFFFF" />
      <circle cx="69" cy="84" r="1.9" fill="#FFFFFF" />
      <circle cx="43" cy="88.4" r="0.9" fill="#FFFFFF" opacity="0.75" />
      <circle cx="65" cy="88.4" r="0.9" fill="#FFFFFF" opacity="0.75" />
      <circle cx="35" cy="95" r="5.6" fill="#F58EB8" opacity="0.55" />
      <circle cx="77" cy="95" r="5.6" fill="#F58EB8" opacity="0.55" />
      <path d="M49 96 Q56 103 63 96" fill="none" stroke={EDGE} strokeWidth="2.4" strokeLinecap="round" />
      {/* welcome badge */}
      <circle cx="72" cy="108" r="6.8" fill={`url(#${g("flag")})`} stroke={EDGE} strokeWidth="1.8" />
      <path d="M72 104.4 l1.3 2.6 l2.8 .4 l-2 1.9 l.5 2.8 l-2.6 -1.3 l-2.6 1.3 l.5 -2.8 l-2 -1.9 l2.8 -.4 Z" fill="#33284f" />
    </g>
  );
}

export function DispatchFigure() {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (n: string) => `pxf-${n}-${u}`;
  return (
    <g>
      <defs>
        <radialGradient id={g("body")} cx="36%" cy="24%" r="86%">
          <stop offset="0" stopColor="#B2ECE6" />
          <stop offset="0.56" stopColor="#5CC0C0" />
          <stop offset="1" stopColor="#1F8792" />
        </radialGradient>
        <radialGradient id={g("head")} cx="36%" cy="24%" r="86%">
          <stop offset="0" stopColor="#C6F2EE" />
          <stop offset="0.56" stopColor="#6FCBCC" />
          <stop offset="1" stopColor="#2A8F9C" />
        </radialGradient>
        <linearGradient id={g("parcel")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBE9CB" />
          <stop offset="1" stopColor="#E6BE86" />
        </linearGradient>
        <linearGradient id={g("scarf")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FBE08A" />
          <stop offset="1" stopColor="#EBAE32" />
        </linearGradient>
      </defs>
      <ellipse cx="56" cy="144" rx="42" ry="7.4" fill={EDGE} opacity="0.13" />
      {/* motion lines + dust puffs */}
      <path d="M2 94 H16 M0 106 H14 M4 118 H17" stroke="#15786F" strokeWidth="3" strokeLinecap="round" opacity="0.42" />
      <circle cx="6" cy="138" r="5" fill="#FFFDF6" opacity="0.75" />
      <circle cx="16" cy="142" r="3.4" fill="#FFFDF6" opacity="0.6" />
      {/* back leg */}
      <path d="M38 114 C28 122 20 128 12 132" fill="none" stroke={EDGE} strokeWidth="15" strokeLinecap="round" />
      <path d="M38 114 C28 122 20 128 12 132" fill="none" stroke="#56B9BB" strokeWidth="10.6" strokeLinecap="round" />
      <ellipse cx="10" cy="134" rx="10.4" ry="6.4" fill="#15786F" stroke={EDGE} strokeWidth="2.2" transform="rotate(-18 10 134)" />
      {/* ringed tail */}
      <path d="M36 110 C22 110 12 102 10 90 C18 92 24 98 26 104" fill="none" stroke={EDGE} strokeWidth="13" strokeLinecap="round" />
      <path d="M36 110 C22 110 12 102 10 90 C18 92 24 98 26 104" fill="none" stroke="#6FCBCC" strokeWidth="8.6" strokeLinecap="round" />
      <path d="M17 104 l6 -1 M11 96 l6 -0.4" stroke="#FBE9CB" strokeWidth="3.2" strokeLinecap="round" />
      {/* body */}
      <ellipse cx="52" cy="94" rx="27" ry="30" fill={`url(#${g("body")})`} stroke={EDGE} strokeWidth={SW} transform="rotate(-10 52 94)" />
      <ellipse cx="60" cy="100" rx="15" ry="20" fill="#FFF4DE" transform="rotate(-10 60 100)" />
      <ellipse cx="36" cy="76" rx="6.6" ry="11" transform="rotate(-24 36 76)" fill="#FFFFFF" opacity="0.36" />
      {/* ears swept back */}
      <path d="M70 46 C58 32 44 22 32 18 C30 26 38 38 54 50 Z" fill="#4FB4B8" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M60 40 C50 30 42 24 36 22" fill="none" stroke="#F5B2A6" strokeWidth="3" strokeLinecap="round" />
      <path d="M78 42 C68 28 54 16 42 10 C38 18 46 32 62 46 Z" fill="#7BD3D2" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M68 34 C58 26 50 18 46 14" fill="none" stroke="#F5B2A6" strokeWidth="3" strokeLinecap="round" />
      {/* head */}
      <circle cx="78" cy="64" r="23.5" fill={`url(#${g("head")})`} stroke={EDGE} strokeWidth={SW} />
      <ellipse cx="68" cy="52" rx="8" ry="4" transform="rotate(-28 68 52)" fill="#FFFFFF" opacity="0.4" />
      <ellipse cx="92" cy="72" rx="12.4" ry="9.4" fill="#FFF9EE" />
      <ellipse cx="99.6" cy="68.6" rx="3.2" ry="2.4" fill="#E8835E" stroke={EDGE} strokeWidth="1.2" />
      <path d="M89 77 Q94 81.4 99 77" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="83" cy="59" r="5.4" fill="#231d33" />
      <circle cx="84.8" cy="57.2" r="1.8" fill="#FFFFFF" />
      <circle cx="81.4" cy="61" r="0.8" fill="#FFFFFF" opacity="0.75" />
      <circle cx="70.6" cy="69" r="4.8" fill="#F08A5C" opacity="0.5" />
      {/* cap */}
      <path d="M59 50 C61 35 82 33 93 44 L105 46 C107 50 103 54 97 54 L63 56 C59 56 58 54 59 50 Z" fill="#15786F" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M67 43 C74 38 84 39 90 44" fill="none" stroke="#4FAFA8" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      <circle cx="76" cy="39" r="4.2" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.6" />
      {/* scarf */}
      <path d="M60 82 C68 90 82 90 90 82" fill="none" stroke={EDGE} strokeWidth="11" strokeLinecap="round" />
      <path d="M60 82 C68 90 82 90 90 82" fill="none" stroke={`url(#${g("scarf")})`} strokeWidth="7" strokeLinecap="round" />
      <path d="M62 86 C50 88 42 84 34 76" fill="none" stroke={EDGE} strokeWidth="10" strokeLinecap="round" />
      <path d="M62 86 C50 88 42 84 34 76" fill="none" stroke="#F3C556" strokeWidth="6" strokeLinecap="round" />
      <path d="M34 76 L23 73 L30 84 Z" fill="#E8835E" stroke={EDGE} strokeWidth="1.6" strokeLinejoin="round" />
      {/* parcel + arm */}
      <path d="M70 96 C80 96 86 102 90 108" fill="none" stroke="#4FB4B8" strokeWidth="10" strokeLinecap="round" />
      <circle cx="88" cy="104" r="7" fill="#8AD8D6" stroke={EDGE} strokeWidth="2" />
      <g transform="rotate(-8 98 106)">
        <rect x="84" y="94" width="31" height="25" rx="5" fill={`url(#${g("parcel")})`} stroke={EDGE} strokeWidth="2.2" />
        <path d="M99.5 94 V119" stroke="#E8835E" strokeWidth="3.4" />
        <path d="M84 105 H115" stroke="#E8835E" strokeWidth="3" opacity="0.7" />
        <path d="M99.5 94 C94 88 90 88 88 90 M99.5 94 C105 88 109 88 111 90" fill="none" stroke="#E8835E" strokeWidth="2" strokeLinecap="round" />
        <rect x="101" y="107" width="12" height="9" rx="2" fill="#FFF9EC" stroke={EDGE} strokeWidth="1.2" />
        <path d="M103.4 111.5 l1.6 1.8 l3 -3.2" fill="none" stroke="#15786F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* front leg */}
      <path d="M62 116 C72 126 82 132 92 134" fill="none" stroke={EDGE} strokeWidth="15" strokeLinecap="round" />
      <path d="M62 116 C72 126 82 132 92 134" fill="none" stroke="#56B9BB" strokeWidth="10.6" strokeLinecap="round" />
      <ellipse cx="94" cy="134" rx="11.4" ry="6.8" fill="#15786F" stroke={EDGE} strokeWidth="2.2" transform="rotate(12 94 134)" />
    </g>
  );
}

export function ClauseFigure() {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (n: string) => `pxf-${n}-${u}`;
  return (
    <g>
      <defs>
        <radialGradient id={g("body")} cx="34%" cy="20%" r="90%">
          <stop offset="0" stopColor="#EAF7FC" />
          <stop offset="0.55" stopColor="#BBD9E6" />
          <stop offset="1" stopColor="#7FA9BE" />
        </radialGradient>
        <linearGradient id={g("wing")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B6D5E3" />
          <stop offset="1" stopColor="#6C9BB0" />
        </linearGradient>
        <linearGradient id={g("beak")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FBE08A" />
          <stop offset="1" stopColor="#E2A032" />
        </linearGradient>
        <linearGradient id={g("paper")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFDF6" />
          <stop offset="1" stopColor="#F3E6CB" />
        </linearGradient>
      </defs>
      <ellipse cx="62" cy="178" rx="42" ry="7.4" fill={EDGE} opacity="0.12" />
      {/* legs */}
      <path d="M58 120 C54 140 52 158 52 172" fill="none" stroke={EDGE} strokeWidth="7.4" strokeLinecap="round" />
      <path d="M58 120 C54 140 52 158 52 172" fill="none" stroke="#D8934E" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M52 172 L41 176 M52 172 L59 178" stroke="#D8934E" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M68 120 C70 140 74 158 76 172" fill="none" stroke={EDGE} strokeWidth="7.4" strokeLinecap="round" />
      <path d="M68 120 C70 140 74 158 76 172" fill="none" stroke="#D8934E" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M76 172 L67 178 M76 172 L89 176" stroke="#D8934E" strokeWidth="3.6" strokeLinecap="round" />
      {/* tail feathers */}
      <path d="M36 94 C22 96 14 106 16 118 C26 116 34 110 40 102 Z" fill="#8DB6C8" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M32 100 C25 104 21 110 20 114" fill="none" stroke="#C6DEE9" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      {/* body */}
      <path d="M62 62 C86 66 96 92 90 116 C84 134 68 142 54 138 C36 132 28 110 34 88 C38 74 48 64 62 62 Z" fill={`url(#${g("body")})`} stroke={EDGE} strokeWidth={SW} />
      <path d="M42 96 C38 82 46 70 58 66" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.4" />
      <path d="M64 74 C78 78 84 96 80 112 C76 126 66 132 58 130 C52 120 54 92 64 74 Z" fill="#F8F5EE" />
      {/* folded wing */}
      <path d="M40 90 C54 86 72 94 78 110 C70 126 54 132 42 126 C34 116 34 100 40 90 Z" fill={`url(#${g("wing")})`} stroke={EDGE} strokeWidth="2.2" />
      <path d="M46 104 C54 108 62 110 70 110 M44 114 C52 118 60 120 66 120" fill="none" stroke="#547F96" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      {/* neck */}
      <path d="M64 72 C62 58 68 46 76 38 C80 34 84 32 88 32" fill="none" stroke={EDGE} strokeWidth="19.4" strokeLinecap="round" />
      <path d="M64 72 C62 58 68 46 76 38 C80 34 84 32 88 32" fill="none" stroke="#BBD9E6" strokeWidth="14.6" strokeLinecap="round" />
      <path d="M66 66 C65 56 69 48 75 42" fill="none" stroke="#E6F4F9" strokeWidth="3.6" strokeLinecap="round" opacity="0.8" />
      {/* head */}
      <circle cx="88" cy="30" r="14.5" fill="#C6DEE9" stroke={EDGE} strokeWidth={SW} />
      <circle cx="83" cy="23" r="4.6" fill="#FFFFFF" opacity="0.45" />
      <path d="M80 20 C74 12 68 12 62 14 C68 18 72 22 78 26 Z" fill={`url(#${g("wing")})`} stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
      {/* gold beak */}
      <path d="M101 28 L137 36 L101 40 Z" fill={`url(#${g("beak")})`} stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M106 34 L128 36" stroke="#B9741F" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="128" cy="33.6" r="1.4" fill="#B9741F" opacity="0.7" />
      {/* glossy eye + monocle */}
      <circle cx="92" cy="28" r="3.4" fill="#231d33" />
      <circle cx="93.2" cy="26.8" r="1.2" fill="#FFFFFF" />
      <circle cx="92" cy="28" r="7.8" fill="none" stroke="#B9822B" strokeWidth="2" />
      <path d="M85.6 24.4 C87 22.8 89 22.2 90.8 22.2" fill="none" stroke="#FBE08A" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M84.6 30.6 C80 35 76 42 76 48" fill="none" stroke="#B9822B" strokeWidth="1.6" strokeLinecap="round" />
      {/* tie */}
      <path d="M68 74 L78 78 L74 84 L80 94 L70 90 L66 82 Z" fill="#15786F" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      {/* wing + rolled contract */}
      <path d="M80 96 C90 94 98 88 102 80 C96 84 88 88 78 88 Z" fill="#9FC3D4" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <g transform="rotate(-24 112 72)">
        <rect x="105" y="42" width="16" height="54" rx="8" fill={`url(#${g("paper")})`} stroke={EDGE} strokeWidth="2.2" />
        <rect x="105" y="61" width="16" height="7.4" fill="#E8835E" />
        <path d="M109.6 55 H116.4 M109.6 74 H116.4 M109.6 84 H115.4" stroke="#A9B4BA" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="113" cy="42.6" r="3" fill="#D8CDB8" stroke={EDGE} strokeWidth="1.2" />
      </g>
    </g>
  );
}

export function LedgerFigure() {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (n: string) => `pxf-${n}-${u}`;
  return (
    <g>
      <defs>
        <radialGradient id={g("fur")} cx="36%" cy="22%" r="88%">
          <stop offset="0" stopColor="#FBE7CE" />
          <stop offset="0.56" stopColor="#D3A06C" />
          <stop offset="1" stopColor="#96633C" />
        </radialGradient>
        <radialGradient id={g("head")} cx="36%" cy="22%" r="86%">
          <stop offset="0" stopColor="#FCEBD4" />
          <stop offset="0.56" stopColor="#DFAE7A" />
          <stop offset="1" stopColor="#A87448" />
        </radialGradient>
        <radialGradient id={g("belly")} cx="40%" cy="24%" r="86%">
          <stop offset="0" stopColor="#FFF8EC" />
          <stop offset="0.6" stopColor="#F0DABC" />
          <stop offset="1" stopColor="#CFAE84" />
        </radialGradient>
        <linearGradient id={g("vest")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3FA59B" />
          <stop offset="1" stopColor="#0F5F58" />
        </linearGradient>
        <linearGradient id={g("book")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2A8F86" />
          <stop offset="1" stopColor="#0F5F58" />
        </linearGradient>
        <linearGradient id={g("coin")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBE08A" />
          <stop offset="1" stopColor="#DE9E2E" />
        </linearGradient>
      </defs>
      <ellipse cx="52" cy="142" rx="44" ry="7.4" fill={EDGE} opacity="0.13" />
      {/* feet */}
      <ellipse cx="34" cy="136" rx="14.5" ry="8.4" fill="#8F5E38" stroke={EDGE} strokeWidth="2.2" />
      <ellipse cx="68" cy="136" rx="14.5" ry="8.4" fill="#8F5E38" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="30" cy="135" r="2.2" fill="#F5DEC2" />
      <circle cx="38" cy="136" r="2.2" fill="#F5DEC2" />
      <circle cx="64" cy="135" r="2.2" fill="#F5DEC2" />
      <circle cx="72" cy="136" r="2.2" fill="#F5DEC2" />
      {/* body */}
      <ellipse cx="52" cy="102" rx="32.5" ry="35.5" fill={`url(#${g("fur")})`} stroke={EDGE} strokeWidth={SW} />
      <ellipse cx="52" cy="110" rx="20" ry="23" fill={`url(#${g("belly")})`} />
      <ellipse cx="34" cy="84" rx="6.6" ry="11" transform="rotate(-28 34 84)" fill="#FFFFFF" opacity="0.34" />
      {/* vest, collar and tie */}
      <path d="M24 86 C24 102 28 116 36 126 C34 110 38 94 44 80 Z" fill={`url(#${g("vest")})`} stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M80 86 C80 102 76 116 68 126 C70 110 66 94 60 80 Z" fill={`url(#${g("vest")})`} stroke={EDGE} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="36" cy="113" r="2.6" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.1" />
      <path d="M43 80 L52 88 L61 80 L58 94 L52 90 L46 94 Z" fill="#FFF8EC" stroke={EDGE} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M49 89 L52 88 L55 89 L54 100 L52 103 L50 100 Z" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.4" strokeLinejoin="round" />
      {/* ears */}
      <circle cx="29" cy="44" r="11.4" fill="#B47C4E" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="29" cy="44" r="5.6" fill="#F5C9A8" />
      <circle cx="75" cy="44" r="11.4" fill="#B47C4E" stroke={EDGE} strokeWidth="2.2" />
      <circle cx="75" cy="44" r="5.6" fill="#F5C9A8" />
      {/* head */}
      <circle cx="52" cy="66" r="28.5" fill={`url(#${g("head")})`} stroke={EDGE} strokeWidth={SW} />
      <ellipse cx="38" cy="50" rx="10" ry="5" transform="rotate(-30 38 50)" fill="#FFFFFF" opacity="0.42" />
      <ellipse cx="52" cy="76.5" rx="13.6" ry="10" fill="#FFF4E2" />
      <ellipse cx="52" cy="71.4" rx="5" ry="3.6" fill="#8A5A32" stroke={EDGE} strokeWidth="1.3" />
      <path d="M52 74.6 V79.6 M46.6 81.6 Q52 86 57.4 81.6" fill="none" stroke={EDGE} strokeWidth="2" strokeLinecap="round" />
      {/* big glossy eyes + round spectacles */}
      <circle cx="41" cy="60" r="6" fill="#231d33" />
      <circle cx="63" cy="60" r="6" fill="#231d33" />
      <circle cx="43" cy="58" r="2" fill="#FFFFFF" />
      <circle cx="65" cy="58" r="2" fill="#FFFFFF" />
      <circle cx="39" cy="62" r="0.9" fill="#FFFFFF" opacity="0.75" />
      <circle cx="61" cy="62" r="0.9" fill="#FFFFFF" opacity="0.75" />
      <circle cx="41" cy="60" r="10" fill="none" stroke="#B9822B" strokeWidth="2.2" />
      <circle cx="63" cy="60" r="10" fill="none" stroke="#B9822B" strokeWidth="2.2" />
      <path d="M51 60 H53" stroke="#B9822B" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="32" cy="71" r="5" fill="#F08A5C" opacity="0.5" />
      <circle cx="72" cy="71" r="5" fill="#F08A5C" opacity="0.5" />
      {/* pencil arm */}
      <path d="M78 92 C88 96 92 106 90 114" fill="none" stroke={EDGE} strokeWidth="14.4" strokeLinecap="round" />
      <path d="M78 92 C88 96 92 106 90 114" fill="none" stroke="#D3A06C" strokeWidth="10" strokeLinecap="round" />
      <circle cx="90" cy="116" r="6.6" fill="#E3B07E" stroke={EDGE} strokeWidth="2" />
      <path d="M90 116 L100 96" stroke="#EFBF3E" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M100 96 L103 88 L97 92 Z" fill="#231d33" />
      {/* ledger arm */}
      <path d="M26 94 C18 96 12 102 10 110" fill="none" stroke={EDGE} strokeWidth="14.4" strokeLinecap="round" />
      <path d="M26 94 C18 96 12 102 10 110" fill="none" stroke="#D3A06C" strokeWidth="10" strokeLinecap="round" />
      <g transform="rotate(-4 22 106)">
        <rect x="0" y="88" width="42" height="34" rx="5" fill={`url(#${g("book")})`} stroke={EDGE} strokeWidth="2.2" />
        <rect x="5" y="93" width="16" height="24" rx="2" fill="#FFF8E9" />
        <rect x="23" y="93" width="16" height="24" rx="2" fill="#FFF8E9" />
        <path d="M8 104 H18 M8 109 H18 M8 114 H15 M26 104 H36 M26 109 H36 M26 114 H33" stroke="#9AA7AD" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M21 90 V116" stroke="#0B4A44" strokeWidth="2.4" />
        <path d="M21.6 98 l1.8 1.8 l3.2 -3.6" fill="none" stroke="#EFBF3E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* coins */}
      <circle cx="84" cy="128" r="6.6" fill={`url(#${g("coin")})`} stroke={EDGE} strokeWidth="1.8" />
      <path d="M84 124.4 V131.6 M81.2 128 H86.8" stroke="#B9822B" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="94" cy="136" r="5.8" fill="#F6D275" stroke={EDGE} strokeWidth="1.8" />
      <circle cx="80" cy="138" r="5" fill="#E8B04A" stroke={EDGE} strokeWidth="1.6" />
    </g>
  );
}

export function SparkFigure() {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (n: string) => `pxf-${n}-${u}`;
  return (
    <g>
      <defs>
        <radialGradient id={g("fur")} cx="36%" cy="22%" r="88%">
          <stop offset="0" stopColor="#FBD5BC" />
          <stop offset="0.56" stopColor="#EE9A6A" />
          <stop offset="1" stopColor="#C2603A" />
        </radialGradient>
        <radialGradient id={g("head")} cx="36%" cy="22%" r="86%">
          <stop offset="0" stopColor="#FDE0CA" />
          <stop offset="0.56" stopColor="#F2A679" />
          <stop offset="1" stopColor="#CB6C44" />
        </radialGradient>
        <linearGradient id={g("tail")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F2A679" />
          <stop offset="1" stopColor="#C2603A" />
        </linearGradient>
        <linearGradient id={g("scarf")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2A9C92" />
          <stop offset="1" stopColor="#0F5F58" />
        </linearGradient>
      </defs>
      <ellipse cx="48" cy="128" rx="42" ry="7.4" fill={EDGE} opacity="0.13" />
      {/* twin tails */}
      <path d="M64 104 C80 88 100 88 108 100 C100 104 92 106 84 106 C90 110 90 114 84 118 C76 116 70 110 64 104 Z" fill={`url(#${g("tail")})`} stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M98 96 C103 97 106 100 106 102 C102 104 98 104 94 104 C96 101 97 98 98 96 Z" fill="#FDEBD8" />
      <path d="M66 104 C84 100 100 102 108 112 C98 121 84 122 72 118 C78 114 76 108 66 104 Z" fill="#F4A97C" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M96 107 C102 108 105 111 105 114 C101 118 95 119 90 119 C93 115 95 111 96 107 Z" fill="#FDEBD8" />
      {/* body */}
      <path d="M38 82 C24 90 20 110 28 122 C36 130 54 130 62 122 C70 110 66 90 54 82 Z" fill={`url(#${g("fur")})`} stroke={EDGE} strokeWidth={SW} />
      <ellipse cx="46" cy="108" rx="14" ry="16" fill="#FFF3E4" />
      <ellipse cx="31" cy="96" rx="5" ry="9" transform="rotate(-24 31 96)" fill="#FFFFFF" opacity="0.34" />
      {/* head */}
      <circle cx="46" cy="62" r="23.5" fill={`url(#${g("head")})`} stroke={EDGE} strokeWidth={SW} />
      <path d="M29 46 L21 19 L45 35 Z" fill="#E38B57" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M63 46 L71 19 L47 35 Z" fill="#E38B57" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M29 41 L25 27 L39 36 Z" fill={EDGE} />
      <path d="M63 41 L67 27 L53 36 Z" fill={EDGE} />
      <ellipse cx="39" cy="44" rx="7" ry="3.4" transform="rotate(-30 39 44)" fill="#FFFFFF" opacity="0.4" />
      <ellipse cx="46" cy="73" rx="13" ry="9" fill="#FFF6EA" />
      <ellipse cx="46" cy="68.6" rx="3.6" ry="2.8" fill={EDGE} />
      <path d="M46 71.4 V75.4 M42 77.4 Q46 80.6 50 77.4" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="35" cy="59" r="5.2" fill="#231d33" />
      <circle cx="57" cy="59" r="5.2" fill="#231d33" />
      <circle cx="36.8" cy="57.2" r="1.8" fill="#FFFFFF" />
      <circle cx="58.8" cy="57.2" r="1.8" fill="#FFFFFF" />
      <circle cx="33.4" cy="61" r="0.8" fill="#FFFFFF" opacity="0.75" />
      <circle cx="55.4" cy="61" r="0.8" fill="#FFFFFF" opacity="0.75" />
      <circle cx="27" cy="68" r="4.6" fill="#F08A5C" opacity="0.5" />
      <circle cx="65" cy="68" r="4.6" fill="#F08A5C" opacity="0.5" />
      <circle cx="33" cy="69.6" r="1" fill="#B1502E" opacity="0.55" />
      <circle cx="37" cy="71.6" r="1" fill="#B1502E" opacity="0.55" />
      <circle cx="59" cy="69.6" r="1" fill="#B1502E" opacity="0.55" />
      <circle cx="55" cy="71.6" r="1" fill="#B1502E" opacity="0.55" />
      {/* scarf */}
      <path d="M29 82 Q46 90 62 80" fill="none" stroke={EDGE} strokeWidth="10.4" strokeLinecap="round" />
      <path d="M29 82 Q46 90 62 80" fill="none" stroke={`url(#${g("scarf")})`} strokeWidth="6.6" strokeLinecap="round" />
      <path d="M58 86 C66 90 70 96 72 104 L64 104 C63 98 60 94 56 90 Z" fill="#15786F" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      {/* paintbrush arm */}
      <path d="M60 98 C72 98 80 92 84 84" fill="none" stroke={EDGE} strokeWidth="13" strokeLinecap="round" />
      <path d="M60 98 C72 98 80 92 84 84" fill="none" stroke="#EE9A6A" strokeWidth="9" strokeLinecap="round" />
      <circle cx="85" cy="83" r="5.8" fill="#F5B48B" stroke={EDGE} strokeWidth="1.8" />
      <path d="M88 80 L103 62" stroke="#B9822B" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M103 62 C107 57 112 59 111 65 C108 67 105 66 103 62 Z" fill="#EFBF3E" stroke={EDGE} strokeWidth="1.6" />
      <circle cx="113" cy="54" r="2.2" fill="#E8835E" />
      <circle cx="106" cy="50" r="1.6" fill="#15786F" />
      <path d="M117 44 l1.6 3.8 l3.8 1.6 l-3.8 1.6 l-1.6 3.8 l-1.6 -3.8 l-3.8 -1.6 l3.8 -1.6 Z" fill="#EFBF3E" />
      {/* sketchbook */}
      <g transform="rotate(-6 28 122)">
        <rect x="4" y="114" width="36" height="22" rx="4" fill="#FFF8E9" stroke={EDGE} strokeWidth="2" />
        <path d="M10 120 H30 M10 125 H26 M10 130 H22" stroke="#9AA7AD" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="32" cy="128" r="3.4" fill="#E8835E" opacity="0.8" />
      </g>
      <ellipse cx="34" cy="124" rx="7" ry="4" fill="#3B404B" stroke={EDGE} strokeWidth="1.6" />
      <ellipse cx="56" cy="124" rx="7" ry="4" fill="#3B404B" stroke={EDGE} strokeWidth="1.6" />
    </g>
  );
}

export function SentinelFigure() {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (n: string) => `pxf-${n}-${u}`;
  return (
    <g>
      <defs>
        <radialGradient id={g("fur")} cx="34%" cy="22%" r="86%">
          <stop offset="0" stopColor="#FBE9CC" />
          <stop offset="0.58" stopColor="#DDBB90" />
          <stop offset="1" stopColor="#A5815A" />
        </radialGradient>
        <radialGradient id={g("belly")} cx="40%" cy="26%" r="84%">
          <stop offset="0" stopColor="#FFFBF2" />
          <stop offset="0.62" stopColor="#F2E3C8" />
          <stop offset="1" stopColor="#D5BC97" />
        </radialGradient>
        <linearGradient id={g("lamp")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBE08A" />
          <stop offset="1" stopColor="#E2A032" />
        </linearGradient>
      </defs>
      {/* headlamp beam */}
      <polygon points="30,10 82,-8 90,24" fill="#EFBF3E" opacity="0.22" />
      <ellipse cx="30" cy="91" rx="22" ry="4.6" fill={EDGE} opacity="0.13" />
      {/* tail */}
      <path d="M17 72 C7 74 2 83 6 89 C12 88 17 82 20 75 Z" fill="#B8916A" stroke={EDGE} strokeWidth="2.2" strokeLinejoin="round" />
      {/* feet */}
      <ellipse cx="22" cy="89" rx="7" ry="4" fill="#8F6E47" stroke={EDGE} strokeWidth="1.8" />
      <ellipse cx="39" cy="89" rx="7" ry="4" fill="#8F6E47" stroke={EDGE} strokeWidth="1.8" />
      {/* body + belly */}
      <ellipse cx="30" cy="61" rx="17.5" ry="27" fill={`url(#${g("fur")})`} stroke={EDGE} strokeWidth="2.3" />
      <ellipse cx="30" cy="67" rx="9.6" ry="17" fill={`url(#${g("belly")})`} />
      <ellipse cx="19" cy="52" rx="4" ry="8" transform="rotate(-22 19 52)" fill="#FFFFFF" opacity="0.34" />
      {/* paw on the lantern pole */}
      <ellipse cx="46" cy="72" rx="5.6" ry="4.6" fill="#D6B387" stroke={EDGE} strokeWidth="1.9" />
      {/* ears + head */}
      <circle cx="19" cy="10" r="4.8" fill="#8F6E47" stroke={EDGE} strokeWidth="2" />
      <circle cx="41" cy="10" r="4.8" fill="#8F6E47" stroke={EDGE} strokeWidth="2" />
      <circle cx="30" cy="24" r="16.4" fill={`url(#${g("fur")})`} stroke={EDGE} strokeWidth="2.3" />
      <ellipse cx="21" cy="18" rx="5.4" ry="3" transform="rotate(-30 21 18)" fill="#FFFFFF" opacity="0.4" />
      {/* glossy eyes */}
      <circle cx="23.4" cy="25" r="4.2" fill="#231d33" />
      <circle cx="36.6" cy="25" r="4.2" fill="#231d33" />
      <circle cx="24.8" cy="23.6" r="1.4" fill="#FFFFFF" />
      <circle cx="38" cy="23.6" r="1.4" fill="#FFFFFF" />
      {/* muzzle + nose + smile */}
      <ellipse cx="30" cy="32" rx="7.6" ry="5.6" fill="#FFF4DE" />
      <ellipse cx="30" cy="29.4" rx="2.6" ry="2" fill={EDGE} />
      <path d="M25.4 33.4 Q30 37.4 34.6 33.4" fill="none" stroke={EDGE} strokeWidth="1.9" strokeLinecap="round" />
      {/* headlamp band + lamp */}
      <path d="M16.6 15 Q30 8.6 43.4 15" fill="none" stroke="#15786F" strokeWidth="4.4" strokeLinecap="round" />
      <circle cx="30" cy="11" r="5" fill={`url(#${g("lamp")})`} stroke={EDGE} strokeWidth="1.8" />
      <circle cx="28.6" cy="9.6" r="1.4" fill="#FFF6D6" />
      {/* scarf */}
      <path d="M17 40 Q30 47 43 40" fill="none" stroke={EDGE} strokeWidth="8.4" strokeLinecap="round" />
      <path d="M17 40 Q30 47 43 40" fill="none" stroke="#1F9187" strokeWidth="4.8" strokeLinecap="round" />
      <path d="M41 43 C45 46 46 50 45 55 L39 53 C40 49 39 46 37 44 Z" fill="#15786F" stroke={EDGE} strokeWidth="1.6" strokeLinejoin="round" />
      {/* lantern on a pole */}
      <path d="M50 86 V33" stroke={EDGE} strokeWidth="5" strokeLinecap="round" />
      <path d="M50 86 V33" stroke="#8F6E47" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M44 33 H56" stroke="#8F6E47" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="50" cy="43" r="17" fill="#EFBF3E" opacity="0.18" />
      <path d="M43.6 56 H56.4 L54.6 72 H45.4 Z" fill={`url(#${g("lamp")})`} stroke={EDGE} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M41.6 56 H58.4 L50 48 Z" fill="#15786F" stroke={EDGE} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M47 59 V69" stroke="#FFF8DC" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
      <path d="M45.4 72 H54.6" stroke={EDGE} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

/* --------------------------------------------------------------------------
   Scenery pieces
   -------------------------------------------------------------------------- */

function Tree({
  x,
  y,
  s = 1,
  dark = "#5E9E90",
  mid = "#7FB5A0",
  light = "#A7CDB4",
}: {
  x: number;
  y: number;
  s?: number;
  dark?: string;
  mid?: string;
  light?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="-42" width="8" height="44" rx="4" fill="#8A6A4A" />
      <circle cx="-17" cy="-46" r="18" fill={mid} />
      <circle cx="17" cy="-46" r="18" fill={mid} />
      <circle cx="0" cy="-62" r="25" fill={mid} />
      <circle cx="-6" cy="-68" r="13" fill={light} opacity="0.75" />
      <circle cx="0" cy="-46" r="16" fill={dark} opacity="0.5" />
    </g>
  );
}

function Daisy({
  x,
  y,
  s = 1,
  petal = "#FFFDF6",
  center = "#EFBF3E",
}: {
  x: number;
  y: number;
  s?: number;
  petal?: string;
  center?: string;
}) {
  const petals = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C-2 10 -1 18 0 26" fill="none" stroke="#4F8F80" strokeWidth="2.4" strokeLinecap="round" />
      {petals.map((deg) => (
        <ellipse key={deg} cx="0" cy="-8" rx="3.6" ry="7" fill={petal} stroke="#D8D2C2" strokeWidth="0.8" transform={`rotate(${deg})`} />
      ))}
      <circle r="4.4" fill={center} />
    </g>
  );
}

function Sunflower({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const petals = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C-6 -30 4 -54 2 -82" fill="none" stroke="#4F8F80" strokeWidth="5" strokeLinecap="round" />
      <path d="M-2 -34 C-22 -40 -32 -28 -30 -16 C-18 -14 -8 -22 -2 -34 Z" fill="#6DAE92" />
      <path d="M2 -50 C18 -56 30 -46 28 -34 C16 -32 8 -40 2 -50 Z" fill="#7FBC9F" />
      <g transform="translate(2 -96)">
        {petals.map((deg) => (
          <ellipse key={deg} cx="0" cy="-21" rx="6.4" ry="14" fill="#F3CE6B" stroke="#D9AC46" strokeWidth="1" transform={`rotate(${deg})`} />
        ))}
        <circle r="13" fill="#8A5A32" />
        <circle r="8" fill="#6E4526" opacity="0.6" />
      </g>
    </g>
  );
}

function WizardCloud({ x, y, s = 1, o = 0.86 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#FFFDF6" opacity={o}>
      <circle cx="-26" cy="4" r="16" />
      <circle cx="0" cy="-8" r="22" />
      <circle cx="28" cy="2" r="17" />
      <rect x="-40" y="2" width="84" height="18" rx="9" />
    </g>
  );
}

function Bird({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      d={`M${x} ${y} q ${6 * s} ${-6 * s} ${12 * s} 0 q ${6 * s} ${-6 * s} ${12 * s} 0`}
      fill="none"
      stroke="#5A7079"
      strokeWidth={2 * s}
      strokeLinecap="round"
      opacity="0.5"
    />
  );
}

/* --------------------------------------------------------------------------
   More of the Wild World: windmill, stalls, pond, kite, balloon, critters.
   -------------------------------------------------------------------------- */

/** A small clay Wild Worker standing in the world (portrait art, scaled down). */
function Villager({ name, x, y, s = 0.6 }: { name: WildworkerName; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y - 110 * s}) scale(${s})`}>
      <PyxisPortrait name={name} size={120} decorative />
    </g>
  );
}

function Windmill({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const blades = [0, 90, 180, 270];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="30" ry="6" fill={INK} opacity="0.1" />
      <path d="M-18 0 L-11 -62 H11 L18 0 Z" fill="#F7EBD2" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M-13 -22 H13 M-15 -42 H15" stroke="#C9B48E" strokeWidth="1.8" />
      <rect x="-6" y="-16" width="12" height="16" rx="6" fill="#8A6A4A" stroke={INK} strokeWidth="1.6" />
      <rect x="-4" y="-52" width="8" height="8" rx="2" fill="#F6D88A" stroke={INK} strokeWidth="1.4" />
      <path d="M-14 -62 L0 -78 L14 -62 Z" fill="#D97E62" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <g transform="translate(0 -58)">
        {blades.map((deg) => (
          <g key={deg} transform={`rotate(${deg + 18})`}>
            <path d="M0 0 L32 0" stroke="#7A5A43" strokeWidth="3" strokeLinecap="round" />
            <path d="M10 -5 L32 -5 L32 5 L10 5 Z" fill="#FFF9EC" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M14 -5 V5 M20 -5 V5 M26 -5 V5" stroke="#D8C6A4" strokeWidth="1.3" />
          </g>
        ))}
        <circle r="4.6" fill="#EFBF3E" stroke={INK} strokeWidth="1.8" />
      </g>
    </g>
  );
}

function Bunting({ x1, y1, x2, y2, sag = 16, colors }: { x1: number; y1: number; x2: number; y2: number; sag?: number; colors: string[] }) {
  const n = 8;
  const flags = Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n;
    return { x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t + sag * 4 * t * (1 - t), c: colors[i % colors.length] ?? "#EFBF3E" };
  });
  return (
    <g>
      <path d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}`} fill="none" stroke="#8A6A4A" strokeWidth="1.6" opacity="0.75" />
      {flags.map((f, i) => (
        <path key={i} d={`M${f.x - 6.4} ${f.y} L${f.x + 6.4} ${f.y} L${f.x} ${f.y + 11} Z`} fill={f.c} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      ))}
    </g>
  );
}

function MarketStall({ x, y, s = 1, roof = "#E8835E", sign = "BAKES" }: { x: number; y: number; s?: number; roof?: string; sign?: string }) {
  const stripes = [0, 1, 2, 3, 4];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="46" cy="82" rx="62" ry="8" fill={INK} opacity="0.12" />
      <rect x="2" y="4" width="7" height="78" rx="3" fill="#B9885A" stroke={INK} strokeWidth="1.8" />
      <rect x="83" y="4" width="7" height="78" rx="3" fill="#B9885A" stroke={INK} strokeWidth="1.8" />
      {stripes.map((i) => (
        <path key={i} d={`M${-4 + i * 20} 8 L${14 + i * 20} 8 L${20 + i * 20} 28 L${-8 + i * 20} 28 Z`} fill={i % 2 === 0 ? roof : "#FFF9EC"} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      ))}
      {stripes.map((i) => (
        <path key={`s-${i}`} d={`M${-8 + i * 20} 28 Q${2 + i * 20} 38 ${12 + i * 20} 28 Z`} fill={i % 2 === 0 ? roof : "#FFF9EC"} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      ))}
      <rect x="16" y="-10" width="60" height="19" rx="6" fill="#FFF9EC" stroke={INK} strokeWidth="2" />
      <text x="46" y="3.4" textAnchor="middle" fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif" fontSize="10.4" fontWeight="700" letterSpacing="1" fill={INK}>
        {sign}
      </text>
      <path d="M28 -10 V-16 M64 -10 V-16" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <rect x="-2" y="54" width="96" height="28" rx="6" fill="#E2B074" stroke={INK} strokeWidth="2" />
      <rect x="-2" y="54" width="96" height="8" rx="4" fill="#F2CD98" stroke={INK} strokeWidth="1.8" />
      <rect x="6" y="42" width="30" height="14" rx="3" fill="#C98F52" stroke={INK} strokeWidth="1.7" />
      {[12, 19, 26].map((cx) => (
        <circle key={cx} cx={cx} cy={41} r="4.6" fill="#E8835E" stroke={INK} strokeWidth="1.4" />
      ))}
      <rect x="44" y="44" width="26" height="12" rx="3" fill="#15786F" stroke={INK} strokeWidth="1.7" />
      <circle cx="52" cy="42" r="4.4" fill="#EFBF3E" stroke={INK} strokeWidth="1.4" />
      <circle cx="62" cy="42" r="4.4" fill="#F6D88A" stroke={INK} strokeWidth="1.4" />
      <path d="M78 28 V36" stroke={INK} strokeWidth="1.6" />
      <rect x="72" y="36" width="12" height="14" rx="3" fill="#F6D88A" stroke={INK} strokeWidth="1.7" />
      <circle cx="78" cy="43" r="10" fill="#EFBF3E" opacity="0.2" />
    </g>
  );
}

function Pond({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="84" ry="26" fill="#8FBFD0" opacity="0.5" />
      <ellipse cx="0" cy="-2" rx="78" ry="22" fill="#B9DEE6" stroke="#7FAEC0" strokeWidth="2" />
      <path d="M-48 -8 q 10 -5 20 0 q 10 5 20 0 M8 4 q 10 -5 20 0 q 10 5 20 0 M-22 8 q 8 -4 16 0" fill="none" stroke="#EAF6F8" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      <ellipse cx="-38" cy="4" rx="13" ry="5" fill="#6DBB93" stroke={INK} strokeWidth="1.5" />
      <ellipse cx="44" cy="-8" rx="11" ry="4.4" fill="#6DBB93" stroke={INK} strokeWidth="1.5" />
      <circle cx="46" cy="-13" r="4" fill="#F7C6CF" stroke={INK} strokeWidth="1.2" />
      <circle cx="46" cy="-13" r="1.6" fill="#EFBF3E" />
      <g transform="translate(-8 -6)">
        <ellipse cx="0" cy="4" rx="13" ry="8" fill="#FFF9EC" stroke={INK} strokeWidth="1.8" />
        <circle cx="10" cy="-3" r="7" fill="#FFF9EC" stroke={INK} strokeWidth="1.8" />
        <circle cx="12" cy="-4" r="1.4" fill={INK} />
        <path d="M16 -2 L23 0 L16 3 Z" fill="#EFBF3E" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M-6 2 q 5 -3 9 0" fill="none" stroke="#C9C2B2" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <g transform="translate(22 2) scale(0.62)">
        <ellipse cx="0" cy="4" rx="13" ry="8" fill="#FBE08A" stroke={INK} strokeWidth="2.6" />
        <circle cx="10" cy="-3" r="7" fill="#FBE08A" stroke={INK} strokeWidth="2.6" />
        <circle cx="12" cy="-4" r="1.8" fill={INK} />
        <path d="M16 -2 L23 0 L16 3 Z" fill="#E8835E" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      </g>
      <path d="M-72 8 C-74 -10 -70 -18 -66 -26 M-64 8 C-64 -8 -60 -14 -56 -20 M70 2 C72 -12 74 -18 78 -24" fill="none" stroke="#4E8F6E" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="-66" cy="-28" rx="3" ry="7" fill="#8A5A32" />
      <ellipse cx="79" cy="-26" rx="3" ry="6.4" fill="#8A5A32" />
    </g>
  );
}

function Signpost({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="12" ry="3.4" fill={INK} opacity="0.12" />
      <rect x="-3.4" y="-58" width="6.8" height="60" rx="3" fill="#B9885A" stroke={INK} strokeWidth="1.8" />
      <path d="M-26 -54 H18 L28 -46 L18 -38 H-26 Z" fill="#FFF9EC" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M26 -36 H-18 L-28 -28 L-18 -20 H26 Z" fill="#FBE08A" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <text x="-2" y="-42.4" textAnchor="middle" fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif" fontSize="9.4" fontWeight="700" fill={INK}>
        Village
      </text>
      <text x="-1" y="-24.4" textAnchor="middle" fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif" fontSize="9.4" fontWeight="700" fill={INK}>
        Harbor
      </text>
    </g>
  );
}

function Kite({ x, y, s = 1, tailTo }: { x: number; y: number; s?: number; tailTo: [number, number] }) {
  return (
    <g>
      <path
        d={`M${x} ${y + 14 * s} Q ${(x + tailTo[0]) / 2 - 40} ${(y + tailTo[1]) / 2} ${tailTo[0]} ${tailTo[1]}`}
        fill="none"
        stroke="#8A6A4A"
        strokeWidth="1.6"
        strokeDasharray="3 5"
        strokeLinecap="round"
        opacity="0.8"
      />
      <g transform={`translate(${x} ${y}) scale(${s}) rotate(14)`}>
        <path d="M0 -22 L22 0 L0 22 L-22 0 Z" fill="#E8835E" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M0 -22 L11 -11 L0 0 L-11 -11 Z" fill="#EFBF3E" />
        <path d="M0 -22 V22 M-22 0 H22" stroke="#FFF9EC" strokeWidth="2" />
        <path d="M0 22 C-8 34 -16 36 -22 32 M-22 32 l-7 6 M-22 32 l1 9" fill="none" stroke="#E8835E" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Balloon({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-9 36 C-24 24 -28 4 -18 -12 C-8 -26 8 -26 18 -12 C28 4 24 24 9 36 Z" fill="#F7D3C4" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M-18 -12 C-8 -26 8 -26 18 -12 C22 -2 20 10 14 20 C4 14 -4 14 -14 20 C-20 10 -22 -2 -18 -12 Z" fill="#E8835E" opacity="0.9" />
      <path d="M-6 -22 C-12 -6 -12 12 -8 36 L8 36 C12 12 12 -6 6 -22 Z" fill="#FBE08A" />
      <path d="M-3 -23 C-7 -8 -7 12 -4 36 M3 -23 C7 -8 7 12 4 36" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.4" />
      <path d="M-9 36 L-5 46 M9 36 L5 46 M-9 36 L9 36" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="-7" y="46" width="14" height="10" rx="3" fill="#C98F52" stroke={INK} strokeWidth="1.8" />
    </g>
  );
}

function Bush({ x, y, s = 1, c = "#5E9E90", l = "#8FC2AC" }: { x: number; y: number; s?: number; c?: string; l?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="4" rx="34" ry="6" fill={INK} opacity="0.1" />
      <circle cx="-20" cy="-6" r="15" fill={c} />
      <circle cx="16" cy="-8" r="17" fill={c} />
      <circle cx="0" cy="-18" r="18" fill={c} />
      <circle cx="-6" cy="-24" r="8" fill={l} opacity="0.8" />
      <circle cx="10" cy="-16" r="5" fill={l} opacity="0.6" />
    </g>
  );
}

function SleepingCat({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="16" cy="14" rx="26" ry="5" fill={INK} opacity="0.12" />
      <ellipse cx="10" cy="6" rx="19" ry="10" fill="#EBA640" stroke={INK} strokeWidth="2" />
      <path d="M2 0 C-2 4 -2 10 2 14 M12 -2 C10 4 10 10 12 14" fill="none" stroke="#F8CE84" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M28 4 L31 -5 L35 2 Z" fill="#EBA640" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M38 5 L45 -2 L46 7 Z" fill="#EBA640" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="37" cy="9" r="8" fill="#F3BD63" stroke={INK} strokeWidth="2" />
      <path d="M33 8 Q35 10.4 37 8 M39 8 Q41 10.4 43 8" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M36 12 Q38 13.6 40 12" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
    </g>
  );
}

function Bunny({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="4" rx="20" ry="4.4" fill={INK} opacity="0.12" />
      <ellipse cx="-10" cy="-14" rx="6" ry="14" fill="#FFF9EC" stroke={INK} strokeWidth="2" transform="rotate(-12 -10 -14)" />
      <ellipse cx="2" cy="-16" rx="6" ry="14" fill="#FFF9EC" stroke={INK} strokeWidth="2" transform="rotate(8 2 -16)" />
      <ellipse cx="-10" cy="-13" rx="2.4" ry="9" fill="#F7C6CF" transform="rotate(-12 -10 -13)" />
      <ellipse cx="2" cy="-15" rx="2.4" ry="9" fill="#F7C6CF" transform="rotate(8 2 -15)" />
      <ellipse cx="4" cy="0" rx="17" ry="14" fill="#FFF9EC" stroke={INK} strokeWidth="2.1" />
      <circle cx="-14" cy="6" r="6.4" fill="#FFF9EC" stroke={INK} strokeWidth="2" />
      <circle cx="12" cy="-6" r="2.4" fill={INK} />
      <circle cx="12.8" cy="-7" r="0.8" fill="#fff" />
      <circle cx="19" cy="-2" r="2" fill="#F08A8A" />
      <path d="M14 0 Q16 2.6 18 0" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="6" cy="-1" r="3.4" fill="#F7C6CF" opacity="0.6" />
    </g>
  );
}

function Butterfly({ x, y, s = 1, c = "#EFBF3E" }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="-6" cy="-4" rx="6" ry="7.4" fill={c} stroke={INK} strokeWidth="1.4" transform="rotate(-22 -6 -4)" />
      <ellipse cx="6" cy="-4" rx="6" ry="7.4" fill={c} stroke={INK} strokeWidth="1.4" transform="rotate(22 6 -4)" />
      <ellipse cx="-4.4" cy="5" rx="4.4" ry="5" fill="#FFF3C4" stroke={INK} strokeWidth="1.3" transform="rotate(18 -4.4 5)" />
      <ellipse cx="4.4" cy="5" rx="4.4" ry="5" fill="#FFF3C4" stroke={INK} strokeWidth="1.3" transform="rotate(-18 4.4 5)" />
      <path d="M0 -6 V6 M0 -6 L-3 -11 M0 -6 L3 -11" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

function Sheep({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="8" rx="22" ry="4.4" fill={INK} opacity="0.1" />
      <path d="M-12 2 V12 M-4 2 V12 M8 2 V12 M14 2 V12" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="-10" cy="-4" r="10" fill="#FFF9EC" stroke={INK} strokeWidth="1.8" />
      <circle cx="2" cy="-8" r="11" fill="#FFF9EC" stroke={INK} strokeWidth="1.8" />
      <circle cx="12" cy="-3" r="9" fill="#FFF9EC" stroke={INK} strokeWidth="1.8" />
      <ellipse cx="20" cy="-8" rx="6.4" ry="7" fill="#5A4A44" stroke={INK} strokeWidth="1.8" />
      <circle cx="22" cy="-9" r="1.3" fill="#FFF9EC" />
    </g>
  );
}

function LanternPost({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="1" rx="8" ry="2.6" fill={INK} opacity="0.14" />
      <rect x="-2.6" y="-40" width="5.2" height="42" rx="2.6" fill="#8A6A4A" stroke={INK} strokeWidth="1.6" />
      <path d="M0 -40 V-46" stroke={INK} strokeWidth="1.8" />
      <rect x="-6.4" y="-58" width="12.8" height="14" rx="3.4" fill="#F6D88A" stroke={INK} strokeWidth="1.8" />
      <path d="M-7.6 -58 H7.6 L0 -65 Z" fill="#15786F" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="0" cy="-51" r="12" fill="#EFBF3E" opacity="0.2" />
    </g>
  );
}

/* --------------------------------------------------------------------------
   The banner: 1600 x 860
   -------------------------------------------------------------------------- */

const BANNER_LABEL =
  "The Wild World at sunrise. Clause the heron reads a contract by the path, Dispatch the courier runs a parcel toward the village, Tutor the owl points to a lesson card on a stack of books, Ledger the bear carries a ledger by the harbor, Harbor the purple puff waves a welcome flag, Spark the fox paints under a kite, and Sentinel keeps watch from a hilltop tower. Around them: a windmill and sheep on the far hill, a village with a clock tower and bunting, a book stall with Forge, a duck pond with Sage, a signpost, a harbor with a sailboat and lighthouse, a hot-air balloon, rabbits, butterflies, lantern posts and a sleeping cat.";

/** Below 1100px the hero stacks, so the banner uses a tighter, complete crop. */
function useCompactBanner() {
  const query = "(max-width: 1100px)";
  const [compact, setCompact] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return compact;
}

export function PyxisWorld({
  variant = "landing",
  captions,
}: {
  variant?: "landing" | "workers";
  captions?: readonly WorldCaption[];
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `pxw-${name}-${uid}`;
  const caps = captions ?? (variant === "workers" ? WORKERS_WORLD_CAPTIONS : LANDING_WORLD_CAPTIONS);
  const compact = useCompactBanner();

  return (
    <>
      <div
        className={`px-world px-world--${variant}${compact ? " is-compact" : ""}`}
        role="img"
        aria-label={BANNER_LABEL}
      >
      <svg
        className="px-world__art"
        viewBox={compact ? "160 110 1280 740" : "0 0 1600 860"}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FBF5E7" />
            <stop offset="0.5" stopColor="#F9E9CB" />
            <stop offset="1" stopColor="#E4F0E1" />
          </linearGradient>
          <radialGradient id={id("sun")} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFF4CF" stopOpacity="0.95" />
            <stop offset="0.55" stopColor="#FCE9B4" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FCE9B4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id("water")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D3EBEE" />
            <stop offset="1" stopColor="#AFD5DB" />
          </linearGradient>
          <linearGradient id={id("hill1")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E0EEE1" />
            <stop offset="1" stopColor="#CFE5D8" />
          </linearGradient>
          <linearGradient id={id("fade")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FBF5E7" stopOpacity="0.92" />
            <stop offset="0.3" stopColor="#FBF5E7" stopOpacity="0.82" />
            <stop offset="0.58" stopColor="#FBF5E7" stopOpacity="0.4" />
            <stop offset="0.8" stopColor="#FBF5E7" stopOpacity="0" />
            <stop offset="1" stopColor="#FBF5E7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* sky, sun, clouds, birds */}
        <rect width="1600" height="860" fill={`url(#${id("sky")})`} />
        <circle cx="1112" cy="176" r="320" fill={`url(#${id("sun")})`} />
        <circle cx="1112" cy="176" r="98" fill="none" stroke="#EFBF3E" strokeOpacity="0.22" strokeWidth="2" />
        <circle cx="1112" cy="176" r="128" fill="none" stroke="#EFBF3E" strokeOpacity="0.12" strokeWidth="2" />
        <circle cx="1112" cy="176" r="62" fill="#F8D98C" />
        <circle cx="1096" cy="160" r="38" fill="#FBE7B2" opacity="0.7" />
        <WizardCloud x={470} y={150} s={1.05} />
        <WizardCloud x={800} y={210} s={0.7} o={0.7} />
        <WizardCloud x={1290} y={120} s={0.9} o={0.82} />
        <WizardCloud x={1520} y={250} s={0.72} o={0.7} />
        <Bird x={700} y={165} s={1.2} />
        <Bird x={754} y={142} s={0.9} />
        <Bird x={1338} y={212} s={1} />
        <Bird x={520} y={126} s={0.9} />
        <Bird x={1262} y={264} s={1.05} />
        <Bird x={352} y={214} s={0.8} />
        {/* kite over the valley, hot-air balloon by the sun */}
        <Kite x={842} y={98} s={1} tailTo={[934, 252]} />
        <Balloon x={1392} y={156} s={0.82} />

        {/* far mountains */}
        <path d="M-20 470 L60 360 L140 420 L220 350 L330 470 Z" fill="#D3E3DB" />
        <path d="M60 360 L84 398 L70 408 L60 394 L48 408 L38 400 Z" fill="#FFFDF6" opacity="0.85" />
        <path d="M780 470 L900 300 L990 400 L1080 280 L1180 410 L1290 330 L1420 470 Z" fill="#C6DBD3" />
        <path d="M900 300 L932 342 L912 356 L900 340 L884 354 L870 346 Z" fill="#FFFDF6" opacity="0.9" />
        <path d="M1080 280 L1116 326 L1096 340 L1080 322 L1062 338 L1048 322 Z" fill="#FFFDF6" opacity="0.9" />
        <path d="M1290 330 L1320 372 L1302 384 L1290 370 L1274 384 L1260 368 Z" fill="#FFFDF6" opacity="0.85" />

        {/* far hill */}
        <path
          d="M0 452 C 180 418 330 436 480 452 C 640 468 760 430 900 434 C 1060 438 1200 442 1360 426 C 1460 418 1540 424 1600 430 V860 H0 Z"
          fill={`url(#${id("hill1")})`}
        />

        {/* village on the far hill */}
        <g>
          {/* back-left house */}
          <rect x="804" y="404" width="46" height="66" fill="#FBF1DD" stroke={INK} strokeWidth="2.2" />
          <path d="M796 406 L827 376 L858 406 Z" fill="#D97E62" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="822" y="440" width="14" height="30" rx="7" fill="#7A5A43" />
          <rect x="834" y="418" width="12" height="14" rx="2" fill="#F6D88A" stroke={INK} strokeWidth="1.6" />
          <rect x="842" y="366" width="8" height="20" fill="#C96B55" stroke={INK} strokeWidth="1.8" />
          <circle cx="850" cy="358" r="5" fill="#FFFDF6" opacity="0.8" />
          <circle cx="858" cy="348" r="4" fill="#FFFDF6" opacity="0.6" />
          {/* little clock tower */}
          <rect x="856" y="372" width="26" height="98" fill="#F7EBD2" stroke={INK} strokeWidth="2.2" />
          <path d="M846 372 L869 336 L892 372 Z" fill="#15786F" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M869 336 V318" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M869 318 L884 323 L869 328 Z" fill="#EFBF3E" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="869" cy="394" r="7" fill="#FFF8E9" stroke={INK} strokeWidth="1.8" />
          <path d="M869 394 V390 M869 394 L872 396" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          {/* front-right house */}
          <rect x="890" y="420" width="54" height="50" fill="#F9EFD9" stroke={INK} strokeWidth="2.2" />
          <path d="M882 422 L917 390 L952 422 Z" fill="#8A7BC8" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="904" y="444" width="13" height="26" rx="6.5" fill="#7A5A43" />
          <rect x="926" y="434" width="12" height="13" rx="2" fill="#F6D88A" stroke={INK} strokeWidth="1.6" />
          <path d="M917 420 V470" stroke={INK} strokeWidth="1.2" opacity="0.15" />
          {/* garden wall and shrubs */}
          <path d="M786 470 H968" stroke="#B28C6A" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
          <circle cx="986" cy="462" r="12" fill="#6EA893" />
          <circle cx="998" cy="468" r="9" fill="#8ABCA8" />
        </g>

        {/* windmill, sheep and bunting on the far hill */}
        <Windmill x={706} y={452} s={0.92} />
        <Sheep x={560} y={506} s={0.62} />
        <Sheep x={596} y={518} s={0.48} />
        <Sheep x={1062} y={470} s={0.5} />
        <Bunting x1={800} y1={406} x2={954} y2={414} sag={11} colors={["#E8835E", "#EFBF3E", "#15786F", "#8A7BC8"]} />
        <Villager name="steward" x={972} y={492} s={0.36} />

        {/* watchtower with Sentinel on the hill */}
        <g>
          <path d="M1012 476 L1018 432 M1044 476 L1038 432 M1015 456 L1041 444 M1041 456 L1015 444" stroke="#8A6A4A" strokeWidth="4" strokeLinecap="round" />
          <rect x="1006" y="428" width="44" height="7" rx="3" fill="#B9885A" stroke={INK} strokeWidth="1.8" />
          <path d="M1008 428 L1028 410 L1048 428 Z" fill="#15786F" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M1028 410 V396" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M1028 396 L1040 400 L1028 404 Z" fill="#EFBF3E" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <g transform="translate(1000 410) scale(0.5)">
            <SentinelFigure />
          </g>
          <circle cx="1023" cy="430" r="34" fill="#EFBF3E" opacity="0.12" />
        </g>

        {/* mid hill */}
        <path
          d="M0 560 C 160 520 300 548 460 560 C 620 572 720 530 880 536 C 1040 542 1150 574 1320 566 C 1440 560 1540 540 1600 532 V860 H0 Z"
          fill="#BCDFCE"
        />

        {/* near hill */}
        <path
          d="M0 700 C 180 660 360 678 540 694 C 720 710 860 664 1040 668 C 1220 672 1360 720 1600 692 V860 H0 Z"
          fill="#96CBB9"
        />

        {/* market stall with Forge, duck pond with Sage, path signpost */}
        <Bush x={296} y={706} s={0.72} />
        <MarketStall x={330} y={630} s={0.86} roof="#E8835E" sign="BOOKS" />
        <Villager name="forge" x={412} y={698} s={0.6} />
        <Pond x={486} y={650} s={0.86} />
        <Villager name="sage" x={572} y={664} s={0.46} />
        <Signpost x={604} y={716} s={0.8} />
        <Villager name="verifier" x={636} y={648} s={0.4} />
        <Bush x={1118} y={742} s={0.9} />
        <Bush x={1340} y={720} s={0.78} c="#5A998B" l="#86BBA5" />

        {/* harbor water */}
        <path
          d="M1136 636 C 1240 606 1390 600 1600 566 V734 C 1420 758 1230 748 1136 720 Z"
          fill={`url(#${id("water")})`}
        />
        <path d="M1160 660 C 1290 634 1430 628 1600 604" fill="none" stroke="#E9F5F6" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
        <path d="M1210 684 q 12 -7 24 0 q 12 7 24 0 M1320 700 q 12 -7 24 0 q 12 7 24 0 M1430 676 q 12 -7 24 0 q 12 7 24 0 M1280 722 q 10 -6 20 0 q 10 6 20 0" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
        {/* dock */}
        <rect x="1188" y="690" width="102" height="8" rx="3" fill="#B9885A" stroke={INK} strokeWidth="1.8" />
        <path d="M1198 698 V728 M1280 698 V730" stroke="#8A6A4A" strokeWidth="4" strokeLinecap="round" />
        {/* sailboat */}
        <g transform="translate(1418 646)">
          <path d="M-30 14 H30 L20 28 H-18 Z" fill="#E8835E" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M0 14 V-34" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M2 -32 C20 -22 28 -8 30 10 H2 Z" fill="#FFF9EC" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M-2 -22 L-18 10 H-2 Z" fill="#EFBF3E" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M-46 32 q 10 -5 20 0 q 10 5 20 0" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />
        </g>
        {/* lighthouse */}
        <g>
          <path d="M1516 706 L1528 596 H1552 L1564 706 Z" fill="#FFF9EC" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M1522 648 H1558 L1560 668 H1520 Z" fill="#15786F" />
          <path d="M1519 684 H1561 L1563 700 H1517 Z" fill="#E8835E" opacity="0.9" />
          <rect x="1530" y="580" width="20" height="18" rx="3" fill="#F6D88A" stroke={INK} strokeWidth="2" />
          <path d="M1525 580 H1555 L1540 562 Z" fill="#15786F" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="1540" cy="590" r="5" fill="#FFF3C4" />
          <circle cx="1540" cy="590" r="30" fill="#EFBF3E" opacity="0.16" />
          <path d="M1506 708 H1574" stroke="#8A6A4A" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* foreground meadow */}
        <path
          d="M0 800 C 240 772 460 792 700 804 C 960 818 1180 780 1420 792 C 1500 796 1560 802 1600 800 V860 H0 Z"
          fill="#74B4A3"
        />

        {/* winding path from the foreground to the village */}
        <path
          d="M500 860 C 520 780 590 730 630 660 C 670 595 730 560 790 520 C 820 500 840 480 850 462 L 874 466 C 862 492 846 516 816 540 C 762 584 712 620 680 676 C 646 736 600 792 596 860 Z"
          fill="#F7EDDA"
          stroke="#E2D0B0"
          strokeWidth="2"
        />
        <path d="M556 798 C 574 744 612 700 646 656" fill="none" stroke="#EBDCC2" strokeWidth="2.4" strokeDasharray="2 12" strokeLinecap="round" />

        {/* trees */}
        <Tree x={40} y={716} s={1.7} />
        <Tree x={108} y={736} s={1.15} dark="#4F8F80" mid="#6EA893" light="#9CC8B2" />
        <Tree x={1596} y={704} s={1.5} dark="#4F8F80" mid="#6EA893" light="#9CC8B2" />
        <Tree x={742} y={520} s={0.78} />
        <Tree x={772} y={508} s={0.58} dark="#4F8F80" mid="#6EA893" light="#9CC8B2" />
        <Tree x={944} y={500} s={0.72} />
        <Tree x={974} y={486} s={0.52} dark="#4F8F80" mid="#6EA893" light="#9CC8B2" />
        <Tree x={622} y={548} s={0.58} />
        <Tree x={1224} y={598} s={0.62} dark="#4F8F80" mid="#6EA893" light="#9CC8B2" />

        {/* foreground flowers and grass */}
        <g stroke="#5A9A8A" strokeWidth="2.6" strokeLinecap="round" opacity="0.8">
          <path d="M430 836 l-5 -14 M438 838 l0 -16 M446 836 l5 -13 M700 842 l-5 -13 M708 844 l1 -15 M716 842 l5 -12 M1360 842 l-5 -14 M1368 844 l0 -16 M1376 842 l5 -13 M980 846 l-4 -12 M988 848 l0 -14 M996 846 l4 -11" />
        </g>
        <Daisy x={480} y={824} s={1.15} />
        <Daisy x={548} y={842} s={0.85} petal="#FBE7B2" center="#E8835E" />
        <Daisy x={292} y={838} s={0.95} />
        <Daisy x={1256} y={828} s={1.05} />
        <Daisy x={1470} y={838} s={0.85} petal="#F7D3C4" center="#8A5A32" />
        <Daisy x={1020} y={846} s={0.8} />
        <Sunflower x={1498} y={832} s={1.15} />

        {/* foreground life: lantern posts, a rabbit, a sleeping cat, butterflies */}
        <Bush x={360} y={744} s={0.85} />
        <LanternPost x={486} y={772} s={0.9} />
        <LanternPost x={1372} y={816} s={0.9} />
        <Bunny x={352} y={832} s={1.05} />
        <SleepingCat x={1104} y={816} s={1.05} />
        <Butterfly x={1420} y={772} s={1.1} c="#EFBF3E" />
        <Butterfly x={538} y={790} s={0.9} c="#E8835E" />
        <Butterfly x={1236} y={772} s={0.85} c="#F7C6CF" />

        {/* Wild Workers in the world */}
        <g transform="translate(640 592) scale(1.18)">
          <ClauseFigure />
        </g>
        <g transform="translate(980 562) scale(1.32)">
          <TutorFigure />
        </g>
        <g transform="translate(1312 598) scale(1.2)">
          <HarborFigure />
        </g>
        <g transform="translate(838 490) scale(0.7)">
          <DispatchFigure />
        </g>
        <g transform="translate(1150 612) scale(0.96)">
          <LedgerFigure />
        </g>
        <g transform="translate(196 716) scale(0.92)">
          <SparkFigure />
        </g>

        {/* soft dawn wash behind the headline column */}
        <rect className="px-world__fade" width="980" height="860" fill={`url(#${id("fade")})`} />
      </svg>

        <div className="px-world__caps" aria-hidden="true">
          {caps.map((cap) => (
            <span
              key={cap.id}
              className="px-world__cap"
              style={
                {
                  "--cap-x": `${((cap.x / 1600) * 100).toFixed(2)}%`,
                  "--cap-y": `${((cap.y / 860) * 100).toFixed(2)}%`,
                  "--cap-side": cap.side,
                } as CSSProperties
              }
            >
              <i />
              {cap.text}
            </span>
          ))}
        </div>
      </div>
      {compact && (
        <ul className="px-world__legend" aria-label="What the Wild Workers are doing">
          {caps.map((cap) => (
            <li key={cap.id}>
              <i aria-hidden="true" />
              {cap.text}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** Drop-in replacement for the old orb-grid hero scene. */
export function WildworkHeroScene({ variant = "landing" }: { variant?: "landing" | "workers" }) {
  return <PyxisWorld variant={variant} />;
}

/* --------------------------------------------------------------------------
   Routines scene: wide strip for the "Describe a job once" band (900 x 380)
   -------------------------------------------------------------------------- */

const ROUTINE_LABEL =
  "A meadow beside a crooked cottage. Ledger the bear writes in a ledger, Clause the heron reads a contract on a stump, Dispatch the courier runs a parcel along the grass, Tutor the owl points at a lesson card on a stack of books, and Harbor the purple puff waves a welcome flag under a sun with a kite in the sky.";

export function PyxisRoutinesScene() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `pxr-${name}-${uid}`;
  return (
    <div className="px-rscene" role="img" aria-label={ROUTINE_LABEL}>
      <svg
        className="px-rscene__art"
        viewBox="0 0 900 380"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={id("hill")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#CBE4D5" />
            <stop offset="1" stopColor="#96CBB9" />
          </linearGradient>
        </defs>

        {/* soft sun + kite */}
        <circle cx="58" cy="34" r="56" fill="#FBE7B2" opacity="0.55" />
        <circle cx="58" cy="34" r="30" fill="#F6D88A" />
        <circle cx="58" cy="34" r="44" fill="none" stroke="#EFBF3E" strokeOpacity="0.35" strokeWidth="2" />
        <g>
          <path d="M760 66 C 742 66 726 58 716 44" fill="none" stroke="#8A6A4A" strokeWidth="1.8" strokeDasharray="3 5" strokeLinecap="round" />
          <path d="M716 22 L742 44 L716 66 L690 44 Z" fill="#E8835E" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M716 22 V66 M690 44 H742" stroke="#FFF9EC" strokeWidth="2" />
          <path d="M716 66 C 706 78 698 80 690 76 M690 76 l-8 6 M690 76 l2 10" fill="none" stroke="#E8835E" strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <WizardCloud x={220} y={54} s={0.8} o={0.8} />
        <WizardCloud x={610} y={40} s={0.66} o={0.7} />
        <Bird x={420} y={62} s={1} />

        {/* hills */}
        <path d="M0 262 C 140 226 300 244 450 258 C 600 272 740 236 900 250 V380 H0 Z" fill={`url(#${id("hill")})`} />
        <path d="M0 322 C 180 296 360 316 540 326 C 700 336 800 310 900 314 V380 H0 Z" fill="#78B6A5" />

        {/* crooked cottage */}
        <g transform="translate(722 136) scale(0.92)">
          <rect x="34" y="56" width="106" height="86" fill="#FBF1DD" stroke={INK} strokeWidth="2.4" />
          <path d="M20 60 L86 4 L154 60 Z" fill="#8A7BC8" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M52 60 L86 26 L120 60 Z" fill="#A395D6" />
          <rect x="62" y="76" width="20" height="18" rx="3" fill="#F6D88A" stroke={INK} strokeWidth="2" />
          <rect x="102" y="86" width="24" height="56" rx="12" fill="#7A5A43" stroke={INK} strokeWidth="2.2" />
          <circle cx="120" cy="116" r="2.4" fill="#EFBF3E" />
          <rect x="122" y="30" width="11" height="26" fill="#C96B55" stroke={INK} strokeWidth="2" />
          <circle cx="130" cy="22" r="6" fill="#FFFDF6" opacity="0.85" />
          <circle cx="140" cy="10" r="4.6" fill="#FFFDF6" opacity="0.6" />
          <circle cx="164" cy="118" r="22" fill="#6EA893" />
          <circle cx="178" cy="130" r="15" fill="#8ABCA8" />
        </g>
        <Sunflower x={856} y={300} s={1.05} />
        <Sunflower x={878} y={322} s={0.8} />

        {/* Wild Workers acting out the routine */}
        <g transform="translate(20 146) scale(1.3)">
          <LedgerFigure />
        </g>
        <g transform="translate(196 158) scale(1.08)">
          <ClauseFigure />
        </g>
        <g transform="translate(404 200) scale(0.68)">
          <DispatchFigure />
        </g>
        <g transform="translate(486 134) scale(1.24)">
          <TutorFigure />
        </g>
        <g transform="translate(632 186) scale(1.06)">
          <HarborFigure />
        </g>

        {/* foreground grass and daisies */}
        <g stroke="#5A9A8A" strokeWidth="2.4" strokeLinecap="round" opacity="0.8">
          <path d="M40 354 l-4 -12 M48 356 l0 -14 M56 354 l4 -11 M330 360 l-4 -12 M338 362 l0 -14 M346 360 l4 -11 M620 356 l-4 -11 M628 358 l0 -13 M636 356 l4 -10" />
        </g>
        <Daisy x={340} y={346} s={1} />
        <Daisy x={614} y={344} s={0.9} petal="#FBE7B2" center="#E8835E" />
        <Daisy x={80} y={360} s={0.8} />
      </svg>
    </div>
  );
}
