# Friend Invitation: advanced native integration

## State ownership and accepted transitions

Native activity/time/message mirrored literally as activity · time newline message. Summary JS string length of message only (including spaces/code units), not all preview text. Empty fields allowed, no validation/readiness or actually sending. Export explicit local invitation.txt handler exists but fixture never invokes it. No real invitation, booking, delivery or contacts.

Keep readable labels and preview; length summary is not consent or readiness. Export control means local draft only, not communication.

[Source contract](../contracts/controls.json) and [native declarations](../types/component.d.ts) describe existing DOM selectors; no new runtime API. Use authorized markup in independent document/iframe, classic script loaded after required nodes. Assigning values alone does not dispatch events; use actual native handlers and re-query recreated children after redraw.

## Independent deterministic edge sequence

Begin from fresh source:

1. `fill #activity Sample activity` → `#summary` text = `42 CHARS`.
2. `fill #message Sample note` → `#summary` text = `11 CHARS`.
3. `fill #message ` → `#summary` text = `0 CHARS`.

[Edge-state fixture](../tests/fixtures/edge-state.json) pins the original runtime SHA256 and records source-derived expectations independent of the original [example](../examples/index.html). Hosted source verification passed at 930/390/320 CSS pixels and reduced-motion setting. Fixture never executes downloads, external communications or real-world actions.

## Distribution and diagnosis

Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.

If expected state differs, inspect current input, status and derived values rather than editing expected assertions to hide a regression. Repeat from authorized source then test compatible host markup. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md)
