# Festival Timetable: advanced native integration

## State ownership and accepted transitions

Add trims name and requires time; existing exact-case name removed and replacement appended, duplicate exact title becomes update rather than extra event. Distinct titles may share time, no conflict validation. Display sorted by time string, Remove object identity. No actual event scheduling/reservation/reminder.

Native labels and named Remove buttons; same-title overwrite differs from adding a new record. Redraw may lose focus.

[Source contract](../contracts/controls.json) and [native declarations](../types/component.d.ts) describe existing DOM selectors; no new runtime API. Use authorized markup in independent document/iframe, classic script loaded after required nodes. Assigning values alone does not dispatch events; use actual native handlers and re-query recreated children after redraw.

## Independent deterministic edge sequence

Begin from fresh source:

1. `click #add` → `#summary` text = `1 EVENTS`.
2. `fill #time 16:00` → `#summary` text = `1 EVENTS`.
3. `click #add` → `#events .card:first-child strong` text = `16:00 · Art display`.
4. `named Remove Art display` → `#summary` text = `0 EVENTS`.

[Edge-state fixture](../tests/fixtures/edge-state.json) pins the original runtime SHA256 and records source-derived expectations independent of the original [example](../examples/index.html). Hosted source verification passed at 930/390/320 CSS pixels and reduced-motion setting. Fixture never executes downloads, external communications or real-world actions.

## Distribution and diagnosis

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

If expected state differs, inspect current input, status and derived values rather than editing expected assertions to hide a regression. Repeat from authorized source then test compatible host markup. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md)
