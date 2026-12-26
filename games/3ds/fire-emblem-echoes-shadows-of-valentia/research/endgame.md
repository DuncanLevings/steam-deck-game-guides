# Endgame: DLC, Act 6 and the strongest state

Scope: US 1.1, Hard + Classic, zero deaths, no Mila's Turnwheel, all paid DLC. The mod switch is not covered here.

How to read this file:

- Stats are Hard values, in the order **HP/Atk/Skl/Spd/Lck/Def/Res**. Weapon Might is not included.
- **[ROM]** `source-notes/decoded/*-rom.txt` or a script in `rom/romfs/Scripts`. **[DLC nn]** content nn in `decoded/dlc.txt` or its script in `dlc/nn`. **[SF page]** Serenes Forest capture. **[FEW page]** Fire Emblem Wiki capture. **[WoD page]** World of Dragon English guide, `raw/wod/fe15_*page*.htm`. It swaps the names of Band of Bandages and Wretches and Riches on its map page; the names here follow the data and Serenes.
- **(inference)** = reasoned from the evidence, not stated by it. **UNSETTLED** = not proven; listed again in section C.

---

# Part A. DLC

## A1. Rules shared by all DLC

| Question | Answer | Evidence |
|---|---|---|
| Where it starts | World map main menu, Connect, Manage DLC, then Play DLC. Not from a Mila Idol, not from the title screen, not a map location | [SF downloadable-content] |
| Earliest | As soon as the world map opens: start of Act 1 for Alm, start of Act 2 for Celica. No level, act or story check was found on any map | [FEW The_Astral_Temple, The_Inner_Sanctum]; [DLC] scripts |
| Whose army | Whichever route is active. After Act 5 the merged army | [SF hints-and-secrets] |
| Retreat | Allowed on the main-army maps. It ends the map without the clear reward | [DLC] event scripts |
| Save | A save menu opens when the item ends | [DLC] event scripts |
| Do deaths count? | Yes on every item that uses the main army (inference: it is the normal sortie). Alm or Celica falling ends the run in a Game Over | [FEW Downloadable_content] |
| Do turns count toward Blitzkrieg? | **Treat as yes.** One guide reports that DLC battles add to the overall turn total, and that a dungeon visit without a battle adds nothing. No script excludes DLC. So a pots-only trip to the Astral Temple or Inner Sanctum is turn-free. Whether they add to the battle count is not stated | [WoD consejos-guerra-relampago-blitzkrieg, trofeos] (play report); [DLC], [ROM] scripts |

Blitzkrieg is judged when the war ends, so DLC played after the Act 5 ending cannot hurt it (inference from [ROM lists-rom] MEDALS and [FEW Act_6_Archanea_Seaway_2]).

## A2. Every item

"Main" = the player's own army, real deaths. "Preset" = fixed guest army.

| No. | Item | Pack | Army | Objective | Repeat | Complete means |
|---|---|---|---|---|---|---|
| 01 | Astral Temple | Fledgling Warriors | Main | Dungeon, two rooms of pots. Leave when done | Yes | Both rooms visited, all pots broken once |
| 03 | Wretches and Riches | Fledgling Warriors | Main | Defeat all. Every enemy runs | Yes | Cleared once |
| 05 | Band of Bandages | Fledgling Warriors | Main | Defeat all. Every enemy runs | Yes | Cleared once |
| 02 | Inner Sanctum | Undaunted Heroes | Main | Dungeon, one floor of gates and pots | Yes | Cleared once and one Star Jacinth made |
| 04 | Wealth Before Health | Undaunted Heroes | Main | 8-turn limit; kill carriers before they escape | Yes | Cleared once |
| 06 | Lords of the Grave | Undaunted Heroes | Main | 10-turn limit, or leave by the marked tile (10,20) | Yes | Cleared once |
| 07-16 | Ten Lost Altars | Lost Altars | Main | No enemies. Change class at the statue | Yes | Overclass used at least once at each altar |
| 17 | Battle of Zofia Harbor | Rise of the Deliverance | Preset | Defeat all | Yes | Prisms 11 and 12, **and** Fernand's Lance |
| 18 | Outpost Rescue | Rise of the Deliverance | Preset | Free three soldiers, then escape | Yes | Supports, **and** Python's Bow |
| 19 | Flight from the Ruins | Rise of the Deliverance | Preset | Escape with both | Yes | Prism 13, supports, Clair's Lance |
| 20 | Siege of Zofia Castle | Rise of the Deliverance | Preset | Hold to the start of turn 10, or defeat all | Yes | Supports, **and** Clive's Lance and Lukas's Shield |
| 22 | Cipher Legends I | Cipher Companions | Main | Defeat all, keep Emma and Randal alive | Yes | Emma and Randal recruited |
| 23 | Cipher Legends II | Cipher Companions | Main | Win over Shade, defeat all, keep Yuzu and Shade alive | Yes | Yuzu and Shade recruited |
| 26 | Starter Deck Bonus | none | none | Only placeholder scripts in the file | - | Nothing to do. UNSETTLED whether it ever gave anything |
| 29-33 | Mila's Bounty 1-5 | Free gifts | none | Open it | No, once per save | All five collected |

Contents 21, 24, 25, 27 and 28 are dummies. Evidence: `dlc/00` content list, [DLC 01-33], [SF downloadable-content_maps].

## A3. Gifts: Mila's Bounty

Each is an event with no battle. A second visit only says the items were already taken. [DLC 29-33], [SF downloadable-content_maps]

| Gift | Items | Use |
|---|---|---|
| 1 | Boots | Permanent Mov +1 |
| 2 | Pitchfork | See A6 |
| 3 | Taurus Shard, Gold Purse (5 Gold Marks) | Growth item; forging |
| 4 | Pitchfork | See A6 |
| 5 | Pitchfork, Talisman | Talisman: permanent Res +3 |

Total: 1 Boots, 3 Pitchforks, 1 Talisman, 1 Taurus Shard, 5 Gold Marks.

**Which route opens the gift matters** until Act 6, because the two inventories are separate and each gift is once per save. [SF hints-and-secrets]

## A4. The two dungeons

### Astral Temple (wiki rating: 1 star)

Two rooms. Room 1 has eight roaming groups, room 2 has four. Every group below comes from the Hard data. [DLC 01]

