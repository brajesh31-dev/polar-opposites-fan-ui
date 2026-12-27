# Book Club Ideas: advanced native integration

## State ownership and accepted transitions

Trim nonempty name, append incomplete-like record; duplicates allowed (same idea text has separate objects). Like toggles selected record, Remove splices index, no input clearing. Blank does nothing. No actual club vote, external communication or records.

Generated Like/Unmark and Remove names can repeat for duplicate text; use row context. Redraw does not explicitly restore focus.

[Source contract](../contracts/controls.json) and [native declarations](../types/component.d.ts) describe existing DOM selectors; no new runtime API. Use authorized markup in independent document/iframe, classic script loaded after required nodes. Assigning values alone does not dispatch events; use actual native handlers and re-query recreated children after redraw.

## Independent deterministic edge sequence

Begin from fresh source:

1. `click #add` → `#summary` text = `0/1 LIKED`.
2. `named Like Read a comic` → `#summary` text = `1/1 LIKED`.
3. `click #add` → `#summary` text = `1/2 LIKED`.
4. `click #ideas .card:first-child button:last-child` → `#summary` text = `0/1 LIKED`.

[Edge-state fixture](../tests/fixtures/edge-state.json) pins the original runtime SHA256 and records source-derived expectations independent of the original [example](../examples/index.html). Hosted source verification passed at 930/390/320 CSS pixels and reduced-motion setting. Fixture never executes downloads, external communications or real-world actions.

## Distribution and diagnosis

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

If expected state differs, inspect current input, status and derived values rather than editing expected assertions to hide a regression. Repeat from authorized source then test compatible host markup. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md)
