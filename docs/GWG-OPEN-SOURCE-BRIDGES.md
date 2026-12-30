# GWG open-source bridges and worker voice

GWG studied five open-source repositories and the leading open voice projects. The goal is to reuse proven patterns and safe, licensed code — never to run third-party agents inside a customer workspace.

## The rule

- **Clean-room adapters first.** A bridge turns a third-party export (JSON, plan, CRM lookup) into GWG blocks and a reviewer gate. GWG never executes third-party code, never runs an n8n workflow, and never writes back into a CRM.
- **Licences decide the integration.** Where a repo is MIT, GWG may adapt code with attribution. Where a repo is source-available or copyleft (n8n, Twenty, parts of AutoGPT), GWG connects by import, API or read-only lookup only.
- **Automation may read or draft. A named person approves. A named reviewer signs.**

## Bridges

| Project | Repo | Licence (checked at repo level) | What GWG uses | Guardrail |
| --- | --- | --- | --- | --- |
| AutoGPT | `Significant-Gravitas/AutoGPT` | MIT outside `autogpt_platform`; PolyForm Shield inside | Goal and plan parsing, step classification, reviewer gate | No autonomous loop. Each step is read-only, draft-for-review or blocked. |
| n8n | `n8n-io/n8n` | Sustainable Use License (fair-code, not OSI) | Workflow JSON import mapped to GWG blocks | Import as data only. No n8n code or runtime copied. Code and shell nodes are blocked. |
| Twenty | `twentyhq/twenty` | Mostly AGPLv3, with commercial and MIT parts | Read-only lookup shapes for people, companies and opportunities; draft note | No write-back. A person approves any draft before it is saved. Standard CRM objects only. |
| check-if-email-exists | `reacherhq/check-if-email-exists` | MIT | Four-step check: syntax, role account, disposable domain, mail records | Clean-room TypeScript adaptation in `src/lib/emailDeliverability.ts`. Resolver is injected; no network call in the demo. |
| Huginn | `huginn/huginn` | MIT | Monitor export converted to one dated GWG event record | Only read-only watchers (website, RSS, weather, digest, mailbox). Command, shell and script agents are blocked. A person reviews every finding. |

### Files

- `src/lib/sourceBridges.ts` — pure parsers and mappers for AutoGPT, n8n, Twenty and Huginn. No runtime, network or Convex imports.
- `src/lib/emailDeliverability.ts` — pure deliverability check and classification helpers.
- `src/lib/wildworkBridges.ts` — the Wildwork plug-in entry point (`buildWildworkWorkerDraft`). It reuses the five existing bridge functions under Wildwork names, adds a starting foundation and review stop, and never runs third-party code. No parsing logic is duplicated.
- `src/components/gwg/WorkerBuildPanel.tsx` — Wildwork builder mode `Import a workflow or plan` that tests an import with `buildWildworkWorkerDraft` and queues a named company draft.
- `src/components/gwg/OpenSourceBridgesDemo.tsx` — interactive demo tab (`Open-source bridges`) with one panel per repository.
- `THIRD-PARTY-NOTICES.md` and `docs/third-party/` — licence position and upstream licence texts for every bridge source used in this demo.

### How each bridge works

**AutoGPT — plan to approved steps.** A goal and a plain-text plan become ordered GWG steps. Each line is classified: reads are `read_only`, sends/writes/updates are `draft_for_review`, and shell, payment, deploy or delete steps are `blocked`. The plan is never auto-approved (`autoApproved: false`).

**n8n — workflow to blocks.** An exported workflow JSON (`name`, `nodes`, `connections`) is read as data. Node types map to GWG blocks: triggers and HTTP reads to read-only lookups, email/CRM steps to drafts for review, database writes to proposed record changes, and code/shell nodes to blocked. The workflow is never executed and no n8n code is copied.

**Twenty — read-only lookup.** Only `people`, `companies` and `opportunities` are accepted. The lookup returns the fields GWG may read and states `writeBack: false`. Draft notes are marked `status: "draft"` and `requiresApproval: true`.

**check-if-email-exists — four-step check.** Clean-room port of the check order: syntax, disposable domain, role account, free mailbox, then mail records via an injected resolver. Verdicts are `deliverable`, `risky`, `undeliverable` or `unknown`. A missing resolver never guesses.

