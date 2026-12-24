# Scrapbook Margin

![Original unofficial Scrapbook Margin illustration](assets/scrapbook-margin.webp)

Preview actual printed scrapbook page margins with adjustable horizontal and vertical padding.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Two sliders set horizontal and vertical CSS padding separately. CSS shorthand uses y then x; summary reports x × y pixels. Inner specimen changes spacing without altering content.

## Worked practice

Set horizontal25 and vertical30 for 25 × 30 PX and padding 30px 25px. Change horizontal only to inspect independent axis. Verify actual mobile overflow when browser available.

The independently executable example applies this sample from a fresh document:

1. Value `#x` with value `25`.
2. Value `#y` with value `30`.

Expected output: **25 × 30 PX** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native sliders and numeric text expose geometry; layout remains decorative specimen.

Toy page spacing, not actual printing manufacture or production measurements. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `scrapbook-margin/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./scrapbook-margin --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-scrapbook-margin-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-scrapbook-margin@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
