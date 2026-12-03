# GWG Product Demo

Public, static demo of the GWG workforce-development platform. The landing page
uses a factual capability-record direction: cool paper, ink, deep-sea blue,
royal blue and signal yellow, with an interactive evidence chain, three record
views, scorecard anatomy, public-verification boundaries, scope, a cited market
comparison, a 4–6-week (about two months) first-cohort pilot section and
questions. The landing contains no
customer logos, customer names, invented learners, scores, dates, counts or
verification IDs. The interactive classroom and studio retain the logistics
sample workspace, where every record is explicitly illustrative.

This is an evaluation demo, not a production workspace. It has no accounts, no
backend, no database and no customer data. Every learner, score, date and record
in the interactive sample is illustrative. The logistics company profile comes
from public material; nothing here was supplied by or connected to a customer
system of record.

## Routes

| Route | Surface | What it shows |
|---|---|---|
| `/` | Landing | The factual GWG product-model landing page: the problem, the evidence chain, one record in three views, scorecard anatomy, verification boundaries, scope, market context, a 4–6-week (about two months) first-cohort pilot section and questions. No customer proof or invented records. |
| `/guest` | Classroom | The illustrative logistics classroom: the four-stage DG acceptance route — briefing, practice drill, manager checkpoint and sealed evidence, with Ori's cited demo chat. |
| `/walkthrough` | Studio | The illustrative logistics workspace: overview, people, programs, learning, evidence, classroom studio, learning coach, documents, workforce and administration. Includes a working local search and session publish flow. |
| `/dashboard` | Studio | Alias of `/walkthrough` for links that use the dashboard path. |
| `/design` | Design study | Internal switcher for the retained Fieldwork landing, classroom and studio studies. Not linked from public navigation. |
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
project, using `deploy.json` and `worker.js`. A GitHub commit and a Sites
deployment are separate steps and should be checked separately.

`worker.js` adds the baseline security headers and the public-demo CSP.
`deploy.json` defines the Worker entry point, compatibility date, asset
directory, and SPA fallback. The CSP allows framing only from `self` and
Freebuff-owned origins so the demo can render in Freebuff's preview panel.

## Research trail

The landing's market-context section was written after reviewing the public
pages of KnowledgeCity, Docebo, Workday and ServiceNow. It makes a
category-level comparison, not a feature audit, and displays no vendor logos.
Earlier design research reviewed the public pages of 360Learning, Axonify,
Multiverse, Intrepid, Enboarder, Cornerstone, Degreed, Sana, Guild, SAP
SuccessFactors, TalentLMS and Litmos. The common pattern was a dark gradient
hero, a logo wall, a badge row, three feature cards and a product screenshot.
Those patterns were deliberately rejected. The page instead leads with a product
model, an evidence chain and a verifiable record.

GitHub repositories reviewed for interface, type and motion patterns included
[shadcn-ui/ui](https://github.com/shadcn-ui/ui),
[radix-ui/primitives](https://github.com/radix-ui/primitives),
[motiondivision/motion](https://github.com/motiondivision/motion),
[nolly-studio/cult-ui](https://github.com/nolly-studio/cult-ui),
[ubuwaits/beautiful-web-type](https://github.com/ubuwaits/beautiful-web-type),
[cruip/open-react-template](https://github.com/cruip/open-react-template) and
[ant-design/ant-design-landing](https://github.com/ant-design/ant-design-landing).
No template was copied and no new UI framework was added; the landing uses the
repository's existing React/Vite setup.

Market claims on the page are linked to their sources: the
[ATD 2026 State of the Industry](https://s3.us-east-1.amazonaws.com/files.astd.org/ProductFiles/53645545/192605+SOIR+2026-Whitepaper-v3.pdf),
the [TalentLMS 2026 L&D Report](https://www.talentlms.com/research/learning-development-report-2026),
the [Perceptyx 2026 State of Learning & Development](https://go.perceptyx.com/state-of-learning-and-development-2026-web-report),
[KnowledgeCity](https://www.knowledgecity.com/),
[Docebo](https://www.docebo.com/platform),
[Workday HCM](https://www.workday.com/en-us/products/human-capital-management/overview.html)
and [ServiceNow Talent Development](https://www.servicenow.com/products/talent-development.html).

## Brand

The landing page uses a flat editorial system: cool paper `#F4F6F7`, ink
`#08141C`, deep-sea / primary `#0B3B5C`, royal `#1D4ED8`, signal yellow
`#F2C94C`, silver `#E7EDF0`, muted `#5B6872` and white `#FFFFFF`, with a
Fraunces / Archivo / IBM Plex Mono type pairing. There are no gradients or
decorative glass surfaces. The product model and the evidence chain are the
central artifacts. The classroom and studio retain the earlier Fieldwork palette
(paper, ink, navy, blue and brass).

The logo keeps the GWG concentric-ring mark and uses navy `#12224A`, blues
`#2E9BF0`, `#5CB6F5`, `#8CCBF8`, `#BFE0FC`, and brass `#CFA445`. Use
`src/assets/logo.svg` for the app mark and `public/logo.svg` for the favicon.
Keep the two files identical.

## Source layout

- `src/main.tsx` — public router and route surfaces.
- `src/pages/GwgLanding.tsx` — the public capability-record landing page and its interactive modules.
- `src/gwg-landing.css` — landing-only design system and responsive rules, scoped to `.gwg26`.
- `src/data/gwgLandingData.ts` — the factual landing model: evidence stages, role views, scorecard fields, buyer questions, scope, category comparison, market notes, FAQs and sources. No sample people or customer values.
- `src/pages/DesignStudy.tsx` — Fieldwork landing, shared brand, design-study switcher and retained legacy studies.
- `src/pages/FieldworkClassroom.tsx` — four-stage classroom, drill, checkpoint, seal and record download.
- `src/pages/FieldworkStudio.tsx` — ten-section studio, session composer, mode/evidence state and local command search.
- `src/pages/FieldworkOri.tsx` — scripted, cited Ori chat used in the classroom and studio coach.
- `src/pages/FieldworkBrand.tsx` — shared Fieldwork brand lockup for the classroom and studio.
- `src/design-study.css` — Fieldwork layout, type, palette and responsive rules.
- `src/pages/DemoNotice.tsx` — notice pages for signed-in and backend-backed routes.
- `src/lib/connections.tsx` — local connection-demo state used by the public shell.
- `src/components/gwg/bits.tsx` — the shared `GwgLogo` and other GWG UI primitives.
- `src/assets/logo.svg`, `public/logo.svg` — the app mark and favicon.
- `worker.js`, `deploy.json` — static hosting, security headers and SPA fallback.
- `src/pages/Landing.tsx`, `src/pages/Guest.tsx` — legacy screens retained for reference; they are not routed by the current demo.

## Data boundary

The landing page contains no customer names, logos, learners, scores, dates or
records. The interactive classroom and studio contain illustrative logistics
samples only. The demo does not read from or write to CargoWise, Workday,
SharePoint, or any other system of record. Do not add customer data, credentials,
private platform source, or invented proof to this repository.
