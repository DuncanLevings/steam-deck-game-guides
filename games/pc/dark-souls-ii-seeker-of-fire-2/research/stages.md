# Stages: Seeker of Fire 2 (main build, 2.1.5 + 2.1.6)

Written 2026-12-27. **DATA** = the mod's decoded files (`source-notes/data/sof/`), compared with the unmodded game (`../../dark-souls-ii-scholar-of-the-first-sin/research/`). **WEB** = `web-research.md`, with the mod version it speaks of. **VIDEO** = `route-video.md` (2.1.x, inferred; ends inside Brume Tower). **INFERRED** = my reasoning. Nothing was played. Positions are map coordinates (x,y,z). Numeric enemies have no name in the files; names given for them are INFERRED.

What isn't listed as changed: use the base game's `stages.md`. Scripts, doors, bonfires, spawns and boss rows were compared table by table; collision was not. The Cheat Room is never used as a source.

## 1. What shapes the route

1. **Iron Keep moved behind Brume Tower.** The doorway at the top of Earthen Peak now warps into Brume Tower, and Iron Keep's own entrance warps to Brume Tower beside Sir Alonne's area (DATA). So the Old Iron King costs: Aged Smelter Demon, part of Brume Tower, then Sir Alonne or a way round him (VIDEO, WEB 2.1).
2. **The Shrine of Winter takes four things or a number.** Lost Sinner, Old Iron King and Rotten beaten, and Freja's *soul picked up*; or 1,000,000 souls earned in NG (DATA `m10_32` 2147483577, value unchanged).
3. **The shrine altar goes to the Memory of Vendrick**, not Eleum Loyce (DATA).
4. **Mirror Knight leads to the Undead Crypt.** Amana is a side area, entered from Shaded Woods (DATA).
5. **Nashandra needs the Ancient Dragon, not the Giant Lord.** The throne scripts test flag 100972. The Giant Lord used to set it; now the dragon does, talked to or killed (DATA). The Kindling Rite comes with it; no script reads the item itself.
6. **Take the Aged Feather before talking to the dragon** (DATA, section 7).
7. **Dragon Talon and Heavy Iron Key have no source, and the doors that asked for them are gone** (DATA). All three DLCs open without a key.
8. **Curious Map cannot be completed in the mod.** Cause in section 7.
9. **The way to Huntsman's Copse costs 500 souls** (DATA, VIDEO).

## 2. Area graph

```
Things Betwixt -> Majula
Things Betwixt <-> Amana, Altar of the Dead side (coffin, -124,4,-57) ....... open at once
Majula -> Forest of Fallen Giants ........................................... open
Majula -> underground passage (m10_30) <-> Heide ............................ open; Heide Knights
Majula -> Huntsman's Copse .................................................. Licia, 500
Majula -> Shaded Woods ...................................................... Branch on Rosabeth
Majula -> Pit -> Grave of Saints -> Gutter -> Black Gulch: ROTTEN ........... Silvercat Ring or ladder
Forest: Pursuer -> eagle <-> Lost Bastille, The Tower Apart ................. now both ways
Heide <-> No-man's Wharf ; Wharf: Flexile Sentry -> ship <-> Bastille, Lower Saltfort side
Lost Bastille: Covetous Demon -> LOST SINNER ; side: Belfry Luna
Copse: Skeleton Lords <-> Harvest Valley (gate lowered) ; side: Undead Purgatory
Harvest Valley <-> Doors of Pharros ......................................... no item
Earthen Peak: Mytha <-> Brume Tower (Iron Passage side): Aged Smelter Demon -> Foyer
Brume Tower: Sir Alonne side <-> Iron Keep: Old Prince of Alken -> OLD IRON KING
Brume Tower, Throne Floor altar <-> Iron Keep, near Merchants' Hallway
Shaded Woods: Najka -> Doors of Pharros: Crystal Stallion -> Tseldora: Ruin Keepers -> FREJA
Shaded Woods, misty forest <-> Amana, Tower of Prayer
Amana: Song Demon -> far end <-> Shulva, Sanctum Walk side (DATA position, video 2.0)
Gutter altar <-> Shulva
Tseldora -> Eleum Loyce (two warps, one of them two-way)
Shrine of Winter -> Drangleic Castle: Dragonriders -> Mirror Knight <-> Undead Crypt: Velstadt -> KING'S RING
King's Ring -> Aldia's Keep -> Dragon Aerie -> Dragon Shrine: ANCIENT DRAGON (talk) -> KINDLING RITE
Ashen Mist Heart -> giant memories (King's Ring too for the tree by Fallen Fortress Ruins)
King's Ring -> throne: Smelter Demon ; + dragon -> Nashandra ; + Vendrick and Aldia's talks -> Aldia
```

### New or changed warps (DATA; `warps.mjs`)

None tests an item in its script. "Two-way" = a return object is placed. Brackets: nearest bonfire and distance.

