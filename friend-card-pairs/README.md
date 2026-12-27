# Friend Card Pairs

![Original unofficial Friend Card Pairs illustration](assets/friend-card-pairs.webp)

Match four pairs of abstract comic sticker motifs in a keyboard-operable memory puzzle.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Eight fixed decorative symbols make four pairs. Selecting unmatched reveals; matching two move to done array, mismatches remain until Hide. Reset clears all; count done/2. Hide can conceal a single open card.

## Worked practice

Reveal Card1 and Card6 to match stars, one of four. Reveal different symbols then Hide to retry; Reset restores zero. Matched/open cards disabled prevents duplicate selection.

The independently executable example applies this sample from a fresh document:

1. Named `Card 1`.
2. Named `Card 6`.

Expected output: **1/4 MATCHED** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Named buttons include index and revealed motif glyph, disabled state and text matched count support review. Dynamic render can change focus; glyph pronunciation varies.

Deterministic local puzzle only, no money, gambling, real relationship inference or profiling. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `friend-card-pairs/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./friend-card-pairs --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-friend-card-pairs-0.1.0.tgz --ignore-scripts
```

With appropriate GitHub Packages authentication, install the verified v0.2.0 preview:

```sh
npm install @brajesh31-dev/polaropposites-friend-card-pairs@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source and existing release archives remain unchanged; historical registry publication is not asserted; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The individually verified GitHub v0.2.0 exact code-only artifact preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the verified component subpaths are script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./friend-card-pairs`, `./friend-card-pairs/style.css`, `./friend-card-pairs/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; GitHub package version and release verified.

## Verified strict preview release download

[Versioned v0.2.0 original-code archive](https://github.com/brajesh31-dev/polar-opposites-fan-ui/releases/download/friend-card-pairs-v0.2.0/brajesh31-dev-polaropposites-friend-card-pairs-0.2.0.tgz). Verify its SHA-256 against the [distribution inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages authentication is separate from public release archives. Historical v0.1.0 release assets remain unchanged; its registry versions were not observed, and public npm remains deferred.
