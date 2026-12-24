# Photo Frame Proof

![Original unofficial Photo Frame Proof illustration](assets/photo-frame-proof.webp)

Preview a fictional geometric scrapbook photo frame with adjustable border width and frame color.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

A decorative frame specimen uses CSS border width input and selected color. Summary prints exact width in pixels; changing border does not modify underlying fixed geometric picture.

## Worked practice

Set border fifteen for 15 PX BORDER and CSS width 15px. Change color independently and width again. Compare narrow viewport actual layout without extrapolating print scale.

The independently executable example applies this sample from a fresh document:

1. Value `#width` with value `15`.

Expected output: **15 PX BORDER** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native sliders and color controls with text border width support interaction. No real photo content or external images involved.

Local geometric picture-frame proof only, not actual construction, framing material or personal photograph edits. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `photo-frame-proof/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./photo-frame-proof --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-photo-frame-proof-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-photo-frame-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
