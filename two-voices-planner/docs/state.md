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
