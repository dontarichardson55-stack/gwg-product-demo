import { useState } from "react";
import { Check, Send, ShieldCheck, Sparkles } from "lucide-react";
import { ProofCrewCharacter, PROOF_CREW, type ProofCrewName } from "../../components/gwg/proofCrew";
import { WORKER_REALMS } from "../../data/workerWorlds";
import {
  PERSONAL_WORKER_CHARACTERS,
  WORKER_NAME_LIMITS,
  validateWorkerCharacter,
  validateWorkerName,
} from "../../convex/workerPersonalizationPolicy";

type ProposalStatus = "pending" | "approved" | "declined";

type Proposal = {
  id: string;
  workerName: string;
  character: ProofCrewName;
  realmName: string;
  purpose: string;
  workflow: string;
  proof?: string;
  requestedBy: string;
  status: ProposalStatus;
  decisionNote?: string;
};

const SEED_PROPOSALS: Proposal[] = [
  {
    id: "prop-1",
    workerName: "Tide Teller",
    character: "tally",
    realmName: "Tidewater Ledger",
    purpose: "Counts daily handover delays and names the one step that caused each wait.",
    workflow:
      "1. Read the day's handoff notes.\n2. Mark every wait with its cause.\n3. Draft a short brief for the team lead. A named lead approves it.",
    proof: "A dated wait report linked to the written handover standard.",
    requestedBy: "A. Rivera · Operations",
    status: "pending",
  },
  {
    id: "prop-2",
    workerName: "Shift Bridge",
    character: "handy",
    realmName: "Relay Ridge",
    purpose: "Moves open work items between shifts and confirms each handoff.",
    workflow: "Receive the item, name the next owner, confirm the handoff, record the time.",
    requestedBy: "J. Chen · Production",
    status: "approved",
    decisionNote: "Approved by company admin. Added to the company build queue.",
  },
];

