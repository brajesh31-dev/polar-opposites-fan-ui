# Memory Index: keyboard and feedback review

Named Remove buttons identify titles; duplicates may require date context. Native date/text and textual sorted results support keyboard.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Add initial sample memory. Add Book club at2026-07-01, which sorts first against later initial date. Remove Book club to restore one record; count and dates remain clear.

### Control inventory

- `#title` — input ; declared attributes {"value": "School fair", "maxlength": "40"}
- `#date` — input date; declared attributes {"type": "date", "value": "2026-07-15"}
- `#add` — button ; declared attributes {}

### Output feedback

The fixture expects 2 MEMORIES at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard review

Remove buttons can share exact title names when duplicates exist. Use row/date context to identify target; rebuilding removes focus with no explicit restoration.

Static review is not proof of current browser or assistive-technology behavior.