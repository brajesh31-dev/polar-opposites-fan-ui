# Comic Sequence: working usage tutorial

Reorder four harmless sample comic caption cards and check sequence.

Four initial captions Choose book, Hello, Goodbye, Read can move up adjacent positions. Only Up controls are implemented and disabled at first. Check compares full sequence against Hello,Choose book,Read,Goodbye, Reset restores original order.

Check baseline: TRY AGAIN. Move Hello up and Read up, then Check for CORRECT. A later reorder needs Check again to recompute feedback. Reset clears verdict.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Up Hello`.
2. Named `Up Read`.
3. Click `#check`.

Expected `#summary` = **CORRECT**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Wholesome fictional dialogue order puzzle, not real scripts, communication or social profiling.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
