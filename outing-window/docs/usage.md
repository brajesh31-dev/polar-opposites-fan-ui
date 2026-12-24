# Outing Window: working usage tutorial

Compare two fictional after-school availability windows and show exact shared time.

Four time inputs convert hour/minute pairs to minutes. Each end must be at least start; strict intersection length is max(0,min(endA,endB)−max(startA,startB)). Invalid windows display Check time windows.

Initial overlap is thirty shared minutes. Move second start to 17:00 to reach zero; touch boundaries to see zero duration. Set end earlier than start to report invalid.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#c` with value `17:00`.

Expected `#overlap` = **0 min shared**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional after-school scheduling math only, not a real meeting or coordination service.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
