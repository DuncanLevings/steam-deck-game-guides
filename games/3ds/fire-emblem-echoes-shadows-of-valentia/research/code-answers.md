# Answers read from the game's code

Source: US 1.1 `code.dec.bin` (load address 0x100000) and `decoded/`. Addresses are code addresses. "Proven" means the path was read in the code; nothing here was tested in play.

## 1. Retreat: do kills stay?

**Yes for story and roaming battles on the world map. Confidence: proven in code.**

- Each world-map location keeps up to two squads (location +0x40 and +0x44), each a list with one record per unit. The records are made from the placement file once, when the squad is created (0x40f4a0, 0x40f824, 0x4101c8), not at each battle.
- A battle started by the event command `バトル` with no map name sets bit 0x8 on the game state (0x2db354). The map setup function (`ev::DisposFirst`, 0x332648) then builds its units from the location's squad records (0x3326a8 to 0x3326b4, 0x2fbfe0). Only without that bit does it read the "Enemy" group from the placement file (0x3326e0 on).
- After any battle, 0x1d0d7c runs before the clean-up. Won: the location's squads are deleted (0x40f98c). Not won: 0x40f288 looks for each record's unit in the player, enemy and allied armies (mask 7). **A unit no longer there has its record deleted** (0x40f344 to 0x40f3bc); one still there keeps it. A killed enemy or ally was moved to the free pool at death (0x31e3d4), so it is not found.
- The three endings are now identified: 0x1d06e0 tests loss, win, retreat in that order. Retreat runs 0x1d0c04, which calls the same end function 0x1d0858 that adds the turns. So the turns of a retreat count (DAT-23 no longer inferred).

| Detail | Answer | Confidence |
|---|---|---|
| Roaming squads | Same records, same result | Proven for any battle started from a world-map location |
| Surviving enemies' HP | Full. The record holds no current HP (fields copied at 0x464d08); the rebuilt unit gets HP = maximum (0x355930 to 0x35595c) | Proven |
| Surviving enemies' place | They fill the map's starting tiles again from the first tile, so a survivor may stand somewhere else (0x2fc33c on) | Proven |
| Your army's HP | Set to maximum at every battle's end and start (0x39f9fc, from 0x1d09c4 and 0x1d04d4). Fatigue still lowers that maximum | Proven |
| Allied (green) NPCs | Same squad records: a dead one stays dead, a living one is back at full HP | Proven |
| Experience, items, drops | No reload or restore was found on the retreat path, so they stay. A killed enemy can't drop again | Strongly suggested |
| Dungeon encounters | Not covered. They are built from the encounter tables (0x3329a0) and the group is marked beaten only after a win (0x1d0de8 to 0x1d0e6c), so expect the whole group again | Strongly suggested |
| Battles with a named map | `バトル` with a map name sets bit 0x10 instead (0x2db318) and reads the placement file each time: all enemies return. In `events-rom.txt`: Thieves' Shrine boss (戦場_盗賊のほこら_ボス), ドーマの祭壇, ドーマ神殿_ベルクト戦, ソフィアの門２ | Proven for the build; whether Retreat is switched on there was not checked |
| Enemies placed by a map script (`ev::Dispos` reinforcements) | They have no squad record, so survivors of that kind are not carried over | Proven |

Retreat is offered from turn 3 (0x44d04c).

The records are part of the save file: 0x40f9cc reads each location's squads back through 0x410518, and 0x464a00 on writes the same fields. Saving and reloading after a retreat keeps the result.

Not traced: a green who joins you during the battle, followed by a retreat.

**Player:** in a world-map battle, Retreat from turn 3 is a safe way to keep kills and reset HP on both sides; don't count on it in dungeons or named boss rooms, and never let a green die first.

## 2. Do base conversations expire?

**Yes, in effect. Confidence: proven in code.** A unit offers only its newest available talk, so an unread older one is lost as soon as the next one opens.

