# Postcard Type

![Original unofficial Postcard Type illustration](assets/postcard-type.webp)

Compose sample postcard typography and adjust size, alignment and sample text.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Text, font size and alignment fields update separate rendered text node and CSS properties. Summary reports px and uppercased alignment. No local export or actual sending in original.

## Worked practice

Choose size30 and center, obtaining 30 PX · CENTER; change card text to harmless note and inspect wrapping at narrow size. Select left/right independently.

The independently executable example applies this sample from a fresh document:

1. Value `#size` with value `30`.
2. Value `#align` with value `center`.

Expected output: **30 PX · CENTER** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native text/range/select and visible specimen provide text feedback. Size and alignment explicit.

Decorative typography model, not real postcard delivery or font licensing. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `postcard-type/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./postcard-type --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-postcard-type-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-postcard-type@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
