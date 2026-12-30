import { useId } from "react";
import { cn } from "../../lib/utils";
import type { ProofCrewName } from "./proofCrew";

/**
 * Wildwork realm scenes — one bespoke illustration for each of the ten GWG
 * foundation workers. Each scene shows the character at work inside its realm:
 * layered sky, terrain, light and a large character with its signature props.
 *
 * The scenes are hand-built SVG, so they stay sharp at every size, load with no
 * network request, and share the navy, gold and teal GWG palette.
 */

const SCENE_META: Record<ProofCrewName, { title: string; description: string }> = {
  dub: { title: "Tutor in Brightquill Grove", description: "Tutor, the owl, stands on a stump with lesson cards under glowing study trees." },
  doer: { title: "Dispatch at Dispatch Harbor", description: "Dispatch, the caped courier, carries a work order along a dawn harbor dock." },
  coach: { title: "Pitch in Pitch Grove", description: "Pitch, the badger, stands in a sunlit clearing with a whistle and playbook." },
  gapz: { title: "Harbor in Haven Cove", description: "Harbor, the purple puff, lights a welcome path of floating stones across a violet sky." },
  stan: { title: "Clause on Clause Peaks", description: "Clause, the heron, holds an open rulebook between crystal mountains." },
  proofer: { title: "Trace on Trace Reef", description: "Trace, the raccoon, inspects a glowing clue among coral and shells." },
  sig: { title: "Source on Source Summit", description: "Source, the frog, raises a gold seal above an aurora-lit summit." },
  handy: { title: "Relay on Relay Ridge", description: "Relay, the lemur, crosses a vine bridge carrying a gold flag and a teal flag." },
  tally: { title: "Ledger at Ledger Atoll", description: "Ledger, the bear, counts invoices with an abacus and stopwatch on a blue atoll." },
  scout: { title: "Spark on Spark Reach", description: "Spark, the fox, watches the sunrise from a ridge with binoculars and a checklist." },
};

function Stars({ seed = 1, count = 16 }: { seed?: number; count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => {
        const x = ((index * 73 + seed * 41) % 388) + 6;
        const y = ((index * 37 + seed * 19) % 118) + 8;
        const r = index % 5 === 0 ? 1.6 : index % 3 === 0 ? 1.1 : 0.8;
        const opacity = 0.35 + ((index * 17) % 55) / 100;
        return (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={r}
            fill={index % 4 === 0 ? "#ffe28a" : "#ffffff"}
            opacity={opacity}
          />
        );
      })}
    </>
  );
}

