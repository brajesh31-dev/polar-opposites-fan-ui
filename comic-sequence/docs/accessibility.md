# Comic Sequence: keyboard and feedback review

Named Up actions identify cards and disabled boundary; captions text and status make sequence understandable. Rerender may replace focus.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Check baseline: TRY AGAIN. Move Hello up and Read up, then Check for CORRECT. A later reorder needs Check again to recompute feedback. Reset clears verdict.

### Control inventory

- `#check` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects CORRECT at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard review

Generated Up buttons native disabled first row; redraw does not restore row focus. Persistent Check verifies current exact order, not stale earlier verdict.

Static review is not proof of current browser or assistive-technology behavior.