# Two Voices Planner: keyboard and feedback review

Named buttons identify participant and idea with aria-pressed and restore focus; both native separately labeled checkboxes must remain explicit and unchecked by default. Text shared/confirmed summary communicates actual model only.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Activate Suzuki prefers Bookshop: zero shared. Activate Tani prefers Bookshop: one shared. Choose Bookshop and check only first approval: Confirm remains disabled. Check second independently, then confirm to read CONFIRMED · Bookshop. Undo returns preceding shared model without removing either preference. Changing preferences resets approvals.

### Control inventory

- `#choice` — select ; options 
- `#agreeA` — input checkbox; declared attributes {"type": "checkbox"}
- `#agreeB` — input checkbox; declared attributes {"type": "checkbox"}
- `#confirm` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

### Output feedback

The fixture expects CONFIRMED · Bookshop at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
