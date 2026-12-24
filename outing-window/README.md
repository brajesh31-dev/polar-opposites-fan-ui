# Outing Window

![Original unofficial Outing Window illustration](assets/outing-window.webp)

Compare two fictional after-school availability windows and show exact shared time.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Four time inputs convert hour/minute pairs to minutes. Each end must be at least start; strict intersection length is max(0,min(endA,endB)−max(startA,startB)). Invalid windows display Check time windows.

## Worked practice

Initial overlap is thirty shared minutes. Move second start to 17:00 to reach zero; touch boundaries to see zero duration. Set end earlier than start to report invalid.

The independently executable example applies this sample from a fresh document:

1. Value `#c` with value `17:00`.

Expected output: **0 min shared** from `#overlap`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native time controls plus exact shared duration and each window length support nonvisual understanding. Invalid text is explicit.

Fictional after-school scheduling math only, not a real meeting or coordination service. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `outing-window/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./outing-window --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-outing-window-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-outing-window@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
