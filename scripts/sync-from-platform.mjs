/**
 * Refresh the demo's copies of the files it shares with the platform.
 *
 * The demo keeps its own landing page (GwgLanding.tsx) because its CTAs point at
 * the sample routes, but it shares the landing design system with the platform.
 * When those change at the repo root, run `npm run sync` inside demo/ and
 * rebuild. The landing data and visuals are not copied: both landings import
 * src/data/gwgLandingData.ts and src/components/gwg/LandingVisuals.tsx
 * directly. Auth/Convex are the intentional differences in
 * src/hooks/use-auth.ts, and the demo's src/lib/accessLinks.ts overrides the
 * signed-out CTA destination. This script never touches those files.
 */
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const demoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const platformRoot = resolve(demoRoot, "..");

const shared = [
  "src/gwg-landing.css",
  "src/gwg-next.css",
  "src/index.css",
  "src/components/ui/button.tsx",
  "src/components/ui/badge.tsx",
  "src/components/gwg/bits.tsx",
  "src/lib/utils.ts",
  "src/lib/guestTours.ts",
  "src/assets/logo.svg",
  "src/gwg-starwood.css",
  "src/components/gwg/StarwoodGuides.tsx",
  "src/components/gwg/StarwoodGuideDock.css",
  "src/components/gwg/StarwoodGuideRail.css",
  "src/components/gwg/StarwoodSky.tsx",
  "src/data/starwoodGuides.ts",
];

for (const file of shared) {
  const from = resolve(platformRoot, file);
  const to = resolve(demoRoot, file);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  console.log(`synced ${file}`);
}
