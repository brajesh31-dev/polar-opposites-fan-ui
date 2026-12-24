# Friendly Seat Map: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **8 OPEN** after the actions below.

1. Named `Seat 1 open`.
2. Value `#rows` with value `3`.

### Additional manual boundary case

Toggle Seat 1 open to held, initially five open out of six. Select three rows to obtain eight open out of nine; earlier held seat remains. Toggle it back to open; shrinking drops excess tail.

Selected row count times three sets anonymous seat array length. Each bool marks held or open; resize truncates tail on smaller size, growing adds empty positions. Reset clears all current holds; focus restores toggled button.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Named seats expose index/state and aria-pressed, focus follows activation. No personal names are collected; summary count communicates availability.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
