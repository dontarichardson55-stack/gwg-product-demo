import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

/**
 * Demo request form for the public landing page.
 *
 * It posts to the demo Worker's /api/demo-request endpoint, which stores the
 * request in D1 so a Pyxis lead can reply. No learner data is collected and no
 * platform account is created. On a static preview without the Worker the form
 * shows the server's error instead of pretending the request was sent.
 */
function friendlyRequestError(cause: unknown): string {
  if (cause instanceof TypeError) return "The request could not be sent. Check your connection and try again.";
  if (cause instanceof Error) return cause.message;
  return "The request could not be sent.";
}

export default function LandingDemoForm() {
  const [orgLabel, setOrgLabel] = useState("");
  const [email, setEmail] = useState("");
  const [roleFamily, setRoleFamily] = useState("");
  const [seats, setSeats] = useState("25");
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [duplicate, setDuplicate] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          orgLabel,
          email,
          roleFamily,
          seats: Number(seats),
          ...(problem.trim() ? { problem: problem.trim() } : {}),
        }),
      });
      const body = (await response.json().catch(() => null)) as { error?: string; duplicate?: boolean } | null;
      if (!response.ok) {
        throw new Error(body?.error ?? "The request could not be sent.");
      }
      setDuplicate(Boolean(body?.duplicate));
      setDone(true);
    } catch (cause) {
      setError(friendlyRequestError(cause));
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="gx2-demo__success" role="status" aria-live="polite">
        <span className="gx2-demo__check" aria-hidden="true">
          <Check size={18} strokeWidth={2.4} />
        </span>
        <h3>{duplicate ? "This request is already on file." : "Request received."}</h3>
        <p>
          We will reply to <b>{email}</b> to arrange a working session around <b>{roleFamily}</b>.
        </p>
        <p className="gx2-demo__fine">No learner data was collected.</p>
      </div>
    );
  }

  return (
    <form className="gx2-demo__form" onSubmit={handleSubmit} aria-busy={busy}>
      <div className="gx2-demo__row">
        <label htmlFor="demo-email">
          Work email
          <input
            id="demo-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Your work email"
          />
        </label>
        <label htmlFor="demo-org">
          Company
          <input
            id="demo-org"
            name="organization"
            autoComplete="organization"
            required
            maxLength={120}
            value={orgLabel}
            onChange={(event) => setOrgLabel(event.target.value)}
            placeholder="Your company"
          />
        </label>
      </div>
      <div className="gx2-demo__row">
        <label htmlFor="demo-role">
          Role family
          <input
            id="demo-role"
            name="roleFamily"
            required
            maxLength={120}
            value={roleFamily}
            onChange={(event) => setRoleFamily(event.target.value)}
            placeholder="e.g. Accounts payable"
          />
        </label>
        <label htmlFor="demo-seats">
          Team size
          <input
            id="demo-seats"
            name="seats"
            type="number"
            inputMode="numeric"
            min={1}
            max={10000}
            step={1}
            required
            value={seats}
            onChange={(event) => setSeats(event.target.value)}
          />
        </label>
      </div>
      <label htmlFor="demo-problem">
        Where is proficiency hard to prove? <span className="gx2-demo__optional">(optional)</span>
        <textarea
          id="demo-problem"
          name="problem"
          rows={3}
          maxLength={600}
          value={problem}
          onChange={(event) => setProblem(event.target.value)}
          placeholder="The task, step or standard that keeps failing."
        />
      </label>

      {error ? (
        <p className="gx2-demo__error" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" className="gx2-btn gx2-btn--signal gx2-demo__submit" disabled={busy}>
        {busy ? (
          <>
            <Loader2 size={15} className="gx2-demo__spin" aria-hidden="true" />
            Sending request…
          </>
        ) : (
          <>
            Request a demo
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </>
        )}
      </button>
      <p className="gx2-demo__fine">We use this only to reply.</p>
    </form>
  );
}