| Group | Enemies |
|---|---|
| Brigand 1 | Brigands L8, L7, L7 (33-34 HP, Atk 10, Spd 5) |
| Brigand 2 | Brigands L8, L6; Mercenary L5 (29/10/10/12/0/6/1) |
| Brigand 3 | Brigands L3, L7; Archer L5 |
| Brigand 4 | Brigands L12, L11 (39/12/5/7/0/6/1) |
| Cleric 1 | Cleric L10; two Pegasus Knights L5, L4 |
| Cleric 2 | Cleric L11 (Leather Shield); Mage L5 |
| Sage 1 | Sage L3 (34/13/9/8/0/7/9); Mages L5, L4 |
| Sage 2 | Sage L6 (38/15/11/10) |
| Boss 1 | Brigand Boss L15 (45/14/6/8/0/7/1); Archers L7, L6 |
| Boss 2 | Brigand Boss L15; Mercenary L6; Archer L6 |
| Extra | Myrmidon L3 (32/12/12/15); Sniper L2 (31/13/7/6) |

### Inner Sanctum (3 stars)

One floor, nine roaming groups. [DLC 02]

| Group | Enemies |
|---|---|
| Brigands | L24-29 with Devil Axe (52 HP, Atk 17-20 before the axe, Spd 12-15, Def 11-13), with a Sniper L8 (Silver Bow) or Mercenaries L12-13 (Steel Sword) |
| Myrmidons | L7-10 (Shadow Sword, up to 38/16/16/19) |
| Myrmidon + dragon | Myrmidon L10; Dagon L3 (34/19/11/8/0/24/18) |
| Saint | Saint L8; Mercenaries L9-10 |
| Priestess | Priestess L9; Paladin L8 (Silver Lance) |
| Sage | Sage L8; Baron L5 (45/24/8/5/0/20/7, Javelin) |
| Arcanists | L14, L11, L10 |

### Pots

Number of filled pots: Astral Temple 35 type A and 7 type B. Inner Sanctum 32 A, 32 B, 8 C. The same A and B lists serve both dungeons. [DLC 01, 02] `Dungeon_E001`, `Dungeon_E002`; full list in [SF random-items_temple-of-stars].

| Item | A | B | C |
|---|---|---|---|
| Each of the 12 Astral Shards | 0.73% | 1.58% | 2.60% |
| Black Pearl | 0.66% | 1.66% | 2.28% |
| Steel Lance | 3.65% | 5.65% | 0 |
| Dragon Scale, Emperor Shield, silver weapons, Ladyblade, Zweihander, Longbow, Prayer Ring (each) | 0.07% | 0.66% | 1.63% |
| Mage, Speed, Angel and Grimoire Rings, Hexlock Shield, Rapier, Rhomphaia, Saunion, Killer Bow, Radiant Bow, Ilwoon, Devil Axe (each) | 0 | 0.08% | 0.78% |
| Mercurius, Gradivus, Parthia, Astra, Sol, Luna, Dracoshield (each) | 0 | 0 | 0.13% |

Expected per full clear (own arithmetic from the table, first visit):

| Dungeon | Shards of any kind | Black Pearl | One named Regalia or star weapon |
|---|---|---|---|
| Astral Temple | about 4 | 0.35 | 0 |
| Inner Sanctum | about 11 | 0.9 | about 1% each, about 7% for any of the seven |

Drops in a room fall by a third on each re-entry without leaving the dungeon. Leave fully to reset. [SF random-items]

One guide reports that after loading a save the same pots give the same items until at least one battle has been fought. [WoD DLC-Heroes-intrepidos]

### Astral Shards and Star Jacinth

These change **growth rates while held**. They are not stat boosts. They use the equipment slot (inference). [SF weapons_items] agrees with [DLC 01, 02] item data.

| Item | HP | Atk | Skl | Spd | Lck | Def | Res |
|---|---|---|---|---|---|---|---|
| Aquarius | | 15 | 15 | 10 | | | |
| Pisces | 10 | | | | 10 | 10 | 2 |
| Aries | | | | | 40 | | |
| Taurus | 5 | 5 | 5 | 5 | 5 | 5 | 2 |
| Gemini | | 25 | -5 | | | 20 | |
| Cancer | | -10 | | | | 50 | |
| Leo | | 50 | | | | -10 | |
| Virgo | | 10 | 10 | | | -10 | 5 |
| Libra | -10 | 5 | 5 | 40 | 10 | | -2 |
| Scorpio | | 20 | 20 | 10 | -10 | | |
| Sagittarius | -10 | | 40 | 10 | | | |
| Capricorn | 20 | 15 | 5 | -10 | | 10 | |
| **Star Jacinth** | 30 | 30 | 30 | 30 | 30 | 30 | 5 |

**Star Jacinth:** speak to the hermit at the Inner Sanctum entrance with all 12 shards and one Black Pearl. All 13 are used up. Repeatable, so a full party can each have one. [DLC 02] event.

## A5. The four grinding maps

### Wretches and Riches [DLC 03]

- 15-17 enemies on 16 or 17 spots. All flee. They strike back when hit, and attack if their way out is blocked. [WoD DLC-Guerreros-novatos]
- 9-11 are drawn from Mercenary L1, Soldier L1, Archer L3, Arcanist L3, Sniper L1, Knight L1, holding a Silver Purse (20 marks).
- 2 are Sniper L3 or Arcanist L3 with Silver Purse+ (50 marks).
- 4 are Brigands L1. Each has a 1 in 40 chance to be a L9 boss (36/11/4/6/0/5/1) with a sure Silver Purse+.
- The script then randomly keeps, removes or swaps some purses. Exact final odds: UNSETTLED.

### Band of Bandages [DLC 05]

- 9-11 enemies. All flee, on the same terms as above. The Entombed have a small critical chance, so keep fragile units at range. [WoD DLC-Guerreros-novatos]
- A third to a half are Entombed: L5 (29/15/8/7/8/2/6), L3, then L1 or L3.
- The rest are Revenants L1, L4 or L7 (36-43 HP), each with 0.25% for a Rusted Shield (Steel).
- Entombed give very high experience for their level.

### Wealth Before Health [DLC 04]

- Start: Gold Knight L5, Arcanist L14, Sniper L12, two Paladins L12, two Soldiers L12, plus two waves. Each Soldier has a 1 in 20 chance to be a L20 boss with Silver Purse+. The five fighters have a 2 in 3 chance of a Silver Purse.
- At each enemy turn end before turn 8, up to two more waves arrive while fewer than 8 enemies remain.
- A wave is a leader who runs for (28,5) or (6,22), and 2-3 attackers. There are 16 kinds. Leaders are L10-22, for example Baron L15 (52/29/13/8/0/25/7), Gold Knight L14 (52/25/14/19/0/20/7), Sage L16, Arcanist L22, Saint L20.
- **Only later waves carry Gold Marks:**

| Wave | Silver Purse+ (50) | Silver Purse++ (100) | Gold Mark |
|---|---|---|---|
| 1-4 | 81% | 19% | 0 |
| 5-6 | 67% | 24% | 9% |
| 7-8 | 51% | 30% | 19% |

So fast kills matter: they keep the enemy count under 8 and call the later waves. This is the only quick repeatable Gold Mark source ([SF general_faq]).

