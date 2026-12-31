export type ShowcaseView = { view: string; [key: string]: string };

export const WORKSPACE_PAGES: readonly (readonly [string, string, string, string])[];

/** Map any app path to its showcase view parts (view plus path, tab or page). */
export function showcaseViewFor(pathname: string): ShowcaseView;

/** The showcase query string for a path, for example `?view=workspace&path=%2Fclassroom`. */
export function showcaseQueryFor(pathname: string): string;
