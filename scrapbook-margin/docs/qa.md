# Scrapbook Margin: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **25 × 30 PX** after the actions below.

1. Value `#x` with value `25`.
2. Value `#y` with value `30`.

### Additional manual boundary case

Set horizontal25 and vertical30 for 25 × 30 PX and padding 30px 25px. Change horizontal only to inspect independent axis. Verify actual mobile overflow when browser available.

Two sliders set horizontal and vertical CSS padding separately. CSS shorthand uses y then x; summary reports x × y pixels. Inner specimen changes spacing without altering content.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native sliders and numeric text expose geometry; layout remains decorative specimen.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
