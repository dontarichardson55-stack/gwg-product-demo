# GWG Product Demo

Public, static demo of GWG workforce development infrastructure. The landing
page is a GWG company and product page in deep sea, royal blue, silver and gold.
It has a working product window, a proficiency loop, one learner section, an
SOP-to-session studio model, a process tools section, governance, integrations,
a short why section, a demo request form and questions. It names no customers
and shows no customer logos, real learners, real scores, dates or verification
IDs.

The product shown has two connected engines: a **pedagogy engine** (fixed
start, private practice, coach hint, timely review, named-reviewer proof) and
**governed process tools** (Task Miner, governed bot gateway,
SOP-to-Curriculum drafts, Builder Copilot, FDE loop and coach/reviewer
guardrails). The demo makes both visible without connecting to a live system.

The demo makes one commercial ask: request a demo. The form captures a work
email, company, role family, team size and an optional note. A GWG lead replies
to arrange a working session. No seat minimum or deployment promise appears on
the page.

This is an evaluation demo, not a production workspace. It has no accounts and
no customer data. The only persisted data is the demo request itself, stored in
the site's D1 database. Every learner, score, date and record in the interactive
sample is illustrative. The logistics company profile comes from public
material; nothing here was supplied by or connected to a customer system of
record.

## Routes

| Route | Surface | What it shows |
|---|---|---|
| `/` | Landing | Hero product window, proficiency loop, learner experience, SOP-to-session studio, why GWG, governance, integrations, demo request and questions. GWG product model only; freight examples live inside the demo. |
| `/guest` | Classroom | The illustrative Fracht Group classroom: the four-stage DG acceptance route — briefing, practice drill, manager checkpoint and sealed evidence — a learner route card and cited demo chat. |
| `/walkthrough` | Studio | The illustrative Fracht Group workspace: overview, people, programs, learning, practice, evidence, classroom studio, process tools (pedagogy view, Task Miner, governed gateway, SOP to draft, FDE loop), build layer (bot gateway, API and MCP, Builder Kit and Copilot, Network, private install at `?view=build`), learning coach, documents, platform additions, workforce and administration. Includes a working local search and session publish flow. |
| `/dashboard` | Studio | Alias of `/walkthrough` for links that use the dashboard path. |
| `/auth` | Notice | Explains why sign-in is not part of the public demo. |
| `/content` | Notice | Explains that the catalog belongs to a signed-in workspace. |
| `/verify` | Notice | Explains that credential verification needs a live record. |
| `*` | Notice | Not-found page for anything outside the public demo. |

The app uses `BrowserRouter`. `deploy.json` sets `spa: true`, so direct links to
any of these routes fall back to `index.html` on the static host.

Every classroom stage and studio section is clickable and populated with
illustrative data. Ori's chat uses a small local intent script with cited sample
sources so it answers immediately during a demo; it is not a live model and does
not read or write any record.

## Demo request endpoint

`worker.js` serves the assets, adds the baseline security headers and handles
`POST /api/demo-request` before the asset fallback. The endpoint validates the
same fields as the form, bounds them, dedupes the same email/company/role
request and writes one row to D1:

```sql
CREATE TABLE IF NOT EXISTS demo_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  org_label TEXT NOT NULL,
  email TEXT NOT NULL,
  role_family TEXT NOT NULL,
  seats INTEGER NOT NULL,
  problem TEXT,
  source TEXT NOT NULL DEFAULT 'demo'
);
```

The Worker creates the table and a unique index on the first request. It stores
no learner data, no password and no token. The D1 binding is `DB`; the Freebuff
Sites project must bind a D1 database with that name, because `deploy.json` does
not create it. If the binding is missing, the endpoint returns a plain error
instead of pretending the request was saved.

## Run and build

```bash
npm ci
npm run dev
```

Create the production build with:

```bash
npm ci
npm run build
```

`npm run build` runs `tsc --noEmit` and Vite, and writes the static site to
`dist/`. `npm run typecheck` runs the type check on its own.

## Deploy — separate from GitHub

The public demo is served by **Freebuff Sites** at:

**https://site-8e6560c9dfa4461580555dfe3175d3d0.freebuff.page/**

**GitHub and Freebuff Sites are separate release surfaces.** Pushing to `main`
does not publish the demo. This repository has no GitHub Actions deployment.
The live site is updated from the built `dist/` through the Freebuff Sites
project, using `deploy.json` and `worker.js`.

Every update must reach both surfaces: deploy `demo/dist` to Freebuff Sites and
push the same change to GitHub (`dontarichardson55-stack/gwg-product-demo` for
the standalone demo and `dontarichardson55-stack/binary-decision-platform-GWG`
for the full workspace). See `AGENTS.md` at the workspace root.

