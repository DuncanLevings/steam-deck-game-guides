# Stage map: areas, bosses, world changes and order

Research notes for route design. Nothing here has been checked in play.

**Reading the evidence**

- `15_01:853-880` means those lines of the script for that map in `source-notes/src/`: `10_00` Depths, `10_01` Burg and Parish, `10_02` Firelink, `11_00` Painted World, `12_00` Darkroot, `12_01` Oolacile, `13_00` Catacombs, `13_01` Tomb of the Giants, `13_02` Great Hollow and Ash Lake, `14_00` Blighttown, `14_01` Izalith, `15_00` Sen's, `15_01` Anor Londo, `16_00` New Londo, `17_00` Archives, `18_00` Kiln, `18_01` Asylum. `common` is `common.py`.
- `W:Page` is a page of the mod wiki.
- The scripts are older than mod 1.5.3 (about February 2020). The wiki mostly describes the Remastered 1.6.0 build. Neither is an exact match for the PTDE release, so every disagreement is marked **[D1]** to **[D14]** and listed in section 6.
- "Lord Souls held" is the count of flags 711 to 714: Nito, Bed of Chaos, Four Kings, Seath (common:275-278). They are set by owning the soul.
- "Flag 5" is the Darkroot Garden fight with Sif, Artorias and the Abyss won.
- "The door" is Gwynevere's door in Anor Londo. Opening it starts **Dark Anor Londo**.
- "Early" Oolacile is entered with the Broken Pendant. "Late" is entered with the Lordvessel only.

## 1. Area graph

### 1.1 Areas and gates

