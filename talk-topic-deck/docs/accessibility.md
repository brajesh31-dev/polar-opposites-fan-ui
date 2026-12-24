# Talk Topic Deck: keyboard and feedback review

Text prompt and bookmark list/count readable with keyboard-native Next, Save and Clear. No selection required to skip.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Save first prompt, Next and Save second for two bookmarks. Save again to retain two, then Clear for zero without changing current prompt. Cycle four prompts to return to initial index.

### Control inventory

- `#next` — button ; declared attributes {}
- `#save` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

### Output feedback

The fixture expects 2 BOOKMARKS at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
