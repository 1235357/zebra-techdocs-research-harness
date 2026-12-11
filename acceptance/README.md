# Evidence gate: Zebra support-reply calibration

This is an offline development acceptance check, not a modification of the frozen extension or a Chrome Web Store submission. No configuration, credentials, network endpoints, or external requests are required to replay it.

We sent five public questions with verified, manually chosen Zebra TechDocs paraphrases to a text model. The MC40 question was run twice: once with a nearby passage and once with the device-specific passage. The reference was written against the exact question, not the broad topic. See the inputs, versioned links, and six responses in [the fixtures](zebra-pilot-fixtures.json). We normalized one apostrophe damaged in terminal transport; the model content is otherwise preserved.

```sh
node --test acceptance/evidence-gate.test.mjs
```

- **Model response gate:** incomplete output, malformed JSON, unsupported decisions, and empty answers do not proceed.
- **Citation gate:** only the exact pre-reviewed Zebra TechDocs URL is accepted; a valid Zebra URL for the wrong edition or section still fails.
- **Scope gate:** a model cannot turn a manually assessed evidence gap into an approved reply. A candidate still requires a human to check the claim against the source, not just the link.
- **Paired example:** the nearby MC40 document description led to a hold; the exact device-specific guidance produced a draft. The exact TC75x pixel-size question remains a hold even though the guide answers the narrower question of supported image formats.

This small, selected check does not measure model accuracy, the extension's retrieval or browser automation, time to resolution, hardware behavior, or the number of forum posts avoided. It does not test or enable live posting. The next extension acceptance should freeze a fresh set of questions, exercise retrieval in a real installed browser profile, preserve the actual cited source text and version, and compare outcomes against an independent human review.
