# GWG Product Demo

Public, static demo of GWG workforce development infrastructure. GWG turns real
work into proof of what people can do.

**Live demo:** <https://site-8e6560c9dfa4461580555dfe3175d3d0.freebuff.page/>

The demo shows the GWG product model. It is not connected to a customer system.
It has no accounts and no customer data. Every learner, score, date and record
is illustrative.

## What it shows

The Worker opens the Starwood platform showcase at `/platform/`:

- **`/platform/` — Landing page.** The Pyxis · World of Workers landing page,
  the same page as the signed-in platform: forest-galaxy hero, the Wild Worker
  cast, pillars, trust and the demo request form. The logo and the Home links
  return here from every page. The demo request form posts to
  `/api/demo-request`.
- **`/platform/?view=wildworkers` — Wild Workers page.** The public crew page
  with the full roster, routines, teams and trust band.
- **Workspace demo.** The dashboard, virtual classroom, learning path,
  programs, scorecards, evidence and proof, and the other workspace pages. Each
  page keeps the Starwood theme and shows its Wild Worker guide with a favorite
  trick and replay button. The top bar and sidebar move between the landing
  page and the dashboard. "Guest preview" opens the guest page, which links to
  the dashboard and the themed workspace pages.
- **Public pages** for sign-in, verify a scorecard, guest workspace and page not
  found. Every control is inert sample data unless noted; nothing else is
  stored.
- **Clean app paths** such as `/dashboard`, `/classroom`, `/learning`,
  `/scorecards`, `/wild-workers` and `/verify` redirect to the matching
  showcase view. Unknown paths, and retired internal paths such as `/owner`
  and `/admin/engineering`, land on the themed page-not-found view. `/`,
  `/index.html`, `/platform` and `/platform/index.html` redirect to
  `/platform/` and keep any showcase query string.
- **Assets and API routes** keep their own paths: `/assets/`, `/platform/assets/`,
  `/fonts/`, `/audio/`, `/logo.svg`, `/api/demo-request` and
  `/api/build-walkthrough`.

The showcase source lives in `showcase/` (`main.tsx`, `index.html` and
`vite.build.config.ts`). Its Starwood components, guides and theme are copies
in `src/` that match the platform repository.

The older standalone Vite app in `src/` still builds to `dist/` (for example
the demo request form and the build walkthrough view). `POST /api/demo-request`
stores a work email, company, role family and optional note in D1 so a GWG lead
can reply; it never receives learner data. `GET /api/build-walkthrough?track=<id>`
(`overview`, `agents`, `flows`, `classrooms` or `practice`) serves read-only
JSON from `shared/buildWalkthrough.js`, which the view also imports. The Worker
accepts no free text on that route and reads no database.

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

`npm run build` runs the voice clip check, the type check, builds the existing
demo app, then builds the Starwood showcase to `dist/platform/`. The Worker
serves `/platform/` from there. `npm run check:voice` runs the voice clip check
on its own: it verifies that the 85 clips in `public/audio/voices/` match the
current voice policy and script lines. `npm run typecheck` runs the type check
on its own.

## Demo data

This is an evaluation demo, not a production workspace. Do not add customer
data, credentials, private platform source or invented proof to this
repository.
