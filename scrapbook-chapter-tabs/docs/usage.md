# Scrapbook Chapter Tabs: working usage tutorial

Manage ordered local chapter tabs with adding, active selection and individual removal.

Ordered array of chapter names starts School,Books,Park and active index zero. Add trimmed unique label appends and selects; clicking existing tab selects with aria-pressed/focus. Remove deletes active and clamps index to neighboring valid record.

Add default Festival to create fourth chapter and active Festival. Remove returns three; select Books, active label updates and focus follows. Add Books again rejects duplicate. Remove all gives No chapters.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#add`.

Expected `#active` = **Festival**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local chapter ordering, not persistent scrapbook account, social data or actual website navigation.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