### Lords of the Grave [DLC 06]

- Only Tomb Lords, and they attack. Start: three L1 (36/27/10/12/7/15/12) and two L3 (41/28/11/13/7/15/12). Mov 5.
- Kills raise a rank. New arrivals gain one level per two kills.
- Up to two arrive each enemy turn end while fewer than 5 are on the field. The cap rises to 6 at 4 kills and 10 at 8 kills. From 12 kills one always comes.
- Later arrivals reach L6 (49/31/12/14/8/16/12) and above.
- Tomb Lords carry a special kill-experience skill. They count as Terrors, so Seraphim works.
- Cracks in the floor turn into walls after units enter or attack from the side and upper rooms: one step per action, three in the upper rooms. Nobody can stop on a crack. Holding the line behind the cracks with ranged attackers is the safe way to train. [WoD DLC-Heroes-intrepidos]
- One unit on the exit tile ends the map, so keep one next to it.

### Strength against the party, and what to hold back

Starting levels at first access ([ROM core-rom] PEOPLE): Alm L1, Lukas L2, Gray L5, Tobin L2, Kliff L1, Faye L1. Celica, Mae, Boey, Genny L1. The verdicts are judgement (inference).

| Item | Against the first party | Unfair shortcut? | Suggestion for the route |
|---|---|---|---|
| Wretches and Riches | Easy. Nothing attacks unless hit or blocked | Yes: endless marks from the first hour, plus easy experience | Hold until the first smith (Act 3) or later |
| Band of Bandages | Easy. Nothing attacks unless hit or blocked | **Yes, the biggest early one.** Fast levels at little risk | Hold until Act 3 or 4, or use only to rescue a unit that fell behind |
| Astral Temple | Hard for L1 units: up to L15 boss, 45 HP | Some: Steel gear, Taurus-type growth items | Fair from about unit level 6-8, or after the first promotions |
| Rise of the Deliverance | Not relevant, preset army | Mild: four light prf-style weapons and supports | Safe at any time. Story reads best after Act 1 |
| Cipher Legends I | L3-7 enemies with six to eight reinforcements | Yes: two promoted units | See A8 for timing |
| Cipher Legends II | L5-7 enemies and Witches | Yes: two promoted units, with Warp-class support | See A8 for timing |
| Inner Sanctum | Impossible early. Devil Axe hits reach Atk 32-35 | Yes, for regalia-tier gear | Act 5 strength or later |
| Wealth Before Health | Impossible early | Yes, endless Gold Marks | Act 5 strength or later |
| Lords of the Grave | Impossible early. Atk 27-31 against 25-30 HP units | Yes, fastest levels in the game | Post-Act 5 loops |
| Mila's Bounty | Free | Boots and 5 Gold Marks are strong early | Collect in Act 3 or later, or take the Boots and save them |

## A6. Overclasses (contents 07-16)

- Each altar is a short two-room dungeon with no enemies.
- **Requirement:** Lv 20 in the final class, then change at that altar's statue. No item and no money. [DLC 07-16] job data, [SF classes_class-change]
- Level cap in an overclass: 20.
- **Cost:** the final class is gone. A Pitchfork takes the unit back to Villager from Lv 1 of the overclass. Conqueror (Alm) and Rigain (Celica) can never go back.
- **Gain:** on change, any stat below the class base is raised to it, plus the higher stat caps below, new skills, and 19 more levels.

Class base and what it adds to the unit's personal stat caps ([DLC] `max` column; [FEW Yasha, Conqueror] confirm these are added to the personal caps):

| Altar | From | Overclass | Base stats | Mov | Cap added: Atk/Skl/Spd/Lck/Def/Res | Special |
|---|---|---|---|---|---|---|
| Destrier | Gold Knight | Skogul | 46/22/10/15/0/16/9 | 10 | 2/1/1/2/2/0 | Mounted |
| Titan | Baron | Spartan | 46/26/8/6/0/22/8 | 4 | 5/0/0/0/5/0 | Halves bow damage; a full-guard skill |
| Skylord | Falcon Knight | Harrier | 38/13/10/14/0/12/14 | 8 | 0/1/1/2/0/2 | Learns Fire; Atk +10 against Terrors; no terrain damage |
| Sorceress | Priestess | Enchantress | 36/14/10/11/0/8/8 | 4 | 3/0/1/2/0/3 | Mire, Death |
| Faerie | Saint | Exemplar | 35/12/9/10/0/6/10 | 5 | 1/0/0/2/0/5 | M Shield, Rest; heals 5 HP to neighbours each turn; no terrain damage |
| Ogre | Dread Fighter | Yasha | 40/18/20/22/0/14/9 | 7 | 1/4/4/0/0/1 | Res +5; halves magic; weaker curses; spreads poison |
| Marksman | Bow Knight | Oliphantier | 43/18/10/10/0/12/7 | 7 | 1/2/1/0/0/0 | Bow range +3 |
| Savant | Sage | Guru | 37/15/11/10/0/9/12 | 4 | 1/2/1/1/0/1 | Stronger Invoke; black magic hit +10% |
| Queen | Princess | Rigain (Celica) | 38/16/12/16/0/10/12 | 4 | 2/2/2/5/2/2 | Learns Aura |
| King | Hero | Conqueror (Alm) | 42/20/17/16/10/10/6 | 5 | 4/3/1/5/2/0 | Bow range +1 |

## A7. Rise of the Deliverance (contents 17-20)

- Fixed army on every map. Losses there cannot touch the save's army (inference: guest records, not the player's units).
- Several battle commands are switched off by script. Code 0 is most likely Retreat (inference: the same code is set in the prologue and at dungeon gates).
- **Each item reward has its own condition and can be earned on a replay.** Each is given once per save.

| Map | Army | Enemies on Hard | Win and lose | Rewards |
|---|---|---|---|---|
| 17 Battle of Zofia Harbor | Clive, Fernand, two Cavaliers, Soldier | 13 at L1-3 plus 5 later. Boss Mercenary L8 (34/10/4/5/0/5/1) waits until turn 5 | Win: all enemies gone. Clive can talk to Slayde; Slayde then walks to (1,15), which calls the reinforcements | Prisms 11 and 12. **Fernand's Lance if all five survive** |
| 18 Outpost Rescue | Lukas, Forsyth, Python | 7 at L1-5 plus up to 6 | Talk to three green soldiers, then escape. Lose if any of the three heroes falls | Lukas-Forsyth and Lukas-Python supports. **Python's Bow if all three soldiers are saved** |
| 19 Flight from the Ruins | Mathilda, Clair | 20: Revenants L5, Bonewalkers L5, Arcanists L3, boss Arcanist L10 (32/16/10/14/0/5/14). Hard adds two Bonewalkers from turn 2 and bigger ambushes. Necrodragon L10 (51/20/4/8/0/16/14) in the upper right | Escape. Lose if either falls | Prism 13. Clair-Mathilda and Mathilda-Fernand conversations. Clair's Lance |
| 20 Siege of Zofia Castle | Clive, Mathilda, Fernand, Clair, Lukas, Forsyth, Python | 15, with waves on turns 4-8 (Hard adds three cavalry on turn 4). Slayde is a Paladin L3 (30/13/6/9/0/9/5) | Win: start of turn 10, or all enemies gone. Some enemies try to break through | Clive-Forsyth and Clive-Python supports. **Clive's Lance and Lukas's Shield if all seven survive** |

