# Two Voices Planner

![Original unofficial Two Voices Planner illustration](assets/two-voices-planner.webp)

Two fictional participants independently opt into outing ideas. Compare overlap, confirm only shared choices with both explicit approvals and undo.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Two distinct fictional preference arrays hold optional ideas. Intersection alone populates a local choice selector; selecting any idea or changing either preference clears both approvals and confirmation. Both independently controlled checkboxes must be checked before confirming shared idea. History snapshots preferences, selected idea and approvals on relevant operations; undo restores prior model state, not real consent.

## Worked practice

Activate Suzuki prefers Bookshop: zero shared. Activate Tani prefers Bookshop: one shared. Choose Bookshop and check only first approval: Confirm remains disabled. Check second independently, then confirm to read CONFIRMED · Bookshop. Undo returns preceding shared model without removing either preference. Changing preferences resets approvals.

The independently executable example applies this sample from a fresh document:

1. Named `Suzuki prefers Bookshop`.
2. Named `Tani prefers Bookshop`.
3. Value `#choice` with value `Bookshop`.
4. Click `#agreeA`.
5. Click `#agreeB`.
6. Click `#confirm`.

Expected output: **CONFIRMED · Bookshop** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Named buttons identify participant and idea with aria-pressed and restore focus; both native separately labeled checkboxes must remain explicit and unchecked by default. Text shared/confirmed summary communicates actual model only.

Wholesome invented independent-choice teaching exercise, not a real relationship assessment, communication, permission or consent mechanism. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `two-voices-planner/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./two-voices-planner --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-polaropposites-two-voices-planner-0.1.0.tgz --ignore-scripts
```

Preserved historical v0.1.0 GitHub Packages coordinate, subject to actual availability and authenticated access:

```sh
npm install @brajesh31-dev/polaropposites-two-voices-planner@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Historical command is distinct from the new strict candidate. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Historical v0.1.0 neutral decoration remains separate from original source. Held source-only in strict v0.2.0: fixed named franchise runtime and CSS portrait WebP coupling. Historical v0.1.0 artifacts and source remain preserved; no new package coordinate or public npm submission.

## New strict distribution and native edge behavior

Held source-only in strict v0.2.0: fixed named franchise runtime and CSS portrait WebP coupling. Historical v0.1.0 artifacts and source remain preserved; no new package coordinate or public npm submission.

[Advanced source integration](docs/advanced-integration.md) and [edge fixture](tests/fixtures/edge-state.json) add independently reproducible checks without changing existing runtime.
