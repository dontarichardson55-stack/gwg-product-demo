import { PyxisWorld } from "./PyxisWorld";

/**
 * Header world banner for Pyxis and the Wild Workers.
 *
 * The old orb ring is retired. The hero now opens on the Wild World: one wide
 * forest wilderness with a city of treehouses and a few Wild Workers acting
 * out their jobs at different sizes. See PyxisWorld.tsx for the scene and the
 * characters.
 */
export function WildworkHeroScene({ variant = "landing" }: { variant?: "landing" | "workers" }) {
  return <PyxisWorld variant={variant} />;
}
