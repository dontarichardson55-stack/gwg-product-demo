# Wildwork Character Guide — the 24 Wildworkers

**Audience:** product, brand, engineering and sales enablement
**Date:** 30 December 2026
**Status:** built into the public landing and the shared character system

Wild Work Galaxy wraps the whole GWG suite in one theme: **people and AI
working as one team**. Every part of the platform has a named, original
Wildworker with a clear job, a fixed prop and a real work product.

There are **24 Wildworkers in two wings**:

- **10 realm workers** — one for each company department. These are the
  personalizable workers in `src/convex/workerPersonalizationPolicy.ts`: an
  employee may change only the display name, look (one of the ten approved
  looks) and voice. The job, workflow, tools, routines, learning components and
  communication rules stay fixed.
- **14 suite specialists** — GWG-owned guides for the rest of the comprehensive
  suite: learning engine, work engine, proof and trust, and the build and
  connect layer. They cover all 16 catalog agents when combined with the realm
  workers Dispatch, Relay and Ledger, plus all 12 companion bots and 16
  workflows. They are not personalizable and are not added to
  `PERSONAL_WORKER_CHARACTERS`, so the ten approved product looks and
  foundations stay fixed.

Sources used for the mapping: `docs/GWG-AGENT-CATALOG.md`,
`docs/GWG-FLOW-LIBRARY.md`, `docs/AGENT-STARTER-SUITE.md`,
`docs/customer/GWG_BOARD_ARCHITECTURE_NARRATIVE.md`,
`docs/manual/CAPABILITY_CHECKLIST.md`, `docs/manual/COMPANY_MANUAL.md`,
`docs/one-workforce-two-charts.md`, and the product data in
`src/convex/workerPersonalizationPolicy.ts`, `src/data/workerWorlds.ts`,
`src/data/gwgLandingData.ts`, `src/data/wildworkSuite.ts` and
`src/components/gwg/proofCrew.tsx`.

---

## 1. Roster at a glance

| Wing | Count | Purpose | Where it appears |
| --- | --- | --- | --- |
| Realm workers | 10 | One worker per department, with a department landscape and a fixed GWG foundation | Hero orbit, `WildworkSpotlight` (five featured + five named in "Also in Wildwork"), demo workspace, My Workers |
| Suite specialists | 14 | One guide per suite area, from baseline to connections, all 16 catalog agents mapped | Hero orbit (14 outer + 10 inner), `WildworkSuite` constellation with a click-through work window, this guide and coverage map |

Every character is drawn in-house as flat vector art in
`src/components/gwg/proofCrew.tsx` (no gradients on characters, no stock art,
no third-party characters). Badge base: navy `#12224A`, gold `#FFD700`, cream
`#FFF6DC`, teal `#14B8A6`, human blue `#2563EB`.

The recurring **human + AI** motif uses blue for people and teal for agents:
Relay carries two flags (blue and teal), Weaver pins blue human and teal agent
threads on one map, Bridge links a blue ring and a teal ring, Companion places a
blue block and a teal block on the blueprint, and Steward keeps the named human
approval in the record. Sentinel carries an alert lantern and watch whistle for
incident watch; Meter holds a brass dial gauge and three signal bars for the
operations readout.

---

## 2. Realm workers (10, personalizable, fixed foundation)

| Id | Default name | Species | Realm | Department | Fixed foundation | Signature prop |
| --- | --- | --- | --- | --- | --- | --- |
| `dub` | Tutor | Owl | Brightquill Grove | Learning & Development | Curriculum & practice | Clipboard and lesson cards |
| `doer` | Dispatch | Harbor courier | Dispatch Harbor | Operations | Work orders & handoffs | Caped courier with tool belt and parcel |
| `coach` | Pitch | Playbook badger | Pitch Grove | Sales | Pipeline & playbook | Whistle and playbook |
| `gapz` | Harbor | Haven puff | Haven Cove | People & HR | Onboarding & people requests | Haven ruler and welcome badge |
| `stan` | Clause | Clause heron | Clause Peaks | Legal & Compliance | Contracts & policy review | Rulebook |
| `proofer` | Trace | Trace raccoon | Trace Reef | IT & Support | Tickets & access | Magnifier and ticket stamp belt |
| `sig` | Source | Source frog | Source Summit | Procurement | Vendors & purchase approvals | Gold seal stamp |
| `handy` | Relay | Relay lemur | Relay Ridge | Customer Success | Customer requests & follow-up | Satchel and two flags (blue human, teal agent) |
| `tally` | Ledger | Ledger bear | Ledger Atoll | Finance & Accounting | Invoices, expenses & close | Abacus and ledger stopwatch |
| `scout` | Spark | Spark fox | Spark Reach | Marketing | Campaigns & brand checks | Binoculars and campaign checklist |

