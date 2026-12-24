# Memory Index: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Click `#add`.
2. Value `#title` with value `Book club`.
3. Value `#date` with value `2026-07-01`.
4. Click `#add`.

Expected: 2 MEMORIES at `#summary`. Add initial sample memory. Add Book club at2026-07-01, which sorts first against later initial date. Remove Book club to restore one record; count and dates remain clear.

Named Remove buttons identify titles; duplicates may require date context. Native date/text and textual sorted results support keyboard. Artificial scrapbook labels only, not collecting personal memory, diary or student information. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.
