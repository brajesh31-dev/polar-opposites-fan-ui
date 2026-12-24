# Outing Window: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#overlap` → **0 min shared** after the actions below.

1. Value `#c` with value `17:00`.

### Additional manual boundary case

Initial overlap is thirty shared minutes. Move second start to 17:00 to reach zero; touch boundaries to see zero duration. Set end earlier than start to report invalid.

Four time inputs convert hour/minute pairs to minutes. Each end must be at least start; strict intersection length is max(0,min(endA,endB)−max(startA,startB)). Invalid windows display Check time windows.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native time controls plus exact shared duration and each window length support nonvisual understanding. Invalid text is explicit.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
