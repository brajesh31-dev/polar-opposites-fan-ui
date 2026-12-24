# Comic Bubble

![Original unofficial Comic Bubble illustration](assets/comic-bubble.webp)

Compose an original fictional comic speech bubble, change rounded or square shape and ink.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Text field supplies safe text content; shape selects rounded 25px or square zero border radius; ink changes color and summary counts JavaScript string units. No image/audio generation from text.

## Worked practice

Type Hello there (eleven chars) and choose Square. Text unchanged, summary 11 CHARS, square radius zero. Change ink separately. Rounded restores 25px corners.

The independently executable example applies this sample from a fresh document:

1. Value `#text` with value `Hello there`.
2. Value `#shape` with value `Square`.

Expected output: **11 CHARS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native text and select/color inputs, actual visible message and count provide readable feedback; color/shape are decorative choices.

Harmless invented comic text, not actual speech/audio, messaging or official characters. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `comic-bubble/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./comic-bubble --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-comic-bubble-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-comic-bubble@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
