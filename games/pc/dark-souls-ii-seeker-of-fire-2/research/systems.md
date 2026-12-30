# Systems: what the mod changes for the player (Seeker of Fire 2, 2.1.5 + 2.1.6)

DATA = decoded mod tables compared with the unmodded ones. WEB = `web-research.md`, version in brackets. INFERRED = our reading. "Unchanged, checked" = same bytes; the numbers are in `../../dark-souls-ii-scholar-of-the-first-sin/research/systems.md`. Compare any table with `node tools/cols.mjs <Table>` in `source-notes/`. Unmarked numbers are DATA.

## 1. What shapes a first character

1. **Adaptability can wait.** A new character already rolls with about 12 safe frames, where the base game gives 5 to 8. Points add nothing until far later (section 3).
2. **Rolls and most swings cost about a fifth less stamina**, and stamina returns 14% faster.
3. **Estus grows fast:** 3 drinks at the start, 15 after the fifth shard.
4. **Many bosses have 1.2 to 2.8 times the health** of the base game. Most ordinary enemies are unchanged but pay **half the souls**.
5. **Pyromancy now needs Intelligence and Faith.** Only Fireball and Combustion are free.
6. One spell slot from the start.
7. Normal weapons still need 6 Shards, 6 Large, 6 Chunks and a Slab; armour no longer takes Slabs.

## 2. Stats per level

| Stat | Result |
|---|---|
| Health, stamina, equip load, shown Agility (85 to 120) | **Unchanged, checked** at all 99 levels |
| Level-up prices | Unchanged, checked |
| Attunement slots | **1 slot from level 1** (was 10). Then 13, 16, 20, 25, 30, 40, 50, 60, 75 as before |
| Poise from stats | **0.45 a level, was 0.3 to 30 and less after**: 9 at 19, 18 at 39 (was 10.8), 45 at 99 |
| Roll protection | Floor raised, section 3. With poise and drinking, this is why all 99 rows differ |

- WEB [2.1, author]: soft cap 40 for health, 160 for stamina. DATA: the curves are the base ones, 1,500 health at 40 and 1,700 at 50. "40" is advice, not a changed curve.

### Classes (all new)

| Class | Level | VGR/END/VIT/ATN | STR/DEX | INT/FTH | ADP | Weapon, shield |
|---|---|---|---|---|---|---|
| Warrior | 6 | 8/9/7/6 | 15/5 | 5/3 | 2 | Battle Axe |
| Knight | 7 | 10/10/10/2 | 11/6 | 3/6 | 2 | Broadsword, Silver Eagle Kite Shield |
| Thief (was Bandit) | 3 | 4/8/11/2 | 5/12 | 6/4 | 4 | Rapier, Parrying Dagger |
| Cleric | 5 | 8/5/5/10 | 10/7 | 2/10 | 2 | Morning Star, chime, Heal |
| Sorcerer | 8 | 5/7/4/15 | 5/8 | 12/2 | 3 | Staff, Dagger, Soul Dart |
| Hunter (was Explorer) | 6 | 5/7/6/6 | 12/12 | 4/3 | 4 | Short Bow, Bandit's Knife, Whip |
| Swordsman | 5 | 6/10/5/5 | 10/12 | 3/3 | 4 | Uchigatana |
| Deprived | 1 | 6 in everything | | | | Nothing |

- Gifts: a Lockstone, 5 Black Firebombs, Healing Wares with a Divine Blessing, Southern Ritual Band, Silvercat Ring, Bonfire Ascetic, Everlasting Torch, 5 Human Effigies. **The plain Southern Ritual Band exists only as this gift**; its +1 is found later. The Silvercat Ring costs 6,700 from the cat (was 13,400).

## 3. Agility, rolling, drinking

Agility points = Adaptability x 0.75 + Attunement x 0.25 (WEB, base game). Two columns that are identical in the base game hold the protection values. The mod raises both, slightly differently.

| Agility points | Base frames (WEB) | Mod, column A | Mod, column B |
|---|---|---|---|
| 1 to 4 | 5 to 7 | 12 | 12 |
| 5 to 7 | 8 | **13** | 12 |
| 8 / 12 / 16 / 19 | 9 / 10 / 11 / 12 | 13 | 12 |
| 25 | 13 | 13 | 13 |
| 33 / 53 / 72 / 99 | 14 / 15 / 16 / 17 | same | same |

