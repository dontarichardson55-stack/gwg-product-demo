# Third-party notices

GWG's standalone Wildwork demo adapts small portions of the open-source
projects below. Each adapted portion was renamed and rewritten for GWG
TypeScript, with no network, model or database call added. The upstream license
text for each project is in `docs/third-party/`. No code from AGPL, GPL,
Sustainable Use License or source-available projects is included in this
repository.

| Project | License | Copyright | GWG use |
| --- | --- | --- | --- |
| [huginn/huginn](https://github.com/huginn/huginn) | MIT | Andrew Cantino (Iteration Labs, LLC) | Read-only monitor to dated event record in `src/lib/sourceBridges.ts` (`parseHuginnMonitor`), exposed to the Wildwork builder in `src/lib/wildworkBridges.ts` (`buildWildworkWorkerDraft`); license at `docs/third-party/huginn-LICENSE.txt` |
| [reacherhq/check-if-email-exists](https://github.com/reacherhq/check-if-email-exists) | MIT | Reacher | Four-step contact check in `src/lib/emailDeliverability.ts` (`checkEmailDeliverability`), exposed to the Wildwork builder in `src/lib/wildworkBridges.ts` (`buildWildworkWorkerDraft`); license at `docs/third-party/check-if-email-exists-LICENSE.txt` |
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | MIT outside `autogpt_platform`; PolyForm Shield inside the platform folder | AutoGPT contributors | Goal and plan step classification in `src/lib/sourceBridges.ts` (`parseAutoGptPlan`), exposed to the Wildwork builder in `src/lib/wildworkBridges.ts` (`buildWildworkWorkerDraft`); clean-room adapter, no code from `autogpt_platform`; license at `docs/third-party/AutoGPT-LICENSE.txt` |
| [n8n-io/n8n](https://github.com/n8n-io/n8n) | Sustainable Use License (fair-code, not OSI) | n8n GmbH | Workflow JSON import mapped as data only in `src/lib/sourceBridges.ts` (`parseN8nWorkflow`), exposed to the Wildwork builder in `src/lib/wildworkBridges.ts` (`buildWildworkWorkerDraft`); no n8n source code or runtime copied; license at `docs/third-party/n8n-LICENSE.md` |
| [twentyhq/twenty](https://github.com/twentyhq/twenty) | Mostly AGPLv3, with commercial and MIT parts | Twenty.com | Read-only CRM lookup shapes and draft note in `src/lib/sourceBridges.ts` (`buildTwentyLookup`, `twentyDraftNote`), exposed to the Wildwork builder in `src/lib/wildworkBridges.ts` (`buildWildworkWorkerDraft`); no AGPL code copied and no write-back; license at `docs/third-party/twenty-LICENSE.txt` |

MIT projects (Huginn, check-if-email-exists, and the MIT parts of AutoGPT): the
MIT license text and copyright notice are included at
`docs/third-party/huginn-LICENSE.txt`,
`docs/third-party/check-if-email-exists-LICENSE.txt` and
`docs/third-party/AutoGPT-LICENSE.txt`. The n8n Sustainable Use License text is
at `docs/third-party/n8n-LICENSE.md`, and the Twenty AGPLv3 text is at
`docs/third-party/twenty-LICENSE.txt`.
