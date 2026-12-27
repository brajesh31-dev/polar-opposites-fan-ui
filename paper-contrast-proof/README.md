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

Open `paper-contrast-proof/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./paper-contrast-proof --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-paper-contrast-proof-0.1.0.tgz --ignore-scripts
```

With appropriate GitHub Packages authentication, install the verified v0.2.0 preview:

```sh
npm install @brajesh31-dev/polaropposites-paper-contrast-proof@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source and existing release archives remain unchanged; historical registry publication is not asserted; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The individually verified GitHub v0.2.0 exact code-only artifact preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the verified component subpaths are script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./paper-contrast-proof`, `./paper-contrast-proof/style.css`, `./paper-contrast-proof/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; GitHub package version and release verified. The original control also requires its exact local model.js as a classic browser script loaded before the UI script in the same isolated document. It assigns globalThis.PolarModel; each advanced component owns a different helper API, so never combine several helpers in one document. The proposed artifact must include that exact helper under component ./model.js and umbrella ./paper-contrast-proof/model.js, subject to verification, not merely the per-control UI script. Existing type declarations remain selector-only, not model API types. The CommonJS model branch is separate from browser rendering.

## Verified strict preview release download

[Versioned v0.2.0 original-code archive](https://github.com/brajesh31-dev/polar-opposites-fan-ui/releases/download/paper-contrast-proof-v0.2.0/brajesh31-dev-polaropposites-paper-contrast-proof-0.2.0.tgz). Verify its SHA-256 against the [distribution inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages authentication is separate from public release archives. Historical v0.1.0 release assets remain unchanged; its registry versions were not observed, and public npm remains deferred.
