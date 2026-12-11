# Zebra TechDocs Research Harness

**Review a public developer question against the right version of TechDocs.** The extension collects evidence and prepares a reviewable draft. It does not publish answers or change Zebra documentation.

[Extension guide and screenshots](https://1235357.github.io/zebra-public-site-archive/extension.html) · [Read the research report](https://1235357.github.io/zebra-public-site-archive/) · [Report and case data source](https://github.com/1235357/zebra-public-site-archive)

<img src="figures/extension-data-boundary.svg" alt="What stays in Chrome, what goes to the configured provider, and what a reviewer exports" width="860">

## Start with one public case

1. Use Chrome 120 or later in a test profile permitted by your organization. Open `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, then select this repository’s [`src/`](src/) folder. The [frozen evaluation ZIP](techdocs-research-harness-v0.56.0-cws.zip) contains the same bytes as the released source files.
2. Open the extension and select **Open Full Tab**. Load the bundled public corpus to inspect the interface, or select your public forum question and versioned guide.
3. For a new analysis, use your organization’s approved provider, run **Probe /v1/models**, review the public-data notice, and start. Never enter internal support material or customer secrets.
4. Open a citation, confirm the edition and wording, and review any missing facts. Export the supported draft when ready; keep uncertain cases open.

| Follow the run | Check the evidence before export |
| :--- | :--- |
| [![Run overview showing pipeline and log](screenshots/screenshot-2-zero-url-scout-1280x800.png)](screenshots/screenshot-2-zero-url-scout-1280x800.png) | [![Citation inspector showing a quoted guide passage](screenshots/screenshot-5-quote-provenance-1280x800.png)](screenshots/screenshot-5-quote-provenance-1280x800.png) |
| Use the active stage and event log to see what is waiting. | Read the cited phrase in context and confirm the version. |
 
[Open the example case and export screen](screenshots/screenshot-4-outcome-b-cases-1280x800.png). These are the browser interface captures used for the store listing; completed-result screens show recorded examples, not a current live analysis or device test.

## What you maintain

- No separate database. Workspace and run state use local browser storage. Export a backup if you need to keep it.
- A new analysis needs a supported provider and optional permissions for the relevant source and model hosts. Inference charges and access depend on your provider.
- If no supported source or relevant edition is available, hold the draft. Exporting a draft does not make it a documented fix.
- [Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp) · Store installation not independently verified in this handoff.

## Source map

[`src/manifest.json`](src/manifest.json) declares permissions. [`src/harness.html`](src/harness.html) and [`src/console-ui.mjs`](src/console-ui.mjs) define the console. [`src/agent-orchestrator.mjs`](src/agent-orchestrator.mjs) coordinates the research stages. [`figures/`](figures/) has editable Draw.io sources as well as SVGs.

See [LICENSE](LICENSE) for the source license. Zebra product and documentation names belong to their respective owners.
