# Build check: moonlight-sorcerer, crystal-scholar, chaos-pyromancer

2026-12-31. Checked by script against ShopLineupParam, SpEffectParam, Magic, Bullet, AtkParam_Pc, NpcParam and event flags, then the phases. Not play-tested.

## Fixed: serious
| Build | Finding | Evidence | Fix |
|---|---|---|---|
| Both sorcerers | "Don't buy Soul Arrow or Heavy Soul Arrow from anyone" keeps Orbeck at the shrine for good: no ashes, no Morion Blade | Events 14005501 and 14005503 (m40) check the stock flags of all 24 of his shop rows, 73301110 and 73301130 included. Owning the spell from the class or Yoel sets other flags | Buy both from him in Part 21 |
| Both sorcerers | The burial Fire Gem goes on the Mail Breaker in 02, before the Broadsword exists | 02-firelink-smith line 3 | Warning in the first loot block |
| Moonlight | Ticking 73-r2-road-trade ticks Master of Sorceries eight parts early; the count in 67 is one too high | coverage, 67-before-kiln-spells | Two short info steps (`-count-kiln`, `-count-hail`); 39 and 73 saved for later, ticked in 81 |
| Pyromancer | "Put the lake's boss off until after the dungeon" leaves Greirat out during the kitchen talk, which kills him | 24-irithyll-gate-greirat, 26-lake-2-greirat, 28-irithyll-2-kitchen | Warning in the step |
| Pyromancer | Crown of Dusk as "stronger spells" | SpEffect 6330: magic attack x1.05 (fields 298 and 2ac, the Magic Clutch Ring's), magic taken x1.30; 6331: magic power x1.04. Nothing in the fire fields | Removed, with the reason |

## Fixed: small
- Both sorcerers: Vordt listed as near normal against magic (24% off). Izalith Staff called weaker; it can't be used (10 Faith, build has 7). Staff step moved to the end of 32, to save a trip back to the chapel. Part 20 has only two purchases left after the early scrolls.
- Moonlight: demons of the Dreg Heap "arrows only"; they are weak to slash, and the sword passes about 500 of 567. The wave's focus cost isn't in the data: only the skill's is stated now. +3 to +5 is 27 to 32%, not "about a quarter". Trade steps now say to travel to the shrine; new chunks named. Breath trade moved after 81-r2-castle-dark, which starts on the castle roof. Old Moonlight's slot.
- Crystal: Scholar Ring (43) can't bring 50 Intelligence sooner (reached in 41). Dark Edge's price given in levels.
- Pyromancer: Vestiges isn't the hardest hit of the playthrough (340 against Seething Chaos 200 + 392). "Two late bosses", as Wolnir holds back both too. Raw and Dark left out of the dagger in 49. The second Raw Gem belongs to the infusion list if the first was lost.

## Confirmed
- All 33 bracket totals; slots and focus of every hotbar; load under 70%; armour weights 8.9, 10.0 and 9.4.
- Prices, places, requirements and phases of the named spells, rings, staffs and weapons.
- Oceiros's soul: 39 is a legal swap (handbook 09-boss-souls), 81-r2-castle-king is required and gives it again, both trades cost 10,000. The build uses `skip` with a reason, as the schema asks.
- Scales: 11 on the route by 39 against 7 needed, and 8 more by the end of 41. Slabs: Siegward's for the sword, 43 and 44 for staff and Broadsword.
- Mace: Raw 03, Dark 22 (coal 31), Raw 41, Dark 39, 52 or 58. 49 still works. Only two sure Raw Gems exist per playthrough.
- Boss absorptions, apart from those fixed. Attack ratings with build-ar.mjs.

## Open
- Halflight's absorptions, Midir's head, Pestilent Mist's share on bosses.
- Which of Gael's two rows is which part (dark 72 and 46%). At 46% the dark Mace beats the raw one in that part.
- Whether the infusion achievement counts infusions on different weapons (the shared route assumes it).
- Whether a wave of the Moonlight Greatsword costs focus.
- That a sold-out flag is set only by buying is read from the shop table, not played.

## Shared files, not changed
- 21-before-catacombs-spells and 50-spells-1-orbeck: a Sorcerer, or anyone who bought from Yoel, already owns Soul Arrow and Heavy Soul Arrow and will skip them. They must be bought from Orbeck himself, or he never leaves (67-before-kiln-ashes).
- 02-firelink-smith: tells every player to use the Fire Gem at once. That hurts each build whose gem is meant for a later weapon.
- 73-r2-road-trade and 67-before-kiln-spells assume the shared soul order, though handbook 09-boss-souls allows a swap. One line would cover it.