- Frames are INFERRED: each mod value was matched to the base value with a known frame count. Which column is the roll and which the backstep is unknown.
- This explains the web conflict: the author's "flat 12, then as before from about 22 to 23" [2.1] is column B; the reader's "about 73 up to 20" [2.1] is column A.
- **Advice:** ignore Adaptability for rolling. The next gain is at 33 points (Adaptability 43 with 4 Attunement), which is poor value.

| Drinking speed at points | 1 | 5 | 10 | 16 | 20 | 40 | 99 |
|---|---|---|---|---|---|---|---|
| Base | 0.98 | 0.97 | 0.97 | 1.10 | 1.20 | 1.20 | 1.20 |
| Mod | **0.90** | 0.91 | 0.97 | 1.10 | 1.20 | 1.23 | **1.30** |

- So 16 to 20 points (Adaptability 20 to 25) can still pay off **for drinking**. Optional.

## 4. Stamina

| Action | Base | Mod | Change |
|---|---|---|---|
| Common cost per action | 300 | 252 | -16% |
| Roll (x1.0, now x0.95) | 300 | 239 | **-20%** |
| Second roll in a row (x1.25, now x1.0) | 375 | 252 | -33% |
| Backstep (x0.7, now x0.9) | 210 | 227 | +8% |
| Jump (x1.2, now x0.95) | 360 | 239 | -33% |
| Weapon swings | 1 | 0.8 for most classes; paired and two-handed cut further | -20% |
| Recovery | 519 | 590 | **+14%** |

- Units are the game's own (x10). Names from the public table layout; the multiplication is INFERRED.
- One weapon class pays five times more for a strong attack (0.28 to 1.4). Class not identified.
- Poise returns about four times faster (0.56 to 2.2 a second, INFERRED). WEB [2.0.8] agrees without numbers.

## 5. Estus and dust

| Shards given | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Drinks | **3** | 5 | 8 | 10 | 12 | **15** |

- Six shards exist, five needed (the limit is level 6, was 12). Places: `endgame.md`, section 7. Bone Dust: 5 exist for +5, no spare.
- WEB: drinking is quick and works while walking.
- Lifegems: Melentia has 25 at 300, without limit only after Velstadt (base: always). The cat sells 25 more at 600.

## 6. Load, durability, repair

- Load limits 30, 70, 100 and 120%: unchanged, checked.
- **Durability raised on most of the 268 changed weapons, typically by half.** Most rings gain a little to double. Lower: Ring of Restoration 70 to 25, Ring of Binding 130 to 80, Ring of Blossoming 130 to 80, Delicate String 130 to 40.
- Rings of Life and Soul Protection: durability 500, **repair 1,400 instead of 14,000**.
- WEB [2.0.7, 2.1]: weapon arts that throw something wear the weapon more.

## 7. Upgrades and infusion

| Thing | Status |
|---|---|
| Normal weapon +1 to +10 | Unchanged: 6 / 6 / 6 / 1 Slab, same soul cost |
| Special weapon +1 to +5 | Unchanged: 15 Twinkling or 15 Dragon Bones |
| **Armour's last step** | **3 or 5 Chunks instead of a Slab** (116 cost rows and more; "armour" is INFERRED: no weapon uses them) |
| Dragon Bone to Twinkling | Blade of Old Chaos, Moonlight Greatsword, Drakeblood Greatsword |
| Titanite to Twinkling | Darkdrift, Mastodon Greatsword, Sword of Moonlight |
| Infusion price | Unchanged: 2,000 souls and a stone; removal 1,000 and a Palestone |
| Infused strength | A few reinforcement types changed, no general change. Row meaning not settled |

| Stone | Without limit |
|---|---|
| Titanite Shard | **Chloanne from the start, 1,000**; Lenigrast after the Fallen Giant; McDuff 800 after the Lost Sinner |
| Large Shard | **Chloanne from the start, 2,500** |
| Chunk | Chloanne, 6,000, after the Shrine of Winter opens. Gavlan 5 in the Doors of Pharros |
| Slab | One from Chloanne, 10,000, after the Mirror Knight. **Enemy type 7005 (crystal lizard, INFERRED) always drops one**: 5 in Majula, one or two in most areas |

