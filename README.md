# GWG Product Demo

Public, static demo of GWG workforce development infrastructure. GWG turns real
work into proof of what people can do.

**Live demo:** <https://site-8e6560c9dfa4461580555dfe3175d3d0.freebuff.page/>

The demo shows the GWG product model. It is not connected to a customer system.
It has no accounts and no customer data. Every learner, score, date and record
is illustrative.

## What it shows

The Worker opens the Starwood platform showcase at `/platform/`:

- **`/platform/` — Platform showcase.** A static sample of the platform with
  the Starwood theme and Wild Worker guides: the dashboard dock, 19 workspace
  pages, 10 owner console tabs, 9 backend routes and 5 public pages (sign-in,
  verify, page not found, owner sign-in and guest). Every control is inert
  sample data; it submits nothing and stores nothing.
- **Clean app paths** such as `/programs`, `/owner?tab=billing`,
  `/admin/engineering/finops`, `/auth`, `/verify` and `/guest` redirect to the
  matching showcase view. Unknown paths land on the themed page-not-found view.
  `/`, `/index.html`, `/platform` and `/platform/index.html` redirect to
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
