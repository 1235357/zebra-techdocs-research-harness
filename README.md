# Zebra TechDocs Assistant (`v0.62.0`)

**Run a native 1:1 Google Swarm 4-tab studio (`Overview | Board | Members | Graph`), replay a recorded real 10-case Zebra Swarm benchmark with no AI key required, explore a built-in 6-Case Verified Sample Study, launch instant checks from `popup.html`, run eight zero-key writer checks, customize resizable split panes and Theater mode, and draft cited replies from version-specific documentation.** The extension operates locally in Chrome or Firefox (`$0/mo` local browser storage — no separate database or server required). It does not publish answers or edit official Zebra documentation.

[Extension guide and screenshots](https://1235357.github.io/zebra-public-site-archive/extension.html) · [Read the research report](https://1235357.github.io/zebra-public-site-archive/) · [Report and case data source](https://github.com/1235357/zebra-public-site-archive)

<img src="figures/extension-data-boundary.svg" alt="What stays in Chrome, what goes to the configured provider, and what a reviewer exports" width="860">

## Start immediately (no AI key required)

1. Use Chrome `120+` in a test profile permitted by your organization. Open `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, and select this repository’s [`src/`](src/) folder (or unzip [`techdocs-research-harness-v0.62.0-cws.zip`](techdocs-research-harness-v0.62.0-cws.zip), which holds the exact same **53 files** byte-for-byte, SHA-256 `9498d5015b503a1f2ab6344d1ba0ac4b0b9efd96b1ad2b0aee78bb5a3548c154`).
2. Click the **Zebra TechDocs Assistant** toolbar icon to open the instant `popup.html` launcher — run a quick check on the open Zebra TechDocs tab right inside the popup, open the side panel, or click **↗ Full Tab** (or press `Alt+Shift+H`).
3. Open **Swarm** (`Overview | Board | Members | Graph`) to replay the redacted **recorded real 10-case Zebra Swarm run** immediately with zero API key required — step through posts with the replay scrubber (`Prev / Play / Next / Slider / Live`), inspect the `@mention` graph, or export the sanitized 4-file bundle.
4. Run **Quick Guide Check (No Key)** on **Ask & Audit** (active Zebra TechDocs tab, pasted text, or built-in `StageNow 5.4` / `DataWedge 15.0` samples) to execute all **8 zero-key deterministic checks** (symbol-name mismatch, edition-banner mismatch, unpinned `latest` cross-link, upload/source direction conflict, copy-pasted return description mismatch, stale older-edition link, archive redirect stub, and parameter/return type-declaration mismatch), then copy the writer checklist.
5. Explore the interactive 3D **Knowledge Map** (Quick-Jump selector, hover preview cards, double-click zoom, Theater maximize mode, visible splitter guide lines, and split red/green word-level diffs) and **Report & Replies** (three executive takeaways, clickable KPI cards and chart bars with sub-group dividers, resizable split panes, density and `A−/A/A+` reading size controls, search/facets/sort with reviewer **Undo**, ready replies, and HTML/Markdown/CSV/Excel/JSON exports).
6. For a **new live analysis**, open **Settings**, enter your organization-approved **Google Gemini** or **OpenAI** API key (stored in temporary browser memory only), click **Test Connection**, check the public-source confirmation box above the start button on **Ask & Audit**, and run your question, forum audit, or Swarm run. Never enter internal support tickets or customer secrets.

## Honest recorded 10-case benchmark summary (`v0.62.0-r3`)

Redacted live run over **10 real Zebra developer questions** (`14/14` official TechDocs pages fetched live; single local open-weights model with fresh-context isolated `@verifier`):

- **Runtime & spend:** `250.71s` (`250,251 ms`), `281,068` tokens (`270,388` prompt / `10,680` completion), `63` LLM calls (`41` native tool calls, `0` JSON-fallback).
- **Decisions & quality:** **`6/10` `DOC_REVIEW_CANDIDATE`** (all `6` with verified drafts), `0` `NO_CHANGE_CANDIDATE`, `4/10` `UNRESOLVED` (all `INSUFFICIENT` vs `INSUFFICIENT`), **`10/10` analyst & verifier `schemaValid`**, **`0` errors / rejected citations / raw JSON leaks / `@monitor` stalls**, and `4` patterns (`1` established cross-product `TASK_PATH_FINDABILITY` across `3` DataWedge & StageNow cases).
- **Limitations:** Same-model fresh-context `@verifier` (not yet a cross-model check); `NO_CHANGE_CANDIDATE` dropped to `0` (`negativeControlCount: 0`); `humanFindApply` differed between roles on `3` cases; not device-tested.

| Swarm Overview (Recorded 10-Case Replay) | Expanded Quote Provenance & Split Diff |
| :--- | :--- |
| [![Swarm Overview showing 10 of 10 tasks done, idle Running 0 counter, Board 70 badge, and completed Coordinator card](screenshots/archived-run-overview.png)](screenshots/archived-run-overview.png) | [![Expanded StageNow 5.4 card showing split red/green word-level diff and three verified source quotes](screenshots/screenshot-5-quote-provenance-1280x800.png)](screenshots/screenshot-5-quote-provenance-1280x800.png) |
| Inspect the 4-tab Swarm studio (`Overview \| Board \| Members \| Graph`) and export the sanitized 4-file bundle. | Expand any card to compare split red/green diffs beside verified source quotes and direct official links. |

Also see [`screenshots/console.png`](screenshots/console.png) (`Ask & Audit` + `Quick Guide Check`), [`screenshots/screenshot-2-zero-url-scout-1280x800.png`](screenshots/screenshot-2-zero-url-scout-1280x800.png) (interactive 3D `Knowledge Map`), and [`screenshots/screenshot-4-outcome-b-cases-1280x800.png`](screenshots/screenshot-4-outcome-b-cases-1280x800.png) (`Report & Replies` 60-second summary & reconciled charts with sub-group dividers).

## Security, storage & scope

- **`$0/mo` local browser storage:** No separate database or backend server; export a JSON backup from **Settings** or a 4-file bundle from **Swarm** anytime.
- **Zero-wildcard HTTPS-only store manifest:** Optional host permissions are restricted strictly to `techdocs.zebra.com`, `developer.zebra.com`, `generativelanguage.googleapis.com`, and `api.openai.com`.
- **RAM-only API keys:** Optional keys live strictly in temporary browser session memory and are excluded from all exports.
- [Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp) · Review pending; store installation has not yet been independently confirmed.

## Source map (`53` exact CWS-pure files in `src/`)

[`src/manifest.json`](src/manifest.json) declares permissions. [`src/popup.html`](src/popup.html), [`src/popup.css`](src/popup.css), and [`src/popup.js`](src/popup.js) provide the instant toolbar launcher. [`src/harness.html`](src/harness.html), [`src/console.css`](src/console.css), and [`src/console-ui.mjs`](src/console-ui.mjs) define the 5-view interactive workbench. [`src/swarm/`](src/swarm/) (7 modules: `swarm-board.mjs`, `swarm-wake.mjs`, `swarm-tools.mjs`, `swarm-runtime.mjs`, `swarm-ui.mjs`, `swarm.css`, `swarm-recorded-run.mjs`) implements the native 1:1 Google Swarm engine, 4-tab studio UI, `@monitor` watchdog, and recorded 10-case replay. [`src/word-diff.mjs`](src/word-diff.mjs) computes split red/green word-level diffs. [`src/archive-detect.mjs`](src/archive-detect.mjs) and [`src/doc-linter.mjs`](src/doc-linter.mjs) run the eight zero-key writer checks. [`src/showcase-run.mjs`](src/showcase-run.mjs) ships the built-in 6-case verified sample study. [`src/universe-model.mjs`](src/universe-model.mjs) and [`src/universe-canvas.mjs`](src/universe-canvas.mjs) power the interactive 3D Knowledge Map. [`src/agent-orchestrator.mjs`](src/agent-orchestrator.mjs) coordinates live multi-stage runs. [`figures/`](figures/) contains editable Draw.io diagrams and SVGs.

Independent student research — not official Zebra documentation. See [LICENSE](LICENSE) for the source license. Zebra product and documentation names belong to their respective owners.
