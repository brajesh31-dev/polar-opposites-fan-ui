# Snack Split: advanced native integration

## State ownership and accepted transitions

Native pieces 0–40 and friends2–8; whole quotient floor, remainder modulo. Cards one per fictional place, not actual servings, dietary guidance, food preparation or distribution. Zero valid.

Text count and remainder supplement repeated cards; native range prevents invalid denominator in supported markup.

[Source contract](../contracts/controls.json) and [native declarations](../types/component.d.ts) describe existing DOM selectors; no new runtime API. Use authorized markup in independent document/iframe, classic script loaded after required nodes. Assigning values alone does not dispatch events; use actual native handlers and re-query recreated children after redraw.

## Independent deterministic edge sequence

Begin from fresh source:

1. `fill #pieces 0` → `#summary` text = `0 EACH`.
2. `fill #friends 8` → `#remainder` text = `0 left over`.
3. `fill #pieces 7` → `#summary` text = `0 EACH`.
4. `fill #friends 2` → `#remainder` text = `1 left over`.

[Edge-state fixture](../tests/fixtures/edge-state.json) pins the original runtime SHA256 and records source-derived expectations independent of the original [example](../examples/index.html). Hosted source verification passed at 930/390/320 CSS pixels and reduced-motion setting. Fixture never executes downloads, external communications or real-world actions.

## Distribution and diagnosis

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

If expected state differs, inspect current input, status and derived values rather than editing expected assertions to hide a regression. Repeat from authorized source then test compatible host markup. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md)