function DubScene({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#061b25" />
          <stop offset="0.5" stopColor="#0f403d" />
          <stop offset="0.82" stopColor="#7b6a3e" />
          <stop offset="1" stopColor="#e5a24a" />
        </linearGradient>
        <radialGradient id={`${u}-moon`} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="0.65" stopColor="#ffdc8f" />
          <stop offset="1" stopColor="#e8a335" />
        </radialGradient>
        <linearGradient id={`${u}-hill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12473f" />
          <stop offset="1" stopColor="#071f23" />
        </linearGradient>
        <radialGradient id={`${u}-lantern`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.55" stopColor="#ffd166" />
          <stop offset="1" stopColor="#e07a1f" />
        </radialGradient>
        <linearGradient id={`${u}-owl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff8e3" />
          <stop offset="1" stopColor="#e8d4a8" />
        </linearGradient>
        <filter id={`${u}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <rect width="400" height="240" fill={`url(#${u}-sky)`} />
      <Stars seed={2} count={18} />
      <circle cx="318" cy="48" r="50" fill="#ffd98a" opacity="0.18" filter={`url(#${u}-blur)`} />
      <circle cx="318" cy="48" r="23" fill={`url(#${u}-moon)`} />
      <circle cx="311" cy="42" r="4" fill="#e8b56a" opacity="0.5" />
      <circle cx="325" cy="55" r="6" fill="#e8b56a" opacity="0.35" />
      <path d="M0 142 C62 118 112 134 164 124 C230 112 288 132 400 116 L400 240 L0 240 Z" fill={`url(#${u}-hill)`} />
      <g stroke="#082226" strokeWidth="8" strokeLinecap="round" fill="none">
        <path d="M46 240 C52 188 38 142 52 88" />
        <path d="M52 120 C76 102 92 84 114 76" strokeWidth="5" />
        <path d="M50 142 C28 126 18 104 8 92" strokeWidth="5" />
        <path d="M356 240 C350 184 364 138 350 80" />
        <path d="M352 118 C330 100 316 82 292 74" strokeWidth="5" />
        <path d="M354 140 C376 122 386 104 396 92" strokeWidth="5" />
      </g>
      {[[114, 76, 10], [88, 96, 8], [10, 92, 9], [292, 74, 10], [320, 96, 8], [394, 92, 9], [64, 152, 7]].map(([x, y, r], i) => (
        <g key={i}>
          <line x1={x} y1={y - 6} x2={x} y2={y} stroke="#0a2326" strokeWidth="1.4" />
          <circle cx={x} cy={y + r + 2} r={r * 2.2} fill="#ffc55a" opacity="0.22" filter={`url(#${u}-blur)`} />
          <ellipse cx={x} cy={y + r + 2} rx={r * 0.72} ry={r} fill={`url(#${u}-lantern)`} />
          <rect x={x - 4} y={y + r + 1} width="8" height="2.4" rx="1.2" fill="#3e2a0e" />
        </g>
      ))}
      <path d="M0 212 C76 184 142 196 200 192 C270 186 328 180 400 204 L400 240 L0 240 Z" fill="#06181d" />
      <path d="M0 228 C110 206 290 206 400 226 L400 240 L0 240 Z" fill="#041115" />
      <rect x="158" y="176" width="84" height="32" rx="8" fill="#3a2a17" />
      <ellipse cx="200" cy="176" rx="42" ry="11" fill="#7a5a2f" />
      <ellipse cx="200" cy="176" rx="30" ry="7" fill="none" stroke="#a67c42" strokeWidth="1.5" opacity="0.6" />
      <g>
        <ellipse cx="200" cy="188" rx="44" ry="44" fill="#ffd36a" opacity="0.2" filter={`url(#${u}-blur)`} />
        <path d="M170 94 L162 64 L191 82 Z" fill="#f3c246" />
        <path d="M230 94 L238 64 L209 82 Z" fill="#f3c246" />
        <ellipse cx="200" cy="145" rx="52" ry="55" fill={`url(#${u}-owl)`} />
        <ellipse cx="200" cy="158" rx="34" ry="36" fill="#fffdf4" opacity="0.7" />
        <path d="M152 130 C136 146 136 174 150 190 C158 168 158 148 164 132 Z" fill="#e9b53a" />
        <path d="M248 130 C264 146 264 174 250 190 C242 168 242 148 236 132 Z" fill="#d9a42f" />
        <circle cx="178" cy="118" r="21" fill="#fffdf7" />
        <circle cx="222" cy="118" r="21" fill="#fffdf7" />
        <circle cx="178" cy="118" r="21" fill="none" stroke="#f0b93f" strokeWidth="2.5" />
        <circle cx="222" cy="118" r="21" fill="none" stroke="#f0b93f" strokeWidth="2.5" />
        <path d="M165 110 L171 128 L177 114 L183 128 L190 110" fill="none" stroke="#0c2242" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M210 110 L216 128 L222 114 L228 128 L234 110" fill="none" stroke="#0c2242" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="170" cy="108" r="2.4" fill="#fff" />
        <circle cx="214" cy="108" r="2.4" fill="#fff" />
        <path d="M200 126 L190 140 L210 140 Z" fill="#f0a92e" />
        <path d="M200 131 L195 139 L205 139 Z" fill="#c77a14" />
        <circle cx="200" cy="164" r="12" fill="#f3c246" />
        <path d="M193 159 L196 167 L200 162 L204 167 L207 159" fill="none" stroke="#12224a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="rotate(6 256 158)">
          <rect x="242" y="132" width="46" height="58" rx="8" fill="#0f9e94" />
          <rect x="249" y="142" width="32" height="40" rx="4" fill="#fff7e4" />
          <rect x="257" y="128" width="16" height="10" rx="4" fill="#f3c246" />
          <path d="M254 154 H276 M254 162 H276 M254 170 H269" stroke="#12224a" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
          <path d="M255 148 l3 3 l6 -7" fill="none" stroke="#0f9e94" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <ellipse cx="180" cy="197" rx="13" ry="5" fill="#e8a52f" />
        <ellipse cx="220" cy="197" rx="13" ry="5" fill="#e8a52f" />
      </g>
      {[[126, 162], [276, 118], [98, 202], [304, 188], [148, 96]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="8" fill="#ffe27a" opacity="0.3" filter={`url(#${u}-blur)`} />
          <circle cx={x} cy={y} r="2.2" fill="#fff2a8" />
        </g>
      ))}
      <g fill="#0e3a2f">
        <path d="M18 240 C24 214 40 208 44 240 Z" />
        <path d="M34 240 C44 218 58 220 58 240 Z" />
        <path d="M342 240 C350 212 368 210 372 240 Z" />
        <path d="M362 240 C372 220 386 222 388 240 Z" />
      </g>
    </>
  );
}

function DoerScene({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#10264a" /><stop offset="0.45" stopColor="#b35c68" />
          <stop offset="0.75" stopColor="#ffb079" /><stop offset="1" stopColor="#ffe0ad" />
        </linearGradient>
        <linearGradient id={`${u}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7b27c" /><stop offset="0.3" stopColor="#2e7fa1" /><stop offset="1" stopColor="#0c3554" />
        </linearGradient>
        <linearGradient id={`${u}-dock`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5a33" /><stop offset="1" stopColor="#3f2614" />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${u}-sky)`} />
      <Stars seed={5} count={9} />
      <circle cx="302" cy="104" r="44" fill="#ffe6b0" opacity="0.4" />
      <circle cx="302" cy="104" r="23" fill="#fff0cf" />
      <path d="M0 118 C60 108 110 112 160 122 C220 132 280 110 400 120 L400 150 L0 150 Z" fill="#6e4a5c" opacity="0.65" />
      <g fill="#2a2c46">
        <rect x="12" y="96" width="58" height="46" rx="2" /><rect x="74" y="110" width="38" height="32" rx="2" />
        <path d="M12 96 L40 80 L70 96 Z" fill="#3a3b57" /><path d="M326 106 L354 90 L384 106 Z" fill="#3a3b57" />
        <rect x="326" y="106" width="58" height="36" rx="2" />
        {[22, 36, 50, 84, 338, 354, 370].map((x) => <rect key={x} x={x} y="108" width="7" height="9" rx="1" fill="#ffd27f" opacity="0.85" />)}
      </g>
      <rect x="0" y="138" width="400" height="102" fill={`url(#${u}-sea)`} />
      <g stroke="#ffd4a0" strokeWidth="1.6" strokeLinecap="round" opacity="0.55">
        <path d="M14 158 H48 M72 164 H104 M312 160 H352 M260 172 H300 M20 176 H46 M332 182 H372 M92 150 H118" />
      </g>
      <g stroke="#a7e3f2" strokeWidth="1.4" strokeLinecap="round" opacity="0.4">
        <path d="M30 194 H70 M296 200 H334 M78 216 H118 M326 222 H360" />
      </g>
      <g transform="translate(326 146)">
        <path d="M0 16 L40 16 L34 24 L6 24 Z" fill="#1a3049" />
        <path d="M20 0 L20 15 L36 15 Z" fill="#ffe1b0" opacity="0.9" />
        <path d="M18 4 L18 15 L6 15 Z" fill="#f3c246" opacity="0.9" />
      </g>
      <path d="M128 240 L166 150 L234 150 L272 240 Z" fill={`url(#${u}-dock)`} />
      <g stroke="#2a160a" strokeWidth="2" opacity="0.55">
        <path d="M144 218 H256 M152 198 H248 M160 178 H240 M167 160 H233 M186 150 L172 240 M214 150 L228 240" />
      </g>
      <g fill="#3a2415"><rect x="150" y="158" width="8" height="78" rx="2" /><rect x="242" y="158" width="8" height="78" rx="2" /></g>
      <g><rect x="238" y="120" width="6" height="44" fill="#3a2415" /><circle cx="241" cy="118" r="16" fill="#ffd36a" opacity="0.25" /><rect x="233" y="108" width="16" height="20" rx="4" fill="#ffd166" /><rect x="236" y="104" width="10" height="5" rx="2" fill="#3a2415" /></g>
      <g stroke="#2a2233" strokeWidth="1.8" fill="none" strokeLinecap="round">
        <path d="M92 56 Q98 48 104 56 Q110 48 116 56" /><path d="M128 78 Q133 72 138 78 Q143 72 148 78" />
      </g>
      <g>
        <ellipse cx="200" cy="208" rx="52" ry="10" fill="#1c0f07" opacity="0.38" />
        <path d="M172 120 C142 136 132 170 144 202 C158 188 172 182 182 180 Z" fill="#f3c246" />
        <path d="M228 120 C258 136 268 170 256 202 C242 188 228 182 218 180 Z" fill="#e0a92f" />
        <rect x="164" y="192" width="26" height="16" rx="7" fill="#f0b83a" /><rect x="210" y="192" width="26" height="16" rx="7" fill="#f0b83a" />
        <rect x="176" y="176" width="18" height="22" rx="6" fill="#13233f" /><rect x="206" y="176" width="18" height="22" rx="6" fill="#13233f" />
        <rect x="166" y="128" width="68" height="56" rx="22" fill="#0f9e94" />
        <path d="M174 142 C184 154 184 170 178 180" fill="none" stroke="#7fe3d8" strokeWidth="3" opacity="0.5" strokeLinecap="round" />
        <rect x="146" y="142" width="24" height="20" rx="10" fill="#fff3da" /><rect x="230" y="142" width="24" height="20" rx="10" fill="#fff3da" />
        <g transform="rotate(-4 252 156)">
          <rect x="232" y="136" width="46" height="40" rx="6" fill="#f7e3bd" /><rect x="250" y="136" width="9" height="40" fill="#f0b83a" />
          <path d="M226 149 H270" stroke="#f0b83a" strokeWidth="5" /><path d="M256 136 C258 126 268 126 266 136" fill="none" stroke="#8a5a1f" strokeWidth="2.4" />
        </g>
        <rect x="164" y="166" width="72" height="12" rx="4" fill="#12224a" /><rect x="194" y="164" width="16" height="16" rx="3" fill="#f3c246" /><rect x="172" y="168" width="12" height="16" rx="3" fill="#1f6f8f" />
        <circle cx="200" cy="102" r="30" fill="#fff3da" />
        <path d="M170 100 C168 78 184 66 200 66 C218 66 232 78 230 100 C222 88 214 84 200 84 C186 84 178 88 170 100 Z" fill="#13233f" />
        <circle cx="200" cy="66" r="10" fill="#13233f" />
        <circle cx="189" cy="103" r="4" fill="#12224a" /><circle cx="211" cy="103" r="4" fill="#12224a" />
        <circle cx="190.5" cy="101.5" r="1.3" fill="#fff" /><circle cx="212.5" cy="101.5" r="1.3" fill="#fff" />
        <path d="M190 114 Q200 122 210 114" fill="none" stroke="#12224a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="180" cy="112" r="4" fill="#f0a48b" opacity="0.45" /><circle cx="220" cy="112" r="4" fill="#f0a48b" opacity="0.45" />
        <path d="M174 122 Q200 134 226 122 L228 132 Q200 144 172 132 Z" fill="#e0a92f" />
      </g>
    </>
  );
}

function CoachScene({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c3326" /><stop offset="0.55" stopColor="#3f9a57" /><stop offset="1" stopColor="#e8f2a2" />
        </linearGradient>
        <linearGradient id={`${u}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f8f47" /><stop offset="1" stopColor="#143d26" />
        </linearGradient>
        <linearGradient id={`${u}-ray`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff9b0" stopOpacity="0.65" /><stop offset="1" stopColor="#fff9b0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${u}-sky)`} />
      <g fill={`url(#${u}-ray)`}>
        <path d="M200 0 L120 190 L160 190 Z" /><path d="M200 0 L228 190 L266 190 Z" />
        <path d="M200 0 L310 170 L346 170 Z" opacity="0.7" /><path d="M200 0 L62 172 L92 172 Z" opacity="0.6" />
      </g>
      <g fill="#0c3a29">
        <circle cx="36" cy="28" r="58" /><circle cx="104" cy="10" r="44" /><circle cx="356" cy="20" r="64" />
        <circle cx="296" cy="6" r="40" /><circle cx="200" cy="-18" r="52" />
      </g>
      <g fill="#1a6b43" opacity="0.85"><circle cx="74" cy="24" r="26" /><circle cx="330" cy="28" r="30" /></g>
      <g fill="#1b2d1c">
        <path d="M18 240 C26 150 14 84 24 26 L52 26 C44 92 56 164 48 240 Z" />
        <path d="M382 240 C374 150 386 84 376 26 L348 26 C356 92 344 164 352 240 Z" />
      </g>
      <path d="M0 186 C84 168 142 174 200 176 C264 178 324 164 400 182 L400 240 L0 240 Z" fill={`url(#${u}-floor)`} />
      <ellipse cx="200" cy="196" rx="142" ry="30" fill="#9dd46a" opacity="0.32" />
      <g fill="#0f4a2c">
        <path d="M24 240 C30 212 44 202 54 240 Z" /><path d="M46 240 C54 216 70 214 74 240 Z" />
        <path d="M330 240 C340 210 356 204 364 240 Z" /><path d="M354 240 C364 218 380 216 384 240 Z" />
      </g>
      <g fill="none" stroke="#fff0a0" strokeWidth="3" strokeLinecap="round" opacity="0.8">
        <path d="M78 206 l16 -8 l16 8" /><path d="M112 222 l16 -8 l16 8" /><path d="M292 206 l16 -8 l16 8" /><path d="M260 222 l16 -8 l16 8" />
      </g>
      <g>
        <ellipse cx="200" cy="204" rx="58" ry="11" fill="#0a2414" opacity="0.45" />
        <rect x="152" y="188" width="96" height="24" rx="9" fill="#3f2b16" /><ellipse cx="200" cy="188" rx="48" ry="11" fill="#7a5930" />
        <rect x="164" y="124" width="72" height="64" rx="26" fill="#1e3566" />
        <path d="M174 136 C186 148 186 168 180 178" fill="none" stroke="#4267a8" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
        <rect x="144" y="140" width="28" height="20" rx="10" fill="#fff3da" /><rect x="228" y="140" width="28" height="20" rx="10" fill="#fff3da" />
        <g transform="rotate(-7 252 156)">
          <rect x="230" y="132" width="46" height="42" rx="5" fill="#f3c246" /><rect x="234" y="136" width="38" height="34" rx="3" fill="#fff5dc" />
          <path d="M246 132 V170" stroke="#c98f1e" strokeWidth="2" />
          <path d="M252 146 H266 M252 153 H266 M252 160 H262" stroke="#12224a" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </g>
        <path d="M180 126 L200 150 L220 126" fill="none" stroke="#f3c246" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="200" cy="158" r="7" fill="#f3c246" /><rect x="196" y="152" width="8" height="4" rx="2" fill="#12224a" />
        <circle cx="200" cy="102" r="37" fill="#fff4df" />
        <path d="M168 92 C168 72 183 62 198 64 C190 74 185 88 183 108 C175 106 169 100 168 92 Z" fill="#12224a" />
        <path d="M232 92 C232 72 217 62 202 64 C210 74 215 88 217 108 C225 106 231 100 232 92 Z" fill="#12224a" />
        <ellipse cx="200" cy="108" rx="20" ry="18" fill="#fffaf0" />
        <circle cx="185" cy="100" r="7" fill="#fff" /><circle cx="215" cy="100" r="7" fill="#fff" />
        <circle cx="186" cy="100" r="3.4" fill="#12224a" /><circle cx="214" cy="100" r="3.4" fill="#12224a" />
        <ellipse cx="200" cy="112" rx="7" ry="5" fill="#12224a" />
        <path d="M191 121 Q200 126 209 121" fill="none" stroke="#12224a" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M162 86 C160 58 180 44 200 44 C222 44 242 58 238 86 Z" fill="#f3c246" />
        <rect x="190" y="36" width="20" height="10" rx="5" fill="#ffe58a" />
        <path d="M236 82 C254 83 266 89 272 96 C256 98 242 96 232 92 Z" fill="#e0a62d" />
      </g>
      {[[112, 118, -25], [292, 128, 28], [136, 80, 15], [320, 88, -32]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="11" ry="5" fill="#b9e47a" opacity="0.8" /><circle r="0" /></g>
      ))}
    </>
  );
}

function GapzScene({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#190a3d" /><stop offset="0.5" stopColor="#4a2496" /><stop offset="1" stopColor="#a06ee8" />
        </linearGradient>
        <radialGradient id={`${u}-stone`} cx="0.45" cy="0.15" r="0.9">
          <stop offset="0" stopColor="#ffe9a8" /><stop offset="0.25" stopColor="#7a4ac9" /><stop offset="1" stopColor="#241047" />
        </radialGradient>
        <filter id={`${u}-blur`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>
      <rect width="400" height="240" fill={`url(#${u}-sky)`} />
      <Stars seed={7} count={28} />
      <circle cx="326" cy="52" r="26" fill="#ffd27a" opacity="0.85" />
      <circle cx="326" cy="52" r="40" fill="#ffd27a" opacity="0.16" filter={`url(#${u}-blur)`} />
      {[[54, 198, 46], [132, 174, 40], [212, 150, 40], [290, 118, 38], [356, 88, 32]].map(([x, y, w], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y - 4} rx={w * 0.7} ry="10" fill="#c9a5ff" opacity="0.35" filter={`url(#${u}-blur)`} />
          <ellipse cx={x} cy={y - 4} rx={w * 0.62} ry="9" fill="#e9d6ff" opacity="0.8" />
          <path d={`M${x - w / 2} ${y} C${x - w / 2 + 8} ${y + 22} ${x - w / 4} ${y + 34} ${x} ${y + 38} C${x + w / 4} ${y + 34} ${x + w / 2 - 8} ${y + 22} ${x + w / 2} ${y} Z`} fill={`url(#${u}-stone)`} />
          <path d={`M${x - w / 4} ${y + 12} L${x - 4} ${y + 24}`} stroke="#b794f6" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
        </g>
      ))}
      <path d="M62 186 C98 146 132 160 160 150 C190 138 208 140 232 132 C266 120 296 106 330 96" fill="none" stroke="#ffe38a" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" opacity="0.9" />
      {[[96, 164], [176, 144], [254, 124], [312, 104]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="#ffe38a" opacity="0.35" filter={`url(#${u}-blur)`} />
          <path d={`M${x} ${y - 7} L${x + 5} ${y} L${x} ${y + 7} L${x - 5} ${y} Z`} fill="#fff2b0" />
        </g>
      ))}
      <ellipse cx="200" cy="224" rx="150" ry="18" fill="#12062b" opacity="0.6" />
      <g>
        <ellipse cx="200" cy="122" rx="62" ry="58" fill="#b38cff" opacity="0.25" filter={`url(#${u}-blur)`} />
        <ellipse cx="174" cy="164" rx="17" ry="9" fill="#4b2496" /><ellipse cx="228" cy="162" rx="17" ry="9" fill="#4b2496" />
        <path d="M200 64 C214 64 220 72 230 72 C242 74 246 84 250 92 C260 100 260 112 262 122 C264 136 256 146 246 150 C240 162 226 168 214 164 C208 170 194 170 188 164 C174 168 160 160 154 150 C144 146 138 134 140 122 C140 112 142 100 152 92 C156 82 162 74 172 72 C182 72 188 64 200 64 Z" fill="#7c4bd4" />
        <path d="M200 72 C212 72 218 80 228 80 C238 82 242 90 246 98 C254 104 254 114 256 124 C256 136 250 142 242 148 C234 158 222 160 212 156 C206 162 194 162 188 156 C174 160 164 154 158 146 C148 140 146 130 148 122 C146 108 148 98 156 92 C162 82 170 78 178 78 C186 76 190 72 200 72 Z" fill="#9a6bf0" />
        <ellipse cx="182" cy="106" rx="28" ry="22" fill="#b995ff" opacity="0.5" />
        <circle cx="178" cy="110" r="20" fill="#fff" /><circle cx="224" cy="110" r="20" fill="#fff" />
        <circle cx="181" cy="112" r="10" fill="#1c0c3e" /><circle cx="221" cy="112" r="10" fill="#1c0c3e" />
        <circle cx="184" cy="108" r="3.4" fill="#fff" /><circle cx="224" cy="108" r="3.4" fill="#fff" />
        <circle cx="174" cy="106" r="2" fill="#ffe38a" opacity="0.9" /><circle cx="214" cy="106" r="2" fill="#ffe38a" opacity="0.9" />
        <ellipse cx="160" cy="134" rx="8" ry="5" fill="#ff9ccf" opacity="0.7" /><ellipse cx="242" cy="134" rx="8" ry="5" fill="#ff9ccf" opacity="0.7" />
        <path d="M190 136 Q200 148 210 136" fill="none" stroke="#2b1260" strokeWidth="4" strokeLinecap="round" />
        <path d="M146 124 C132 128 130 140 140 146" fill="none" stroke="#5d2fb3" strokeWidth="10" strokeLinecap="round" />
        <path d="M254 122 C268 126 270 138 260 144" fill="none" stroke="#5d2fb3" strokeWidth="10" strokeLinecap="round" />
        <g transform="rotate(18 268 132)">
          <rect x="256" y="120" width="42" height="14" rx="4" fill="#f3c246" />
          <path d="M264 120 V126 M272 120 V128 M280 120 V126 M288 120 V128" stroke="#7a4a10" strokeWidth="2" strokeLinecap="round" />
        </g>
        <path d="M196 68 Q200 54 206 64 Q212 52 216 68" fill="#f3c246" />
      </g>
    </>
  );
}