| Area (vanilla name) | Way in | Gate | Evidence |
|---|---|---|---|
| Undead Asylum | Start; later the Firelink crow | First escape: the portcullis opens only after you pick up your shield in the boss hall | 18_01:690-710; W:Asylum Demon |
| Firelink Shrine | From the Asylum | None | W:Firelink Shrine |
| Parish Outskirts, upper (Undead Burg) | Firelink | None. The Burg Latchkey opens the bonfire house and Griggs's room | W:Burg Latchkey |
| Dragon's Ravine (Valley of Drakes) | Watchtower door | Watchtower Key, from the Taurus Demon | W:Watchtower Key |
| | New Londo | Key to the Valley, found in New Londo | W:Key to the Valley |
| | Blighttown elevator | None | W:Main Progression |
| Allfather's Parish (Undead Parish) | Ravine, through the Haunting Semblance arena | Beat the Semblance. The Hellkite guards the usual bridge | W:Main Progression; W:Taurus Demon |
| Parish Outskirts, lower | Doors that open from the far side; back door of the Sluiceworks | Worker's Key from the Sluiceworks side | 10_01 constructor (11010150, 11010160); W:Known Issues; W:Worker's Key |
| Sluiceworks (Depths) | Blighttown gate | Examine the lock, examine it again to pull out the Melted Iron Key, then use the key | 10_00:240-282 |
| Moonlight Grove, Darkroot Garden | Ravine or Parish side | None for the Grove | W:Moonlight Grove |
| Darkroot Garden, sealed door | From the Garden | Hawk, Hornet or Leo Ring **worn** | 12_00:1020-1070; W:Darkroot Garden |
| New Londo, flooded | Firelink lift | None (the lift gate went in 1.2.5) | W:Lift Chamber Key |
| New Londo, drained | Seal door, then the lever | Key to the Seal: killing Ingward, or his gift after the Lordvessel. The Master Key never works here | 16_00:451-476, 951-962; common:526; W:Key to the Seal |
| The Abyss (Four Kings) | Drained New Londo | Covenant of Artorias worn | 16_00:622-637; W:The Four Kings |
| Blighttown, Fetid Slagmire | Ravine or the Sluiceworks | None | W:Main Progression |
| The Nursery, Fiery Cascades (Demon Ruins) | Past Quelaag | Quelaag dead | W:Fiery Cascades |
| Sanctum of Chaos (Izalith) | Shortcut door from the Cascades | Carry the Chthonic Spark or any Quelana's Flame; or it is opened from inside; or Jeremiah opens it | 14_01:939-969; W:Quelana's Flame |
| | Over the lava by the Centipede Demon | Lava protection (section 1.3) | W:Orange Charred Ring |
| Bone Chimney (Catacombs) | Firelink | None | W:Bone Chimney |
| The Undercrypt (Tomb of the Giants) | Past Pinwheel | Pinwheel dead | W:The Undercrypt |
| Numinarch (Great Hollow), Ash Lake | Slagmire, by the tree roots | None | W:Fetid Slagmire |
| Sen's Forge | Parish | None, it is open from the start | 15_00:403-410 |
| Anor Londo | Gargoyles on Sen's roof | Iron Golem dead, Pale Eye Orb returned, no Thrall ambush running | 15_00:853-880 |
| | Exit of the Cloister of Exiles | Reach the end of the Cloister. **Needs neither the Golem nor the orb** | 11_00:773-799 |
| Cloister of Exiles (Painted World) | The Bane of Lordran's arena | Peculiar Doll carried. Dropping to 0 HP in the first fight sends you there | 10_00:218-237, 285-317 |
| | Anor Londo painting | Peculiar Doll carried; shut while Anor Londo is dark, unless entity 1510194 is dead | 15_01:772-790 |
| | Firelink crow | Velka's pact active | 10_02:1031-1041 |
| | Bonfire warp | See 1.4 | W:Peculiar Doll |
| Memory of the Painted World | Consume the Soul of Ariamis | One visit | common:975-981; W:Soul of Ariamis |
| Whispering Halls (Duke's Archives) | Anor Londo | None, no golden fog | W:Main Progression |
| Archive Tower | Die to Seath in the Halls | Crystal General drops the cell keys; the Entrance Key opens the way out | 17_00:441-459, 585; W:Archive Tower Entrance Key |
| Crystal Cave | Archives garden | None beyond the tower | W:Crystal Cave |
| Gwyndolin's tomb | Gwyn's Altar bonfire | Darkmoon Seance Ring, found in **drained** New Londo | W:Darkmoon Seance Ring |
| Sun Chamber (Gwynevere) | Cathedral | Key to the Sun Chamber, from Gwyndolin | 15_01:688-709 |
| Jareel's arena | Past Gwyndolin's tomb | Dark Anor Londo | 15_01:861-890, 923-982 |
| Oolacile | Hydra pool portal | Dusk's story resolved, plus the Broken Pendant (early) or the Lordvessel (late), and Manus not beaten | 12_00:538-623 |
| Kiln of the First Flame | Under Firelink | Lordvessel, then any **four of five**: Death Soul, Life Soul, Four Kings shard, Seath shard, Dark Remnant | 18_00:423-518 |

### 1.2 One-way points and traps

| Point | Effect | Evidence |
|---|---|---|
| Dropping to 0 HP in the first Bane fight | Moves you to the Cloister, with no warping out | 10_00:285-317; common:690-735 |
| Bane, later fights | You can die for real; only its eating attack still carries you there | 10_00:290-296 |
| Cloister crow | One way to Firelink, and needed for Velka's pact | 11_00:300-320; 10_02:592-626 |
| Dying to Seath in the Halls | Locked in the Archive Tower, no warping | 17_00:441-459; common:690-735 |
| First step into early Oolacile | You start at the Chasm Cell; the only way out is through the Manus event | 12_00:605-621; 12_01:920-933 |
| Taking Nito's Death Soul while he sleeps | Bonfires and exits shut until the Ciaran chase ends at the long ladder | 13_01:542-566, 634-648, 723-749 |
| Firelink hole | Opens after one bell. Falling in without the Lordvessel kills you | 10_02:687-702, 894-908 |
| Darkroot Basin lift | Must be ridden up from the bottom first | 16_00:479-553 |
| Cathedral doors in Anor Londo | Shut from the door until Jareel is dead | 15_01:1383-1439 |
| Master Key | Opens a lock once and is used up | 16_00:451-476; W:Knight Lautrec |

### 1.3 Item gates

| Item | Where from | Opens | Can be lost |
|---|---|---|---|
| Heavy gauntlets (one of nine sets) | Various | Bell Gargoyle fight and the first bell | No. Carried or worn is **[D1]**. IDs at 10_01:34 |
| Hawk Ring | Giant on Sen's roof | Sealed Garden door, earliest option | No. W:Hawk Ring |
| Hornet Ring | Undercrypt, just after Pinwheel | Same | W:Hornet Ring |
| Leo Ring | Ornstein, if he dies after Smough | Same | Yes, by kill order. W:Leo Ring |
| Pale Eye Orb | Patches' gift or his corpse | Returned to the tomb in Bone Chimney, it brings back Sen's gargoyles | Returning it ends the Four Statues quest. 13_00:530-569, 965-984 |
| Peculiar Doll | Lower Parish Outskirts, by the fork | Bane of Lordran and the painting | Yes, traded to the dragon in the memory for the Mark of Stone. 11_00:436-448 |
| Silver Pendant, then Broken Pendant | Gravestalkers, then Snuggly at the Asylum | Early Oolacile | W:Silver Pendant; W:Broken Pendant |
| Chthonic Spark | Capricious Thrall | Warping, Izalith door, three of Jeremiah's fights | Yes, to Jeremiah or Vamos. W:Chthonic Spark |
| Covenant of Artorias | Early Manus event, or Knight Artorias in late Oolacile | The Abyss | Both routes give it. 12_01:802-847, 966-1026 |
| Lordvessel | Behind the door | Kiln, late Oolacile, partial warping | No. **[D2]** |
| Crest Key | Descended Township | Gough's tower. The Master Key does not fit | W:Crest Key; 12_01 constructor |
| Sinners' Key | Bone Chimney ledge | Lautrec's cell | W:Sinners' Key |
| Lost Cell Key | Gears at the bottom of the Archive Tower | Havel's cell | W:Lost Cell Key |
| Sunlight Elixir | Starting gift, Patches, Rhea, Izalith Titanite Demon | Crossing lava to the wounded Daughter of Chaos | W:Sunlight Elixir |
| Orange Charred Ring | Centipede Demon | Lava, freely | W:Orange Charred Ring |

**The four statues need the orb in hand** (common:2050-2074). Each witness event is separate:

| Bond | Event | Earliest point | Evidence |
|---|---|---|---|
| Lithic | Petrified by a Basilisk | Sluiceworks | common:2050-2058 |
| Serous | The Ash Lake hydra leaps over | Ash Lake | 13_02:318-327 |
| Empyrean | A Crystal Cave butterfly | Archives, so **reach Anor Londo by the Cloister first** | 17_00:920-932 |
| Beyond | Consume the Soul of Manus, or fire the Ruinous Hand | After flag 5, or after Jareel and the Four Kings | common:2066-2074; 16_00:937-949 |

### 1.4 Bonfires and warping

| Rule | Evidence |
|---|---|
| The warp option appears with the Chthonic Spark or the Lordvessel | common:738-754 |
| The Spark gives the full list. The Lordvessel alone gives a few bonfires until it is full | common:2237-2282; W:Chthonic Spark |
| A bonfire joins the list once you have rested there | common:2237-2282 |
| No warping from the Archive Tower, the Painted World, Dark Anor Londo while Jareel lives, or Izalith while Jeremiah is active there | common:690-735 |
| Parish Turret bonfire: kill the Berenike Knight on it | 10_01:562, 1246 |
| Moonlight Grove and Garden bonfires: kill the tree on each | 12_00:389-402 |
| Blighttown walkway: kill the Infested Barbarian. Archives: kill the Crystal Golem. Cascades: kill the Burrower | W:Blighttown; W:Whispering Halls; W:Fiery Cascades |
| Sun Chamber after Ornstein and Smough. Abyss after the Four Kings. Crystal Cave after Seath dies or flees | 15_01:200-210; 16_00:716; 17_00:1043 |
| Royal Hippodrome after the arena boss of either route | 12_01:796, 842 |
| The first Oolacile bonfire is off on the early route | 12_01:370 |
| Undead Asylum: rest after the crow has taken you back | 18_01:775-785 |
| Ash Lake bonfire goes out once Havel is freed | 13_02:209-227 |

## 2. Bosses

"Missable" means it can be lost inside one cycle.

### 2.1 Main bosses

| Boss | Where and trigger | Unlocks | Locks out or missable | Evidence |
|---|---|---|---|---|
| Asylum Demon | Asylum hall | Big Pilgrim's Key | Not missable. How he dies picks the pit boss | 18_01:411-451 |
| **Asylum Tyrant** | Asylum pit on the return visit, **only if** the Asylum Demon died to the Stray Demon in the pit during the first visit | Tyrant's Key, Chthonic Archhammer | Missable in the first minutes. Excludes the Stray Demon | 18_01:411-451, 713-772 |
| **Stray Demon** | Same pit in every other case. Also fightable on the first visit if you drop in after starting the Asylum Demon fight | Nothing further | Excludes the Tyrant | 18_01:364-408, 467-485 |
| Taurus Demon | Upper Outskirts bridge | Watchtower Key | No | 10_01:856 |
| Haunting Semblance and Profane Image | Between the Ravine and the Parish | Parish; brings Rhea's group to Firelink | No | 10_01:1089-1161; 10_02:705 |
| Bell Gargoyles | Parish roof, with heavy gauntlets | First bell. Kill order decides which rune appears in the Catacombs | One rune per cycle | 10_01:584-624, 1940-1960 |
| Capra Demon | Old Capra room, lower Outskirts | Turns into the Thrall at 25% HP | No | 10_01:963-1022 |
| **Capricious Thrall** | See 2.2 | Chthonic Spark; Domhnall moves to Firelink **[D3]** | One kill per cycle, four chances | 2.2 |
| Moonlight Butterfly and Walking Bastion | Grove bridge | Frees Dusk, so Oolacile | No | 12_00:442-510 |
| Gravestalkers | Garden, past the sealed door | Silver Pendant; later the Sif fight in the same place | No. Known bug: they may not come down | 12_00:715-806; W:Known Issues |
| Quelaag | Slagmire | Second bell, Nursery | No | 14_00:488-523 |
| Ceaseless Discharge | Cascades: hit him or take the altar items | Drains the lava | **Missable**: Jeremiah kills him, no reward, at 3 Lord Souls held, or 2 with flag 5 | 14_01:701-714, 1123-1175, 1546-1579 |
| Centipede Demon | Cascades lava, before Izalith | Orange Charred Ring | No | 14_01:1442-1493 |
| Bed of Chaos | Izalith | Life Soul | Killing it first loses Quelana if you never met her, and hollows Solaire if the maggot lives | 14_01:1496-1898, 2049-2084; W:Quelana of Izalith |
| Pinwheel | Bone Chimney; a fake death comes first | Undercrypt | No | 13_00:572-636 |
| Sen's Iron Golem | Sen's roof | One of the two Anor Londo entries | No | 15_00:1069 |
| Bane of Lordran | Sluiceworks, Doll carried | Soul of Ariamis | No | 10_00:218-237, 417-423 |
| Demon Firesage | Cloister, an ordinary enemy in the script | None | No | 11_00:323-346 |
| Crossbreed Priscilla | Cloister | Soul of Priscilla (Lifehunt Scythe) | Killing her **breaks Velka's pact** | 11_00:693-738; common:766-790 |
| Ornstein and Smough | Anor Londo cathedral | Sun Chamber bonfire | The last to die decides the soul and the Leo Ring | 15_01:1754-1794 |
| Dark Sun Gwyndolin | Tomb, Seance Ring | Key to the Sun Chamber | Ends the Darkmoon Blades | 15_01:861-890; W:Dark Sun Gwyndolin |
| **Abyssal Prince Jareel** | Past Gwyndolin, only in Dark Anor Londo | Reopens warping and the cathedral; dark Ornstein and Smough | Not missable, but the door traps you until he is dead | 15_01:713-737, 923-982 |
| Four Kings | Abyss; all four must die | Shard, Abyss bonfire | No | 16_00:639-716 |
| Seath | Halls version cannot die. Real fight in the Crystal Cave | Shard | A kill and the "he flees" ending exclude each other **[D4]** | 17_00:404-459 |
| Gwyn, Lord of Cinder | Kiln | Both endings. You can walk away without choosing | No | 18_00:270-384 |

### 2.2 Capricious Thrall sites

| Site | Trigger | Leaves if | Evidence |
|---|---|---|---|
| 1. Lower Outskirts | Capra Demon at 25% HP | 100 seconds pass | 10_01:963-1022 |
| 2. Sen's Forge | He escaped once. He joins 10 seconds into the Golem fight, or waits alone if the Golem is dead | Timer; also cancelled by meeting him in Anor Londo | 15_00:725-808 |
| 3. Anor Londo roof | He escaped and is still alive | Timer | 15_01:1095-1142 |
| 4. Archive Tower | Still alive and you hold the Entrance Key | **No timer, last chance** | 17_00:481-545 |

He appears in site 4 even if 2 and 3 were skipped (W:Archive Tower), so once Capra has changed he is not missable.

### 2.3 Jeremiah (one death per cycle)

| Site | Trigger | Outcome | Evidence |
|---|---|---|---|
| Cascades, old Firesage room | Spark **not** carried, and he has not moved on. Once only | He leaves for Izalith if you die or walk away | 14_01:1236-1270 |
| Izalith sewers | Spark carried. Once only | If he kills you he takes the Spark and flees | 14_01:1279-1308, 736-752 |
| Bed of Chaos | He is in Izalith and you carry the Spark; joins after one orb or the Loyal Daughter's death | Same | 14_01:1639-1672 |
| Bone Chimney, Vamos's room | You gave Vamos the Spark | Vamos dies | 13_00:996-1032 |

If he fled with the Spark, his end depends on who is alive. The first line that fits applies.

| Condition | Where the loot is | Cost | Evidence |
|---|---|---|---|
| Lost Daughter is safe by the Fair Lady | Beside her | None. Counts for Velka's pact when looted | 14_01:798-819; common:819-835 |
| Quelana alive | Beside Quelana | Fair Lady and Eingyi die, so the **pact breaks** | 14_01:822-855 |
| Dark Quelaag available | Quelaag's arena | Same | 14_01:858-889 |
| Quelana dead | Top of the Archives tower, after Seath has left it | He escapes unpunished | 14_01:755-777; 17_00:1058-1064 |

A further site in the Cloister, at the Firesage, is named only by W:Demon Firesage. No script event for it was found (Q9).

### 2.4 Nito and Ciaran

| Version | Condition | Result | Evidence |
|---|---|---|---|
| Asleep (theft) | Before he wakes at the second bell | Take the Death Soul, then two Ciaran encounters. She can steal it back; Nito then drops it again | 13_01:542-812 |
| Nito **with Ciaran** | Awake, and she was not given the Soul of Artorias | Beating them marks Ciaran dead and **breaks the pact** | 13_01:842-897 |
| Nito alone | Awake, and she was given the soul | Counts as Nito's punishment | 13_01:861-880; common:804-816 |

She accepts the soul only in **early** Oolacile, at the Sanctuary, after flag 5 (W:Ciaran's Quest; 12_01:560-575, 1572-1593). Refusing twice sends her away.

### 2.5 Dark spirit variants

All need Dark Anor Londo and the original boss dead. None is missable before the cycle ends.

| Boss | Replaces | Extra condition | Evidence |
|---|---|---|---|
| Horned Scourge | Taurus Demon | None | 10_01:1577-1673 |
| Unhallowed Specter | Haunting Semblance | None | 10_01:1678-1731 |
| Reaper and Ransacker | Bell Gargoyles | Bring both to 50% before either can die | 10_01:1842-1921; W:Reaper and Ransacker |
| Mournwing | Butterfly and Bastion | None | 12_00:1174-1210 |
| Quelaag, Heart of Chaos | Quelaag | None | 14_00:677-720 |
| Forsaken Ornstein and Desecrator Smough | Ornstein and Smough | Jareel dead | 15_01:1442-1462 |

The last fight has two second phases, **one per cycle**: Scion Ornstein or Sun-Eater Smough. The Ring of Ephemera drops only if Ornstein dies last (15_01:1576-1632, 1722-1724).

### 2.6 Oolacile: early and late

The first trip through the portal fixes the route for the whole cycle (12_00:605-621).

| Boss | Early (Broken Pendant) | Late (Lordvessel only) | Evidence |
|---|---|---|---|
| Artorias and Sif against Manus | Opening event; ends with Manus at 10%. Gives the Covenant, no Soul of Manus | Never | 12_01:966-1026 |
| Sanctuary Guardian | In the Hippodrome | In its usual arena | 12_01:759-799, 1676 |
| Knight Artorias | Never | Hippodrome. Gives the Covenant | 12_01:802-847 |
| Manus, full fight | Never | Chasm. Gives the Soul of Manus | 12_01:1029-1059 |
| Black Dragon | **Calamitous Kalameet** | **Black Dragon Kalameet** | 12_01:1452-1474 |
| Twilight Vagrant | Needs 5 of the 13 named NPCs dead **[D5]** | Never | 12_01:1108-1174, 1255-1296 |
| Darkroot: Sif, Artorias of the Abyss, the Abyss in Artorias | After the Manus event and the Gravestalkers. Gives Souls of Sif, Artorias and Manus, and the Dark Remnant | Never | 12_00:809-1017 |
| **The Wolf Knight** | Kiln: choose Abandon the Fire with flag 5 set | Never | 18_00:352-384, 552-639 |

- Kalameet needs Gough, who is out of reach until the Hippodrome boss is dead (12_01:778-799, 821-845).
- The 13 NPCs: Oscar, Logan, Griggs, Solaire (not if killed hollow), Laurentius, Crestfallen, Lautrec, Shiva, Patches, Havel, Ciaran, Gough, Artorias (common:443-462). Artorias counts through flag 5. Avoid Ciaran while the pact matters.
- The Wolf Knight's death ends the cycle at once (18_00:374-384). Finish everything else first.

### 2.7 Gwyn, Lord of Sunlight (Velka's pact)

| Step | Requirement | Evidence |
|---|---|---|
| Make the pact | Ride the Cloister crow to Firelink, then pray, with Priscilla, the Fair Lady and Ciaran alive | 10_02:592-626 |
| Keep it | None of those three may die | common:766-790 |
| Punish Nito | Nito dead and the Soul of Artorias given to Ciaran | common:804-816 |
| Punish Seath | He flees to Ash Lake: touch his body, or take the Ring of the Rock if Havel was freed | common:793-801; W:Havel's Quest |
| Punish Jeremiah | You kill him, or loot him beside the Lost Daughter | common:819-835 |
| Fight | Lord of Cinder dead, then the crow in the Kiln. The fight is in the Ornstein and Smough arena; you return to the Kiln | 18_00:232-267; 15_01:1168-1262 |

Each punishment is checked **once**, when it happens. **If the pact is not active at that moment the credit is lost for the cycle** (common:793-835). Attacking the Kiln crow makes it leave (18_00:249-259).

### 2.8 Mutually exclusive in one cycle

| One | Or the other | Reason |
|---|---|---|
| Asylum Tyrant | Stray Demon | Same slot, fixed by how the Asylum Demon dies |
| Calamitous Kalameet, Vagrant, moved Guardian, Darkroot Sif line, Wolf Knight | Knight Artorias, full Manus, Black Dragon Kalameet, original Guardian | Oolacile route is fixed on first entry |
| Nito with Gravedaughter Ciaran | Gwyn, Lord of Sunlight | Her death breaks the pact, and Nito must be punished for it |
| Scion Ornstein | Sun-Eater Smough | Kill order |
| Ornstein last | Smough last | Kill order |
| Seath killed | Seath flees | One fight **[D4]** |
| The Wolf Knight | Link the Fire ending | Either one ends the cycle |

## 3. World-state changes

| Change | Trigger | What it closes or alters | Evidence |
|---|---|---|---|
| **New Londo drained** | Key to the Seal and the lever | Lautrec dies if still in his cell. Flooded-state Hollows are replaced by ghosts, wisps and a gargoyle; Hollows you had not killed leave corpses. Opens the Seance Ring and Four Kings | 16_00:610-618, 814-895 |
| Ingward killed | You kill him | Gives the Key to the Seal early; his shop and later move to Firelink end | common:526; 16_00:338-344 |
| Lautrec frees himself | Quelaag, Iron Golem or Gravestalkers dead, among others | You lose the reward for freeing him | 16_00:584-607; W:Firelink Shrine |
| **Pale Eye Orb returned** | Tomb in Bone Chimney | No more statue witnesses. A free, living Lautrec kills Anastacia | 13_00:530-569; 10_02:642-659, 768-787 |
| Sluiceworks to Outskirts door opened | Worker's Key | Same Lautrec effect | 10_02:642-659 |
| First bell | Either one | Frampt wakes; Firelink hole opens | 10_02:687-702, 810 |
| **Second bell** | Both rung | Nito wakes. The Death Soul theft and both Ciaran encounters are gone. The Nito fight opens | 10_01:1174-1202; 14_00:488-523; 13_01:591-601 |
| Pendant used first | Portal | Early Oolacile, permanently | 12_00:605-621 |
| Portal used without it | Portal | Late Oolacile, permanently | 12_00:605-621 |
| Manus beaten | Either route | On the early route a portal to New Londo opens and the area can be explored | 12_01:898-933 |
| **Gwyndolin killed** | You kill him | Ends the Darkmoon Blades. Nothing goes dark yet **[D6]** | 15_01:861-890 |
| **Dark Anor Londo** | You open Gwynevere's door | See below | 15_01:793-858 |
| Jareel killed | You kill him | Warping, painting and cathedral return; Giant Blacksmith is safe | 15_01:923-982, 1020-1046, 1383-1439 |
| Priscilla, Fair Lady or Ciaran killed | Any cause | Velka's pact ends, or can never start | common:766-790 |
| Lord Souls held: 3, or 2 with flag 5 | Owning them | Jeremiah grows impatient: Ceaseless is lost. Havel goes mad if his cell was not yet opened | 14_01:701-714; 17_00:623-643 |
| Havel freed | His cell, before that count | He kills the Everlasting Dragon: its bonfire goes out, and Path of the Dragon presumably ends | 13_02:209-254 |
| Seath's shard owned | Kill or pick up | Logan goes Hollow once his stock is sold out | 17_00:987-1021 |
| Izalith door opened | Any way | Jeremiah moves into Izalith, so the Cascades fight is gone. Demons appear in Blighttown. Solaire moves on | 14_01:717-735, 2035; 14_00:587 |
| Lava drained | Ceaseless dead | The Tomb gets darker | 14_01:1044-1091; 13_01:408 |
| Spark given to Vamos | You give it | Warping stops; Jeremiah kills Vamos and waits there | 13_00:996-1032; W:Chthonic Spark |
| Malevolence fed to Frampt | You feed it | Frampt dies | 10_02:856 |
| Lordvessel placed with Frampt | You accept | Kaathe no longer responds | 16_00:964 |
| Firelink crow hit to 30% HP | You attack it | The crow leaves for good | 10_02:629-639 |
| Etched Ring pact | Asylum, before the first bonfire | Taking the ring off curses you. With the Quella pact, any death or removal leaves the character in the Abyss for good. **Never use** | common:900-953; 18_01:567-636 |

**Dark Anor Londo closes or changes:**

- Gives the Lordvessel, removes Gwynevere and breaks Princess's Guard (15_01:823-858).
- Siegmeyer dies if he is still stuck by the archers (15_01:587-597).
- The Giant Blacksmith is attacked and can die until Jareel is dead (15_01:1020-1046).
- No warping, no painting, cathedral shut until Jareel is dead (common:690-735; 15_01:772-790, 1383-1439).
- Silver Knights become allies, other enemies change, one chapel chest becomes a Mimic (15_01:713-757).
- Darkwraiths replace the Channelers in the Parish, where Hollows also get stronger. Until Jareel is dead they appear at Firelink and in Sen's too (10_01:1260-1279; 10_02:578; 15_00:706).
- The Asylum's enemies change (18_01:673-687).

## 4. Proposed order

### 4.1 Cycle 1: early Oolacile and Velka's pact

| # | Do | Why here |
|---|---|---|
| 1 | Asylum: let the Stray Demon kill the Asylum Demon in the pit | Only chance at the Tyrant |
| 2 | Taurus, Ravine, Semblance, Parish | Watchtower Key chain |
| 3 | Sen's: Crossbred Dagger, Hawk Ring | Dagger for Seath without killing Priscilla; ring for the sealed door |
| 4 | Butterfly and Bastion, speak to Dusk | Dusk must be freed before the portal works |
| 5 | Sinners' Key from Bone Chimney, free Lautrec. Then Gravestalkers, and the Asylum by crow: Tyrant, trade the Silver Pendant | Lautrec frees himself once the Gravestalkers, Quelaag or the Golem die. The trade gives the Broken Pendant |
| 6 | Capra and the Thrall. Pinwheel, orb from Patches. **Do not return the orb** | Spark, and statue witnesses |
| 7 | Doll, Bane (first visit), Cloister, crow to Firelink, **pray** | The pact must exist before any punishment |
| 8 | Optional: steal the sleeping Nito's soul and escape Ciaran | Before the second bell and before step 10. It counts as one Lord Soul **[D7]** |
| 9 | Early Oolacile: Manus event, Covenant. Then Darkroot: Sif, Artorias, the Abyss | Flag 5 lowers the later limit to two Lord Souls |
| 10 | Return to the Sanctuary and give Ciaran the Soul of Artorias | Nito must fight alone |
| 11 | First bell, Quelaag. Then Ceaseless, then Jeremiah in the Izalith sewers | Ceaseless is lost at the second Lord Soul. His Cascades fight needs you to have **no** Spark, so it is only open if the Thrall in step 6 is put off |
| 12 | Second bell if not rung, then Nito alone | First punishment |
| 13 | Ash Lake: hydra witness, Path of the Dragon | Havel puts the dragon's bonfire out |
| 14 | Kill Bane properly. Cloister exit to Anor Londo with the orb still held | Skips returning the orb |
| 15 | Archives: lose to Seath, free Havel, Thrall if he escaped, butterfly witness, hit Seath with the dagger, Ash Lake | Havel must be freed before the second Lord Soul (see the warning below) |
| 16 | Iron Golem, Ornstein and Smough, Siegmeyer's Anor Londo scene | The dark pair needs the originals dead; Siegmeyer dies at the door |
| 17 | Kill Ingward, drain New Londo, Seance Ring | The peaceful key comes only after the Lordvessel, which is behind this ring |
| 18 | Finish the last statue witness (consume the Soul of Manus) and return the orb, with Lautrec dealt with | Everything that needs the orb is done |
| 19 | Gwyndolin, the door, Jareel | Straight through: no warping until he is dead |
| 20 | Six dark variants, in any order | |
| 21 | Rest of early Oolacile: Guardian, Gough, Kalameet, Vagrant | The Vagrant needs five deaths, best taken when those NPCs are finished |
| 22 | Four Kings, Centipede, Bed of Chaos | |
| 23 | Kiln: Gwyn, Lord of Cinder. Do not touch the fire. Crow to Gwyn, Lord of Sunlight | |
| 24 | Warp to the Cloister and kill Priscilla | Safe only after step 23 |
| 25 | Clear everything left, then Abandon the Fire and beat the Wolf Knight | Ends the cycle |

**Warning on steps 8 to 15.** The theft counts as Nito's flag and flag 5 is set in step 9, so the **next** Lord Soul after Nito triggers both deadlines. Nito first adds nothing new if his soul was stolen. Then Ceaseless, Jeremiah and Havel's cell must all come before Seath.

**Not fitting in cycle 1, even with this order:** see 4.2.

### 4.2 What waits for another cycle

| Content | Reason | Cycle |
|---|---|---|
| Stray Demon | The Tyrant took the slot | 2 |
| Original Sanctuary Guardian, Knight Artorias, full Manus, Black Dragon Kalameet | Late Oolacile. Skip the Broken Pendant and enter with the Lordvessel | 2 |
| Nito with Gravedaughter Ciaran | Would have broken the pact. Automatic in cycle 2, as late Oolacile offers her no soul | 2 |
| Second form of dark Ornstein and Smough | One per cycle | 2 |
| The other Ornstein or Smough soul, the other Gargoyle rune | Kill order | 2 |
| Seath killed in the normal way | He fled in cycle 1 | 2 |
| Link the Fire | The other ending was used | 2 |

**Every boss fits in two cycles.** Knight's Honor needs four, because only the early DLC gives a Soul of Sif (endgame.md).

## 5. Open questions

| # | Question | Checked | Effect |
|---|---|---|---|
| Q1 | Can the Seance Ring or Key to the Seal be had without killing Ingward? | common:526; 16_00:951-962; wiki pages for both, Ingward and Main Progression, which itself suggests killing him. Item lots are not in the scripts | Step 17 |
| Q2 | Heavy gauntlets: worn or carried? | 10_01:584-624, W:Bell Gargoyles. The code comment says carried | Wear them and it works either way |
| Q3 | Does the Broken Pendant stay in the inventory in NG+? If so, late Oolacile in cycle 2 would need a way to avoid it | common:603-608 removes the Silver Pendant, not the Broken one; W:Key Items says most key items go. Needs the item parameters | Could force late Oolacile into cycle 1 |
| Q4 | Seath: does carrying the dagger end the fight, or must it hit him? Does a kill count as punishment? | 17_00:404-438, 1030-1031; W:Seath, W:Havel's Quest, W:Patch Notes | Hit him with the dagger: safe in both |
| Q5 | What is entity 1510194, whose death opens the painting in Dark Anor Londo? | Only use is 15_01:780. The docstring points to Jareel; his ID needs the map data | Use the painting before the door |
| Q6 | Is the Cloister bonfire usable after the Lord of Sunlight fight? | W:Peculiar Doll and W:Chthonic Spark list it; no closing event found in 11_00 or common | Step 24. If not, Priscilla waits for cycle 2 |
| Q7 | Can one cycle give two copies of Gwynevere's Ring? | 12_00 from line 405 swaps it when the Halberd knight dies last; 18_00:261-267 also awards it. Not tested | Item only |
| Q8 | Does the sleeping-Nito theft harm Ciaran's or Velka's quest? | See [D7] | Skip step 8 if caution matters; it is not a boss kill |
| Q9 | Does Jeremiah have a Cloister fight? | W:Demon Firesage says so; 11_00 has no such event | One extra site at most |
| Q10 | Does PTDE 1.5.3 match these scripts? | Script dates and W:Patch Notes only; the shipped event files were not decoded | All script claims |

## 6. Script and wiki disagreements

| # | Topic | Script | Wiki | Use |
|---|---|---|---|---|
| D1 | Gauntlets | Comment says owning one is enough (10_01:584-586) | Main Progression says wear them | Wear |
| D2 | Lordvessel | Only award is behind the door, after Gwyndolin (15_01:853-858) | Given by Gwynevere (Lordvessel), or by beating Ornstein and Smough (Walkthrough) | Script |
| D3 | Domhnall's move | After the Thrall is beaten or escapes (10_02:754) | After both bells | Script |
| D4 | Seath | Holding the Soul of Priscilla, scythe or dagger sets "fled" (17_00:430-437); a kill with that set also counts (1030-1031) | He must be hit; the soul does nothing; a normal kill does not count | Hit him with the dagger |
| D5 | Twilight Vagrant | Five of 13 named NPCs (common:443-462; 12_01:1108-1174) | Five humans, and NPCs do not count | Script |
| D6 | Dark Anor Londo trigger | The door only (15_01:793-817) | Bosses: the door, or intruding in Gwyn's tomb. Walkthrough: killing Gwyndolin or Gwyn | Script |
| D7 | Death Soul theft | Does not touch Ciaran's story flags. Giving her the soul first removes the encounter (13_01:599-601) | Breaks her quest if unfinished, and Velka's if not started | Steal after the pact, before giving the soul; treat as a risk |
| D8 | Gwynevere | Removed the moment the door opens (15_01:793-823) | Still listed with a joinable covenant | Script |
| D9 | Early Oolacile deadline | Works after the Lordvessel if late was never entered (12_00:605-621) | Quest pages: before the Lordvessel or Anor Londo. Patch 1.3.0 agrees with the script | Script |
| D10 | Izalith door | Spark or flame, from inside, or Jeremiah (14_01:939-969) | Bed of Chaos page: Jeremiah opens it. Chthonic Spark page agrees with the script | Script |
| D11 | Killing Ciaran after her quest | Any death flag breaks the pact (common:766-790) | Ciaran's Quest: safe to kill | Do not kill her |
| D12 | Wolf Knight's Sif | At 66% and 33% (18_00:552-639) | Between 50% and 65% | Note only |
| D13 | Artorias joins Sif in Darkroot | Code uses 50%, its comment says 40% (12_00:809-1017) | Not stated | Note only |
| D14 | Gwynevere's Ring | Also swapped at once if the Halberd knight dies last (12_00, from 405) | Only after Gwyn, Lord of Sunlight | Open, Q7 |

## 7. Main differences from vanilla

Compared with `../../dark-souls-prepare-to-die-edition/research/missables.md` and `stages/`: Sen's Forge is open at once, New Londo can be drained before the Lordvessel, the Covenant of Artorias comes from Oolacile and not from Sif, the Archives have no golden fog, warping depends on the Chthonic Spark, and Gwynevere can no longer be left alive with the Lordvessel in hand.
