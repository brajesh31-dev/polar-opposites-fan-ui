# Stationery Checklist: working usage tutorial

Tick, add and clear sample school stationery checklist entries, with live completion progress.

Three initial sample labels and bool done flags. Add trimmed label appends unchecked item, duplicates allowed. Clicking native checkbox updates only that item's bool/progress without rerender. Reset clears checks but retains items.

Check Pencil, add default fourth item: 1/4 READY. Reset to 0/4 READY, keeping the added item. Check two remaining items and compare progress.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Pencil`.
2. Click `#add`.

Expected `#summary` = **1/4 READY**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional local supply list, not actual inventory or tracking personal information.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
