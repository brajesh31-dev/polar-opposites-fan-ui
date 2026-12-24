# Two Voices Planner: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `two-voices-planner/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./two-voices-planner --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-two-voices-planner-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/polaropposites-two-voices-planner@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.

### Real interaction integration

Two distinct fictional preference arrays hold optional ideas. Intersection alone populates a local choice selector; selecting any idea or changing either preference clears both approvals and confirmation. Both independently controlled checkboxes must be checked before confirming shared idea. History snapshots preferences, selected idea and approvals on relevant operations; undo restores prior model state, not real consent.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#summary` against CONFIRMED · Bookshop. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Wholesome invented independent-choice teaching exercise, not a real relationship assessment, communication, permission or consent mechanism. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
