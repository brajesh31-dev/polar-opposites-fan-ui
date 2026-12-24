# Paper Contrast Proof: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **21.00:1 CONTRAST** after the actions below.

1. Value `#ink` with value `#000000`.
2. Value `#paper` with value `#ffffff`.

### Additional manual boundary case

Set ink black and paper white, then inspect 21.00:1 CONTRAST.

Encoded digital RGB colors convert to relative luminance; the symmetric contrast ratio compares two values and updates the same actual sample.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Labeled native color controls and the written ratio remain visible independent of color. A ratio alone is not an accessibility conformance claim.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
