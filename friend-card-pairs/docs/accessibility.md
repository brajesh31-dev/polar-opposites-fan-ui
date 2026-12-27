# Friend Card Pairs: keyboard and feedback review

Named buttons include index and revealed motif glyph, disabled state and text matched count support review. Dynamic render can change focus; glyph pronunciation varies.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Reveal Card1 and Card6 to match stars, one of four. Reveal different symbols then Hide to retry; Reset restores zero. Matched/open cards disabled prevents duplicate selection.

### Control inventory

- `#hide` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects 1/4 MATCHED at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard review

Matched/open cards disabled, mismatch disables all eight. Native Hide/Reset provide recovery; redraw replaces buttons with no explicit focus restoration, inspect next keyboard target.

Static review is not proof of current browser or assistive-technology behavior.