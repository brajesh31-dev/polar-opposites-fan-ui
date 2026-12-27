# Scrapbook Chapter Tabs: keyboard and feedback review

Native named buttons, aria-pressed and active text show selected chapter, focus restored on selection. Disabled remove when empty.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Add default Festival to create fourth chapter and active Festival. Remove returns three; select Books, active label updates and focus follows. Add Books again rejects duplicate. Remove all gives No chapters.

### Control inventory

- `#name` — input ; declared attributes {"maxlength": "30", "value": "Festival"}
- `#add` — button ; declared attributes {}
- `#remove` — button ; declared attributes {}

### Output feedback

The fixture expects Festival at `#active`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard review

Choice buttons labeled by chapter and aria-pressed, not ARIA tabs. Clicking existing chapter explicitly refocuses replacement, Add/Remove redraw without per-button focus restoration. Remove disabled empty.

Static review is not proof of current browser or assistive-technology behavior.