- Table: `Data/HubTalk` (95 real rows). Its conditions are unit, act (`章`), join route, a location that must be cleared (`クリア済み`) and a flag. There is no closing act.
- The chooser, 0x3e2284, walks the table from the last row up. It skips rows whose act is later than the current one (0x3e22f4 to 0x3e22fc), wrong unit or route, uncleared location (0x3e2360 to 0x3e237c) or unset flag. It then returns the first match, which is the newest. An earlier row is preferred only if it has exactly the same conditions (0x3e2560 to 0x3e2608); no two rows of one unit do.
- 0x2d9b34 to 0x2d9c24 offers that row only if it is newer than the last one read (unit +0x406).
- So the act change is the usual trigger, but not the only one: clearing a named map can replace a talk inside the same act (Lukas, Gray and Tobin: Southern Zofia 1 replaces talk 1). A talk with no successor stays, including into later acts.
- The Unbreakable Bonds counter goes up on a unit's **last** talk only (0x2d88c0 to 0x2d8a98), so missing earlier ones does not cost the accolade.

**Player:** read every talk in a town or fort before clearing the maps that open new ones and before each act ends.

## 3. Convoy limit

**100 items for each army while the armies are separate, 200 once they are one party. Confidence: proven in code for the sizes; partly suggested for the overflow.**

- Size table at 0x53eea0: 200, 100, 100, read by 0x19621c. The index is the army (1 or 2), or 0 when the joined-armies flag is set (0x4343b4). The flag is set when the final battle is cleared (0x1a5644 to 0x1a565c). The flag is `G_ルート合流済み`; whether code sets it earlier in Act 5 was not settled.
- One item per slot; 0x195eb8 counts the used slots.
- The add function 0x196240 returns 0 and stores nothing when the convoy is full (0x1962a4 to 0x1962ac).
- What the player sees, from the game's messages: a unit whose hands are full picks an item to send to the convoy, or to discard if the convoy is off for that map (0x1e04cc to 0x1e050c). A full convoy opens a "select an item to discard" list (0x390e90). So nothing seems to vanish without a choice, but the call that opens that list was not traced (strongly suggested).
- Peddler: refuses to deliver when the other army's convoy is full (0x391534 to 0x391580).

**Player:** keep each army's convoy well below 100, and clear space before a long dungeon or a peddler delivery.

## 4. Save slots

**Three save slots, plus one separate bookmark. Confidence: proven in code.**

- 0x1702ec gives the number of files for each kind: kind 2 (normal files) 3, kind 4 (bookmark, class `TempFileMenu`) 1. The file menu builds exactly three entries, numbered 0 to 2, for kind 2 and one for kind 4 (0x1f4888 to 0x1f4a34, 0x1f4bac to 0x1f4c50).
- "Bookmark" is its own main-menu entry beside "Continue" (0x2b2924 to 0x2b2958). Its own text says that resuming erases it.
- The same function also knows a kind 3 with 8 files. The menu builder has no case for it, so it looks unused.

**Player:** rotate the three slots, keep one as a fallback, and never count the bookmark as a save.

## 5. Epilogues for units added after the ending

**Yes, for the four DLC companions if they are alive in the roster. Confidence: strongly suggested** (each part was read in the code or data; the full chain was not seen running).

- The Act 6 script for the final battle has its own branch. It fights the battle and on a win runs the same ending routine as Act 5 (`events-rom.txt` lines 4236 to 4241 and 4264 to 4278). That sets the ending flag again; the world-map script runs the ending for act 5 **or later** when it is set (`GMAP.cmb.txt` lines 409 to 420, `events-rom.txt` lines 16 to 45).
- The epilogue list is built fresh from the current roster: own units, reserve and dead (0x2b9fd0, mask 0x19 from 0x3a3c70). It has no check on when a unit joined.
- The text comes from the epilogue table by character (0x19d370). DLC tables are added to it (`Data/Epilogue_`, 0x1d3770 to 0x1d37a8), and DLC 22 and 23 supply entries for Emma, Randal, Yuzu and Shade (`dlc.txt` lines 2917 to 2920 and 3329 to 3332) with their own ending portraits.
- A dead unit gets a death text instead (0x2b9910 to 0x2b9a58).

**Player:** recruiting them before the first ending is simplest; if you missed that, recruit them in Act 6 and win the final battle again.

