# Reading Column Balance: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **4 · 4 · 4 CARDS** after the actions below.

1. Value `#count` with value `12`.

### Additional manual boundary case

Set number of reading cards to 12 while columns stay three; inspect 4 · 4 · 4 CARDS.

A bounded numbered list allocates cards across columns by quotient and remainder. Counts differ by no more than one, and each identity appears exactly once.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native labeled sliders and written counts complement actual card labels; verify reflow at narrow widths.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
