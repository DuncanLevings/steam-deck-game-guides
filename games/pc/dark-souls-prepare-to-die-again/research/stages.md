# Stage map: areas, bonfires, bosses, world changes, endings, order

Research notes for route design, PTDA 9.4.2 on Prepare to Die Edition. Nothing here has been checked in play.

**Evidence marks.** DATA = decoded mod files, compared with the original game. WIKI = `source-notes/wiki/`. GUIDE = `source-notes/P03-steam-guide.md`. VANILLA = the base pack's research. INFERRED = my reading. Script numbers (`m10_01/11010700`) can be read with `source-notes/tools/dis.mjs`. Positions are x, y, z; y is height. "Run 2+" = New Game Plus and later (script flag 11812000), "run 3+" = 11812040, "run 4+" = 11812060.

## 0. Five facts that shape the route

1. **Bonfires cannot warp, even with the Lordvessel.** The Lordvessel "Warp" entry was taken out of the menu of every bonfire script that the game's areas use (DATA, all 60+ scripts compared; the original has it in every one). A Nexus bug entry confirms it: "unable to warp between bonfires, not a bug" (WIKI, nexus.md). One original menu entry stays: the emergency warp in the Abyss when you have no Lordvessel, and that Abyss bonfire is itself gone.
2. **Fast travel is 16 pairs of coffins**, each bought once with one Deformed Bronze Coin. There are exactly 16 coins in a run (section 1.3).
3. **Killing Gwyn no longer starts the next run.** An ending returns you to Firelink in the finished world. The next run starts only when you use the Ticking Trinket (section 5).
4. **The dream Gwyn needs the real Gwyn dead**, so it is always done after an ending and before the Trinket.
5. **At least three runs for unique loot**: five +2 rings exist only from run 3 (section 4.4). Many +1 rings, spells and the two Firesages exist only from run 2.

## 1. Area graph

### 1.1 Areas and gates

| Area | Way in | Gate | Evidence |
|---|---|---|---|
| Undead Asylum | Start | Dungeon Cell Key, then F2 East Key and Big Pilgrim's Key. Oscar's first body carries the last two and the Estus Flask; the Asylum Demon also awards the Pilgrim's Key | DATA |
| Asylum, return | Firelink crow | As original. Peculiar Doll at (14,206,5), behind the F2 West Key door; that key is on the Firelink chapel roof (-25,-39,94) | DATA |
| Firelink | From the Asylum | None | |
| Undead Burg, upper | Firelink aqueduct | None. Residence Key is behind the merchant (-51,-19,-21) | DATA |
| Undead Parish, Sunlight Altar | Past the Taurus Demon, Hellkite bridge | Taurus Demon | DATA |
| Lower Burg | Door on the Taurus side | **Basement Key**, from the Taurus Demon. If it was not picked up, the script gives it again 6 s after load (m10_01/11012160) | DATA |
| Parish cell (Lautrec) | Parish | Mystery Key (9,16,-20) or Master Key | DATA |
| Havel's tower door | Burg or Darkroot side | Watchtower Basement Key (10,000 from Andre, in the shop row that held the Crest) or Master Key | DATA, GUIDE |
| Depths | Lower Burg | **Key to Depths**, Capra Demon | DATA |
| Blighttown, from Depths | Depths door | **Blighttown Key**: Giant Rat at (-130,-81,-24), 695 health, run 1. In run 2+ the rat gives Cursebite Ring+1 instead and the door is already open. The door also counts as open once you hold the Soul of an Ancient Dragon | DATA m10_00/11000500, 11000110 |
| Blighttown, from below | Valley of Drakes | The New Londo door to the Valley needs the Key to New Londo Ruins (chest in the Blighttown swamp, -201,-212,53) or the Master Key; the way from the Valley to Blighttown needs no key | DATA |
| Darkroot Garden | Parish, Andre's tower | None | |
| Darkroot, sealed door | Garden | Crest of Artorias, now a pickup at (200,33,67) by the Moonlight Butterfly tower. **Andre no longer sells it**; his shop row now holds the Watchtower Basement Key | DATA |
| Great Hollow, Ash Lake | Blighttown swamp | None | |
| Gaping Dragon | Depths | **Soul of an Ancient Dragon in the inventory.** Without it neither the fog wall nor the fight works. It comes from the Ash Lake dragon (section 3.2) | DATA 11005390, 11000001 |
| Quelaag, Demon Ruins | Blighttown swamp | None, Quelaag, then Ceaseless Discharge | |
| Sen's Fortress | Parish | **Both bells in run 1, one bell in run 2+** | DATA 11010700, 11400200 |
| Anor Londo | Ring on Sen's roof | Iron Golem dead **and both bells rung in run 1** ("Nothing happened" otherwise). Run 2+: only the Golem | DATA 11500210 |
| Painted World | Anor Londo painting | Peculiar Doll | DATA (item place), VANILLA |
| Darkmoon Tomb, Gwyndolin | Anor Londo | Darkmoon Seance Ring worn; it is now in **Sen's Fortress** (120,42,296), not the Catacombs | DATA |
| New Londo, flooded | Firelink lift | None | |
| New Londo, drained | Ingward's roof | **Key to the Seal**: killing Ingward, or his gift after you have the Lordvessel. Kill him before the gift state and the script still hands it over | DATA 11600900, 11602170 |
| Four Kings | Drained New Londo | Covenant of Artorias worn (Sif) to survive the drop. Wearing the **Onyx Abyss Ring** (67,-164,26) or the **Dark Mask** makes the Kings peaceful | DATA 11605392, WIKI |
| Tomb of the Giants, far part | Golden fog (45,-232,-22) | Lordvessel **placed** on the Firelink altar | DATA 11310095, unchanged |
| Demon Ruins, far part | Golden fog (160,-341,82) | same | DATA 11410095, unchanged |
| Duke's Archives | Golden fog (220,200,401) | same | DATA 11700085, unchanged |
| Lost Izalith | Past the Centipede Demon, or the shortcut door (240,-368,158) | Lava: Orange Charred Ring now lies in the Centipede's arena (170,-383,76). Shortcut door: **Key to Izalith** (Eingyi, 50,000) or the original way (Chaos Servant rank) or opened from inside | DATA 11410340 |
| Crystal Cave | Archives garden | Giant Door Key and the prison escape | DATA |
| DLC | Darkroot lake portal | Section 1.5 | DATA |
| Kiln | Firelink altar | Lordvessel and all four Lord Souls (Nito, Bed of Chaos, Four Kings shard, Seath shard) | DATA lots 2560, 2580, 2630, 2640; VANILLA |

