# Friendly Seat Map: working usage tutorial

Toggle fictional event seat availability without collecting names or personal data.

Selected row count times three sets anonymous seat array length. Each bool marks held or open; resize truncates tail on smaller size, growing adds empty positions. Reset clears all current holds; focus restores toggled button.

Toggle Seat 1 open to held, initially five open out of six. Select three rows to obtain eight open out of nine; earlier held seat remains. Toggle it back to open; shrinking drops excess tail.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Seat 1 open`.
2. Value `#rows` with value `3`.

Expected `#summary` = **8 OPEN**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local anonymous toy seat availability, not actual venue booking, reservations or occupancy policy.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
