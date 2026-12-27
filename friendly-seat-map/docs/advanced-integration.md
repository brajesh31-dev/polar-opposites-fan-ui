# Friendly Seat Map: advanced native integration

## State ownership and accepted transitions

Rows selector gives 3×rows slots; toggles boolean held/open local sample. Shrinking truncates array, expanding creates new empty slots, so removed holds are lost. Reset clears all while row selection preserved. No actual seating, booking, access or school roster.

Generated named buttons expose held/open + aria-pressed, click redraw restores focus. Resize redraw no explicit focus restore.

[Source contract](../contracts/controls.json) and [native declarations](../types/component.d.ts) describe existing DOM selectors; no new runtime API. Use authorized markup in independent document/iframe, classic script loaded after required nodes. Assigning values alone does not dispatch events; use actual native handlers and re-query recreated children after redraw.

## Independent deterministic edge sequence

Begin from fresh source:

1. `select #rows 4` → `#summary` text = `12 OPEN`.
2. `named Seat 12 open` → `#summary` text = `11 OPEN`.
3. `select #rows 2` → `#summary` text = `6 OPEN`.
4. `select #rows 4` → `#summary` text = `12 OPEN`.

[Edge-state fixture](../tests/fixtures/edge-state.json) pins the original runtime SHA256 and records source-derived expectations independent of the original [example](../examples/index.html). Hosted source verification passed at 930/390/320 CSS pixels and reduced-motion setting. Fixture never executes downloads, external communications or real-world actions.

## Distribution and diagnosis

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

If expected state differs, inspect current input, status and derived values rather than editing expected assertions to hide a regression. Repeat from authorized source then test compatible host markup. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md)