## 6. Are the ending accolades checked again?

**Yes. Confidence: strongly suggested.** The award routine is proven to have no "first time only" test; that a second win reaches it rests on the script chain in question 5.

- The routine 0x2b00f4 is a step of the closing sequence (table entry 0x52c200). It calls the clear function 0x1a553c, which handles a file already in Act 6 as its own case (0x1a5668 to 0x1a566c), so repeat clears are expected.
- It then tests all awards from the current file: total turns against the limit (0x2b01dc), Classic (0x2b01f4), Hard (0x2b0208), and both plus an empty list of the dead (0x2b0214 to 0x2b0258).
- 0x16872c skips an accolade already owned (0x1687a8 to 0x1687c4), so none is paid twice.
- **No deaths** can be repaired: only the dead list at that moment counts, so revive the fallen and win again.
- **Turn limit** cannot: the total only goes up (0x1a4eb0) and Act 6 turns are added. If it was missed, a second win misses it too.
- **Difficulty** is read from the file, so winning again on the same settings changes nothing.

**Player:** have the total at 500 or less and nobody dead at the first ending; only the deaths can be put right afterwards.

## 7. Where Retreat is switched off

`ev::ChapterSetInvalid(5, 1)` in a map script; code 5 is named "retreat disabled" in the program's flag table (0x5bfd54). Prologue, Celica's Zofia Castle (ソフィアの門２), Fear Mountain Shrine statue battle (戦場_恐山のほこら_像), Berkut in Duma Temple, the final battle, the three royal vault battles, the Creation (戦場_テーベ_門番２). **Not** switched off: the Thieves' Shrine boss, the Thabes B5 gate.

## 8. Enemy levels stop at the class level cap (changes many mod numbers)

**An enemy placed above its class's level cap is created at the cap: the level shown and the growth both stop there. Confidence: proven in code, supported by the mod's own data. Not seen in play.**

**The code, in order**

1. **Unit builder 0x355834.** Input is the placement entry. Its callers include the map placement (0x332780), world-map squads (0x2fc478, 0x2fc5ec) and the squad code (0x40f428, 0x464c90). So the cap applies when a map enemy is created.
2. **Wanted level, 0x42df34:** placed level, or the person's own level if that is 0, plus entry byte +8 on difficulty 1 (Hard) or +9 on difficulty 2. The builder adds the variable `配置レベル差` (index 0x1d of table 0x5bfd54, read at 0x355874). No event or map script in `decoded/` mentions it; it is taken as 0.
3. **0x355ea8** starts the unit at the **person's own level** (person +0x1d) and base stats.
4. **0x356204 to 0x356228:** `r0 = min(wanted level, class +0x18)`, then `gained = r0 - own level`. Class +0x18 is the field 限界LV, `maxLv` in `fe15.cjs`. The class is the one the unit has on the map.
5. **0x356230** adds `gained` level-ups: level += gained (0x356258 to 0x356260), each stat += growth × gained / 100, rounded to nearest, half up. `gained` of 0 or less does nothing.

So growth is added for **min(level, cap) - own level**, never for the full level. A person whose own level is above the cap would keep it, but no enemy is like that in either version. Stat maximums are a separate, later limit.

0x355ea8 also has a branch for a unit placed in a promoted class of its person's class. No enemy (team 1) on a real map uses it.

**The caps**

| Classes | Original | Mod |
|---|---|---|
| All human classes, unpromoted **and** promoted: Villager, Cavalier, Paladin, Gold Knight, Soldier, Knight, Baron, Mercenary, Myrmidon, Dread Fighter, Archer, Sniper, Bow Knight, Fighter, Hero, Mage, Sage, Pegasus and Falcon Knight, Cleric, Saint, Priestess, Princess | 20 | 20 |
| Boy, Girl, the amiibo Lords and Tactician | 20 | 20 |
| **Fiend** | **20** | **99** |
| Brigand, Arcanist, Cantor, Witch | 99 | 99 |
| Undead, Gargoyles, Mogall, dragons, Titan, Garuda, Guardian, Vestal, Fafnir, Dagon, Balor, Deimos | 99 | 99 |
| Fell God, Mila's Servant, Duma's Apostle, Fell Dragon | 99 | 99 |