- Chloanne's rows carry no condition in the shop table. She first stands at the Poison Pool in Harvest Valley.
- **Dull Ember: now a Forest metal chest** near Fallen Fortress Ruins.
- Thresholds unchanged, checked: Lenigrast 8,000, McDuff 14,000, Gilligan 20,000, Melentia 10,000 souls; Carhillion 8 INT, Licia 30 FTH, Cromwell 35 FTH, Straid 3/3.

## 8. Two weapons, parries, requirements

- Power stance: still 1.5 times the requirements (WEB). Every old pairing row is unchanged; two new rows (165, 166) allow more. Their classes are unknown.
- Requirements changed on over 50 items. Lower: Uchigatana 9/12, Fine Iron Katana 10/16, Dagger 2/2, Whip 6/6. **Many shields now ask for Dexterity, Intelligence or Faith too**: King's Shield 20/10/6/9, Havel's Greatshield 35/20/15/15, Rebel's Greatshield 30/25/20/20. Check before planning a shield.
- WEB [2.0.8, 2.1]: more enemies can be parried and several bosses can be riposted.

## 9. Magic

- Few of the 106 old spells are untouched. Direction: fewer slots, **more casts at low Attunement**, often fewer at the top.

| School | Change | Examples (needs, slots, casts from low to high Attunement) |
|---|---|---|
| Sorcery | Top spells ask less | Soul Spear 40, 3 to 6 casts; Crystal Soul Spear 53 to 48, 2 slots to 1; Unleash Magic 58 to 48; Soul Geyser 64 to 50. Soul Spear Barrage rises, 17 to 28 |
| Miracle | Much easier lightning, more heals | Lightning Spear 20, 8 to 12 casts (was 3 to 15); Great Lightning Spear 42 to 28; Sunlight Spear 55 to 42; Heal 5 to 8 casts (3 to 6); Homeward 14; Unveil 10. Heavenly Thunder rises, 17 to 34 |
| Pyromancy | **All but Fireball and Combustion need INT/FTH** | Fire Orb 12/8, Great Fireball 16/12, Flame Weapon 18/10, Iron Flesh 15/10, Warmth 20/16, Chaos Storm 19/16, Great Chaos Fireball 30/16, Forbidden Sun 28/15 |
| Hex | The lesser stat drops by about a third | Dark Orb 12/8, Great Resonant Soul 9/26, Dark Weapon 16/10, Climax 21/47 and 3 slots |

- New spells ask: Soul Dart 8, Emit Shock 12 FTH, Dark Dart 10/8, Soul Beam 42, Lightning Sword 20, Lightning Strike 38, Judgment 44, Black Flame 20/15, Black Serpent 30/18.
- **Hexes that burn souls are cheap now:** Resonant Soul 50 (100), Great Resonant Soul 250 (500), Resonant Flesh and Weapon 200 (2,000), Lifedrain Patch 300 (3,000), Dark Dance 500 (5,000). Climax unchanged.
- WEB: Sunset Staff also casts chime hexes [2.1]; Black Witch's Staff and Chime of Screams also cast pyromancy.

## 10. Rings

- Families were merged: one or two tiers where there were three or four. The rest stay in the tables without a source. Exact effect sizes were not decoded: the effect tables have unnamed columns.

| Now | Was | Where first |
|---|---|---|
| Havel's Ring, +1 (load) | Royal Soldier's Ring | Lost Bastille; Drangleic Castle |
| Ring of Favor (health, stamina, load) | The three dragon rings | Drummond |
| Wolf Ring (poise) | Ring of Giants | Vengarl, 12,000 |
| Old Leo Ring (thrust counters) | Ornstein's ring | Ornstein |
| Steel Protection, Gold and Silver Serpent, Evil Eye, Poisonbite, Bloodbite, Resistance | Two or three tiers | One tier |
| Life, Chloranthy, Quartz, Northern Ritual Band, Blades | Three or four tiers | Plain and +1 |

- New: Ash Knuckle Ring, Ring of Blossoming (limits health loss when hollow and keeps a human look), Ring of Humanity (power for more hollowing). **Ring of Binding also keeps the human look**, and lies in Things Betwixt.
- Silver Serpent Ring: the mod labels it an easy mode (WEB [2.0.4]: effect 1.5x to 3x). Allowed, since it's an ordinary find.
- **Not obtainable: God Ring and Ring of the Operator** (the second is only a leftover name, with no item behind it). **Leaping Dragon Ring: Cheat Room only.**

