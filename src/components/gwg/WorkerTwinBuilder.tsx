import { useState } from "react";
import { AudioLines, Check, Lock, Plus, Trash2 } from "lucide-react";
import { ProofCrewCharacter, PROOF_CREW, type ProofCrewName } from "../../components/gwg/proofCrew";
import {
  PERSONAL_WORKER_CHARACTERS,
  WORKER_FOUNDATIONS,
  WORKER_NAME_LIMITS,
  findFoundation,
  validateWorkerCharacter,
  validateWorkerName,
} from "../../convex/workerPersonalizationPolicy";
import {
  DEFAULT_WORKER_VOICE,
  WORKER_VOICES,
  findWorkerVoice,
  validateWorkerVoice,
  type WorkerVoiceId,
} from "../../convex/workerVoicePolicy";

export type Twin = {
  id: string;
  name: string;
  character: ProofCrewName;
  foundationKey: string;
  voice: WorkerVoiceId;
};

const SEED_TWINS: Twin[] = [
  { id: "twin-1", name: "Bright Guide", character: "dub", foundationKey: "learning-tutor", voice: "clear" },
  { id: "twin-2", name: "Pipeline Pal", character: "coach", foundationKey: "sales-pitch", voice: "warm" },
];

export function voiceProfileLabel(id: string): string {
  return findWorkerVoice(id)?.label ?? "Clear";
}