There is no separate cap for bosses: a boss has the cap of his class. Read `maxLv` per class, not from this table.

**The original game** uses the same code, but only one enemy is above its cap: the Fiend placed at 33 in 戦場_汎用配置４. It is really level 20.

**The mod** has 339 enemies above the cap on 31 maps: 312 of human classes (cap 20) and 27 monsters placed at 100 to 103 (cap 99, nearly no change). All are in `source-notes/decoded/level-cap-mod.txt`, old value to real value.

**Fix:** in `tools/maps.cjs`, after `lv` is worked out: `lv = Math.max(p.lv||1, Math.min(lv, j.maxLv))`. Not applied by me.

**Evidence outside the code**

- **The mod's author raised the Fiend's cap from 20 to 99** (`moddiff.txt` line 12) and places Fiends at 29 to 32 on ordinary maps. That change would do nothing for enemies without the cap. The mod has no code patch, so the cap holds there too.
- **The original's placements respect it.** Monster classes go up to level 46. Of the human classes and Fiend only that one Fiend is placed above 20.
- **The wiki can't test it.** 769 of 809 enemies match, and **the 40 mismatches do not come from the cap**: no human-class enemy above level 20 is among those listed in `cmp-wiki.txt` (it prints up to 8 a page). They are mostly summons, plus small HP or Attack differences and pages matched to another map. Monsters above level 20 match, which confirms the growth formula past 20 for cap 99 only.

**How sure:** the code path has one reading, the field name fits and the mod's change points the same way. What is missing is one look at the screen.

**Player, the test:** Slayde in the mod's first battle. **Level 20, Attack stat 25, Defence 21** confirms it. Level 40, 40 and 36 would refute it. HP is 52 either way.

| Mod enemy | Listed HP/Str/Skl/Spd/Lck/Def/Res | Real, level 20 |
|---|---|---|
| Slayde, prologue (placed 40) | 52/40/33/36/33/36/26 | 52/25/18/21/18/21/15 |
| Blake (31) | 52/33/38/39/33/31/29 | 52/26/28/29/24/25/24 |
| Nuibaba's Dread Fighters (24) | 52/39/42/42/38/39/40 | 52/39/42/42/34/34/35 |
| Nuibaba's Bow Knights (24) | 52/40/42/29/35/31/22 | 52/37/42/25/31/27/19 |
| Hades (25) | 52/42/40/39/38/40/38 | 52/42/39/36/35/39/34 |

## 9. Prologue battle with the mod

**It can be won, about 19 times in 20, if Mycen fights from a grave. Confidence: stats and rules proven (section 8 included); the win rate is from a simulation of 40,000 runs, not from play.**

- **No other way out.** The map script (プロローグ) has no win rule of its own, so it is a rout (0x338cf0). No enemy leaves by script; `SID_撤退演出` on Slayde is only his exit animation at 0 HP. Losing Alm or Celica loses (0x338e24 to 0x338e98), losing Mycen alone does not. **Retreat is off** (code 5), experience too.
- The mod changes stats and placement here, not the script and not the terrain.
- Mycen is placed at level 7: about 49/27/13/15/8/22/6, move 9.

| Fight | Damage | Notes |
|---|---|---|
| Slayde to Mycen | 3, twice | Hit 93%, on a grave 33%. Critical about 14%, for 9 |
| Mycen to Slayde | 6, once | Hit 82%, Slayde has 52 HP |
| Mycen to Soldier / Cavalier | 13 / 17, twice | 4 / 3 hits needed |
| Those four to Mycen | 1 a hit | They target only Mycen |

- A grave gives 60 avoid and costs a rider 1 step. The nearest is at 18,7. Mycen starts at 17,10 and reaches it on turn 1.
- Simulated: on the grave 96.4% wins in about 8 turns, in the open 1.4%. If Slayde really were level 40, 0% either way.
- Slayde moves from turn 3, 8 tiles, and attacks anyone in reach.

