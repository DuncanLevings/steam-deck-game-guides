# Build check: abyssal-hexblade, frost-ronin

Tools: ars.mjs (attack), sp.mjs and the SpEffect rows (rings, frost, debuffs), spelldmg.mjs and AtkParam_Pc (spells), bossres.mjs, bosses.json and stages.md (resistances), find.mjs (items), a recount script for levels.

## Passed

- Levels: 12 brackets each add up from Warlock 13 and Forlorn Soldier 18 and fit level-pace.md.
- All step links exist (218 steps, rerun at the end). Class kits, requirements, spell prices and FP.
- Attack figures, except the one below. Morion +10 560, Moonlight Greatsword +10 558, Royal Dark Sword +10 510, White Mist +10 488 at 16/15/40/20.
- Casting tools: Sceptre +1 159 against Heretic's Staff +2 154; Void Flame +1 161 against Dark Flame +2 156. "Swap one level below" holds.
- Twinkling Titanite: about 17 lie on the way before the swamp, 11 in the castle, 9 on the dragon peak. Both plans fit.
- All dark swords, the scythe, White Mist, Moonlight Greatsword and Essence Broadsword carry the flag for resins and weapon spells.
- Boss advice agrees with the data. The Demon Prince's own rows are 502100 and 502200 to 502203: fire immune, all else 0. Row 502000 is a health dummy.
- Load 54 to 65% (limit 40 + Vitality is inferred).

## Abyssal hexblade: fixed

| Where | Finding | Evidence | Fix |
|---|---|---|---|
| late play, loot-8, loot-12, note 81-ring | Ring of Steel Protection+1 worn as an upgrade | physical taken x0.88, plain ring x0.75 | Plain ring from Part 46, +1 for the list. New note on 46-archdragon-1-steel |
| play-dark | "Dark Edge hits twice" | rows 11613000 and 11613100 are right-hand and left-hand casts, same pattern as Soul Greatsword. One hit of 250 | Rewritten. Umbral Edge (385 and a burst) compared again |
| brackets 66, 79, 93, 106, 116, play-late | Four and five spells in three and four slots | 18 Attunement = 3, 24 = 4, Saint's Ring +1 | Saint's Ring or a swap named at each bracket |
| goal and note dark sword | "Nearly a fifth more" | 288 against 254 at equal stats | "About an eighth" |
| gear, left hand | Heretic's Staff skill used from the second place as a sure thing | The effect belongs to the left-hand slot | "Test that once" |
| note 42-garden-boss | Explained by the unmodded game | Brief | Rewritten |
| loot-6 | Ten Proofs, no word on the count | Step 32: 7 on the way | Said so |
| notes 86, 90, 92 | Repeated their step | Step text | Build-specific advice |
| parts 66, 67, 82 | Eight big rematches without a note | Brief, point 7 | Notes added |

## Frost ronin: fixed

| Where | Finding | Evidence | Fix |
|---|---|---|---|
| summary, play, notes 01, 21, 23, 28, 57, 86 | "A frozen enemy takes more damage" was the base of the build | Player frost rows (130100711, 170000017, 170000018 and others) have only the burst (5% of health + 50) and the 8-second state. The unmodded rows had x1.07 | Built on repeated bursts and on Oblivion, which clears frost. "To be confirmed while playing" |
| play-oblivion | Size and length of Oblivion's dark bonus missing | Text 10%, row 20%, 2 seconds per hit | Both given, with the timing |
| gear, brackets 79 to 121, loot-6, notes 30 and 72 | Up to five or six spells in three or four slots | As above | Darkmoon Ring (+3 slots) in the Life Ring's place, Saint's Ring as fallback |
| bracket 27 | Three spells in two slots | 14 Attunement = 2 | Saint's Ring named |
| late play, loot-8, loot-12, note 81-ring | Same ring error as above | | Same fix |
| notes 05-statue, 81-ready | "No frost spells" on bosses that can't freeze | Frost Orb is 250 dark damage for 175 FP | They still do their dark damage |
| note 42-garden-boss | Explained by the unmodded game | | Rewritten |
| parts 66, 67, 82 | Eight big rematches without a note | | Notes added |

## Left uncertain

- Whether anything about a frozen enemy still raises damage in play, and whether the bar can refill during the frozen state.
- Whether weapon spells add their damage to swords with dark or magic of their own. The flag allows it. Both files ask for one test.
- Whether the Heretic's Staff bonus stays after a swap.
- Whether Umbral Edge's blade and burst both hit one target.
- Equip load limit (inferred).

## Shared files, not edited

- handbook/10-status.md: says a frozen target takes more damage for about 8 seconds. The mod's player rows don't show it.
- builds/moonlight-knight.md (lines 173, 244) and builds/dreadnought.md (line 212): recommend Ring of Steel Protection+1. The plain ring is twice as strong.
- builds/druid-summoner.md, note 38-anor-londo-wyvern: says the wyvern will freeze quickly. It is immune to frost (stages.md line 183 and the step itself).
- keep.json: claims fit these two builds. The plain Ring of Steel Protection is missing although several builds can use it.
- Steps 46-archdragon-1-steel and 81-r2-castle-ring: could say that the plain ring protects better than the +1.
