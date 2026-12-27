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

Open `comic-bubble/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./comic-bubble --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-comic-bubble-0.1.0.tgz --ignore-scripts
```

With appropriate GitHub Packages authentication, install the verified v0.2.0 preview:

```sh
npm install @brajesh31-dev/polaropposites-comic-bubble@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source and existing release archives remain unchanged; historical registry publication is not asserted; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The individually verified GitHub v0.2.0 exact code-only artifact preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the verified component subpaths are script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./comic-bubble`, `./comic-bubble/style.css`, `./comic-bubble/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; GitHub package version and release verified.

## Verified strict preview release download

[Versioned v0.2.0 original-code archive](https://github.com/brajesh31-dev/polar-opposites-fan-ui/releases/download/comic-bubble-v0.2.0/brajesh31-dev-polaropposites-comic-bubble-0.2.0.tgz). Verify its SHA-256 against the [distribution inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages authentication is separate from public release archives. Historical v0.1.0 release assets remain unchanged; its registry versions were not observed, and public npm remains deferred.
