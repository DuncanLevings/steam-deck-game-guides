# Data audit

Run 2026-12-31 with `source-notes/tools/audit.mjs` (private tools folder), over all phases, handbook topics and builds, against the official data saved the same day.

| Check | Values | Differences |
|---|---|---|
| Material amounts against official recipes | 394 | 81, all vendor prices, quest amounts or totals that aren't recipes |
| Two-decimal percentages against the official drop tables | 8 | 1, a Focus lens rate that isn't a drop |
| Mission names in "name, planet" form against the official star chart | 20 | 1, a sentence the pattern picked up, not a mission name |
| Mastery Ranks of the builds' weapons | see below | none |

- Weapon ranks compared by hand-written list: Torid, Dual Ichor, Hek, Lex, Orthos, Laetum, Sancti Magistar, Kuva Nukor.
- Totals re-added: Uriel's parts (1,975 / 880 / 350), Wisp's Hexenon (1,200).
- `data/items.json` and `data/mods.json` are generated from the same data, so they aren't compared again.
- Not covered: vendor prices, rounded percentages and amounts written in words. Those rest on the wiki sources.
