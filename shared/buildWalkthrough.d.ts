export type WalkthroughTrack = { id: string; label: string; summary: string };
export type WalkthroughStep = { n: string; title: string; detail: string; gate: string };
export type WalkthroughStat = { label: string; value: string; note: string };
export type WalkthroughBuild = {
  id: string;
  title: string;
  summary: string;
  meta: string;
  gate: string;
  view: string;
};
export type WalkthroughRelease = { n: string; label: string; detail: string };

export type WalkthroughPayload = {
  demo: boolean;
  service: string;
  version: string;
  title: string;
  subtitle: string;
  notice: string;
  track: string;
  trackLabel: string;
  trackSummary: string;
  tracks: WalkthroughTrack[];
  steps: WalkthroughStep[];
  stats: WalkthroughStat[];
  builds: WalkthroughBuild[];
  release: WalkthroughRelease[];
  limits: string[];
};

export const WALKTHROUGH_TRACK_IDS: string[];

/** Return the curated walkthrough payload for a track. Unknown tracks fall back to overview. */
export function walkthroughPayload(trackId: string): WalkthroughPayload;
