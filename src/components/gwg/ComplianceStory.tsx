import { Check, FileCheck2, ShieldCheck } from "lucide-react";
import { compliance } from "../../data/gwgLandingData";
import { PyxisPortrait } from "./PyxisPortraits";
import "../../gwg-world.css";

/**
 * Compliance section: one character (Steward) completes an evidence-pack task,
 * then the page explains what Pyxis does for compliance.
 * Shared by the public landing and the demo landing.
 */

const INK = "#23312F";
const TEAL = "#15786F";
const GOLD = "#EFBF3E";
const CORAL = "#E8835E";
const PAPER = "#FFFDF6";
const SERIF = "'Fraunces', Georgia, 'Times New Roman', serif";
const SANS = "'Inter', 'Helvetica Neue', Arial, sans-serif";

function Tick({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="6.2" fill={TEAL} />
      <path d="M-2.7 0.2 L-0.6 2.3 L2.9 1.5" fill="none" stroke={PAPER} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export function ComplianceScene() {
  return (
    <svg
      viewBox="0 0 960 420"
      className="px-comp__svg"
      role="img"
      aria-label="Steward, the golden lion compliance guide, stamps and signs a finished evidence pack at a workbench. The checklist on the wall shows five of five records complete."
      focusable="false"
    >
      <defs>
        <linearGradient id="pxc-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9B97F" />
          <stop offset="1" stopColor="#C98F52" />
        </linearGradient>
        <linearGradient id="pxc-board" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFDF6" />
          <stop offset="1" stopColor="#F7EBD2" />
        </linearGradient>
        <linearGradient id="pxc-lamp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.6" />
          <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* room */}
      <rect width="960" height="420" fill="#FBF2DF" />
      <circle cx="290" cy="196" r="186" fill="#F6E6C5" opacity="0.7" />
      <circle cx="720" cy="250" r="150" fill="#F7E9CD" opacity="0.6" />
      <rect y="322" width="960" height="98" fill="#EFDFC2" />
      <rect y="322" width="960" height="3" fill="#DCC9A6" />
      <ellipse cx="480" cy="400" rx="456" ry="14" fill="#E2CFA9" opacity="0.85" />
      {[
        [210, 76], [236, 126], [190, 146], [420, 58], [428, 150], [610, 40], [80, 250], [58, 306],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" fill="#E3CFA8" />
      ))}

      {/* framed standard on the wall */}
      <g transform="rotate(-2 40 38)">
        <rect x="40" y="38" width="158" height="116" rx="10" fill={PAPER} stroke={INK} strokeWidth="2.5" />
        <rect x="49" y="47" width="140" height="24" rx="6" fill={TEAL} />
        <text x="119" y="63" textAnchor="middle" fontFamily={SANS} fontSize="10.5" fontWeight="700" letterSpacing="1.6" fill={PAPER}>
          YOUR STANDARD
        </text>
        <text x="52" y="90" fontFamily={SERIF} fontSize="13" fontWeight="600" fill={INK}>
          Quality check · v4.2
        </text>
        <rect x="52" y="99" width="130" height="6" rx="3" fill="#DCD3C2" />
        <rect x="52" y="111" width="130" height="6" rx="3" fill="#DCD3C2" />
        <rect x="52" y="123" width="84" height="6" rx="3" fill="#DCD3C2" />
        <rect x="52" y="135" width="104" height="6" rx="3" fill="#DCD3C2" />
        <circle cx="176" cy="136" r="9" fill={GOLD} stroke={INK} strokeWidth="1.8" />
        <path d="M172 136 l2.6 2.8 l4.6 -5.2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* wall clock */}
      <g>
        <circle cx="548" cy="76" r="28" fill={PAPER} stroke={INK} strokeWidth="2.5" />
        <circle cx="548" cy="76" r="22" fill="none" stroke="#E3D7C2" strokeWidth="1.6" />
        <path d="M548 76 V60 M548 76 L561 82" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="548" cy="76" r="3" fill={CORAL} />
        {[0, 90, 180, 270].map((deg) => (
          <circle key={deg} cx={548 + Math.cos((deg * Math.PI) / 180) * 25} cy={76 + Math.sin((deg * Math.PI) / 180) * 25} r="1.6" fill={INK} />
        ))}
      </g>

      {/* shelf with binders, a green friend and a framed sign-off */}
      <g>
        <rect x="636" y="118" width="286" height="11" rx="4" fill="#C98F52" stroke={INK} strokeWidth="2.2" />
        <path d="M660 129 V137 M896 129 V137" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {[
          { x: 648, h: 62, c: TEAL, t: "v4" },
          { x: 676, h: 54, c: GOLD, t: "Q1" },
          { x: 704, h: 66, c: CORAL, t: "REF" },
        ].map((b) => (
          <g key={b.x}>
            <rect x={b.x} y={118 - b.h} width="23" height={b.h} rx="3" fill={b.c} stroke={INK} strokeWidth="2" />
            <rect x={b.x + 5} y={118 - b.h + 12} width="13" height="18" rx="2" fill={PAPER} opacity="0.92" />
            <text x={b.x + 11.5} y={118 - b.h + 25} textAnchor="middle" fontFamily={SANS} fontSize="7.6" fontWeight="700" fill={INK}>
              {b.t}
            </text>
            <circle cx={b.x + 11.5} cy={118 - 9} r="2.6" fill={PAPER} opacity="0.85" />
          </g>
        ))}
        <g>
          <path d="M770 118 C766 104 764 96 756 88 C770 90 776 100 778 118 Z" fill="#4E9B7A" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M778 118 C778 100 784 90 796 84 C794 98 790 108 786 118 Z" fill="#6DBB93" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M776 118 C776 104 774 98 772 92" fill="none" stroke={INK} strokeWidth="1.6" />
          <path d="M760 118 H794 L789 138 H765 Z" fill="#E8835E" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <rect x="757" y="114" width="40" height="8" rx="4" fill="#F09A74" stroke={INK} strokeWidth="2" />
        </g>
        <g transform="translate(826 118)">
          <ellipse cx="0" cy="-14" rx="11" ry="12" fill="#6DBB93" stroke={INK} strokeWidth="2" />
          <circle cx="4" cy="-19" r="2" fill={INK} />
          <circle cx="-3" cy="-19" r="2" fill={INK} />
          <path d="M-5 -14 Q0 -11 5 -14" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9 -7 L16 -4 L9 -2 Z" fill={GOLD} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M-4 -16 C-14 -18 -18 -12 -17 -6 C-11 -8 -7 -10 -4 -13 Z" fill="#4E9B7A" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M-4 -4 V1 M3 -4 V1" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
        <g transform="rotate(3 886 86)">
          <rect x="862" y="52" width="48" height="66" rx="6" fill={PAPER} stroke={INK} strokeWidth="2.2" />
          <rect x="868" y="58" width="36" height="30" rx="4" fill="#E7F2EE" />
          <path d="M873 78 C878 72 882 80 887 74 C891 70 894 76 898 72" fill="none" stroke={TEAL} strokeWidth="2" strokeLinecap="round" />
          <circle cx="886" cy="100" r="8.4" fill={GOLD} stroke={INK} strokeWidth="1.8" />
          <path d="M882.4 100 l2.4 2.6 l4.2 -4.8" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* evidence pack pinboard, high on the wall so the workbench stays clear */}
      <g>
        <rect x="660" y="136" width="260" height="136" rx="12" fill="#C98F52" stroke={INK} strokeWidth="2.4" />
        <rect x="668" y="144" width="244" height="120" rx="7" fill="#F9EED7" />
        <text x="680" y="162" fontFamily={SANS} fontSize="11.4" fontWeight="700" letterSpacing="1.4" fill={INK}>
          EVIDENCE PACK
        </text>
        <text x="680" y="175" fontFamily={SANS} fontSize="9.4" fill="#7A6A52">
          Task 014 · one dated record
        </text>
        <path d="M680 181 H900" stroke="#E2D2B3" strokeWidth="1.6" />
        {[
          "Standard and version linked",
          "Starting point fixed",
          "Work evidence attached",
          "Reviewer decision and name",
          "Date and verification ID",
        ].map((row, i) => {
          const y = 194.5 + i * 15.2;
          return (
            <g key={row}>
              <Tick x={689} y={y} />
              <text x={702} y={y + 3.5} fontFamily={SANS} fontSize="10.4" fill={INK}>
                {row}
              </text>
            </g>
          );
        })}
        <g transform="rotate(9 890 243)">
          <circle cx="890" cy="243" r="17" fill={GOLD} stroke={INK} strokeWidth="2.2" />
          <circle cx="890" cy="243" r="13" fill="none" stroke={INK} strokeWidth="1" strokeDasharray="2 2.4" opacity="0.6" />
          <text x="890" y="247.2" textAnchor="middle" fontFamily={SERIF} fontSize="11.4" fontWeight="700" fill={INK}>
            5/5
          </text>
        </g>
        <circle cx="676" cy="152" r="3.2" fill={CORAL} stroke={INK} strokeWidth="1.4" />
        <circle cx="904" cy="152" r="3.2" fill={TEAL} stroke={INK} strokeWidth="1.4" />
      </g>

      {/* speech bubble */}
      <g>
        <rect x="256" y="66" width="248" height="58" rx="18" fill={PAPER} stroke={INK} strokeWidth="2.4" />
        <path d="M296 123 L282 146 L318 123 Z" fill={PAPER} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M288 124 H314" stroke={PAPER} strokeWidth="4" />
        <text x="276" y="91" fontFamily={SERIF} fontSize="15.5" fontWeight="600" fill={INK}>
          All five checks are done.
        </text>
        <text x="276" y="110" fontFamily={SANS} fontSize="11.6" fill="#5C6B68">
          Stamped, signed and filed.
        </text>
        <circle cx="486" cy="82" r="6" fill={TEAL} />
        <path d="M483.2 82 l2 2.2 l3.4 -3.8" fill="none" stroke={PAPER} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* floor lamp on the left */}
      <g>
        <polygon points="16,150 72,150 104,392 0,392" fill="url(#pxc-lamp)" opacity="0.7" />
        <ellipse cx="44" cy="388" rx="24" ry="7" fill="#7C5BC4" stroke={INK} strokeWidth="2.2" />
        <path d="M44 384 V152" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
        <path d="M44 384 V152" stroke="#9C82D8" strokeWidth="2" strokeLinecap="round" />
        <path d="M28 118 H60 L74 152 H14 Z" fill={GOLD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M30 124 H58" stroke="#FFF1C4" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        <ellipse cx="44" cy="152" rx="30" ry="6" fill="#FFF1C4" stroke={INK} strokeWidth="2.2" />
      </g>

      {/* Steward */}
      <g transform="translate(74 132) scale(2.3)">
        <PyxisPortrait name="steward" size={120} decorative />
      </g>

      {/* workbench */}
      <g>
        <rect x="384" y="300" width="552" height="26" rx="10" fill="url(#pxc-wood)" stroke={INK} strokeWidth="2.6" />
        <rect x="404" y="326" width="512" height="70" fill="#B77B44" stroke={INK} strokeWidth="2.6" />
        <path d="M404 326 H916" stroke={INK} strokeWidth="2.6" />
        {[
          { x: 432, w: 128 },
          { x: 700, w: 150 },
        ].map((d) => (
          <g key={d.x}>
            <rect x={d.x} y={340} width={d.w} height={40} rx="8" fill="#C98F52" stroke={INK} strokeWidth="2.2" />
            <circle cx={d.x + d.w / 2} cy={360} r="5" fill={GOLD} stroke={INK} strokeWidth="1.8" />
          </g>
        ))}
        <path d="M584 336 V394 M876 336 V394" stroke={INK} strokeWidth="2.2" opacity="0.45" />
      </g>

      {/* ink pad, mug and output tray on the bench */}
      <g>
        <rect x="392" y="283" width="54" height="17" rx="5" fill={TEAL} stroke={INK} strokeWidth="2.2" />
        <rect x="398" y="283" width="42" height="7" rx="3.5" fill="#0E5B54" />
        <rect x="454" y="270" width="34" height="30" rx="7" fill={PAPER} stroke={INK} strokeWidth="2.4" />
        <path d="M488 277 C499 277 499 291 488 291" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <rect x="454" y="281" width="34" height="8" fill={TEAL} opacity="0.85" />
        <path d="M464 262 C460 257 467 253 463 248 M474 262 C470 257 477 253 473 248" fill="none" stroke="#9AA6A2" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        {/* output tray */}
        <rect x="800" y="284" width="74" height="16" rx="5" fill="#2F6F68" stroke={INK} strokeWidth="2.2" />
        <rect x="808" y="277" width="58" height="8" rx="3.5" fill={CORAL} stroke={INK} strokeWidth="1.9" />
        <rect x="803" y="271" width="62" height="7" rx="3.5" fill={GOLD} stroke={INK} strokeWidth="1.9" />
        <rect x="812" y="287" width="36" height="7" rx="3" fill={PAPER} opacity="0.9" />
        <path d="M818 290.5 H840" stroke="#9AA6A2" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* evidence pack clipboard on the bench */}
      <g transform="translate(-66 0) rotate(-2 644 238)">
        <rect x="560" y="170" width="170" height="132" rx="10" fill="#2F6F68" stroke={INK} strokeWidth="2.6" />
        <rect x="568" y="180" width="154" height="114" rx="6" fill="url(#pxc-board)" />
        <rect x="614" y="162" width="62" height="18" rx="7" fill={GOLD} stroke={INK} strokeWidth="2.2" />
        <circle cx="645" cy="170" r="3.6" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <text x="580" y="199" fontFamily={SANS} fontSize="11.5" fontWeight="700" letterSpacing="1.2" fill={INK}>
          EVIDENCE PACK
        </text>
        <text x="580" y="211" fontFamily={SANS} fontSize="8.8" fill="#77694F">
          Task 014 · Quality check v4.2
        </text>
        {[224, 236, 248].map((y, i) => (
          <g key={y}>
            <Tick x={588} y={y} />
            <rect x="601" y={y - 3} width={[74, 62, 80][i]} height="6" rx="3" fill="#D8CDB8" />
          </g>
        ))}
        <rect x="578" y="260" width="134" height="27" rx="5" fill="#FDE9DB" stroke={CORAL} strokeWidth="1.6" />
        <text x="584" y="270.5" fontFamily={SANS} fontSize="7.2" fontWeight="700" letterSpacing="1" fill="#B1502E">
          REVIEWED AND SIGNED
        </text>
        <path d="M584 281 C590 276 594 285 600 279 C604 275 608 283 614 279" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <text x="668" y="282" fontFamily={SANS} fontSize="8.4" fontWeight="600" fill={INK}>
          12 Mar
        </text>
        <Tick x={650} y={274} />
      </g>

      {/* signed seal on the pack */}
      <g transform="rotate(-9 634 244)">
        <circle cx="634" cy="244" r="23" fill="none" stroke={TEAL} strokeWidth="2.6" opacity="0.85" />
        <circle cx="634" cy="244" r="18" fill="none" stroke={TEAL} strokeWidth="1.2" strokeDasharray="2.4 2.6" opacity="0.85" />
        <text x="634" y="242.4" textAnchor="middle" fontFamily={SERIF} fontSize="9.4" fontWeight="700" letterSpacing="0.8" fill={TEAL}>
          SIGNED
        </text>
        <text x="634" y="252.4" textAnchor="middle" fontFamily={SANS} fontSize="6.4" fontWeight="700" letterSpacing="0.8" fill={TEAL}>
          12 · 03 · 26
        </text>
      </g>

      {/* Steward's arm pressing the stamp */}
      <g>
        <path d="M336 286 C400 302 470 288 536 244" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" />
        <path d="M336 286 C400 302 470 288 536 244" fill="none" stroke="#E2A03C" strokeWidth="12.4" strokeLinecap="round" />
        <path d="M350 288 C404 300 462 290 516 256" fill="none" stroke="#FFE0A0" strokeWidth="3.4" strokeLinecap="round" opacity="0.55" />
        <g transform="rotate(8 540 246)">
          <rect x="532" y="216" width="16" height="36" rx="7" fill="#C98F52" stroke={INK} strokeWidth="2.2" />
          <rect x="520" y="248" width="40" height="16" rx="5" fill={CORAL} stroke={INK} strokeWidth="2.2" />
          <rect x="524" y="260" width="32" height="5" rx="2" fill="#B1502E" />
        </g>
        <circle cx="538" cy="240" r="13.5" fill="#F2C878" stroke={INK} strokeWidth="2.4" />
        <path d="M530 236 C534 232 540 232 544 236" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
        <path d="M504 268 l-9 5 M512 276 l-10 2 M576 268 l9 4 M584 256 l10 2" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* sparkles */}
      <path d="M452 178 l3.4 8 l8 3.4 l-8 3.4 l-3.4 8 l-3.4 -8 l-8 -3.4 l8 -3.4 Z" fill={GOLD} />
      <path d="M414 214 l2.4 5.6 l5.6 2.4 l-5.6 2.4 l-2.4 5.6 l-2.4 -5.6 l-5.6 -2.4 l5.6 -2.4 Z" fill={CORAL} />
      <circle cx="606" cy="148" r="4.4" fill={TEAL} opacity="0.8" />
    </svg>
  );
}

