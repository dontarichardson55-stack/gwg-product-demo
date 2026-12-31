import { BadgeCheck, LockKeyhole, ShieldCheck } from "lucide-react";
import "../../gwg-world.css";
import { PyxisPortrait } from "./PyxisPortraits";
import { SECURITY_WATCH, wildworkerMeta, wildworkerPalette } from "../../data/landingGuides";
import type { CSSProperties } from "react";

const CHIP_ICONS = [ShieldCheck, LockKeyhole, BadgeCheck] as const;

/**
 * Small landing section for Sentinel, the security watcher.
 *
 * Sentinel stays on watch so every Wild Worker keeps to its task and company
 * information stays protected. A named person still reviews anything unusual.
 * The portrait sits clean on a soft wash, in step with the rest of the story.
 */
export function SecurityWatch() {
  const watch = SECURITY_WATCH;
  const meta = wildworkerMeta(watch.worker);
  const palette = wildworkerPalette(watch.worker);
  return (
    <section
      id="security"
      className="px-band px-security"
      aria-labelledby="gx2-security-title"
      data-reveal
    >
      <div className="px-shell">
        <div className="px-security__panel gx2-security__panel">
          <div className="px-security__copy">
            <p className="px-kicker">{watch.eyebrow}</p>
            <h2 id="gx2-security-title" className="px-h2">
              {watch.title} <span>{watch.titleAccent}</span>
            </h2>
            <p className="px-lead">{watch.line}</p>
            <ul className="px-security__chips" aria-label="How Sentinel keeps watch">
              {watch.chips.map((chip, index) => {
                const Icon = CHIP_ICONS[index] ?? ShieldCheck;
                return (
                  <li key={chip}>
                    <Icon size={15} strokeWidth={2} aria-hidden="true" />
                    {chip}
                  </li>
                );
              })}
            </ul>
          </div>
          <div
            className="px-security__art"
            role="img"
            aria-label={`${meta.name}, ${meta.role.toLowerCase()}, stands on watch beside a lantern and an on-task checklist.`}
            style={
              {
                "--face-1": palette.sky1,
                "--face-2": palette.sky2,
                "--face-accent": palette.accent,
              } as CSSProperties
            }
          >
            <span className="px-security__glow" aria-hidden="true" />
            <span className="px-security__ring" aria-hidden="true" />
            <span className="px-security__portrait" aria-hidden="true">
              <PyxisPortrait name={watch.worker} size={168} decorative />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
