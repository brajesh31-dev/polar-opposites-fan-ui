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

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-study-session-mix@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
