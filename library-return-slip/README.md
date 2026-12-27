# Library Return Slip

![Original unofficial Library Return Slip illustration](assets/library-return-slip.webp)

Calculate a fictional library return date from a selected starting date and sample duration.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Date parsed at UTC midnight and integer loan days 1–60 validated. Adds 86400000 milliseconds per day, formats ISO date. Invalid start/duration gives explicit Check date and days.

## Worked practice

Initial 2026-07-10 plus14 gives 2026-07-24. Set thirty days to 2026-08-09. Choose leap boundary date and two days to compare, not real due-date negotiation.

The independently executable example applies this sample from a fresh document:

1. Value `#days` with value `30`.

Expected output: **2026-08-09** from `#due`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native date and number inputs and exact textual return date supplement model. Invalid feedback is direct.

Fictional library arithmetic, not actual loans, penalties or legal deadlines. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `library-return-slip/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./library-return-slip --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-library-return-slip-0.1.0.tgz --ignore-scripts
```

Preserved historical v0.1.0 GitHub Packages coordinate, subject to actual availability and authenticated access:

```sh
npm install @brajesh31-dev/polaropposites-library-return-slip@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Historical command is distinct from the new verified strict GitHub edition. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Historical v0.1.0 neutral decoration remains separate from original source. Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

## New strict distribution and native edge behavior

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/polaropposites-library-return-slip@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Advanced source integration](docs/advanced-integration.md) and [edge fixture](tests/fixtures/edge-state.json) add independently reproducible checks without changing existing runtime.

## Verified strict preview release download

[Versioned v0.2.0 original-code archive](https://github.com/brajesh31-dev/polar-opposites-fan-ui/releases/download/library-return-slip-v0.2.0/brajesh31-dev-polaropposites-library-return-slip-0.2.0.tgz). Verify its SHA-256 against the [distribution inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages authentication is separate from public release archives. Historical v0.1.0 release assets remain unchanged; its registry versions were not observed, and public npm remains deferred.
