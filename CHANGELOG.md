# Changelog

All notable changes to **Zebra TechDocs Assistant** (`1235357/zebra-techdocs-research-harness`) are documented here.

## [0.64.0] — 2026-12-24

### Added
- **Canonical `晴纸 2.0` (`Sunlit Paper 2.0`) & `午夜墨 2.0` (`Midnight Ink 2.0`) Design System (`src/tokens/sunlit-paper.json`, `src/fonts/*`, `src/_locales/en/messages.json`, `console.css`, `popup.{html,css,js}`, `studio-art.mjs`):** Variant A archival cotton paper palette and mineral printmaking pigments with WCAG 1.4.11 `--line-ui` (`>= 3.0:1`), `Match System` color scheme, 3 self-hosted offline `.woff2` variable fonts (`Newsreader`, `Atkinson Hyperlegible Next`, `Atkinson Hyperlegible Mono` + OFL licenses) under `font-src 'self'`, MV3 i18n messages, calm status-hero popup, and regenerated Variant A icons with zero external CDN requests.
- **1:1 Native `/swarm` Parity & Honest Automated Check Separation (`src/swarm/*`, `harness-run-store.mjs`):** Separates deterministic checks (`scout`, `docs`, `patterns`, `monitor`) as `Automated Check` stages (`isAutomatedCheck: true`), emits canonical 3-key `plan.json` + 4-key `swarm.json` + map-keyed `members.json` exports with backward-compatible legacy array imports, adds `read_board{status:true}` / `read_board{channel:"*"}` / `swarm.channel{op:"list", topic}`, upgrades zero-token stall watchdog, adds MV3-safe `Snapshot:` diff reel, and bridges `Swarm` ↔ `Report & Replies` via `linked_run_id`.
- **Plain-English Client UX, Universal Resize Controls & Manager-Ready Exports (`src/swarm/swarm-ui.mjs`, `universe-canvas.mjs`, `console-ui.mjs`, `harness.html`, `harness-exporter.mjs`):** Dual-layer `Simple View` vs `Developer Log`, clean left `Conversation`, chat-bubble Member Drawer, default `Knowledge Universe` constellation in Swarm `Graph` + Overview strip, global `A−/A/A+`, Density, Collapse/Maximize, Reset Layout, `<=110px` mobile header + `Swarm | Chat` switcher, neutral `No AI Key` / `Gemini` / `OpenAI` Settings defaults, 4 scannable Report cards, 12 plain-English spreadsheet columns, and 2-page print/PDF executive brief.
- **Packaging (`61` exact CWS-pure files):** `techdocs-research-harness-v0.64.0-cws.zip` (`737,385` bytes, SHA-256 `3628b5a170b445ff528017b7a16e3d500a81f64a99e3cea91f9e100013c12b34`).

## [0.63.0] — 2026-12-24

### Added
- **True Autonomous Google Swarm Engine (`src/swarm/`):** 7-channel semantic routing (`#main`, `#intake`, `#docs`, `#cases`, `#verify`, `#review`, `#patterns`), autonomous coordinator planning loop (`coordinatorLlmCalls: 44`, cap `60`), blind sharded verifiers (`verifier-1..3`, separate `::blind`/`::review` transcript partitions, zero Pass-1 `#main` leakage), composite verifier scratchpads, `@docs` 8-rule cached-HTML linting (`20/20`, `7H/2M/0L`), `@writer` draft-gate quarantine (`ORIGINAL_EXCERPT_NOT_VERBATIM`), `@patterns` cross-case synthesis, live mid-run steering, off-board private DM isolation, and optional independent Verifier Model Settings (sanitized in CWS/Firefox builds).
- **Docked `Conversation | Swarm` 1:1 Split Workbench (`src/swarm/swarm-ui.mjs`, `swarm.css`, `studio-art.mjs`):** Resizable split layout with 4 semantic threads (`Intake & Linting`, `Case Audits`, `Blind Verification`, `Synthesis & Drafts`), deterministic pixel-bee sprites, semantic blue Running/Done indicators, overflow menu, composer `@`/`/` autocomplete, `Members` live search + partition/scratchpad drawer, Graph pan/zoom/drag/readout bar, and inline safe `<del>/<ins>` word diffs.
- **Sanitized Live `v0.63.0-r4` Replay Bundle (`src/swarm/swarm-recorded-run.mjs`):** `9` adjudicated cases (`ADHOC-real-eb-btnbar1` version `"1.7"` skipped as `ARCHIVE_EMPTY_STUB`), `18` members (`3` verifier shards), `22` tasks (`18` done / `4` stopped), `116` board posts, `4 REVIEW / 1 NO_CHANGE / 4 UNRESOLVED`, `3` clean verified drafts + `1` quarantined (`ADHOC-real-sn-filemgr`), `liveSnapshotsCaptured: 638`, `wakeStats: 116/53/51/1/0/0/0`, `isCrossModel: false` (single local open-weights model).
- **Packaging (`53` exact CWS-pure files):** `techdocs-research-harness-v0.63.0-cws.zip` (`468,478` bytes, SHA-256 `b7ceb948be3b8bea1bce062b82eb7ac80f5ba08b29cfb081d8f5bd43989f3fb4`).

## [0.62.0] — 2026-12-23

- Initial native 1:1 Google Swarm 4-tab studio (`Overview | Board | Members | Graph`), append-only `#seq` shared board (7 IndexedDB stores), 4 native Swarm tools, `@monitor` watchdog, and recorded 10-case replay (`53` CWS-pure files).