The shortcut door does not get you past the golden fog early: the fog stands between the Ceaseless side and the Firesage side, and the door is lower down on the Firesage side (INFERRED from positions).

**Master Key** is no longer a starting gift. DATA: shop row 1580 for 5,000 (GUIDE: merchant in the Depths); in run 2+ also a corpse at Firelink (-28,-43,82). It opens the Watchtower, Lautrec's cell, the Residence house, the lift chamber, the Sewer Chamber, the Cage and New Londo doors. It never opens the Basement, Depths, Annex, Crest, Seal or Archive prison doors.

### 1.2 One-way points

- Leaving the Asylum; the return is by crow only.
- Drops into the Great Hollow. Way back: climb, a coffin, or the Ash Lake bonfire.
- Seath's first meeting in the Archives moves you to the prison. It triggers on death there **or** when his attack has left you at 70% health or less, so you do not have to die or lose souls (DATA 11705100).
- Iron Golem's ring, Anor Londo flight: usable both ways as in the original.
- "Return to Firelink Shrine" prompts replace the old bonfires after **Nito, Seath, Four Kings, Bed of Chaos** and appear after **Manus**; the Kiln has one as well. They bring you to the Firelink bonfire (DATA). Rest or spend souls afterwards; there is nothing to rest at in the boss room.
- Homeward Bone, Homeward, Darksign: still lead to the last bonfire rested at. With no warps, **the choice of the last bonfire is a route decision**. Ember of Valor (section 4.3) is an endless Homeward Bone.

### 1.3 Coffins (ferrymen)

Offer one coin to a ferryman. DATA: every one of the 16 talk scripts takes one coin, then sets the flags of **both** ends, so a paid pair works in both directions. WIKI says one-way use; DATA wins. You must first reach the ferryman's end on foot.

| # | Ferryman stands at | Other end | Use on the route |
|---|---|---|---|
| 1 | Depths, near Gaping Dragon (-160,-95,-16) | Parish, foot of Andre's tower (95,-5,43) | Depths back to the smith |
| 2 | DLC, near Gough (1059,-306,786) | Parish, above Andre (88,22,110) | **DLC exit** |
| 3 | DLC, Chasm bonfire (866,-448,928) | Royal Wood (983,-303,776) | inside the DLC |
| 4 | Catacombs, Pinwheel (46,-158,175) | Undead Burg, by its bonfire (0,-10,-58), as the menu says | Catacombs exit |
| 5 | Catacombs entrance (51,-112,164) | Anor Londo, by the painting (262,96,336) | **Anor Londo and Firelink graveyard** |
| 6 | Tomb, outside Nito (-76,-254,-34) | Firelink (-32,-57,62) | Nito approach |
| 7 | Ash Lake, first bonfire (-381,-408,147) | Tomb of the Giants (42,-240,-51) | Ash Lake exit; other end is behind the golden fog area |
| 8 | Ash Lake, stone dragon (-694,-415,-331) | Blighttown, Great Hollow entrance (-283,-215,95) | **Ash Lake exit** |
| 9 | Izalith, before the Bed of Chaos (434,-354,321) | Firelink (-54,-55,84) | Izalith approach |
| 10 | Izalith, lava bonfire building (459,-371,175) | Valley of Drakes / New Londo gate (115,-172,-37) | |
| 11 | Sen's entrance (92,17,180) | Upper Blighttown at the top of the big water-wheel lift (-160,-143,70), about 60 m straight above the swamp bonfire | Quelaag to Sen's |
| 12 | Anor Londo, Giant Blacksmith (454,132,298) | Darkroot entrance, beside the Titanite Demon below Andre (90,-6,29) | **Anor Londo exit, Andre** |
| 13 | New Londo (78,-168,-10) | Firelink (-44,-55,81) | |
| 14 | Archives garden, before the Crystal Cave (267,187,699) | Firelink (-25,-55,66) | |
| 15 | Archives (243,200,476) | Sen's (85,25,266) | |
| 16 | Archives, upper (348,258,696) | Darkroot (169,-9,-43) | |

