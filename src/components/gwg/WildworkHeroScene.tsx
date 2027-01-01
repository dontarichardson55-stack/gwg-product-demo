import { PyxisWorld } from "./PyxisWorld";

/**
 * Header world for Pyxis and the Wild Workers.
 *
 * The old orb ring is retired. The hero now opens on the Starwood: one quiet
 * forest-galaxy clearing that wraps the intro copy, with two detailed
 * treehouses, two Wild Workers, three distant planets fading into the horizon
 * sky, one crescent moon and a few stars. See ForestGalaxyHero.tsx for the
 * scene and PyxisWorld.tsx for the
 * characters.
 */
export function WildworkHeroScene({ variant = "landing" }: { variant?: "landing" | "workers" }) {
  return <PyxisWorld variant={variant} />;
}
