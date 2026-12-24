# Zebra TechDocs Assistant (`v0.63.0`)

![Version](https://img.shields.io/badge/version-v0.63.0-0284C7?style=flat-square)
![CWS Pure ZIP](https://img.shields.io/badge/CWS_Pure-53_files_%C2%B7_468%2C478_B-16A34A?style=flat-square)
![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Pending_Review-0284C7?style=flat-square)
![Local Storage](https://img.shields.io/badge/storage-%240%2Fmo_local_browser-059669?style=flat-square)

**Run a true autonomous Google Swarm inside a docked `Conversation | Swarm` split workbench (`Overview | Board | Members | Graph`), replay a recorded live `v0.63.0-r4` autonomous Swarm run with no AI key required, explore a built-in 6-Case Verified Sample Study, launch instant checks from `popup.html`, run eight zero-key writer checks, customize resizable split panes and Theater mode, and draft cited replies from version-specific documentation.** The extension operates locally in Chrome or Firefox (`$0/mo` local browser storage — no separate database or server required). It does not publish answers or edit official Zebra documentation.

[Extension guide and screenshots](https://1235357.github.io/zebra-public-site-archive/extension.html) · [Read the research report](https://1235357.github.io/zebra-public-site-archive/) · [Report and case data source](https://github.com/1235357/zebra-public-site-archive) · [Changelog](CHANGELOG.md)

<img src="figures/extension-data-boundary.svg" alt="What stays in Chrome, what goes to the configured provider, and what a reviewer exports" width="860">

## Start immediately (no AI key required)

1. Use Chrome `120+` in a test profile permitted by your organization. Open `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, and select this repository’s [`src/`](src/) folder (or unzip [`techdocs-research-harness-v0.63.0-cws.zip`](techdocs-research-harness-v0.63.0-cws.zip), which holds the exact same **53 files** byte-for-byte, `468,478` bytes, SHA-256 `b7ceb948be3b8bea1bce062b82eb7ac80f5ba08b29cfb081d8f5bd43989f3fb4`; verify via [`SHA256SUMS`](SHA256SUMS)).
2. Click the **Zebra TechDocs Assistant** toolbar icon to open the instant `popup.html` launcher — run a quick check on the open Zebra TechDocs tab right inside the popup, open the side panel, or click **↗ Full Tab** (or press `Alt+Shift+H`).
3. Open **Swarm** (`Overview | Board | Members | Graph`) to replay the redacted **recorded live `v0.63.0-r4` autonomous Swarm run** immediately with zero API key required — step through all `116` posts across `4` semantic threads with the replay scrubber (`Prev / Play / Next / Slider / End`), search `Members` and inspect partitions, pan/zoom the `@mention` graph, or export the sanitized 4-file bundle.
4. Run **Quick Guide Check (No Key)** on **Ask & Audit** (active Zebra TechDocs tab, pasted text, or built-in `StageNow 5.4` / `DataWedge 15.0` samples) to execute all **8 zero-key deterministic checks** (symbol-name mismatch, edition-banner mismatch, unpinned `latest` cross-link, upload/source direction conflict, copy-pasted return description mismatch, stale older-edition link, archive redirect stub, and parameter/return type-declaration mismatch), then copy the writer checklist.
5. Explore the interactive 3D **Knowledge Map** (Quick-Jump selector, hover preview cards, double-click zoom, Theater maximize mode, visible splitter guide lines, and split red/green word-level diffs) and **Report & Replies** (three executive takeaways, clickable KPI cards and chart bars with sub-group dividers, resizable split panes, density and `A−/A/A+` reading size controls, search/facets/sort with reviewer **Undo**, ready replies, and HTML/Markdown/CSV/Excel/JSON exports).
6. For a **new live analysis**, open **Settings**, enter your organization-approved **Google Gemini** or **OpenAI** API key (plus an optional independent Verifier Model key; stored in temporary browser memory only), click **Test Connection**, check the public-source confirmation box above the start button on **Ask & Audit**, and run your question, forum audit, or Swarm run. Never enter internal support tickets or customer secrets.

## Honest recorded Swarm benchmark summary (`v0.63.0-r4`)

Redacted live autonomous run on a single local open-weights model (live campus-node run, no dev tokens or private transcripts):

- **Scope & routing:** **`9` adjudicated real Zebra developer questions** (`ADHOC-real-eb-btnbar1` version `"1.7"` honestly skipped as `ARCHIVE_EMPTY_STUB`), **`4` semantic threads** (`Intake & Linting`, `Case Audits`, `Blind Verification`, `Synthesis & Drafts`), **`18` members** (`3` blind scalar verifier shards: `verifier-1..3`), **`22` tasks** (`18` done, `4` stopped), and **`116` board posts** across `7` channels (`#main` 50, `#intake` 2, `#docs` 5, `#cases` 10, `#verify` 13, `#review` 35, `#patterns` 1).
- **Decisions, lint & drafts:** **`20/20` 8-rule `@docs` cached-HTML lint** (`7H/2M/0L`), **`4` `DOCUMENTATION_REVIEW_CANDIDATE` / `1` `NO_CHANGE_CANDIDATE` / `4` `UNRESOLVED`**, **`3` clean verified drafts + `1` quarantined** (`ADHOC-real-sn-filemgr` `ORIGINAL_EXCERPT_NOT_VERBATIM`), `coordinatorLlmCalls: 44` (cap `60`), `liveSnapshotsCaptured: 638`, `wakeStats: 116/53/51/1/0/0/0`.
- **Limitations:** **`isCrossModel: false`** (single local open-weights model — not yet a cross-model verification run); `ADHOC-real-eb-btnbar1` (`1.7`) skipped as `ARCHIVE_EMPTY_STUB`; `ADHOC-real-sn-filemgr` draft quarantined by the verbatim-excerpt gate; not device-tested.

| Swarm Overview (v0.63.0-r4 Preview) | Expanded Quote Provenance & Split Diff |
| :--- | :--- |
| [![Swarm Overview preview showing 4 semantic threads, 18 of 22 tasks done, and neutral Replay indicator](screenshots/archived-run-overview.png)](screenshots/archived-run-overview.png) | [![Expanded StageNow 5.4 card showing split red/green word-level diff and three verified source quotes](screenshots/screenshot-5-quote-provenance-1280x800.png)](screenshots/screenshot-5-quote-provenance-1280x800.png) |
| Docked `Conversation \| Swarm` workbench with 4 semantic threads (`Intake & Linting`, `Case Audits`, `Blind Verification`, `Synthesis & Drafts`). | Expand any card to compare split red/green diffs beside verified source quotes and direct official links. |

Also see [`screenshots/console.png`](screenshots/console.png) (`Ask & Audit` + `Quick Guide Check`), [`screenshots/screenshot-2-zero-url-scout-1280x800.png`](screenshots/screenshot-2-zero-url-scout-1280x800.png) (interactive 3D `Knowledge Map`), and [`screenshots/screenshot-4-outcome-b-cases-1280x800.png`](screenshots/screenshot-4-outcome-b-cases-1280x800.png) (`Report & Replies` 60-second summary & reconciled charts with sub-group dividers).

## Security, storage & scope

- **`$0/mo` local browser storage:** No separate database or backend server; export a JSON backup from **Settings** or a 4-file bundle from **Swarm** anytime.
- **Zero-wildcard HTTPS-only store manifest:** Optional host permissions are restricted strictly to `techdocs.zebra.com`, `developer.zebra.com`, `generativelanguage.googleapis.com`, and `api.openai.com`.
- **RAM-only API keys & CWS sanitization:** Optional keys (including independent Verifier Model keys) live strictly in temporary browser session memory and are excluded from all exports; all 4 verifier dev controls are stripped from the CWS-pure build.
- [Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp) · Review pending; store installation has not yet been independently confirmed.

## Source map (`53` exact CWS-pure files in `src/`)

[`src/manifest.json`](src/manifest.json) declares permissions. [`src/popup.html`](src/popup.html), [`src/popup.css`](src/popup.css), and [`src/popup.js`](src/popup.js) provide the instant toolbar launcher. [`src/harness.html`](src/harness.html), [`src/console.css`](src/console.css), and [`src/console-ui.mjs`](src/console-ui.mjs) define the 5-view interactive workbench. [`src/swarm/`](src/swarm/) (7 modules: `swarm-board.mjs`, `swarm-wake.mjs`, `swarm-tools.mjs`, `swarm-runtime.mjs`, `swarm-ui.mjs`, `swarm.css`, `swarm-recorded-run.mjs`) implements the true autonomous Google Swarm engine, 7-channel routing, blind verifier shards, docked split workbench UI, `@monitor` watchdog, and sanitized `v0.63.0-r4` replay. [`src/word-diff.mjs`](src/word-diff.mjs) computes split red/green word-level diffs. [`src/archive-detect.mjs`](src/archive-detect.mjs) and [`src/doc-linter.mjs`](src/doc-linter.mjs) run the eight zero-key writer checks. [`src/showcase-run.mjs`](src/showcase-run.mjs) ships the built-in 6-case verified sample study. [`src/universe-model.mjs`](src/universe-model.mjs) and [`src/universe-canvas.mjs`](src/universe-canvas.mjs) power the interactive 3D Knowledge Map. [`src/agent-orchestrator.mjs`](src/agent-orchestrator.mjs) coordinates live multi-stage runs. [`figures/`](figures/) contains editable Draw.io diagrams and SVGs.

Independent student research — not official Zebra documentation. See [LICENSE](LICENSE) for the source license. Zebra product and documentation names belong to their respective owners.
