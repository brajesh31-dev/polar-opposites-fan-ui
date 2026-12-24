# Reading Column Balance

![Original unofficial Reading Column Balance illustration](assets/reading-column-balance.webp)

Allocate numbered fictional reading-card slips across one to four columns, preserving each identity and balancing counts.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

A bounded numbered list allocates cards across columns by quotient and remainder. Counts differ by no more than one, and each identity appears exactly once.

## Worked practice

Set number of reading cards to 12 while columns stay three; inspect 4 · 4 · 4 CARDS.

The independently executable example applies this sample from a fresh document:

1. Value `#count` with value `12`.

Expected output: **4 · 4 · 4 CARDS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. This new native model and fixture augment the original 25 controls, whose runtime and artwork remain unchanged. Existing meaningful functional tests remain intact; the expanded suite adds actual new cases and updates true catalog counts only.

## Accessibility and boundary

Native labeled sliders and written counts complement actual card labels; verify reflow at narrow widths.

Invented library-club stationery only, no actual reading records or personal details. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `reading-column-balance/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./reading-column-balance --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-reading-column-balance-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-reading-column-balance@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
