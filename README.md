# GWG Product Demo

Public, static demo of GWG workforce development infrastructure. GWG turns real
work into proof of what people can do.

**Live demo:** <https://site-8e6560c9dfa4461580555dfe3175d3d0.freebuff.page/>

The demo shows the GWG product model. It is not connected to a customer system.
It has no accounts and no customer data. Every learner, score, date and record
is illustrative.

## What it shows

- **`/` — Landing page.** The GWG suite, Classroom and Studio, connections,
  the build layer, personalized learning, controls and evidence, a demo
  request form and common questions.
- **`/guest` — Classroom.** An illustrative four-stage route: briefing,
  practice drill, manager checkpoint and signed evidence, with a learner route
  card and a cited demo chat.
- **`/walkthrough` — Studio.** An illustrative company workspace with people,
  programs, learning, practice, evidence, classroom studio, process tools, the
  build layer, a read-only build walkthrough and administration. `/dashboard`
  points to the same workspace.
- **`/auth`, `/content`, `/verify`** — Notices that explain why sign-in,
  content and verification are outside the public demo.

The landing page has one call to action: request a demo. The form collects a
work email, company, role family, team size and an optional note. It stores no
learner data, password or token.

The build walkthrough view reads a curated payload from
`GET /api/build-walkthrough?track=<id>` (`overview`, `agents`, `flows`,
`classrooms` or `practice`). The Worker serves read-only JSON, accepts no free
text and reads no database. The Worker and the view both import one shared
source module, `shared/buildWalkthrough.js`, which is listed in
`deploy.json`. When the route is not reachable, such as a plain Vite dev
server, the view uses the same module as its fallback.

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

`npm run build` runs the voice clip check, the type check and writes the static
site to `dist/`. `npm run check:voice` runs the voice clip check on its own: it
verifies that the 85 clips in `public/audio/voices/` match the current voice
policy and script lines. `npm run typecheck` runs the type check on its own.

## Demo data

This is an evaluation demo, not a production workspace. Do not add customer
data, credentials, private platform source or invented proof to this
repository.
