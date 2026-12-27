# Study Session Mix

![Original unofficial Study Session Mix illustration](assets/study-session-mix.webp)

Allocate sample study-session minutes across three subjects and show remaining or excess time.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Three subjects each hold selected minutes; model cap ninety. Sum determines remaining 90−total or over total−90. Each progress bar has same max ninety; no automatic redistribution.

## Worked practice

Default total75 and 15 MIN LEFT. Set Math75 to raise total120, yielding 30 MIN OVER. Adjust values to exactly ninety and see 0 MIN LEFT. Zero inputs produce ninety remaining.

The independently executable example applies this sample from a fresh document:

1. Value `#a` with value `75`.

Expected output: **30 MIN OVER** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native ranges and subject text minutes provide feedback; summary distinguishes over vs left independently of progress bars.

Local numerical exercise only, not personalized study advice or school record. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `study-session-mix/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./study-session-mix --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-study-session-mix-0.1.0.tgz --ignore-scripts
```

Preserved historical v0.1.0 GitHub Packages coordinate, subject to actual availability and authenticated access:

```sh
npm install @brajesh31-dev/polaropposites-study-session-mix@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Historical command is distinct from the new verified strict GitHub edition. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Historical v0.1.0 neutral decoration remains separate from original source. Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

## New strict distribution and native edge behavior

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/polaropposites-study-session-mix@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Advanced source integration](docs/advanced-integration.md) and [edge fixture](tests/fixtures/edge-state.json) add independently reproducible checks without changing existing runtime.

## Verified strict preview release download

[Versioned v0.2.0 original-code archive](https://github.com/brajesh31-dev/polar-opposites-fan-ui/releases/download/study-session-mix-v0.2.0/brajesh31-dev-polaropposites-study-session-mix-0.2.0.tgz). Verify its SHA-256 against the [distribution inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages authentication is separate from public release archives. Historical v0.1.0 release assets remain unchanged; its registry versions were not observed, and public npm remains deferred.