function StanScene({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06283f" /><stop offset="0.5" stopColor="#2a82a6" /><stop offset="1" stopColor="#bfeffa" />
        </linearGradient>
        <linearGradient id={`${u}-peak`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fc9e2" /><stop offset="0.45" stopColor="#2f7ea3" /><stop offset="1" stopColor="#0d3c5c" />
        </linearGradient>
        <linearGradient id={`${u}-peak2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe8f4" /><stop offset="1" stopColor="#3a91b4" />
        </linearGradient>
        <linearGradient id={`${u}-lake`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fd0e8" /><stop offset="1" stopColor="#0c4767" />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${u}-sky)`} />
      <Stars seed={6} count={10} />
      <circle cx="322" cy="52" r="34" fill="#fff4cf" opacity="0.35" /><circle cx="322" cy="52" r="19" fill="#fff4cf" />
      <path d="M0 172 L62 86 L108 136 L150 80 L218 176 Z" fill={`url(#${u}-peak2)`} opacity="0.65" />
      <path d="M262 172 L322 96 L400 190 L262 190 Z" fill={`url(#${u}-peak2)`} opacity="0.55" />
      <path d="M-20 210 L92 74 L152 138 L197 92 L288 210 Z" fill={`url(#${u}-peak)`} />
      <path d="M92 74 L74 96 L92 90 L108 104 L124 92 Z" fill="#e6fbff" opacity="0.85" />
      <path d="M197 92 L181 112 L197 106 L213 124 L228 110 Z" fill="#e6fbff" opacity="0.7" />
      <path d="M288 210 L346 120 L420 210 Z" fill="#236f92" />
      <path d="M346 120 L334 138 L346 134 L360 150 L372 138 Z" fill="#d6f7ff" opacity="0.8" />
      <g fill="none" stroke="#f3c246" strokeWidth="2.2" strokeLinecap="round" opacity="0.8">
        <path d="M92 96 L92 126 L112 142 L112 164" /><path d="M197 116 L197 144 L176 160" /><path d="M346 144 L346 168 L322 182" />
        <circle cx="112" cy="164" r="3" fill="#ffe27a" stroke="none" /><circle cx="176" cy="160" r="3" fill="#ffe27a" stroke="none" /><circle cx="322" cy="182" r="3" fill="#ffe27a" stroke="none" />
      </g>
      <path d="M0 198 C90 184 160 196 230 190 C300 184 350 194 400 186 L400 240 L0 240 Z" fill={`url(#${u}-lake)`} />
      <g stroke="#d6f7ff" strokeWidth="1.6" fill="none" opacity="0.55" strokeLinecap="round">
        <path d="M28 214 H92 M118 220 H178 M256 216 H322 M332 226 H382" />
      </g>
      <g>
        <path d="M42 202 L54 164 L68 178 L78 202 Z" fill="#7ddef0" opacity="0.9" /><path d="M54 164 L60 190 L54 202 Z" fill="#d6faff" opacity="0.7" />
        <path d="M330 202 L342 160 L356 176 L368 202 Z" fill="#7ddef0" opacity="0.9" /><path d="M342 160 L348 186 L342 202 Z" fill="#d6faff" opacity="0.7" />
      </g>
      <ellipse cx="200" cy="212" rx="48" ry="12" fill="#062c45" opacity="0.55" />
      <ellipse cx="200" cy="200" rx="44" ry="14" fill="#1f5f7e" /><ellipse cx="200" cy="195" rx="36" ry="10" fill="#3b8cac" />
      <g>
        <rect x="184" y="164" width="7" height="36" rx="3" fill="#f3c246" /><rect x="208" y="164" width="7" height="36" rx="3" fill="#f3c246" />
        <path d="M174 198 H190 M204 198 H222" stroke="#f3c246" strokeWidth="5" strokeLinecap="round" />
        <path d="M160 148 C136 150 124 164 132 174 C144 178 158 168 168 158 Z" fill="#1e3566" />
        <ellipse cx="196" cy="150" rx="38" ry="30" fill="#f7f2e4" />
        <path d="M168 146 C184 138 214 142 230 152 C220 168 178 172 164 160 Z" fill="#dfeef3" opacity="0.75" />
        <path d="M200 144 C216 140 236 150 240 164 C224 168 208 162 196 154 Z" fill="#1e3566" />
        <path d="M178 142 C166 124 160 104 170 88 C178 78 194 78 200 90 C188 96 184 112 192 130" fill="#f7f2e4" />
        <circle cx="186" cy="84" r="19" fill="#f7f2e4" />
        <path d="M184 66 C190 56 204 56 210 64 C202 64 198 68 194 74 Z" fill="#0f5f7a" />
        <circle cx="193" cy="82" r="4.6" fill="#12224a" /><circle cx="194.6" cy="80.4" r="1.6" fill="#fff" />
        <path d="M204 84 L238 92 L204 96 Z" fill="#f3c246" /><path d="M204 90 L238 92 L204 96 Z" fill="#d1991f" />
        <g transform="rotate(-4 284 152)">
          <rect x="246" y="128" width="78" height="52" rx="7" fill="#0f5f7a" />
          <rect x="251" y="132" width="33" height="44" rx="4" fill="#fff8e6" /><rect x="286" y="132" width="33" height="44" rx="4" fill="#fff8e6" />
          <path d="M284 132 V176" stroke="#c98f1e" strokeWidth="2.4" />
          <path d="M256 142 H274 M256 150 H274 M256 158 H270 M292 142 H310 M292 150 H310 M292 158 H304" stroke="#12224a" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <circle cx="306" cy="166" r="5" fill="#f3c246" />
        </g>
        <path d="M218 148 C238 138 250 144 254 152" fill="none" stroke="#1e3566" strokeWidth="11" strokeLinecap="round" />
      </g>
      <g fill="#062c45" opacity="0.8"><path d="M8 240 C12 220 26 214 32 240 Z" /><path d="M362 240 C368 218 384 214 390 240 Z" /></g>
    </>
  );
}

function ProoferScene({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#032b38" /><stop offset="0.45" stopColor="#087480" /><stop offset="1" stopColor="#25b8a4" />
        </linearGradient>
        <linearGradient id={`${u}-ray`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c6fff2" stopOpacity="0.5" /><stop offset="1" stopColor="#c6fff2" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${u}-pearl`} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#d6fff4" /><stop offset="1" stopColor="#57dcc4" />
        </radialGradient>
        <filter id={`${u}-blur`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>
      <rect width="400" height="240" fill={`url(#${u}-sea)`} />
      <g fill={`url(#${u}-ray)`}><path d="M60 0 L150 210 L200 210 Z" /><path d="M190 0 L240 210 L292 210 Z" /><path d="M310 0 L344 170 L386 170 Z" /></g>
      <g fill="#0a4d5c" opacity="0.75">
        <path d="M44 74 C58 64 76 64 88 74 C76 84 58 84 44 74 Z M44 74 L32 66 L32 82 Z" />
        <path d="M320 56 C334 46 350 46 362 56 C350 66 334 66 320 56 Z M362 56 L374 48 L374 64 Z" />
      </g>
      <g>
        <path d="M26 240 C26 200 10 186 18 162 C24 148 40 150 40 168 C40 148 56 144 62 160 C68 180 56 198 58 240 Z" fill="#ff7f9e" />
        <path d="M326 240 C326 202 310 188 318 164 C324 150 340 150 342 168 C344 148 360 146 364 162 C370 182 356 200 358 240 Z" fill="#ffb35c" />
        <path d="M90 240 C90 214 80 202 88 184 C94 174 106 178 106 190 C108 178 120 176 124 188 C128 202 116 216 118 240 Z" fill="#f3c246" opacity="0.85" />
        <path d="M272 240 C272 216 262 206 270 190 C276 180 288 184 288 196 C292 186 304 186 306 198 C310 212 298 222 298 240 Z" fill="#ff8fb8" opacity="0.85" />
      </g>
      <path d="M0 220 C60 204 130 212 200 212 C280 212 330 202 400 216 L400 240 L0 240 Z" fill="#0e4b52" />
      <path d="M0 232 C100 220 300 220 400 232 L400 240 L0 240 Z" fill="#082c36" />
      <g fill="#ffe6bf" opacity="0.85"><path d="M66 212 C72 200 86 200 92 212 Z" /><path d="M308 214 C314 204 326 204 332 214 Z" /><path d="M136 224 C140 216 150 216 154 224 Z" /></g>
      <ellipse cx="276" cy="196" rx="48" ry="16" fill="#093b44" />
      <circle cx="276" cy="172" r="26" fill="#7dffdf" opacity="0.35" filter={`url(#${u}-blur)`} />
      <circle cx="276" cy="172" r="15" fill={`url(#${u}-pearl)`} />
      <path d="M266 200 C270 190 282 190 286 200 Z" fill="#f3c246" />
      <g>
        <ellipse cx="176" cy="218" rx="54" ry="9" fill="#032129" opacity="0.55" />
        <path d="M128 190 C104 178 96 200 112 210 C122 216 142 214 152 204 C142 202 136 198 132 190 Z" fill="#7b8794" />
        <path d="M116 190 L124 196 M120 197 L130 202 M108 197 L118 204" stroke="#d6e0e8" strokeWidth="3" strokeLinecap="round" />
        <rect x="140" y="142" width="72" height="66" rx="24" fill="#0f7e80" />
        <rect x="158" y="148" width="36" height="42" rx="14" fill="#e9f6ef" opacity="0.9" />
        <rect x="138" y="184" width="76" height="12" rx="4" fill="#f3c246" />
        <rect x="170" y="180" width="16" height="20" rx="4" fill="#12224a" /><circle cx="178" cy="190" r="4" fill="#f3c246" />
        <rect x="122" y="156" width="26" height="20" rx="10" fill="#dfe8ee" /><rect x="204" y="158" width="26" height="20" rx="10" fill="#dfe8ee" />
        <g transform="rotate(18 236 150)">
          <rect x="230" y="150" width="9" height="38" rx="4" fill="#12224a" />
          <circle cx="235" cy="142" r="24" fill="#bff9ff" fillOpacity="0.3" stroke="#f3c246" strokeWidth="6" />
          <path d="M224 134 C230 128 240 128 246 134" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        </g>
        <circle cx="174" cy="112" r="37" fill="#e9f1f5" />
        <path d="M148 100 C142 86 144 78 148 74 C158 74 164 80 166 88 C162 94 156 98 148 100 Z" fill="#5f6d7a" />
        <path d="M200 100 C206 86 204 78 200 74 C190 74 184 80 182 88 C186 94 192 98 200 100 Z" fill="#5f6d7a" />
        <path d="M143 104 C154 94 166 94 174 102 C182 94 194 94 205 104 C202 118 190 122 174 122 C158 122 146 118 143 104 Z" fill="#243447" />
        <circle cx="160" cy="108" r="8" fill="#fff" /><circle cx="190" cy="108" r="8" fill="#fff" />
        <circle cx="162" cy="109" r="4" fill="#12224a" /><circle cx="188" cy="109" r="4" fill="#12224a" />
        <ellipse cx="175" cy="124" rx="18" ry="13" fill="#fffaf3" />
        <ellipse cx="175" cy="119" rx="6" ry="4" fill="#12224a" />
        <path d="M166 128 Q175 134 184 128" fill="none" stroke="#12224a" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g fill="none" stroke="#d6fff6" strokeWidth="1.5" opacity="0.65">
        <circle cx="84" cy="64" r="5" /><circle cx="96" cy="44" r="3" /><circle cx="300" cy="96" r="4" /><circle cx="316" cy="76" r="2.4" /><circle cx="52" cy="180" r="3.4" />
      </g>
      <g fill="none" stroke="#1b8a6c" strokeWidth="5" strokeLinecap="round">
        <path d="M384 240 C374 210 392 196 382 170 C376 156 388 146 384 134" /><path d="M10 240 C18 216 4 200 12 178" />
      </g>
    </>
  );
}

function SigScene({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#200b3c" /><stop offset="0.42" stopColor="#7b2366" />
          <stop offset="0.78" stopColor="#f27ea8" /><stop offset="1" stopColor="#ffd2d9" />
        </linearGradient>
        <linearGradient id={`${u}-aurora`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#76ffd8" stopOpacity="0" /><stop offset="0.35" stopColor="#7dffd7" stopOpacity="0.65" />
          <stop offset="0.7" stopColor="#ffe38a" stopOpacity="0.65" /><stop offset="1" stopColor="#ff9ccf" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${u}-mountain`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#431a55" /><stop offset="1" stopColor="#170826" />
        </linearGradient>
        <linearGradient id={`${u}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff2b0" /><stop offset="0.5" stopColor="#f3c246" /><stop offset="1" stopColor="#b8791b" />
        </linearGradient>
        <filter id={`${u}-blur`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
      </defs>
      <rect width="400" height="240" fill={`url(#${u}-sky)`} />
      <Stars seed={9} count={22} />
      <path d="M-20 70 C80 20 160 110 250 56 C320 16 380 66 430 42 L430 132 C340 150 260 102 180 132 C100 160 30 118 -20 130 Z" fill={`url(#${u}-aurora)`} />
      <path d="M-20 122 C70 92 150 144 240 104 C320 70 370 104 430 88" fill="none" stroke="#ffe38a" strokeWidth="3" opacity="0.38" />
      <g fill="#ffb6d0" opacity="0.5"><ellipse cx="84" cy="176" rx="76" ry="22" /><ellipse cx="320" cy="182" rx="86" ry="24" /></g>
      <path d="M36 240 L132 108 L176 158 L214 118 L300 240 Z" fill={`url(#${u}-mountain)`} />
      <path d="M132 108 L116 132 L132 128 L146 142 L160 130 Z" fill="#ffe6f0" opacity="0.85" />
      <path d="M214 118 L202 138 L214 134 L226 148 L238 136 Z" fill="#ffd7e8" opacity="0.7" />
      <ellipse cx="200" cy="224" rx="170" ry="22" fill="#12061f" opacity="0.75" />
      <path d="M144 240 C152 222 180 214 200 214 C224 214 252 222 260 240 Z" fill="#2a1238" />
      <circle cx="200" cy="160" r="72" fill="none" stroke="#f3c246" strokeWidth="2.5" strokeDasharray="3 8" opacity="0.55" />
      <circle cx="200" cy="160" r="60" fill="#ffd36a" opacity="0.1" />
      <g>
        <ellipse cx="200" cy="160" rx="58" ry="54" fill="#ffdf6e" opacity="0.18" filter={`url(#${u}-blur)`} />
        <ellipse cx="166" cy="208" rx="24" ry="11" fill="#137a7a" /><ellipse cx="234" cy="208" rx="24" ry="11" fill="#137a7a" />
        <ellipse cx="166" cy="210" rx="12" ry="5" fill="#7fe3d8" opacity="0.6" /><ellipse cx="234" cy="210" rx="12" ry="5" fill="#7fe3d8" opacity="0.6" />
        <ellipse cx="200" cy="166" rx="48" ry="44" fill="#17a39b" />
        <ellipse cx="200" cy="178" rx="30" ry="26" fill="#d6fff0" opacity="0.75" />
        <circle cx="177" cy="106" r="25" fill="#0d6f70" /><circle cx="223" cy="106" r="25" fill="#0d6f70" />
        <circle cx="177" cy="104" r="19" fill="#ffe9a8" /><circle cx="223" cy="104" r="19" fill="#ffe9a8" />
        <circle cx="180" cy="106" r="8" fill="#12224a" /><circle cx="220" cy="106" r="8" fill="#12224a" />
        <circle cx="182.5" cy="103" r="2.8" fill="#fff" /><circle cx="222.5" cy="103" r="2.8" fill="#fff" />
        <path d="M164 140 Q200 164 236 140" fill="none" stroke="#0b3f4a" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="152" cy="142" rx="8" ry="5" fill="#ff8fb8" opacity="0.6" /><ellipse cx="248" cy="142" rx="8" ry="5" fill="#ff8fb8" opacity="0.6" />
        <path d="M160 168 C142 172 138 188 152 194" fill="none" stroke="#127f80" strokeWidth="14" strokeLinecap="round" />
        <path d="M240 166 C258 152 270 136 274 118" fill="none" stroke="#127f80" strokeWidth="14" strokeLinecap="round" />
        <g transform="rotate(12 276 96)">
          <rect x="262" y="84" width="28" height="34" rx="7" fill={`url(#${u}-gold)`} />
          <rect x="258" y="116" width="36" height="12" rx="4" fill="#8a5a1f" />
          <rect x="270" y="64" width="12" height="24" rx="5" fill="#b8791b" /><circle cx="276" cy="58" r="11" fill="#f3c246" />
          <text x="276" y="101" textAnchor="middle" fontSize="9" fontWeight="800" fill="#4a2a00" fontFamily="sans-serif">SIGNED</text>
        </g>
        {[[306, 76], [316, 104], [292, 52]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y - 6} L${x + 2} ${y - 2} L${x + 6} ${y} L${x + 2} ${y + 2} L${x} ${y + 6} L${x - 2} ${y + 2} L${x - 6} ${y} L${x - 2} ${y - 2} Z`} fill="#fff0a8" />
        ))}
      </g>
    </>
  );
}

function HandyScene({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a1a13" /><stop offset="0.45" stopColor="#b45330" />
          <stop offset="0.8" stopColor="#ffb35c" /><stop offset="1" stopColor="#ffe0a3" />
        </linearGradient>
        <linearGradient id={`${u}-cliff`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b2f22" /><stop offset="1" stopColor="#2a100d" />
        </linearGradient>
        <linearGradient id={`${u}-far`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c06a44" /><stop offset="1" stopColor="#7b3a2b" />
        </linearGradient>
        <filter id={`${u}-blur`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
      </defs>
      <rect width="400" height="240" fill={`url(#${u}-sky)`} />
      <Stars seed={11} count={8} />
      <circle cx="200" cy="118" r="52" fill="#ffe2a1" opacity="0.35" filter={`url(#${u}-blur)`} />
      <circle cx="200" cy="118" r="30" fill="#ffe9b8" opacity="0.9" />
      <path d="M0 156 L84 120 L142 146 L210 112 L286 144 L348 116 L400 148 L400 240 L0 240 Z" fill={`url(#${u}-far)`} opacity="0.8" />
      <path d="M0 188 L66 156 L130 176 L212 150 L282 174 L350 148 L400 176 L400 240 L0 240 Z" fill="#8d4632" opacity="0.9" />
      <g stroke="#3a1a13" strokeWidth="3" fill="none">
        <path d="M338 164 L338 108 M338 116 L366 102 M338 116 L314 104 M338 134 L360 124 M338 134 L318 126" />
      </g>
      <g fill="#ffe6b0" opacity="0.85"><rect x="336" y="92" width="4" height="20" rx="2" /></g>
      <path d="M0 144 L26 154 L18 240 L0 240 Z" fill={`url(#${u}-cliff)`} /><path d="M0 162 L52 172 L44 240 L0 240 Z" fill="#411b15" />
      <path d="M400 144 L374 154 L382 240 L400 240 Z" fill={`url(#${u}-cliff)`} /><path d="M400 162 L348 172 L356 240 L400 240 Z" fill="#411b15" />
      <path d="M0 214 C90 200 160 214 230 206 C300 198 352 210 400 204 L400 240 L0 240 Z" fill="#1c0908" opacity="0.75" />
      <g stroke="#ffb26b" strokeWidth="2" opacity="0.28"><path d="M30 226 H130 M260 232 H340 M120 212 H210" /></g>
      <g>
        <path d="M26 172 C120 206 280 206 374 172" fill="none" stroke="#2f1b12" strokeWidth="7" />
        <path d="M26 160 C120 194 280 194 374 160" fill="none" stroke="#3e2518" strokeWidth="3" />
        {[0.08, 0.18, 0.28, 0.38, 0.48, 0.58, 0.68, 0.78, 0.88, 0.96].map((t, i) => {
          const x = 26 + 348 * t;
          const top = 160 + Math.sin(Math.PI * t) * 34;
          const low = 172 + Math.sin(Math.PI * t) * 34;
          return (
            <g key={i}>
              <line x1={x} y1={top} x2={x} y2={low + 4} stroke="#3e2518" strokeWidth="2.4" />
              <rect x={x - 8} y={low + 1} width="18" height="5" rx="2" fill="#b07142" />
            </g>
          );
        })}
        <path d="M30 180 C120 214 280 214 370 180" fill="none" stroke="#3d6b3a" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
      </g>
      <g>
        <ellipse cx="200" cy="210" rx="40" ry="8" fill="#120605" opacity="0.5" />
        <path d="M154 182 C118 168 108 138 132 128 C150 120 164 142 154 156 C150 164 148 174 158 180 Z" fill="#b8c0c8" />
        <path d="M126 140 C126 146 134 148 138 144 M132 156 C136 160 142 158 146 154 M142 132 C146 128 154 130 154 136" fill="none" stroke="#12224a" strokeWidth="5" strokeLinecap="round" />
        <rect x="178" y="188" width="16" height="24" rx="7" fill="#5a6470" /><rect x="204" y="188" width="16" height="24" rx="7" fill="#5a6470" />
        <ellipse cx="184" cy="212" rx="11" ry="5" fill="#12224a" /><ellipse cx="214" cy="212" rx="11" ry="5" fill="#12224a" />
        <rect x="168" y="132" width="64" height="64" rx="25" fill="#8b96a3" /><rect x="182" y="148" width="36" height="42" rx="16" fill="#ecf1f2" />
        <path d="M174 138 C200 156 220 176 230 188" fill="none" stroke="#f3c246" strokeWidth="6" strokeLinecap="round" />
        <rect x="216" y="176" width="30" height="24" rx="6" fill="#0f9e94" /><rect x="222" y="176" width="18" height="8" rx="3" fill="#f3c246" />
        <path d="M170 148 C154 138 144 122 142 104" fill="none" stroke="#8b96a3" strokeWidth="13" strokeLinecap="round" />
        <path d="M230 148 C246 138 254 120 256 102" fill="none" stroke="#8b96a3" strokeWidth="13" strokeLinecap="round" />
        <line x1="140" y1="104" x2="140" y2="58" stroke="#3a2415" strokeWidth="4" strokeLinecap="round" />
        <path d="M140 60 L184 72 L140 86 Z" fill="#f3c246" /><circle cx="150" cy="73" r="4" fill="#8a5a1f" />
        <line x1="258" y1="102" x2="258" y2="56" stroke="#3a2415" strokeWidth="4" strokeLinecap="round" />
        <path d="M258 58 L302 70 L258 84 Z" fill="#14b8a6" />
        <path d="M266 70 l5 4 l8 -9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="200" cy="108" r="34" fill="#dfe6e9" />
        <path d="M166 96 C164 80 174 70 186 68 C182 78 180 90 182 100 Z" fill="#8b96a3" />
        <path d="M234 96 C236 80 226 70 214 68 C218 78 220 90 218 100 Z" fill="#8b96a3" />
        <path d="M170 98 C178 90 188 90 200 98 C212 90 222 90 230 98 C228 106 218 108 200 108 C182 108 172 106 170 98 Z" fill="#ecf1f2" />
        <circle cx="184" cy="106" r="9" fill="#fff" /><circle cx="216" cy="106" r="9" fill="#fff" />
        <circle cx="185" cy="106" r="4.4" fill="#12224a" /><circle cx="215" cy="106" r="4.4" fill="#12224a" />
        <ellipse cx="200" cy="120" rx="15" ry="11" fill="#f7fafb" />
        <ellipse cx="200" cy="116" rx="5" ry="3.4" fill="#12224a" />
        <path d="M191 124 Q200 131 209 124" fill="none" stroke="#12224a" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M194 78 Q200 62 206 78 Q200 74 194 78 Z" fill="#f3c246" />
      </g>
    </>
  );
}

function TallyScene({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081c50" /><stop offset="0.45" stopColor="#2869c9" />
          <stop offset="0.8" stopColor="#7fd0f5" /><stop offset="1" stopColor="#d8f4ff" />
        </linearGradient>
        <linearGradient id={`${u}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f78c9" /><stop offset="1" stopColor="#083a7a" />
        </linearGradient>
        <linearGradient id={`${u}-sand`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe4a3" /><stop offset="1" stopColor="#c99452" />
        </linearGradient>
        <filter id={`${u}-blur`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <rect width="400" height="240" fill={`url(#${u}-sky)`} />
      <Stars seed={13} count={7} />
      <circle cx="316" cy="52" r="26" fill="#fff1b8" opacity="0.9" />
      <circle cx="316" cy="52" r="42" fill="#fff1b8" opacity="0.25" filter={`url(#${u}-blur)`} />
      <g fill="#ffffff" opacity="0.55"><ellipse cx="92" cy="62" rx="42" ry="11" /><ellipse cx="112" cy="54" rx="26" ry="10" /><ellipse cx="306" cy="96" rx="38" ry="9" /></g>
      <rect x="0" y="122" width="400" height="118" fill={`url(#${u}-sea)`} />
      <g stroke="#c9f0ff" strokeWidth="2" fill="none" opacity="0.55" strokeLinecap="round">
        <path d="M18 146 C38 138 58 138 78 146" /><path d="M290 152 C312 144 334 144 356 152" />
        <path d="M54 168 C76 160 100 160 122 168" /><path d="M282 176 C306 168 332 168 356 176" />
        <path d="M20 196 C40 189 62 189 82 196" /><path d="M320 202 C342 195 364 195 386 202" />
      </g>
      <ellipse cx="200" cy="204" rx="142" ry="46" fill={`url(#${u}-sand)`} />
      <ellipse cx="200" cy="198" rx="136" ry="40" fill="#b9e5ff" opacity="0.75" />
      <ellipse cx="200" cy="200" rx="118" ry="30" fill="#3f9fe0" />
      <ellipse cx="200" cy="202" rx="94" ry="21" fill="#7fd0f5" opacity="0.85" />
      <g fill="none" stroke="#fff" strokeWidth="2" opacity="0.65">
        <ellipse cx="128" cy="200" rx="26" ry="8" /><ellipse cx="272" cy="202" rx="24" ry="7" /><ellipse cx="200" cy="214" rx="54" ry="7" />
      </g>
      <g>
        <path d="M320 200 C318 176 326 158 338 146" fill="none" stroke="#6b4423" strokeWidth="7" strokeLinecap="round" />
        <g fill="#1f8a5b">
          <path d="M338 146 C356 136 370 142 378 156 C364 152 350 152 338 146 Z" />
          <path d="M338 146 C326 130 308 130 298 142 C312 140 326 144 338 146 Z" />
          <path d="M338 146 C342 128 358 122 372 128 C358 132 348 138 338 146 Z" />
          <path d="M338 146 C324 150 312 162 310 176 C320 164 330 156 338 146 Z" />
        </g>
      </g>
      <ellipse cx="200" cy="196" rx="56" ry="16" fill="#3c4a63" />
      <ellipse cx="200" cy="192" rx="48" ry="12" fill="#5d6d85" />
      <g>
        <ellipse cx="168" cy="180" rx="18" ry="11" fill="#7a4a2a" /><ellipse cx="232" cy="180" rx="18" ry="11" fill="#7a4a2a" />
        <ellipse cx="168" cy="182" rx="10" ry="5" fill="#e8c088" /><ellipse cx="232" cy="182" rx="10" ry="5" fill="#e8c088" />
        <ellipse cx="200" cy="146" rx="48" ry="46" fill="#a5673a" />
        <ellipse cx="200" cy="156" rx="31" ry="30" fill="#f0d3a4" />
        <circle cx="165" cy="88" r="17" fill="#a5673a" /><circle cx="235" cy="88" r="17" fill="#a5673a" />
        <circle cx="165" cy="88" r="9" fill="#f0d3a4" /><circle cx="235" cy="88" r="9" fill="#f0d3a4" />
        <circle cx="200" cy="106" r="38" fill="#b97945" />
        <ellipse cx="200" cy="118" rx="21" ry="17" fill="#f7e2bd" />
        <circle cx="184" cy="100" r="6" fill="#12224a" /><circle cx="216" cy="100" r="6" fill="#12224a" />
        <circle cx="186" cy="98.4" r="2" fill="#fff" /><circle cx="218" cy="98.4" r="2" fill="#fff" />
        <ellipse cx="200" cy="112" rx="8" ry="6" fill="#12224a" />
        <path d="M188 124 Q200 132 212 124" fill="none" stroke="#12224a" strokeWidth="3" strokeLinecap="round" />
        <path d="M158 146 C142 154 136 168 142 178" fill="none" stroke="#a5673a" strokeWidth="14" strokeLinecap="round" />
        <path d="M242 146 C258 154 264 168 258 178" fill="none" stroke="#a5673a" strokeWidth="14" strokeLinecap="round" />
        <g transform="translate(176 146)">
          <rect x="0" y="0" width="88" height="46" rx="7" fill="#6b4423" />
          <rect x="6" y="6" width="76" height="34" rx="4" fill="#f3e2bd" />
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <line x1="10" y1={13 + row * 10} x2="78" y2={13 + row * 10} stroke="#8a6a3f" strokeWidth="2" />
              {[0, 1, 2, 3, 4].map((col) => (
                <circle key={col} cx={16 + col * 13 + (row === 1 ? 3 : 0)} cy={13 + row * 10} r="4" fill={row === 0 ? "#e0584a" : row === 1 ? "#f3c246" : "#2bb6a8"} />
              ))}
            </g>
          ))}
        </g>
        <g transform="translate(250 176)">
          <circle cx="0" cy="0" r="17" fill="#12224a" /><circle cx="0" cy="0" r="12" fill="#fff7e4" />
          <path d="M0 0 V-8 M0 0 L6 4" stroke="#12224a" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="-3" y="-23" width="6" height="7" rx="2" fill="#f3c246" />
        </g>
      </g>
      <g stroke="#12224a" strokeWidth="1.8" fill="none" strokeLinecap="round">
        <path d="M62 88 Q68 80 74 88 Q80 80 86 88" /><path d="M104 104 Q108 98 112 104 Q116 98 120 104" />
      </g>
      <path d="M74 152 C82 140 96 140 104 150 C94 154 84 154 74 152 Z" fill="#ffcf6a" />
      <path d="M104 150 L114 144 L112 156 Z" fill="#ffcf6a" />
    </>
  );
}

function ScoutScene({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e0f3b" /><stop offset="0.36" stopColor="#6c2a5c" />
          <stop offset="0.68" stopColor="#d65e48" /><stop offset="0.88" stopColor="#ffb65e" /><stop offset="1" stopColor="#ffe6a3" />
        </linearGradient>
        <linearGradient id={`${u}-ridge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5e2a45" /><stop offset="1" stopColor="#1c0c25" />
        </linearGradient>
        <radialGradient id={`${u}-sun`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#fffbe0" /><stop offset="0.55" stopColor="#ffd166" /><stop offset="1" stopColor="#ff8a4c" />
        </radialGradient>
        <filter id={`${u}-blur`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12" /></filter>
      </defs>
      <rect width="400" height="240" fill={`url(#${u}-sky)`} />
      <Stars seed={15} count={24} />
      <circle cx="306" cy="136" r="72" fill="#ffb463" opacity="0.3" filter={`url(#${u}-blur)`} />
      <circle cx="306" cy="136" r="44" fill={`url(#${u}-sun)`} />
      <g fill="#ffe0a1" opacity="0.2">
        <path d="M306 136 L44 66 L70 132 Z" /><path d="M306 136 L40 176 L74 216 Z" /><path d="M306 136 L230 20 L270 66 Z" />
      </g>
      <path d="M0 166 C64 148 120 156 178 146 C250 134 318 150 400 138 L400 240 L0 240 Z" fill="#8a3f53" opacity="0.75" />
      <g fill="none" stroke="#fff0b8" strokeWidth="2.4" strokeLinecap="round" opacity="0.7">
        <path d="M330 86 C344 74 360 74 374 86" /><path d="M324 72 C342 56 364 56 382 72" /><path d="M338 100 C348 90 360 90 370 100" />
      </g>
      <path d="M0 206 C70 180 132 188 200 184 C270 180 330 172 400 194 L400 240 L0 240 Z" fill={`url(#${u}-ridge)`} />
      <path d="M0 228 C110 206 290 206 400 226 L400 240 L0 240 Z" fill="#120718" />
      <g fill="#2c1430"><path d="M22 240 C28 218 42 214 46 240 Z" /><path d="M40 240 C50 222 64 224 64 240 Z" /><path d="M344 240 C352 220 366 216 370 240 Z" /></g>
      <g>
        <ellipse cx="200" cy="212" rx="58" ry="10" fill="#0e0614" opacity="0.6" />
        <path d="M154 184 C112 180 96 152 112 134 C124 122 142 128 148 142 C156 160 168 168 176 176 Z" fill="#e07a32" />
        <path d="M112 134 C124 122 142 128 148 142 C138 146 126 144 112 134 Z" fill="#fff3da" />
        <rect x="178" y="184" width="17" height="28" rx="8" fill="#2a1a2e" /><rect x="205" y="184" width="17" height="28" rx="8" fill="#2a1a2e" />
        <ellipse cx="185" cy="212" rx="12" ry="5" fill="#160b1c" /><ellipse cx="215" cy="212" rx="12" ry="5" fill="#160b1c" />
        <rect x="168" y="128" width="64" height="66" rx="26" fill="#e07a32" />
        <ellipse cx="200" cy="162" rx="23" ry="28" fill="#fff3da" />
        <rect x="218" y="168" width="30" height="24" rx="6" fill="#0f9e94" /><rect x="224" y="168" width="18" height="8" rx="3" fill="#f3c246" />
        <path d="M176 134 C204 152 224 168 234 182" fill="none" stroke="#f3c246" strokeWidth="6" strokeLinecap="round" />
        <path d="M170 144 C154 134 148 120 148 104" fill="none" stroke="#e07a32" strokeWidth="13" strokeLinecap="round" />
        <path d="M230 142 C246 134 254 122 256 106" fill="none" stroke="#e07a32" strokeWidth="13" strokeLinecap="round" />
        <g transform="rotate(-8 200 106)">
          <rect x="164" y="96" width="20" height="30" rx="7" fill="#12224a" /><rect x="188" y="96" width="20" height="30" rx="7" fill="#12224a" />
          <rect x="181" y="102" width="10" height="8" rx="3" fill="#12224a" />
          <circle cx="174" cy="100" r="8" fill="#6fd6e8" opacity="0.9" /><circle cx="198" cy="100" r="8" fill="#6fd6e8" opacity="0.9" />
          <circle cx="172" cy="98" r="2.4" fill="#fff" /><circle cx="196" cy="98" r="2.4" fill="#fff" />
        </g>
        <circle cx="200" cy="98" r="35" fill="#e88a3e" />
        <path d="M166 84 L164 50 L190 70 Z" fill="#e88a3e" /><path d="M234 84 L236 50 L210 70 Z" fill="#e88a3e" />
        <path d="M171 78 L170 60 L184 72 Z" fill="#2a1a2e" /><path d="M229 78 L230 60 L216 72 Z" fill="#2a1a2e" />
        <circle cx="184" cy="94" r="11" fill="#fff3da" /><circle cx="216" cy="94" r="11" fill="#fff3da" />
        <circle cx="186" cy="95" r="5" fill="#12224a" /><circle cx="214" cy="95" r="5" fill="#12224a" />
        <circle cx="188" cy="93" r="1.8" fill="#fff" /><circle cx="216" cy="93" r="1.8" fill="#fff" />
        <ellipse cx="200" cy="114" rx="20" ry="15" fill="#fff3da" />
        <ellipse cx="200" cy="109" rx="7" ry="5" fill="#12224a" />
        <path d="M190 119 Q200 127 210 119" fill="none" stroke="#12224a" strokeWidth="2.8" strokeLinecap="round" />
        <ellipse cx="156" cy="104" rx="8" ry="5" fill="#ff8f70" opacity="0.55" /><ellipse cx="244" cy="104" rx="8" ry="5" fill="#ff8f70" opacity="0.55" />
      </g>
      <g fill="#fff0b8" opacity="0.85">
        <circle cx="98" cy="74" r="4" /><rect x="100" y="52" width="3" height="24" rx="1.5" />
        <path d="M100 52 Q112 52 114 64 Q108 58 100 58 Z" />
        <circle cx="342" cy="214" r="3.4" /><rect x="343.6" y="196" width="2.6" height="20" rx="1.3" />
      </g>
    </>
  );
}

const RENDERERS: Record<ProofCrewName, (props: { u: string }) => React.ReactNode> = {
  dub: DubScene,
  doer: DoerScene,
  coach: CoachScene,
  gapz: GapzScene,
  stan: StanScene,
  proofer: ProoferScene,
  sig: SigScene,
  handy: HandyScene,
  tally: TallyScene,
  scout: ScoutScene,
};

/** Rich scene for one Wildwork realm. Used on the landing page and demo tab. */
export function WildworkRealmScene({
  id,
  className,
  decorative = false,
}: {
  id: ProofCrewName;
  className?: string;
  decorative?: boolean;
}) {
  const rawId = useId();
  const u = rawId.replace(/[^a-zA-Z0-9]/g, "");
  const meta = SCENE_META[id];
  const Renderer = RENDERERS[id];
  return (
    <svg
      viewBox="0 0 400 240"
      className={cn("gx2-realm-scene", className)}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : `${meta.title}. ${meta.description}`}
      aria-hidden={decorative ? true : undefined}
      preserveAspectRatio="xMidYMid slice"
    >
      {decorative ? null : <title>{meta.title}</title>}
      <Renderer u={u} />
    </svg>
  );
}
