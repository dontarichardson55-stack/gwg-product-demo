export type ShowcaseView = { view: string; [key: string]: string };

export const WORKSPACE_PAGES: readonly (readonly [string, string, string, string])[];
export const BACKEND_PAGES: readonly (readonly [string, string])[];
export const OWNER_TABS: readonly [
  "overview",
  "companies",
  "admissions",
  "billing",
  "bots",
  "services",
  "staff",
  "approvals",
  "audit",
  "config",
];

/** Map any app path to its showcase view parts (view plus path, tab or page). */
export function showcaseViewFor(pathname: string, searchParams: URLSearchParams): ShowcaseView;

/** The showcase query string for a path, for example `?view=owner&tab=billing`. */
export function showcaseQueryFor(pathname: string, searchParams: URLSearchParams): string;
