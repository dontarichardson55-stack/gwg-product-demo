import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

/**
 * Demo-site request form. The Worker stores the request in D1; this page has
 * no platform account and no learner data. A Pyxis lead replies to the work email.
 */
function friendlyRequestError(cause: unknown): string {
  if (cause instanceof TypeError) return "The request could not be sent. Check your connection and try again.";
  if (cause instanceof Error) return cause.message;
  return "The request could not be sent.";
}

export default function DemoRequestForm() {
  const [orgLabel, setOrgLabel] = useState("");
  const [email, setEmail] = useState("");
  const [roleFamily, setRoleFamily] = useState("");
  const [seats, setSeats] = useState("25");
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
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
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "The request could not be sent.");
      }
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
        <h3>Request received.</h3>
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