Changelog 9.4.1 moved two of them, so WIKI's rows for the Giant Blacksmith and the Crystal Cave forest are out of date (DATA: Darkroot both times).
Extra: with a coin still in the bag, a hidden trigger at (42,-240,-52) in the Tomb also leads to Ash Lake (m13_01/11319000). The condition is an effect whose source I could not name.

**Coins (DATA, 16 real sources; WIKI knows 9).** Each once per run:

| Place | Position | Place | Position |
|---|---|---|---|
| Depths | -137,-95,-3 | Painted World | -41,56,923 |
| Burg/Parish, Altar side | -2,-5,-99 | Darkroot cliff | 137,-16,-154 |
| Statue beside the Sunlight Altar bonfire (prompt text says "Examine the well") | 25,11,-20 | DLC Chasm | 966,-405,924 |
| Merchant, 1,000 souls, stock 1 | shop 1134 | Catacombs | 45,-119,203 |
| Firelink graveyard side | -15,-40,105 | Tomb of the Giants | 87,-202,31 |
| Firelink, Domhnall's old spot | -28,-63,148 | Great Hollow | -328,-262,138 |
| Firelink, second | -39,-50,-3 | Blighttown swamp west | -354,-216,100 |
| New Londo/Valley | 22,-155,-70 | Blighttown upper | -171,-169,52 |

WIKI and the data disagree on the merchant (2 against stock 1). 16 coins and 16 ferrymen match exactly, so **no coin is spare**. If paying all 16 is a goal, nothing may be left behind in the Painted World, the DLC or the Tomb.
Early priority (INFERRED): #8 Ash Lake, #11 Sen's/Blighttown, #12 Giant Blacksmith/Darkroot, #5 Catacombs/Anor Londo, #2 DLC exit. Firelink pairs (#6, 9, 13, 14) matter least, because the return prompts already lead there, but they save the walk **to** those bosses.

### 1.4 Other warps

| Warp | From → to | Condition |
|---|---|---|
| Broken Pendant, used as an item | DLC → Darkroot (98,-5,35) | Works only inside the DLC, "Nothing happened" elsewhere (common/990). **Corrects GUIDE**, which knows no exit but the coffin |
| Lake portal | Darkroot → DLC | Section 1.5 |
| Object at Darkroot 1200916 | Darkroot → DLC | After Manus |
| Dream signs | Section 3.4 | Win or lose, you come back to the sign |
| Kings' audience | Abyss → New Londo | After the peaceful talks (section 4.3) |

### 1.5 Opening the DLC

1. Kill the golden golem at (274,-19,-254), on the cliff outside Sif's arena. It stands still until hit. Health 816 in run 1 (544 x 1.5), weak to strike and lightning, almost immune to magic (725).
2. Talk to Dusk.
3. A chest appears at (229,-8,-19), before the Stone Guardians' fog; it holds the **Broken Pendant**.
4. Examine the lake portal with the pendant in the bag. WIKI: reload or use Homeward if the portal is missing.

- DATA: the golem script asks for nothing else. WIKI's "Hydra first" is not in the script, but the Hydra may still guard the path (to check).
- DATA: the original pendant drop in the Archives is no longer started, so WIKI's Archives entry ("Crystal Golem drop") is wrong.
- DATA: the DLC needs neither the Lordvessel nor Sif. It is open as soon as the Darkroot sealed door is, or by the lake route.
- Broken Pendant is taken away by the Ticking Trinket, so it must be fetched again every run.

### 1.6 Possible orders in run 1

- Fixed chains: Taurus → Capra → Giant Rat → Blighttown → Quelaag; both bells → Sen's → Golem → Anor Londo → Lordvessel → golden fogs → Lord Souls → Kiln.
- Free after the Asylum: Catacombs, flooded New Londo, Valley, Darkroot, and (from the Valley or with the Master Key) the Blighttown swamp without the Depths. Great Hollow, Ash Lake and thus the Gaping Dragon's soul are reachable before the second bell.
- New Londo can be drained before the Lordvessel only by killing Ingward (section 4.3).
- Seath, Nito, Bed of Chaos, Four Kings: any order.

## 2. Bonfires

None can warp (section 0). "Same" = position identical to the original (DATA). Moved ones give the original and new position; descriptions from WIKI.

