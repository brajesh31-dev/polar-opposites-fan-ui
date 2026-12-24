# Reading Column Balance: working usage tutorial

Allocate numbered fictional reading-card slips across one to four columns, preserving each identity and balancing counts.

A bounded numbered list allocates cards across columns by quotient and remainder. Counts differ by no more than one, and each identity appears exactly once.

Set number of reading cards to 12 while columns stay three; inspect 4 · 4 · 4 CARDS.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#count` with value `12`.

Expected `#summary` = **4 · 4 · 4 CARDS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Invented library-club stationery only, no actual reading records or personal details.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
