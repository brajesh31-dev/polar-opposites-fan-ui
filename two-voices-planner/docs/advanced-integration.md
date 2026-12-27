# Two Voices Planner: advanced native integration

## State ownership and accepted transitions

Two local fictional participants maintain independent preference sets. Only shared option can be chosen; changing preference or choice resets both approvals and confirmation. Approval checkbox changes clear confirmation but do not themselves snapshot. Confirm requires selected shared option and both flags; accepted Confirm snapshots. Undo restores prior preference/choice/confirmation/flags; if restored choice no longer shared draw resets it. No real consent, scheduling, reservations or communication. Named franchise runtime and fixed portrait sprite held source-only.

Use two distinct native approval controls, not inferred assent from shared preference. Actual checkbox states and disabled Confirm are the only local eligibility indicators. Generated preference buttons regain focus after redraw. New source fixture uses positional selectors to avoid repeating names.

[Source contract](../contracts/controls.json) and [native declarations](../types/component.d.ts) describe existing DOM selectors; no new runtime API. Use authorized markup in independent document/iframe, classic script loaded after required nodes. Assigning values alone does not dispatch events; use actual native handlers and re-query recreated children after redraw.

## Independent deterministic edge sequence

Begin from fresh source:

1. `click #voices .voice:first-child button:first-of-type` → `#summary` text = `0 SHARED IDEAS`.
2. `click #voices .voice:nth-child(2) button:first-of-type` → `#summary` text = `1 SHARED IDEAS`.
3. `select #choice Bookshop` → `#confirm` disabled = `True`.
4. `press #agreeA Space` → `#confirm` disabled = `True`.
5. `press #agreeB Space` → `#confirm` disabled = `False`.
6. `click #confirm` → `#summary` text = `CONFIRMED · Bookshop`.
7. `click #undo` → `#summary` text = `1 SHARED IDEAS`.
8. `click #voices .voice:first-child button:first-of-type` → `#confirm` disabled = `True`.

[Edge-state fixture](../tests/fixtures/edge-state.json) pins the original runtime SHA256 and records source-derived expectations independent of the original [example](../examples/index.html). Actual browser verification at 930/390/320 CSS pixels and reduced motion remains pending. Fixture never executes downloads, external communications or real-world actions.

## Distribution and diagnosis

Held source-only in strict v0.2.0: fixed named franchise runtime and CSS portrait WebP coupling. Historical v0.1.0 artifacts and source remain preserved; no new package coordinate or public npm submission.

If expected state differs, inspect current input, status and derived values rather than editing expected assertions to hide a regression. Repeat from authorized source then test compatible host markup. [Troubleshooting](troubleshooting.md) · [Usage](usage.md) · [Accessibility](accessibility.md)