The landing spotlight keeps five clickable realm workers to stay short:
Tutor (Training), Harbor (Onboarding), Dispatch (Communication and tasks),
Clause (Policy and evidence) and Ledger (Evidence pack). Pitch, Trace, Source,
Relay and Spark are named in the "Also in Wildwork" strip. The demo workspace
and My Workers still show all ten foundations. Three realm names also match
catalog agents — Dispatch, Relay and Ledger — and are the named human faces
for those three agents in the coverage matrix below.

---

## 3. Suite specialists (14, GWG-owned)

| Id | Name | Species | Suite role | Carries in GWG | Signature prop | Group |
| --- | --- | --- | --- | --- | --- | --- |
| `gauge` | Gauge | Gauge goat | Baseline & learner profile | Baseline check, private learner profile, fixed starting point | Brass caliper and surveyor's level staff | Learning engine |
| `compass` | Compass | Compass goose | Learning paths & role plans | GWG Compass, onboarding and role-change plans from role targets, gaps and approved blocks | Brass compass and folded route map | Learning engine |
| `forge` | Forge | Studio beaver | Classroom Studio & curriculum | GWG Forge **and GWG Craft** (practice activity drafts from mined tasks), Classroom Studio (video, text, audio, drills, team project), source-linked Private Studio | Clapperboard and storyboard pencil | Learning engine |
| `sage` | Sage | Sage red panda | Coaching & hints | GWG Coach, hints and clarifying questions from approved sources; never gives the final answer and never signs | Hint cards and a question-mark seal | Learning engine |
| `recall` | Recall | Recall elephant | Reinforcement & review | Short reviews over time, skill refresh sized to the working day | Pocket watch and calendar | Learning engine |
| `atlas` | Atlas | Atlas elk | Approved-source knowledge | GWG Atlas, cited answers from one approved standard plus aggregate task evidence, read-only | Indexed reference book and bookmark | Learning engine |
| `signal` | Signal | Signal hare | Work signals & priorities | GWG Signal and GWG Pathfinder: repeated tasks, recurring errors, stalled steps, skills gaps, training priorities, read-only | Signal flag and brass telescope | Work engine |
| `weaver` | Weaver | Weaver otter | Workforce Map & team room | Workforce Map: people, workload, learner readiness, agent runs, work items and handoffs in one read-only view; names missing data instead of inventing it | Map board with human, handoff and agent threads | Work engine |
| `sentinel` | Sentinel | Sentinel meerkat | Incident watch & response plan | GWG Sentinel: checks an incident against its alert rule and four-part guide, then drafts a response plan; read-only, no system changes, no infrastructure access | Alert lantern and watch whistle | Work engine |
| `meter` | Meter | Meter mole | Operations signals & verdict | GWG Meter: reads structured operations signals, returns the same verdict every time, reports a missing source as unavailable (never zero) and holds alert candidates for a person | Brass dial gauge and signal bars | Work engine |
| `verifier` | Verifier | Verifier tortoise | Scorecards, credentials & verification | GWG Verifier: reviewer evidence packet, dated scorecard, Verifiable Credentials, verification ID, two different approvers | Embossed seal and ribboned credential | Trust & proof |
| `steward` | Steward | Steward lion | Controls & governance | GWG Steward **and GWG Warden** (vendor review evidence checklist, vendor review plan with named gaps, no signing, paying or sending) plus governance: roles, approvals, vendor reviews, data requests, dated records, isolated company spaces, self-hosted boundary | Shield, seal and keyring | Trust & proof |
| `companion` | Companion | Companion capybara | Build Studio & ready flows | GWG Companion, Build Studio, 16 ready agents, 16 workflows, 12 companion bots, 17 approved tools, 12 guided presets, 7 approved blocks | Blueprint, approved blocks and play arrow | Build & connect |
| `bridge` | Bridge | Bridge seal | Connections & records | Connections: directory provisioning, single sign-on, approved tasks in, signed records out with verification ID, documented interfaces and export formats | Linked human and agent rings with a key card | Build & connect |

---

## 4. Suite coverage — what each part of GWG gets

### 4.1 Learning engine (Measure → Personalize → Reinforce → Prove)

- **Measure:** Gauge holds the fixed start from applied tasks and keeps the
  learner profile private; it shapes the path and never becomes the record.
- **Personalize:** Compass turns role targets and gaps into an onboarding or
  role-change plan using approved blocks. Tutor (realm) and Forge draft the
  role curriculum and practice.
