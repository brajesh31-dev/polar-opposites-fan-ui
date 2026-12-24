# Collage Tiles

![Original unofficial Collage Tiles illustration](assets/collage-tiles.webp)

Arrange colorful comic collage tiles on a small grid, count colors and clear.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Twelve local cells hold selected named color. Click always assigns selected color, not toggles. Count for each color recomputes across array; clear resets all. Focus restores selected cell.

## Worked practice

Paint Tile1 blank with Coral, choose Teal and paint Tile2 blank. Summary Coral1,Teal1,Orange0. Recolor Tile1 to Teal for coral zero and teal two. Clear resets all counts.

The independently executable example applies this sample from a fresh document:

1. Named `Tile 1 blank`.
2. Value `#color` with value `Teal`.
3. Named `Tile 2 blank`.

Expected output: **Coral: 1 / Teal: 1 / Orange: 0** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Named cells include index and currently assigned color, focus maintained after interaction. Numeric summary avoids relying on colored squares.

Decorative virtual collage, no actual personal photos or artwork publishing. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `collage-tiles/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./collage-tiles --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-collage-tiles-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-collage-tiles@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
