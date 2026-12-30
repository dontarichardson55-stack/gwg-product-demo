import type { CSSProperties } from "react";
import { BadgeCheck, ShieldCheck, Sparkles } from "lucide-react";
import { ProofCrewCharacter, type WildworkerName } from "./proofCrew";
import {
  BUILD_GUIDES,
  COMPLIANCE_GUIDES,
  wildworkerMeta,
  wildworkerPalette,
  type GuideLine,
} from "../../data/landingGuides";

/** A small character portrait on its realm or suite color. Decorative beside text. */
export function WorkerPuck({
  id,
  size = 46,
  className,
}: {
  id: WildworkerName;
  size?: number;
  className?: string;
}) {
  const palette = wildworkerPalette(id);
  return (
    <span
      className={`gx2-puck${className ? ` ${className}` : ""}`}
      style={
        {
          "--puck-size": `${size + 2}px`,
          "--puck-sky1": palette.sky1,
          "--puck-sky2": palette.sky2,
          "--puck-accent": palette.accent,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <ProofCrewCharacter name={id} size={size} decorative />
    </span>
  );
}

/**
 * Build guides — Companion, Forge, Steward and Bridge walk a visitor through
 * the four build steps (pick a foundation, add sources and tools, experts
 * approve, release and record). Each card names the worker and shows its face.
 */
export function BuildGuides() {
  return (
    <div className="gx2-guides gx2-guides--build" role="group" aria-label="Wildworkers who guide your build">
      <p className="gx2-guides__label">
        <Sparkles size={14} strokeWidth={2} aria-hidden="true" />
        Build guides
      </p>
      <ol className="gx2-guides__grid">
        {BUILD_GUIDES.map((guide) => {
          const meta = wildworkerMeta(guide.worker);
          return (
            <li key={guide.n} className="gx2-guide" title={`Step ${guide.n}: ${guide.step}`}>
              <div className="gx2-guide__top">
                <WorkerPuck id={guide.worker} size={44} />
                <div className="gx2-guide__id">
                  <small data-step={guide.n}>{guide.step}</small>
                  <b>{meta.name}</b>
                </div>
              </div>
              <p className="gx2-guide__line">“{guide.line}”</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * Compliance guides — Steward explains the controls record and Verifier holds
 * the two-person sign-off. Short lines replace a long paragraph.
 */
export function ComplianceGuides() {
  return (
    <div className="gx2-guides gx2-guides--compliance" role="group" aria-label="Wildworkers who guide compliance">
      <p className="gx2-guides__label">
        <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
        Compliance guides
      </p>
      <ul className="gx2-guides__pairs">
        {COMPLIANCE_GUIDES.map((guide) => {
          const meta = wildworkerMeta(guide.worker);
          return (
            <li key={guide.worker} className="gx2-cguide">
              <WorkerPuck id={guide.worker} size={44} />
              <div>
                <p className="gx2-cguide__line">“{guide.line}”</p>
                <small>
                  <span>{meta.name}</span>
                </small>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Compact character guide beside a section heading (demo form, guest preview). */
export function SectionGuide({ worker, line }: GuideLine) {
  const meta = wildworkerMeta(worker);
  return (
    <div className="gx2-sguide">
      <WorkerPuck id={worker} size={52} />
      <div className="gx2-sguide__copy">
        <p className="gx2-sguide__line">“{line}”</p>
        <small>
          <BadgeCheck size={12} strokeWidth={2} aria-hidden="true" />
          {meta.name}
        </small>
      </div>
    </div>
  );
}
