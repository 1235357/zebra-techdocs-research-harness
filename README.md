# Zebra TechDocs Assistant (`v0.61.0`)

**Explore verified Zebra TechDocs examples, launch instant checks from the toolbar popup, run eight zero-key writer checks with no AI key required, customize resizable split panes and Theater mode, and draft cited replies from version-specific documentation.** The extension operates locally in Chrome or Firefox (`$0/mo` local browser storage — no separate database or server required). It does not publish answers or edit official Zebra documentation.

[Extension guide and screenshots](https://1235357.github.io/zebra-public-site-archive/extension.html) · [Read the research report](https://1235357.github.io/zebra-public-site-archive/) · [Report and case data source](https://github.com/1235357/zebra-public-site-archive)

<img src="figures/extension-data-boundary.svg" alt="What stays in Chrome, what goes to the configured provider, and what a reviewer exports" width="860">

## Start immediately (no AI key required)

1. Use Chrome `120+` in a test profile permitted by your organization. Open `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, and select this repository’s [`src/`](src/) folder (or unzip [`techdocs-research-harness-v0.61.0-cws.zip`](techdocs-research-harness-v0.61.0-cws.zip), which holds the exact same 46 files byte-for-byte).
2. Click the **Zebra TechDocs Assistant** toolbar icon to open the instant `popup.html` launcher — run a quick check on the open Zebra TechDocs tab right inside the popup, open the side panel, or click **↗ Full Tab** (or press `Alt+Shift+H`). The built-in **6-Case Verified Sample Study** loads automatically in memory with zero network calls.
3. Run **Quick Guide Check (No Key)** on **Ask & Audit** (active Zebra TechDocs tab, pasted text, or built-in `StageNow 5.4` / `DataWedge 15.0` samples) to execute all **8 zero-key deterministic checks** (symbol-name mismatch, edition-banner mismatch, unpinned `latest` cross-link, upload/source direction conflict, copy-pasted return description mismatch, stale older-edition link, archive redirect stub, and parameter/return type-declaration mismatch), then copy the writer checklist.
4. Explore the interactive 3D **Knowledge Map** (Quick-Jump selector, hover preview cards, double-click zoom, Theater maximize mode, and split red/green word-level diffs) and **Report & Replies** (three executive takeaways, clickable KPI cards and chart bars, resizable split panes, density and `A−/A/A+` reading size controls, search/facets/sort with reviewer **Undo**, ready replies, and HTML/Markdown/CSV/Excel/JSON exports).
5. For a **new live analysis**, open **Settings**, enter your organization-approved **Google Gemini** or **OpenAI** API key (stored in temporary browser memory only), click **Test Connection**, check the public-source confirmation box above the start button on **Ask & Audit**, and run your question or forum audit. Never enter internal support tickets or customer secrets.

| Interactive 3D Knowledge Map & Diffs | Verbatim Source Quote Inspector |
| :--- | :--- |
| [![Interactive 3D Knowledge Map with Quick-Jump selector and split red/green inline wording diff](screenshots/screenshot-2-zero-url-scout-1280x800.png)](screenshots/screenshot-2-zero-url-scout-1280x800.png) | [![Citation inspector modal highlighting verbatim StageNow 5.4 documentation text with split red/green diff](screenshots/screenshot-5-quote-provenance-1280x800.png)](screenshots/screenshot-5-quote-provenance-1280x800.png) |
| Orbit the constellation, jump to any question, and inspect split red/green word-level diffs inline. | Read every quoted phrase in context and verify the exact version before replying. |

Also see [`screenshots/console.png`](screenshots/console.png) (`Ask & Audit` + `Quick Guide Check`), [`screenshots/archived-run-overview.png`](screenshots/archived-run-overview.png) (`60-Second Summary`), and [`screenshots/screenshot-4-outcome-b-cases-1280x800.png`](screenshots/screenshot-4-outcome-b-cases-1280x800.png) (Page 1 case cards with split red/green word-level diffs and search/facet toolbar). All captures show the built-in 6-case verified sample study, not a live model run or device test.

## Security, storage & scope

- **$0/mo local browser storage:** No separate database or backend server; export a JSON backup from **Settings** anytime.
- **Zero-wildcard HTTPS-only store manifest:** Optional host permissions are restricted strictly to `techdocs.zebra.com`, `developer.zebra.com`, `generativelanguage.googleapis.com`, and `api.openai.com`.
- **RAM-only API keys:** Optional keys live strictly in temporary browser session memory and are excluded from all exports.
- [Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp) · Review pending; store installation has not yet been independently confirmed.

## Source map

[`src/manifest.json`](src/manifest.json) declares permissions. [`src/popup.html`](src/popup.html), [`src/popup.css`](src/popup.css), and [`src/popup.js`](src/popup.js) provide the instant toolbar launcher. [`src/harness.html`](src/harness.html), [`src/console.css`](src/console.css), and [`src/console-ui.mjs`](src/console-ui.mjs) define the 4-view interactive workbench. [`src/word-diff.mjs`](src/word-diff.mjs) computes split red/green word-level diffs. [`src/archive-detect.mjs`](src/archive-detect.mjs) and [`src/doc-linter.mjs`](src/doc-linter.mjs) run the eight zero-key writer checks. [`src/showcase-run.mjs`](src/showcase-run.mjs) ships the built-in 6-case verified sample study. [`src/universe-model.mjs`](src/universe-model.mjs) and [`src/universe-canvas.mjs`](src/universe-canvas.mjs) power the interactive 3D Knowledge Map. [`src/agent-orchestrator.mjs`](src/agent-orchestrator.mjs) coordinates live multi-stage runs. [`figures/`](figures/) contains editable Draw.io diagrams and SVGs.

Independent student research — not official Zebra documentation. See [LICENSE](LICENSE) for the source license. Zebra product and documentation names belong to their respective owners.