## 11. Falling

- One value of the fall table goes from 5 to 2; the others (0, 30, 100) stay.
- **CONFLICT:** WEB [2.0.8] says short falls hurt **less**. If the value is a height, falls would hurt from 2 metres. If it is a damage share, it agrees with the changelog. Promise no height in the guide.

## 12. Enemies and bosses

| Measure (first playthrough) | Result |
|---|---|
| Health, 607 enemy types | 438 unchanged. A tenth fall below 0.90, a tenth rise above 1.51 |
| Souls per kill, 453 types | **Median 0.50**; a quarter pay under a third; 113 unchanged |
| Attack table | Nearly every row differs by one byte (254 to 0, meaning unknown). Real changes: 578 attacks with one value up by a median 1.44; 155 with another up 2.5 times. Columns unnamed, so no damage claim |

| Boss | Health before | Now | Intensity 2 | Souls now |
|---|---|---|---|---|
| Fallen Giant | 2,530 | 4,330 | 5,313 | 12,000 |
| Pursuer | 3,110 | 3,810 | 6,464 | 15,000 |
| Moonlight Princess (Heide) | 3,050 | 4,760 | 6,975 | 10,000 |
| Ornstein | 2,880 | **8,180** | 10,944 | 30,000 |
| Flexile Sentry | 3,150 | 3,550 | 6,300 | 12,000 |
| Covetous Demon (now Bastille) | 4,440 | 4,840 | 7,436 | 15,000 |
| Lost Sinner | 3,560 | **7,160** | 9,408 | 32,000 |
| Mytha | 3,570 | 6,870 | 8,283 | 23,000 |
| Prince of Alken (Iron Keep) | new here | 7,510 | 8,508 | 25,000 |
| Old Iron King | 6,070 | 9,070 | 11,319 | 48,000 |
| Chariot | 4,140 | 6,140 | 8,226 | 16,000 |
| Najka | 5,910 | 5,910 | 10,047 | 19,000 |
| Rotten | 7,080 | 8,080 | 9,620 | 36,000 |
| Freja | 4,220 | 4,220 | 6,752 | 42,000 |
| Guardian Drake | 5,270 | **11,251** | 12,222 | 37,000 |
| Dragonriders | 3,670 + 1,470 | 7,670 + 4,670 | 8,872 + 5,872 | 26,000 |
| Mirror Knight | 6,540 | 8,540 | 10,156 | 42,000 |
| Velstadt | 6,290 | 11,177 | 12,813 | 60,000 |
| Vendrick | 11,450 | 11,450 | 12,885 | 100,000 |
| Giant Lord | 5,970 | 5,970 | 7,164 | 40,000 |
| Ancient Dragon | 19,840 | 15,840 | 18,808 | 100,000 |
| Darklurker | 5,770 | 5,770 | 6,924 | 70,000 |
| Smelter Demon (Throne Passage) | new here | 11,858 | 12,964 | 50,000 |
| Nashandra | 8,770 | 12,770 | 14,524 | 75,000 |
| Aldia | - | 10,800 | 12,160 | 75,000 |
| Elana / Sinh | 9,280 / 10,030 | 10,080 / 12,030 | 12,992 / 14,042 | 62,000 / 96,000 |
| Fume Knight / Alonne | 10,100 / 10,140 | 12,800 / 10,140 | 14,140 / 14,196 | 84,000 / 67,000 |
| Aged Smelter Demon | 9,260 | **5,070** | 6,358 | 33,000 |
| Ivory King | 8,040 | 11,140 | 12,056 | 92,000 |

- WEB: bosses moved faster than in the base game; most were slowed in 2.1.
- **Despawning:** WEB (author, 2.0.7): after 12 kills outside the Champions, as before. No table in either version holds the number. One report says Heide's enemies return without end [2.1.5, 2.1.6].

## 13. New Game Plus

