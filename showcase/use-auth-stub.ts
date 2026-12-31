/**
 * Signed-out session for the public showcase landing pages.
 *
 * The platform hook reads the signed-in user through Convex. The public demo
 * has no account backend, so every visitor sees the signed-out public page.
 */

export type PublicSession =
  | { status: "loading" }
  | { status: "signed_in" }
  | { status: "signed_out" }
  | { status: "unavailable" };

export function usePublicSession(): PublicSession {
  return { status: "signed_out" };
}