| From | To | Way |
|---|---|---|
| Things Betwixt (-124,4,-57) | Amana (-951,-29,-165) [Altar of the Dead 39] | two-way |
| Things Betwixt (-246,9,-213) | **the Cheat Room**. Do not use | a zone returns to Betwixt |
| Passage (16,-62,407) | Heide (-11,-19,125) [Heide Ruins 85] | Heide's object returns to the Majula end, (36,-51,48) |
| Passage, Wharf end (20,-67,411) | Heide (-5,-19,125) | Heide (-8,-19,125) goes to the Wharf (17,-68,422) [Moonlight Pub 132] |
| Heide (-273,-13,176) | Heide (-184,8,151) [Blue Cathedral 56] | two-way shortcut |
| Bastille (-155,12,479) [The Tower Apart 5] | Forest eagle perch (146,13,-147) | two-way with the eagle |
| Shaded Woods (-444,51,-49) [Shaded Ruins 145] | Amana (-691,-5,-360) [Tower of Prayer 71] | two-way |
| Giant War Era (49,-27,-131) | Amana (-869,-28,-391) [Crumbled Ruins 98] | one-way |
| Harvest Valley (-591,46,375) [Sun Altar 94] | Doors of Pharros (-561,98,-91) [Ordeal's End 83] | two-way |
| Earthen Peak top (-563,170,594) [Upper Earthen Peak 80] | Brume Tower (-169,-9,456) [Foyer 88, Iron Passage 108] | two-way |
| Iron Keep start (-564,171,596) [Merchants' Hallway 84] | Brume Tower (-62,53,722) [Alonne's Quarters 142] | two-way |
| Amana far end (-1047,-142,-76) [Rhoy's 154] | Shulva (115,72,-168) [Sanctum Walk 149] | two-way |
| Castle, foot of Mirror Knight's lift (-682,-5,-349) [Throne Passage 84] | Undead Crypt (-1051,-141,-83) [Crypt Entrance 25] | two-way |
| Tseldora beyond Freja (-470,71,-66) [Spider Den 164] | Eleum (-265,-39,-91) [Outer Wall 87] | one-way: return object not placed |
| Tseldora (-697,98,2) [Dollmakers' House 50] | Eleum (-38,-79,-354) [Lower Residential 95] | two-way |
| Shrine of Winter altar | Memory of Vendrick (140,20,171) | was Eleum |
| Eleum old altar (-265,-49,-92) | Eleum (279,-54,211) | was the Shrine |
| Eleum (-100,-72,-286) | Eleum (376,-53,405) | two-way |
| Eleum (-265,-62,-92) | Eleum (261,-51,196) | one-way |
| Brume (-184,-1,428) and (-83,26,495) | Brume (-236,104,509) and (-143,67,495) | both two-way |

- **Unchanged destinations, checked:** Bastille ship to the Wharf, Gutter altar to Shulva, Iron Keep altar to Brume Throne Floor (both altars moved), three giant trees, Freja's corpse to the Age of Ancients, the three Chasm exits.
- **Dormant:** four Majula warps are scripted, but their objects are not placed.
- The new objects sit where old walkways joined: Peak top and Iron Keep start are 2 units apart. They replace those walkways (INFERRED; WEB 2.0 agrees for the Iron Keep lift).

### Gates and blockers that changed (DATA, `objdiff.mjs`)

What each door guards is INFERRED from its position.

| Place | Change |
|---|---|
| Copse to Harvest Valley | Lever (-451,38,242) and the Skeleton Lords' back fog door (-423,37,226) removed; gate at (-469,..,247) sits 7 units lower |
| Harvest Valley boss room | Both fog doors removed; no boss spawns |
| Rosabeth's gate room | Two of the four door panels moved by the lever she blocks (10290405, 10290406) removed |
| Shulva and Brume Tower entrances | Dragon Talon altar 50352000 and Heavy Iron Key door 50360400 not placed |
| Eleum entrance | Frozen Flower door 50370400 lowered 9 units; the item is now Frozen Lunar, from Freja |
| Brume Tower | Fog doors (-88,53,722) and (-168,-5,436) removed, on the Alonne and Aged Smelter Demon sides |
| Lost Bastille | Doors (-119,-75,620), (-100,12,528) and object (-150,1,576) removed; new door (-61,-65,604) by the ship |
| Aldia's Keep | Doors (-661,79,-243), (-700,79,-243) removed; one contraption or hidden lever added (-621,79,-245) |
| Forest | Door (55,-9,-198) and lever or contraption (-48,-16,-185) removed |
| Tseldora | Doors (-629,96,-115), (-635,96,-99) removed; fog doors moved to the new first boss room (-611,95,-113), (-635,96,-99) |
| Heide | Bridge levers (-4,-8,244), (-38,-8,258) removed. WEB 2.0: a miniboss lowers the bridge |
| Grave of Saints | Two of eight contraption-type objects removed |
| Shaded Woods, Amana | One fog door removed in each: (-471,86,-323) and (-1074,-32,-129) |

- Unchanged scripts: King's Ring doors, throne sequence, Forest and Aldia key doors, Bastille Key doors (7), Tower Key doors (3), Garrison Ward and Eternal Sanctum doors. Fog walls open faster (1.5 s to 0.1 s).
- **Brume lifts** wait for the Scorching Iron Scepter in the Foyer (VIDEO part 18; award lot in `m50_36`).
- **One-way drops:** the files show moved ladders and levers, not whether a ledge can be climbed back. Only the warps marked one-way above are proven. Treat the base game's drops as still one-way.

### Statues that take a Fragrant Branch (DATA, `itemgates.mjs`)

17 script entries: Things Betwixt 1, Majula-Heide passage 1, Rosabeth, Straid, one more in Lost Bastille, Shaded Woods 6, Aldia's Keep 3, Black Gulch 1, Dragon Aerie 1, Amana 1. **Rosabeth and Straid matter;** what the rest guard was not traced. VIDEO spends one in the passage (part 5).

**Branches:** Betwixt corpse; Majula metal chest; Wharf metal chest; Tseldora; Iron Keep; Gutter; two in Shaded Woods; Shulva; single enemies in Betwixt, Majula, Aldia's Keep and the Crypt; Tark; one each at Melentia, Magerold and Shalquoir for 7,500 (DATA). So Rosabeth is payable before any boss.

### Keys (DATA)

| Key | Where now |
|---|---|
| Soldier Key | Fallen Giant (same) |
| Iron Key | Forest corpse (31,-37,-162); was Iron Keep |
| Lenigrast's Key | Corpse by the rotunda (-55,-2,65). No shop row found |
| House Key | Cale |
| Bastille Key | Corpse (-161,7,557), over the Covetous Demon's room |
| Antiquated Key | Bastille metal chest (-125,7,526) |
| Undead Lockaway Key | Corpse by Undead Purgatory (-274,57,-33) |
| Fang Key | Shaded Woods metal chest (-408,40,-84) |
| Brightstone Key | Only by killing Pate; WEB 2.0.3 calls it obsolete |
| Tseldora Den Key | Creighton or Pate |
| Forgotten Key | Black Gulch event |
| Ashen Mist Heart | Bastille metal chest (-120,-81,502), behind the Lost Sinner |
| Key to King's Passage | Castle metal chest (-542,212,-349) |
| King's Ring | Crypt corpse behind Vendrick (same) |
| Key to the Embedded | Song Demon |
| Eternal Sanctum Key | Shulva corpse (-20,22,42), end of the Cave of the Dead. Its door 50350400 moved from the chest room (-73,2,-51) to the altar room (-76,2,-43) |
| Dragon Stone | The three Ruin Sentinels; was a chest |
| Tower Key | Brume corpse (-173,47,333) (same) |
| Smelter Wedges | Brume: 6 at (-236,150,473), 5 in a metal chest at (-70,53,726) past Sir Alonne |
| Eye of the Priestess | Eleum corpse (-50,-43,-99) (same) |
| Garrison Ward Key, Aldia Key, Dragon Talon, Heavy Iron Key | **No source found** |

### Bonfires (DATA)

None added or removed. Thirty renamed (`source-notes/diff-names.txt`). New positions worth knowing:

- Forest: Soldiers' Rest (58,-9,-236), Crestfallen's Retreat (-42,-8,-99). Wharf: Moonlight Pub (-83,-63,508). Bastille: Lower Saltfort (-123,-77,609).
- Copse: Undead Hunting Grounds (-334,27,8), Cliffside Ravine (-396,49,139). Harvest: Sun Altar (-607,43,468), Upper Earthen Peak (-563,90,591).
- Heide: Heide Ruins and Lookout Tower swapped places; Blue Cathedral (-133,9,175).
- Iron Keep: Merchants' Hallway (-637,171,637), Belfry Sol (-769,197,630). Tseldora: Spider Den (-615,79,-143), Dollmakers' House (-651,96,-17). Gutter Entrance (-64,-122,10). Grave Entrance (-101,-75,-13), much deeper.
- Castle: **Throne Passage now stands by the throne** (-695,-6,-266); Servants' Chamber (-466,73,-372).
- Amana: Rhoy's Resting Place (-1044,-29,-181), Altar of the Dead (-926,-26,-135).
- Shulva: Sanctum Outskirts (5,-39,-100). Brume: Alonne's Quarters (-121,64,593), Iron Passage (-268,-25,496). Eleum: Outskirt Ruins (-304,-57,164).

## 3. Bosses

DATA except "Need". HP is intensity 1 / 2 / 3 / 4 / 8; every step: `node bossdiff.mjs`. Res = magic, lightning, fire, dark, poison, bleed: **higher takes less, 100 = immune**. Phys = slash, thrust, strike taken: **higher takes more**. Souls are NG. Bonfire = where an Ascetic brings it back. **Bold names are swaps settled from spawn data.**

### Main world

| Boss, place | HP | Res | Phys | Souls | Reward | Bonfire | Need |
|---|---|---|---|---|---|---|---|
| Fallen Giant, Forest | 4330/5313/6376/7439/10095 | 30/30/30/10/30/30 | 1/1/1 | 12,000 | Soldier Key, Seed; no soul | Cardinal Tower | For the Pursuer |
| Pursuer, Forest | 3810/6464/8708/9330/13818 | 30/10/30/50/50/100 | .93/.93/1.2 | 15,000 | Soul | Cardinal Tower | One way to Bastille |
| **Moonlight Princess**, Heide (was Dragonrider) | 4760/6975/7637/8968/13693 | 30/15/30/30/50/50 | 1/1/1 | 10,000 | Token of Fidelity, soul | Lookout Tower | Optional |
| Ornstein, Cathedral | 8180/10944/12064/13640/19792 | 30/60/30/50/50/30 | 1/1/1 | 30,000 | Old Leo Ring, soul | The Blue Cathedral | Optional |
| Flexile Sentry, Wharf | 3550/6300/7560/8820/11970 | 30/15/30/30/30/30 | 1/1/1 | 12,000 | Soul | Moonlight Pub | Other way to Bastille |
| **Covetous Demon**, Bastille (was Ruin Sentinels) | 4840/7436/8124/9811/13029 | 15/30/15/30/40/15 | 1.1/1.35/.7 | 15,000 | Soul | McDuff's Workshop | Bastille Key nearby |
| Belfry Gargoyles, Belfry Luna | 1400/2660/3192/3724/5054 each | 15/30/30/30/50/100 | .93/.93/1.35 | 20,000 | Soul | Upper Ramparts | Optional |
| Lost Sinner | 7160/9408/10690/11972/15176 | 15/30/50/30/50/50 | 1/1/1 | 32,000 | Great soul | Lower Saltfort | Great |
| Skeleton Lords, Copse | 780, 780, 520; doubled at 2 | 50/30/10/30/100/100 | 1/.6/1.5 | 18,000 | Soul | Cliffside Ravine | Optional (INFERRED, open both sides) |
| Executioner's Chariot | 6140/8226/9872/11517/15630 | 30/15/15/50/30/15 | 1/1/.85 | 16,000 | Token of Spite, soul | Undead Purgatory | Optional |
| Mytha | 6870/8283/9140/10497/14888 | 50/50/15/30/100/30 | .93/1.2/1.1 | 23,000 | Poison Stone, soul | Upper Earthen Peak | To Brume |
| **Old Prince of Alken**, Iron Keep (was Smelter Demon) | 7510/8508/9977/10715/14052 | 30/45/45/30/65/50 | 1/1/1 | 25,000 | Soul | Merchants' Hallway | Probably |
| Old Iron King | 9070/11319/12383/13447/17607 | 30/30/85/30/89/100 | 1/1/1.2 | 48,000 | Great soul | Eygil's Idol | Great |
| Najka | 5910/10047/12057/14066/19090 | 35/30/15/35/80/50 | 1/1.35/1 | 19,000 | Soul | Shaded Ruins | Harvest warp avoids her |
| **Crystal Stallion**, Doors of Pharros (was Rat Authority) | 4570/6570/7098/7859/10210 | 37/37/23/23/79/30 | 1/1/1 | 23,000 | Twinkling Titanite, Palestone; no soul | Ordeal's End | To Tseldora (WEB 2.0) |
| Two Old Ruin Keepers and casters, Tseldora | 1230/1599/1919/2239/3039 each | 50/10/30/50/30/30 | - | 14,000 | Soul Vessel; no soul | Mercenary Campsite | Yes |
| Freja | 4220/6752/8103/9453/12829 | 55/50/30/50/100/65 | .93/.7/1.1 | 42,000 | Great soul, Frozen Lunar | Spider Den | Great |
| **Crypt Apostle**, Grave of Saints (was Rat Vanguard) | 2500/3550/4460/5370/7650 | 50/15/30/30/100/100 | 1/1/1 | 11,000 | Rat Tail, soul | Grave Entrance | Optional (INFERRED) |
| The Rotten (new AI) | 8080/9620/10744/11868/15878 | 30/15/30/50/70/30 | 1.1/1.35/.85 | 36,000 | Great soul | Hidden Chamber | Great |
| Two Dragonriders, castle: first | 7670/8872/10847/11050/14863 | 30/30/30/15/30/30 | .93/1/1.2 | 26,000 | Soul | Servants' Chamber | Yes |
| - second | 4670/5872/7047/8221/13157 | 15/15/15/35/50/30 | - | with the first | - | - | - |
| Mirror Knight | 8540/10156/11988/12819/16397 | 30/70/30/30/50/100 | .93/.93/1.2 | 42,000 | Soul | Central Castle Drangleic | Yes |
| Song Demon, Amana | 5980/8034/9641/11248/15265 | 15/15/30/15/50/15 | 1/1/1 | 26,000 | Key to the Embedded, soul | Rhoy's Resting Place | **Now optional** |
| Velstadt | 11177/12813/13448/14266/18137 | 45/50/30/40/80/70 | .93/.93/1.1 | 60,000 | Soul | Undead Ditch | Yes |
| Vendrick | 11450/12885/13862/14839/18282 | 30/30/30/50/100/30 | 1/1/1 | 100,000 | King's Crown, soul | Undead Ditch | For Aldia |
| Guardian Drake, Aldia's Keep | 11251/12222/14592/15277/21517 | 35/35/50/35/35/30 | 1/1/1 | 37,000 | Soul | Manor Depths | Yes |
| Ancient Dragon | 15840/18808/19570/21332/25236 | 35/35/85/30/70/50 | 1/1/1 | 100,000 | Kindling Rite, Dragon Scale, soul | Dragon Shrine Entrance | Talk: yes. Fight: optional |
| Giant Lord, Giant War Era | 5970/7164/8597/10030/13612 | 30/30/30/10/30/30 | 1/1/1 | 40,000 | Soul | Fallen Fortress Ruins | **Now optional** |
| Darklurker | 5770/6924/8309/9694/13156 | 30/15/30/70/100/100 | 1/1/1 | 70,000 | Soul of a Monarch, soul | Under Castle Drangleic | Optional |
| **Smelter Demon**, throne (was Watcher and Defender) | 11858/12964/14353/16520/22780 | 30/30/70/30/100/100 | .93/.93/1.1 | 50,000 | Soul | Throne Passage | Yes |
| Nashandra | 12770/14524/15629/17734/21996 | 45/30/45/70/80/100 | 1/1/1.1 | 75,000 | Soul | Throne Passage | Yes |
| Aldia | 10800/12160/13792/14424/18504 | 47/40/70/51/79/100 | 1.1/.93/.7 | 75,000 | Bonfire Ascetic | Throne Passage | Second ending |

- **Harvest Valley has no boss.** Its row still lists 15,000 souls but has no members; its flag is now the Skeleton Lords'. One strong enemy (608000, HP 3,070) stands at (-536,54,540).
- **Watcher and Defender:** no spawn carries those names. WEB 2.0 saw a "Defender" near the Shrine of Winter; not found in this build.

**The Pursuer's other places (DATA)**

| Where | HP | Souls | When |
|---|---|---|---|
| Forest, 29 from Soldiers' Rest | 6,020 | 20,000 | Condition 11 and only until the arena Pursuer is beaten |
| **Lost Bastille, four bodies:** (-130,7,511) by The Tower Apart; (-182,0,538) by Servants' Quarters; (-109,23,577) and (-113,16,605) by Straid's Cell | 2,490 each | 2,000 each | First three by condition 11 (a walk-in zone, INFERRED), the fourth always. Drop Twinkling Titanite. **Not a boss row, no fog, no boss soul** |
| Iron Keep, by Ironhearth Hall | - | - | After an event flag |
| Castle, 28 from Central Castle; Crypt (-1024,-124,-192) | 6,970 | 8,000 each | NG on |

VIDEO's "second fights" (parts 14 and 15) are two of the four Bastille bodies. They share the arena Pursuer's resistances: use strike or lightning.

### DLC

| Boss, place | HP | Res | Phys | Souls | Reward | Bonfire |
|---|---|---|---|---|---|---|
| **Three Ruin Sentinels**, Shulva (were the three explorers) | 3870/4898/5478/6058/8507 each | 30/15/30/30/80/100 | .93/.93/1.35 | 33,000 | Dragon Stone, soul | Priestess' Chamber |
| Elana | 10080/12992/14384/18560/27840 | 16/30/30/51/100/100 | 1/1/1 | 62,000 | Soul | Sanctum Interior |
| Sinh | 12030/14042/15547/20060/30090 | 30/30/51/30/100/80 | 1/1/1 | 96,000 | Soul | Sanctum Nadir |
| Aged Smelter Demon, Iron Passage | 5070/6358/8030/10702/15780 | 44/20/44/15/100/100 | - | 33,000 | Soul | Iron Passage |
| Sir Alonne (new AI) | 10140/14196/15717/20280/30420 | 30/30/44/30/86/50 | 1/1/1 | 67,000 | Soul | Alonne's Quarters |
| Fume Knight | 12800/14140/15655/20200/30300 | 47/47/79/47/100/85 | 1/1/1 | 84,000 | Nadalia's and his soul | Lowermost Floor |
| Aava (body 679100 at 7,-17,-13, same as unmodded) | 8930/10654/11796/15220/22830 | 37/30/33/30/79/30 | 1/1.1/.93 | 65,000 | Aava's soul | Outer Wall |
| Burnt Ivory King | 11140/12056/14062/16080/25120 | 44/30/44/44/79/80 | 1/1/1 | 92,000 | Soul | Grand Cathedral |
| **Frigid Outskirts: giant rat** (628000) | 5330/6928/8314/9700/13164 | 30/30/20/30/70/30 | - | 26,000 for both | Frozen Lunar, Lud's and Zallen's souls | Outskirt Ruins |
| - **and a Loyce knight** (689001) | 4568/5082/6596/7252/9980 | 37/30/30/37/65/30 | - | - | - | - |

- The unmodded Rat Authority body (628000) went to the Outskirts, and one unmodded Outskirts beast (679000) became the Crystal Stallion (DATA). This settles the WEB conflict: the giant rat is right for this build.
- The file names 679100 "Zallen" and 679000 "Aava" in both games, although 679100 is the one placed at Aava's fight. The boss row 5037030 lists no member, so the match rests on its place (INFERRED).

### Helpers near bosses

Placed bodies (DATA). That each is a summon sign is INFERRED; signs need human form in the base game.

| Near | Helper |
|---|---|
| Salamander cave, Forest | Pate |
| Wharf, Lower Saltfort, Ironhearth Hall, Hidden Chamber, Grand Cathedral | Lucatiel |
| Tseldora, Central Castle, Throne Passage, Giant War Era, Sanctum Interior | Benhart |
| Cliffside Ravine | Creighton |
| Spider Den, Undead Ditch, Alonne's Quarters | Boyd |
| Iron Passage, Alonne's Quarters, Lowermost Floor, Outer Wall | Siegbert |
| Rhoy's Resting Place | Zullie |
| Sanctum Interior | Edde, Magerold |
| Outskirt Ruins | Patches, O'Harrah |

## 4. What is new in each area

Named people are DATA; "invader" is INFERRED unless VIDEO.

| Area | New or moved | Watch for |
|---|---|---|
| Things Betwixt | Three ogres, fifteen hollows, a flagged Pursuer | Ogres near the coffin |
| Majula | Siegbert, Bradley, a Milfanito, several Heralds: scenery | - |
| Forest | Two Heide Knights (-49,-6,-201), (31,-19,-166); five salamanders; early Pursuer; Navlaan, Forlorn | The first Heide Knight; the salamander cave |
| Majula-Heide passage | Nine Heide Knights, five petrifying enemies (2260), four Royal Swordsmen, two Varangians | **Most dangerous early stretch** |
| Heide | No Old Knights, no dragon; Villard near the Cathedral | Princess's arena is new, near (-57,-8,258) |
| Wharf | Nine rogues, Forlorn | Dark huts |
| Lost Bastille | Four Pursuers, Vorgel, Alva, Siegbert | Straid's Cell, Servants' Quarters |
| Copse | An ogre by Undead Refuge, Desert Sorceresses, Roenna 6 from Cliffside Ravine | Darkwraith invasion (VIDEO) |
| Harvest, Earthen Peak | Two giants (2060), ten sorceresses, Alonne Knights, Forlorn | Poison pits, arrow traps (VIDEO) |
| Iron Keep, Belfry Sol | 16 ashen warriors, 11 captains, five Old Knights, Sharron, Dennis, Patches | Approach to Merchants' Hallway |
| Shaded Woods | A golden lion, Vengarl's body and head | The fog; heavy bleed (VIDEO) |
| Doors of Pharros | Three ice horses (HP 1,550), one 2220 (HP 4,600), two ogres, three mastodons; no toxic rats | Lockstone traps |
| Tseldora | Ten falconers, two ice horses, one 331042 (HP 5,152), Guthry, two phantoms (HP 2,540) | Round Dollmakers' House |
| Grave, Gutter, Gulch | Giant 14 from Grave Entrance, seven gyrms, Rhoy, Melinda, Gutter Denizen | Falls |
| Castle | Pursuer; no Ruin Sentinel hall; Forlorn, Navlaan | First hall |
| Amana | Ten Grave Wardens, two 674001 (HP 14,600), Man of the Great Swamp; fewer casters | Water holes |
| Crypt | Pursuer, five wardens, Forlorn | Before Velstadt |
| Aldia's Keep | Two Old Ruin Keepers, ten acolytes, one 2220, Aslatiel | Way to Manor Depths |
| Aerie, Shrine | No guardian dragons; three Dragonriders (HP 4,730), about a dozen Drakeblood Knights, Sharron, Ray, Villard | The shrine stairs |
| Shulva | Patches, Jester, Forlorn | The Sentinels' water room |
| Brume | Ten Ironclads, four Old Knights, Rachel, Waslo, Patches | Knights by lava; a healing Iron Warrior: use a Wedge (VIDEO) |
| Eleum | Velstadt (HP 3,270), Aurheim, Seducer, a white Covetous Demon (500100, HP 4,990) | Lower Residential |

## 5. Endings and DLC

| Goal | Needs (DATA unless marked) |
|---|---|
| Throne ending | Shrine gate, Dragonriders, King's Passage key, Mirror Knight, Velstadt, King's Ring, Guardian Drake, **talk to or beat the Ancient Dragon**, Smelter Demon, Nashandra. **The Giant Lord is not in the chain** |
| Aldia, second ending | The above, plus Vendrick dead (100978) and Aldia's last talk done (100747, set in Dragon Aerie) before Nashandra. Logic unchanged. Finish all four great bosses first (base rule) |
| Shulva | **Early: Amana's far end.** Or the Gutter altar (-37,-148,-101), 47 from Central Gutter |
| Brume Tower | Earthen Peak top, after Mytha |
| Eleum Loyce | Either Tseldora warp. Aava's fight wants the Eye of the Priestess (base rule, WEB 2.0) |
| Darklurker | Grandahl in Gulch, Shaded Woods and castle; the exits are unchanged |
| Vendrick | Souls of a Monarch: the script counts 0 to 5 held. Sources: Darklurker, one each in Shulva, Brume and Eleum, and one Giant War Era pick-up (tree by Fallen Fortress Ruins). The other two memories no longer give one. **All five are needed for the top step** |

**How Shulva opens early.** Amana opens from Shaded Woods with one Branch, so Shulva is reachable before any great boss. VIDEO walked in at about level 56 from the Amana side and was driven out. You arrive at Shulva's old front entrance, but WEB 2.0 puts the exit behind the Sentinels; the position fits Sanctum Walk better. **Look, don't stay:** its bosses have 10,000 to 12,000 HP.

**Undead Crypt early?** Not shown. The only new Crypt warp comes from the castle and leads back there. But Amana's far-end object stands 9 units from it, at the old Amana to Crypt join, and no lock was found in the scripts. VIDEO claims early access without trying it. If it works, Velstadt and the King's Ring come before the castle; don't route on it.

**Brume Tower to Iron Keep, two ways (DATA has two warps)**
1. Past Sir Alonne: (-62,53,722) to Iron Keep's start. The chest with 5 Wedges stands beside it.
2. The Throne Floor altar (-121,154,376) to (-657,177,634), 21 from Merchants' Hallway.

VIDEO (part 19) finds a second way through the lower levels after the Tower Key, and WEB 2.1 says the optional route needs that key. Three Tower Key doors exist and no third warp does, so the key must open the way to one of these two. Which one is unknown. WEB 2.1.3: Alonne's room can be entered from behind.

**Smelter Demon** can be fought with the King's Ring alone. Nashandra appears only once the dragon's flag is set, so the finale can be split.

**Memory timers:** values became -1 in the three memory maps: probably no limit (INFERRED).

## 6. First playthrough, New Game

Minutes are INFERRED budgets for someone new to Souls games. Split legs over 90 minutes into phases.

| # | Stretch | Why here | Min | Upgrades and gains |
|---|---|---|---|---|
| 1 | Things Betwixt; coffin to Amana for the Covetous Silver Serpent Ring (metal chest -939,-29,-157), straight back; Majula | More souls all game; the chest is 14 units from the arrival | 70 | - |
| 2 | Forest: Fallen Giant, Iron Key, Dull Ember | Softest enemies. Lenigrast's Key lies by the rotunda | 240 | **Lenigrast:** unlimited Titanite Shards, 1,000 each, after the Fallen Giant. **Dull Ember** for McDuff |
| 3 | Pursuer | Eagle to Bastille's first bonfire | 60 | Twinkling Titanite x2 in Forest |
| 4 | Passage, Heide, Moonlight Princess | After Forest levels; the passage is harsher than Heide | 150 | - |
| 5 | Wharf, Flexile Sentry | Lucatiel, Gavlan, a Branch | 90 | Twinkling Titanite |
| 6 | Bastille, Covetous Demon, Belfry Luna, Lost Sinner | Great soul 1, Ashen Mist Heart, Estus shard | 330 | **McDuff:** 10 Shards, then unlimited at 800 plus 10 Large Shards after the Sinner |
| 7 | Copse, Purgatory, Skeleton Lords | Light bosses | 180 | - |
| 8 | Harvest Valley, Earthen Peak, Mytha | Leads on | 220 | **Chloanne:** unlimited Large Shards, 2,500 |
| 9 | Ornstein | Optional; fairer now | 40 | Old Leo Ring |
| 10 | Shaded Woods, Najka, Pharros, Tseldora, Freja | Great soul 2, Ornifex | 400 | Chunks in Tseldora |
| 11 | Pit, Grave of Saints, Gutter, Rotten | Great soul 3 | 250 | - |
| 12 | Amana, Song Demon | Optional, and its boss is easier than the next | 170 | Twinkling Titanite, Dragon Bones |
| 13 | Iron Passage, Brume Tower to the Tower Key, Iron Keep | Great soul 4. Try the way round Sir Alonne | 480 | Chunks and Bones in both |
| 14 | Shrine of Winter, castle, Mirror Knight | Main path | 240 | Chloanne: **unlimited Chunks** (6,000) once the shrine opens; after Mirror Knight **unlimited Twinkling and Bones** (17,500) and one Slab (10,000) |
| 15 | Crypt, Velstadt, King's Ring | Straight on | 120 | Unlimited Lifegems at Melentia |
| 16 | Aldia's Keep, Aerie, **Aged Feather**, Aldia, talk to the dragon | In that order | 220 | Slab in an Aerie chest |
| 17 | Giant memories, Giant Lord | Monarch soul, Drummond | 80 | - |
| 18 | Shulva, Sir Alonne, Fume Knight, Eleum | Three Monarch souls | 1,000 | - |
| 19 | Chasm, Darklurker | Fifth Monarch soul | 150 | - |
| 20 | Vendrick, Smelter Demon, Nashandra, Aldia | Vendrick before Nashandra | 120 | - |

About 77 hours. If 1,000,000 souls are earned before leg 13, legs 14 to 17 can come first, but Aldia's talks still want all four great bosses.

**VIDEO's order differs:** Forest, Pursuer, Copse, Harvest, Mytha, Amana, Stallion, then Heide, Wharf, Najka, Bastille, Brume. It proves those links open in that order. He is experienced and came to Bastille at level 91; for a beginner Bastille first gives McDuff and a great soul sooner.

**Slabs in NG (DATA):** castle and Aerie metal chests; Chloanne; two single enemies (Aldia's Keep, Aerie); a Milfanito; Navlaan; Company of Champions rank 3; Brume, after the wedges. The Herald copies (enemy 7005) also drop one each, but that means killing them: check side effects first.

## 7. Route leads checked against the data

| Claim | Verdict | Evidence |
|---|---|---|
| Metal door below Majula leads to Heide | **Confirmed** | Two passage objects warp to Heide |
| DLC areas join the main world without keys | **Confirmed** | Section 2 |
| Mirror Knight leads to the Crypt, Amana optional | **Confirmed** | Two-way object under his lift |
| Throne needs the Kindling Rite | **Confirmed in effect** | Flag 100972 comes with the Rite, by talk or kill (`talk_m10_27` 2147483629; `m20_21` 2147483521) |
| Giant Lord needed before the throne (WEB 2.0) | **Contradicted** | His flag is now 100969, read only by Drummond's talk |
| Five Monarch souls, used against Vendrick | **Confirmed**, but the Giant War Era one is a pick-up, not the Giant Lord's drop. Size of the effect: can't show | Lots 60016000, 60020000, 60031000, 60004000, Darklurker; `m20_24` 2147483546 |
| Aged Feather lost if the dragon comes first | **Confirmed for talking:** the Herald leaves once 206600 is set. **For killing first: probably not.** Her script waits for the old flag 100977, which nothing sets now | `m10_27` 111051, 111053 |
| Harvest Valley gate, main build | **Gone here too** | Lever and fog door removed, gate lowered |
| Tseldora to Eleum | **Confirmed**, two warps. The painting can't be seen in the data | Section 2 |
| Huntsman's Copse price | **500** (WEB 2.0 said 2,000: contradicted) | `talk_m10_04` 2147483564 |
| Brume lower levels to Iron Keep | **Partly:** two exits exist; which one the Tower Key opens can't be shown | Section 5 |
| Shulva early | **Confirmed**, from Amana | Section 5 |
| Second Pursuer in Bastille | **Confirmed:** four field enemies, not a boss | Section 3 |
| Undead Crypt early | **Can't show** | Section 5 |
| Lever opens the Iron Passage door to Brume | **Can't show** in data; WEB and VIDEO agree | - |
| Skeleton Lords softlock | **Can't show.** The fight's scripts changed only in rounding | `m10_23` diff |
| Giant Lord bug after an Ascetic | **Can't show** | - |
| Boss swaps | **Confirmed** | Section 3 |
| Curious Map lights 7 of 8 | **Confirmed, cause found** | below |

**Curious Map (DATA).** One of the manor map's eight flames (`m10_04` group 11060) lights on flag 100977 or 103140. Unmodded, the Ancient Dragon's death set the first and his talk the second. The mod gave both jobs to 100972 and left the map alone. The one other line that sets 103140 (`talk_m50_38`) can't be reached. No in-game workaround was found.

**Traps**
- Never enter the Betwixt teleport at (-246,9,-213).
- Pick up Freja's soul: the shrine gate reads 100460, set by that pick-up.
- The Tseldora warp beyond Freja is one-way.

## 8. New Game Plus and Ascetics

- **Boss souls (DATA):** x2, x2.5, x2.75, x3, x3.25, x3.5, x4 at intensities 2 to 8. Boss HP into intensity 2: from +8% (Burnt Ivory King) to +90% (Belfry Gargoyles) and +100% (Skeleton Lords).
- **Few NG+ spawns (DATA):** 50 in all: Bastille and Copse 7 each, Forest and castle 4 each, Amana and Harvest 3 each, one in most others. Brume (9) and Eleum (3) add theirs at NG++, Brume two more at NG+7.
- **Items whose first source is intensity 2 (DATA, `ngplus.mjs`):** the four Old souls (Izalith: Lost Sinner; Lord of Light: Old Iron King; Gravelord: Rotten; Scaleless: Freja) and Monastery Scimitar. Items with no source at all are not in that list.
- **Ascetic bonfires for the Old souls:** Lower Saltfort, Eygil's Idol, Hidden Chamber, Spider Den.
- **Reset rules:** corpses and wooden chests return with their bonfire, metal chests never.
- **Don't burn one at The Far Fire:** people may vanish (WEB 2.0).
- **Covetous Demon in Bastille:** WEB 2.0 says he doesn't return. DATA gives him an ordinary row (McDuff's Workshop). Unsettled.
- **Ascetics in NG (DATA):** Straid 7,500 after the shrine opens; Navlaan 3,750; metal chests in Aldia's Keep, Gutter, Aerie, Amana, castle, Shulva, Brume (2) and Eleum; an Iron Keep corpse; Saulden; Wellager; Aldia; two single enemies in Tseldora and Aldia's Keep.

## 9. Conflicts

| Topic | Versions | Used |
|---|---|---|
| Rosabeth's Branch | WEB 2.0 and VIDEO: used. DATA: two of four door panels are gone | Needed |
| Where Amana's far end meets Shulva | WEB 2.0: behind the Sentinels. DATA position: 149 from Sanctum Walk, over 230 from the Sentinels' bodies | DATA position; walk unverified |
| Outskirts pair | WEB: pale hound or rat | Rat and Loyce knight (DATA) |
| Key to the Embedded | WEB 2.0: castle. VIDEO: Song Demon, and heard again in Bastille | Song Demon (DATA) |
| Lenigrast's Key | WEB 2.0.8: also Shalquoir. No shop row | Corpse (DATA) |

## 10. Unknown

| Question | Tried | Next |
|---|---|---|
| Is Rosabeth's gate already open? | Objects, scripts, video | Collision isn't decoded: play |
| Do old walkways survive beside the warps (Peak to Iron Keep, castle to Amana, Amana to Crypt)? | Positions, scripts | Play |
| Which Iron Keep exit the Tower Key opens | Warps, key doors, video part 19 | Video part 22 when it airs |
| Garrison Ward Key source | Pick-ups, drops, shops, lots, scripts | Check whether the ward door still blocks |
| What opens Doors of Pharros to Tseldora | Boss row, scripts | Play |
| Damage-type multipliers for the rat, Loyce knight, Ruin Keepers, Aged Smelter Demon, second Dragonrider | No row, or not recorded | - |
| Summon signs and conditions | Spawn list only | Sign table not decoded |
| Spawn conditions 1, 2, 11, 13 | Also open in the base research | - |

## 11. Tools added (`source-notes/tools/`)

`bossdiff.mjs` bosses; `spawndiff.mjs <map>` spawns; `objdiff.mjs <map> [type]` objects; `esddiff.mjs <script>` scripts; `pdiff.mjs <table>` tables; `warps.mjs`; `keyuse.mjs <id>` where scripts and tables use an item, flag or object; `itemgates.mjs` statues.
