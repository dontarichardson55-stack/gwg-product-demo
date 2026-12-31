import type { CSSProperties } from "react";
import { PyxisPortrait } from "./PyxisPortraits";
import { wildworkerPalette } from "../../data/landingGuides";
import type { WildworkerName } from "./proofCrew";

/**
 * A Wild Worker face in the clean banner style: the portrait sits in a soft
 * sky disc with the worker's own palette. Used by the cast strip and by the
 * small faces in the short landing's stack band.
 */
export function CleanFace({
  id,
  size = 72,
  className,
}: {
  id: WildworkerName;
  size?: number;
  className?: string;
}) {
  const palette = wildworkerPalette(id);
  return (
    <span
      className={`px-face${className ? ` ${className}` : ""}`}
      style={
        {
          "--face-size": `${size}px`,
          "--face-1": palette.sky1,
          "--face-2": palette.sky2,
          "--face-accent": palette.accent,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <PyxisPortrait name={id} size={Math.round(size * 0.94)} decorative />
    </span>
  );
}
