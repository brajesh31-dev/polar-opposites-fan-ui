# Two Voices Planner: working usage tutorial

Two fictional participants independently opt into outing ideas. Compare overlap, confirm only shared choices with both explicit approvals and undo.

Two distinct fictional preference arrays hold optional ideas. Intersection alone populates a local choice selector; selecting any idea or changing either preference clears both approvals and confirmation. Both independently controlled checkboxes must be checked before confirming shared idea. History snapshots preferences, selected idea and approvals on relevant operations; undo restores prior model state, not real consent.

Activate Suzuki prefers Bookshop: zero shared. Activate Tani prefers Bookshop: one shared. Choose Bookshop and check only first approval: Confirm remains disabled. Check second independently, then confirm to read CONFIRMED · Bookshop. Undo returns preceding shared model without removing either preference. Changing preferences resets approvals.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Suzuki prefers Bookshop`.
2. Named `Tani prefers Bookshop`.
3. Value `#choice` with value `Bookshop`.
4. Click `#agreeA`.
5. Click `#agreeB`.
6. Click `#confirm`.

Expected `#summary` = **CONFIRMED · Bookshop**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Wholesome invented independent-choice teaching exercise, not a real relationship assessment, communication, permission or consent mechanism.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
