# Stationery Checklist: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `stationery-checklist/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./stationery-checklist --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-stationery-checklist-0.1.0.tgz --ignore-scripts
```

Preserved historical v0.1.0 GitHub Packages coordinate, subject to actual availability and authenticated access:

```sh
npm install @brajesh31-dev/polaropposites-stationery-checklist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Historical command is distinct from the new verified strict GitHub edition. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Historical v0.1.0 neutral decoration remains separate from original source. Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

### Real interaction integration

Three initial sample labels and bool done flags. Add trimmed label appends unchecked item, duplicates allowed. Clicking native checkbox updates only that item's bool/progress without rerender. Reset clears checks but retains items.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#summary` against 1/4 READY. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Fictional local supply list, not actual inventory or tracking personal information. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.

## New strict distribution and native edge behavior

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/polaropposites-stationery-checklist@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Generated labelled checkboxes keep focus on ordinary toggles because update only changes meter/text; Add/Reset redraw. Duplicate text requires row context. [Advanced source integration](advanced-integration.md) documents additional native boundaries.
