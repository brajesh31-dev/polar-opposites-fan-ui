# Stationery Checklist: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **1/4 READY** after the actions below.

1. Named `Pencil`.
2. Click `#add`.

### Additional manual boundary case

Check Pencil, add default fourth item: 1/4 READY. Reset to 0/4 READY, keeping the added item. Check two remaining items and compare progress.

Three initial sample labels and bool done flags. Add trimmed label appends unchecked item, duplicates allowed. Clicking native checkbox updates only that item's bool/progress without rerender. Reset clears checks but retains items.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native associated label wraps checkbox, keyboard Space toggles; progress value and ready count are textual/semantic. Add redraws labels, so review focus.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
