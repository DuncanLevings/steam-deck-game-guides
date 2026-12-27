# Data audit — Ratchet & Clank: Into the Nexus

Re-run 2026-12-27 after the Stage 5 final-pass edits (`sync_coverage.cjs`: mapped 176, unmapped 0; `inxs_link_dbs.cjs`: 150 steps, 97 with cards, 216 links; `npm run validate`: 0 errors for this pack).

| Item | Game data (`data.md`) | Database (`data/*.json`) | Coverage (`coverage.json`) | Match |
|---|---|---|---|---|
| Trophies | 23 (`TROP.SFM`) | – | 23 achievements, all mapped | yes |
| Skill points | 40 (18 Netherverse + 22) | `skill-points.json` 40 | 40 `sp-*` | yes |
| Gold bolts | 12 (10 placed + 2 arena) | `gold-bolts.json` 12 (Yerek 3, Silox 3, Kragg 2, Thram 2, Igliak 2) | 12 `gb-*` | yes |
| RYNO VII holo-plans | 9 (8 placed + 1 arena) | `holo-plans.json` 9 | 9 `rp-*` | yes |
| Arena challenges | 20 in 4 cups | `arena.json` 20 | 20 `arena-*` + 4 `cup-*` | yes |
| Netherverse segments | 6 | `netherverse.json` 6 | 6 `nv-*` | yes |
| Weapons | 12 with Omega rows | `weapons.json` 12 | 12 `w-*`, 12 `omega-*`, 12 `v6-*`, 12 `grid-*` | yes |
| Armour | 5 rows, 3 for sale + Thug start + Volcanox | `armour.json` 5 | 4 `armor-*` (Volcanox excluded: pre-order code item) | yes |
| Nightmare Box types | 12 classes (`confirm-code.md` §5) | `enemies.json` 12 "Counts" + 6 "Does not count" | via `t-your-worst-nightmare` | yes; final pass confirmed each class's creature from placement data (`data/tables/nightmare_classes.tsv`) |
| Vault keys | 5 placed + Smuggler = 6 | – | 6 `vault-*` | yes |
| Horns | 100 (60 + 40 fossils) | – | 3 `horns-*` milestones | yes |
| Raritanium crystals | Yerek corrected to 12 objects in 10 spots (final pass) | – (not a 100% item) | – | n/a |

Excluded with a reason: `armor-volcanox`. No unmapped coverage item. No mods, so one setup only.
