# Fact-check of silent-blade

2027-01-01. Checked against decoded data, the phases and bosses.json. Calculated, not played.

| Finding | Evidence | Fix |
|---|---|---|
| The step silent-blade-sharp sent the player to the Handmaid for arrows | Shop rows: Standard Arrow only at Greirat (10 souls) until his ashes. He is home in 18 (back after 13, leaves in 24) | Greirat named, 60 arrows |
| Gold Pine Resin advised for Midir | He absorbs 61% of lightning | Plain Estoc first, playthroughs 1 and 2 |
| Dancer: Gold or Charcoal, while 4 Human Pine Resin from 08 were never mentioned | Absorption: dark -26, lightning 17, fire 18 | Human Pine Resin, kept in loot 2 |
| Ringed Knights "two or three stabs" | Health 2,009 to 3,298, absorb 21 to 24% physical and 22% fire. Dagger +10 stab 1,154 before defence, about 1,500 with the Hornet Ring | Three, four for the strongest |
| Winged knight in 04 "three or four stabs" | Health 508, stab 530 to 585 before defence | Two or three |
| Jailers "one stab each" | Health 727, Dagger +6 stab 881 before defence | One, sometimes two |
| Summary: knights not mentioned | Stealth.md health figures | "knights take two" |
| Big brutes missing from "can't be stabbed" | ThrowParam c1260: 30201 only, no 30400 | Added |
| Alluring Skull used on the two exiles and the big-hands | Exiles are player-body people (c0000). The item text says "certain types of enemies". No source for either | Removed |
| Spook "takes away all damage from falls" | A deadly drop still kills, known from general play, not decoded | Said so |
| The phase tells the player to keep 500 souls, but the Dagger and infusion come first | 02-firelink-level, Dagger 300, Heal Aid 500 | New note silent-blade-note-souls |
| Flask split told at the bonfire | 02-firelink-smith: Andre does it | Moved to the Andre line |
| Longbow with Nameless Knight Set reaches 70% in 19 | 21.5 + 9 + 4 + rings 1.9 = 36.4 of 52 | Assassin clothes for that fight |
| Unlimited Gold Pine Resin not explained | Xanthous Ashes, 31-dungeon-2-dusk | Loot 5 |
| stealth.md: the Demon Prince listed with a critical | Rows exist for c5020 (the two demons), none for c5021 and c5022 | Corrected, Winged Knight health and resistances added |

## Confirmed
- ThrowParam: backstab rows for Winged Knight c1290, Ringed Knight c6260, jailer c2230 (no riposte), deacons c5220 to c5227, Friede c6020, Abyss Watchers c3040, Black, Silver and Lothric Knights, Darkwraith. Exiles, Vilhelm, Hawkwood, Halflight, Horace, Creighton, Hodrick and Eygon use the player body. Gael c6200 has a riposte only. Big-hands c2040 only a critical.
- Inserted steps: souls, gems, coals and scrolls are there. Sharp: Farron Coal handed in at 13, gem from 06, a second gem in 22. Silent ring: both scrolls given in 20, all four spells on sale, 8,000 is under one level. Phases 49 and 50 still work.
- All nine level totals. Load under 70% in every stage with the named gear. Two slots from the start, three at Attunement 18.
- All attack figures in the table of stealth.md, critical values 30 and 0.

## Open
- Enemy defence isn't decoded, so the number of stabs is an estimate.
- Whether the kneeling hollow in 03 accepts a stab while it prays. The data only shows that its body type does.
- Whether Orbeck's Spook is on sale for an Assassin who already knows it. The route assumes it.