| Item | Data |
|---|---|
| Fernand's Lance | Mt 3, Wt 1, Hit 90 |
| Python's Bow | Mt 2, Wt 3, Hit 80, range 2-3 |
| Clair's Lance | Mt 2, Wt 0, Hit 90, Res +5, strong against Terrors |
| Clive's Lance | Mt 5, Wt 2, Hit 80 |
| Lukas's Shield | Def +5, Wt 3 |

The unlocked supports have three ranks (15, 35, 60 points). Bonuses are in [SF support-bonus_dlc]. Points only build after the unlock (inference), so clearing these maps early gives more time to reach rank A.

## A8. Cipher Companions (contents 22 and 23)

Fought with the player's own army (up to 10). Real deaths count.

**Cipher Legends I** (Ram Valley map):

| When | Enemies on Hard |
|---|---|
| Start | 12: Sniper L3, Archers L6, Mages L3-5, Knight L3, Brigands L7 |
| Turn 3 | Boss Paladin L3, three Cavaliers L7 |
| Turn 5 | Three Mages L6, plus two Cavaliers L6 on Hard |
| Turn 6 | Three Cavaliers L6 on Hard |

Lose if Emma or Randal falls. The Archers aim at Randal.

**Cipher Legends II** (Novis Cemetery map):

| When | Enemies on Hard |
|---|---|
| Start | 10: Arcanists L7, Revenants L5 and L7, Bonewalkers L5, Gargoyle L3; plus two Witches L1. Shade is a hostile Saint L3 |
| From turn 3 | Shade summons Witches |
| After she turns | Two squads: Arcanist L7 and two Bonewalkers L5 each |

**Do not kill Shade.** Bring her to about half HP (one guide: 13 or less of 30), then talk to her with Alm, Celica, Emma or Randal. She becomes an ally. Then defeat everything. Lose if Yuzu or Shade falls.

**Recruiting:** answer Yes after the win. They join **only the route that cleared the map**. The other route then sees a different scene and gets nobody. [DLC 22, 23] events. After Act 5 the armies merge, so the choice only matters for Acts 1-5.

| Unit | Class | Base stats | Growths | Weapon | Spells |
|---|---|---|---|---|---|
| Emma | Falcon Knight L1 | 31/11/12/13/13/8/14 | 45/40/40/45/55/40/10 | Trainee's Lance: Mt 2, Hit 100. Solo Triangle Attack, three hits for 5 HP | Recover, Nosferatu, Seraphim |
| Randal | Paladin L5 | 32/13/15/15/3/9/7 | 45/60/50/50/15/35/0 | Wayward Lance: Mt 3, Hit 70, Crit 20. Heaven or Hell, two hits | none |
| Yuzu | Priestess L1 | 26/15/13/16/9/7/9 | 40/55/60/60/35/30/2 | Warrior's Sword: Mt 6, Hit 80, Crit 20. Armor Disruptor | Fire, Sagittae L5; Recover, Nosferatu, Seraphim |
| Shade | Saint L3 | 30/12/11/11/7/8/13 | 45/45/35/40/35/45/4 | none | Nosferatu, Silence, Freeze L5, Rescue L10, Physic, Seraphim L7 |

- Personal caps: 52 HP, 40 in everything else. No strengths and no weaknesses, unlike the main cast.
- Supports: Emma-Randal and Yuzu-Shade have ranks C, B, A. Yuzu and Shade also have a small fixed bonus with Emma and Randal. [SF support-bonus_dlc]
- Each pair has one base conversation and one epilogue entry. [DLC 22, 23]
- **Can they be lost?** They are ordinary units on Classic, so treat a fall as permanent (inference). They carry the hidden "Living Lost" skill, which several main characters share and which appears to change only the farewell scene. UNSETTLED.
- **Timing:** they join promoted, so they outclass an Act 1 party. Early Act 2 to Act 3 is a fair point for either route (inference). For their epilogue entries, recruit them before the final battle.

---

# Part B. Act 6

## B1. How it opens

1. Finish the final battle. Save when asked.
2. Load that clear save. Act 6 begins. [SF general_faq, hints-and-secrets]
3. Both armies and both inventories merge. "Switch" on the world map menu sets Alm or Celica as leader. Only one of the two must be deployed, but **either one falling is a Game Over**. [SF hints-and-secrets], [FEW Act_6_Thabes_Labyrinth, Act_6_Archanea_Seaway_2]
4. Go to **Zofia Harbor**. The foreign trader starts "Faraway Frontiers". Accept it. This opens the sea route. [ROM events-rom] Zofia Harbor, SUB40
5. Sail east through Archanea Seaway 1 to 6 to Furia Harbor.
6. The Thabes Labyrinth lies beyond the harbor.

## B2. What closes, what stays

