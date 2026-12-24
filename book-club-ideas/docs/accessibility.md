# Book Club Ideas: keyboard and feedback review

Native inputs and dynamic buttons identify row idea and marked status; count supplements display. Rerender can replace focus.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Add default Read a comic, mark Like and read 1/1 LIKED. Unmark to 0/1, remove to 0/0. Duplicate titles are permitted and index distinguishes them; empty label contributes nothing.

### Control inventory

- `#idea` — input ; declared attributes {"value": "Read a comic", "maxlength": "50"}
- `#add` — button ; declared attributes {}

### Output feedback

The fixture expects 1/1 LIKED at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
