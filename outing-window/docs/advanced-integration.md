# Outing Window: advanced native integration

## State ownership and accepted transitions

Four native times same-day; invalid blank or reversed end sets Check time windows before updating duration cards, so old cards can remain stale. Equal endpoints valid zero-duration, touching intervals no overlap. No actual meeting/timezone/calendar or coordination.

Read overlap validity before interpreting duration cards; do not treat stale cards as active windows. Native input events trigger model.

[Source contract](../contracts/controls.json) and [native declarations](../types/component.d.ts) describe existing DOM selectors; no new runtime API. Use authorized markup in independent document/iframe, classic script loaded after required nodes. Assigning values alone does not dispatch events; use actual native handlers and re-query recreated children after redraw.

## Independent deterministic edge sequence

Begin from fresh source:

1. `fill #c 16:30` → `#overlap` text = `0 min shared`.
2. `fill #d 16:00` → `#overlap` text = `Check time windows`.
3. `fill #d 16:30` → `#overlap` text = `0 min shared`.
4. `fill #a ` → `#overlap` text = `Check time windows`.

[Edge-state fixture](../tests/fixtures/edge-state.json) pins the original runtime SHA256 and records source-derived expectations independent of the original [example](../examples/index.html). Hosted source verification passed at 930/390/320 CSS pixels and reduced-motion setting. Fixture never executes downloads, external communications or real-world actions.

## Distribution and diagnosis

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

If expected state differs, inspect current input, status and derived values rather than editing expected assertions to hide a regression. Repeat from authorized source then test compatible host markup. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md)