| Subject | After the Act 5 ending | Evidence |
|---|---|---|
| Locations | **All story locations stay on the map.** The location table keeps an Act 6 flag on every real place, including Duma Temple and the Altar of Duma | [ROM lists-rom] CHAPTERS, `perm` column (inference on the flag's meaning; [FEW Act_6] confirms Duma Temple) |
| Final battle | Can be fought again in Act 6 | [ROM events-rom] Altar of Duma; [FEW Act_6] |
| Traveling merchants | All eight are switched to "used" by the ending. No matter: inventories are merged | [ROM events-rom] ending routine |
| Alessio's quests (A Bargain Bauble, The Merchant of Death) | Closed much earlier, before the Last Bastion | [SF sub-quests] |
| Other open sub-quests | Can still be finished. Some get easier: Rion Shield and Gossamer Hair need no merchant now | [SF sub-quests] |
| Mountain Graveyard and Novis Cemetery enemies | Appear again. They stop after their act and return in Act 6 | [SF sub-quests] |
| Sonya or Deen | The one not chosen in Act 3 is gone for good | [ROM lists-rom] JOIN |
| Recruits missed or lost in Acts 1-5 | Gone (inference). No Act 6 recruit exists | [FEW Act_6] |
| Rare enemies | Dagon and Vestal versions only start in Act 6 | [SF dungeons_rare-enemies] |
| Blitzkrieg, Fire Emblem, Cherisher of Life, Valentia's Conqueror | Decided by the clear itself | [SF medals], [ROM lists-rom] MEDALS |

**The zero-loss rule still holds in Act 6.** The Fire Emblem award is already earned, but a dead unit is lost from the strongest state.

## B3. Seaway maps

Seaways 1, 3 and 5 are only passed through: no fixed enemies in the data, and [WoD mapa-del-mundo] lists them as places not entered. All three battles: defeat all, 1-10 units, on ships. [ROM maps-rom] lines 1-49

### Archanea Seaway 2: 12 enemies

| Enemy | Stats | Note |
|---|---|---|
| Boss Brigand L40 | 52/25/17/20/0/18/4 | Devil Axe, Atk 40. **Kill from range before he touches anyone** |
| Brigands L32 x4 | 52/21/13/16/0/14/3 | One drops Ham, one drops Silver Purse+ |
| Dread Fighter L12 | 45/21/22/24/0/14/6 | Steel Sword |
| Gold Knights L12 x2 | 52/24/13/18/0/19/7 | Arrive first |
| Barons L10 x2 | 51/27/11/7/0/23/7 | Javelin. Use magic |
| Snipers L17 x2 | 49/20/14/12/0/12/2 | Steel Bow |

Everyone advances from turn 1. There is one plank to defend. [FEW Act_6_Archanea_Seaway_2]

### Archanea Seaway 4: 10 enemies plus summons

| Enemy | Stats | Note |
|---|---|---|
| Boss Arcanist L28 | 52/20/17/16/0/17/8 | Does not move, stands on supplies. **Drops a Dragon Scale** |
| Arcanists L22 x4 | 49/17/14/13/0/14/8 | Two start to advance on turn 3 |
| Cantor L17 | 50/20/14/15/0/12/9 | Silver Shield. Only summons |
| Mogalls L12 x2 | 43/20/14/24/0/12/5 | Split. 0.04% Sol each |
| Fiends L17 x2 | 56/30/10/5/0/28/15 | Advance from turn 3. Use Seraphim. 0.2% Luna each |

This is the fourth and last fixed Dragon Scale for the Dracoshield quest. [SF sub-quests]

### Archanea Seaway 6: 12 enemies plus 12

| When | Enemy | Stats | Note |
|---|---|---|---|
| Start | Dagons L7 x3 | 38/20/12/9/0/25/19 | Breath ignores defence. One drops a **Gold Mark**, one a **Dagon Fillet** |
| Start | Mogall L12 | 43/20/14/24/0/12/5 | Splits |
| Start | Gargoyles L24 x3 | 51/18/15/21/0/14/8 | Advance from turn 2 |
| Start | Deathgoyles L13 x5 | 46/21/18/23/0/13/11 | Advance from turn 5 |
| End of turn 2 | Falcon Knight L14, Pegasus Knights L20 x3 | 50/17/14/19/0/15/15; 43/18/14/17/6/12/10 | From the south-east |
| End of turn 3 | Gargoyles L28 x5 | 52/20/17/23/0/15/8 | From the north-west |
| End of turn 4 | White Dragons L9 x3 | 48/28/11/15/0/23/19 | From the south-west. One drops Silver Purse++ |

Reinforcement turns come from the script `アカネイア航路６.cmb`. Archers and Bow Knights are the key units: almost everything flies.

- Two Dagon breaths kill any unit: each is a flat 28, against a 52 HP cap. Shoot from 4 tiles or more, or fight them at 1 tile with high Defence. [WoD 6-3]
- Retreat is allowed here, with no penalty reported. [WoD 6-3]
- Stay until the White Dragons land, or their Silver Purse++ is missed.

## B4. Furia Harbor

- Foreign trader at the entrance: **3 Gold Marks and 500 renown**. Ends "Faraway Frontiers". [ROM events-rom] Furia Harbor
- Pick up: Dagon Fillet, Herring, two Steel Lances (entrance); Steel Shield, Ale (square); Drinking Water (smithy). [ROM world-rom], [FEW Furia_Harbor]. The wiki counts two Steel Lances; Samurai Gamers and [WoD Lugares-Puerto-de-Furia] list one. Check in play.
- It has a smithy and a Mila statue. **Save, change classes and spend Gold Marks here before the labyrinth.**

## B5. Thabes Labyrinth: rules

| Rule | Detail | Evidence |
|---|---|---|
| No saving inside | There is no Mila Idol on any of the ten floors. The Duma-style statues here are only stat springs | [SF labyrinth-of-thabes], [ROM world-rom] |
| Way out | Evacuate at any time from the dungeon menu. A bookmark is only a pause | [SF labyrinth-of-thabes, dungeons] |
| Party | First 10 units in the list | [SF dungeons] |
| Holes | Each floor from B1 to B9 ends in a hole. The game asks before you jump. **One way down** | [ROM] `Dng_迷路_テーベ_*_穴１` |
| Fatigue | +1 per combat or white magic use, +1 or +2 per hit taken. At fatigue equal to max HP, max HP is cut by the unit's tolerance (x0.4 to x0.65) | [SF fatigue], [ROM core-rom] `tol` |
| Why fatigue kills | Dragon breath ignores defence and deals 33-36. A tired 52 HP unit can drop to about 26 HP | own arithmetic |
| Recovery | Food only. There is no idol to clear fatigue | [SF fatigue] |
| Bosses | **No Retreat against the Creation.** The Fire Dragon gate sets the same script code, so expect the same there (inference) | [WoD Calabozo-Laberinto-de-Thabes-Nivel-6-Final]; [ROM] `戦場_テーベ_門番１`, `門番２` |
| B5 gate again | The Fire Dragon must be beaten again on every new trip | [WoD Calabozo-Laberinto-de-Thabes-Nivel-6-Final] |

**Zero-loss plan:** bring high-fatigue food (Ambrosia, Golden Apple and Soma clear 40, Mana Herbs clear 10). Expect a bad battle to cost the whole descent, since the retry point is the save before the entrance. A trip that ends by leaving safely and saving keeps its chests and springs, so a first trip can stop at B4 and bank the Boots.

## B6. Thabes Labyrinth: floor by floor

Chests and springs are one-time (inference from normal dungeon rules). Pots, grass and enemies return each trip. Room names are mine.

| Floor | Rooms in order | Take | Enemies on Hard |
|---|---|---|---|
| **B1** | Entrance, hall, hole | Barrels and pots | Brigands L30-35, one with Devil Axe; Sniper L20, Soldiers L20, Cavalier L20 (Silver Lance), Mercenaries L20 (Silver Sword) |
| **B2** | Landing with crates, junction: hole, or chest | **Silver Sword** | Arcanists L22-30 (one set has Death); Cantor L24 with Bonewalkers L31 or Revenants L41 |
| **B3** | Landing, junction: springs, or hole | **Springs: Skill / Luck, 3 uses.** 15-30 Silver Marks in the grass | Revenants L41-46 with Entombed L21-26; **Bonewalkers L38 (52/32/18/13, Shadow and Brave Swords)**; Gargoyles L35-40 |
| **B4** | Landing with crates and a hidden spring room, junction: chest, or hole | **Springs: Attack / Speed, 3 uses.** 20-40 Silver Marks. **Boots** | Hidden room: Liches L20, Fiends L14-17, Deathgoyles L15 with White Dragons L10-12, Mogalls. Junction: L20 Specters, Brigands L40 (Devil Axe) |
| **B5** | Landing, junction: dead end, or passage to the gate, then hole | **Sage's Shield** | Dread Fighters L10-20, Barons L12, Witches L20, Gold Knights L10. Dead end: Entombed L30-35, half the time. **Gate: see B7** |
| **B6** | Landing with springs, junction: chest, or hole | **Springs: HP / Defence, 3 uses.** 10-20 Silver Marks. **Blessed Bow** | Masks: Villagers L3-7 (82-87 HP, Atk 28-31), Brigands L3, Archer L3 |
| **B7** | Junction: dead end with crates, chest, or hall, then hole | **Gold Purse** (5 Gold Marks) | Masks with Venin weapons; hall: Deimos L4-6 (66/26/19/11/0/26/16) with Liches, Deathgoyles, Mogalls, White Dragons |
| **B8** | Landing, empty passage, hall, hole | Pots and barrels, up to 0.8% Gold Mark each | Masks L4-10 (86-92 HP, Atk 31-35), **each group with a Fire Dragon L8-10** |
| **B9** | Landing, junction: chest, or second junction: chest, or hidden springs, then hole | **Rusted Shield (Dracoshield)**, **Ambrosia**, **Springs: Speed / Resistance, 2 uses**, Gold Mark grass | Deimos L5-13 with Entombed L43 (52/45/30/31), Fiend L33, Liches L35, White Dragons L23. **Spring room: see B7** |
| **B10** | Landing with three crates, then the last hall | **Memory Prism 10, Rusted Ring (Demon Ring)** | **The Creation: see B8** |

Notes:

- Springs read left / right. The uses are **shared** by the two statues. [SF sacred-springs]; the statue codes in [ROM world-rom] agree.
- The Sage's Shield is not optional: lifting it opens the way down. It gives Def +5 and Res +5, and teaches two arts: Pavise (3 HP, halves physical damage) and Earth's Kiss (4 HP, halves magical damage). [ROM] `Dng_迷路_テーベ_Ｂ５_門番１`, [ROM core-rom] SKILLS 895-896
- **Gold Mark farm:** B9 spring grass gives 3 coins on the first visit, 2 on the second, 1 on the third, each 1 in 6 for a Gold Mark. About one Gold Mark per trip. [SF labyrinth-of-thabes], [ROM world-rom]
- **Astra, Sol, Luna:** B9 pots 0.26% each per item. B10 crates 0.06% each per item. [SF random-items], [ROM world-rom]
- Other drop odds: Garuda 0.05% Astra; Balor 0.2% Sol; Guardian 1.25% Luna; Fafnir 0.2% Dracoshield. [SF random-items]

## B7. The two dragon gates

### B5 gate (needed)

| Enemy | Stats | Behaviour |
|---|---|---|
| Fire Dragon L5 (boss) | 50/21/18/11/0/27/19 | Does not move. **Breath deals a flat 33** |
| Dread Fighters L20 x2 | 51/25/26/28/0/16/6 | Brave Sword, Shadow Sword. Come from turn 3 |
| Bow Knight L17, Gold Knight L17 | 52/24/16/13/0/15/6; 52/26/15/20/0/21/8 | Come from turn 4 |
| Barons L20 x2 | 52/32/16/10/0/28/7 | Javelin. Come from turn 2 |
| Cantor L27 | 52/25/18/20/0/16/9 | Mage Ring. Summons only |
| Priestess L18 | 52/21/17/18/0/12/9 | Prayer Ring |

Safe order: bait the Bow Knight and Gold Knight one at a time from the edge. Kill the Barons with magic as they walk in, then the Dread Fighters with ranged hits. Then the Priestess. Take the dragon with everyone above 33 HP, all in one turn. Cantor last. [FEW Act_6_Thabes_Labyrinth]

**This is the readiness test.** If any unit came close to dying, take the shield, Evacuate and train.

### B9 springs (optional, and the second hardest fight)

Three Fire Dragons L14 (51/24/21/12/0/31/21, flat 36), four Dagons L14 (45/23/14/11/0/28/21), two Deimos L9 (67/27/21/13/0/27/17). Dagons come at once. Deimos come from turn 2. Fire Dragons wait until turn 4 unless someone enters their range. [ROM maps-rom] 2236-2244

- Kill all four Dagons in the first two or three turns, then heal, then burst the three dragons together.
- Never leave a unit where two dragons can reach it.
- The wiki says the Fire Dragons move on turn 3; the ROM timer says 4. Plan for turn 3.
- **Skipping it** loses two spring uses and the Gold Mark grass.

## B8. The Creation (Grima), B10

| | |
|---|---|
| Stats | Fell Dragon L24, **185 HP**, 22/22/22, Lck 0, Def 17, Res 15, Mov 2 |
| Expiration | Range 1-5, Hit 70 base, ignores defence. **Flat 36. A unit needs 37 HP to live** |
| Dark Spikes | Hits everyone within 5 tiles for 10-30. Cannot kill; leaves 1 HP. Used when three or more units are in range and Expiration would kill none of them |
| Dragonskin | Halves all damage. So about 370 damage in real terms, plus defence |
| Regeneration | 5 HP a turn |
| Anathema | -20 avoid for your units within three tiles |
| Weak point | Counts as a flier, though the screen does not say so. **Bows get bonus damage** |
| Movement | Holds still until a unit enters its range |
| Win | Defeat the boss. The rest can live |

Evidence: [ROM core-rom] PEOPLE and SKILLS, [ROM maps-rom] 1492-1511, `戦場_テーベ_門番２.cmb`, [FEW Act_6_Thabes_Labyrinth, Dark_Spikes].

**Escort at the start:** Cantor L4, Dread Fighter L4, Deimos L13, Sage L4, Guardian L23, Priestess L4.

**Reinforcements never end.** At every enemy turn end the script counts the escort, leaving out summoned Revenants and Witches:

| Escort left | Result |
|---|---|
| 0-6 | Two random arrivals |
| 7 | One arrival |
| 8 or more | None |
| Turns 5, 10, 15... | A Dagon or Fire Dragon L13 also tries to appear at (12,4), the Creation's first tile. It fails while that tile is occupied |

The pool is 16 types, one per summoning tile:

| Side | Types |
|---|---|
| North-west | Cantor L4 (87/29/29/18/0/17/14), Arcanist L8 (87/28/26/18/0/19/14, Death) |
| North-east | Dread Fighter L4 (87/35/31/29/0/19/12), Villager L13 (94/34/29/26/0/20/13) |
| West | Deimos L13 (69/29/23/15/0/29/18), Titan L23 (62/33/17/8/0/26/10), Garuda L23 (56/25/22/27/0/21/11), Vestal L18 (46/23/19/17/0/14/20) |
| East | Sage L4 (86/28/28/17/0/16/15), Falcon Knight L4 (84/30/26/26/0/17/17), Gold Knight L4 (94/35/27/20/0/22/10), Baron L4 (95/38/27/16/0/24/11) |
| South-west | Guardian L23 (60/36/14/7/0/32/11), Fafnir L23 (67/36/19/19/0/29/18) |
| South-east | Priestess L4 (80/26/25/19/0/15/18), Bow Knight L4 (92/35/29/19/0/17/11) |

A unit standing on a summoning tile stops that arrival. [FEW Act_6_Thabes_Labyrinth]

**Safe ways to win:**

1. **Outside its reach.** Parthia's Trance Shot (range +3) hits from beyond 5 tiles, so the Creation never moves or strikes back. Slow but the safest. The Blessed Bow for it lies on B6. An Oliphantier has the same reach naturally.
2. **One-turn burst.** Hunter's Volley from the Killer Bow, two hits with bonus damage. Warp attackers in and Rescue them out (Faye as a Cleric, or Shade).
3. Keep everyone at 37 HP or more before entering its range. Clear fatigue with food first.
4. Inside its range, do not open with a combat art that costs HP: the cost plus a flat 36 can kill a full 52 HP unit. An art costing 16 HP or more does.

**Rewards:** Memory Prism 10, Rusted Ring (cleans into the **Demon Ring** for 50 Silver Marks), award Thrum of Despair (3000 renown), 1000 renown for the kill before the Hard and Classic multiplier. The Creation can be fought again for renown; the ring is given once. [ROM] `Dng_..._Ｂ１０_門番２.cmb`, [SF renown, labyrinth-of-thabes]

**Demon Ring:** Atk +5, Skl +5, Def -5, Res -5, and it changes how stats grow on level-up. [ROM core-rom]

## B9. Only obtainable in Act 6

| Thing | Where |
|---|---|
| Memory Prism 10 | The Creation |
| Demon Ring | The Creation |
| Sage's Shield | B5 |
| Second Boots | B4 (the first are Mila's Bounty 1) |
| Four spring rooms: 11 shared uses | B3, B4, B6, B9 |
| Fourth fixed Dragon Scale | Seaway 4. The Astral Temple is the DLC alternative |
| Award: Thrum of Despair | The Creation |
| Sub-quest: Faraway Frontiers | Zofia Harbor to Furia Harbor |
| Rare Dagon and Vestal enemies | Seabound Shrine 1, Dragon Shrine, Lost Treescape, Duma Temple 3 |

## B10. Strongest possible party

**Personal caps** (HP is 52 for everyone; Res is 40 for everyone). Order Atk/Skl/Spd/Lck/Def. [ROM core-rom] PEOPLE, [SF maximum-stats]

| Unit | Caps | Unit | Caps | Unit | Caps |
|---|---|---|---|---|---|
| Alm | 41/41/39/39/41 | Tatiana | 42/40/40/37/41 | Kamui | 41/39/41/39/40 |
| Lukas | 40/40/38/40/42 | Zeke | 41/40/41/40/38 | Leon | 39/42/40/40/39 |
| Gray | 42/39/40/40/39 | Mycen | 41/41/39/39/41 | Palla | 41/41/39/39/40 |
| Tobin | 39/42/39/40/40 | Faye | 41/39/40/39/41 | Catria | 40/41/41/39/39 |
| Kliff | 40/39/41/39/41 | Celica | 42/40/40/39/39 | Est | 41/40/39/41/39 |
| Silque | 40/40/39/41/40 | Mae | 42/40/40/40/38 | Atlas | 42/40/39/40/39 |
| Clair | 40/40/41/41/38 | Boey | 40/41/40/39/40 | Jesse | 39/40/40/43/39 |
| Clive | 42/40/39/40/39 | Genny | 41/41/39/40/39 | Sonya | 41/42/39/38/40 |
| Forsyth | 40/39/41/40/40 | Saber | 40/40/40/39/41 | Deen | 41/40/39/38/41 |
| Python | 40/39/42/39/40 | Valbar | 41/40/38/38/42 | Nomah | 42/40/40/39/39 |
| Luthier | 38/43/40/40/39 | Mathilda | 39/40/41/41/39 | Conrad | 37/43/39/39/42 |
| Delthea | 43/38/41/40/37 | | | Four Cipher units | 40 in all |

**Highest totals = personal cap + overclass bonus.** Examples: Alm as Conqueror 45/44/40/44/43. Celica as Rigain 44/42/42/44/41, Res 42. A Baron with Def 42 as Spartan reaches Def 47. No base-game class adds to the caps ([ROM core-rom] JOBS). Equipment goes on top.

**Permanent boosts:**

| Item | Gain | Repeatable source |
|---|---|---|
| Soma | Atk +2 | None found |
| Nethergranate | Skl +2 | None found |
| Pegasus Cheese | Spd +2 | No |
| Nectar | Lck +2 | Limited |
| Fruit of Life | HP +2 | Limited |
| Ambrosia | Def +2 | "A Dazzling Delicacy" repeats, but Duma Moss is scarce (0.26% in B9 pots) |
| Golden Apple | 100 experience | No |
| Talisman | Res +3 | No, one gift |
| Boots | Mov +1 | No, two in all |
| Springs | +1 per use ([WoD fuentes-benditas]) | No |

Evidence: [ROM core-rom] ITEMS `use` column, [SF weapons_items, sub-quests].

**What is realistic (inference):**

- **HP, Atk, Skl, Spd, Lck and Def can all be capped** for any unit with enough levels.
- **Res cannot, in practice.** Personal Res growth is 0-8%, and even a Star Jacinth adds only 5. Do not make "all stats capped" a goal. Use "all but Res".
- **The engine is the Dread Fighter loop.** A Dread Fighter at Lv 10 can return to Villager and keep all stats except movement. It is an intended rule and costs nothing. [SF general_faq]
- Units outside that line need a Pitchfork. There are only three, all DLC. Give them to units who gain most from extra levels.
- Alm and Celica can never loop. They only get their levels up to Lv 20 Hero or Princess, then 20 more as Conqueror or Rigain. Give them the Star Jacinth, the springs and the foods first.
- Hold a Star Jacinth on every level gained during loops. Make it before the serious looping starts.
- Overclass **last**, once the stats are at the personal cap or the loop is finished.
- Fastest levels: Lords of the Grave for strong units, Band of Bandages for weak ones, the Secret Shrine without DLC.

**Done condition to use:** the ten fielded units have HP, Atk, Skl, Spd, Lck and Def at their caps, are in an overclass at Lv 20, know every spell or combat art they use, and carry a five-star weapon.

**Gold Mark needs:** Mercurius and Parthia cost 5 Gold Marks each to evolve from a three-star Blessed weapon; the three stars cost Gold Marks too. The forge table gives **14 in all** for the pair, plus 60 silver (Serenes says 16; the data wins), and Gradivus can be found in Duma Temple. [SF medals], [ROM core-rom] EVO. Everything beyond that comes from Wealth Before Health or B9.

## B11. Records: prisms, sound, theater, epilogue

| Record | Unlock | Evidence |
|---|---|---|
| Memory Prisms, 13 in all | 1-9 in the main story, **10 in Act 6**, **11-13 in DLC 17 and 19** | [SF memory-shards], [DLC 17, 19] |
| Prism viewer | Prisms are viewed with Mila's Turnwheel. **Viewing is not a battle rewind**, so it does not break the owner's rule | [SF memory-shards] |
| Sound Room, 83 tracks | Clear the game | [SF sound-room] |
| Theater | Clear the game | [SF hints-and-secrets], [WoD Desbloqueables-al-acabar] |
| Theater: is every scene listed at once, or only those seen? | UNSETTLED | - |
| Epilogue | One card per living unit after the final battle. A fallen partner gives a different, sadder card | [SF game-script_epilogue] |
| Best epilogues | Nobody dead: the zero-loss run gives them all by default | same |
| Cards missed in one run | Sonya or Deen, whichever was not chosen. Emma, Randal, Yuzu and Shade need to be recruited first | same; [DLC 22, 23] |

The Sound Room can also be opened for one session with a button code on the title screen (Up, Down, Left, Right, Up). It is not needed.

## B12. Awards that usually finish in Act 6

Awards are shared by all save files. Full list: [ROM lists-rom] MEDALS, [SF medals].

| Award | Need | Best place |
|---|---|---|
| Thrum of Despair | Defeat the Creation | B10 |
| Renowned Conqueror | Rank 10: 56,434 renown | Repeat the Creation: 1000, with 200-400 for its rare escorts, times 1.375 |
| Archanea's Regalia | Mercurius, Gradivus and Parthia | Forge two, or Inner Sanctum type C pots |
| Mystery Relics | Astra, Luna and Sol | Inner Sanctum type C pots (0.13% each) beat B9 pots per trip |
| Gold Fiend | Hold 30 Gold Marks at once | Wealth Before Health. Do it before spending |
| Dragonslayer | 300 dragons | B8, B9, the Creation's room |
| Undertaker | 300 undead | Secret Shrine, Novis Cemetery |
| Seasoned Hero, Indomitable Army | 500 and 2000 battles | Comes with looping |
| Unbreakable Bonds | Many base conversations | Revisit villages |
| Gourmand | 30 kinds of food | Eat one of each before Act 6 ends |
| **Wheel of Time** | **Use Mila's Turnwheel in battle** | **Conflicts with the owner's rule.** Decide at the gate: exclude it, or do it once on a throwaway save, since awards are shared |

---

# C. UNSETTLED and conflicts

1. DLC and the turn total: counted, on one guide's play report. Confirm by comparing the totals before and after one DLC map. Whether it adds to the battle count is open.
2. Final purse odds in Wretches and Riches.
3. Whether a Cipher Companion who falls is dead or only retreats. Play as if dead.
4. Starter Deck Bonus: nothing usable in the file.
5. Steel Lances at Furia Harbor: one or two.
6. B9 Fire Dragons: turn 3 (wiki) or turn 4 (ROM timer).
7. Retreat at the B5 gate: assumed off.
8. What the Theater lists at first unlock.
9. Whether clearing the final battle again in Act 6 replays the epilogue. The script calls the same ending routine, so probably yes.
10. How many of the 17 stone tablets in the Thabes data carry their own text. Serenes gives about eight.

# D. 100% checklist: DLC and Act 6

**DLC**

- [ ] Mila's Bounty 1-5 collected
- [ ] Astral Temple: both rooms cleared once
- [ ] Wretches and Riches cleared
- [ ] Band of Bandages cleared
- [ ] Inner Sanctum cleared
- [ ] All 12 Astral Shards and a Black Pearl found; first Star Jacinth made
- [ ] Wealth Before Health cleared
- [ ] Lords of the Grave cleared
- [ ] Skogul, Spartan, Harrier, Enchantress, Exemplar used
- [ ] Yasha, Oliphantier, Guru, Rigain, Conqueror used
- [ ] Battle of Zofia Harbor: Prisms 11 and 12, and Fernand's Lance (all five alive)
- [ ] Outpost Rescue: supports, and Python's Bow (all three soldiers saved)
- [ ] Flight from the Ruins: Prism 13, supports, Clair's Lance
- [ ] Siege of Zofia Castle: supports, Clive's Lance and Lukas's Shield (all seven alive)
- [ ] The DLC supports raised to A
- [ ] Emma and Randal recruited, support A, base conversation seen
- [ ] Yuzu and Shade recruited, support A, base conversation seen
- [ ] Final battle cleared with all four alive, for their epilogues

**Act 6**

- [ ] Clear save loaded, Act 6 open
- [ ] Faraway Frontiers accepted
- [ ] Seaway 2: Ham and Silver Purse+ dropped
- [ ] Seaway 4: Dragon Scale
- [ ] Seaway 6: Gold Mark, Dagon Fillet, Silver Purse++
- [ ] Furia Harbor: trader's 3 Gold Marks, all pickups
- [ ] Every sub-quest left open is finished
- [ ] B2 Silver Sword
- [ ] B3 springs used (3)
- [ ] B4 springs used (3), Boots
- [ ] B5 gate cleared, Sage's Shield
- [ ] B6 springs used (3), Blessed Bow
- [ ] B7 Gold Purse
- [ ] B9 Rusted Shield, Ambrosia, springs used (2)
- [ ] B10 the Creation defeated, Memory Prism 10, Demon Ring cleaned
- [ ] All 13 Memory Prisms viewed
- [ ] Every stone tablet in the labyrinth read (optional). The data places 17; some may repeat
- [ ] Archanea's Regalia, Mystery Relics, Gold Fiend, Dragonslayer, Undertaker
- [ ] Renown rank 10
- [ ] Sound Room and Theater open
- [ ] Ten units at the strongest state in B10, nobody lost
