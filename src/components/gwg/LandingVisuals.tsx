import { useState, type CSSProperties, type ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  AudioLines,
  BadgeCheck,
  BarChart3,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  CircleDashed,
  Clapperboard,
  Clock3,
  Database,
  FileCheck2,
  FileText,
  Fingerprint,
  Gauge,
  Globe,
  GraduationCap,
  KeyRound,
  Layers,
  LayoutGrid,
  LineChart,
  ListChecks,
  LockKeyhole,
  MonitorPlay,
  Network,
  Palette,
  Play,
  Presentation,
  Repeat2,
  ScanLine,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  Type,
  Upload,
  UserCheck,
  Users,
  Volume2,
  Wrench,
  Zap,
} from "lucide-react";
import {
  curriculumFormats,
  type AgentBuild,
  type BuildStack,
  type CurriculumFormat,
  type NewsItem,
  type PersonalizedLearner,
  type SolutionExample,
  type StarterAgent,
  type SuiteUpgrade,
} from "../../data/gwgLandingData";

type LoopItem = { n: string; id: string; title: string; body: string };
type GovernanceItem = { title: string; body: string };
type IntegrationItem = {
  name: string;
  category: string;
  short: string;
  tone: string;
};

function VizChrome({
  label,
  tag = "Illustrative view",
}: {
  label: string;
  tag?: string;
}) {
  return (
    <div className="gx2-viz__bar">
      <span className="gx2-viz__brand">
        <b>GWG</b>
        <i aria-hidden="true" />
      </span>
      <span className="gx2-viz__label">{label}</span>
      <span className="gx2-viz__tag">{tag}</span>
    </div>
  );
}

function VizFoot({ children }: { children: ReactNode }) {
  return <div className="gx2-viz__foot">{children}</div>;
}

const recordCriteria = [
  "Declaration complete",
  "UN number matched",
  "Packing list matched",
  "Quantity reconciled",
  "Segregation checked",
  "Hazard labels present",
  "Handling codes applied",
  "Pilot notice filed",
  "Loading position set",
  "Signature block ready",
  "Linked to source",
  "Reviewer sign-off",
];

const evidence = [
  {
    icon: FileText,
    title: "DG declaration",
    note: "2 pages · linked to source",
    state: "Matched",
  },
  {
    icon: FileCheck2,
    title: "Packing list",
    note: "1 page · linked to source",
    state: "Matched",
  },
  {
    icon: Layers,
    title: "Shipment plan",
    note: "3 pages · reviewed",
    state: "Reviewed",
  },
];

const evidenceChain = [
  "Work observed",
  "Evidence linked",
  "Standard applied",
  "Named reviewer signs",
];

/** How a GWG path starts: a baseline check on real work, then a fitted path. */
function MiniFlow({
  items,
  label,
  joined = false,
}: {
  items: string[];
  label: string;
  joined?: boolean;
}) {
  return (
    <div
      className={joined ? "gx2-mini gx2-mini--set" : "gx2-mini"}
      role="img"
      aria-label={`${label}: ${items.join(", ")}`}
    >
      {items.map((item, index) => (
        <span key={item}>
          {!joined && index > 0 && <i aria-hidden="true">→</i>}
          <b>{item}</b>
        </span>
      ))}
    </div>
  );
}

/** Classroom Studio clip: one written procedure becomes video, audio, text and visual lessons. */
export function ClassroomClip() {
  return (
    <div
      className="gx2-clip gx2-clip--classroom"
      role="img"
      aria-label="Classroom Studio clip: a written procedure becomes video, audio, text and visual lessons; an expert approves and publishes them."
    >
      <div className="gx2-clip__bar">
        <span>
          <i className="gx2-clip__mark" aria-hidden="true" />
          Classroom Studio
        </span>
        <span className="gx2-clip__tag">Draft</span>
      </div>
      <div className="gx2-clip__body">
        <div className="gx2-clip__file">
          <span className="gx2-clip__fileicon" aria-hidden="true">
            <FileText size={14} strokeWidth={1.9} />
          </span>
          <div>
            <b>DG acceptance standard</b>
            <small>v4.2</small>
          </div>
          <span className="gx2-clip__linked" aria-hidden="true">
            <Check size={11} strokeWidth={2.8} />
          </span>
        </div>
        <div className="gx2-cf">
          <div className="gx2-cf__card">
            <span className="gx2-cf__thumb is-video" aria-hidden="true">
              <span className="gx2-cf__play">
                <Play size={10} strokeWidth={2.6} />
              </span>
              <span className="gx2-cf__track">
                <i />
                <i />
                <i />
              </span>
            </span>
            <span className="gx2-cf__name">Video</span>
          </div>
          <div className="gx2-cf__card">
            <span className="gx2-cf__thumb is-audio" aria-hidden="true">
              <svg viewBox="0 0 72 28" focusable="false">
                <path d="M3 14h4l2-6 3 12 3-9 3 7 3-10 3 13 3-9 3 6 3-4 3 8 3-11 3 9 3-5 3 3h5" />
              </svg>
            </span>
            <span className="gx2-cf__name">Audio</span>
          </div>
          <div className="gx2-cf__card">
            <span className="gx2-cf__thumb is-text" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="gx2-cf__name">Text</span>
          </div>
          <div className="gx2-cf__card">
            <span className="gx2-cf__thumb is-visual" aria-hidden="true">
              <span className="gx2-cf__board">
                <i />
                <i />
                <i />
                <i />
              </span>
            </span>
            <span className="gx2-cf__name">Visual</span>
          </div>
        </div>
        <div className="gx2-clip__status">
          <span className="gx2-clip__people" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>Approved</span>
          <span className="gx2-clip__ok">
            <BadgeCheck size={12} strokeWidth={2} aria-hidden="true" />
            Published
          </span>
        </div>
      </div>
    </div>
  );
}

/** APIs clip: systems exchange tasks and signed records through documented APIs. */
export function ApiClip() {
  return (
    <div
      className="gx2-clip gx2-clip--apis"
      role="img"
      aria-label="APIs clip: your systems exchange tasks and signed records with GWG through documented APIs, single sign-on and open standards."
    >
      <div className="gx2-clip__bar">
        <span>
          <i className="gx2-clip__mark" aria-hidden="true" />
          APIs
        </span>
        <span className="gx2-clip__tag">
          <ArrowRight size={10} strokeWidth={2.2} aria-hidden="true" />
        </span>
      </div>
      <div className="gx2-clip__body gx2-clip__body--apis">
        <div className="gx2-conn">
          <span className="gx2-api__node">
            <span className="gx2-api__glyph" aria-hidden="true">
              <Network size={12} strokeWidth={2} />
            </span>
            <b>Systems</b>
          </span>
          <svg
            className="gx2-api__swap"
            viewBox="0 0 64 24"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M6 7h46m0 0-5-4m5 4-5 4" />
            <path d="M58 17H12m0 0 5-4m-5 4 5 4" />
          </svg>
          <span className="gx2-api__node is-gwg">
            <span className="gx2-api__glyph is-dark" aria-hidden="true">
              <Layers size={12} strokeWidth={2} />
            </span>
            <b>GWG</b>
          </span>
        </div>
        <div className="gx2-api__code" aria-hidden="true">
          <div>
            <span className="gx2-api__verb is-in">IN</span>
            <code>Tasks</code>
            <svg className="gx2-api__dir" viewBox="0 0 20 8" focusable="false">
              <path d="M1 4h16m0 0-4-3m4 3-4 3" />
            </svg>
          </div>
          <div>
            <span className="gx2-api__verb is-out">OUT</span>
            <code>Records</code>
            <svg
              className="gx2-api__dir is-rev"
              viewBox="0 0 20 8"
              focusable="false"
            >
              <path d="M19 4H3m0 0 4-3M3 4l4 3" />
            </svg>
          </div>
          <div className="gx2-api__res" aria-hidden="true">
            <i />
            <BadgeCheck size={11} strokeWidth={2} />
          </div>
        </div>
        <div className="gx2-clip__status gx2-clip__status--split">
          <span>
            <KeyRound size={11} strokeWidth={2} aria-hidden="true" />
            Single sign-on
          </span>
          <span aria-hidden="true">
            <Globe size={11} strokeWidth={2} />
          </span>
        </div>
      </div>
    </div>
  );
}

/** Personalization clip: an organization workspace sits on top of the GWG foundation. */
export function PersonalizeClip() {
  return (
    <div
      className="gx2-clip gx2-clip--personal"
      role="img"
      aria-label="Personalization clip: your own brand, tools and AI helpers sit on top of the GWG foundation of two engines, one record and controls."
    >
      <div className="gx2-clip__bar">
        <span>
          <i className="gx2-clip__mark" aria-hidden="true" />
          Your workspace
        </span>
        <span className="gx2-clip__tag">
          <Sparkles size={10} strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
      <div className="gx2-clip__body gx2-clip__body--personal">
        <div className="gx2-per__layer">
          <div className="gx2-per__org">
            <span className="gx2-per__mark" aria-hidden="true">
              <Building2 size={13} strokeWidth={2} />
            </span>
            <b>Meridian Freight</b>
            <span className="gx2-per__swatch" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="gx2-per__tiles">
            <span>
              <Palette size={12} strokeWidth={1.9} aria-hidden="true" />
              Your brand
            </span>
            <span>
              <LayoutGrid size={12} strokeWidth={1.9} aria-hidden="true" />
              Your tools
            </span>
            <span>
              <Sparkles size={12} strokeWidth={1.9} aria-hidden="true" />
              Your AI helpers
            </span>
          </div>
        </div>
        <div className="gx2-per__bridge" aria-hidden="true">
          <Layers size={11} strokeWidth={2} />
        </div>
        <div className="gx2-per__base">
          <b>Foundation</b>
          <span>Two engines</span>
          <span>One record</span>
          <span>Controls</span>
        </div>
      </div>
    </div>
  );
}

