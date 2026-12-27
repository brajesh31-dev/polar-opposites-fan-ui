# Installation, local and strict code-only editions

Clone the repository and serve root with loopback HTTP. Open index.html for gallery, or a component folder for standalone. Examples need same-origin HTTP for local fixture JSON. No production dependency or account is required. Original source manifests remain private, not permission to publish art.

Verified strict GitHub v0.2.0 is separate from historical neutral HTML/SVG v0.1.0; no HTML, artwork, example, audio or media in new archives. Two Voices Planner held source-only. See [package inventory](PACKAGES.md). Only after actual offline verification install the exact verified tarball in an empty consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Inspect manifest exports and use matching selector contract to supply compatible labeled DOM; load script after DOM exists, isolate IDs per document. Four paper-study adapters require matching original model.js loaded first; their global PolarModel must be isolated. No source illustration is supplied by the strict edition. Use own cleared decoration. Existing declaration entry is type-only for native shape/selector information, no unsupported runtime API.

Preserve prior historical versions. Registry authentication and actual publication are separate facts. Public npm staging deferred, no public npm command as proof of availability. Read [release](RELEASE.md), [example](EXAMPLES.md), [testing](TESTING.md).

## Verified GitHub umbrella installation

With appropriate GitHub registry authentication:

    npm install @brajesh31-dev/polar-opposites-fan-ui@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts

See [verified inventory](STAGING-INVENTORY.md), component guides for exact model.js-first load order, and isolated compatible DOM.

## Verified public release-file download

[Umbrella v0.2.0 archive](https://github.com/brajesh31-dev/polar-opposites-fan-ui/releases/download/v0.2.0/brajesh31-dev-polar-opposites-fan-ui-0.2.0.tgz) · [Booklet Folio Pairs v0.2.0 archive](https://github.com/brajesh31-dev/polar-opposites-fan-ui/releases/download/booklet-folio-pairs-v0.2.0/brajesh31-dev-polaropposites-booklet-folio-pairs-0.2.0.tgz). Both actual signed-out downloads matched recorded SHA-256 and independently installed in clean offline consumers with scripts disabled. Booklet Folio Pairs includes the exact original model.js and separate UI adapter; load the model first. GitHub Packages registry authentication is separate from public release files. Use the exact versioned preview release link, not the Latest shortcut. Public npm staging remains deferred.
