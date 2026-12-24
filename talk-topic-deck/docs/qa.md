# Talk Topic Deck: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **2 BOOKMARKS** after the actions below.

1. Click `#save`.
2. Click `#next`.
3. Click `#save`.

### Additional manual boundary case

Save first prompt, Next and Save second for two bookmarks. Save again to retain two, then Clear for zero without changing current prompt. Cycle four prompts to return to initial index.

Four fixed harmless prompts indexed cyclically; Next advances modulo four. Save adds current index to Set, duplicate bookmark no new record; Clear removes bookmarked set only. Display does not infer interests.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Text prompt and bookmark list/count readable with keyboard-native Next, Save and Clear. No selection required to skip.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
