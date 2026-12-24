# Club Badge Maker

![Original unofficial Club Badge Maker illustration](assets/club-badge-maker.webp)

Design a fictional club badge using sample initials, abstract geometry and a color.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Three fixed circle, square, diamond SVG shapes set fill from native selected color. Input initials uppercase and project as text; summary combines motif and label. No export control in original.

## Worked practice

Select Diamond and type ART. Summary DIAMOND · ART and one polygon appears. Color change updates fill while retaining initials. Inspect read-only specimen.

The independently executable example applies this sample from a fresh document:

1. Value `#shape` with value `Diamond`.
2. Value `#text` with value `ART`.

Expected output: **DIAMOND · ART** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native select/color/text and exact summary support review; decoration not a real official identity symbol.

Generic fictional school-club badge, not authentic logo, credential or affiliation. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `club-badge-maker/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./club-badge-maker --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-club-badge-maker-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-club-badge-maker@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