**Player:** Mycen on the grave from turn 1 to the end, the children in the far southwest, more than 9 tiles from Slayde.

## 10. First save, and adding the mod after the prologue

**The save menu opens right after the won battle. Confidence: proven in the event data** (`events-rom.txt` line 1326 on: `GS_セーブメニュー` is the first command after `バトル | プロローグ`).

**Adding the mod at that save should be clean. Confidence: strongly suggested.**

- Act 1's squads are made when the chapter is set (`章セット | ラムの村 | 1 | 1`), after that save: 0x352d4c deletes and recreates every location's squads through 0x40f4a0 (0x352e64).
- Records hold person and level. Stats are worked out from the files when a battle starts.
- A later save already holds Act 1's levels, so those map battles would stay easy until Act 2.

**Player:** only a fallback, as the battle can be won.

## 11. Is broken grass remembered?

**Only for the current visit. Leaving to the world map resets it, no turns needed. Confidence: the thinning is proven in code, the reset strongly suggested.**

- Each entry to a room raises a temporary counter, `入場回数_<room>` (0x18abb0, 0x3ed8a4). The placement 0x16a140 multiplies the number of objects by a factor from table 0x52bec0: first entry 100%, second 75%, third 37.5%, from the fourth 16.5%, rounded down. Objects with flag 0x20 are exempt.
- 0x1da8b4 clears all variables of that kind. It is called at 0x1a52b4, on the way between locations (0x1a9008, 0x1a9550).
- Contents are drawn new each time. First area of Seabound Shrine: 16 to 24 tufts at 16.7% coral, so 3 to 4 a visit, plus barrels and pots at 11.8%.

**Player:** too little coral? Leave to the world map and come straight back in.

## 12. Do enemies pay HP for spells?

**Yes, Nuibaba pays 7 HP for every cast. Confidence: proven in code.**

- The cost functions 0x3365e8 and 0x44f644 read the spell's cost and make one exception, the skill `SID_魔法ＨＰ消費無し`. They never ask which army the unit is in. Holders in both versions: Jedah, Gharn, Rinea, and Marla and Hestia in Act 5. **Not Nuibaba.**
- Checked before each strike (0x30cd74 to 0x30cdbc): if the cost is equal to or above the current HP, the strike does not happen. At 7 HP or less she can't cast, a second cast needs more than 7 HP again, and casting never brings her to 0.
- She gets back 5 from the tile and 5 from the Mage Ring at the start of her turn.
- Not found: whether the AI stops casting earlier, at low HP. Its movement code calls the cost function (0x3d7de8, 0x3dbc54), but no such choice was tied to it.

**Player:** wearing her out works.

## 13. Duma's healing

**A skill of his class. It heals 40 if he starts his turn below 20 HP, otherwise 5. Confidence: proven in code.**

- Fell God has `SID_自動回復大` (Regeneration). 0x320848 to 0x320854: current HP of 20 or more gives 5, less gives 40. The forecast code agrees (0x44bb48 to 0x44bb54).
- Mila's Ring, worn in the mod, adds 5: 10 a turn, or 45 below 20 HP.
- **52 HP is a different rule:** `SID_邪神` (0x30ca1c), from there only Falchion and Nosferatu work. The two written guides seem to have mixed the two.

**Player:** when your turn ends he has 20 HP or more, or he is dead.

## 14. How enemies choose target, path and tile

Source: `GameData/AIData` (each AI name is a short list of commands), dispatchers 0x3d9134 and 0x3d953c.

- **Attack comes before walking.** `AI_AT_Person PID_アルム` lists: attack Alm, else attack anyone, else heal. The `AI_MV` list is for when there was nothing to attack. **Strongly suggested.**
- `AI_MV_NearestEnemy` (0x3dc578) picks the unit with the shortest walk, ties by chance, and has no preference for Alm. **Strongly suggested.**
- So the mod's Duma walks at whoever is nearest and strikes Alm once he can reach him. The original Duma has no favourite (`AI_AT_AttackSummon`); the script gives him the walking order once he is hurt. He moves 3 on Hard, so his beam then reaches 8 tiles.
- **Next tile or distance?** The tile search 0x3d98ec scores each free tile in range: 16 points if the target can't strike back from there, 0 to 15 for terrain, then the shortest walk, then chance (0x3d9cf4 to 0x3d9d5c). **The scoring is proven.**
- So a boss with range 1 to x prefers distance against a sword and steps back if a tile is free. **Alm with Falchion will rarely strike back at Duma. Strongly suggested.**
- The original Duma does step forward to attack before he is hurt, if somebody is in reach (section 18; wiki: "only moves to attack units in range").