export function BaselineVisual({ compact = false }: { compact?: boolean } = {}) {
  if (compact)
    return (
      <div
        className="gx2-lv-base"
        role="img"
        aria-label="A baseline check at 42, a fitted path, and a signed record at 96"
      >
        <div className="gx2-lv-base__stage">
          <div className="gx2-lv-base__col">
            <span className="gx2-lv-base__label">Baseline</span>
            <div className="gx2-lv-base__ring">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="48" className="is-track" />
                <circle cx="60" cy="60" r="48" className="is-value" />
              </svg>
              <b>42</b>
            </div>
          </div>
          <div className="gx2-lv-base__path">
            <svg viewBox="0 0 220 120" preserveAspectRatio="none" aria-hidden="true">
              <path className="is-dim" d="M0 60 C40 60 50 20 90 20 S150 20 220 20" />
              <path className="is-dim" d="M0 60 C40 60 50 100 90 100 S150 100 220 100" />
              <path className="is-live" d="M0 60 C40 60 50 60 90 60 S150 44 220 44" />
              <circle cx="90" cy="60" r="5" />
              <circle cx="156" cy="48" r="5" />
            </svg>
            <span className="gx2-lv-base__label">Path</span>
          </div>
          <div className="gx2-lv-base__col">
            <span className="gx2-lv-base__label">Proof</span>
            <div className="gx2-lv-base__record">
              <BadgeCheck size={18} strokeWidth={1.9} aria-hidden="true" />
              <b>96</b>
              <svg className="gx2-lv-base__sig" viewBox="0 0 80 18" aria-hidden="true">
                <path d="M3 13 C12 3 18 16 26 9 S40 4 46 11 S58 15 66 6 S74 7 77 10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  return (
    <div
      className="gx2-viz gx2-base"
      role="group"
      aria-label="Baseline check and personalized learning path example"
    >
      <VizChrome label="Baseline check / Air export · DG acceptance" />
      <div className="gx2-base__flow">
        <section className="gx2-base__col">
          <header>
            <span>01</span>
            <b>What they know</b>
            <em>Baseline check</em>
          </header>
          <div className="gx2-base__score">
            <div className="gx2-base__ring" aria-hidden="true">
              <span>
                <b>42</b>
                <small>start</small>
              </span>
            </div>
            <div>
              <b>Fixed starting point · 42</b>
              <small>Recorded before practice begins</small>
            </div>
          </div>
          <ul className="gx2-base__checks">
            <li>
              <Check size={12} strokeWidth={2.6} aria-hidden="true" />
              <span>
                Declaration and UN number
                <small>Secure</small>
              </span>
            </li>
            <li className="is-gap">
              <Target size={12} strokeWidth={2} aria-hidden="true" />
              <span>
                Segregation rules
                <small>Needs practice</small>
              </span>
            </li>
            <li>
              <Check size={12} strokeWidth={2.6} aria-hidden="true" />
              <span>
                Packing group check
                <small>Secure</small>
              </span>
            </li>
          </ul>
          <p className="gx2-base__hint">
            Six applied tasks · 8 min · real document pack
          </p>
        </section>

        <section className="gx2-base__col">
          <header>
            <span>02</span>
            <b>How they learn best</b>
            <em>Baseline result</em>
          </header>
          <div className="gx2-base__how">
            <div className="is-on">
              <MonitorPlay size={14} strokeWidth={1.9} aria-hidden="true" />
              <span>
                <b>By doing</b>
                <small>Short drills with feedback</small>
              </span>
              <em>Best fit</em>
            </div>
            <div>
              <Type size={14} strokeWidth={1.9} aria-hidden="true" />
              <span>
                <b>By reading</b>
                <small>Rule and excerpt first</small>
              </span>
            </div>
            <div>
              <AudioLines size={14} strokeWidth={1.9} aria-hidden="true" />
              <span>
                <b>By listening</b>
                <small>Narrated rule on the go</small>
              </span>
            </div>
          </div>
          <div className="gx2-base__midnote">
            <b>Not a pass or fail</b>
            <span>
              The baseline sets where practice starts. The path changes as the
              person improves.
            </span>
          </div>
          <p className="gx2-base__hint">
            The result shows how help should reach this person.
          </p>
        </section>

        <section className="gx2-base__col is-path">
          <header>
            <span>03</span>
            <b>The personalized path</b>
            <em>Next steps</em>
          </header>
          <ol className="gx2-base__path">
            <li>
              <i>1</i>
              <div>
                <b>Segregation drill</b>
                <small>6 min · applied decision</small>
              </div>
              <em>Next</em>
            </li>
            <li>
              <i>2</i>
              <div>
                <b>Short text lesson</b>
                <small>4 min · source linked</small>
              </div>
            </li>
            <li>
              <i>3</i>
              <div>
                <b>Narrated rule</b>
                <small>2 min · two stop conditions</small>
              </div>
            </li>
            <li>
              <i>4</i>
              <div>
                <b>Manager review</b>
                <small>4 min · sign the record</small>
              </div>
            </li>
          </ol>
          <div className="gx2-base__signed">
            <BadgeCheck size={14} strokeWidth={1.9} aria-hidden="true" />
            <span>
              <b>One standard</b>
              <small>Signed by a named reviewer</small>
            </span>
          </div>
        </section>
      </div>
      <VizFoot>
        <span>
          <Gauge size={12} strokeWidth={1.9} aria-hidden="true" /> Baseline first
        </span>
        <span>
          <Sparkles size={12} strokeWidth={1.9} aria-hidden="true" /> Path fits
          the person
        </span>
        <span>
          <BadgeCheck size={12} strokeWidth={1.9} aria-hidden="true" /> Same
          standard for all
        </span>
        <span className="gx2-viz__fine">
          Illustrative view · invented records
        </span>
      </VizFoot>
    </div>
  );
}

/** A signed proof record with baseline, evidence and signature in one view. */
export function RecordVisual({ compact = false }: { compact?: boolean } = {}) {
  if (compact)
    return (
      <div
        className="gx2-lv-record"
        role="img"
        aria-label="A signed record for DG acceptance: baseline 42 to 96, reviewed by M. Okafor, verification ID GWG-7K2M"
      >
        <div className="gx2-lv-record__back" aria-hidden="true" />
        <article className="gx2-lv-record__sheet">
          <header>
            <span className="gx2-lv-record__seal">
              <BadgeCheck size={17} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <small>Signed record</small>
              <b>DG acceptance</b>
            </div>
            <span className="gx2-lv-record__id">GWG-7K2M</span>
          </header>
          <div className="gx2-lv-record__score">
            <span>42</span>
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            <b>96</b>
            <span className="gx2-lv-record__meter" aria-hidden="true">
              <i />
            </span>
          </div>
          <ul className="gx2-lv-record__checks" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((row) => (
              <li key={row}>
                <Check size={11} strokeWidth={2.6} />
                <i />
                <i />
              </li>
            ))}
          </ul>
          <footer>
            <div className="gx2-lv-record__sign">
              <svg viewBox="0 0 120 34" aria-hidden="true">
                <path d="M4 24 C18 4 26 30 38 16 S58 6 66 20 S84 28 96 10 S110 12 116 18" />
              </svg>
              <span>M. Okafor</span>
              <small>Reviewer</small>
            </div>
            <span className="gx2-lv-record__qr" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
                <i key={cell} />
              ))}
            </span>
          </footer>
        </article>
      </div>
    );
  return (
    <div
      className="gx2-viz gx2-proof"
      role="group"
      aria-label="Signed proof record example"
    >
      <VizChrome label="Proof record / Air export" />
      <div className="gx2-proof__head">
        <div>
          <p className="gx2-proof__eyebrow">
            Signed record · Operations · Basel
          </p>
          <h3>Accepting a DG consignment</h3>
          <p className="gx2-proof__sub">
            Written standard v4.2 · company-owned
          </p>
        </div>
        <div className="gx2-proof__status">
          <span className="gx2-proof__seal">
            <BadgeCheck size={19} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <div>
            <small>Decision</small>
            <b>Signed off</b>
            <span>12 of 12 criteria</span>
          </div>
        </div>
      </div>

      <div className="gx2-proof__body">
        <div className="gx2-proof__main">
          <section className="gx2-proof__panel">
            <div className="gx2-proof__panelhead">
              <span>
                <LineChart size={12} strokeWidth={1.9} aria-hidden="true" />
                What changed
              </span>
              <em>Fixed start vs signed</em>
            </div>
            <div className="gx2-proof__delta">
              <div className="gx2-proof__bars">
                <div className="gx2-proof__bar">
                  <span>Fixed start</span>
                  <i>
                    <b style={{ width: "42%" }} />
                  </i>
                  <em>42</em>
                </div>
                <div className="gx2-proof__bar is-signed">
                  <span>Signed</span>
                  <i>
                    <b style={{ width: "96%" }} />
                  </i>
                  <em>96</em>
                </div>
              </div>
              <svg
                className="gx2-proof__spark"
                viewBox="0 0 220 56"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="gx2-proof-fill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop stopColor="#2447c9" stopOpacity="0.24" />
                    <stop offset="1" stopColor="#2447c9" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 46C28 44 44 38 64 36s36-4 54-12 38-6 58-12 28-4 44-8v52H0Z"
                  fill="url(#gx2-proof-fill)"
                />
                <path
                  d="M0 46C28 44 44 38 64 36s36-4 54-12 38-6 58-12 28-4 44-8"
                  stroke="#2447c9"
                  strokeWidth="2"
                />
                <circle cx="220" cy="4" r="3.2" fill="#2447c9" />
              </svg>
            </div>
            <div className="gx2-proof__stats">
              <div>
                <small>Evidence sources</small>
                <b>03</b>
                <span>all linked to source</span>
              </div>
              <div>
                <small>Criteria met</small>
                <b>12/12</b>
                <span>against v4.2</span>
              </div>
              <div>
                <small>Review time</small>
                <b>04:12</b>
                <span>named reviewer</span>
              </div>
            </div>
          </section>

          <section className="gx2-proof__panel">
            <div className="gx2-proof__panelhead">
              <span>
                <ScanLine size={12} strokeWidth={1.9} aria-hidden="true" />
                Evidence reviewed
              </span>
              <em>3 sources</em>
            </div>
            <div className="gx2-proof__docs">
              {evidence.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="gx2-proof__doc" key={item.title}>
                    <span className="gx2-proof__docicon">
                      <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span>
                      <b>{item.title}</b>
                      <small>{item.note}</small>
                    </span>
                    <em>{item.state}</em>
                    <Check
                      size={12}
                      strokeWidth={2.6}
                      className="gx2-proof__tick"
                      aria-hidden="true"
                    />
                  </div>
                );
              })}
            </div>
            <div className="gx2-proof__criteria">
              {recordCriteria.map((criterion) => (
                <span key={criterion}>
                  <Check size={9} strokeWidth={3} aria-hidden="true" />
                  {criterion}
                </span>
              ))}
            </div>
          </section>
        </div>

        <aside className="gx2-proof__side">
          <section className="gx2-proof__panel gx2-proof__panel--sign">
            <p className="gx2-viz__k">Reviewer signature</p>
            <blockquote>
              “The declaration, UN number and segregation match the standard.”
            </blockquote>
            <div className="gx2-proof__signer">
              <span className="gx2-proof__avatar">OM</span>
              <div>
                <b>Operations manager</b>
                <small>Named reviewer · 14:32 UTC</small>
              </div>
              <BadgeCheck size={17} strokeWidth={1.9} aria-hidden="true" />
            </div>
            <div className="gx2-proof__verify">
              <Fingerprint size={16} strokeWidth={1.8} aria-hidden="true" />
              <div>
                <small>Verification ID</small>
                <b>GWG-VR-7F3K-92QM</b>
              </div>
            </div>
          </section>

          <section className="gx2-proof__panel">
            <div className="gx2-proof__panelhead">
              <span>How the record is built</span>
              <em>Complete</em>
            </div>
            <ol className="gx2-proof__chain">
              {evidenceChain.map((step, index) => (
                <li key={step}>
                  <i>{index + 1}</i>
                  <span>{step}</span>
                  <Check size={11} strokeWidth={2.6} aria-hidden="true" />
                </li>
              ))}
            </ol>
          </section>
        </aside>
      </div>

      <VizFoot>
        <span>
          <ShieldCheck size={12} strokeWidth={1.9} aria-hidden="true" />{" "}
          Verification ready
        </span>
        <span>Dated record</span>
        <span>Company-owned</span>
        <span className="gx2-viz__fine">
          Illustrative view · no learner data
        </span>
      </VizFoot>
    </div>
  );
}

