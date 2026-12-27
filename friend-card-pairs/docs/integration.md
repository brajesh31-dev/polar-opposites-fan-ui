# Friend Card Pairs: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `friend-card-pairs/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./friend-card-pairs --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-friend-card-pairs-0.1.0.tgz --ignore-scripts
```

Only after this independently reviewed v0.2.0 exact code-only artifact is actually published to GitHub Packages and you authenticate for that registry, the conditional package command is:

```sh
npm install @brajesh31-dev/polaropposites-friend-card-pairs@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source and existing release archives remain unchanged; historical registry publication is not asserted; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The separately proposed v0.2.0 exact code-only artifact, pending individual eligibility and verification, preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the component subpaths are planned script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./friend-card-pairs`, `./friend-card-pairs/style.css`, `./friend-card-pairs/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; no new registry publication asserted. 

### Real interaction integration

Eight fixed decorative symbols make four pairs. Selecting unmatched reveals; matching two move to done array, mismatches remain until Hide. Reset clears all; count done/2. Hide can conceal a single open card.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#summary` against 1/4 MATCHED. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Deterministic local puzzle only, no money, gambling, real relationship inference or profiling. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
