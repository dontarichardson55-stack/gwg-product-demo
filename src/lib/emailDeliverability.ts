/**
 * Email deliverability checks for Pyxis forms and intake.
 *
 * Clean-room adaptation of the workflow used by check-if-email-exists
 * (reacherhq/check-if-email-exists, MIT): syntax check, role-account check,
 * disposable-domain check, then a domain mail-record check before any message
 * is accepted. No code is copied from that project; the original is a Rust
 * service with an HTTP wrapper, while this is a small pure TypeScript helper
 * for the Pyxis demo and intake review screen.
 *
 * This module never touches the network. Callers may pass a mail-record
 * resolver; when none is passed the domain check reports "unknown" instead of
 * guessing.
 */

export type EmailVerdict = "deliverable" | "risky" | "undeliverable" | "unknown";

export type EmailReason =
  | "valid_syntax"
  | "invalid_syntax"
  | "role_account"
  | "disposable_domain"
  | "free_mailbox"
  | "no_mail_records"
  | "mail_records_present"
  | "mail_check_unavailable";

export type EmailCheckResult = {
  input: string;
  normalized: string;
  domain: string | null;
  verdict: EmailVerdict;
  reasons: EmailReason[];
  summary: string;
};

export type MailRecordResolver = (domain: string) => Promise<string[]>;

export type EmailCheckOptions = {
  /** Optional lookup that returns mail exchanger hosts for a domain. */
  resolveMailRecords?: MailRecordResolver;
};

const LOCAL_PART = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i;
const DOMAIN_PART = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;

/** Addresses that belong to a team or mailbox, not one named person. */
const ROLE_LOCAL_PARTS = new Set([
  "admin",
  "administrator",
  "billing",
  "careers",
  "contact",
  "customerservice",
  "hello",
  "help",
  "hr",
  "info",
  "jobs",
  "marketing",
  "noreply",
  "no-reply",
  "office",
  "ops",
  "postmaster",
  "privacy",
  "sales",
  "security",
  "support",
  "team",
  "webmaster",
]);

/** Throwaway inbox domains. Unknown domains still pass to the mail-record check. */
const DISPOSABLE_DOMAINS = new Set([
  "10minutemail.com",
  "guerrillamail.com",
  "maildrop.cc",
  "mailinator.com",
  "sharklasers.com",
  "temp-mail.org",
  "tempmail.com",
  "throwawaymail.com",
  "trashmail.com",
  "yopmail.com",
]);

/** Large consumer mailbox providers: valid, but not proof of a work email. */
const FREE_MAILBOX_DOMAINS = new Set([
  "aol.com",
  "gmail.com",
  "hotmail.com",
  "icloud.com",
  "live.com",
  "mail.com",
  "outlook.com",
  "proton.me",
  "protonmail.com",
  "yahoo.com",
]);

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function splitEmail(raw: string): { local: string; domain: string } | null {
  const value = normalizeEmail(raw);
  if (!value || value.length > 254) return null;
  const at = value.lastIndexOf("@");
  if (at <= 0 || at === value.length - 1) return null;
  const local = value.slice(0, at);
  const domain = value.slice(at + 1);
  if (local.length > 64 || !LOCAL_PART.test(local) || /\.{2,}/.test(local)) return null;
  if (!DOMAIN_PART.test(domain)) return null;
  return { local, domain };
}

export function checkEmailSyntax(raw: string): boolean {
  return splitEmail(raw) !== null;
}

export function isRoleAddress(raw: string): boolean {
  const parts = splitEmail(raw);
  if (!parts) return false;
  const base = parts.local.split("+")[0] ?? parts.local;
  return ROLE_LOCAL_PARTS.has(base);
}

export function isDisposableDomain(domain: string): boolean {
  const value = domain.toLowerCase();
  return DISPOSABLE_DOMAINS.has(value) || value.endsWith(".mailinator.com");
}

export function isFreeMailboxDomain(domain: string): boolean {
  return FREE_MAILBOX_DOMAINS.has(domain.toLowerCase());
}

/**
 * Check one address and return a verdict with plain reasons.
 * Pure and deterministic unless a mail-record resolver is supplied.
 */
export async function checkEmailDeliverability(
  raw: string,
  options: EmailCheckOptions = {},
): Promise<EmailCheckResult> {
  const normalized = normalizeEmail(raw);
  const parts = splitEmail(raw);
  if (!parts) {
    return {
      input: raw,
      normalized,
      domain: null,
      verdict: "undeliverable",
      reasons: ["invalid_syntax"],
      summary: "This address is not correctly formed. Check for a missing @ or a typo in the domain.",
    };
  }
  const { domain } = parts;
  const reasons: EmailReason[] = ["valid_syntax"];
  let verdict: EmailVerdict = "deliverable";

  if (isDisposableDomain(domain)) {
    return {
      input: raw,
      normalized,
      domain,
      verdict: "undeliverable",
      reasons: [...reasons, "disposable_domain"],
      summary: "Throwaway inbox domains are not accepted. Use a work address.",
    };
  }

  if (isRoleAddress(normalized)) {
    reasons.push("role_account");
    verdict = "risky";
  }
  if (isFreeMailboxDomain(domain)) {
    reasons.push("free_mailbox");
    verdict = "risky";
  }

  if (options.resolveMailRecords) {
    let records: string[] = [];
    try {
      records = await options.resolveMailRecords(domain);
    } catch {
      records = [];
    }
    if (records.length > 0) {
      reasons.push("mail_records_present");
    } else {
      reasons.push("no_mail_records");
      verdict = "undeliverable";
      return {
        input: raw,
        normalized,
        domain,
        verdict,
        reasons,
        summary: "The domain has no mail records, so mail cannot be delivered there.",
      };
    }
  } else {
    reasons.push("mail_check_unavailable");
    if (verdict === "deliverable") verdict = "unknown";
  }

  const summary =
    verdict === "deliverable"
      ? "The address is well formed and the domain accepts mail."
      : verdict === "risky"
        ? "The address is well formed, but a role or personal mailbox may not identify one person at a company."
        : "The address is well formed. The domain mail check was skipped, so delivery is not confirmed.";
  return { input: raw, normalized, domain, verdict, reasons, summary };
}

/** "risky" / "undeliverable" / "unknown" — useful for form state. */
export function isDeliverable(result: EmailCheckResult): boolean {
  return result.verdict === "deliverable";
}