`deploy.json` defines the Worker entry point, compatibility date, asset
directory and SPA fallback. The Worker's CSP blocks framing (`frame-ancestors
'none'`) because the page collects a work email.

## Research trail

The landing names no vendors and displays no customer logos or testimonials. It
uses the structural language of a modern enterprise platform — a dark gradient
hero, a layered product surface, one learner editorial image, an SOP-to-session
studio, a governance control room and an integration registry — with GWG's own
information. Public competitor pages from Schoox, Cornerstone OnDemand and
Docebo were reviewed for structure, language and motion patterns. No assets,
copy, logos or claims were copied.

The page cites no external research. It describes the product model. The
interactive practice question is a sample and is labelled as one; it is not a
certification or compliance ruling. No vendor is named on the page.

## Brand

The landing page uses deep sea `#03111D` and `#08283F`, royal blue `#2447C9`,
gold `#F0C24B`, silver `#C8D3DD` and `#EEF2F6`, mist `#F4F8FC`, near-black ink
and white, with Archivo Variable for display and body text. Rounded panels, soft
gradients, layered product UI and a document record are the central surfaces.
The learner section uses one generated editorial photograph; it depicts no
customer or employee.

The logo keeps the GWG concentric-ring mark and uses navy `#12224A`, blues
`#2E9BF0`, `#5CB6F5`, `#8CCBF8`, `#BFE0FC`, and brass `#CFA445`. Use
`src/assets/logo.svg` for the app mark and `public/logo.svg` for the favicon.
Keep the two files identical.

## Source layout

- `src/main.tsx` — public router and route surfaces.
- `src/pages/GwgLanding.tsx` — the public landing page and its interactive modules: mega menu, product window, proficiency loop, learner model, SOP-to-session studio, governance control room, integration registry, why section and questions.
- `src/components/DemoRequestForm.tsx` — the landing form; posts to `/api/demo-request`.
- `worker.js` — asset serving, security headers and the D1 demo request endpoint.
- `src/gwg-next.css` — the landing design system and responsive rules, scoped to `.gx2`.
- `src/gwg-landing.css` — the earlier public notice styles, retained for `DemoNotice`.
- `../src/data/gwgLandingData.ts` — the factual landing model: nav, proficiency loop, learner home, governance, integrations, practice question, principles and FAQs. Shared with the platform landing, not copied. No customer values; the learner image is illustrative.
- `../src/components/gwg/LandingVisuals.tsx` — the landing visuals, shared with the platform landing and imported directly so the two copies cannot drift apart.
- `src/pages/DesignStudy.tsx` — Fieldwork landing, shared brand, design-study switcher and retained legacy studies.
- `src/pages/FieldworkClassroom.tsx` — four-stage classroom, drill, checkpoint, seal and record download.
- `src/pages/FieldworkStudio.tsx` — twelve-section studio, session composer, mode/evidence state and local command search.
- `src/components/gwg/ProcessToolsDemo.tsx` — local five-tab process tools demo: pedagogy engine visibility, Task Miner review, governed gateway approvals and audit rows, SOP-to-Curriculum draft approval and the FDE loop.
- `src/components/gwg/BuildOnGwgDemo.tsx` — local five-tab build-layer demo (bot gateway, API and MCP scopes, Builder Kit and Copilot, Network fee caps and review, private install boundary) with the core purpose shown as preserved throughout.
- `src/pages/FieldworkOri.tsx` — scripted, cited Ori chat used in the classroom and studio coach.
- `src/components/gwg/PlatformAdditions.tsx` — the local platform-addition demo: practice authoring and SCORM item mapping.
- `src/pages/FieldworkBrand.tsx` — shared Fieldwork brand lockup for the classroom and studio.
- `src/design-study.css` — Fieldwork layout, type, palette and responsive rules.
- `src/pages/DemoNotice.tsx` — notice pages for signed-in and backend-backed routes.
- `src/lib/connections.tsx` — local connection-demo state used by the public shell.
- `src/components/gwg/bits.tsx` — the shared `GwgLogo` and other GWG UI primitives.
- `src/assets/logo.svg`, `public/logo.svg` — the app mark and favicon.
- `deploy.json` — Worker entry point, asset directory and SPA fallback.

## Demo add-ons

The demo landing includes a **Build on GWG** section and the workspace adds a
local-state **Build on GWG** view (`/walkthrough?view=build`), alongside the
process-tools section. Together with the classroom, studio, guest tours and
notice pages they show both engines and the governed build layer: the core
purpose stays fixed while companies build on top. Every view is illustrative
and local-state only; it never calls a live model or writes to a real system.
See `docs/demo-addons-and-language.md` at the repository root for the full
determination and copy rules.

## Data boundary

The landing page contains no customer names, logos, real learners, real scores,
real dates or real records. The interactive classroom and studio present Fracht
Group as the demo customer workspace and contain illustrative, invented records
only. The demo does not read from or write to a customer's forwarding, HR or
document systems. Do not add customer data, credentials, private platform source,
or invented proof to this repository.
