# Snack Split: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#remainder` → **3 left over** after the actions below.

1. Value `#pieces` with value `23`.
2. Value `#friends` with value `5`.

### Additional manual boundary case

Enter 23 pieces and five friends for four each and three left. Change to twenty for zero remainder. Increase friend count to observe integer quotient change.

Integer model piece count divided by friend count yields floor quotient and remainder. Every sample place has same quotient; leftovers stay outside, and no diet, preference or consumption model is included.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native number/range inputs and per-place numeric text communicate actual arithmetic beyond decorative portions.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