- **Create:** Forge carries Classroom Studio: written standard to captioned
  video, text lesson, narrated audio, applied drill and team project, each
  source-linked and waiting for expert review.
- **Practice and coach:** Sage gives one hint or question at the hard step.
  It never reveals the final answer, never signs, and never completes a
  learner record.
- **Reinforce:** Recall schedules short reviews over time; every row in its
  window stays sized to the working day.
- **Know:** Atlas answers from approved standards and aggregate work evidence
  and cites each source. It is read-only.
- **Prove:** Verifier assembles the reviewer evidence packet, holds the record
  for two different approvers, and carries the dated scorecard, credential and
  verification ID. Clause (realm) reviews policy; Ledger (realm) keeps the
  evidence pack complete.

### 4.2 Work engine and coordination

- **Signal** gives the read-only view of repeated rework, stalled handoffs,
  skills gaps and the highest-value training priorities (GWG Signal,
  GWG Pathfinder).
- **Weaver** draws both charts from `docs/one-workforce-two-charts.md` — the
  people chart and the agent chart — from records GWG already holds, bridged by
  work items and handoffs. Where no record links a person to an agent handoff,
  the screen says "missing"; it does not invent the link.
- **Sentinel** watches an incident: it checks the alert rule and the four-part
  guide, then drafts a response plan for a named approver (GWG Sentinel). It
  never restarts, scales, rolls back or changes infrastructure.
- **Meter** reads structured operations signals and returns one repeatable
  verdict with alert candidates (GWG Meter). A missing source is reported as
  unavailable and never counted as zero; a duplicate throttle key suppresses a
  repeat alert candidate; it never fetches live sources or sends alerts.
- **Dispatch** (realm, Operations) moves work orders and handoffs; **Relay**
  (realm, Customer Success) and **Harbor** (realm, People & HR) route requests.
- **All 16 agents and 12 bots:** every catalog agent, companion bot and workflow
  is humanized by a named Wildworker. Forge carries GWG Forge and GWG Craft;
  Steward carries GWG Steward and GWG Warden; Signal carries GWG Signal and
  GWG Pathfinder; Sage carries GWG Coach; Companion carries GWG Companion;
  Verifier carries GWG Verifier; Atlas carries GWG Atlas; Compass carries
  GWG Compass; Sentinel and Meter carry their own agents; and the realm workers
  Dispatch, Relay and Ledger carry GWG Dispatch, GWG Relay and GWG Ledger.
  The full matrix is in section 4.4.

### 4.3 Trust, proof and controls

- **No agent signature:** every agent, bot and specialist reads or drafts only.
  It stops for a person at every draft; no agent signs, approves, publishes or
  sends.
- **Two-person gate:** Verifier requires two different approvers, and the
  person who started the run cannot approve it.
- **Named reviewer:** Clause, Verifier and Ledger keep the reviewer decision and
  signature in the dated record.
- **Controls:** Steward holds roles, access review, approvals, data requests,
  the dated company record and the self-hosted boundary. Nothing in the record
  is edited or deleted; corrections are new entries.
- **Private notes:** Gauge's learner profile notes shape the path and are never
  exposed as a trait label.

### 4.4 All 16 catalog agents, 12 bots and 16 workflows mapped

Source of truth for tests and docs: `SUITE_CATALOG_COVERAGE` in
`src/data/wildworkSuite.ts`, checked against `docs/GWG-AGENT-CATALOG.md`.

| GWG agent | Companion bot | Workflow | Named Wildworker |
| --- | --- | --- | --- |
| GWG Forge | GWG Forge Assistant | Curriculum draft | Forge (suite) |
| GWG Craft | GWG Craft Assistant | Practice activity draft | Forge (suite) |
| GWG Coach | GWG Coach Assistant | Hint turn | Sage (suite) |
| GWG Compass | — | Role plan | Compass (suite) |
| GWG Atlas | GWG Atlas Assistant | Approved-source answer | Atlas (suite) |
| GWG Dispatch | GWG Dispatch Assistant | Service desk triage plan | Dispatch (`doer`, realm) |
| GWG Sentinel | GWG Sentinel Assistant | Incident response plan | Sentinel (suite) |
| GWG Relay | GWG Relay Assistant | Access request plan | Relay (`handy`, realm) |
| GWG Steward | GWG Steward Assistant | Document intake plan | Steward (suite) |
| GWG Meter | GWG Meter Assistant | Operations readout verdict | Meter (suite) |
| GWG Warden | GWG Warden Assistant | Vendor review plan | Steward (suite) |
| GWG Verifier | GWG Verifier Assistant | Reviewer packet with two approvers | Verifier (suite) |
| GWG Ledger | — | Evidence summary with one approver | Ledger (`tally`, realm) |
| GWG Pathfinder | — | Skills gap view | Signal (suite) |
| GWG Signal | — | Training priorities view | Signal (suite) |
| GWG Companion | GWG Companion Assistant | Builder plan | Companion (suite) |

