# Supply Points: working usage tutorial

Calculate fictional shared craft supply points with quantity limits and a budget comparison.

Quantities Paper/Stickers integers 0–20, budget integer0–100. Mock cost 3 per Paper plus2 per Sticker; summary compares against chosen budget. Invalid quantity displays Check quantities and leaves prior summary projection.

Initial configuration yields 12 LEFT. Set paper ten and see 6 OVER. Set budget to exact cost for zero remaining; invalid values reject numeric calculation. Itemized totals match arithmetic.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#a` with value `10`.

Expected `#summary` = **6 OVER**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Synthetic mock points only, no actual finance, shopping or payments.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
