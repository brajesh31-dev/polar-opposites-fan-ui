# Stationery Checklist: advanced native integration

## State ownership and accepted transitions

Initial three items incomplete; Add trimmed title, duplicates permitted, fields retained. Checkbox toggles record and updates progress/summary without reconstructing list on toggle. Reset clears completion flags but retains added items. No purchase, inventory or actual school records.

Generated labelled checkboxes keep focus on ordinary toggles because update only changes meter/text; Add/Reset redraw. Duplicate text requires row context.

[Source contract](../contracts/controls.json) and [native declarations](../types/component.d.ts) describe existing DOM selectors; no new runtime API. Use authorized markup in independent document/iframe, classic script loaded after required nodes. Assigning values alone does not dispatch events; use actual native handlers and re-query recreated children after redraw.

## Independent deterministic edge sequence

Begin from fresh source:

1. `press #list .check:first-child input Space` → `#summary` text = `1/3 READY`.
2. `click #add` → `#summary` text = `1/4 READY`.
3. `click #reset` → `#summary` text = `0/4 READY`.

[Edge-state fixture](../tests/fixtures/edge-state.json) pins the original runtime SHA256 and records source-derived expectations independent of the original [example](../examples/index.html). Hosted source verification passed at 930/390/320 CSS pixels and reduced-motion setting. Fixture never executes downloads, external communications or real-world actions.

## Distribution and diagnosis

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

If expected state differs, inspect current input, status and derived values rather than editing expected assertions to hide a regression. Repeat from authorized source then test compatible host markup. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md)