Four agents have no companion bot (Compass, Ledger, Pathfinder and Signal), so
the 16 agents carry 12 bots. Beyond the agents: Companion and Bridge carry the
build layer (10 core flows plus the optional 6-flow IT operations add-on, 12
guided presets, 7 approved blocks, 17 approved tools, your own LMS, reviewed
directory and own-network hosting); Verifier and Steward carry the proof
blocks (named reviewer review and signed record); Gauge, Compass, Forge, Sage,
Recall, Atlas, Signal, Weaver, Sentinel, Meter, Verifier, Steward, Companion
and Bridge cover assessment, learner profile, role paths, Classroom Studio,
coaching, short reviews, approved-source answers, Workforce Intelligence,
Workforce Map, incident watch, operations readout, scorecards, credentials,
governance and connections.

### 4.5 Connections, records and the build layer

- **Bridge** connects identity, collaboration, work, service and HR systems.
  Approved tasks move in; signed records move out with their verification ID.
  It also carries directory provisioning, single sign-on and export formats
  (JSON, CSV, PDF).
- **Companion** carries the build layer: 16 ready flows (10 core plus the
  optional 6-flow IT operations add-on), 12 guided presets, 7 approved blocks
  (including the two proof blocks: named reviewer review and signed record),
  17 approved tools, agent and bot building, your own LMS, reviewed directory
  and running inside the company's own network.
- **Realm and suite together:** a department worker runs the work; a suite
  specialist carries the platform piece that makes the work learnable,
  measurable, provable or connected.

---

## 5. Rename and naming decisions