const compareRows = [
  {
    label: "The start",
    oldIcon: FileCheck2,
    newIcon: Gauge,
    oldTitle: "No fixed baseline.",
    oldBody: "Nobody recorded where each person began.",
    newTitle: "A fixed starting point.",
    newBody: "Recorded and locked before practice begins.",
  },
  {
    label: "The practice",
    oldIcon: FileText,
    newIcon: Target,
    oldTitle: "A recommendation of what to watch next.",
    oldBody: "Useful, and now standard.",
    newTitle: "The next task fits what the person can do.",
    newBody: "Drawn from the written standard and real work.",
  },
  {
    label: "The proof",
    oldIcon: Layers,
    newIcon: BadgeCheck,
    oldTitle: "A completion record.",
    oldBody: "It shows who finished, not who can do the work.",
    newTitle: "A signed record of what changed.",
    newBody: "A named reviewer, a date and a verifiable ID.",
  },
];

/** Two operating models side by side: activity reported or performance evidenced. */
export function CompareVisual({ compact = false }: { compact?: boolean } = {}) {
  if (compact)
    return (
      <div
        className="gx2-lv-compare"
        role="img"
        aria-label="A completion record compared with a signed proof record that rises from 42 to 96"
      >
        <article className="gx2-lv-compare__card gx2-lv-compare__card--shown">
          <header>
            <span className="gx2-lv-compare__kicker">
              <CircleDashed size={14} strokeWidth={2} aria-hidden="true" />
              Shown
            </span>
            <span className="gx2-lv-compare__badge">Completion</span>
          </header>
          <div className="gx2-lv-compare__sheet" aria-hidden="true">
            {[0, 1, 2].map((row) => (
              <div className="gx2-lv-compare__row" key={row}>
                <span className="gx2-lv-compare__dot" />
                <span>
                  <b />
                  <em />
                </span>
                <Check size={12} strokeWidth={2.4} />
              </div>
            ))}
            <div className="gx2-lv-compare__flat">
              {[0, 1, 2, 3, 4].map((bar) => (
                <i key={bar} />
              ))}
            </div>
          </div>
          <footer>
            <span className="gx2-lv-compare__ghost">?</span>
            <span className="gx2-lv-compare__bar" aria-hidden="true">
              <i />
            </span>
          </footer>
        </article>
        <div className="gx2-lv-compare__bridge" aria-hidden="true">
          <ArrowRight size={15} strokeWidth={2.2} />
        </div>
        <article className="gx2-lv-compare__card gx2-lv-compare__card--proven">
          <header>
            <span className="gx2-lv-compare__kicker">
              <BadgeCheck size={14} strokeWidth={2} aria-hidden="true" />
              Proven
            </span>
            <span className="gx2-lv-compare__badge">Proof</span>
          </header>
          <div className="gx2-lv-compare__score">
            <span>42</span>
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            <b>96</b>
          </div>
          <div className="gx2-lv-compare__chart" aria-hidden="true">
            <svg viewBox="0 0 240 70" preserveAspectRatio="none">
              <path
                className="gx2-lv-compare__area"
                d="M0 62 C30 60 42 52 66 50 S104 44 128 34 S168 30 190 18 S220 10 240 6 L240 70 L0 70 Z"
              />
              <path
                className="gx2-lv-compare__line"
                d="M0 62 C30 60 42 52 66 50 S104 44 128 34 S168 30 190 18 S220 10 240 6"
              />
              <circle cx="240" cy="6" r="4" />
            </svg>
          </div>
          <footer>
            <svg className="gx2-lv-compare__sig" viewBox="0 0 120 34" aria-hidden="true">
              <path d="M4 24 C18 4 26 30 38 16 S58 6 66 20 S84 28 96 10 S110 12 116 18" />
            </svg>
            <span className="gx2-lv-compare__seal" aria-hidden="true">
              <BadgeCheck size={15} strokeWidth={1.9} />
            </span>
          </footer>
        </article>
      </div>
    );
  return (
    <div
      className="gx2-diff"
      role="group"
      aria-label="What you already run compared with the GWG two-engine model"
    >
      <article className="gx2-diff__card gx2-diff__card--base">
        <header>
          <span className="gx2-diff__tag">What you already run</span>
          <h3>Learning activity, reported.</h3>
          <p className="gx2-diff__lead">
            The job your learning and HR systems do well.
          </p>
        </header>
        <div className="gx2-diff__rows">
          {compareRows.map((row) => {
            const Icon = row.oldIcon;
            return (
              <div className="gx2-diff__row" key={row.label}>
                <span className="gx2-diff__icon">
                  <Icon size={15} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div>
                  <small>{row.label}</small>
                  <b>{row.oldTitle}</b>
                  <span>{row.oldBody}</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="gx2-diff__meter">
          <div className="gx2-diff__meterhead">
            <span>Example training record</span>
            <em>Completion only</em>
          </div>
          <div className="gx2-diff__meterrow">
            <span>Assigned</span>
            <i>
              <b style={{ width: "100%" }} />
            </i>
          </div>
          <div className="gx2-diff__meterrow">
            <span>Opened</span>
            <i>
              <b style={{ width: "74%" }} />
            </i>
          </div>
          <div className="gx2-diff__meterrow">
            <span>Completed</span>
            <i>
              <b style={{ width: "56%" }} />
            </i>
          </div>
        </div>
        <p className="gx2-diff__result">
          <Users size={15} strokeWidth={1.9} aria-hidden="true" />
          Activity is the measure.
        </p>
      </article>

      <article className="gx2-diff__card gx2-diff__card--gwg">
        <header>
          <span className="gx2-diff__tag">The two-engine model</span>
          <h3>Performance, evidenced.</h3>
          <p className="gx2-diff__lead">
            Two connected engines that work alongside the systems you already
            run.
          </p>
        </header>
        <div className="gx2-diff__rows">
          {compareRows.map((row) => {
            const Icon = row.newIcon;
            return (
              <div className="gx2-diff__row" key={row.label}>
                <span className="gx2-diff__icon">
                  <Icon size={15} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div>
                  <small>{row.label}</small>
                  <b>{row.newTitle}</b>
                  <span>{row.newBody}</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="gx2-diff__meter gx2-diff__meter--signed">
          <div className="gx2-diff__meterhead">
            <span>How the record is built</span>
            <em>Signed</em>
          </div>
          <div className="gx2-diff__delta">
            <div>
              <small>Fixed start</small>
              <b>42</b>
            </div>
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            <div>
              <small>Signed measure</small>
              <b>96</b>
            </div>
            <div className="gx2-diff__stamp">
              <BadgeCheck size={14} strokeWidth={2} aria-hidden="true" />
              12/12 criteria
            </div>
          </div>
        </div>
        <p className="gx2-diff__result">
          <UserCheck size={15} strokeWidth={1.9} aria-hidden="true" />
          Performance is the measure.
        </p>
      </article>
    </div>
  );
}

function LoopMini({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="gx2-engine__mini">
        <div className="gx2-engine__bars">
          <div>
            <span>Start</span>
            <i>
              <b style={{ width: "42%" }} />
            </i>
            <em>42</em>
          </div>
          <div>
            <span>Standard</span>
            <i>
              <b style={{ width: "82%" }} />
            </i>
            <em>80</em>
          </div>
        </div>
        <p className="gx2-engine__delta">Locked before practice begins</p>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="gx2-engine__mini">
        <div className="gx2-engine__task">
          <Sparkles size={13} strokeWidth={1.9} aria-hidden="true" />
          <span>
            Next task
            <small>Verify the declaration</small>
          </span>
          <b>12m</b>
        </div>
        <div className="gx2-engine__tags">
          <span>Role</span>
          <span>Written standard</span>
          <span>Evidence</span>
        </div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="gx2-engine__mini">
        <div className="gx2-engine__review">
          <span aria-hidden="true" />
          <b>Review due</b>
          <em>4 min</em>
        </div>
        <div className="gx2-engine__week" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <p className="gx2-engine__delta">Help at the hard step</p>
      </div>
    );
  }
  return (
    <div className="gx2-engine__mini">
      <div className="gx2-engine__stamp">
        <BadgeCheck size={16} strokeWidth={1.9} aria-hidden="true" />
        <span>
          Signed
          <small>Named reviewer</small>
        </span>
      </div>
      <p className="gx2-engine__delta">Record · company-owned</p>
    </div>
  );
}

/** One standard through four controls, shown as a single evidence rail. */
export function LoopVisual({ items, compact = false }: { items: LoopItem[]; compact?: boolean }) {
  if (compact) {
    const icons = [Gauge, Target, Repeat2, BadgeCheck];
    const labels = ["Baseline", "Practice", "Support", "Proof"];
    return (
      <div
        className="gx2-lv-loop"
        role="img"
        aria-label="One standard, four steps, one signed record: baseline, practice, support and proof"
      >
        <div className="gx2-lv-loop__head">
          <span className="gx2-lv-loop__std">
            <i aria-hidden="true" />
            One standard
          </span>
          <span className="gx2-lv-loop__seal">
            <BadgeCheck size={13} strokeWidth={2} aria-hidden="true" />
            Signed record
          </span>
        </div>
        <div className="gx2-lv-loop__track">
          <svg
            className="gx2-lv-loop__path"
            viewBox="0 0 800 150"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M40 58 H760" />
            <path
              className="is-return"
              d="M760 58 C760 124 700 124 640 124 H160 C100 124 40 124 40 58"
            />
          </svg>
          {items.map((item, index) => {
            const Icon = icons[index] ?? Gauge;
            return (
              <div className={`gx2-lv-loop__node is-${item.id}`} key={item.id}>
                <span className="gx2-lv-loop__orb">
                  <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <b>{labels[index] ?? item.title}</b>
              </div>
            );
          })}
        </div>
        <div className="gx2-lv-loop__foot" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((tick) => (
            <i key={tick} />
          ))}
        </div>
      </div>
    );
  }
  const icons = [Gauge, Target, Repeat2, BadgeCheck];
  return (
    <div
      className="gx2-viz gx2-engine"
      role="group"
      aria-label="GWG learning engine example"
    >
      <VizChrome label="Learning engine / one standard" />
      <div className="gx2-engine__head">
        <div>
          <p className="gx2-viz__k">How it works</p>
          <h3>Four steps. One signed record.</h3>
        </div>
        <p>
          A fixed start, practice that fits the person, help at the hard step
          and signed proof, all against one standard. One record carries the
          evidence, and the work engine supplies the real tasks.
        </p>
      </div>
      <ol className="gx2-engine__steps">
        {items.map((item, index) => {
          const Icon = icons[index] ?? Gauge;
          return (
            <li className={`gx2-engine__step is-${item.id}`} key={item.id}>
              <div className="gx2-engine__stephead">
                <span className="gx2-engine__n">{item.n}</span>
                <span className="gx2-engine__node">
                  <Icon size={15} strokeWidth={2} aria-hidden="true" />
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <LoopMini index={index} />
            </li>
          );
        })}
      </ol>
      <div className="gx2-engine__return">
        <Repeat2 size={13} strokeWidth={2} aria-hidden="true" />
        <span>Signed record informs the next practice</span>
        <i aria-hidden="true" />
      </div>
      <div className="gx2-engine__base">
        <span>
          <b>One learner</b>
          <small>Private by default</small>
        </span>
        <span>
          <b>One standard</b>
          <small>Written by the company</small>
        </span>
        <span>
          <b>One record</b>
          <small>Dated and portable</small>
        </span>
        <span>
          <b>One signature</b>
          <small>Named reviewer</small>
        </span>
      </div>
    </div>
  );
}

const sessionItems = [
  { icon: Play, label: "Fixed start", meta: "Baseline" },
  { icon: Layers, label: "Task practice", meta: "12 min" },
  { icon: ListChecks, label: "Help and review", meta: "At work" },
  { icon: UserCheck, label: "Review and sign", meta: "Named reviewer" },
];

/** The private studio: a written standard becomes a source-linked path. */
export function StudioVisual({ compact = false }: { compact?: boolean } = {}) {
  if (compact) {
    const steps = [
      { label: "Standard", icon: FileText },
      { label: "Studio", icon: Clapperboard },
      { label: "Classroom", icon: GraduationCap },
    ];
    return (
      <div
        className="gx2-lv-pipe"
        role="img"
        aria-label="From written standard to studio to classroom"
      >
        {steps.map(({ label, icon: Icon }, index) => (
          <div className="gx2-lv-pipe__step" key={label}>
            <span className="gx2-lv-pipe__orb">
              <Icon size={15} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <b>{label}</b>
            {index < steps.length - 1 && (
              <ArrowRight
                className="gx2-lv-pipe__arrow"
                size={13}
                strokeWidth={2}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div
      className="gx2-viz gx2-forge"
      role="group"
      aria-label="Studio: written standard to practice path"
    >
      <VizChrome label="Studio / Written standard to practice" />
      <div className="gx2-forge__head">
        <div>
          <p className="gx2-viz__k">Your written standard</p>
          <h3>DG acceptance standard.pdf</h3>
        </div>
        <span className="gx2-forge__chip">
          <Check size={11} strokeWidth={2.6} aria-hidden="true" />
          Linked to source · v4.2
        </span>
      </div>

      <div className="gx2-forge__flow">
        <section className="gx2-forge__stage">
          <header>
            <span>01</span>
            <b>Standard</b>
            <em>Source document</em>
          </header>
          <div className="gx2-forge__file">
            <span className="gx2-forge__fileicon">
              <FileText size={17} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div>
              <b>DG acceptance standard.pdf</b>
              <small>42 pages · attached</small>
            </div>
            <span className="gx2-forge__filetag">PDF</span>
          </div>
          <div className="gx2-forge__excerpt">
            <span>Page 12 · from your standard</span>
            <p>
              “The acceptor checks the declaration, UN number and segregation
              before release.”
            </p>
          </div>
          <dl className="gx2-forge__meta">
            <div>
              <dt>Owner</dt>
              <dd>Operations</dd>
            </div>
            <div>
              <dt>Unit</dt>
              <dd>Air export · Basel</dd>
            </div>
            <div>
              <dt>Version</dt>
              <dd>v4.2 · attached</dd>
            </div>
          </dl>
          <p className="gx2-forge__hint">
            <Check size={11} strokeWidth={2.6} aria-hidden="true" />
            Every element traces to the source
          </p>
        </section>

        <section className="gx2-forge__stage">
          <header>
            <span>02</span>
            <b>Path design</b>
            <em>Practice path</em>
          </header>
          <div className="gx2-forge__path">
            <span>Fixed start to signed proof</span>
            <b>DG acceptance · Air export</b>
          </div>
          <div className="gx2-forge__list">
            {sessionItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label}>
                  <Icon size={13} strokeWidth={1.9} aria-hidden="true" />
                  <span>{item.label}</span>
                  <small>{item.meta}</small>
                </div>
              );
            })}
          </div>
          <div className="gx2-forge__coverage">
            <div>
              <span>Criteria met</span>
              <b>12 / 12</b>
            </div>
            <i>
              <b style={{ width: "100%" }} />
            </i>
          </div>
          <div className="gx2-forge__tags">
            <span>Written standard</span>
            <span>1 practice path</span>
            <span>Named reviewer</span>
          </div>
        </section>

        <section className="gx2-forge__stage">
          <header>
            <span>03</span>
            <b>Approval</b>
            <em>Human approval</em>
          </header>
          <ol className="gx2-forge__approvals">
            <li>
              <CheckCircle2 size={14} strokeWidth={1.9} aria-hidden="true" />
              <div>
                <b>Drafted by studio</b>
                <small>Linked to your standard</small>
              </div>
              <em>Done</em>
            </li>
            <li>
              <Users size={14} strokeWidth={1.9} aria-hidden="true" />
              <div>
                <b>Reviewed by a second person</b>
                <small>Standard and criteria checked</small>
              </div>
              <em>Required</em>
            </li>
            <li>
              <UserCheck size={14} strokeWidth={1.9} aria-hidden="true" />
              <div>
                <b>Published by the team lead</b>
                <small>Reaches the assigned team</small>
              </div>
              <em>Required</em>
            </li>
          </ol>
          <div className="gx2-forge__cohort">
            <div className="gx2-forge__people" aria-hidden="true">
              <span>AM</span>
              <span>RK</span>
              <span>LS</span>
            </div>
            <div>
              <b>Air export · Basel</b>
              <small>28 learners · one cohort</small>
            </div>
          </div>
          <div className="gx2-forge__rule">
            <ShieldCheck size={13} strokeWidth={1.9} aria-hidden="true" />
            <span>Automation may draft. It may not publish or sign.</span>
          </div>
          <div className="gx2-forge__publish">
            <Upload size={12} strokeWidth={2} aria-hidden="true" />
            <span>Publish to learners</span>
            <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
          </div>
        </section>
      </div>

      <VizFoot>
        <span>
          <ShieldCheck size={12} strokeWidth={1.9} aria-hidden="true" /> Private
          studio
        </span>
        <span>Linked to source</span>
        <span>Human approval</span>
        <span className="gx2-viz__fine">Invented records</span>
      </VizFoot>
    </div>
  );
}

const ruleIcons = [Building2, Users, SlidersHorizontal, FileCheck2];
const ruleStates = ["Enforced", "Restricted", "Limited", "Verifiable"];

const roleMatrix = [
  { role: "Administrator", cells: ["all", "all", "approve", "no"] },
  { role: "Manager", cells: ["team", "team", "no", "no"] },
  { role: "Member", cells: ["own", "own", "no", "no"] },
  { role: "Named reviewer", cells: ["team", "review", "no", "sign"] },
];

const roleLabels: Record<string, string> = {
  all: "All",
  team: "Team",
  own: "Own",
  review: "Review",
  approve: "Approve",
  sign: "Sign",
  no: "—",
};

const ledger = [
  { time: "14:32", event: "Access check passed", actor: "Access rules", state: "Allowed" },
  { time: "14:31", event: "Review decision recorded", actor: "Named reviewer", state: "Signed" },
  { time: "14:30", event: "Draft prepared", actor: "Automation", state: "Drafted" },
];

/** Trust center: boundaries, role rights, control rules and the activity ledger. */
export function GovernanceVisual({ items, compact = false }: { items: GovernanceItem[]; compact?: boolean }) {
  if (compact)
    return (
      <div
        className="gx2-lv-gov"
        role="img"
        aria-label="Isolated company spaces, role access, draft-only automation and signed records"
      >
        <div className="gx2-lv-gov__head">
          <span className="gx2-lv-gov__chip">
            <LockKeyhole size={12} strokeWidth={2} aria-hidden="true" />
            Isolated
          </span>
          <span className="gx2-lv-gov__chip">
            <Users size={12} strokeWidth={2} aria-hidden="true" />
            Role access
          </span>
        </div>
        <div className="gx2-lv-gov__matrix" aria-hidden="true">
          {[0, 1, 2, 3].map((row) => (
            <div className="gx2-lv-gov__row" key={row}>
              <span className="gx2-lv-gov__avatar">
                <UserCheck size={11} strokeWidth={2} />
              </span>
              <i />
              <span className="gx2-lv-gov__cell is-on" />
              <span className="gx2-lv-gov__cell" />
              <span className="gx2-lv-gov__cell is-on" />
              <span className="gx2-lv-gov__cell" />
            </div>
          ))}
        </div>
        <div className="gx2-lv-gov__foot">
          <span className="gx2-lv-gov__chip">
            <SlidersHorizontal size={12} strokeWidth={2} aria-hidden="true" />
            Draft only
          </span>
          <span className="gx2-lv-gov__chip is-signed">
            <BadgeCheck size={12} strokeWidth={2} aria-hidden="true" />
            Signed
          </span>
        </div>
      </div>
    );
  return (
    <div
      className="gx2-viz gx2-trust"
      role="group"
      aria-label="Controls overview example"
    >
      <VizChrome label="Controls / Company trust center" />
      <div className="gx2-trust__top">
        <section className="gx2-trust__scope" aria-label="Access boundary">
          <div className="gx2-trust__scopehead">
            <span>Access boundary</span>
            <b>
              <ShieldCheck size={11} strokeWidth={2.2} aria-hidden="true" />
              Enforced
            </b>
          </div>
          <div className="gx2-trust__layers">
            <div className="is-org">
              <span>Organization</span>
              <div className="is-dept">
                <span>Department</span>
                <div className="is-learner">
                  <span>Learner</span>
                  <div className="gx2-trust__core">
                    <LockKeyhole
                      size={13}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <small>Signed record</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p>Boundaries are checked before any record leaves its company space.</p>
        </section>

        <section className="gx2-trust__rights" aria-label="Role access matrix">
          <div className="gx2-trust__scopehead">
            <span>Role access</span>
            <b>
              <KeyRound size={11} strokeWidth={2.2} aria-hidden="true" />
              Limited by role
            </b>
          </div>
          <table className="gx2-trust__matrix">
            <thead>
              <tr>
                <th>Role</th>
                <th>Space</th>
                <th>Review</th>
                <th>Approve</th>
                <th>Sign</th>
              </tr>
            </thead>
            <tbody>
              {roleMatrix.map((row) => (
                <tr key={row.role}>
                  <th>{row.role}</th>
                  {row.cells.map((cell, index) => (
                    <td
                      key={`${row.role}-${index}`}
                      className={cell === "no" ? "is-off" : `is-${cell}`}
                    >
                      {roleLabels[cell] ?? cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <div className="gx2-trust__rules">
        {items.map((item, index) => {
          const Icon = ruleIcons[index] ?? Building2;
          return (
            <article className="gx2-trust__rule" key={item.title}>
              <div className="gx2-trust__ruletop">
                <span>
                  <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <em>{ruleStates[index]}</em>
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          );
        })}
      </div>

      <div className="gx2-trust__bottom">
        <section className="gx2-trust__ledger" aria-label="Activity record">
          <header>
            <Activity size={13} strokeWidth={1.9} aria-hidden="true" />
            <b>Activity record</b>
            <span>128 events</span>
          </header>
          <div className="gx2-trust__events">
            {ledger.map((row) => (
              <div key={`${row.time}-${row.event}`}>
                <b>{row.time}</b>
                <span>{row.event}</span>
                <small>{row.actor}</small>
                <em>{row.state}</em>
              </div>
            ))}
          </div>
        </section>
        <div className="gx2-trust__seal">
          <ShieldCheck size={18} strokeWidth={1.8} aria-hidden="true" />
          <span>
            <b>Evidence intact</b>
            <small>Record exported · verification ready</small>
          </span>
        </div>
      </div>

      <VizFoot>
        <span>
          <LockKeyhole size={12} strokeWidth={1.9} aria-hidden="true" /> Private
          by design
        </span>
        <span>Role-limited access</span>
        <span>Dated activity record</span>
        <span className="gx2-viz__fine">Illustrative view</span>
      </VizFoot>
    </div>
  );
}

/** Company connections map: a hub and a six-card connection list. */
export function IntegrationsVisual({ items, compact = false }: { items: IntegrationItem[]; compact?: boolean }) {
  if (compact) {
    const shown = items.slice(0, 6);
    return (
      <div
        className="gx2-lv-hub"
        role="img"
        aria-label={`GWG connection examples: ${shown.map((item) => item.name).join(", ")}`}
      >
        <svg
          className="gx2-lv-hub__lines"
          viewBox="0 0 520 310"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {shown.map((item, index) => {
            const angle = (-90 + index * 60) * (Math.PI / 180);
            const x = 260 + Math.cos(angle) * 196;
            const y = 155 + Math.sin(angle) * 118;
            const bend = index % 2 === 0 ? 18 : -18;
            return (
              <path
                key={item.name}
                d={`M260 155 Q ${(260 + x) / 2 + bend} ${(155 + y) / 2 - 12} ${x} ${y}`}
              />
            );
          })}
        </svg>
        <span className="gx2-lv-hub__core">
          <Layers size={18} strokeWidth={1.9} aria-hidden="true" />
          <b>GWG</b>
        </span>
        {shown.map((item, index) => {
          const angle = (-90 + index * 60) * (Math.PI / 180);
          return (
            <span
              className="gx2-lv-hub__node"
              key={item.name}
              style={
                {
                  left: `${50 + Math.cos(angle) * 37.5}%`,
                  top: `${50 + Math.sin(angle) * 38}%`,
                  "--tone": item.tone,
                } as CSSProperties
              }
            >
              <i aria-hidden="true" />
              <b>{item.name}</b>
            </span>
          );
        })}
      </div>
    );
  }
  const nodes = items.slice(0, 6).map((item, index) => {
    const angle = (-90 + index * 60) * (Math.PI / 180);
    return {
      ...item,
      x: 220 + Math.cos(angle) * 160,
      y: 170 + Math.sin(angle) * 118,
    };
  });

  return (
    <div
      className="gx2-viz gx2-fabric"
      role="group"
      aria-label="Connections example"
    >
      <VizChrome label="Connections / Company systems" />
      <div className="gx2-fabric__body">
        <div className="gx2-fabric__map">
          <svg
            className="gx2-fabric__svg"
            viewBox="0 0 440 340"
            role="img"
            aria-label="GWG connection map"
          >
            <defs>
              <radialGradient id="gx2-fabric-hub" cx="50%" cy="40%" r="70%">
                <stop offset="0" stopColor="#1d3ea8" />
                <stop offset="1" stopColor="#061e33" />
              </radialGradient>
            </defs>
            <circle cx="220" cy="170" r="136" className="gx2-fabric__ring" />
            <circle cx="220" cy="170" r="88" className="gx2-fabric__ring" />
            <path
              d="M220 30v280M60 170h320"
              className="gx2-fabric__axis"
              strokeDasharray="2 6"
            />
            {nodes.map((node) => (
              <g key={node.name}>
                <line
                  x1="220"
                  y1="170"
                  x2={node.x}
                  y2={node.y}
                  stroke={node.tone}
                  strokeWidth="1.4"
                  strokeOpacity="0.7"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="22"
                  fill={node.tone}
                  fillOpacity="0.16"
                  stroke={node.tone}
                  strokeWidth="1.2"
                />
                <text
                  x={node.x}
                  y={node.y + 3.5}
                  textAnchor="middle"
                  className="gx2-fabric__mono"
                  fill={node.tone}
                >
                  {node.short}
                </text>
              </g>
            ))}
            <circle cx="220" cy="170" r="44" fill="url(#gx2-fabric-hub)" />
            <circle
              cx="220"
              cy="170"
              r="44"
              className="gx2-fabric__hubring"
            />
            <text
              x="220"
              y="167"
              textAnchor="middle"
              className="gx2-fabric__hubname"
            >
              GWG
            </text>
            <text
              x="220"
              y="182"
              textAnchor="middle"
              className="gx2-fabric__hubsub"
            >
              One record
            </text>
          </svg>
          <div className="gx2-fabric__mapfoot">
            <span>
              <Database size={12} strokeWidth={1.9} aria-hidden="true" /> Company
              space
            </span>
            <span>
              <ShieldCheck size={12} strokeWidth={1.9} aria-hidden="true" />{" "}
              Role-limited
            </span>
            <span>
              <Network size={12} strokeWidth={1.9} aria-hidden="true" /> Real
              tasks in
            </span>
          </div>
        </div>

        <div className="gx2-fabric__list">
          {items.slice(0, 6).map((item, index) => (
            <article
              className="gx2-fabric__card"
              key={item.name}
              style={{ "--gx-tone": item.tone } as CSSProperties}
            >
              <span className="gx2-fabric__mark">{item.short}</span>
              <div>
                <b>{item.name}</b>
                <small>{item.category}</small>
              </div>
              <span
                className={`gx2-fabric__state${index === 2 ? " is-planned" : ""}`}
              >
                {index === 2 ? "Plan a connection" : "Set up with your team"}
              </span>
            </article>
          ))}
        </div>
      </div>

      <VizFoot>
        <span>Illustrative view · each live connection is planned with your team.</span>
        <span className="gx2-viz__count">6 of {items.length} shown</span>
      </VizFoot>
    </div>
  );
}

const interopSources = [
  { icon: Users, name: "HR and people", note: "Roles and teams" },
  { icon: GraduationCap, name: "Learning platform", note: "Assignments and history" },
  { icon: Wrench, name: "Service tools", note: "Real work and tasks" },
  { icon: KeyRound, name: "Identity", note: "Single sign-on" },
  { icon: Database, name: "Data and reporting", note: "Exports and dashboards" },
];

const interopTargets = [
  { icon: MonitorPlay, name: "Internal review screens", note: "Standards, evidence and decisions" },
  { icon: Sparkles, name: "AI agents and helpers", note: "Draft from approved sources" },
  { icon: BarChart3, name: "Team reports", note: "Readiness and gaps" },
  { icon: BadgeCheck, name: "Signed records", note: "In your own tools" },
];

/** APIs and interoperability: systems in, approved records out, your build on top. */
export function InteropVisual() {
  return (
    <div
      className="gx2-viz gx2-interop"
      role="group"
      aria-label="APIs and interoperability example"
    >
      <VizChrome label="Interoperability / APIs and connections" />
      <div className="gx2-interop__grid">
        <section className="gx2-interop__side">
          <header>
            <span>Your systems</span>
            <em>Already in place</em>
          </header>
          {interopSources.map((item) => {
            const Icon = item.icon;
            return (
              <div className="gx2-interop__row" key={item.name}>
                <span className="gx2-interop__icon">
                  <Icon size={14} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div>
                  <b>{item.name}</b>
                  <small>{item.note}</small>
                </div>
                <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
              </div>
            );
          })}
        </section>

        <section className="gx2-interop__hub">
          <span className="gx2-interop__hubtag">
            <Network size={12} strokeWidth={1.9} aria-hidden="true" /> APIs · open
            standards
          </span>
          <b className="gx2-interop__hubname">GWG</b>
          <small>One standard · two engines · one record</small>
          <div className="gx2-interop__lanes">
            <span>
              <ArrowRight size={11} strokeWidth={2} aria-hidden="true" /> Real
              tasks in
            </span>
            <span>
              <ArrowRight size={11} strokeWidth={2} aria-hidden="true" /> Drafts
              and practice
            </span>
            <span>
              <ArrowRight size={11} strokeWidth={2} aria-hidden="true" /> Review
              and sign
            </span>
            <span>
              <ArrowRight size={11} strokeWidth={2} aria-hidden="true" /> Signed
              records out
            </span>
          </div>
          <div className="gx2-interop__hubrule">
            <ShieldCheck size={12} strokeWidth={1.9} aria-hidden="true" /> Same
            proof rules on every connection
          </div>
        </section>

        <section className="gx2-interop__side">
          <header>
            <span>Your build</span>
            <em>On the same APIs</em>
          </header>
          {interopTargets.map((item) => {
            const Icon = item.icon;
            return (
              <div className="gx2-interop__row" key={item.name}>
                <span className="gx2-interop__icon is-build">
                  <Icon size={14} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div>
                  <b>{item.name}</b>
                  <small>{item.note}</small>
                </div>
                <Check size={12} strokeWidth={2.6} aria-hidden="true" />
              </div>
            );
          })}
        </section>
      </div>
      <VizFoot>
        <span>
          <Database size={12} strokeWidth={1.9} aria-hidden="true" /> Company
          space
        </span>
        <span>
          <LockKeyhole size={12} strokeWidth={1.9} aria-hidden="true" /> Role-limited
          access
        </span>
        <span>
          <ShieldCheck size={12} strokeWidth={1.9} aria-hidden="true" /> Planned
          with your team
        </span>
        <span className="gx2-viz__fine">Illustrative view</span>
      </VizFoot>
    </div>
  );
}

type MomentumDay = {
  day: string;
  kind: string;
  title: string;
  note: string;
  state: string;
  tone: string;
};

const momentumDays: MomentumDay[] = [
  {
    day: "Mon",
    kind: "Task",
    title: "Check the declaration",
    note: "14 min · written standard",
    state: "Done",
    tone: "task",
  },
  {
    day: "Tue",
    kind: "Help",
    title: "Segregation step",
    note: "The coach gives more help",
    state: "Guided",
    tone: "help",
  },
  {
    day: "Wed",
    kind: "Practice",
    title: "Segregation check",
    note: "Drafts the next practice · source attached",
    state: "Draft",
    tone: "practice",
  },
  {
    day: "Thu",
    kind: "Approval",
    title: "Practice approved",
    note: "A person approves the draft",
    state: "Approved",
    tone: "approve",
  },
  {
    day: "Fri",
    kind: "Review",
    title: "Review due",
    note: "4 min · keeps the decision in use",
    state: "Due",
    tone: "review",
  },
];

/** The operating cadence: signals in the work, review, and evidence in use. */
export function MomentumVisual({ compact = false }: { compact?: boolean } = {}) {
  if (compact)
    return (
      <div
        className="gx2-lv-pulse"
        role="img"
        aria-label="Tasks, practice and proof stay in the flow of work"
      >
        <svg
          className="gx2-lv-pulse__line"
          viewBox="0 0 640 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className="is-base" d="M0 70 H640" />
          <path
            className="is-live"
            d="M0 70 H120 L142 70 L154 44 L168 96 L182 58 L196 70 H300 L322 70 L334 36 L348 102 L362 52 L376 70 H470 L492 70 L504 42 L518 94 L532 60 L546 70 H640"
          />
        </svg>
        <div className="gx2-lv-pulse__nodes">
          {[
            { label: "Task", icon: Briefcase },
            { label: "Practice", icon: Repeat2 },
            { label: "Proof", icon: BadgeCheck },
          ].map(({ label, icon: Icon }, index) => (
            <div className={`gx2-lv-pulse__node is-${index}`} key={label}>
              <span>
                <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <b>{label}</b>
            </div>
          ))}
        </div>
      </div>
    );
  return (
    <div
      className="gx2-viz gx2-cadence"
      role="group"
      aria-label="How the work stays in use"
    >
      <VizChrome label="In the work / one illustrative learner" />
      <div className="gx2-cadence__body">
        <section
          className="gx2-cadence__days"
          aria-label="The days between tasks"
        >
          <header>
            <span>The days between tasks</span>
            <em>
              <Clock3 size={11} strokeWidth={1.9} aria-hidden="true" /> Invented
              example
            </em>
          </header>
          <ol>
            {momentumDays.map((row) => (
              <li key={`${row.day}-${row.title}`}>
                <span className="gx2-cadence__day">{row.day}</span>
                <i className={`is-${row.tone}`} aria-hidden="true" />
                <div>
                  <small>{row.kind}</small>
                  <b>{row.title}</b>
                  <em>{row.note}</em>
                </div>
                <span className="gx2-cadence__state">{row.state}</span>
              </li>
            ))}
          </ol>
          <p className="gx2-cadence__privacy">
            <ShieldCheck size={12} strokeWidth={1.9} aria-hidden="true" />
            Private coaching stays private. The record waits for the reviewer.
          </p>
        </section>

        <aside
          className="gx2-cadence__effect"
          aria-label="What changes when the work stays in use"
        >
          <p className="gx2-viz__k">What changes</p>
          <div className="gx2-cadence__compare">
            <div className="is-dormant">
              <span>Dormant system</span>
              <b>A login. A click. No change.</b>
              <small>Paid for, never opened.</small>
            </div>
            <div className="is-live">
              <span>
                <Zap size={11} strokeWidth={2} aria-hidden="true" /> In use
              </span>
              <b>A task. Help. Practice. A record.</b>
              <small>The standard stays in the work.</small>
            </div>
          </div>
          <div className="gx2-cadence__signal">
            <span>Task gets hard</span>
            <i aria-hidden="true" />
            <span>Coach adapts</span>
            <i aria-hidden="true" />
            <span>Practice added</span>
          </div>
          <div className="gx2-cadence__impact">
            <div>
              <BarChart3 size={12} strokeWidth={1.9} aria-hidden="true" />
              <span>Activity</span>
              <i>
                <b style={{ width: "28%" }} />
              </i>
            </div>
            <div>
              <LineChart size={12} strokeWidth={1.9} aria-hidden="true" />
              <span>Evidence</span>
              <i>
                <b style={{ width: "84%" }} />
              </i>
            </div>
          </div>
          <p className="gx2-cadence__fine">
            Illustrative view · invented records · no customer data.
          </p>
        </aside>
      </div>

      <VizFoot>
        <span>
          <Repeat2 size={12} strokeWidth={1.9} aria-hidden="true" /> Next task
          follows
        </span>
        <span>
          <Sparkles size={12} strokeWidth={1.9} aria-hidden="true" /> Help at
          the hard step
        </span>
        <span>
          <UserCheck size={12} strokeWidth={1.9} aria-hidden="true" /> A person
          approves
        </span>
        <span>
          <BadgeCheck size={12} strokeWidth={1.9} aria-hidden="true" /> A
          reviewer signs
        </span>
      </VizFoot>
    </div>
  );
}

/* ==========================================================================
   Classroom curriculum builder
   ========================================================================== */

const formatIcons: Record<CurriculumFormat["id"], typeof Presentation> = {
  video: Clapperboard,
  text: Type,
  audio: AudioLines,
  drill: ListChecks,
  project: Target,
};

const waveBars = [
  34, 58, 42, 76, 50, 88, 62, 94, 48, 72, 38, 84, 56, 98, 44, 70, 36, 80,
  52, 90, 60, 74, 46, 86, 54, 68, 40, 78,
];

function FormatPreview({ id }: { id: CurriculumFormat["id"] }) {
  if (id === "video") {
    return (
      <div className="gx2-cur__video">
        <div className="gx2-cur__screen">
          <span className="gx2-cur__scene-tag">Scene 01 · Briefing</span>
          <div className="gx2-cur__screenboard">
            <b>Acceptance stops when a check fails.</b>
            <span className="is-stop">STOP · UN number missing</span>
            <span className="is-stop">STOP · Packing group mismatch</span>
            <span className="is-ok">Correction · record and continue</span>
          </div>
          <span className="gx2-cur__play">
            <Play size={18} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          </span>
          <div className="gx2-cur__captions">
            “Two conditions stop an acceptance: a missing UN number or a
            packing-group mismatch.”
          </div>
          <div className="gx2-cur__timeline" aria-hidden="true">
            <i style={{ width: "36%" }} />
          </div>
        </div>
        <div className="gx2-cur__scenes">
          {["01 Briefing · 3 scenes", "02 Storyboard · captions", "03 Narration · transcript"].map(
            (item) => (
              <span key={item}>
                <Check size={10} strokeWidth={2.8} aria-hidden="true" />
                {item}
              </span>
            ),
          )}
        </div>
      </div>
    );
  }
  if (id === "text") {
    return (
      <div className="gx2-cur__paper">
        <span className="gx2-cur__paperk">Text lesson · 4 min</span>
        <h4>When a consignment stops</h4>
        <p>
          Acceptance stops only when the declaration or the package fails a
          required check. Everything else is a correction.
        </p>
        <div className="gx2-cur__points">
          <span><b>01</b> UN number present and matched</span>
          <span><b>02</b> Packing group matches the package</span>
          <span><b>03</b> Net quantity inside the limit</span>
        </div>
        <blockquote>
          “The acceptor checks the declaration, UN number and segregation before
          release.” <em>§4.2</em>
        </blockquote>
      </div>
    );
  }
  if (id === "audio") {
    return (
      <div className="gx2-cur__audio">
        <div className="gx2-cur__player">
          <span className="gx2-cur__audioplay">
            <Volume2 size={16} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <div className="gx2-cur__wave" aria-hidden="true">
            {waveBars.map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
          <em>0:42 / 2:10</em>
        </div>
        <div className="gx2-cur__transcript">
          <span className="gx2-cur__paperk">Transcript · linked to source</span>
          <p>
            “Recurrent training is due within 24 months. Records are kept for 36
            months. Two conditions stop an acceptance...”
          </p>
          <small>Narrated from DG acceptance standard · §4.2</small>
        </div>
      </div>
    );
  }
  if (id === "drill") {
    return (
      <div className="gx2-cur__drill">
        <span className="gx2-cur__paperk">Practice · GO / STOP · 2 decisions</span>
        <h4>Accept or stop the consignment</h4>
        <p>No UN number and a packing-group mismatch are present in the pack.</p>
        <div className="gx2-cur__options">
          <span className="is-correct">
            <CheckCircle2 size={14} strokeWidth={1.9} aria-hidden="true" />
            Stop acceptance and hold the consignment
          </span>
          <span>
            <ArrowRight size={14} strokeWidth={1.9} aria-hidden="true" />
            Accept and note the discrepancy
          </span>
        </div>
        <div className="gx2-cur__feedback">
          <b>Correct.</b> A missing UN number is a stop condition. The hold stays
          until the shipper corrects the declaration.
          <em>Source · IATA 1.5</em>
        </div>
      </div>
    );
  }
  return (
    <div className="gx2-cur__project">
      <span className="gx2-cur__paperk">Create · Team project · 10 min</span>
      <h4>Handoff to the DG desk</h4>
      <div className="gx2-cur__milestones">
        {["Map the handoff", "Define the stop conditions", "Rehearse the handoff"].map(
          (item, index) => (
            <span key={item}>
              <i>{String(index + 1).padStart(2, "0")}</i>
              {item}
              {index === 0 ? <Check size={11} strokeWidth={2.8} aria-hidden="true" /> : null}
            </span>
          ),
        )}
      </div>
      <div className="gx2-cur__deliverable">
        <Target size={13} strokeWidth={1.9} aria-hidden="true" />
        Deliverable · a five-minute handoff a shift lead can review
      </div>
    </div>
  );
}

/** The Classroom: turn a company source into video, text, audio, drills and projects. */
export function CurriculumVisual({ formats, compact = false }: { formats: CurriculumFormat[]; compact?: boolean }) {
  const [active, setActive] = useState<CurriculumFormat["id"]>("video");
  if (compact)
    return (
      <MiniFlow
        label="From a written procedure to a published lesson"
        items={["Drop your procedure", "Draft lesson", "Expert review", "Publish"]}
      />
    );
  const current = formats.find((format) => format.id === active) ?? formats[0];
  if (!current) return null;

  return (
    <div
      className="gx2-viz gx2-cur"
      role="group"
      aria-label="Classroom curriculum builder example"
    >
      <VizChrome label="Classroom Studio / Curriculum builder" />
      <div className="gx2-cur__drop">
        <div className="gx2-cur__dropzone">
          <span className="gx2-cur__dropicon">
            <Upload size={17} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <div>
            <b>Drop your standard operating procedure</b>
            <small>PDF, DOCX or plain text · source stays attached</small>
          </div>
          <em>Drop file</em>
        </div>
        <div className="gx2-cur__dropout">
          <span>
            <Sparkles size={11} strokeWidth={1.9} aria-hidden="true" /> Lesson
            draft built
          </span>
          <span>
            <Check size={11} strokeWidth={2.6} aria-hidden="true" /> Rules and
            steps linked
          </span>
          <span>
            <Users size={11} strokeWidth={1.9} aria-hidden="true" /> Second-person
            review
          </span>
          <span>
            <UserCheck size={11} strokeWidth={1.9} aria-hidden="true" /> Team
            lead publishes
          </span>
        </div>
      </div>
      <div className="gx2-cur__top">
        <div>
          <p className="gx2-viz__k">Attached source</p>
          <div className="gx2-cur__source">
            <span className="gx2-cur__fileicon">
              <FileText size={16} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div>
              <b>DG acceptance standard.pdf</b>
              <small>42 pages · v4.2 · Operations</small>
            </div>
            <span className="gx2-cur__chip">
              <Check size={10} strokeWidth={2.8} aria-hidden="true" /> Linked
            </span>
          </div>
        </div>
        <div className="gx2-cur__steps" aria-label="Publish path">
          <span className="is-done">
            <Check size={10} strokeWidth={2.8} aria-hidden="true" /> Drafted from your source
          </span>
          <span>
            <Users size={11} strokeWidth={1.9} aria-hidden="true" /> Second-person review
          </span>
          <span>
            <UserCheck size={11} strokeWidth={1.9} aria-hidden="true" /> Team lead publishes
          </span>
        </div>
      </div>

      <div className="gx2-cur__tabs" role="tablist" aria-label="Choose a curriculum format">
        {formats.map((format) => {
          const Icon = formatIcons[format.id] ?? Presentation;
          return (
            <button
              key={format.id}
              type="button"
              role="tab"
              aria-selected={format.id === active}
              className={format.id === active ? "is-active" : ""}
              onClick={() => setActive(format.id)}
            >
              <Icon size={14} strokeWidth={1.9} aria-hidden="true" />
              {format.label}
              <em>{format.minutes}</em>
            </button>
          );
        })}
      </div>

      <div className="gx2-cur__body">
        <div className="gx2-cur__preview" role="tabpanel">
          <FormatPreview id={active} />
        </div>
        <aside className="gx2-cur__info">
          <p className="gx2-viz__k">{current.kicker}</p>
          <h3>{current.title}</h3>
          <p>{current.body}</p>
          <ul>
            {current.details.map((detail) => (
              <li key={detail}>
                <Check size={11} strokeWidth={2.8} aria-hidden="true" />
                {detail}
              </li>
            ))}
          </ul>
          <div className="gx2-cur__src">
            <FileText size={12} strokeWidth={1.9} aria-hidden="true" />
            <span>
              Source <b>{current.source}</b>
            </span>
          </div>
        </aside>
      </div>

      <VizFoot>
        <span>
          <ShieldCheck size={12} strokeWidth={1.9} aria-hidden="true" /> Sources stay attached
        </span>
        <span>
          <MonitorPlay size={12} strokeWidth={1.9} aria-hidden="true" /> Live or replay
        </span>
        <span>
          <Users size={12} strokeWidth={1.9} aria-hidden="true" /> 28 learners · one cohort
        </span>
        <span className="gx2-viz__fine">Illustrative view · invented records</span>
      </VizFoot>
    </div>
  );
}

/* ==========================================================================
   Three examples of building in-house on GWG
   ========================================================================== */

function ExampleMock({ item }: { item: SolutionExample }) {
  if (item.visual === "classroom") {
    return (
      <div className="gx2-ex__mock gx2-ex__mock--classroom">
        <div className="gx2-ex__mocknav">
          <span className="is-on">01 Briefing · Video</span>
          <span>02 Drill · GO / STOP</span>
          <span>03 Review · 10 min</span>
          <span>04 Project · Handoff</span>
        </div>
        <div className="gx2-ex__mockmain">
          <div className="gx2-ex__mockvideo">
            <span className="gx2-ex__mockplay">
              <Play size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            </span>
            <b>Accept or stop the consignment</b>
            <small>Scene 02 · captions on</small>
          </div>
          <div className="gx2-ex__mockrow">
            <FileText size={12} strokeWidth={1.9} aria-hidden="true" />
            <span>Source · DG acceptance standard §4.2</span>
            <Check size={11} strokeWidth={2.8} aria-hidden="true" />
          </div>
          <div className="gx2-ex__mockrow">
            <UserCheck size={12} strokeWidth={1.9} aria-hidden="true" />
            <span>Named reviewer · signed 18 Nov</span>
            <BadgeCheck size={12} strokeWidth={1.9} aria-hidden="true" />
          </div>
          <div className="gx2-ex__mockrow is-strong">
            <GraduationCap size={12} strokeWidth={1.9} aria-hidden="true" />
            <span>Published to cohort · 28 learners</span>
            <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }
  if (item.visual === "paths") {
    return (
      <div className="gx2-ex__mock gx2-ex__mock--paths">
        <div className="gx2-ex__plants">
          {["Plant A", "Plant B", "Plant C", "Plant D"].map((plant) => (
            <span key={plant}>
              <Check size={10} strokeWidth={2.8} aria-hidden="true" />
              {plant}
            </span>
          ))}
        </div>
        <div className="gx2-ex__pathcards">
          <div>
            <span>Shared path</span>
            <b>Line leader onboarding</b>
            <small>Fixed start → practice → manager review</small>
            <em className="is-ok">
              <BadgeCheck size={11} strokeWidth={1.9} aria-hidden="true" /> Approved · reused by 4 plants
            </em>
          </div>
          <div>
            <span>Proposed update</span>
            <b>Add the escalation drill</b>
            <small>From pattern review · source attached</small>
            <em>
              <Users size={11} strokeWidth={1.9} aria-hidden="true" /> Awaiting second-person approval
            </em>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="gx2-ex__mock gx2-ex__mock--stack">
      <div className="is-build">
        <span>Built in-house by your teams</span>
        <b>Internal review screen · AI helper · records in your systems</b>
      </div>
      <div className="is-core">
        <span>GWG proof layer</span>
        <b>Classroom · learning engine · work engine · controls</b>
      </div>
      <div className="is-base">
        <span>Systems you already run</span>
        <b>Learning platform · HR · service tools · identity</b>
      </div>
    </div>
  );
}

const exampleShotLabels: Record<SolutionExample["visual"], string> = {
  classroom: "Classroom Studio / Built in-house",
  paths: "Shared library / Four plants",
  stack: "Build on GWG / Platform layers",
};

/** Tabbed showcase of three illustrative companies that build in-house on GWG. */
export function ExamplesShowcase({ examples }: { examples: SolutionExample[] }) {
  const [active, setActive] = useState(examples[0]?.id ?? "");
  const item = examples.find((example) => example.id === active) ?? examples[0];
  if (!item) return null;

  return (
    <div className="gx2-ex">
      <div
        className="gx2-ex__tabs"
        role="tablist"
        aria-label="Examples of companies building in-house on GWG"
      >
        {examples.map((example) => (
          <button
            key={example.id}
            type="button"
            role="tab"
            aria-selected={example.id === item.id}
            className={example.id === item.id ? "is-active" : ""}
            onClick={() => setActive(example.id)}
          >
            <span>
              {example.n} · {example.sector}
            </span>
            <b>{example.title}</b>
            <small>
              {example.company} · {example.size}
            </small>
          </button>
        ))}
      </div>

      <div className="gx2-ex__panel" role="tabpanel">
        <div className="gx2-ex__copy">
          <p className="gx2-ex__kicker">
            {item.n} / {item.company} · illustrative example
          </p>
          <h3>{item.title}</h3>
          <div className="gx2-ex__block">
            <span>The problem</span>
            <p>{item.problem}</p>
          </div>
          <div className="gx2-ex__built">
            <span>Built in-house on GWG</span>
            {item.built.map((step) => (
              <div key={step.n}>
                <i>{step.n}</i>
                <div>
                  <b>{step.title}</b>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="gx2-ex__outcome">
            <BadgeCheck size={15} strokeWidth={1.9} aria-hidden="true" />
            {item.outcome}
          </p>
        </div>

        <div className="gx2-ex__shot">
          <div className="gx2-ex__shotbar">
            <b>GWG</b>
            <span>{exampleShotLabels[item.visual]}</span>
            <em>Illustrative view</em>
          </div>
          <ExampleMock item={item} />
          <div className="gx2-ex__stats">
            {item.stats.map((stat) => (
              <div key={stat.label}>
                <small>{stat.label}</small>
                <b>{stat.value}</b>
                {stat.note ? <span>{stat.note}</span> : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="gx2-ex__foot">
        <div className="gx2-ex__tags">
          {item.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <em>Invented records · not a customer case study</em>
      </div>
    </div>
  );
}

/* ==========================================================================
   Personalized learning at scale
   ========================================================================== */

/** One standard, several routes: each learner gets the next task that fits. */
export function PersonalizedVisual({
  learners,
  note,
}: {
  learners: PersonalizedLearner[];
  note: string;
}) {
  return (
    <div
      className="gx2-viz gx2-scale"
      role="group"
      aria-label="Personalized learning paths example"
    >
      <VizChrome label="Cohort / One standard · individual paths" />
      <div className="gx2-scale__linear">
        <div>
          <p className="gx2-viz__k">Linear course</p>
          <div className="gx2-scale__track">
            <span>Module 01</span>
            <ArrowRight size={11} strokeWidth={2} aria-hidden="true" />
            <span>Module 02</span>
            <ArrowRight size={11} strokeWidth={2} aria-hidden="true" />
            <span>Module 03</span>
            <ArrowRight size={11} strokeWidth={2} aria-hidden="true" />
            <span>Module 04</span>
            <ArrowRight size={11} strokeWidth={2} aria-hidden="true" />
            <span className="is-end">Complete</span>
          </div>
        </div>
        <em>Everyone gets the same sequence</em>
      </div>

      <div className="gx2-scale__table">
        <div className="gx2-scale__head">
          <span>Learner</span>
          <span>Fixed start</span>
          <span>Personal path · next step</span>
          <span>Status</span>
        </div>
        {learners.map((learner) => (
          <div className="gx2-scale__row" key={learner.initials}>
            <span className="gx2-scale__who">
              <i>{learner.initials}</i>
              <span>
                <b>{learner.name}</b>
                <small>{learner.role}</small>
              </span>
            </span>
            <span className="gx2-scale__start">{learner.start}</span>
            <span className="gx2-scale__next">
              <small>Next</small>
              <b>{learner.next}</b>
              <i aria-hidden="true">
                <b style={{ width: `${learner.progress}%` }} />
              </i>
            </span>
            <em className={`gx2-scale__state is-${learner.state}`}>
              {learner.stateLabel}
            </em>
          </div>
        ))}
      </div>

      <div className="gx2-scale__base">
        <span>
          <ShieldCheck size={12} strokeWidth={1.9} aria-hidden="true" /> One written standard
        </span>
        <span>
          <Sparkles size={12} strokeWidth={1.9} aria-hidden="true" /> Help at
          the hard step
        </span>
        <span>
          <Repeat2 size={12} strokeWidth={1.9} aria-hidden="true" /> Private practice stays private
        </span>
        <span>
          <UserCheck size={12} strokeWidth={1.9} aria-hidden="true" /> A named reviewer signs
        </span>
      </div>
      <div className="gx2-scale__note">{note}</div>
    </div>
  );
}

/* ==========================================================================
   Build on GWG — platform layers
   ========================================================================== */

const stackIcons = [Wrench, Layers, Building2];

/** The proof layer that sits on top of the systems a company already runs. */
export function BuildStackVisual({ stack }: { stack: BuildStack }) {
  return (
    <div
      className="gx2-viz gx2-stack"
      role="group"
      aria-label="How GWG sits alongside existing systems"
    >
      <VizChrome label="Build on GWG / Platform layers" />
      <div className="gx2-stack__body">
        {stack.layers.map((layer, index) => {
          const Icon = stackIcons[index] ?? Layers;
          return (
            <div className={`gx2-stack__layer is-${layer.tone}`} key={layer.label}>
              <div className="gx2-stack__label">
                <span>
                  <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <b>{layer.label}</b>
                  <small>{layer.note}</small>
                </div>
              </div>
              <div className="gx2-stack__items">
                {layer.items.map((entry) => (
                  <span key={entry}>{entry}</span>
                ))}
              </div>
            </div>
          );
        })}
        <div className="gx2-stack__arrow" aria-hidden="true">
          <ArrowRight size={12} strokeWidth={2} />
          <span>Built on top · same proof rules</span>
        </div>
      </div>
      <div className="gx2-stack__guarantee">
        <ShieldCheck size={14} strokeWidth={1.9} aria-hidden="true" />
        <span>{stack.guarantee}</span>
      </div>
      <VizFoot>
        <span>Illustrative view</span>
        <span>Existing systems stay in place</span>
        <span className="gx2-viz__fine">No customer data</span>
      </VizFoot>
    </div>
  );
}

/* ==========================================================================
   What's new
   ========================================================================== */

const newsIcons = [Presentation, MonitorPlay, FileText, Repeat2, Wrench, ShieldCheck];

/** Bento grid of the new features available to customers. */
export function NewsGrid({ items }: { items: NewsItem[] }) {
  return (
    <div className="gx2-news">
      {items.map((item, index) => {
        const Icon = newsIcons[index] ?? Sparkles;
        return (
          <article
            className={`gx2-news__card${item.span === "wide" ? " is-wide" : ""}`}
            key={item.title}
            data-reveal
            style={{ transitionDelay: `${index * 45}ms` }}
          >
            <header>
              <span className="gx2-news__tag">{item.tag}</span>
              <em>{item.meta}</em>
            </header>
            {item.span === "wide" ? (
              <div className="gx2-news__strip" aria-hidden="true">
                {curriculumFormats.map((format, stripIndex) => (
                  <span
                    key={format.id}
                    className={stripIndex === 0 ? "is-on" : ""}
                  >
                    {String(stripIndex + 1).padStart(2, "0")} {format.label}
                  </span>
                ))}
              </div>
            ) : null}
            <span className="gx2-news__icon">
              <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        );
      })}
    </div>
  );
}

/* ==========================================================================
   Build on GWG — agents, assistants and tools on a trusted platform
   ========================================================================== */

const agentIcons = [Sparkles, Wrench, Layers];

/** Agents, assistants and tools a company builds on top of the GWG platform. */
export function AgentBuildVisual({ build }: { build: AgentBuild }) {
  return (
    <div
      className="gx2-viz gx2-agents"
      role="group"
      aria-label="Agents and tools built on the GWG platform"
    >
      <VizChrome label="Build on GWG / Agents, tools and proof" />
      <div className="gx2-agents__body">
        <div className="gx2-agents__layers">
          {build.layers.map((layer, index) => {
            const Icon = agentIcons[index] ?? Layers;
            return (
              <div
                className={`gx2-agents__layer is-${layer.tone}`}
                key={layer.label}
              >
                <div className="gx2-agents__label">
                  <span>
                    <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <b>{layer.label}</b>
                    <small>{layer.note}</small>
                  </div>
                </div>
                <div className="gx2-agents__items">
                  {layer.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <aside className="gx2-agents__keep">
          <p className="gx2-viz__k">{build.keep.label}</p>
          <ul>
            {build.keep.items.map((item) => (
              <li key={item}>
                <Check size={12} strokeWidth={2.6} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div className="gx2-agents__skip">
            <Sparkles size={13} strokeWidth={1.9} aria-hidden="true" />
            <span>
              <b>Nothing to build from zero.</b>
              <small>
                The engines, teaching method and proof record come with GWG.
              </small>
            </span>
          </div>
        </aside>
      </div>
      <div className="gx2-agents__rule">
        <ShieldCheck size={14} strokeWidth={1.9} aria-hidden="true" />
        <span>{build.rule}</span>
      </div>
      <VizFoot>
        <span>
          <Sparkles size={12} strokeWidth={1.9} aria-hidden="true" /> Your agents
          and tools
        </span>
        <span>
          <Layers size={12} strokeWidth={1.9} aria-hidden="true" /> Trusted GWG
          foundation
        </span>
        <span>
          <UserCheck size={12} strokeWidth={1.9} aria-hidden="true" /> People
          approve
        </span>
        <span className="gx2-viz__fine">Illustrative view</span>
      </VizFoot>
    </div>
  );
}

/* ==========================================================================
   GWG starter agents and suite upgrades — five named agents on day one
   ========================================================================== */

const starterIcons = [GraduationCap, AudioLines, Target, FileText, Briefcase];

/** Five GWG-branded starter agents plus the suite upgrades from GitHub sources. */
export function StarterSuiteVisual({
  agents,
  upgrades,
  rebuildNote,
}: {
  agents: readonly StarterAgent[];
  upgrades: readonly SuiteUpgrade[];
  rebuildNote: string;
}) {
  return (
    <div
      className="gx2-viz gx2-starter"
      role="group"
      aria-label="Five GWG starter agents with estimated rebuild costs and five suite upgrades"
    >
      <div className="gx2-starter__grid">
        {agents.map((agent, index) => {
          const Icon = starterIcons[index % starterIcons.length];
          return (
            <article className="gx2-starter__card" key={agent.id}>
              <span className="gx2-starter__icon" aria-hidden="true">
                <Icon size={16} strokeWidth={1.8} />
              </span>
              <b>{agent.name}</b>
              <small>{agent.tagline}</small>
              <span
                className="gx2-starter__value"
                title={`Estimated rebuild cost ${agent.buildValue}`}
              >
                {agent.buildValue}
              </span>
            </article>
          );
        })}
      </div>
      <div className="gx2-starter__suite">
        <span className="gx2-starter__suitelabel">Suite upgrades</span>
        <ul>
          {upgrades.map((upgrade) => (
            <li key={upgrade.label}>
              <Check size={11} strokeWidth={2.6} aria-hidden="true" />
              {upgrade.label}
            </li>
          ))}
        </ul>
      </div>
      <p className="gx2-starter__note">
        <ShieldCheck size={12} strokeWidth={1.9} aria-hidden="true" />
        {rebuildNote}
      </p>
    </div>
  );
}

/* ==========================================================================
   Compliance — evidence a reviewer or inspector can follow
   ========================================================================== */

const complianceRows = [
  {
    name: "DG acceptance · Air export",
    standard: "Written standard v4.2 · 12 of 12 criteria",
    state: "Signed",
    tone: "ok",
  },
  {
    name: "Recertification · 24-month cycle",
    standard: "Review date on record · next due 12 Mar",
    state: "On track",
    tone: "ok",
  },
  {
    name: "High-risk control · segregation",
    standard: "Practice open · review booked",
    state: "In review",
    tone: "wait",
  },
];

/** Compliance evidence: one record a reviewer or inspector can follow. */
export function ComplianceVisual({ pack, compact = false }: { pack: string[]; compact?: boolean }) {
  if (compact)
    return (
      <div
        className="gx2-lv-pack"
        role="img"
        aria-label="An evidence pack with a complete checklist, 14 of 14 controls and a 100 percent seal"
      >
        <div className="gx2-lv-pack__doc">
          <header>
            <span className="gx2-lv-pack__seal">
              <ShieldCheck size={17} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <b>Evidence pack</b>
          </header>
          <ul aria-hidden="true">
            {[0, 1, 2, 3, 4].map((row) => (
              <li key={row}>
                <Check size={11} strokeWidth={2.6} />
                <i />
              </li>
            ))}
          </ul>
          <footer>
            <span className="gx2-lv-pack__score">14/14</span>
            <span className="gx2-lv-pack__ring" aria-hidden="true">
              <i>100%</i>
            </span>
          </footer>
        </div>
      </div>
    );
  return (
    <div
      className="gx2-viz gx2-comply"
      role="group"
      aria-label="Compliance evidence example"
    >
      <VizChrome label="Compliance / Evidence you can show" />
      <div className="gx2-comply__body">
        <section className="gx2-comply__left">
          <div className="gx2-comply__score">
            <div>
              <p className="gx2-viz__k">Evidence covered</p>
              <b>14 / 14</b>
              <small>controls with a current record</small>
            </div>
            <div className="gx2-comply__ring" aria-hidden="true">
              <span>100%</span>
            </div>
          </div>
          <div className="gx2-comply__rows">
            {complianceRows.map((row) => (
              <div className="gx2-comply__row" key={row.name}>
                <span className="gx2-comply__dot" aria-hidden="true" />
                <div>
                  <b>{row.name}</b>
                  <small>{row.standard}</small>
                </div>
                <em className={`is-${row.tone}`}>{row.state}</em>
              </div>
            ))}
          </div>
          <p className="gx2-comply__fine">
            Every row links to its standard, its evidence and its reviewer.
          </p>
        </section>
        <aside className="gx2-comply__pack">
          <p className="gx2-viz__k">One record · what a reviewer can see</p>
          <ul>
            {pack.map((item) => (
              <li key={item}>
                <FileCheck2 size={12} strokeWidth={1.9} aria-hidden="true" />
                <span>{item}</span>
                <Check size={11} strokeWidth={2.6} aria-hidden="true" />
              </li>
            ))}
          </ul>
          <div className="gx2-comply__verify">
            <Fingerprint size={16} strokeWidth={1.8} aria-hidden="true" />
            <div>
              <small>Verification ID</small>
              <b>GWG-VR-7F3K-92QM</b>
            </div>
            <BadgeCheck size={16} strokeWidth={1.9} aria-hidden="true" />
          </div>
          <div className="gx2-comply__export">
            <span>Export · JSON · CSV · PDF</span>
            <span>A third party can verify</span>
          </div>
        </aside>
      </div>
      <VizFoot>
        <span>
          <Fingerprint size={12} strokeWidth={1.9} aria-hidden="true" /> Named
          reviewer signed
        </span>
        <span>
          <LockKeyhole size={12} strokeWidth={1.9} aria-hidden="true" /> Company-owned
          record
        </span>
        <span>
          <FileCheck2 size={12} strokeWidth={1.9} aria-hidden="true" /> Standard
          and version linked
        </span>
        <span className="gx2-viz__fine">Illustrative view · invented records</span>
      </VizFoot>
    </div>
  );
}