export function ComplianceStory({ className }: { className?: string }) {
  const c = compliance;
  return (
    <div className={`px-comp${className ? ` ${className}` : ""}`}>
      <figure className="px-comp__stage">
        <ComplianceScene />
        <figcaption className="px-comp__cap">
          <span className="px-comp__capicon" aria-hidden="true">
            <FileCheck2 size={17} strokeWidth={2} />
          </span>
          <span className="px-comp__captext">
            <b>Steward finishes the evidence pack</b>
            <small>One task, from written standard to named signature and date.</small>
          </span>
          <span className="px-comp__count">
            <Check size={13} strokeWidth={2.6} aria-hidden="true" />
            5 of 5 records
          </span>
        </figcaption>
      </figure>

      <div className="px-comp__copy">
        <div className="px-comp__intro">
          <p className="px-comp__eyebrow">
            <ShieldCheck size={15} strokeWidth={2.2} aria-hidden="true" />
            What we do for compliance
          </p>
          <h2 className="px-comp__title">
            {c.title} <span>{c.titleAccent}</span>
          </h2>
          <p className="px-comp__lead">{c.lead}</p>
        </div>
        <ul className="px-comp__points" aria-label="What we do for compliance">
          {c.points.map((point) => (
            <li key={point.title} className="px-comp__point">
              <span className="px-comp__tag">{point.tag}</span>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </li>
          ))}
        </ul>
        <p className="px-comp__note">{c.note}</p>
      </div>
    </div>
  );
}