| Decision | Reason |
| --- | --- |
| The coaching specialist is named **Sage**, not "Coach" | The realm foundation key for Sales is already `coach` (display name Pitch) in `workerPersonalizationPolicy.ts`. Sage keeps the character name distinct from that internal key and avoids a duplicate id. The catalog agent **GWG Coach** keeps its product name and id `practice-coach`; Sage humanizes it on the landing. |
| **Compass, Forge, Atlas, Signal, Verifier, Companion** keep their GWG agent names as character names | The Wildworker is the human face of the same named suite capability. No agent id, workflow slug, eval gate or catalog entry was renamed, so existing runs and tests keep working. |
| **Steward** carries governance and controls as well as GWG Steward's document intake role | One character name for stewardship of the record, roles and approvals. The backend agent and its workflow are unchanged. |
| **Dispatch, Relay and Ledger** keep realm roles while GWG Dispatch, GWG Relay and GWG Ledger remain the product agents | The realm worker names were already public. The spotlight captions and work windows describe the real flow (for example, Ledger's evidence pack window ties to the assurance reviewer series) without duplicating names or breaking the ten fixed foundations. |
| **Gauge, Recall, Weaver and Bridge** are new names | These four suite areas had no public character or matching short agent name. Each name describes the work in one word and fits the field-guide tone. |
| **Sentinel and Meter** keep their GWG agent names as new character names | Incident watch and operations readout had no named face. Both are new badges (Sentinel meerkat, Meter mole); their backend agent ids and workflow names are unchanged. |
| **Forge carries GWG Forge and GWG Craft** | The two learning creation agents share one face so every catalog agent is humanized. Forge's work window names GWG Craft practice drafts; GWG Craft's own agent id, bot and workflow are unchanged. |
| **Steward carries GWG Steward and GWG Warden** | Document intake and vendor review are both gate-and-evidence checks that end in a named decision. Steward's work window includes vendor review with named gaps; GWG Warden's agent id, bot and workflow are unchanged. |
| **Wildwork** stays the product world; **Wild Work Galaxy** stays the brand; **World of Workers** stays the landing section | The galaxy now has a second wing without changing the established brand or the lead story (workforce development first, Wildworkers second, compliance built in). |

No public agent, bot, workflow, foundation key or backend display name was
removed or renamed in this pass. "What needs to be renamed" was handled at the
character layer (new specialist identities, no collisions) and in landing copy
that still described only ten department workers.

---

## 6. Guardrails and contracts

1. **Personalization policy is unchanged.** `PERSONAL_WORKER_CHARACTERS` still
   lists the ten approved looks; `validateWorkerCharacter` still rejects any
   other value, including suite specialist names, with the existing message
   about the approved Wildwork characters.
2. **Ten foundations are unchanged.** `WORKER_FOUNDATIONS` and
   `workerPersonalizationPolicy.ts` were not edited for the suite wing.
3. **Drafting only.** Every suite specialist's work window ends in a human step:
   named approver, named reviewer, or read-only view. No specialist implies a
   write, send, sign, publish or access change.
4. **Honest data.** Weaver, Signal, Sentinel, Meter and Atlas are read-only or
   read-and-draft only. Missing data is named, not filled in, and a missing
   source is never counted as zero.
5. **Customer-facing language.** Landing copy avoids internal method names and
   banned platform terms. The visible landing stays inside the owner's
   900–1,200-word gate.
6. **One source per fact.** Name, role, prop and badge art live in `SUITE_CREW`
   and `proofCrew.tsx`; species, GWG tie, group, quote, work window, rows,
   chips, palettes and the 16-agent coverage map live in `wildworkSuite.ts`;
   groups, hero order and captions are derived from those two files.
7. **Accessibility.** `WildworkSuite` uses a tablist with roving tab index,
   Arrow keys, Home/End, one focusable tab panel, labelled tabs and presentational
   group headings; characters are decorative beside text, so screen readers
   hear the name, role and line once.
8. **Landing boundary.** Suite specialists appear on the public landing, hero
   orbit, suite constellation, shared data and this guide. The demo workspace,
   My Workers and team room still show only the ten personalizable realm
   foundations; do not add suite ids to `PERSONAL_WORKER_CHARACTERS` without a
   deliberate policy, lookup and test change.

---

## 7. Where everything lives

| File | Role |
| --- | --- |
| `src/components/gwg/proofCrew.tsx` | 24 character badges, `ProofCrewName`, `SuiteCrewName`, `WildworkerName`, `PROOF_CREW`, `SUITE_CREW` (name, role, prop), `ProofCrewCharacter`, `ProofCrewNote` |
| `src/data/workerWorlds.ts` | Ten realm worlds, department names, palettes and `realmFor` |
| `src/data/wildworkSuite.ts` | Suite groups, specialist seeds, work windows, quotes, chips, palettes, `SUITE_CREW_AT_WORK` and `SUITE_CATALOG_COVERAGE` (16 agents, 12 bots, 16 workflows) |
| `src/components/gwg/WildworkSpotlight.tsx` | Five realm workers at work across three dimensions + "Also in Wildwork" |
| `src/components/gwg/WildworkSuite.tsx` | Suite constellation tablist and specialist dossier |
| `src/components/gwg/ProofCrewLanding.tsx` | Section composition: head, three pillars, spotlight, suite constellation |
| `src/components/gwg/WildworkHeroScene.tsx` | 24-worker two-ring orbit (14 outer, 10 inner) around the Wild Work Galaxy core |
| `src/components/gwg/WildworkAtWorkScene.tsx` | Five bespoke realm at-work scenes (unchanged) |
| `src/gwg-fieldguide.css` | Field-guide theme and suite constellation styles |
| `src/data/gwgLandingData.ts` | Shared landing data (pillars, story note, platform offers) |
| `tests/wildwork-suite.test.ts` | Suite roster, 16-agent/12-bot coverage, naming, guardrail, hero order and wiring checks |
| `tests/landing-copy.test.ts` | Landing order, copy bans, spotlight and section checks |
| `demo/src/components/gwg/WorldOfWorkersDemo.tsx` | Demo workspace with the ten realm foundations, team room and builder |

---

## 8. How to add the next specialist

1. Pick a suite area that is built and documented; if it overlaps an existing
   specialist, extend that specialist's chips and rows instead of adding a
   duplicate.
2. Add the id, name, role and prop to `SUITE_CREW` in `proofCrew.tsx` and draw
   a flat badge in `Art` with one signature prop, keeping the circle frame.
3. Add the seed in `wildworkSuite.ts` with a unique species, palette, quote,
   work window, three rows, footer, stamp and three chips, and add the new
   agent, bot or workflow to `SUITE_CATALOG_COVERAGE`. Never leave a catalog
   agent without a named face: extend an existing specialist or add a new one.
4. Add it to the right `SUITE_GROUPS` entry. Keyboard order follows that list.
5. Check the landing word gate (`bun run test:word-cap`), the focused copy tests
   and a desktop + mobile screenshot. Add no text to an inactive panel; only the
   active panel is rendered.
6. Never add a suite specialist to `PERSONAL_WORKER_CHARACTERS` unless the
   personalization policy, name rules, foundations and product tests are
   deliberately changed together.
