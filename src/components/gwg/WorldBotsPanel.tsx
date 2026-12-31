import { useState, type Dispatch, type SetStateAction } from "react";
import { Bot, Check, Plus, ShieldCheck, Sparkles } from "lucide-react";
import { ProofCrewCharacter } from "../../components/gwg/proofCrew";
import { findFoundation } from "../../convex/workerPersonalizationPolicy";
import {
  WILDWORK_BOTS,
  type WildworkBot,
  type WildworkBotCategory,
} from "../../lib/wildworkBots";
import type { CompanyWorker } from "./WorkerBuildPanel";

const CATEGORIES: readonly ("All" | WildworkBotCategory)[] = [
  "All",
  "People",
  "Customer",
  "Legal",
  "Finance",
  "Marketing",
  "Sales",
  "Operations",
];

/**
 * World of Workers bot library for the standalone demo.
 * Each bot reuses an existing Pyxis foundation and adds a named company draft.
 */
export function WorldBotsPanel({
  workers,
  setWorkers,
}: {
  workers: CompanyWorker[];
  setWorkers: Dispatch<SetStateAction<CompanyWorker[]>>;
}) {
  const [category, setCategory] = useState<"All" | WildworkBotCategory>("All");
  const [notice, setNotice] = useState<string | null>(null);
  const shown = category === "All" ? WILDWORK_BOTS : WILDWORK_BOTS.filter((bot) => bot.category === category);

  const addBot = (bot: WildworkBot) => {
    const foundation = findFoundation(bot.foundationKey);
    if (workers.some((row) => row.name.toLowerCase() === bot.name.toLowerCase())) {
      setNotice(`${bot.name} is already in your company workers.`);
      return;
    }
    const created: CompanyWorker = {
      id: `company-worker-bot-${bot.id}-${Date.now()}`,
      name: bot.name,
      mode: "bot",
      detail: `${bot.tagline} · ${foundation?.label ?? "Pyxis"} foundation`,
      status: "Draft · needs expert approval",
      workerId: bot.workerId,
      foundationKey: bot.foundationKey,
      routine: bot.routine,
      sourceLabel: "World of Workers bot",
    };
    setWorkers((rows) => [created, ...rows]);
    setNotice(`${bot.name} joined your company workers as a draft. A named reviewer approves it before release.`);
  };

  return (
    <section className="fw-world__panel fw-bots" aria-labelledby="fw-bots-title">
      <div className="fw-world__sectionhead">
        <div>
          <p className="fw-world__kicker">World of Workers bots · eleven ready-made roles</p>
          <h2 id="fw-bots-title" className="fw-world__title">
            Start with a bot. Make the work yours.
          </h2>
          <p className="fw-world__lead">
            Every bot runs on one of the ten Pyxis department foundations and uses our own Wild Workers. Add one to
            your company workers, then a named expert approves it before release. Bots draft and route; people approve.
          </p>
        </div>
        <span className="fw-bots__count">
          <Bot size={14} aria-hidden="true" /> {WILDWORK_BOTS.length} bots
        </span>
      </div>

      <div className="fw-bots__filters" role="group" aria-label="Filter bots by department">
        {CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            className={`fw-chip ${category === item ? "is-active" : ""}`}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="fw-bots__grid">
        {shown.map((bot) => {
          const foundation = findFoundation(bot.foundationKey);
          const added = workers.some((row) => row.name.toLowerCase() === bot.name.toLowerCase());
          return (
            <article key={bot.id} className="fw-bots__card">
              <div className="fw-bots__cardhead">
                <span className="fw-bots__art">
                  <ProofCrewCharacter name={bot.workerId} size={42} decorative />
                </span>
                <div>
                  <h3>{bot.name}</h3>
                  <p>{bot.tagline}</p>
                </div>
              </div>
              <p className="fw-bots__blurb">{bot.blurb}</p>
              <div className="fw-bots__foot">
                <small>
                  <Sparkles size={11} aria-hidden="true" /> {foundation?.label ?? "Pyxis"} foundation
                </small>
                <button
                  type="button"
                  className={`fw-button ${added ? "fw-button--ghost" : "fw-button--solid"}`}
                  onClick={() => addBot(bot)}
                  disabled={added}
                >
                  {added ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
                  {added ? "Added" : "Add to team"}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {notice ? (
        <p className="fw-build__notice" role="status">
          <ShieldCheck size={14} aria-hidden="true" /> {notice}
        </p>
      ) : null}

      <p className="fw-world__note">
        <Sparkles /> Demo only: added bots stay in this browser tab and join the team room. Every bot reuses a fixed Pyxis
        foundation and stops for a named person before release.
      </p>
    </section>
  );
}