- **Early bosses gain less** than in the base game (Fallen Giant +23%, Lost Sinner +31%), since their first-run health is already high. Average over enemies: x1.50, 1.79, 2.09, 2.25, 2.41, 2.57, 2.87 (base 1.57 to 3.00).
- Souls per cycle: unchanged, checked. One damage factor falls from 2.2 to 2.0.
- Nothing needs New Game Plus 2. Reason for a second run: second souls of Alsanna and Nadalia (`endgame.md`, section 6).

## 14. Company of Champions

- Damage table unchanged, checked: the base game's penalties apply.
- Ranks need **3, 5 and 10 Awestones** (10, 25, 50). Vanquisher's Seal at 5.
- No allies, endless enemies, leaving through the cat: base rules (WEB, author agrees for 2.0.7).

## 15. Controls

- WEB: set **Jump to L3** in the game's options, or B may jump instead of roll. Jumping needs no sprint since 2.0.7. An optional file brings the sprint back.
- DATA: movement and jump cost changed. The button layout is a saved option, not a table, so the files can't show the default. Check the menu at the start.
- WEB: accidental jumps from pressing the stick are reported on a Deck. A back button bound to it in Steam Input would help (INFERRED).

## 16. Advice to change from the base handbook

| Page | Base says | Say instead |
|---|---|---|
| 01 Basics | Flask starts with 1, grows to 12; 11 shards | Starts with 3, grows to 15; **5 shards** |
| 01 | Click the stick while running to jump | Set Jump to L3 first; no run needed |
| 01, 03 | Raise Adaptability early; goals 96, 99, 105 | Remove. Weapon first, then health. Optional 20 to 25 for drinking |
| 01 | Ring of Binding from Heide's Tower | In Things Betwixt |
| 01 | Buy Lifegems freely | 25 for most of the game; Estus is the main heal. WEB: effigies are common and heal fully |
| 02 Combat | Lightning suits most bosses, sixteen weak | Rebuild from `source-notes/data/sof/bosses.json` |
| 03 Stats | Class table, Knight for beginners | New table above |
| 03, 06 | First slot at 10 Attunement | A slot at once |
| 03 | Ten Soul Vessels | 12 in the first run. The stat checks stand |
| 04 Bonfires | Two Ascetics; keep them off the great bosses | **The reverse**: five or six in run 1, at the Lost Sinner, Old Iron King, Darklurker (and Freja) |
| 05 Upgrades | Dull Ember in Lost Bastille | Forest |
| 05 | Lenigrast's key from Melentia | On a corpse in Majula |
| 05 | Stones sold late; one or few Slabs | Chloanne sells two kinds at once; many certain Slabs |
| 06 Magic | Pyromancies need no stats | All but two do |
| 06 | 106 spells; medals for Sunlight Spear; four rare souls; Wellager's three | `endgame.md`, section 4 |
| 07 Branches | 17 branches, 20 Lockstones | 17; 17 Lockstones lying about and 10 sold. All places differ |
| 09 Allies | - | Same rules; places moved |
| 10 Covenants, 12 | 30 bell wins, 30 medals | 5 and 8 |
| 10, 11 | 10, 25, 50 Awestones; First Dragon Ring | 3, 5, 10; that ring is gone, rank 3 is a Slab |
| 12 Souls | Trade plan and farms | Replace with sections 5 and 13 of `endgame.md` |
| 12 | Souls of a Giant weaken the king | **Soul of a Monarch**, from Darklurker, the Giant Lord's memory and the three DLC kings |
| 13 Hazards | No damage up to 5 m; Silvercat 13,400 | No promised height; 6,700 |
| 14 Crowns | Two keys open the DLC areas | Those keys have no source; the areas join the main world. Order from `stages.md` |
| 15 Playthroughs | Three | One for all 35 achievements, two for everything |

## 17. Conflicts

| Topic | Versions | Used |
|---|---|---|
| Roll frames | Author 12, a reader 73 on the game's scale, a guess of 13 | Section 3 fits all three |
| Soft caps at 40 | WEB; DATA unchanged curve | DATA |
| Falls | Section 11 | Open |

## 18. Unknown, and what was tried

- Names of several changed columns (player common values, movement, attacks). The public layouts for the attack table were not found.
- Ring effect sizes and infusion damage: effect tables not decoded in either version.
- Which roll column is which; the match rests on the base game's published frames.
- Drinking while walking and effigies healing fully: WEB only.
- Despawn count: no table holds it.
