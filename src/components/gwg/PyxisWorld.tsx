import { useId } from "react";
import "../../gwg-world.css";
import { ForestGalaxyHero } from "./ForestGalaxyHero";

/**
 * The Wild World — the forest-galaxy world for Pyxis.
 *
 * The figures and the routines strip live here. The top-of-page hero itself
 * lives in ForestGalaxyHero.tsx and uses only two of these figures, Tutor and
 * Dispatch, in a quiet forest setting wrapped around the intro copy.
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
/* --------------------------------------------------------------------------
   Scenery pieces: the forest wilderness and the treehouse city
   -------------------------------------------------------------------------- */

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
   More of the Wild World: treehouses, forest pieces, critters and details.
   -------------------------------------------------------------------------- */

/** A small clay Wild Worker standing in the world (portrait art, scaled down). */

/** A layered leaf crown: the canopy of one giant forest tree. */
function Canopy({
  x,
  y,
  s = 1,
  tone = "deep",
}: {
  x: number;
  y: number;
  s?: number;
  tone?: "deep" | "mid" | "far" | "sun" | "gold";
}) {
  const palettes = {
    deep: { d: "#2F6D63", m: "#4A8C7C", l: "#72B39B", h: "#9AD0B2" },
    mid: { d: "#4B8C7E", m: "#67A692", l: "#8EC2A9", h: "#B6DEC2" },
    far: { d: "#A9CDBE", m: "#BFDDD0", l: "#D3E9DE", h: "#E5F2E9" },
    sun: { d: "#3C7C69", m: "#5F9F82", l: "#8DBF99", h: "#B8D9A8" },
    gold: { d: "#8E8B45", m: "#B3A653", l: "#D3C06A", h: "#F0DC92" },
  } as const;
  const p = palettes[tone];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-46" cy="12" r="32" fill={p.d} />
      <circle cx="42" cy="14" r="30" fill={p.d} />
      <circle cx="0" cy="8" r="40" fill={p.d} />
      <circle cx="-28" cy="-18" r="28" fill={p.m} />
      <circle cx="30" cy="-16" r="26" fill={p.m} />
      <circle cx="0" cy="-6" r="38" fill={p.m} />
      <circle cx="2" cy="-34" r="27" fill={p.l} />
      <circle cx="-18" cy="-36" r="17" fill={p.h} opacity="0.7" />
      <circle cx="24" cy="-34" r="13" fill={p.h} opacity="0.55" />
      <g fill="none" stroke={p.d} strokeWidth="2" strokeLinecap="round" opacity="0.4">
        <path d="M-62 24 q 12 6 24 0 M-12 32 q 12 6 24 0 M36 28 q 12 6 24 0" />
      </g>
      <g fill={p.l} opacity="0.5">
        <ellipse cx="-54" cy="-4" rx="10" ry="5" transform="rotate(-24 -54 -4)" />
        <ellipse cx="54" cy="-6" rx="10" ry="5" transform="rotate(22 54 -6)" />
        <ellipse cx="-2" cy="-54" rx="9" ry="5" transform="rotate(-8 -2 -54)" />
      </g>
    </g>
  );
}

/** A soft pine-and-leaf silhouette for the far tree line. */
function FarTree({
  x,
  y,
  s = 1,
  tone = "#B7D7C8",
  light = "#CFE4D8",
}: {
  x: number;
  y: number;
  s?: number;
  tone?: string;
  light?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="-16" width="6" height="22" fill={tone} />
      <circle cx="-14" cy="-24" r="14" fill={tone} />
      <circle cx="12" cy="-26" r="13" fill={tone} />
      <circle cx="0" cy="-40" r="17" fill={tone} />
      <circle cx="-5" cy="-44" r="9" fill={light} opacity="0.7" />
    </g>
  );
}

