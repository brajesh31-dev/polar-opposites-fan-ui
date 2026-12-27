# Supply Points: advanced native integration

## State ownership and accepted transitions

Integer paper/sticker counts0–20 and mock budget0–100; blank coerces 0, no explicit blank rejection. Invalid total text Check quantities returns before updating item cards/summary, leaving prior valid outputs stale. Valid arithmetic 3×paper+2×stickers compared to budget. Fictional points, not prices, finances or purchase.

Read total validity before secondary summary, and native number labels. Do not assume invalid input clears old cards.

[Source contract](../contracts/controls.json) and [native declarations](../types/component.d.ts) describe existing DOM selectors; no new runtime API. Use authorized markup in independent document/iframe, classic script loaded after required nodes. Assigning values alone does not dispatch events; use actual native handlers and re-query recreated children after redraw.

## Independent deterministic edge sequence

Begin from fresh source:

1. `fill #a 21` → `#total` text = `Check quantities`.
2. `fill #a ` → `#total` text = `6 mock points`.
3. `fill #budget 0` → `#summary` text = `6 OVER`.
4. `fill #a 4` → `#summary` text = `18 OVER`.

[Edge-state fixture](../tests/fixtures/edge-state.json) pins the original runtime SHA256 and records source-derived expectations independent of the original [example](../examples/index.html). Hosted source verification passed at 930/390/320 CSS pixels and reduced-motion setting. Fixture never executes downloads, external communications or real-world actions.

## Distribution and diagnosis

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

If expected state differs, inspect current input, status and derived values rather than editing expected assertions to hide a regression. Repeat from authorized source then test compatible host markup. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md)