/** Step 01 of the demo tab: name a Wildwork worker and see the fixed department foundation. */
export function WorkerTwinBuilder() {
  const [twins, setTwins] = useState<Twin[]>(SEED_TWINS);
  const [foundationKey, setFoundationKey] = useState<string>(WORKER_FOUNDATIONS[0].key);
  const [name, setName] = useState("");
  const [character, setCharacter] = useState<ProofCrewName>(WORKER_FOUNDATIONS[0].defaultCharacter);
  const [voice, setVoice] = useState<WorkerVoiceId>(DEFAULT_WORKER_VOICE);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editCharacter, setEditCharacter] = useState<ProofCrewName>("dub");
  const [editVoice, setEditVoice] = useState<WorkerVoiceId>(DEFAULT_WORKER_VOICE);
  const [message, setMessage] = useState<string | null>(null);

  const foundation = findFoundation(foundationKey) ?? WORKER_FOUNDATIONS[0];
  const nameCheck = name.trim().length > 0 ? validateWorkerName(name) : null;
  const editNameCheck = editName.trim().length > 0 ? validateWorkerName(editName) : null;

  const pickFoundation = (key: string) => {
    const next = findFoundation(key);
    if (!next) return;
    setFoundationKey(next.key);
    setCharacter(next.defaultCharacter);
  };

  const saveTwin = () => {
    const checkedName = validateWorkerName(name);
    if (!checkedName.ok) return setMessage(checkedName.message);
    const checkedLook = validateWorkerCharacter(character);
    if (!checkedLook.ok) return setMessage(checkedLook.message);
    const checkedVoice = validateWorkerVoice(voice);
    if (!checkedVoice.ok) return setMessage(checkedVoice.message);
    if (twins.some((twin) => twin.name.toLowerCase() === checkedName.value.toLowerCase())) {
      return setMessage("You already have a Wildwork worker with that name. Choose another name.");
    }
    const twin: Twin = {
      id: `twin-${Date.now()}`,
      name: checkedName.value,
      character: checkedLook.value,
      foundationKey: foundation.key,
      voice: checkedVoice.value,
    };
    setTwins((rows) => [twin, ...rows]);
    setName("");
    setMessage(`${twin.name} is ready. Its name, look and voice are yours; the ${foundation.label} foundation stays fixed.`);
  };

  const beginEdit = (twin: Twin) => {
    setEditingId(twin.id);
    setEditName(twin.name);
    setEditCharacter(twin.character);
    setEditVoice(twin.voice);
    setMessage(null);
  };

  const saveEdit = (twinId: string) => {
    const checkedName = validateWorkerName(editName);
    if (!checkedName.ok) return setMessage(checkedName.message);
    if (twins.some((twin) => twin.id !== twinId && twin.name.toLowerCase() === checkedName.value.toLowerCase())) {
      return setMessage("You already have a Wildwork worker with that name.");
    }
    setTwins((rows) =>
      rows.map((twin) =>
        twin.id === twinId ? { ...twin, name: checkedName.value, character: editCharacter, voice: editVoice } : twin,
      ),
    );
    setEditingId(null);
    setMessage("Saved. Only the name, look and voice changed. The foundation did not change.");
  };

  const removeTwin = (twinId: string) => {
    setTwins((rows) => rows.filter((twin) => twin.id !== twinId));
    if (editingId === twinId) setEditingId(null);
  };

  return (
    <div className="fw-world__split fw-world__split--wide">
      <section className="fw-world__panel" aria-labelledby="fw-add-twin-title">
        <p className="fw-world__kicker">Step 01 · My Workers</p>
        <h3 id="fw-add-twin-title" className="fw-world__h3">Name your Wildwork worker, choose its look and voice</h3>
        <p className="fw-world__cardcopy">
          Start with one of the ten GWG department foundations. You can change the name, the character and the
          voice at any time. The job, workflow, abilities, tools, routines and learning standard never change.
        </p>

        <div className="fw-world__field">
          <span>Foundation (fixed)</span>
          <div className="fw-world__chips" role="radiogroup" aria-label="Choose a GWG foundation">
            {WORKER_FOUNDATIONS.map((row) => (
              <button
                key={row.key}
                type="button"
                role="radio"
                aria-checked={row.key === foundation.key}
                className={`fw-chip ${row.key === foundation.key ? "is-active" : ""}`}
                onClick={() => pickFoundation(row.key)}
              >
                <ProofCrewCharacter name={row.defaultCharacter} size={20} decorative />
                {row.label}
              </button>
            ))}
          </div>
        </div>

        <div className="fw-world__fixed">
          <b>{foundation.label} · {foundation.focus} · fixed</b>
          <p>{foundation.function}</p>
          <small>
            Workflow: {foundation.workflow.join(" → ")} · Tools: {foundation.tools.join(", ")} · Learning: {foundation.learningComponents.join(", ")}
          </small>
        </div>

        <div className="fw-world__field">
          <label htmlFor="fw-twin-name">Worker name</label>
          <input
            id="fw-twin-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={WORKER_NAME_LIMITS.max + 8}
            placeholder="e.g. Bright Guide"
          />
          {nameCheck && !nameCheck.ok ? <small className="fw-world__error">{nameCheck.message}</small> : null}
        </div>

        <div className="fw-world__field">
          <span>Look (one of ten characters)</span>
          <div className="fw-world__looks" role="radiogroup" aria-label="Choose a character look">
            {PERSONAL_WORKER_CHARACTERS.map((id) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={character === id}
                aria-label={PROOF_CREW[id].name}
                title={PROOF_CREW[id].name}
                className={`fw-world__look ${character === id ? "is-active" : ""}`}
                onClick={() => setCharacter(id)}
              >
                <ProofCrewCharacter name={id} size={38} decorative />
                <small>{PROOF_CREW[id].name}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="fw-world__field">
          <span>Voice</span>
          <div className="fw-world__voices" role="radiogroup" aria-label="Choose a voice">
            {WORKER_VOICES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={voice === item.id}
                className={`fw-world__voicebtn ${voice === item.id ? "is-active" : ""}`}
                onClick={() => setVoice(item.id)}
              >
                <AudioLines />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </button>
            ))}
          </div>
        </div>

        {message ? <p className="fw-world__success" role="status">{message}</p> : null}

        <button type="button" className="fw-button fw-button--solid" onClick={saveTwin}>
          <Plus /> Save my Wildwork worker
        </button>
      </section>

      <section className="fw-world__panel fw-world__panel--dark" aria-labelledby="fw-twins-title">
        <p className="fw-world__kicker fw-world__kicker--gold">My Workers</p>
        <h3 id="fw-twins-title" className="fw-world__h3">My Wildwork workers ({twins.length})</h3>
        <p className="fw-world__cardcopy">
          Each employee names a Wildwork worker from a department foundation. Rename, restyle or change the voice at any time;
          its abilities stay fixed.
        </p>
        <div className="fw-world__twins">
          {twins.length === 0 ? (
            <p className="fw-world__empty">No Wildwork workers yet. Pick a department foundation and give your worker a name.</p>
          ) : (
            twins.map((twin) => {
              const row = findFoundation(twin.foundationKey);
              const editing = editingId === twin.id;
              return (
                <article key={twin.id} className="fw-world__twin">
                  <div className="fw-world__twin-head">
                    <span className="fw-world__twin-art">
                      <ProofCrewCharacter name={twin.character} size={40} />
                    </span>
                    <div className="fw-world__twin-copy">
                      {editing ? (
                        <>
                          <input
                            aria-label="New worker name"
                            value={editName}
                            onChange={(event) => setEditName(event.target.value)}
                            maxLength={WORKER_NAME_LIMITS.max + 8}
                          />
                          {editNameCheck && !editNameCheck.ok ? (
                            <small className="fw-world__error">{editNameCheck.message}</small>
                          ) : null}
                        </>
                      ) : (
                        <b>{twin.name}</b>
                      )}
                      <span>
                        {row ? `${row.label} · ${row.focus}` : "Foundation"} · {PROOF_CREW[twin.character].name} ·{" "}
                        {voiceProfileLabel(twin.voice)}
                      </span>
                    </div>
                    <span className="fw-pill fw-pill--dark"><Lock /> Fixed</span>
                  </div>
                  {editing ? (
                    <div className="fw-world__twin-edit">
                      <div className="fw-world__looks fw-world__looks--compact" role="radiogroup" aria-label="New look">
                        {PERSONAL_WORKER_CHARACTERS.map((id) => (
                          <button
                            key={id}
                            type="button"
                            role="radio"
                            aria-checked={editCharacter === id}
                            aria-label={PROOF_CREW[id].name}
                            className={`fw-world__look ${editCharacter === id ? "is-active" : ""}`}
                            onClick={() => setEditCharacter(id)}
                          >
                            <ProofCrewCharacter name={id} size={30} decorative />
                            <small>{PROOF_CREW[id].name}</small>
                          </button>
                        ))}
                      </div>
                      <div className="fw-world__chips" role="radiogroup" aria-label="New voice">
                        {WORKER_VOICES.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            role="radio"
                            aria-checked={editVoice === item.id}
                            className={`fw-chip ${editVoice === item.id ? "is-active" : ""}`}
                            onClick={() => setEditVoice(item.id)}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                      <div className="fw-world__twin-actions">
                        <button type="button" className="fw-button fw-button--gold" onClick={() => saveEdit(twin.id)}>
                          <Check /> Save changes
                        </button>
                        <button type="button" className="fw-button fw-button--ghost" onClick={() => setEditingId(null)}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="fw-world__twin-actions">
                      <button type="button" className="fw-button fw-button--ghost" onClick={() => beginEdit(twin)}>
                        Rename, restyle or voice
                      </button>
                      <button
                        type="button"
                        className="fw-button fw-button--ghost fw-world__danger"
                        onClick={() => removeTwin(twin.id)}
                      >
                        <Trash2 /> Remove
                      </button>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
        <p className="fw-world__note">
          <Lock /> In the signed-in platform, this list is stored per employee by the personal workers data
          layer. The demo keeps your changes in this browser tab only.
        </p>
      </section>
    </div>
  );
}
