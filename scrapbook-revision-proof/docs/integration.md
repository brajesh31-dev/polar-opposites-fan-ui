# Scrapbook Revision Proof: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `scrapbook-revision-proof/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./scrapbook-revision-proof --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-scrapbook-revision-proof-0.1.0.tgz --ignore-scripts
```

Only after this independently reviewed v0.2.0 exact code-only artifact is actually published to GitHub Packages and you authenticate for that registry, the conditional package command is:

```sh
npm install @brajesh31-dev/polaropposites-scrapbook-revision-proof@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source and existing release archives remain unchanged; historical registry publication is not asserted; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The separately proposed v0.2.0 exact code-only artifact, pending individual eligibility and verification, preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the component subpaths are planned script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./scrapbook-revision-proof`, `./scrapbook-revision-proof/style.css`, `./scrapbook-revision-proof/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; no new registry publication asserted. The original control also requires its exact local model.js as a classic browser script loaded before the UI script in the same isolated document. It assigns globalThis.PolarModel; each advanced component owns a different helper API, so never combine several helpers in one document. The proposed artifact must include that exact helper under component ./model.js and umbrella ./scrapbook-revision-proof/model.js, subject to verification, not merely the per-control UI script. Existing type declarations remain selector-only, not model API types. The CommonJS model branch is separate from browser rendering.

### Real interaction integration

A longest-common-word-subsequence model emits ordered added, removed and kept tokens under local artificial text only.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#summary` against 0 ADDED · 0 REMOVED · 4 KEPT. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Fictional headings only, no personal notes, official dialogue, copyrighted lyrics or remote processing. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