| Area | Bonfire | State |
|---|---|---|
| Asylum | cell yard, hall | same |
| Firelink | shrine | same |
| Undead Burg | tower | same |
| Undead Parish | Sunlight Altar; Andre's floor | same |
| Depths | side room | same |
| Darkroot | (258,-3,-12) → **(212,-3,34)** | moved 65 m, cave by the old Wolf Ring spot, behind a false tree. Oscar sits here |
| Blighttown, upper | (-278,-136,72) → **(-250,-131,62)** | moved 30, drop to a platform right of the first dart shooter |
| Blighttown, swamp | (-198,-215,101) → **(-156,-204,79)** | moved 48, by the big water-wheel lift, guarded |
| Quelaag's Domain | Fire Keeper | same |
| Great Hollow | (-319,-236,123) → **(-346,-250,108)** | moved 34, crystal lizard corridor |
| Ash Lake | first; stone dragon | same |
| Demon Ruins, first | (195,-267,130) → **(240,-280,143)** | moved 49, on the way to the long bridge |
| Demon Ruins, second | (252,-334,22) → **(158,-345,55)** | moved 100, appears once Ceaseless Discharge is dead |
| Demon Ruins, by the Centipede (230,-383,92) | | same |
| Lost Izalith, first (456,-380,169) | | same |
| Lost Izalith, second | (119,-356,138) → **(414,-359,346)** | moved 361, just before the Bed of Chaos |
| Bed of Chaos | | **removed**, return prompt |
| Sen's roof | (73,61,301) → **(85,70,272)** | moved 33, floorless barred room, leave through the wall hole |
| Anor Londo, first | | same |
| Anor Londo, residence | (504,136,175) → **(505,136,210)** | moved 35, past the Giant Sentinel, spiral stairs, door left |
| Darkmoon Tomb | (392,71,255) → **(374,118,250)** | moved 51, top level of the turning tower at the foot of the great stairs, not in the tomb |
| Princess's chamber | | same; after Ornstein and Smough |
| Painted World | | same |
| New Londo | (165,-76,-56), Valley side → **(102,-171,-14)** | moved 121, by the floodgates: **only after draining**. A hostile Fire Keeper nearby drops a Fire Keeper Soul |
| Four Kings | | **removed**, return prompt |
| Archives, first | (230,201,482) → **(294,278,539)** | moved 115, up the lift, below the giant stairway |
| Archives, hall (350,278,594); prison (378,270,552) | | same |
| Seath | | **removed**, return prompt |
| Catacombs, first | (44,-119,203) → **(60,-111,246)** | moved 47, before the first turning spike bridge |
| Catacombs, second | (49,-111,302) → **(38,-111,294)** | moved 14, by the lever where Patches waits |
| Tomb of the Giants, first (96,-199,104) | | same |
| Tomb of the Giants, second | (76,-214,44) → **(93,-225,5)** | moved 44, by the golden fog and the ladder |
| Nito | | **removed**, return prompt |
| Sanctuary Garden, Sanctuary, Township, Chasm | | same |
| Manus | | same, appears after him, plus return prompt |
| Kiln | | same |