## 15. Jamil at Duma Gate, Jedah's speed

**Jamil never leaves his place. Confidence: proven from data and seen in play (wiki: Immobile).** His unit flag 0x20 means "can't move at all", in both versions. An earlier reading looked only at his walking order and was wrong. See section 18.

**Jedah's attack speed is his Speed minus the weights; Death weighs 9. Confidence: data and rule proven.**

| Jedah | Speed | Weights | Attack speed | Strikes 15 attack speed twice? |
|---|---|---|---|---|
| Original, last altar | 19 | 9, ring 0 | 10 | No, only 9 or less |
| Mod, last altar, Death | 40 | 9, ring 0 | 31 | **Yes**, 30 or less |
| Mod, last altar, Apocalypse | 40 | 15 | 25 | **Yes**, 24 or less |
| Mod, Swamps, Death | 40 | 9, Dracoshield 10 | 21 | **Yes**, 20 or less |

The unit's own weapon and item weights lower its 15 as well.

## 16. Does Encloser hold bosses?

**Yes, unless the target has the skill Nullify Ailments. Berkut, Slayde, Rudolf, Xaizor and Nuibaba's Dread Fighters don't. Confidence: proven in code, not seen in play.** A hit sets the stunned state (0x30d6dc, 0x2fec98), movement is then 0 (0x44f934), and it ends with the enemy's own phase (0x337b40, 0x354674). Only Nullify Ailments blocks it (0x30d548).

- The hit sets the state `SID_被足止め` (Stunned: can't move, evasion −30). It stops moving, not attacking: whoever stands in weapon reach is still struck.
- The program knows one general protection, `SID_状態異常無効` ("Prevents ailments like poison and stun", tested in 0x2f0e14). Holders in the data: the classes Fell God, Mila's Servant, Duma's Apostle and Fell Dragon, and Jedah. With the mod also Dagon and Fire Dragon.
- No other exception for bosses was found where the state is used (0x2f3c20, 0x2febac, 0x30bbdc, 0x353414, 0x44f8a4). Not every caller was traced, and it hasn't been seen in play.

**Player:** works on every leader where the guide uses it, if the arrow hits.

## 17. Does the mod's boss skill make Duma hit 20% harder?

**No. Confidence: strongly suggested.**

- The mod changes three fields of the skill `SID_神` (God) from 100 to 120: 物理ダメージ率, 魔法ダメージ率 and 物間接ダメージ率 (offsets 0x16 to 0x18). In every other skill these fields are about damage **taken** by the holder: 50 in "Halves damage taken" (`SID_邪竜の鱗`) and in the skills that halve physical or magical damage.
- The code applies them for skills it looks up by name (0x30bb54, 0x30bd3c, 0x30bd50, 0x30bdfc). `SID_神` is never looked up, so at most Duma takes a little more damage.

## 18. Which enemies can't move?

**Unit flag 0x20 = rooted. Confidence: proven from data and seen in play.** Every non-summoner that has it in the original is called immobile on the wiki's battle pages where that map has one: Berkut and Rinea (Duma Temple), Gharn and Jedah (last battle), Jamil, Nuibaba, one Arcanist each at the Temple of Mila, Dolth Keep, Archanea Seaway 4 and Duma Tower. List: `source-notes/tools/rooted.cjs`.

- An enemy **without** this flag and without a walking order (`AI_MV_Null`) only moves to attack somebody in reach: Move + weapon range. Examples: Slayde, Magnus, Marla, and Duma in the original.
- `AI_AT_SummonOnly` never attacks.
- The mod removes the flag from Nuibaba and from the Arcanist at the Temple of Mila.
