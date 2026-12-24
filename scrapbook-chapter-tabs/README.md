# Scrapbook Chapter Tabs

![Original unofficial Scrapbook Chapter Tabs illustration](assets/scrapbook-chapter-tabs.webp)

Manage ordered local chapter tabs with adding, active selection and individual removal.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Ordered array of chapter names starts School,Books,Park and active index zero. Add trimmed unique label appends and selects; clicking existing tab selects with aria-pressed/focus. Remove deletes active and clamps index to neighboring valid record.

## Worked practice

Add default Festival to create fourth chapter and active Festival. Remove returns three; select Books, active label updates and focus follows. Add Books again rejects duplicate. Remove all gives No chapters.

The independently executable example applies this sample from a fresh document:

1. Click `#add`.

Expected output: **Festival** from `#active`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native named buttons, aria-pressed and active text show selected chapter, focus restored on selection. Disabled remove when empty.

Local chapter ordering, not persistent scrapbook account, social data or actual website navigation. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `scrapbook-chapter-tabs/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./scrapbook-chapter-tabs --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-scrapbook-chapter-tabs-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-scrapbook-chapter-tabs@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
