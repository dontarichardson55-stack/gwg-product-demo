import { useMemo, useState } from "react";
import { Check, FileUp, ShieldCheck, Sparkles } from "lucide-react";

type Draft = {
  id: string;
  title: string;
  role: string;
  task: string;
  status: "draft" | "approved";
};

type IntakeItem = {
  id: string;
  title: string;
  href: string;
  task: string;
};

const EXAMPLE_DRAFT = {
  title: "Quality check on a request pack",
  role: "Quality reviewer",
  task: "Decide whether a request can move forward and record the reason.",
  prompt:
    "Read the request pack. Write the decision, the source you checked and the note you would leave for the next team.",
  source: "Quality check standard · v1.4",
  rubric: [
    ["Decision quality", "Names the rule and the evidence."],
    ["Next step", "Leaves one next action with an owner."],
  ] as [string, string][],
};

const SAMPLE_MANIFEST = `<manifest identifier="QC-2026">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations>
    <organization identifier="ORG-1">
      <title>Quality check — three checks</title>
      <item identifier="I-1" identifierref="R-1"><title>Check the request detail</title></item>
      <item identifier="I-2" identifierref="R-2"><title>Review the supporting record</title></item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="R-1" href="module-1/index.html" adlcp:scormtype="sco" />
    <resource identifier="R-2" href="module-2/index.html" adlcp:scormtype="sco" />
  </resources>
</manifest>`;

function safeDemoHref(value: string): string {
  const href = value.trim().replace(/^\.\//, "");
  if (!href || href.startsWith("/") || href.startsWith("\\")) return "";
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return "";
  if (href.split(/[\\/]/).includes("..")) return "";
  return href.slice(0, 500);
}

function parseManifest(xml: string): IntakeItem[] {
  if (/<!DOCTYPE|<!ENTITY|<\s*script\b/i.test(xml)) return [];
  const resources = new Map<string, string>();
  const resourceRe = /<resource\b([^>]*?)(?:\/>|>[\s\S]*?<\/resource>)/gi;
  let resource = resourceRe.exec(xml);
  while (resource) {
    const identifier = /identifier\s*=\s*"([^"]+)"/i.exec(resource[1])?.[1];
    const href = safeDemoHref(/href\s*=\s*"([^"]+)"/i.exec(resource[1])?.[1] ?? "");
    if (identifier && href) resources.set(identifier, href);
    resource = resourceRe.exec(xml);
  }

  const items: IntakeItem[] = [];
  const itemRe = /<item\b([^>]*)>([\s\S]*?)<\/item>/gi;
  let item = itemRe.exec(xml);
  while (item) {
    const ref = /identifierref\s*=\s*"([^"]+)"/i.exec(item[1])?.[1];
    const title = /<title>([\s\S]*?)<\/title>/i.exec(item[2])?.[1]?.trim();
    if (ref && title && resources.has(ref)) {
      items.push({ id: ref, title, href: resources.get(ref) ?? "", task: "" });
    }
    item = itemRe.exec(xml);
  }
  if (items.length) return items.slice(0, 200);
  return [...resources.entries()].slice(0, 200).map(([id, href]) => ({
    id,
    title: href.split("/").pop()?.replace(/\.[a-z0-9]+$/i, "") ?? id,
    href,
    task: "",
  }));
}

