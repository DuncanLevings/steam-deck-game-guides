# Build check: black-flame-swordsman, lightning-twin-blades, katana-frost-scythe, crimson-dancer

Checked 2026-12-31 against decoded data, bosses.json and the phase texts. Nothing play-tested.

## The three open claims of the main build
- **Onyx Blade's skill: wrong as written, fixed.** SpEffectParam 130022401: offset 0x60 = 145, duration 45 s. The same offset holds Charcoal Pine Resin's 85, so it is **fire**, not dark. WEB agrees (Fextralife, Elfriede's Blackflame: 145 fire, 45 s, 19 focus). The cost is WEB only. Text now says fire, and to leave it alone at the Demon Prince.
- **Demon's Scar casts pyromancies: true.** Its item text calls it both a blade and a pyromancy flame. But it needs **16 Dexterity** (find.mjs weapon) and the build stops at 12. Loot 11 named only Intelligence and Faith; fixed.
- **Pestilent Mist on Midir: works.** SpEffectParam 101740000: 0.1% of maximum health plus 10 every 0.2 s. At 15,860 health that is about 130 a second, 0.8%, untouched by absorption. WEB (Fextralife, Midir and Pestilent Mist pages) names him as a prime target. INFERRED: ticks don't stack, and he stays in the cloud. Time in the cloud is not measured.

## Other findings
| Build | Finding | Evidence | Fix |
|---|---|---|---|
| black-flame | Two Slabs kept, but sword, flame and Onyx Blade need three (four are found by 44) | level-pace.md | Three |
| black-flame | Load limit left out rings | 48 x 0.7 = 33.6 | "rings included" |
| black-flame | Halflight "without a card", but he has one | bosses.json | Reworded |
| twin-blades, katana | Gold resin "once she has the Xanthous Ashes": three are sold from Dreamchaser's Ashes on | find.mjs item | Added |
| katana | Casting with an unmet one-handed need had no source | none | "To be confirmed while playing" |
| katana | Frost per hit was open | SpEffectParam 143021900, 0x1ac = 45; Frozen Weapon 48. Offset INFERRED from the row's use | Added, 63 to 252 needed |
| crimson | "Five or six" hits with Rouge | 30 + 20 a hit, 252 needed = 6 | About six |
| crimson | Second sword in the middle stage passes 70% | 21.5 + 5.5 + 5.5 + rings about 3.3 = 35.8 against 34.3 | Only with Prisoner's Chain |
| crimson | Crow Talons "a tenth weaker" | 348 against 400 | An eighth |
| crimson | Soul of Cinder missing from the 252 list | bosses.mjs | Added |
| crimson | Hunt did not say how to get back to the bonfire | 22-catacombs-ashes ends a floor above | Added |

## Checked and right
- All 37 bracket totals, recounted by script from the class start, match level-pace.md.
- Attack ratings quoted in the texts, spell needs, slots, focus (104 at 12, 115 at 14, 136 at 18), prices, gems, coals, soul trades.
- Bleed, crimson: 112 Crystal Sage and the Gravetender's wolf, 154 Father Ariandel, 200 Iudex, 542 Watchers and Wyvern, 999 for every boss listed as immune, 252 for the rest. Weapon 30, Rouge 20 (row 2181), Blood infusion 38.
- Swordsman hunt in 22: npc 117000, 3 placed, 3%; two stand level with the bonfire. Anri's talks and the invader close only with Wolnir (missables.md), Yoel is gone on entry anyway. The hunt locks nothing out.
- Karla: only black-flame buys from her early, and its step gives the price in levels.

## Still open
- Halflight's bleed value. Exact room of the two swordsmen (verify stays). Real time Midir spends in the mist.
