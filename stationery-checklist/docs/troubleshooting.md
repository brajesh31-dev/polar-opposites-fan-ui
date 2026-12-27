# Stationery Checklist: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Check Pencil, add default fourth item: 1/4 READY. Reset to 0/4 READY, keeping the added item. Check two remaining items and compare progress.

The expected independent fixture result is 1/4 READY; inspect `#summary` after native events. Model: Three initial sample labels and bool done flags. Add trimmed label appends unchecked item, duplicates allowed. Clicking native checkbox updates only that item's bool/progress without rerender. Reset clears checks but retains items.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in source or neutral SVG replacement in historical edition and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native associated label wraps checkbox, keyboard Space toggles; progress value and ready count are textual/semantic. Add redraws labels, so review focus.

**Local export limit:** Fictional local supply list, not actual inventory or tracking personal information. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

### Additional native edge diagnosis

Initial three items incomplete; Add trimmed title, duplicates permitted, fields retained. Checkbox toggles record and updates progress/summary without reconstructing list on toggle. Reset clears completion flags but retains added items. No purchase, inventory or actual school records. Generated labelled checkboxes keep focus on ordinary toggles because update only changes meter/text; Add/Reset redraw. Duplicate text requires row context. [Independent fixture](../tests/fixtures/edge-state.json). Verified strict GitHub v0.2.0 exact original JS/CSS and audited existing type-only declarations with license/metadata. Excludes HTML, source/neutral artwork, examples, fixtures and media. Historical v0.1.0 unchanged; compatible authorized host markup required, actual GitHub version and named prerelease verified; public npm deferred.