**Warning, extinguishing.** The Vial of Pygmy Blood (5,000, Kaathe's shop) adds a permanent "extinguish by draining its humanity" choice to bonfires (flag 11602999). It is a per-bonfire flag with no script that lights it again. Do not use it.

## 3. Bosses

Health is run 1 / run 2. Real health = file value x the boss's built-in level effect; run 2 multiplies by its New Game Plus tier (x2.7 for early bosses down to x1.54 for late ones). Those tier rows and the boss soul rows are identical to the original (DATA). Souls are run 1; run 2 multiplies them by 5 (early) to 2 (late). **The files hold only one New Game Plus step; the size of the increases in run 3 and later is not in them** and must not be printed as fact.

### 3.1 Original places, changed fights

| Boss | Health | Souls | What to know | Reward / effect of killing |
|---|---|---|---|---|
| Asylum Demon | 813 / 2,195 | 2,000 | Run 1 first meeting: flee as in the original. With Black Firebombs it can be killed at once for Demon's Great Hammer | Big Pilgrim's Key |
| Stray Demon | 5,250 / 8,243 | 20,000 | Weak to slash, resists strike. **Run 2+: he starts moving as soon as you enter his room in the first visit**, straight after the Asylum Demon | Titanite Slab |
| Taurus Demon | 1,215 / 3,159 | 3,000 | A hostile elite knight stands mid-bridge (14,16,-119). Hurting him, or stepping into the arena, starts the fight. When Taurus is at 90% or less and the knight at 70% or less, the knight changes sides | Basement Key. **Knight still alive at the end: Emit Force** |
| Bell Gargoyles | 1,000 each / 2,499 | 10,000 | Second joins at 60% of the first in run 1, **as soon as the first is touched in run 2+** | First bell. Run 2+: Bloodbite Ring+1 |
| Capra Demon | 1,176 / 2,940 | 6,000 | One dog; a second drops in at 50%. Until the arena fight has begun once, Capra **walks outside it** and retreats into it at 75% | Key to Depths |
| Gaping Dragon | 8,388 / 16,106 | 25,000 | Needs the Ancient Dragon's soul. Takes about 30% less physical and magic, half fire, 20% more lightning. Five breakable statues deal 600 each | Ring of Starvation, Ancient Blood |
| Moonlight Butterfly | 1,506 / 3,449 | 10,000 | Unchanged numbers; a stone knight on the bridge joins if you are near | Soul; run 2+ Moonlight Cascade |
| Quelaag | 3,240 / 6,221 | 20,000 | Physical defence 160 (was 116), immune to fire. **At 50% her sister Quelea joins** with no lightning defence, almost fireproof. Both must die | Second bell, Izalith Catalyst, Quelaag's Fury |
| Ceaseless Discharge | 4,200 / 6,720 | 20,000 | Fire immune | **Eye of Chaos** (Quelana only appears if you carry it), second Demon Ruins bonfire; run 2+ Chaos Combustion |
| Demon Firesage | 5,448 / 8,717 | 20,000 | Now fire immune, weak to slash | |
| Centipede Demon | 3,432 / 5,491 | 40,000 | **Run 1 only.** Fire immune | Red Titanite Slab (Orange Charred Ring lies in the arena) |
| Firesages Salaman and Carmina | **8,064 each** in run 2 | as Centipede | **Run 2+ only**, in the Centipede's arena. The second wakes when you are within 20 m of her | Same flag as the Centipede |
| Bed of Chaos | 8,750 / 13,738 | 60,000 | Replaced fight: attack the bug itself (very low defence, slow healing). Witch ghosts cannot be killed; arms appear at 75% and 50%. Two black knights help | Lord Soul; everything in the room dies |
| Iron Golem | 2,880 / 5,270 | 40,000 | Cannot be toppled off the roof any more. Weakest to lightning (105) and magic (140), strong to fire (200). Takes 1.5x below 30% | Way to Anor Londo |
| Ornstein | 1,642 / 2,874; powered 2,982 / 5,219 | 50,000 for the pair | Lightning proof, weaker to magic | Section 3.3 |
| Smough | 2,646 / 4,631; powered 4,095 / 7,166 | | Weak to magic and fire | Section 3.3 |
| Priscilla | 3,000 / 4,710 (was 2,300) | 30,000 | Weak to fire and lightning | Soul, Ancient Blood; run 2+ Fairy Dust. **Needed for a dream** |
| Gwyndolin | 2,012 / 3,521 | 40,000 | Weak to fire. **Killing him turns Anor Londo dark** by itself | Soul, achievement 39; run 2+ Moonlight Soulmass |
| Sif | 3,432 / 5,800 | 40,000 | Protected above 50%; below it takes double damage and weakens. Oscar joins at 80% if befriended | Covenant of Artorias, Soul |
| Pinwheel | 3,944 / 8,006 (was 1,326) | 15,000 | Calls real bonewheel skeletons, not copies | Rite of Kindling, a mask; run 2+ Gravelord's Flame |
| Nito | 4,317 / 7,080 | 60,000 | Untouchable while any of 3 small skeletons stands. At 50% they die and 3 large ones rise; at 30% he is enraged. Toxic aura | Lord Soul |
| Four Kings | 9,504 shared / 16,062; 2,376 / 4,015 per king | 60,000 | All four stand there. King 2 wakes when king 1 dies (run 1) or at half its health (run 2+); 3 and 4 come together. **Hitting a sleeping one wakes all** | Shard; run 2+ King's Wrath |
| Seath | 5,525 / 8,674 | 60,000 | Magic defence 230; weak to fire and lightning. Four Pisacas can fight for you until he is at 60%, then they die | Shard; run 2+ Crystalline Outburst |
| Sanctuary Guardian | 1,792 / 2,813 | 30,000 | Weaker than the original. **Run 2+: a third guardian** | |
| Artorias | 3,750 / 5,888 | 50,000 | Weak to strike | Soul, Abyss Greatsword |
| Kalameet | 5,400 / 8,478 | 60,000 | Weak to strike. Gough must bring him down, as in the original (VANILLA) | Calamity Ring, Ancient Blood, Searing Flux; run 2+ Black Dragon's Tempest |
| Manus | 6,665 / 10,464 | 60,000 | | Soul, Pursuers; run 2+ Dark Hail. **Needed for a dream** |
| Gwyn | 4,185 / 6,445 | 70,000 | Lightning proof. **Oscar fights you directly afterwards** (section 5) | Soul |

Notes: DATA marks all numbers; behaviour from the scripts, WIKI agrees unless listed in section 7. Quelaag's Fury is given in every run, not only run 2+ (DATA 11400001). Killing both Firesages fires the Centipede's own kill award (DATA 14_01/11410901), so they should pay the Centipede's souls (INFERRED).

### 3.2 Gaping Dragon chain (run 1)

1. Get **Ancient Blood**: Hellkite on the Parish bridge, Priscilla, Kalameet, the Painted World undead dragon, the Valley zombie dragon, or the Gaping Dragon itself.
2. Ash Lake dragon: speak to it. The script hands over the **Soul of an Ancient Dragon** as you speak (m13_02/11320580, lot 1320210); WIKI says join the covenant first, GUIDE says it wants blood. DATA shows no blood or covenant test for the soul. The covenant's ranks take Ancient Blood at **2, 4 and 6** pieces.
3. Carry the soul into the Gaping Dragon's hall.
- The Depths are already in their changed state by then (section 4.1).
- In run 2+ the soul must be picked up again (its once-only flag is per run; INFERRED). It is a boss-type soul: do not consume or trade it before the fight.

### 3.3 Ornstein, Smough and Gwyndolin: who excludes whom

| Path | How | Result |
|---|---|---|
| A. Pair first, **Ornstein killed last** | Kill Smough first | Leo Ring, Soul of Ornstein; run 2+ also **Homing Bolt**. No Soul of Smough |
| B. Pair first, **Smough killed last** | Kill Ornstein first | Soul of Smough |
| C. Anor Londo dark **before** the pair | Kill Gwyndolin first (needs the ring from Sen's) | The pair is gone; **Voracious Executioner Smough** (5,250 / 9,188, poison, 50,000 souls) waits instead. Soul of Smough only. Kills count as the same boss flag. An Ornstein scene appears later at Ash Lake |

- One path per run, so all three fights need **three runs**. That fits the run 3 rings. Path A must happen at least once in run 2 or later for Homing Bolt.
- No softlock: if Anor Londo goes dark without the Lordvessel, it lies with an entity in Gwynevere's place at (624,165,255) (m15_01/11515035), or is given at once (11510400).
- Gwynevere counts too: destroying her also darkens the city.
- WIKI ties path C to killing Ingward early and the Four Kings' order. DATA: the only condition is the dark flag; Ingward is only one reason to go there early.

### 3.4 Dream bosses

Each sign works whenever you like after its condition; dying costs a retry from the sign. First win of each: 60,000 souls. All four plus the real Gwyn open the fifth.

| Dream | Sign | Condition | Fight | Health |
|---|---|---|---|---|
| **Lifehunt Beast** | (-25,60,683), Painted World exit ledge | Priscilla dead | In Priscilla's arena | 3,000 / 4,710 |
| **Prince of Illusions** | (535,58,255), end of Gwyndolin's hall | none in the script | Ornstein and Smough's hall; four copies, which attack from 75%. Bleed resistance 900 | 3,150 / 5,513 |
| **Remembrance of the Lion, the Hawk, the Hornet** | (585,161,255), upper room behind the Ornstein hall | none in the script; reaching the room needs that fight | Sif's arena. Only one of them can be hurt at a time; it changes at random every 5 to 15 s. All must die | 2,100 / 3,675; 2,500 / 3,925; Hornet triple health |
| **Primeval Man and the Consumed Abysswalker** | (855,-577,872), Manus's arena | Manus dead | The knight starts on your side, turns on you for 30 s after his power-up, then returns. **The survivor heals at least half (1% per 0.1 s for 5 s) and grows stronger**: bring both down together | 6,665 / 10,464; 3,750 / 5,888 |
| **Gwyn, four stages** | (-36,-55,103), Firelink statue | the four above **and Gwyn (and Oscar) resolved** | below | 2,430 / 3,742 per stage |

Gwyn's dream, four fights in a row, no rest between (DATA npc 537001):

| Stage | Place | Helper and twist |
|---|---|---|
| Shadow of the Divine | Anor Londo | a silver knight |
| Shadow of the Kingly Sorrow | New Londo | cannot be hurt until you hit the vagrant with him |
| Shadow of a Forlorn Friend | Bed of Chaos arena | Taurus demon and black knight. **Do not kill the Bed of Chaos bug: it kills you** |
| Shadow of Sacrifice | Kiln | changes at 90%, 50%, 20% |

Death in any stage: back to Firelink, start again at stage 1. First win: 200,000 souls and a Titanite Slab.

### 3.5 Only in run 2 and later

Firesages Salaman and Carmina; third Sanctuary Guardian; second Titanite Demon in the Catacombs (48,-155,247); invaders Witch Esilda (Painted World, until Priscilla), Old Hunter Taron (Tomb, until Nito; Chloranthy Ring+1), Rae the Assassin (upper Blighttown, until Quelaag), Knight Amber (Anor Londo, until the pair), Knight Oscar (Izalith, until the Bed of Chaos, depends on your Oscar and serpent choices). All need human form. In run 1 only: Centipede Demon, Blighttown Key.

## 4. World changes

### 4.1 Depths

- Always changed in run 2+. In run 1 the change needs flag 590, which **opening the Blighttown door** sets (10_00/11000110, agrees with GUIDE) and which **holding the Soul of an Ancient Dragon** also sets (common/782410). It shows on the next load of the area (10_00/24109506 runs at load).
- Rats and hollows go; infested ones with clubs and spears take their place. Farm rats for Humanity **before** opening the door. Loot on the ground is not touched.
- The soul also opens the Blighttown door by itself, so a player who reached Ash Lake through the Valley can enter the Depths from below without the Giant Rat's key. Without door or soul it "does not open from this side" (14_00/11400230).

### 4.2 Dark Anor Londo

Trigger: Gwynevere destroyed **or** Gwyndolin killed. Silver Knights may vanish (the event that switches enemies off does not list them), Sentinels vanish; the first bonfire's Fire Keeper turns hostile, the other three bonfires, the smith and paid coffins stay; the pair is removed, gargoyles and two characters appear. Farm Silver Knights and do every living-Anor-Londo task first. Killing Gwyndolin after the pair and after farming costs nothing else in the script.

### 4.3 New Londo and quests that move the world

- **Drain**: as original (flag 11600101). It opens the moved bonfire, the Valley link, the Onyx Abyss Ring, the Kings. Ghosts stay dead for good only if killed with the **Jagged Ghost Blade** (DATA weapon 403000).
- **Kings' order**: enter the Abyss wearing the Onyx Abyss Ring or Dark Mask. First visit: they ask for Gwyndolin's death. Visit after it: New Londo Reaver and a stronger Onyx ring, then you are put back in New Londo. If he is already dead one visit seems enough (INFERRED). Attacking any King ends it, so do this **before** the boss fight; the Kings still have to die for the shard.
- **Scorched knights**: 8 souls from Black Knights: Claymore corridor and two in Lower Burg (Burg/Parish), Darkroot cliff behind the sealed door, Catacombs, Tomb, two in the Asylum on the return. Offer them at the altar in the Parish church (11,31,125) for the **Ember of Valor and a Titanite Slab**. Each has its own drop once per run; using one up fails the quest for that run. While offered souls are counted, friendly knights stand at the Kiln.
- **Oscar**: at the Darkroot bonfire. Talk until he repeats, let him help against Sif, talk again: Divine Blessing (run 1), Life Ring+1 (run 2+). Killing him removes the fight after Gwyn.
- **Twin-Eye Orb** (Painted World, -26,44,964) at the statue (-24,55,896): duel for the Elder and Junior Twin Rings.
- **Grisial of Zena** invades the Archives four times until Seath dies: crystalline set. **Havel** stands at Ash Lake (-563,-413,-129).
- Area hazards, each stopped by certain rings: Blighttown toxin, cold in the Painted World and Crystal Cave, heat in Izalith, the Chasm's abyss (DATA effects 9082 to 9085).

### 4.4 Loot that appears by run

**Run 3+ only (DATA, flag 11812040):**

| Item | Area | Position |
|---|---|---|
| Ring of Steel Protection+2 | Burg, near the Taurus bridge, crossbow hollow beside it | -27,9,-110 |
| Life Ring+2 | Painted World | -36,63,893 |
| Chloranthy Ring+2 | Darkroot Basin | 166,-33,-176 |
| Covetous Silver Serpent Ring+2 | DLC Chasm | 891,-400,930 |
| White Seance Ring+2 | Archives (in run 3+ replaces the Twin Humanities corpse) | 304,289,513 |

These are all the +2 rings in the item tables.

**Run 2+ only, unique:** Covetous Silver Serpent Ring+1 (Depths -136,-98,-26), Cursebite Ring+1 (Giant Rat), Bloodbite Ring+1 (Gargoyles), Life Ring+1 (Painted World -23,78,869; also Oscar), White Seance Ring+1 (Catacombs 57,-111,247), Poisonbite Ring+1 (Blighttown -289,-147,50), Ring of Steel Protection+1 (Sen's 87,38,287), Chloranthy Ring+1 (Taron), Endless Lightning Spear (Ash Lake -582,-414,-134), Endless Arrow (Sen's 88,22,257), and the boss spells of section 3.1. Some run 1 chests become mimics in run 2+ with the same item: Firelink Gold Pine Resin, Darkroot Ivory Catalyst, Izalith Chaos Flame Ember. `tools/ngplus.mjs` prints the full list.

Run 4+ switches only invasion flags; nothing unique was found.

## 5. Endings and the finished world

1. Gwyn dies. Unless you killed Oscar earlier, **Oscar attacks** (level 75; words and gear follow whether you sided with Frampt or Kaathe).
2. Kill him, then choose:
   - light the fire: achievement 1;
   - walk out: achievement 2.
3. **If your health falls to 1% you have lost**: you are kept alive for his ending (18_00/11800001), it plays, the world counts as finished and **that run gives no ending achievement**. Have a plan for this fight before Gwyn. (DATA)
4. After either ending you are back at Firelink with the finished-game flag 22 and the world open. Only one ending per run, so both need **two runs**.
5. The **Ticking Trinket** is handed over at Firelink in the finished world. Using it starts the next run and takes the Broken Pendant.

**Last dream:** the four other dreams, Gwyn dead and Oscar resolved. So Priscilla and Manus have to die in the same run, and the sign rooms in Anor Londo must be reached. Whether the dream flags survive into the next run is not shown by the scripts: do all five in one run. The Kiln's own prompt leads back to Firelink.
WIKI's bug note: using a Homeward Bone straight after beating Oscar can spawn two hostile Oscars. Finish the ending first.

## 6. Draft order (dependencies only, not a finished route)

### Run 1: path A or B, everything open, all dreams

| Step | Area | Why here |
|---|---|---|
| 1 | Asylum → Firelink | Coins at Firelink; chapel key for the Asylum return |
| 2 | Upper Burg, Taurus (keep the knight alive) | Emit Force, Basement Key, altar statue coin, merchant coin |
| 3 | Parish, Gargoyles | Bell 1, Andre, Mystery Key |
| 4 | Asylum return | Peculiar Doll, two scorched knights when strong enough |
| 5 | Darkroot: Oscar, Butterfly, Crest | bonfire; coin |
| 6 | Lower Burg, Capra; Depths **in full** | Key to Depths, Blighttown Key, Large Ember, coin; farm rats before opening the Blighttown door |
| 7 | Blighttown; Great Hollow, Ash Lake | Dragon's soul, 2 or more coins; leave by coffin 8 |
| 8 | Back to Depths: Gaping Dragon | needs step 7 |
| 9 | Quelaag | Bell 2; coffin 11 to Sen's |
| 10 | Sen's, Iron Golem | Darkmoon Seance Ring |
| 11 | Anor Londo: Silver Knight farming, pair (path A or B) | Lordvessel, coffins 5 and 12 |
| 12 | Painted World, Priscilla; Lifehunt dream | Annex Key, coin, Twin-Eye Orb |
| 13 | Remembrance dream | room behind the pair |
| 14 | Darkroot sealed door: Sif with Oscar | Covenant of Artorias |
| 15 | Golden golem, DLC to Manus; Primeval Man dream | leave by pendant or coffin 2 |
| 16 | New Londo: Ingward's key, drain, Kings' order | Lordvessel gives the peaceful key |
| 17 | Gwyndolin (city goes dark); Prince of Illusions dream | after all Silver Knight work |
| 18 | Kings: collect the reward, then fight | first shard |
| 19 | Catacombs, Tomb, Nito | two scorched knights, coins |
| 20 | Ceaseless, Demon Ruins, Izalith | Eye of Chaos for Quelana |
| 21 | Archives, Crystal Cave, Seath | |
| 22 | Parish altar: Ember of Valor | needs all 8 souls; earlier if ready |
| 23 | Kiln: Gwyn, Oscar, first ending | |
| 24 | Dream Gwyn at Firelink | then finish leftovers, Trinket last |

Catacombs can move up to before step 3 for a strong player. The Tomb beyond the fog, coffin 7's far end and Nito stay behind the Lordvessel.

### Run 2

- Sen's opens after one bell, so either the Gargoyles or Quelaag can wait.
- Must do: second ending; the other half of the Ornstein/Smough pair (put path A here for Homing Bolt); run 2+ bosses' spells; +1 rings; invaders before their area's boss, in human form; the two Firesages; the third guardian.
- The Oscar and serpent choices can be made the other way.

### Run 3

- Path C: Gwyndolin before the pair, for Voracious Executioner Smough.
- The +2 rings of section 4.4. Their last stop is the Archives (Lordvessel) and the Chasm (DLC), so the run needs the pendant again and the Lordvessel, which path C supplies.
- Achievement needs for boss souls and slabs decide whether more is needed: see the achievement file.

If path C is moved to run 2, Homing Bolt and one of the two souls move to run 3; the count stays three.

## 7. Conflicts and unknowns

**Conflicts settled by the data**

| Topic | Other source | Data |
|---|---|---|
| Coffins one-way | WIKI | both ends open together |
| Coins: 9, merchant sells 2 | WIKI | 16 sources, merchant 1 |
| DLC exit only by coffin or coin | GUIDE | the Broken Pendant leaves the DLC |
| Pendant from an Archives golem | WIKI | chest in Darkroot |
| Hydra must die for the DLC | WIKI | no such test in the script |
| Quelaag's Fury only in New Game Plus | WIKI | every run |
| Iron Golem weakens at 25%, Seath's Pisacas die at 50% | WIKI | 30% and 60% |

**Unknown**

| Question | What was tried |
|---|---|
| Increase of enemy health, damage and souls from run 3 on | Compared all tier rows; only one step exists |
| Do paid coffins, dream flags and opened doors carry into the next run? | No script resets or keeps them explicitly. WIKI says shortcuts stay open and coffins are permanent |
| Exact trigger of the Ash Lake soul (talk, covenant or blood) | Event and talk script read: it fires on talking, no other test. WIKI and GUIDE differ |
| A second, older copy of the Ash Lake scripts (`m13_02_01`) still has the warp entry | The placed objects belong to `m13_02_00`; which copy the game loads could not be read from files. Expect no warp there |
| Hidden Tomb trigger to Ash Lake (effect 9028) | Effect searched in weapons, armour, bullets: no source |
| Whether the Hydra can be bypassed on the way to the golem | Positions only; needs play |
| Prince of Illusions and Remembrance signs: any unseen condition | Scripts show none |