/** A green frond for the forest floor and giant-tree roots. */
function Fern({
  x,
  y,
  s = 1,
  c = "#4F8F80",
  l = "#7FB5A0",
}: {
  x: number;
  y: number;
  s?: number;
  c?: string;
  l?: string;
}) {
  const fronds = [-62, -36, -12, 12, 36, 62];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {fronds.map((deg, i) => {
        const len = i % 2 === 0 ? 32 : 25;
        return (
          <g key={deg} transform={`rotate(${deg})`}>
            <path
              d={`M0 0 C 2 -${len * 0.5} 2 -${len * 0.82} 0 -${len}`}
              fill="none"
              stroke={c}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {Array.from({ length: 5 }).map((_, j) => {
              const ty = -len * (0.2 + j * 0.16);
              return (
                <g key={j}>
                  <ellipse cx="-5" cy={ty} rx="5" ry="2.4" fill={l} transform={`rotate(-26 -5 ${ty})`} />
                  <ellipse cx="5" cy={ty} rx="5" ry="2.4" fill={c} transform={`rotate(26 5 ${ty})`} />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

/** A hanging vine with paired leaves. */
function Vine({
  x,
  y,
  len = 70,
  swing = 8,
  c = "#4F8F80",
  l = "#7FB5A0",
}: {
  x: number;
  y: number;
  len?: number;
  swing?: number;
  c?: string;
  l?: string;
}) {
  const n = Math.max(3, Math.round(len / 16));
  const pts = Array.from({ length: n }, (_, i) => {
    const t = (i + 1) / n;
    return { px: x + Math.sin(t * Math.PI * 1.4) * swing, py: y + len * t };
  });
  const last = pts[n - 1]!;
  return (
    <g>
      <path
        d={`M${x} ${y} C ${x - swing} ${y + len * 0.3} ${x + swing} ${y + len * 0.6} ${last.px} ${last.py}`}
        fill="none"
        stroke={c}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {pts.map((p, i) => (
        <g key={i}>
          <ellipse cx={p.px - 5} cy={p.py} rx="5.4" ry="2.6" fill={i % 2 ? l : c} transform={`rotate(-28 ${p.px - 5} ${p.py})`} />
          <ellipse cx={p.px + 5} cy={p.py + 3} rx="5.4" ry="2.6" fill={i % 2 ? c : l} transform={`rotate(28 ${p.px + 5} ${p.py + 3})`} />
        </g>
      ))}
    </g>
  );
}

/** A mossy rock for the pool edge and forest floor. */

/** A giant forest trunk with bark ridges, knots, roots and moss. */
function GiantTrunk({
  x,
  base,
  top = -30,
  w = 60,
  lean = 0,
  tone = "#7A5A43",
  dark = "#5C4130",
  light = "#A67C55",
}: {
  x: number;
  base: number;
  top?: number;
  w?: number;
  lean?: number;
  tone?: string;
  dark?: string;
  light?: string;
}) {
  const hw = w / 2;
  const tx = x + lean;
  const tw = hw * 0.62;
  return (
    <g>
      <path
        d={`M${x - hw} ${base} C ${x - hw * 0.96} ${base - 90} ${x - tw * 1.14} ${top + 170} ${tx - tw} ${top} L ${tx + tw} ${top} C ${x + tw * 1.14} ${top + 170} ${x + hw * 0.96} ${base - 90} ${x + hw} ${base} Z`}
        fill={tone}
        stroke={INK}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <path
        d={`M${x + hw * 0.34} ${base - 8} C ${x + hw * 0.4} ${base - 120} ${x + tw * 0.72} ${top + 190} ${tx + tw * 0.62} ${top + 20} L ${tx + tw * 0.96} ${top + 30} C ${x + tw * 1.05} ${top + 190} ${x + hw * 0.8} ${base - 120} ${x + hw * 0.86} ${base - 6} Z`}
        fill={dark}
        opacity={0.5}
      />
      <g fill="none" stroke={dark} strokeWidth={2.2} strokeLinecap="round" opacity={0.55}>
        <path d={`M${x - hw * 0.5} ${base - 24} C ${x - hw * 0.44} ${base - 150} ${x - tw * 0.62} ${top + 230} ${tx - tw * 0.56} ${top + 110}`} />
        <path d={`M${x - hw * 0.08} ${base - 12} C ${x - hw * 0.04} ${base - 190} ${x - tw * 0.16} ${top + 260} ${tx - tw * 0.12} ${top + 70}`} />
        <path d={`M${x + hw * 0.2} ${base - 30} C ${x + hw * 0.18} ${base - 160} ${x + tw * 0.34} ${top + 220} ${tx + tw * 0.3} ${top + 60}`} />
      </g>
      <path
        d={`M${x - hw * 0.36} ${base - 78} C ${x - hw * 0.1} ${base - 92} ${x + hw * 0.14} ${base - 82} ${x + hw * 0.3} ${base - 66}`}
        fill="none"
        stroke={light}
        strokeWidth={2.4}
        opacity={0.35}
        strokeLinecap="round"
      />
      <ellipse cx={x - hw * 0.24} cy={base - 170} rx={hw * 0.2} ry={hw * 0.28} fill={dark} opacity={0.5} />
      <ellipse cx={x - hw * 0.24} cy={base - 170} rx={hw * 0.1} ry={hw * 0.15} fill={tone} />
      <g fill={tone} stroke={INK} strokeWidth={2.4} strokeLinejoin="round">
        <path
          d={`M${x - hw} ${base - 10} C ${x - hw - 26} ${base - 4} ${x - hw - 44} ${base + 4} ${x - hw - 62} ${base + 6} C ${x - hw - 34} ${base + 16} ${x - hw - 12} ${base + 14} ${x - hw * 0.6} ${base + 10} Z`}
        />
        <path
          d={`M${x + hw} ${base - 12} C ${x + hw + 28} ${base - 6} ${x + hw + 46} ${base + 2} ${x + hw + 64} ${base + 4} C ${x + hw + 38} ${base + 16} ${x + hw + 14} ${base + 12} ${x + hw * 0.6} ${base + 8} Z`}
        />
        <path
          d={`M${x - hw * 0.2} ${base} C ${x - hw * 0.16} ${base + 10} ${x - hw * 0.06} ${base + 14} ${x + hw * 0.08} ${base + 12} C ${x + hw * 0.16} ${base + 6} ${x + hw * 0.22} ${base + 2} ${x + hw * 0.3} ${base} Z`}
        />
      </g>
      <path
        d={`M${x - hw} ${base - 34} C ${x - hw * 0.5} ${base - 52} ${x - hw * 0.1} ${base - 40} ${x + hw * 0.2} ${base - 26} C ${x + hw * 0.05} ${base - 8} ${x - hw * 0.5} ${base - 10} ${x - hw} ${base - 20} Z`}
        fill="#6FA895"
        opacity={0.75}
      />
    </g>
  );
}

/** A rope-and-timber bridge between two treehouse trunks. */
function RopeBridge({
  x1,
  y1,
  x2,
  y2,
  sag = 26,
  depth = 26,
  rail = 34,
  planks = 18,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  sag?: number;
  depth?: number;
  rail?: number;
  planks?: number;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const deck = `M${x1} ${y1} Q ${mx} ${my + sag * 2} ${x2} ${y2}`;
  const hand = `M${x1} ${y1 - rail} Q ${mx} ${my + sag * 2 - rail} ${x2} ${y2 - rail}`;
  const q = (t: number) => {
    const u = 1 - t;
    return {
      x: u * u * x1 + 2 * u * t * mx + t * t * x2,
      y: u * u * y1 + 2 * u * t * (my + sag * 2) + t * t * y2,
    };
  };
  return (
    <g>
      <path d={deck} fill="none" stroke={INK} strokeWidth={depth + 6} strokeLinecap="round" opacity="0.9" />
      <path d={deck} fill="none" stroke="#C99A62" strokeWidth={depth} strokeLinecap="butt" />
      <path d={deck} fill="none" stroke="#E8C28C" strokeWidth={4} strokeLinecap="round" opacity="0.7" />
      {Array.from({ length: planks }).map((_, i) => {
        const p = q((i + 0.5) / planks);
        return (
          <g key={i}>
            <line x1={p.x} y1={p.y - depth / 2} x2={p.x} y2={p.y + depth / 2} stroke={INK} strokeWidth="2" opacity="0.38" />
            <line x1={p.x} y1={p.y - depth / 2} x2={p.x} y2={p.y - rail} stroke={INK} strokeWidth="1.4" opacity="0.32" />
          </g>
        );
      })}
      <path d={hand} fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <path d={hand} fill="none" stroke="#B9885A" strokeWidth="3" strokeLinecap="round" />
      <rect x={x1 - 6} y={y1 - rail - 10} width="12" height={rail + 22} rx="4" fill="#B9885A" stroke={INK} strokeWidth="2.2" />
      <rect x={x2 - 6} y={y2 - rail - 10} width="12" height={rail + 22} rx="4" fill="#B9885A" stroke={INK} strokeWidth="2.2" />
      <circle cx={x1} cy={y1 - rail - 12} r="4.6" fill="#EFBF3E" stroke={INK} strokeWidth="1.6" />
      <circle cx={x2} cy={y2 - rail - 12} r="4.6" fill="#EFBF3E" stroke={INK} strokeWidth="1.6" />
    </g>
  );
}

/** A spiral timber stair that wraps a giant trunk. */

/** A pale treehouse silhouette for the far forest city. */

/** The grand timber hall: moss-shingle roof, copper ridge, stone chimney, glass orb window. */

/** The lookout: copper gable roof, canvas sail awning, brass telescope, rope ladder. */

/** The library tower: woven willow drum, glass bay with book spines, cedar-shingle roof. */
function TreehouseLibrary({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-74" y="-4" width="148" height="12" rx="4" fill="#B9885A" stroke={INK} strokeWidth={2.4} />
      <path d="M-56 8 L-76 40 M56 8 L78 36 M-24 8 L-28 34 M24 8 L28 32" stroke="#8A6A4A" strokeWidth="6" strokeLinecap="round" />
      {/* woven willow lower drum */}
      <path d="M-58 6 V-64 C -58 -84 58 -84 58 -64 V6 Z" fill="#E7C48D" stroke={INK} strokeWidth={2.6} />
      <g fill="none" stroke="#B4874E" strokeWidth="2" opacity="0.75">
        <path d="M-58 -14 C -28 -6 28 -6 58 -14 M-58 -30 C -28 -22 28 -22 58 -30 M-58 -46 C -28 -38 28 -38 58 -46" />
        <path d="M-36 -76 V2 M-12 -80 V6 M12 -80 V6 M36 -76 V2" opacity="0.5" />
      </g>
      <path d="M-20 6 V-26 C -20 -46 4 -46 4 -26 V6 Z" fill="#7A5A43" stroke={INK} strokeWidth={2.2} />
      <circle cx="-6" cy="-14" r="2.6" fill="#EFBF3E" />
      <path d="M26 -36 C 26 -52 46 -52 46 -36 V-22 H26 Z" fill="#F8E3AC" stroke={INK} strokeWidth={2} />
      <path d="M36 -48 V-22" stroke={INK} strokeWidth="1.4" opacity="0.6" />
      {/* upper storey with glass bay and book spines */}
      <rect x="-48" y="-132" width="96" height="58" rx="4" fill="#F2DAB0" stroke={INK} strokeWidth={2.4} />
      <g stroke="#C29A68" strokeWidth="1.8" opacity="0.7">
        <path d="M-48 -112 H48 M-48 -94 H48" />
      </g>
      <rect x="-30" y="-118" width="28" height="32" rx="12" fill="#F8E3AC" stroke={INK} strokeWidth={2} />
      <path d="M-16 -118 V-86 M-30 -102 H-2" stroke={INK} strokeWidth="1.4" opacity="0.55" />
      <rect x="8" y="-116" width="30" height="34" rx="4" fill="#BFE2DC" stroke={INK} strokeWidth={2.2} />
      <path d="M23 -116 V-82 M8 -99 H38" stroke={INK} strokeWidth="1.6" opacity="0.55" />
      <g fill="#15786F" opacity="0.75">
        <rect x="12" y="-100" width="4" height="12" />
        <rect x="17" y="-104" width="4" height="16" />
        <rect x="22" y="-98" width="4" height="10" />
        <rect x="27" y="-102" width="4" height="14" />
        <rect x="32" y="-96" width="4" height="8" />
      </g>
      <path d="M-64 -128 L-48 -150 H48 L64 -128 Z" fill="#A1563F" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <path d="M-44 -150 L-30 -172 H30 L44 -150 Z" fill="#B7674C" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <path d="M-64 -128 H64 M-44 -150 H44" stroke={INK} strokeWidth={2.2} />
      <path d="M-70 -123 C -58 -130 -48 -130 -40 -126 M70 -123 C 58 -130 48 -130 40 -126" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M-54 -137 H54 M-36 -158 H36" stroke="#D98E6E" strokeWidth="1.8" opacity="0.75" />
      <path d="M-40 -134 L-36 -137 M-22 -134 L-18 -137 M-4 -134 L0 -137 M14 -134 L18 -137 M32 -134 L36 -137 M-26 -155 L-23 -158 M-8 -155 L-5 -158 M10 -155 L13 -158 M26 -155 L29 -158" stroke={INK} strokeWidth="1.3" opacity="0.35" />
      <path d="M0 -172 V-188" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M0 -188 l15 5 l-15 5 Z" fill="#EFBF3E" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <g stroke="#8A6A4A" strokeWidth="2">
        <path d="M-64 -62 V-82 M-52 -62 V-82 M-40 -62 V-82 M-28 -62 V-82 M28 -62 V-82 M40 -62 V-82 M52 -62 V-82 M64 -62 V-82" />
      </g>
      <path d="M-68 -78 H68" stroke="#B9885A" strokeWidth="3.4" strokeLinecap="round" />
      <g transform="translate(58 -130)">
        <path d="M0 0 V14" stroke={INK} strokeWidth="1.6" />
        <rect x="-2" y="14" width="12" height="15" rx="2" fill="#FFF9EC" stroke={INK} strokeWidth="1.8" />
        <path d="M3 14 V29" stroke="#15786F" strokeWidth="2" />
      </g>
      <g transform="translate(-56 -128)">
        <path d="M0 0 V10" stroke={INK} strokeWidth="1.6" />
        <rect x="-6" y="10" width="12" height="13" rx="3" fill="#F6D88A" stroke={INK} strokeWidth="1.8" />
        <circle cx="0" cy="16" r="14" fill="#EFBF3E" opacity="0.22" />
      </g>
    </g>
  );
}

/** The glasshouse: brass-framed panes, stone base, copper cap, greenery inside. */

/** A small hanging cabin with rope ties, patchwork canvas roof and a lantern. */
function TreehouseLoft({
  x,
  y,
  s = 1,
  roof = "#D97E62",
  wall = "#F2DAB0",
  flag = "#15786F",
}: {
  x: number;
  y: number;
  s?: number;
  roof?: string;
  wall?: string;
  flag?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 -58 C -36 -98 -30 -118 -22 -142 M38 -60 C 42 -100 38 -120 30 -146" fill="none" stroke="#8A6A4A" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="-52" y="0" width="104" height="10" rx="3" fill="#B9885A" stroke={INK} strokeWidth={2.2} />
      <path d="M-36 10 L-46 32 M34 10 L46 30 M-10 10 L-12 28 M12 10 L14 26" stroke="#8A6A4A" strokeWidth="4.6" strokeLinecap="round" />
      <rect x="-40" y="-50" width="80" height="52" rx="4" fill={wall} stroke={INK} strokeWidth={2.4} />
      <g stroke="#C29A68" strokeWidth="1.8" opacity="0.7">
        <path d="M-40 -34 H40 M-40 -18 H40" />
      </g>
      <circle cx="20" cy="-28" r="11" fill="#F8E3AC" stroke={INK} strokeWidth={2} />
      <path d="M20 -39 V-17 M9 -28 H31" stroke="#8A6A4A" strokeWidth="1.4" />
      <path d="M-26 0 V-28 C -26 -42 -6 -42 -6 -28 V0 Z" fill="#7A5A43" stroke={INK} strokeWidth={2} />
      <circle cx="-12" cy="-14" r="2.4" fill="#EFBF3E" />
      <path d="M-50 -48 L0 -82 L50 -48 Z" fill={roof} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M-22 -58 C -10 -72 10 -72 22 -58" fill="none" stroke="#FFF4DC" strokeWidth="2" opacity="0.65" />
      <path d="M-4 -48 L-10 -66 M8 -48 L12 -66 M20 -48 L26 -60" stroke={INK} strokeWidth="1.6" opacity="0.35" />
      <path d="M0 -82 V-100" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M0 -100 l14 4.6 l-14 4.6 Z" fill={flag} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M-46 -58 V-34 M46 -58 V-34" stroke="#8A6A4A" strokeWidth="2" />
      <path d="M-46 -36 H-58" stroke="#B9885A" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="-66" y="-34" width="10" height="12" rx="3" fill="#F6D88A" stroke={INK} strokeWidth="1.6" />
      <circle cx="-61" cy="-28" r="12" fill="#EFBF3E" opacity="0.2" />
    </g>
  );
}

/** Wind-powered treehouse mill: cedar-clad tower, moss roof, canvas-and-pine sails. */

/* --------------------------------------------------------------------------
   The Wild World hero: a sparse forest-galaxy world that wraps the intro
   -------------------------------------------------------------------------- */

export function PyxisWorld({ variant = "landing" }: { variant?: "landing" | "workers" }) {
  return (
    <ForestGalaxyHero
      variant={variant}
      tutor={<TutorFigure />}
      dispatch={<DispatchFigure />}
    />
  );
}

/* --------------------------------------------------------------------------
   Routines scene: wide strip for the "Describe a job once" band (900 x 380)
   -------------------------------------------------------------------------- */

const ROUTINE_LABEL =
  "A forest clearing in front of a lantern-lit treehouse lodge. Ledger the bear writes in a ledger, Clause the heron reads a contract on a stump, Dispatch the courier runs a parcel along the forest trail, Tutor the owl points at a lesson card on a stack of books, and Harbor the purple puff waves a welcome flag under a sun with a kite in the sky.";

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
        <WizardCloud x={470} y={40} s={0.66} o={0.7} />
        <Bird x={360} y={62} s={1} />

        {/* forest ridge, far trees and canopy */}
        <path d="M0 262 C 140 226 300 244 450 258 C 600 272 740 236 900 250 V380 H0 Z" fill={`url(#${id("hill")})`} />
        <FarTree x={40} y={252} s={0.72} tone="#A9CDBE" light="#D3E9DE" />
        <FarTree x={106} y={246} s={0.58} tone="#A9CDBE" light="#D3E9DE" />
        <FarTree x={346} y={246} s={0.62} tone="#A9CDBE" light="#D3E9DE" />
        <FarTree x={398} y={250} s={0.5} tone="#A9CDBE" light="#D3E9DE" />
        <FarTree x={586} y={240} s={0.66} tone="#A9CDBE" light="#D3E9DE" />
        <FarTree x={874} y={242} s={0.7} tone="#A9CDBE" light="#D3E9DE" />
        <Canopy x={20} y={16} s={1.15} tone="deep" />
        <Canopy x={196} y={-4} s={0.95} tone="mid" />
        <Canopy x={366} y={8} s={0.8} tone="sun" />
        <Canopy x={862} y={6} s={1.05} tone="deep" />

        {/* the treehouse lodge on its giant tree */}
        <GiantTrunk x={790} base={330} top={-10} w={68} lean={8} tone="#7A5A43" />
        <Vine x={748} y={208} len={64} swing={8} />
        <Vine x={826} y={226} len={54} swing={7} c="#3F7F6E" l="#6FAE92" />
        <TreehouseLibrary x={786} y={244} s={0.62} />
        <RopeBridge x1={744} y1={160} x2={592} y2={134} sag={14} depth={18} rail={24} planks={11} />
        <TreehouseLoft x={580} y={136} s={0.5} roof="#3FA79C" wall="#F6E3BC" flag="#E8835E" />

        {/* near slope */}
        <path d="M0 322 C 180 296 360 316 540 326 C 700 336 800 310 900 314 V380 H0 Z" fill="#78B6A5" />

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

        {/* foreground ferns, grass and daisies */}
        <Fern x={60} y={374} s={1.05} c="#3F7F6E" l="#6FAE92" />
        <Fern x={350} y={378} s={0.95} />
        <Fern x={628} y={376} s={1.05} c="#3F7F6E" l="#6FAE92" />
        <Fern x={862} y={376} s={1.1} />
        <g stroke="#5A9A8A" strokeWidth="2.4" strokeLinecap="round" opacity="0.8">
          <path d="M40 354 l-4 -12 M48 356 l0 -14 M56 354 l4 -11 M330 360 l-4 -12 M338 362 l0 -14 M346 360 l4 -11 M620 356 l-4 -11 M628 358 l0 -13 M636 356 l4 -10" />
        </g>
        <Daisy x={340} y={346} s={1} />
        <Daisy x={614} y={344} s={0.9} petal="#FBE7B2" center="#E8835E" />
        <Daisy x={80} y={360} s={0.8} />
        <Sunflower x={856} y={322} s={1.05} />
        <Sunflower x={878} y={336} s={0.8} />
      </svg>
    </div>
  );
}
