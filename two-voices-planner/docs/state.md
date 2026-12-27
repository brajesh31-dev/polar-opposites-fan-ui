# Two Voices Planner: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Two distinct fictional preference arrays hold optional ideas. Intersection alone populates a local choice selector; selecting any idea or changing either preference clears both approvals and confirmation. Both independently controlled checkboxes must be checked before confirming shared idea. History snapshots preferences, selected idea and approvals on relevant operations; undo restores prior model state, not real consent.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value CONFIRMED · Bookshop.

Activate Suzuki prefers Bookshop: zero shared. Activate Tani prefers Bookshop: one shared. Choose Bookshop and check only first approval: Confirm remains disabled. Check second independently, then confirm to read CONFIRMED · Bookshop. Undo returns preceding shared model without removing either preference. Changing preferences resets approvals.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#choice` — select ; options 
- `#agreeA` — input checkbox; declared attributes {"type": "checkbox"}
- `#agreeB` — input checkbox; declared attributes {"type": "checkbox"}
- `#confirm` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#voices` (div)
- `#overlap` (div)
- `#status` (p)

Wholesome invented independent-choice teaching exercise, not a real relationship assessment, communication, permission or consent mechanism. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state boundary

Two local fictional participants maintain independent preference sets. Only shared option can be chosen; changing preference or choice resets both approvals and confirmation. Approval checkbox changes clear confirmation but do not themselves snapshot. Confirm requires selected shared option and both flags; accepted Confirm snapshots. Undo restores prior preference/choice/confirmation/flags; if restored choice no longer shared draw resets it. No real consent, scheduling, reservations or communication. Named franchise runtime and fixed portrait sprite held source-only. Use two distinct native approval controls, not inferred assent from shared preference. Actual checkbox states and disabled Confirm are the only local eligibility indicators. Generated preference buttons regain focus after redraw. New source fixture uses positional selectors to avoid repeating names. [Independent source-derived fixture](../tests/fixtures/edge-state.json) records additional source expectations from fresh load; hosted source edge verification passed at all three widths.
