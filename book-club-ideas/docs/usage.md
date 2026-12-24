# Book Club Ideas: working usage tutorial

Create a local list of fictional book-club ideas with optional approval toggles and deletion.

Local list begins empty and accepts trimmed nonempty ideas, each with independent bool approval marker. Named Like/Unmark toggles one row, Remove deletes exact item index. Summary counts marked and all ideas.

Add default Read a comic, mark Like and read 1/1 LIKED. Unmark to 0/1, remove to 0/0. Duplicate titles are permitted and index distinguishes them; empty label contributes nothing.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#add`.
2. Named `Like Read a comic`.

Expected `#summary` = **1/1 LIKED**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Invented club list, not actual voting, social feedback or preference profiling.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
