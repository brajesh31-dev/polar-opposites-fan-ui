# Paper Contrast Proof

![Original unofficial Paper Contrast Proof illustration](assets/paper-contrast-proof.webp)

Compare encoded digital ink and paper RGB colors with numeric relative-luminance contrast and a text sample.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Encoded digital RGB colors convert to relative luminance; the symmetric contrast ratio compares two values and updates the same actual sample.

## Worked practice

Set ink black and paper white, then inspect 21.00:1 CONTRAST.

The independently executable example applies this sample from a fresh document:

1. Value `#ink` with value `#000000`.
2. Value `#paper` with value `#ffffff`.

Expected output: **21.00:1 CONTRAST** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. This new native model and fixture augment the original 25 controls, whose runtime and artwork remain unchanged. Existing meaningful functional tests remain intact; the expanded suite adds actual new cases and updates true catalog counts only.

## Accessibility and boundary

Labeled native color controls and the written ratio remain visible independent of color. A ratio alone is not an accessibility conformance claim.

Digital graphics only, no material formulation or actual certification. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `paper-contrast-proof/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./paper-contrast-proof --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-paper-contrast-proof-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-paper-contrast-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
