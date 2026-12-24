# Comic Sequence

![Original unofficial Comic Sequence illustration](assets/comic-sequence.webp)

Reorder four harmless sample comic caption cards and check sequence.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Four initial captions Choose book, Hello, Goodbye, Read can move up adjacent positions. Only Up controls are implemented and disabled at first. Check compares full sequence against Hello,Choose book,Read,Goodbye, Reset restores original order.

## Worked practice

Check baseline: TRY AGAIN. Move Hello up and Read up, then Check for CORRECT. A later reorder needs Check again to recompute feedback. Reset clears verdict.

The independently executable example applies this sample from a fresh document:

1. Named `Up Hello`.
2. Named `Up Read`.
3. Click `#check`.

Expected output: **CORRECT** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Named Up actions identify cards and disabled boundary; captions text and status make sequence understandable. Rerender may replace focus.

Wholesome fictional dialogue order puzzle, not real scripts, communication or social profiling. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `comic-sequence/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./comic-sequence --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-comic-sequence-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-comic-sequence@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