**Huginn — monitor to event record.** Read-only agent types (for example `WebsiteAgent`) become one dated event record with the finding, source label and `approvedBy: null`. Shell, command and script agent types return `status: "blocked"`.

## Worker voice and conversation

| Project | Licence | Role | Status in GWG |
| --- | --- | --- | --- |
| Kokoro-82M | Apache-2.0 | On-file GWG library voices. Same engine as classroom narration | In use: the demo plays pre-rendered Kokoro-82M clips; the media worker renders classroom narration (pinned ids `af_heart`, `am_michael`, `bf_emma`, `af_bella`, `bm_george`) |
| LiveKit Agents | Apache-2.0 | Realtime speech-to-speech conversations with interruption and turn taking | Recommended production adapter for live spoken conversation |
| Pipecat | BSD-2-Clause | Alternative realtime voice pipeline with swappable speech, model and transport services | Alternative production adapter |
| OpenVoice | MIT | Tone and timbre cloning for an employee's own recorded voice | Candidate for private voice enrolment with consent |
| Chatterbox | MIT | Expressive zero-shot voice cloning from a short reference clip | Candidate for private voice enrolment with consent |
| F5-TTS | MIT | Reference-clip voice cloning and natural prosody | Research candidate |
| Piper | MIT | Fast local voices for low-resource devices and offline rooms | Candidate for offline narration |

### What is implemented now

- **Voice policy** (`src/convex/workerVoicePolicy.ts`): five library voices plus `custom` ("My own voice"). A stored row keeps only the voice choice, never a fixed workflow.
- **Demo tab** (`src/components/gwg/WorkerVoiceDemo.tsx`): five library voice cards that play Kokoro-82M neural clips ("Hear voice"), custom recording and upload with local playback, and a conversation room with microphone speech-in, typed fallback, and spoken replies from the same Kokoro voice clips.
- **Voice clips** (`public/audio/voices/`): one rendered MP3 per library voice and scripted line, built in the platform repo by `scripts/regenerate-voice-audio.ts`. Each file is tagged with the engine, voice id, transcript and settings fingerprints. The demo plays these clips instead of browser speech, so the voice sounds the same on every device. Model weights are not committed. Run `npm run check:voice` to check the clip files against the current voice policy and script lines.
- **Dialogue helper** (`src/lib/workerVoiceDialogue.ts`): voice clip map, browser speech recognition adapter, and deterministic department-keyed replies. A worker never signs.

### What production adds

- On-demand server-side rendering of library voices in the media worker (Kokoro) for free text, in addition to the demo's pre-rendered script clips.
- A realtime voice adapter (LiveKit Agents or Pipecat) for live speech-to-speech conversations where a person can interrupt, ask again or switch to typing.
- Private voice enrolment with explicit consent and deletion, using an open cloning model or a licensed voice provider.
- Storage and access control for a custom voice sample, kept private to the employee's account and used only by their Wildwork worker.

## Demo coverage

- `World of Workers` tab (`src/components/gwg/WorldOfWorkersDemo.tsx`)
  - **One AI workforce** — why Wildwork, the coordination and workforce development thesis, and the three levels of GWG.
  - **Departments** — ten department realms with bespoke art, fixed jobs, workflows, tools, routines and learning standards.
  - **Team room** — talk to a department worker, send a request, see a handoff or named approval, run a routine and watch the shared activity log.
  - **Build & plug in** — name and voice a worker from the foundation, build a new worker on the GWG foundation inside the security rules, plug in an agent or bot built in another app, or import an n8n workflow, AutoGPT plan, Twenty lookup, Huginn monitor or email check through the existing bridge adapters; then propose a new role, company admin approves, and the idea joins the company build queue.
  - **Voice & conversation** — library and custom voices, talk or type, production flow and the voice repo table.
- `Open-source bridges` tab (`src/components/gwg/OpenSourceBridgesDemo.tsx`) — one interactive panel per repository plus the licence summary.
- In the signed-in platform, anyone proposes a new role, a company admin reviews it, and approved ideas join the company build queue.
