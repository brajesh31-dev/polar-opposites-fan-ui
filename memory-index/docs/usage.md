# Memory Index: working usage tutorial

Add fictional scrapbook memories with dates, sort chronologically, and remove entries.

Local list records trimmed title and date, display sorts date lexicographically as ISO, removal deletes exact object not matching title. Blank fields do not append; duplicate titles/dates permitted.

Add initial sample memory. Add Book club at2026-07-01, which sorts first against later initial date. Remove Book club to restore one record; count and dates remain clear.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#add`.
2. Value `#title` with value `Book club`.
3. Value `#date` with value `2026-07-01`.
4. Click `#add`.

Expected `#summary` = **2 MEMORIES**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Artificial scrapbook labels only, not collecting personal memory, diary or student information.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
