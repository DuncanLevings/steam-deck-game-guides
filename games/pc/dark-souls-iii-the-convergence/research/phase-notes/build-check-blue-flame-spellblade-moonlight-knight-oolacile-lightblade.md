# Build check: blue-flame-spellblade, moonlight-knight, oolacile-lightblade

Tools: `ars.mjs` for weapon figures (one-handed, before defence, no luck part, the tool behind the handbook table), `data/bosses.json` for health and resistances, `sp.mjs` for rings, `find.mjs` and `shops.mjs` for places and prices, EquipParamProtector (float at 0x20) for armour weight, our own recount of levels and step links.

## Passed

- Levels: all 33 brackets add up from the class start, no stat falls, `after=` fits level-pace.md.
- Class kits, database ids, step links and anchors, requirements at each bracket, prices, gems and coals.
- Stones: Twinkling placed 7 by 09, 13 by 14, 15 by 18, 17 more in 43 to 47. Blue Flame and Eagle of Light +4 by 20, Moonlight Greatsword +2 at 30, +4 by 45.
- Weapon spells 40, 60, 80, 160 magic for 90, 60, 30, 60 s. Blue Flame can't hold one, the other swords can (DATA flag).
- Armour weight: Sorcerer robes 6, Assassin 10, Fallen Knight 24, Oolacile Vanguard 27.3, Lothric Knight 48.

## Blue Flame spellblade: fixed

| Where | Finding | Evidence | Fix |
|---|---|---|---|
| 01-boss | "He halves fire" | bosses.json: fire 15% | 15% less |
| play-early | Blue Flame 216 at +4 | 226 at 24 Intelligence | 226 |
| play-mid | Light Broadsword 262 at +6 | 267 at 16 Strength, 30 Intelligence | 267 |
| play-again | Early bosses "two to three times" the health | Watchdog 960 to 3,296, Vordt 1,500 to 4,682 | Up to three and a half times |
| 24-orbeck | "You own four of these six" | Only three are bought earlier on this route | Three |
| 56-boss | Left out that lightning loses nothing on the man | bosses.json | Light Broadsword named |
| 67-pontiff | Moon Lance offered as a choice | The step makes that trade | Reworded |

## Moonlight knight: fixed

| Where | Finding | Evidence | Fix |
|---|---|---|---|
| **loot-1, note 29, greatsword step** | Proofs counted wrong: two "on the High Wall", "about seven" after the lake, "about 8" at the trade | The High Wall pair lies by the Lothric Castle bonfire (phase 43). Ground finds: 2 (22), 3 (29), 1 (30), 1 (31) | Five after the lake, six at the trade, buy four for 4,000 souls and 12 crystals |
| Note 30-ring | "Ring when five more are in" against notes 32 and 40 (Darkmoon Blade first) | Own notes | Blade first, then ring |
| Light Claymore step | "Ahead from +4" | 293 against 295 at +4 | Level at +4, ahead from +5 |
| Bracket 15-24 | Moon sword "+2 or +3" | 7 Twinkling by 09, +3 costs 9 | +2 |
| 72-guardian | "Two and a half times its old attack" | 599 against the starting sword: nearer 2.7 | "Well over twice" |

## Oolacile lightblade: fixed

| Where | Finding | Evidence | Fix |
|---|---|---|---|
| 01-boss | "He halves fire" | As above | 15% less |
| 65-weapon | Sword of Guiding Light "about 500" | 520 at +10, 46 Intelligence | 520 |
| Bracket 34-43, 51-halflight | Luminous Blade "short swing" and "wide swing" | Item text: slash in front, knocks away | One wording |
| Badge step | Castle Ornaments listed as help for a sword bought in phase 40 | find.mjs: castle is phase 43 | Said that they come too late |

## Second round: fixed

| Build | Where | Finding | Evidence | Fix |
|---|---|---|---|---|
| **MK** | Bracket 106-115, loot with phase 81 | Ring of Steel Protection+1 recommended as an upgrade | sp.mjs: plain x0.75, +1 x0.88 | Plain ring (46-archdragon-1-steel) |
| MK | 61-dragon | Waves of magic named, resistance left out | He takes 40% off magic, lightning in full | Light Claymore first, waves as the slow way |
| MK | 65-weapon | +10 "half again the attack of +0" | 362 to 585 at the same stats | About 60% more |
| BF | 61-dragon | "Spears reach him well" without the 40% cut | As above | Said so, Light Broadsword named |
| BF | Brackets 15-24, 25-33, 44-50, play-late | More spells than slots, no word on which to take | 3 slots at 18 Attunement, 4 at 24, 5 at 30, Darkmoon Ring +3 | Which spells fit |
| OL | Bracket 12-24, play-early, play-mid, play-late | The same, with 2 slots at 14 Attunement | As above | Which spells fit |

No text in the three builds says that frozen enemies take more damage. Midir is given as 40% off magic everywhere.

## Left uncertain

- Which button casts from Blue Flame (the text says so).
- The equip load limit isn't decoded, so every load line stays a condition.
- "The head takes double" on Midir comes from a wiki, not from the files.
- Claymore pushing skeletons back, and how long Light Channel takes: general knowledge or untested.

## Shared files, not edited

- `keep.json`: "Two builds fight with" the Moonlight Greatsword. Of these three only the Moonlight knight does. Blue Flame draws it as a finisher.
- "Ludleth on his throne" in `keep.json` and in phases 15, 16, 19, 41, 44, 47, 50, 51 and 72. 02-firelink-people and factcheck-00-12 (DATA) put him beside Andre.
- `boss-fights.md`: fire on the Watchdog "halved", bosses.json says 15%.
- 40-shrine-3-altar-darkmoon, point 4: "Until then Proofs now come from" has one word too many.
