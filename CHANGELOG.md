# Changelog

All notable changes to **Zebra TechDocs Assistant** (`1235357/zebra-techdocs-research-harness`) are documented here.

## [0.63.0] — 2026-12-24

### Added
- **True Autonomous Google Swarm Engine (`src/swarm/`):** 7-channel semantic routing (`#main`, `#intake`, `#docs`, `#cases`, `#verify`, `#review`, `#patterns`), autonomous coordinator planning loop (`coordinatorLlmCalls: 44`, cap `60`), blind sharded verifiers (`verifier-1..3`, separate `::blind`/`::review` transcript partitions, zero Pass-1 `#main` leakage), composite verifier scratchpads, `@docs` 8-rule cached-HTML linting (`20/20`, `7H/2M/0L`), `@writer` draft-gate quarantine (`ORIGINAL_EXCERPT_NOT_VERBATIM`), `@patterns` cross-case synthesis, live mid-run steering, off-board private DM isolation, and optional independent Verifier Model Settings (sanitized in CWS/Firefox builds).
- **Docked `Conversation | Swarm` 1:1 Split Workbench (`src/swarm/swarm-ui.mjs`, `swarm.css`, `studio-art.mjs`):** Resizable split layout with 4 semantic threads (`Intake & Linting`, `Case Audits`, `Blind Verification`, `Synthesis & Drafts`), deterministic pixel-bee sprites, semantic blue Running/Done indicators, overflow menu, composer `@`/`/` autocomplete, `Members` live search + partition/scratchpad drawer, Graph pan/zoom/drag/readout bar, and inline safe `<del>/<ins>` word diffs.
- **Sanitized Live `v0.63.0-r4` Replay Bundle (`src/swarm/swarm-recorded-run.mjs`):** `9` adjudicated cases (`ADHOC-real-eb-btnbar1` version `"1.7"` skipped as `ARCHIVE_EMPTY_STUB`), `18` members (`3` verifier shards), `22` tasks (`18` done / `4` stopped), `116` board posts, `4 REVIEW / 1 NO_CHANGE / 4 UNRESOLVED`, `3` clean verified drafts + `1` quarantined (`ADHOC-real-sn-filemgr`), `liveSnapshotsCaptured: 638`, `wakeStats: 116/53/51/1/0/0/0`, `isCrossModel: false` (single local open-weights model).
- **Packaging (`53` exact CWS-pure files):** `techdocs-research-harness-v0.63.0-cws.zip` (`468,478` bytes, SHA-256 `b7ceb948be3b8bea1bce062b82eb7ac80f5ba08b29cfb081d8f5bd43989f3fb4`).

## [0.62.0] — 2026-12-23

- Initial native 1:1 Google Swarm 4-tab studio (`Overview | Board | Members | Graph`), append-only `#seq` shared board (7 IndexedDB stores), 4 native Swarm tools, `@monitor` watchdog, and recorded 10-case replay (`53` CWS-pure files).