/** Steps: anyone proposes a new role, the company admin reviews it, and the company builds it. */
export function WorkerProposalFlow() {
  const [proposals, setProposals] = useState<Proposal[]>(SEED_PROPOSALS);
  const [propName, setPropName] = useState("");
  const [propCharacter, setPropCharacter] = useState<ProofCrewName>("tally");
  const [propRealm, setPropRealm] = useState(WORKER_REALMS[0].realmSlug);
  const [propRealmName, setPropRealmName] = useState("");
  const [propPurpose, setPropPurpose] = useState("");
  const [propWorkflow, setPropWorkflow] = useState("");
  const [propProof, setPropProof] = useState("");
  const [propError, setPropError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});

  const pending = proposals.filter((row) => row.status === "pending");
  const approved = proposals.filter((row) => row.status === "approved");
  const decided = proposals.filter((row) => row.status === "declined");

  const submitProposal = () => {
    setPropError(null);
    setSuccess(null);
    const checkedName = validateWorkerName(propName);
    if (!checkedName.ok) return setPropError(checkedName.message);
    const checkedLook = validateWorkerCharacter(propCharacter);
    if (!checkedLook.ok) return setPropError(checkedLook.message);
    const selectedRealm = WORKER_REALMS.find((realm) => realm.realmSlug === propRealm);
    const realmName = selectedRealm ? selectedRealm.realm : propRealmName.trim();
    if (realmName.length < 2) return setPropError("Give the new realm a name.");
    if (propPurpose.trim().length < 10) return setPropError("Describe the new job in 10 to 400 characters.");
    if (propWorkflow.trim().length < 20) return setPropError("Describe the workflow in 20 to 1,200 characters.");
    if (proposals.some((row) => row.workerName.toLowerCase() === checkedName.value.toLowerCase() && row.status !== "declined")) {
      return setPropError("That worker name is already on file. Choose another name.");
    }
    const next: Proposal = {
      id: `prop-${Date.now()}`,
      workerName: checkedName.value,
      character: checkedLook.value,
      realmName,
      purpose: propPurpose.trim(),
      workflow: propWorkflow.trim(),
      ...(propProof.trim() ? { proof: propProof.trim() } : {}),
      requestedBy: "You",
      status: "pending",
    };
    setProposals((rows) => [next, ...rows]);
    setPropName("");
    setPropPurpose("");
    setPropWorkflow("");
    setPropProof("");
    setPropRealmName("");
    setPropRealm(WORKER_REALMS[0].realmSlug);
    setSuccess(`${next.workerName} was sent to your company admin for review.`);
  };

  const decide = (proposalId: string, approve: boolean) => {
    const note = (notes[proposalId] ?? "").trim();
    setProposals((rows) =>
      rows.map((row) =>
        row.id === proposalId
          ? {
              ...row,
              status: approve ? "approved" : "declined",
              decisionNote:
                note ||
                (approve
                  ? "Approved by company admin. Added to the company build queue."
                  : "Declined by company admin."),
            }
          : row,
      ),
    );
  };

  return (
    <div className="fw-world__split fw-world__split--wide">
      <section className="fw-world__panel" aria-labelledby="fw-propose-title">
        <p className="fw-world__kicker">Step 03 · Anyone can propose a new role</p>
        <h3 id="fw-propose-title" className="fw-world__h3">Propose a worker with a brand-new job</h3>
        <p className="fw-world__cardcopy">
          The ten realm workers are the Pyxis foundation. Want a worker for a brand-new role? Anyone can propose
          one. Your company admin reviews and approves it. Your team then builds the worker on the Pyxis
          foundation inside your security rules, or plugs in an agent or bot built in another app.
        </p>
        <div className="fw-world__formgrid">
          <div className="fw-world__field">
            <label htmlFor="fw-prop-name">Worker name</label>
            <input
              id="fw-prop-name"
              value={propName}
              onChange={(event) => setPropName(event.target.value)}
              maxLength={WORKER_NAME_LIMITS.max + 8}
              placeholder="e.g. Tide Teller"
            />
          </div>
          <div className="fw-world__field">
            <label htmlFor="fw-prop-realm">Starting realm</label>
            <select id="fw-prop-realm" value={propRealm} onChange={(event) => setPropRealm(event.target.value)}>
              {WORKER_REALMS.map((realm) => (
                <option key={realm.realmSlug} value={realm.realmSlug}>{realm.realm}</option>
              ))}
              <option value="new">A new realm</option>
            </select>
          </div>
        </div>
        {propRealm === "new" ? (
          <div className="fw-world__field">
            <label htmlFor="fw-prop-realm-name">New realm name</label>
            <input
              id="fw-prop-realm-name"
              value={propRealmName}
              onChange={(event) => setPropRealmName(event.target.value)}
              maxLength={60}
              placeholder="e.g. Tidewater Ledger"
            />
          </div>
        ) : null}
        <div className="fw-world__field">
          <span>Starting look</span>
          <div className="fw-world__looks fw-world__looks--compact" role="radiogroup" aria-label="Starting look">
            {PERSONAL_WORKER_CHARACTERS.map((id) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={propCharacter === id}
                aria-label={PROOF_CREW[id].name}
                className={`fw-world__look ${propCharacter === id ? "is-active" : ""}`}
                onClick={() => setPropCharacter(id)}
              >
                <ProofCrewCharacter name={id} size={30} decorative />
                <small>{PROOF_CREW[id].name}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="fw-world__field">
          <label htmlFor="fw-prop-purpose">The new job (10–400 characters)</label>
          <textarea
            id="fw-prop-purpose"
            rows={2}
            value={propPurpose}
            onChange={(event) => setPropPurpose(event.target.value)}
            maxLength={400}
            placeholder="What does this worker do, and for whom?"
          />
        </div>
        <div className="fw-world__field">
          <label htmlFor="fw-prop-workflow">Workflow (20–1,200 characters)</label>
          <textarea
            id="fw-prop-workflow"
            rows={3}
            value={propWorkflow}
            onChange={(event) => setPropWorkflow(event.target.value)}
            maxLength={1200}
            placeholder="Step by step: what it reads, what it drafts, and who approves."
          />
        </div>
        <div className="fw-world__field">
          <label htmlFor="fw-prop-proof">Proof it should produce (optional)</label>
          <input
            id="fw-prop-proof"
            value={propProof}
            onChange={(event) => setPropProof(event.target.value)}
            maxLength={300}
            placeholder="e.g. A dated wait report linked to the written standard."
          />
        </div>
        {propError ? <p className="fw-world__error" role="alert">{propError}</p> : null}
        {success ? <p className="fw-world__success" role="status">{success}</p> : null}
        <button type="button" className="fw-button fw-button--solid" onClick={submitProposal}>
          <Send /> Send to my company admin
        </button>
        <p className="fw-world__note">
          <ShieldCheck /> In the signed-in platform, proposals are saved privately for your company. A company
          admin approves or declines. Approved ideas join your company build queue; your team builds on the
          foundation or connects an external bot inside the platform security rules.
        </p>
      </section>

      <section className="fw-world__panel fw-world__panel--dark" aria-labelledby="fw-admin-title">
        <p className="fw-world__kicker fw-world__kicker--gold">Company admin review</p>
        <h3 id="fw-admin-title" className="fw-world__h3">Admin review · new worker ideas</h3>
        <p className="fw-world__cardcopy">
          Only company admins see this list. Approving an idea adds it to your company build queue. Your team
          builds the worker on the foundation inside your security rules, or plugs in an agent or bot built in
          another app.
        </p>

        <div className="fw-world__queue">
          <h4>Pending review ({pending.length})</h4>
          {pending.length === 0 ? (
            <p className="fw-world__empty">No ideas are waiting for approval.</p>
          ) : (
            pending.map((proposal) => (
              <article key={proposal.id} className="fw-world__proposal">
                <div className="fw-world__proposal-head">
                  <span className="fw-world__twin-art">
                    <ProofCrewCharacter name={proposal.character} size={34} />
                  </span>
                  <div>
                    <b>{proposal.workerName}</b>
                    <small>{proposal.realmName} · from {PROOF_CREW[proposal.character].name} · {proposal.requestedBy}</small>
                  </div>
                  <span className="fw-pill fw-pill--gold">Pending</span>
                </div>
                <p><b>Job:</b> {proposal.purpose}</p>
                <p className="fw-world__preline"><b>Workflow:</b> {proposal.workflow}</p>
                {proposal.proof ? <p><b>Proof:</b> {proposal.proof}</p> : null}
                <input
                  aria-label={`Decision note for ${proposal.workerName}`}
                  placeholder="Optional note for the requester"
                  value={notes[proposal.id] ?? ""}
                  onChange={(event) => setNotes((rows) => ({ ...rows, [proposal.id]: event.target.value }))}
                  maxLength={300}
                />
                <div className="fw-world__twin-actions">
                  <button type="button" className="fw-button fw-button--gold" onClick={() => decide(proposal.id, true)}>
                    <Check /> Approve
                  </button>
                  <button type="button" className="fw-button fw-button--ghost" onClick={() => decide(proposal.id, false)}>
                    Decline
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        <div className="fw-world__queue">
          <h4>Company build queue · approved by company admin ({approved.length})</h4>
          {approved.length === 0 ? (
            <p className="fw-world__empty">Approved ideas appear here for your team to build on the Pyxis foundation or connect as an external bot.</p>
          ) : (
            approved.map((proposal) => (
              <article key={proposal.id} className="fw-world__queue-row">
                <ProofCrewCharacter name={proposal.character} size={30} decorative />
                <div>
                  <b>{proposal.workerName}</b>
                  <small>{proposal.realmName} · {proposal.decisionNote ?? "Approved by company admin."}</small>
                </div>
                <span className="fw-pill fw-pill--teal">Company builds</span>
              </article>
            ))
          )}
        </div>

        {decided.length > 0 ? (
          <div className="fw-world__queue">
            <h4>Declined ({decided.length})</h4>
            {decided.map((proposal) => (
              <article key={proposal.id} className="fw-world__queue-row fw-world__queue-row--muted">
                <ProofCrewCharacter name={proposal.character} size={26} decorative />
                <div>
                  <b>{proposal.workerName}</b>
                  <small>{proposal.decisionNote ?? "Declined by company admin."}</small>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        <p className="fw-world__note">
          <Sparkles /> The same flow exists in the platform: employees propose, a company admin approves or
          declines, and approved ideas join your company build queue. Your team builds on the foundation or
          plugs in an agent or bot built in another app. This demo keeps decisions in this browser tab only.
        </p>
      </section>
    </div>
  );
}
