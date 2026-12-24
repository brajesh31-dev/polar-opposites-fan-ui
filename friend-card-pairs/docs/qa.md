# Friend Card Pairs: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **1/4 MATCHED** after the actions below.

1. Named `Card 1`.
2. Named `Card 6`.

### Additional manual boundary case

Reveal Card1 and Card6 to match stars, one of four. Reveal different symbols then Hide to retry; Reset restores zero. Matched/open cards disabled prevents duplicate selection.

Eight fixed decorative symbols make four pairs. Selecting unmatched reveals; matching two move to done array, mismatches remain until Hide. Reset clears all; count done/2. Hide can conceal a single open card.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Named buttons include index and revealed motif glyph, disabled state and text matched count support review. Dynamic render can change focus; glyph pronunciation varies.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
