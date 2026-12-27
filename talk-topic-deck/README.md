# Talk Topic Deck

![Original unofficial Talk Topic Deck illustration](assets/talk-topic-deck.webp)

Choose, skip or bookmark low-pressure fictional conversation prompts; no preference inference.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Four fixed harmless prompts indexed cyclically; Next advances modulo four. Save adds current index to Set, duplicate bookmark no new record; Clear removes bookmarked set only. Display does not infer interests.

## Worked practice

Save first prompt, Next and Save second for two bookmarks. Save again to retain two, then Clear for zero without changing current prompt. Cycle four prompts to return to initial index.

The independently executable example applies this sample from a fresh document:

1. Click `#save`.
2. Click `#next`.
3. Click `#save`.

Expected output: **2 BOOKMARKS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Text prompt and bookmark list/count readable with keyboard-native Next, Save and Clear. No selection required to skip.

Low-pressure fictional prompts only, not real advice on persuading, contacting or profiling a person. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `talk-topic-deck/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./talk-topic-deck --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-talk-topic-deck-0.1.0.tgz --ignore-scripts
```

Preserved historical v0.1.0 GitHub Packages coordinate, subject to actual availability and authenticated access:

```sh
npm install @brajesh31-dev/polaropposites-talk-topic-deck@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Historical command is distinct from the new verified strict GitHub edition. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Historical v0.1.0 neutral decoration remains separate from original source. Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

## New strict distribution and native edge behavior

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/polaropposites-talk-topic-deck@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Advanced source integration](docs/advanced-integration.md) and [edge fixture](tests/fixtures/edge-state.json) add independently reproducible checks without changing existing runtime.

## Verified strict preview release download

[Versioned v0.2.0 original-code archive](https://github.com/brajesh31-dev/polar-opposites-fan-ui/releases/download/talk-topic-deck-v0.2.0/brajesh31-dev-polaropposites-talk-topic-deck-0.2.0.tgz). Verify its SHA-256 against the [distribution inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages authentication is separate from public release archives. Historical v0.1.0 release assets remain unchanged; its registry versions were not observed, and public npm remains deferred.