export function PlatformAdditions() {
  const [tab, setTab] = useState<"author" | "intake" | "trust">("author");
  const [draft, setDraft] = useState(EXAMPLE_DRAFT);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [manifest, setManifest] = useState(SAMPLE_MANIFEST);
  const [items, setItems] = useState<IntakeItem[]>(() => parseManifest(SAMPLE_MANIFEST));
  const [authorError, setAuthorError] = useState("");

  const parsedCount = useMemo(() => items.length, [items]);

  function saveDraft() {
    const missing =
      !draft.title.trim() ||
      !draft.role.trim() ||
      !draft.task.trim() ||
      !draft.prompt.trim() ||
      !draft.source.trim() ||
      draft.rubric.some(([label, guidance]) => !label.trim() || !guidance.trim());
    if (missing) {
      setAuthorError("Add a role, source and every criterion before saving.");
      return;
    }
    setAuthorError("");
    setDrafts((current) => [
      { id: `draft-${current.length + 1}`, title: draft.title, role: draft.role, task: draft.task, status: "draft" },
      ...current,
    ]);
  }

  function approveDraft(id: string) {
    setDrafts((current) =>
      current.map((row) => (row.id === id ? { ...row, status: "approved" } : row)),
    );
  }

  function mapItem(id: string, task: string) {
    setItems((current) => current.map((row) => (row.id === id ? { ...row, task } : row)));
  }

  return (
    <div className="fw-panel fw-platform">
      <div className="fw-studio__title fw-panel__title">
        <div>
          <p className="fw-kicker">Build / source and practice</p>
          <h1>
            From source
            <br />
            <em>to practice.</em>
          </h1>
          <p>
            Two work tools for building practice: a practice design studio
            and a content intake tool for existing course packages. Drafts from
            both tools follow the same approval path. All figures and records are
            illustrative.
          </p>
        </div>
        <span className="fw-panel__tag">Demo only</span>
      </div>

      <div className="fw-platform__tabs" role="tablist" aria-label="Platform additions">
        {[
          ["author", "Practice design"],
          ["intake", "Content intake"],
          ["trust", "Trust and governance"],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            className={tab === key ? "is-active" : ""}
            onClick={() => setTab(key as typeof tab)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "author" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Drafts</span>
              <b>{drafts.length}</b>
              <small>Organization-owned</small>
            </div>
            <div className="fw-panel__stat">
              <span>Approved</span>
              <b>{drafts.filter((row) => row.status === "approved").length}</b>
              <small>Admin decision</small>
            </div>
            <div className="fw-panel__stat">
              <span>Criteria</span>
              <b>{draft.rubric.length}</b>
              <small>Learner and manager</small>
            </div>
            <div className="fw-panel__stat">
              <span>Source</span>
              <b>1</b>
              <small>Named standard</small>
            </div>
          </div>

          <div className="fw-platform__grid">
            <label className="fw-platform__field">
              <span>Title</span>
              <input
                value={draft.title}
                onChange={(event) => setDraft({ ...draft, title: event.target.value })}
              />
            </label>
            <label className="fw-platform__field">
              <span>Role</span>
              <input
                value={draft.role}
                onChange={(event) => setDraft({ ...draft, role: event.target.value })}
              />
            </label>
            <label className="fw-platform__field fw-platform__field--wide">
              <span>Work task</span>
              <input
                value={draft.task}
                onChange={(event) => setDraft({ ...draft, task: event.target.value })}
              />
            </label>
            <label className="fw-platform__field fw-platform__field--wide">
              <span>Learner prompt</span>
              <textarea
                rows={3}
                value={draft.prompt}
                onChange={(event) => setDraft({ ...draft, prompt: event.target.value })}
              />
            </label>
            <label className="fw-platform__field">
              <span>Source</span>
              <input
                value={draft.source}
                onChange={(event) => setDraft({ ...draft, source: event.target.value })}
              />
            </label>
            <div className="fw-platform__field">
              <span>Criteria</span>
              <div className="fw-platform__rubric">
                {draft.rubric.map(([label, guidance]) => (
                  <p key={label}>
                    <b>{label}</b> {guidance}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="fw-panel__actions">
            <button className="fw-button" type="button" onClick={saveDraft}>
              Save draft <Sparkles />
            </button>
            <span className="fw-mono fw-platform__hint">
              {authorError || "A draft is not evidence. A person approves every draft."}
            </span>
          </div>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Organization drafts</span>
                <h2>One role, one real task.</h2>
              </div>
              <span className="fw-panel__demo">Demo only</span>
            </div>
            {drafts.length === 0 ? (
              <p className="fw-panel__note">No drafts yet. Save the example to see the approval state.</p>
            ) : (
              <div className="fw-platform__list">
                {drafts.map((row) => (
                  <div key={row.id} className="fw-platform__row">
                    <div>
                      <b>{row.title}</b>
                      <span>
                        {row.role} · {row.task}
                      </span>
                    </div>
                    <span className={`fw-platform__pill ${row.status === "approved" ? "is-approved" : ""}`}>
                      {row.status === "approved" ? <Check /> : null}
                      {row.status}
                    </span>
                    {row.status === "draft" ? (
                      <button className="fw-button fw-button--ghost" type="button" onClick={() => approveDraft(row.id)}>
                        Approve <ShieldCheck />
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      ) : null}

      {tab === "intake" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Format</span>
              <b>1.2</b>
              <small>SCORM package</small>
            </div>
            <div className="fw-panel__stat">
              <span>Items</span>
              <b>{parsedCount}</b>
              <small>Source references</small>
            </div>
            <div className="fw-panel__stat">
              <span>Mapped</span>
              <b>{items.filter((row) => row.task.trim()).length}</b>
              <small>To work tasks</small>
            </div>
            <div className="fw-panel__stat">
              <span>Practice path</span>
              <b>0</b>
              <small>Not created</small>
            </div>
          </div>

          <div className="fw-platform__grid">
            <div className="fw-platform__field fw-platform__field--wide">
              <span>Package file</span>
              <details className="fw-platform__package">
                <summary>View or paste the sample package file</summary>
                <textarea
                  rows={8}
                  aria-label="Sample package file"
                  value={manifest}
                  onChange={(event) => {
                    setManifest(event.target.value);
                    setItems(parseManifest(event.target.value));
                  }}
                />
              </details>
            </div>
            <label className="fw-platform__field">
              <span>Package location</span>
              <input value="https://content.example/quality-check/" readOnly />
            </label>
          </div>

          <div className="fw-panel__actions">
            <button
              className="fw-button"
              type="button"
              onClick={() => setItems(parseManifest(manifest))}
            >
              Read package <FileUp />
            </button>
            <span className="fw-mono fw-platform__hint">Source only. No package files leave your systems.</span>
          </div>

          <section className="fw-panel__block">
            <div className="fw-panel__block-head">
              <div>
                <span className="fw-mono">Item mapping</span>
                <h2>Map the source to the work.</h2>
              </div>
              <span className="fw-panel__demo">Illustrative</span>
            </div>
            <div className="fw-platform__list">
              {items.map((row) => (
                <div key={row.id} className="fw-platform__row fw-platform__row--intake">
                  <div>
                    <b>{row.title}</b>
                    <span className="fw-platform__mono">{row.href}</span>
                  </div>
                  <input
                    value={row.task}
                    placeholder="Check the request detail before release."
                    onChange={(event) => mapItem(row.id, event.target.value)}
                  />
                </div>
              ))}
            </div>
          </section>
        </>
      ) : null}

      {tab === "trust" ? (
        <>
          <div className="fw-panel__stats">
            <div className="fw-panel__stat">
              <span>Questionnaire</span>
              <b>26</b>
              <small>CAIQ-Lite controls</small>
            </div>
            <div className="fw-panel__stat">
              <span>Contract pack</span>
              <b>5</b>
              <small>MSA, DPA, BAA, SLA, NDA</small>
            </div>
            <div className="fw-panel__stat">
              <span>Charter pillars</span>
              <b>4</b>
              <small>Checked live</small>
            </div>
            <div className="fw-panel__stat">
              <span>OWASP readiness</span>
              <b>7/10</b>
              <small>Self-check, not a test</small>
            </div>
          </div>

          <div className="fw-platform__list">
            <div className="fw-platform__row">
              <div>
                <b>Vendor security questionnaire</b>
                <span>
                  26 answers drafted from live state · overrides kept separate with a required note · JSON export
                </span>
              </div>
              <span className="fw-platform__pill is-approved">
                <Check /> acknowledged
              </span>
            </div>
            <div className="fw-platform__row">
              <div>
                <b>Contract pack</b>
                <span>
                  Versioned drafts · legal approval bound to the exact version digest · local sign-off with a SHA-256 chain
                </span>
              </div>
              <span className="fw-platform__pill">local sign-off</span>
            </div>
            <div className="fw-platform__row">
              <div>
                <b>Responsible AI Charter</b>
                <span>Fairness, privacy, transparency and accountability · live sweep against real records</span>
              </div>
              <span className="fw-platform__pill is-approved">
                <Check /> 4 / 4 pass
              </span>
            </div>
            <div className="fw-platform__row">
              <div>
                <b>SLA monitor</b>
                <span>
                  Availability 99.9% · p95 latency 500 ms · error rate 0.5% · data freshness 60 min · credits once per open breach
                </span>
              </div>
              <span className="fw-platform__pill">measured from events</span>
            </div>
            <div className="fw-platform__row">
              <div>
                <b>Tenant controls</b>
                <span>
                  Data-region record · white-label branding · domain tokens stored as hashes · email templates · feature flags with
                  kill switches and stable rollout buckets
                </span>
              </div>
              <span className="fw-platform__pill">per company</span>
            </div>
            <div className="fw-platform__row">
              <div>
                <b>Pen-test readiness</b>
                <span>
                  GWG staff only · engagement scope · findings with 24h / 72h / 30d / 90d windows · readiness pack only
                </span>
              </div>
              <span className="fw-platform__pill">staff only</span>
            </div>
          </div>

          <p className="fw-panel__note">
            Demo only. Figures and records are illustrative. In the platform, trust panels live in the Proof Center and read the
            signed-in company&apos;s own live records; the pen-test readiness tab appears only for GWG platform staff.
          </p>
        </>
      ) : null}

      <p className="fw-panel__note">
        Demo only. In the platform, each company's data stays separate, every change needs
        approval, every action is recorded, and drafts stay separate from published practice.
      </p>
    </div>
  );
}
