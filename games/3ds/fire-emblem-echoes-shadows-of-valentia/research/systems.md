# Systems

US 1.1, Hard and Classic, with the paid DLC. How the game works, checked against its own files. `rates.md` holds the grinding numbers.

**How each fact was checked**

| Mark | Meaning |
|---|---|
| [data] | Read from a decoded game table |
| [code] | Read from the program (address given where useful) |
| [2 src] | Two independent written sources agree |
| [1 src] | One written source only |
| **UNSETTLED** | Could not be confirmed. Listed again at the end |

Sources: Serenes Forest captures (SF), Fire Emblem Wiki captures (FEW), Fire Emblem Wars of Dragons captures (WOD). Evidence IDs DAT-xx are in `data.md`.

Stat order everywhere: HP, ATK, SKL, SPD, LCK, DEF, RES, MOV.

---

## 1. Combat

### Attack and damage [code]

- Attack = ATK + Might. Might comes from the weapon or the spell.
- Damage = attack - DEF for physical, or attack - RES for magic. The lowest hit is 1, the highest 120.
- **Effective weapon: Might counts three times.** Only Might is tripled, not ATK. Forging an effective weapon is therefore worth three points per star of Might.
- An effective combat art also triples the art's own Might bonus.
- Banish (Falcon Knight class skill) adds 10 attack against Terrors.
- A critical hit deals triple damage. It is applied after DEF or RES.
- **There is no weapon triangle and there are no weapon ranks.** [2 src: SF, WOD]
- Bows can attack at range 1.

### Attack speed and doubling [code]

- Attack speed = SPD - weapon weight - weight of the held item. It can't fall below 0. ATK does not offset weight.
- **You strike twice when your attack speed is higher than the foe's by 1 or more.** WOD reports that one language version says 5; that is wrong.
- Shields have weight, so a shield can cost you a double. Compare before equipping.
- Combat arts strike once, even if you are faster. Exceptions: Double Lion, Hunter's Volley and Flamberge strike twice, and Astral Blade strikes five times at half damage.

### Hit and avoid [code]

| | Physical (weapons and bows) | Magic |
|---|---|---|
| Hit | Weapon hit + SKL | The spell's own hit. **SKL adds nothing** |
| Avoid | Attack speed + terrain avoid | (SPD + LCK) / 2. **No terrain, weight does not matter** |

Skills, supports and combat arts add to both. The result is held between 0 and 100. WOD subtracts the caster's (SKL + LCK) / 2 from magic avoid. The code path read here does not, so this file follows the code.

**Terrain and bows.** Bows are physical, so the foe's full terrain bonus counts. No special bow rule exists in the code. Against a foe on a forest or a grave, use magic.

### Critical hits [code]

- Critical = (SKL + LCK) / 2 + weapon critical + skills + art.
- The foe's dodge = LCK / 2 + supports. A unit with 0 LCK is easy to crit and is in danger from crits.
- **Zero-death habit:** the forecast shows the enemy's critical chance. Any number above 0 means triple damage is possible. Plan HP for it.

### Magic costs HP [data, code]

A spell can't be cast if its cost would bring you to 0. The second strike needs HP above twice the cost. HP is paid each cast, hit or miss.

| Attack spell | HP | Mt | Wt | Hit | Crit | Range | | Support spell | HP | Effect |
|---|---|---|---|---|---|---|---|---|---|---|
| Fire | 1 | 3 | 3 | 80 | 0 | 1-2 | | Recover | 1 | Heal, adjacent |
| Thunder | 2 | 4 | 5 | 70 | 0 | 1-3 | | Physic | 3 | Heal at range |
| Excalibur | 3 | 5 | 1 | 95 | 20 | 1-2 | | Fortify | 12 | Heal all in range |
| Seraphim | 4 | 7 | 4 | 90 | 0 | 1-2 | | Warp | 8 | Move an adjacent ally up to ATK / 2 tiles |
| Aura | 6 | 12 | 8 | 80 | 0 | 1-2 | | Rewarp | 5 | Move the caster next to an ally |
| Sagittae | 8 | 16 | 11 | 70 | 0 | 1-3 | | Rescue | 6 | Pull an ally to you |
| Ragnarok | 10 | 20 | 14 | 95 | 0 | 1-2 | | Anew | 24 | An ally acts again |
| Nosferatu | 0 | 0 | 2 | 60 | 0 | 1-2 | | Silence | 10 | Foe can't cast for a turn, 70 hit |
| Miasma | 1 | 3 | 3 | 80 | 0 | 1-2 | | Freeze | 11 | Foe can't move for a turn, 70 hit |
| Mire | 2 | 10 | 6 | 70 | 0 | 1-3 | | Entrap | 12 | Pull a foe to you, 70 hit |
| Death | 5 | 14 | 9 | 70 | 0 | 1-3 | | Expel | 14 | Destroys some Terrors in range, 65 hit |
| Medusa | 7 | 0 | 11 | 70 | 0 | 1-5 | | Invoke | 12 | Summons illusory soldiers, 8 at most |

- Seraphim is effective against Terrors. Nosferatu heals the caster by the damage dealt.
- **Medusa leaves you at 1 HP, or kills you if you are already at 1 HP.** Heal at once.
- Spells are learned by level. See Appendix C.

### Status and self-damage

- Poison: 10 HP a turn, and it can't kill. [1 src: WOD] Weapons with "Venin" in the name cause it.
- Cursed weapons (Shadow Sword, Devil Axe) can hurt the wielder. Chance = 21 - LCK percent. [1 src: WOD, **UNSETTLED**] Enemies are immune. [1 src: WOD]

---

## 2. Terrain [data]

| Tile | Avoid | Also |
|---|---|---|
| Grave | 60 | Best cover in the game |
| Forest, woods | 40 | |
| Supplies, fort, orange tree | 40 | Heals 5 HP a turn |
| Mountain, bluff, thicket, pillar, coral, bulwark, sigil | 30 | |
| Tile, broken bridge | 20 | |
| Ruin | -20 | Avoid standing here |
| Lava, swamp | - | Costs 5 HP a turn |

- Terrain never adds DEF. Fliers don't get terrain avoid. [code: flagged classes]
- Magic ignores terrain. [code, and the game's own tutorial text]
- Wounded enemies walk to healing tiles. Occupy the tile to stop it. [1 src: WOD]
- Desert is the big slowdown. Riders pay 5 movement a tile, most foot units 2 or 3, mages 2, fliers 1. [1 src: WOD terrain table]

---

## 3. Combat arts

- An art belongs to the item. A character learns it by fighting with that item, and must hold such an item to use it. [2 src: SF, WOD]
- **It takes a fixed number of combats.** Each combat adds exactly 1 point to every unlearned art of the held item at once. One counterattack counts the same as an attack, and doubling does not count twice. [code 303fac, 354d90; need in data]
- Example, Iron Sword: Wrath Strike after 10 combats, Windsweep after 25 in total.
- **Progress is stored per art, not per item.** Swap started on a Leather Shield continues on a Fugue Shield. [code 354e18]
- Learned arts are never lost. Another character starts from zero. [2 src]
- Arts cost HP on use, and only when you start the attack. Shield arts are stances taken instead of acting.
- Appendix A lists all of them.

Worth learning early: Swap (5), Subdue (5), Shove (10), Wrath Strike (10), Curved Shot (15), Tempest Lance (20), Hunter's Volley (20). **Scendscale needs 50 combats** with the Royal Sword or Falchion. **Ragnarok Omega needs 25** with Beloved Zofia. Both ultimate arts have an accolade.

---

## 4. Experience

### Kill experience [code 450b34]

1. E = the foe's value x (foe level + 9) / 10, no more than 255. A weak foe is 20 to 40, a promoted one 80 to 200.
2. Multiply by the class factor P of **your** unit.
3. Multiply by your level factor: 10 at levels 1-2, then 9, 8, 7, 6, 5, 4, 3 for levels 3 to 9, and **2 from level 10**.
4. Divide by 100, then multiply by 1.2. The result is between 1 and 100.

| P | Classes |
|---|---|
| 10 | Villager |
| 8 | Soldier, Cleric |
| 7 | Mercenary, Archer |
| 6 | Cavalier, Pegasus Knight, Mage (women) |
| 5 | Knight, Mage (men), Fighter (Alm), Priestess (Celica) |
| 4 | Myrmidon |
| 3 | Paladin, Sniper |
| 2 | Dread Fighter, Sage, Saint, Hero, Princess |
| 1 | Gold Knight, Baron, Bow Knight, Falcon Knight, Priestess (others) |

What this means:

- **The first two levels after a class change are the fastest.** From level 10 on, you earn a fifth of that.
- Your level counts, not the gap to the enemy. A level 10 Gold Knight gets 1 to 7 per normal kill, whatever they fight.
- Final classes to level 20 need the high-value foes in `rates.md`.

### Other experience [code]

- **Damage without a kill** = kill experience x damage / (2 x foe's max HP). Hitting for the whole bar would pay half. The kill is what matters, so feed kills to weak units.
- **Taking part**: at the end of a battle everyone who was deployed gets a little, more if they acted. High level promoted units get next to nothing.
- **Healing** pays a value per spell. It falls by 1 per 3 levels, a promoted unit counts as 10 levels higher, and it drops by 5 for every 5 turns past turn 20. Healing in long battles stops paying.
- Fatigue does not reduce experience. No food changes it (all four taste levels use a rate of 1). [data]

### Level-ups [code 356a80]

- Each stat rolls its growth: the character's own, plus a small class modifier where the character uses it, plus held growth items (Astral Shards, DLC).
- If nothing at all rises, the game rolls again, up to four rolls in total. A blank level is rare, not impossible.
- Growths differ per person (`recruits.md`). RES growth is almost 0 for everyone, so RES comes from classes, springs, items and Dread Fighter.
- **Level cap 20 in every class.** At 20 no more experience comes in. No stat limit is tied to the level cap.
- Stat caps are about 40, and 52 for HP, with one to three points more or less per person. [data]

### Class change [code 353da0, data]

- Go to a Mila Idol with the needed level. Level becomes 1 and experience 0.
- **HP, ATK, SKL, SPD, LCK and DEF rise to the new class's base if they are lower. They never go down.** If none rises, HP goes up by 1. RES is not raised.
- MOV becomes the new class's MOV.
- So a unit far above the class bases gains nothing from waiting except extra level-ups. A weak unit gains most by promoting **at once**.
- Don't spend springs or stat food on a stat that the next class base will cover. [2 src: SF, WOD]
- Class change also clears fatigue. [2 src]

### Class trees [data CC]

| Start | Next | Final |
|---|---|---|
| Villager 3 (men) | Cavalier, Soldier, Mercenary, Archer, Mage | below |
| Villager 3 (women) | Cavalier, Pegasus Knight, Cleric, Mage | below |
| Cavalier 7 | Paladin 10 | Gold Knight |
| Soldier 7 | Knight 10 | Baron |
| Mercenary 7 | Myrmidon 10 | **Dread Fighter** 10 -> Villager |
| Archer 7 | Sniper 10 | Bow Knight |
| Mage 12 (men) | - | Sage |
| Mage 14 (women) | - | Priestess |
| Pegasus Knight 12 | - | Falcon Knight |
| Cleric 12 | - | Saint |
| Fighter (Alm) | - | Hero: story, Act 4, after Celica reaches the point that opens it |
| Priestess (Celica) | - | Princess: story, end of Act 3 |

The number is the level at which you leave that class. DLC adds one overclass per line at level 20 of the final class (`endgame.md` A6).

| Final class base | HP/ATK/SKL/SPD/LCK/DEF/RES | MOV | Class skills |
|---|---|---|---|
| Gold Knight | 40/18/7/12/0/13/6 | 9 | |
| Baron | 40/22/6/4/0/18/7 | 4 | Half damage from bows |
| Dread Fighter | 36/15/16/18/0/11/6 | 7 | RES +5, **half damage from magic** |
| Bow Knight | 40/16/8/8/0/10/6 | 8 | Bow range +2 |
| Sage | 32/12/8/7/0/6/9 | 4 | Black magic hit +10 |
| Priestess | 32/12/8/9/0/6/6 | 4 | Swords too |
| Falcon Knight | 34/10/7/12/0/10/12 | 8 | +10 attack against Terrors |
| Saint | 30/10/7/8/0/5/8 | 5 | Heals neighbours 5 HP a turn |
| Hero (Alm) | 36/16/14/14/10/10/4 | 5 | Swords and bows |
| Princess (Celica) | 32/13/10/12/0/6/8 | 4 | |

### The Dread Fighter loop

- A Dread Fighter at level 10 can become a Villager again, free and without limit. They keep every stat except MOV and start at level 1 with fast experience.
- One lap is Villager 3, Mercenary 7, Myrmidon 10, Dread Fighter 10: **26 extra level-ups**. With 35% average growth that is about 9 points in each stat.
- **During the story it is not worth it.** A lap costs a lot of kills and battle turns, and Dread Fighter is already excellent.
- **After the story it is the way to capped stats**, helped by the DLC experience maps. Do it for the party that enters the Thabes Labyrinth.
- Only men can loop this way for free. The loop also lets a unit end in another line, such as Bow Knight, but then the free way back is gone.

### Pitchfork [data CC]

- Turns anyone except Alm and Celica into a Villager, from level 1, in any class. It is used up.
- Total in the game: **three**, all from the free DLC gifts. [data; WOD says two]
- Good targets: a weak early unit whose class suits them badly. Popular picks are Mae to Pegasus Knight, or Lukas and Valbar to the Mercenary line. [1 src: WOD]

---

## 5. Forging

### Marks

- Silver and gold marks. Exchange at a smith: **500 silver buys 1 gold; 1 gold sells for 100 silver.** Don't trade back and forth.
- Smiths: Forest Village (Act 3), Mountain Village (Act 3), Sage's Hamlet and Rigelian Village (Act 4), Furia Harbor (Act 6). [data: base list]
- Selling pays **half** of the base value plus half of what you put in. [data; WOD price table agrees]
- Worth 3 gold each when sold: Exotic Spice, Keepsake Ring, Boots, Golden Dagger, Sage's Shield. **Sell only Exotic Spice.** The others are unique or strong.
- Purses: Silver Purse 20, + 50, ++ 100. Gold Purse 5 gold. [data]

### Rules

- Forging raises the stars of one weapon. Its price for each step is in Appendix B. WOD's table shows the running total instead, so its numbers look higher.
- At the listed star count a weapon can **evolve** into another one. The stars start again at 0.
- Shields and rings can't be forged.
- Rusted items: the content is decided when you pick the item up. [1 src: SF] The smith shows what it becomes.

### Evolution costs [data EVO]

| From | Stars | To | Cost |
|---|---|---|---|
| Iron Sword / Lance / Bow | 1 | Steel | 50 silver |
| Steel Sword / Lance / Bow | 1 | Silver | 100 silver |
| Steel Sword | 2 | Zweihänder | 1 gold |
| Silver Sword | 1 | Brave Sword | 50 silver |
| Brave Sword | 0 | Shadow Sword | 50 silver |
| Brave Sword | 0 | Rapier | 1 gold |
| Shadow Sword | 1 | Ilwoon | 1 gold |
| Shadow Sword | 0 | Brave Sword | 50 silver |
| Golden Dagger | 2 | Beloved Zofia | 1 gold |
| Steel Lance | 2 | Javelin | 100 silver |
| Javelin | 1 | Saunion | 1 gold |
| Ridersbane | 1 | Rhomphaia | 1 gold |
| Steel Bow | 2 | Longbow | 1 gold |
| Silver Bow | 1 | Killer Bow | 100 silver |
| Silver Bow | 2 | Radiant Bow | 1 gold |
| Blessed Sword / Lance / Bow | 3 | Mercurius / Gradivus / Parthia | 5 gold |
| Rusted Iron or Steel | - | cleaned weapon or shield | 10 silver |
| Rusted Venin | - | cleaned weapon | 20 silver |
| Rusted Brave; Angel, Demon, Mage Ring | - | cleaned | 50 silver |
| Rusted Shadow Sword, Devil Axe | - | cleaned | 100 silver |
| Rusted Astra, Luna, Sol, Dracoshield | - | cleaned | 1 gold |

**Iron Bow to Killer Bow costs 290 silver**: 10 + 50, then 15 + 100, then 15 + 100. From a Steel Bow it is 230. Hunter's Volley strikes twice at +10 critical, and is among the best arts in the game.

---

## 6. Supports

### How points build [code 3038a4, 1f8acc; thresholds in data]

| Action | Points |
|---|---|
| Both deployed on the same map | 1 |
| One of them fights while the other stands 1 or 2 tiles away | 1 per combat |
| One heals or uses a support spell on the other | 2 |

- **A pair can earn at most 20 points per map.** Parking a pair side by side for one long map fills it.
- Points for C / B / A: slow pairs 20 / 45 / 90, medium 15 / 35 / 60, fast 10 / 25 / 45.
- Read the conversation on the map with **Talk** when it appears. The unit may still attack after it. Ranks also wait for an act: roughly Act 1 or 2 for C, Act 3 for B, Act 4 for A. [1 src: WOD table for the act gates]
- Bonuses work within 3 tiles and need no action. [1 src: WOD, **UNSETTLED**] Some pairs with no conversations still give a fixed bonus.

### Pairs with conversations [data]

| Army | Slow | Medium | Fast |
|---|---|---|---|
| Alm | Tobin-Gray, Kliff-Tobin, Clair-Alm, Clair-Gray, Clive-Lukas, Python-Forsyth, Faye-Alm, Faye-Silque | Mathilda-Clive, Delthea-Clair, Delthea-Luthier | Zeke-Tatiana, Mycen-Alm |
| Celica | Mae-Celica, Boey-Mae, Leon-Valbar, Leon-Kamui | Catria-Palla, Est-Palla, Est-Catria, Atlas-Celica, Jesse-Saber, Sonya-Genny **or** Deen-Jesse, Nomah-Celica | Conrad-Celica |
| DLC | Lukas-Forsyth, Lukas-Python, Clair-Mathilda, Clive-Forsyth, Clive-Python (from Rise of the Deliverance); the Cipher characters | | |

### What can be missed

- Sonya-Genny or Deen-Jesse: one playthrough gives one of the two.
- Kliff-Tobin, Faye-Alm and Faye-Silque need Kliff and Faye **in Alm's army**. Don't send them to Celica.
- Any pair with a character you failed to recruit or lost (`missables.md`).
- **Mycen joins at the end of Act 4** and only fights beside Alm in Act 5 and later. Nomah, Tatiana, Zeke and Conrad are also late. Act 6 gives everyone more maps.
- Supports are not an accolade. Unbreakable Bonds is about base conversations (below).

### Base conversations

Characters standing in towns and strongholds have two to four talks each, tied to acts and story events. Table in `rates.md` under Unbreakable Bonds. Alm, Celica and Mycen have none. Whether an unread talk disappears when the next act starts is **UNSETTLED**: read each one in the act that opens it.

---

## 7. Fatigue and food

### Fatigue [data params, code 30dba0, 303908]

Only counts inside dungeons.

| Event | Fatigue |
|---|---|
| Fighting a combat | +1 |
| Taking 0 or 1 damage, or dodging | +1 |
| Taking more damage | +2 |
| Casting a support spell | +1 |
| Terrain damage | +1 |

- When fatigue reaches the unit's maximum HP, the unit is exhausted. **After that battle its maximum HP falls to a personal share, 40 to 65 percent.** No other stat changes. The game's tutorial speaks of lower stats, but only HP is affected. [code and data; SF, WOD agree]
- The face beside the HP bar changes at one third, two thirds and full.
- **Zero-death rule: feed or rest anyone at the second face.** An exhausted unit is the classic dungeon death.
- Weakest when exhausted (40%): Kliff, Faye, Est. Best (65%): Valbar.

Clearing fatigue: leave the dungeon; offer any food at a Mila Idol (clears the **whole party**); a fatigue spring; class change; or eat.

### Eating [data]

- Food restores HP and takes off fatigue. Eating during a battle uses the turn. HP refills after every battle anyway, so in dungeons food is for fatigue.
- Taste changes only the fatigue removed: disliked x0.5, normal x1, liked x1.5, loved x3.
- **Bread is three meals**: Bread leaves Leftover Bread, which leaves a Bread Piece.
- Ale, Leftover Ale, Wine and Ram Wine **can't be eaten**. Offer them at an idol to refill the Turnwheel, or sell them. [2 src]

| Food that raises a stat for good | Effect |
|---|---|
| Soma | ATK +2 |
| Nethergranate | SKL +2 |
| Pegasus Cheese | SPD +2 |
| Nectar | LCK +2 |
| Ambrosia | DEF +2 |
| Fruit of Life | HP +2 |
| Golden Apple | 100 experience |

Eat these only after the last class change (section 4). They also clear 40 fatigue.

### Taste groups [data]

| Group | Foods |
|---|---|
| Plain | Soup, Cold Soup, Water, Herring, Orange, Bread and its leftovers |
| Rich | Yogurt, Butter, Holey Cheese, Pegasus Cheese, Ambrosia |
| Sweet | Honey, Sweet Cookie, Nectar, Fruit of Life, Golden Apple, Soma |
| Bitter | Medicinal Syrup |
| Meat | Sausage, Ham, Dried Meat, Raw Meat |
| Coarse | Carrot, Hard Bread, Mana Herbs, Flour |
| Delicacy | Garlic, Dagon Fillet, Exotic Spice, Dried Shieldfish, Blue Cheese, Nethergranate |
| Gourmet | The six crossover dishes (Boiled Chicken, Moist Bread, Spicy Chicken, Mille Crepe, Chicken Link, Pure Honey). Everyone loves them |
| Foul | Duma Moss. Everyone dislikes it |

| Loves | Characters |
|---|---|
| Meat | Alm, Gray, Clive, Delthea, Saber, Valbar, Kamui, Atlas, Jesse, Est |
| Sweet | Lukas, Silque, Clair, Forsyth, Delthea, Celica, Mae, Genny, Leon, Catria, Deen, Est, Conrad |
| Rich | Tobin, Silque, Luthier, Mathilda, Delthea, Tatiana, Faye, Genny, Kamui, Palla |
| Bitter | Tobin, Clive, Python, Zeke, Saber, Palla, Sonya |
| Delicacy | Kliff, Zeke, Mycen, Celica, Mae, Boey, Sonya, Nomah |
| Coarse | Silque, Atlas |
| Plain | Boey |

Mana Herbs are the common dungeon food, and most people dislike the Coarse group. Good eaters of it: Silque and Atlas (loved), Tobin, Python, Faye, Boey (liked).

---

## 8. Springs and idols

### Springs [data; SF and WOD agree]

"/" = the uses are shared between the two springs. "+" = each has its own uses.

| Place | Springs | Uses |
|---|---|---|
| Thieves' Shrine | SPD / HP | 3 |
| Deliverance Hideout | DEF / ATK | 3 |
| Sylvan Shrine, area 1 | RES | 2 |
| Sylvan Shrine, springs | HP / 100 experience | 3 |
| Fear Mountain Shrine, area 4 | **Resurrection** | 3 |
| Fear Mountain Shrine, springs | SPD / LCK | 3 |
| Secret Shrine, area 1 | DEF | 3 |
| Secret Shrine, springs | **Resurrection** | 3 |
| Duma Temple, area 6 | Fatigue + 100 experience | no limit, 2 |
| Novis Priory | SPD / ATK | 3 |
| Seabound Shrine, area 2 (breakable walls) | RES + 100 experience | 2 each |
| Seabound Shrine, springs | SKL / HP | 3 |
| Dragon Shrine | **Resurrection** | 3 |
| Temple of Mila, after the water is lowered | 100 experience + ATK | 2 each |
| Lost Treescape | DEF | 3 |
| Duma Tower 1 | SPD + LCK | 2 each |
| Duma Tower 2 | Fatigue + SKL | no limit, 2 |
| Duma Tower 3 | HP | 2 |
| Duma Tower 4 | ATK + DEF | 2 each |
| Thabes B3 | SKL / LCK | 3 |
| Thabes B4 | ATK / SPD | 3 |
| Thabes B6 | HP / DEF | 3 |
| Thabes B9 | SPD / RES | 2 |

- One drink = +1 for one unit. They never refill.
- WOD places the Lost Treescape spring under Sage's Hamlet. It is the same one.
- **Resurrection springs bring back the dead, three each, nine in all.** This guide never needs them: a death means a soft reset. Whether a revived unit still blocks the Cherisher and Fire Emblem accolades is not a question we want to test. SF reads the check as "nobody dead at the ending", and the code looks at the list of the dead at that point.

### Mila Idols

Class change, food offering (whole party's fatigue), Turnwheel refill with alcohol, and saving. There is one in each shrine, in the Temple of Mila, before the end of Duma Tower and Duma Temple, and at Furia Harbor.

---

## 9. Dungeons

- **Ten units at most**, chosen at the entrance. The leader does the walking. [2 src]
- **Hit a roaming enemy with your sword first**: the battle opens with every foe already hurt. If it touches your back, the enemy moves first. [2 src]
- Two icons that both chase you can merge into one bigger battle. [1 src: WOD] Pull one at a time.
- Running draws attention sooner than walking.
- HP is full again after each battle. Fatigue is not.
- **Evacuate** from the menu takes the party out, or single units. **Retreat** from a battle is allowed from turn 3. [2 src]
- What roams: a dungeon room has fixed icons plus sets of which exactly one is picked. The averages are in `rates.md`. [data]
- **Rare teams: 10% each time you enter a dungeon.** They glow and are far stronger than the place. The types allowed grow with the acts. In Act 1 and 2 that means a Dracul team, from Act 3 on Garuda, Titan and Guardian teams, Fafnir from Act 4, Balor from Act 5, Dagon and Vestal from Act 6. [code 3ed324, data] **Avoid a glowing icon until you know you can beat it.**
- Pots, crates, barrels and grass: contents are rolled from a table per room. Re-entering the room in the same trip gives fewer drops: 3, then 2, then 1. [1 src: SF for Thabes, **UNSETTLED** elsewhere] In the Astral Temple nothing new appears until you leave the dungeon. [1 src: SF]
- Chests are once only.
- **The Thabes Labyrinth has no save inside.** A Bookmark works. [1 src: SF]

---

## 10. World map

- Alm and Celica move separately, and you may switch between them in Acts 3 and 4. A step or a Wait lets the enemy groups act.
- **Moving enemy groups.** Each has a birthplace and a chance to appear each time the map moves on. A group then moves with a 50% chance. [data, code 18d4ec, 18d38c]

| Act | Birthplace | Group | Chance | Starts after | Stops when you hold |
|---|---|---|---|---|---|
| 3 Alm | Desaix's Fortress | 10 cavalry | 30% | Northern Zofia | Desaix's Fortress |
| 3 Alm | Sluice Gate | 7 mages, 3 paladins, 3 bow knights | 5, 20, 15% | Northern Zofia and later wins | Sluice Gate |
| 3 Celica | Grieth's Citadel | 10 bandits, 10 mercenaries | 15, 20% | Zofian Coast; Desaix's Fortress | Grieth's Citadel |
| 3 Celica | Temple of Mila | 1 cantor, 3 paladins, 3 bow knights | 5, 20, 15% | Zofian Coast and later wins | Temple of Mila |
| 4 Celica | Dolth Keep | 5 Necrodragons | 30% | Dead Man's Mire | Dolth Keep |
| 4 Celica | Duma Tower | 5 Necrodragons; 5 Fiends | 30%, 70% | -; Dolth Keep | Duma Tower |
| 4 Alm | Nuibaba's Abode | 10 witches | 35% | Border | Nuibaba's Abode |
| 4 Alm | Dragon's Maw | 7 to 20 Necrodragons | 100% falling to 10% | Alm steps on the Maw before Celica reaches the Duma Tower roof | Celica reaches the roof |

The Maw is only a danger if Alm goes there early; see `rates.md` section 3 for the choice. The Act 3 rows are the reason to push through Act 3 without detours. Taking the birthplace ends the flow. [data; WOD, SF agree]

- **If a group walks into you, it starts the battle on its own phase.** Stay two steps away, choose Wait, let it come next to you, then attack it. [1 src: WOD]
- A group that reaches a story battle joins it. [1 src: WOD]
- Graveyards refill: Novis Cemetery always, Mountain Graveyard and Mire Boneyard with 20 to 30% per set. [data]
- After Retreat, foes already killed in a story battle stay dead. [1 src: WOD, **UNSETTLED**]
- **Peddlers** carry one item each between the armies, once, eight in total: four from Alm (Forest Village, three at Nuibaba's Abode) and four from Celica (Mountain Village, three at Sage's Hamlet). `missables.md` has the deadlines. There is no other exchange until Act 6. [data scripts]

---

## 11. Items and the convoy

- **One item per unit.** That slot holds a weapon, shield, ring or food. Without a weapon, a unit still has a basic one of its class (Might 0). Mages and clerics need no weapon and are free to hold a ring or a shield.
- Rings with special spells: Mage Ring adds range, and the Angel and Speed Rings add stats. All list values are in the item database.
- Each army has its own convoy with its own marks. Act 6 merges them. [2 src]
- The convoy can fill up, and the game then asks you to discard. The size was not found: **UNSETTLED**. Sell rusted scrap and surplus Iron gear at each smith.
- An enemy's item is a sure drop only when marked. Other drops are small chances per person. [data DAT-25]

---

## 12. Renown

| Source | Amount before the multiplier |
|---|---|
| Ordinary kill | the foe's own value: 1 to 30 for most, else (level + 2) / 3 |
| Rare Terrors | Dracul, Titan 200; Garuda, Guardian 300; Fafnir, Vestal 400; Balor, Dagon 500 |
| Bosses | 25 to 1000 |
| Recruits | 25 to 300 |
| Sub-quests | 100 to 500 |
| StreetPass | not needed |
| Accolades | 100 to 4000, not multiplied [1 src: SF] |

- **Hard gives x1.25 and Classic x1.1, together x1.375, rounded down once per award.** [code 1a4d40; SF says it rounds twice] Kills, recruits and quests all pass through this.
- Nothing is paid for winning a map, saving turns or finishing an act. Such values sit in the file but nothing reads them. [code]
- Ranks at 500, 1300, 2580, 4628, 7905, 13148, 21537, 34959 and 56434.
- Renown has no use in play beyond ranks 3, 7 and 10, which are accolades.

---

## 13. Saving, Turnwheel and lock-outs

- Save from the menu on the world map, in settlements and at idols, and after battles. **There is no ordinary save inside a battle.** (`device-compat.md` DC-14)
- **Bookmark** is an in-game suspend. It is deleted when resumed, so it is not a retry tool.
- Retry = soft reset (L + R + Start or Select) and load the last in-game save. A save slot before every story battle is the zero-death habit.
- Accolades belong to all save files together (DAT-24). An accolade that costs an item can be earned from an ordinary save, and the older save then loaded. SF suggests this for Gold Fiend. It uses only in-game saves, but the guide should treat it as an owner choice.

**Mila's Turnwheel.** Rewinds a battle. It has 3 uses, plus 1 per Cog, 12 with all nine. Uses come back after a map and on leaving a dungeon. This guide uses it **once, for the accolade Wheel of Time**: in any won-safe battle, move one unit, open the Turnwheel, go back that one move, and accept. Don't use it for anything else.

- Alm gets it in the Thieves' Shrine, or at the start of Act 3 if the shrine was skipped. Celica starts Act 2 with it. [data scripts]
- The Cogs still matter: all nine finish A Few Gears Short (Ambrosia, 300 renown).
- It can't undo the fall of Alm or Celica. [1 src: WOD]

---

## 14. amiibo and StreetPass

Neither is required for this guide's 100%.

| Feature | What only it gives | Decision |
|---|---|---|
| amiibo summons | A one-turn helper for 10 HP | Skip |
| Alm amiibo: Duma's Ordeal | 5 battles, one-time rewards incl. Duma's Lance and Shield | Exclude: needs the figure |
| Celica amiibo: Mila's Ordeal | 5 battles, one-time rewards incl. Mila's Ring and Mila's Bow | Exclude: needs the figure |
| StreetPass gifts and rumours | Emperor Lance and Emperor Shield have no other source; extra copies of nearly everything else, even relics at tiny odds | Exclude: needs another player |

No accolade and no quest needs either one. [2 src for the lists; data for the ordeals]

---

## 15. Playing to win without deaths

- Enemy phases kill, so check the danger area (X) before each End.
- Mages and archers outrange most foes. Sniper and Bow Knight +2 and the Longbow outrange nearly all.
- Witches can warp next to anyone: 28% a turn, up to 3 of them, landing within 2 tiles. [data params] Keep low RES units inside a ring of others.
- Mogalls and Balors may split when hurt: 40%. Kill them in one round. [data params]
- Cantors keep summoning. Kill the Cantor, not the Terrors, except when farming.
- Jedah is only hurt by every fourth combat. Count them. [2 src]
- Duma falls only to Falchion or Nosferatu at the end. [2 src]
- Leaving a map from turn 3 with Retreat is always better than a death.

---

## 16. UNSETTLED

| # | Point | Tried |
|---|---|---|
| 1 | Magic avoid: does the caster's SKL and LCK lower it? | Code read says no; WOD says yes |
| 2 | Curse chance 21 - LCK | WOD only |
| 3 | Support bonus range 3 tiles | WOD only. Points at 1-2 tiles are from code |
| 4 | Drops 3, 2, 1 on re-entry outside Thabes | SF states it for Thabes only |
| 5 | Convoy size | Full-convoy message exists; the number was not found |
| 6 | Do base conversations expire at an act change? | Not found in the scripts |
| 7 | Do kills stay after Retreat? | WOD only |
| 8 | Dragon's Maw at its top level: only the 10% pack of 20, or smaller packs too? | The script counts battles up to 5; the pick per level is inferred |
| 9 | Do fixed gate fights (Thabes B5, B9 springs, The Creation) return? | FEW says the B5 one does not |
| 10 | Kills of summoned Terrors: some units are flagged to pay no renown. Which ones is unchecked | Code 3a1540 |

## Appendix A. Combat arts

[data, code] "Uses" = combats with the item needed to learn it. Bonuses are added on top of the weapon.

| Art | HP | Mt | Hit | Avoid | Crit | Uses | Note |
|---|---|---|---|---|---|---|---|
| Curved Shot | 1 | 1 | 30 | 0 | 0 | 15 | From: Iron Bow |
| Wrath Strike | 1 | 5 | 10 | 0 | 0 | 10 | From: Iron Sword, Ilwoon |
| Hit and Run | 1 | 2 | 10 | 30 | 0 | 20 | From: Iron Lance |
| Subdue | 0 | 0 | 20 | 0 | 0 | 5 | Leaves 1 HP. From: Royal Sword, Beloved Zofia, Rapier, Emperor Lance |
| Shove | 0 | 0 | 0 | 0 | 0 | 10 | Pushes an ally 1 tile. From: Emperor Lance, Iron Shield, Rion Shield, Emperor Shield |
| Swap | 0 | 0 | 0 | 0 | 0 | 5 | Trades places with an ally. From: Beloved Zofia, Saunion, Leather Shield, Fugue Shield, Emperor Shield |
| Crosswise Cut | 3 | 3 | 30 | 0 | 0 | 20 | From: Steel Sword |
| Heavy Draw | 2 | 8 | 10 | 0 | 0 | 20 | From: Steel Bow |
| Duelist Sword | 3 | 3 | 10 | 40 | 20 | 20 | From: Silver Sword |
| Sunder | 2 | 4 | 10 | 0 | 30 | 15 | From: Steel Sword, Zweihänder |
| Hexblade | 3 | 7 | 10 | 0 | 0 | 15 | Magical. From: Ladyblade |
| Lunge | 3 | 2 | 20 | 0 | 10 | 10 | Trades places with the foe afterwards. From: Ilwoon |
| Penetrate | 3 | 2 | 20 | 10 | 0 | 10 | Moves you past the foe. From: Brave Sword, Zweihänder |
| Leonine Poise | 3 | 3 | 20 | -30 | 50 | 25 | You always strike second. From: Emperor Lance |
| Thunderclap | 4 | 2 | 0 | 0 | 0 | 20 | Range +1, half terrain bonus for the foe. From: Lightning Sword |
| Knightkneeler | 4 | 5 | 15 | 0 | 0 | 15 | Triple Mt vs mounted. From: Rhomphaia |
| Armorcrush | 4 | 4 | 10 | 0 | 0 | 15 | Triple Mt vs armored. From: Steel Lance, Rhomphaia |
| Death Blow | 4 | 6 | 15 | 0 | 0 | 20 | Triple Mt vs armored. From: Ilwoon |
| Celestial Bow | 4 | 5 | 20 | 0 | 0 | 20 | Triple Mt vs Terrors. From: Radiant Bow |
| Grounder | 4 | 5 | 15 | 0 | 0 | 25 | Triple Mt vs fliers. From: Brave Sword |
| Destreza | 4 | 3 | 20 | 0 | 0 | 20 | Sure hit if it would kill. From: Rapier |
| Encloser | 4 | 0 | 15 | 0 | 0 | 20 | Foe cannot move for a turn. From: Longbow |
| Ward Arrow | 4 | 0 | 15 | 0 | 0 | 25 | Foe cannot cast for a turn. From: Silver Bow |
| Plenitude | 0 | 0 | 10 | 0 | 0 | 10 | Heals you by the damage. From: Golden Dagger, Mila's Bow |
| Double Lion | 6 | 5 | 20 | 10 | 0 | 20 | 2 hits. From: Royal Sword |
| Vendetta | 5 | 3 | 20 | 0 | 0 | 20 | Adds half your lost HP. From: Duma's Lance |
| Dragonhaze | 8 | 5 | 20 | 0 | 0 | 20 | Adds your SPD. From: Rhomphaia |
| Tigerstance | 8 | 5 | 30 | 0 | 0 | 25 | Adds your SKL. From: Zweihänder |
| Archballista | 6 | 2 | 10 | 0 | 0 | 25 | Range +2. From: Saunion |
| Trance Shot | 8 | 4 | 30 | 0 | 0 | 30 | Range +3. From: Parthia |
| Shadow Gambit | 3 | 2 | 20 | 0 | 10 | 15 | Ignores terrain. From: Rapier |
| Astral Blade | 10 | 0 | 15 | 0 | 0 | 30 | 5 hits at half damage. From: Astra |
| Roundhouse | 7 | 4 | 20 | 20 | 20 | 20 | Ignores half of DEF. From: Silver Sword |
| Solar Thrust | 10 | 20 | 15 | 0 | 0 | 30 | From: Sol |
| Lunar Flash | 10 | 12 | sure | 0 | 10 | 30 | Never misses. From: Luna |
| Defensive | 1 | 0 | 0 | 0 | 0 | 15 | Stance: physical damage -5. From: Saunion, Steel Shield, Rion Shield, Emperor Shield |
| Coral Cover | 2 | 0 | 0 | 0 | 0 | 15 | Stance: terrain bonus doubled. From: Fugue Shield, Coral Ring |
| Aegis | 2 | 0 | 0 | 0 | 0 | 20 | Stance: half ranged physical damage |
| Speculum | 3 | 0 | 0 | 0 | 0 | 20 | Stance: reflects magic |
| Pavise | 3 | 0 | 0 | 0 | 0 | 20 | Stance: half physical damage. From: Duma's Shield, Sage's Shield |
| Earth's Kiss | 4 | 0 | 0 | 0 | 0 | 25 | Stance: half magic damage. From: Royal Shield |
| Windsweep | 4 | 3 | 20 | 0 | 10 | 25 | No counter-attack. From: Iron Sword |
| Foudroyant | 8 | 0 | 30 | 15 | 0 | 20 | Adjacent foes only. From: Lightning Sword |
| Earth's Boon | 2 | 3 | 20 | 5 | 5 | 25 | A kill gives food. From: Golden Dagger, Mila's Bow |
| Flamberge | 15 | 0 | 0 | 0 | 0 | 20 | 2 hits, magical. From: Ladyblade |
| Longearche | 3 | 1 | 0 | 0 | 0 | 20 | Range +1. From: Iron Lance |
| Tempest Lance | 5 | 10 | 20 | 0 | 0 | 20 | Adjacent foes only. From: Steel Lance |
| Mistdancer | 3 | 2 | 15 | 10 | 0 | 20 | Resists magic during the attack. From: Silver Lance |
| Overrun | 4 | 4 | 10 | 10 | 0 | 20 | Pushes the foe 1 tile. From: Silver Lance |
| Hunter's Volley | 8 | 1 | 15 | 0 | 10 | 20 | 2 hits. From: Killer Bow |
| Scendscale | 16 | 14 | 0 | 0 | 0 | 50 | Alm only, range +2. From: Royal Sword, Falchion |
| Ragnarok Ω | 14 | 24 | 0 | 0 | 0 | 25 | Celica only, range +1. From: Beloved Zofia |
| Triangle Attack | 10 | 8 | 30 | 0 | 40 | - | Palla, Catria and Est around one foe; not learned |

## Appendix B. Forge steps

[data] Each step lists its own price, then the total bonus over the 0-star weapon (Mt / Wt / Hit / Crit). s = silver, g = gold.

| Weapon | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Iron Sword | 10s: 1/0/0/0 | 15s: 2/0/5/0 | 25s: 3/0/5/0 | 50s: 4/0/10/0 | 100s: 6/0/20/0 |
| Steel Sword | 15s: 1/0/0/0 | 20s: 2/0/5/0 | 40s: 4/0/5/0 | 75s: 5/0/5/5 | 150s: 7/0/10/10 |
| Silver Sword | 20s: 1/0/0/0 | 30s: 1/0/5/0 | 50s: 2/0/5/0 | 100s: 2/0/5/5 | 200s: 4/-1/10/5 |
| Brave Sword | 50s: 1/0/0/0 | 100s: 2/0/0/5 | 200s: 4/0/0/10 | - | - |
| Shadow Sword | 50s: 1/0/0/0 | 80s: 1/0/5/0 | 1g: 1/-2/10/0 | - | - |
| Lightning Sword | 1g: 1/0/0/0 | 30s+1g: 2/-1/5/0 | 50s+1g: 4/-1/10/0 | - | - |
| Blessed Sword | 30s: 0/0/5/5 | 1g: 1/0/5/5 | 1g: 2/0/5/5 | - | - |
| Royal Sword | 1g: 1/0/0/0 | 50s+1g: 2/0/5/0 | 150s+1g: 4/0/10/5 | - | - |
| Falchion | 2g: 2/0/20/0 | - | - | - | - |
| Golden Dagger | 5s: 1/0/5/0 | 5s: 2/0/5/5 | 10s: 3/0/10/10 | - | - |
| Zweihänder | 50s: 1/0/5/0 | 1g: 3/0/5/5 | 150s+1g: 5/-1/15/5 | - | - |
| Ladyblade | 50s: 1/0/5/0 | 1g: 2/0/5/5 | 150s+1g: 4/-1/10/5 | - | - |
| Mercurius | 2g: 1/-1/10/0 | - | - | - | - |
| Beloved Zofia | 3g: 4/-1/10/5 | - | - | - | - |
| Ilwoon | 50s: 1/0/0/0 | 100s+1g: 2/-1/0/0 | 150s+1g: 3/-2/0/10 | - | - |
| Rapier | 80s: 1/0/5/0 | 50s+1g: 2/-1/5/5 | 100s+1g: 3/-1/10/10 | - | - |
| Iron Lance | 10s: 1/0/0/0 | 15s: 2/0/5/0 | 25s: 3/0/5/0 | 50s: 4/0/10/0 | 100s: 6/0/20/0 |
| Steel Lance | 15s: 1/0/0/0 | 20s: 2/0/5/0 | 40s: 4/0/5/0 | 75s: 5/0/5/5 | 150s: 7/0/10/10 |
| Silver Lance | 20s: 1/0/0/0 | 30s: 1/0/5/0 | 50s: 2/0/5/0 | 100s: 2/0/5/5 | 200s: 4/-1/10/5 |
| Javelin | 40s: 1/0/5/0 | 100s: 3/0/10/0 | 50s+1g: 5/-1/15/5 | - | - |
| Ridersbane | 50s: 1/0/5/0 | 1g: 3/0/5/5 | 80s+1g: 5/-1/5/10 | - | - |
| Blessed Lance | 30s: 0/0/5/5 | 1g: 1/0/5/5 | 1g: 2/0/5/5 | - | - |
| Gradivus | 2g: 1/-1/10/0 | - | - | - | - |
| Duma's Lance | 50s: 1/0/5/0 | 1g: 2/-1/5/0 | 100s+1g: 4/-2/15/5 | - | - |
| Emperor Lance | 50s: 1/0/5/0 | 1g: 2/-1/5/0 | 100s+1g: 5/-1/5/10 | - | - |
| Rhomphaia | 50s: 1/0/5/0 | 50s+1g: 3/-1/5/0 | 100s+2g: 6/-1/10/10 | - | - |
| Saunion | 100s: 1/0/5/0 | 50s+1g: 2/-1/5/0 | 150s+1g: 4/-1/10/5 | - | - |
| Iron Bow | 10s: 1/0/0/0 | 15s: 2/0/5/0 | 25s: 3/0/10/0 | 50s: 4/0/10/0 | 100s: 5/0/20/0 |
| Steel Bow | 15s: 1/0/5/0 | 20s: 2/0/5/0 | 40s: 3/0/5/5 | 75s: 4/0/5/5 | 150s: 5/0/10/10 |
| Silver Bow | 15s: 1/0/0/0 | 20s: 1/0/5/0 | 40s: 2/0/5/0 | 75s: 2/0/5/5 | 150s: 3/-1/10/5 |
| Blessed Bow | 30s: 0/0/5/5 | 1g: 1/0/5/5 | 1g: 2/0/5/5 | - | - |
| Parthia | 3g: 1/-2/10/0 | - | - | - | - |
| Mila's Bow | 50s: 0/0/10/0 | 1g: 2/0/10/0 | 100s+1g: 4/-1/15/5 | - | - |
| Longbow | 100s: 1/0/5/0 | 50s+1g: 2/-1/10/0 | 150s+1g: 4/-1/20/0 | - | - |
| Killer Bow | 100s: 1/0/5/0 | 50s+1g: 3/-1/5/5 | 150s+1g: 5/-2/10/10 | - | - |
| Radiant Bow | 50s+1g: 1/0/5/0 | 80s+1g: 3/-1/5/5 | 200s+1g: 5/-2/10/10 | - | - |
| Seven Sword | 30s: 1/0/0/0 | 1g: 2/-1/20/0 | - | - | - |

## Appendix C. Spells learned

[data] Level in the basic magic class; "P5" = level 5 in the promoted class. Black magic comes from the Mage line, white magic from the Cleric line.

| Who | Black magic | White magic |
|---|---|---|
| Lukas | Fire start, Thunder 8, Recover P0 | - |
| Gray | Fire start, Sagittae 9, Thunder 10, Recover P0 | - |
| Tobin | Fire start, Excalibur 6, Recover P0, Physic P5 | - |
| Kliff | Fire start, Thunder 4, Excalibur 9, Sagittae 15, Aura P5, Recover P0 | - |
| Silque | Fire start, Thunder 8, Recover P0 | Recover start, Nosferatu start, Warp 7, Expel 14, Invoke 18, Seraphim P0 |
| Clair | Fire start, Thunder 8, Recover P0 | Recover start, Nosferatu start, Seraphim P0 |
| Luthier | Fire start, Excalibur start, Thunder 10, Sagittae 15, Recover P0 | - |
| Mathilda | Fire start, Thunder 8, Recover P0 | Recover start, Nosferatu start, Seraphim P0 |
| Delthea | Fire start, Aura start, Seraphim 11, Ragnarok 16, Recover P0, Rewarp P10 | Recover start, Nosferatu start, Seraphim P0, Rewarp P10 |
| Tatiana | Fire start, Thunder 8, Recover P0 | Physic start, Nosferatu start, Fortify 4, Invoke 7, Warp 8, Seraphim P0 |
| Faye | Fire start, Seraphim 8, Sagittae 12, Recover P0, Freeze P6 | Recover start, Nosferatu start, Physic 6, Rescue 10, Seraphim P0, Anew P14 |
| Celica | Fire start, Seraphim 5, Thunder 8, Recover 9, Excalibur 15, Ragnarok 20 | same list |
| Mae | Fire start, Thunder start, Aura 9, Seraphim 14, Recover P0, Silence P6 | Recover start, Nosferatu start, Seraphim P0, Silence P6 |
| Boey | Fire start, Thunder 3, Sagittae 12, Excalibur 18, Recover P0 | - |
| Genny | Fire start, Thunder 8, Recover P0 | Recover start, Nosferatu start, Invoke 4, Physic 8, Expel 12, Seraphim P0 |
| Palla | Fire start, Thunder 8, Recover P0 | Recover start, Nosferatu start, Seraphim P0 |
| Catria | Fire start, Thunder 8, Recover P0 | Recover start, Nosferatu start, Seraphim P0 |
| Atlas | Fire start, Sagittae 8, Recover P0, Rescue P4 | - |
| Sonya | Fire start, Thunder start, Excalibur start, Recover P0, Rewarp P5, Entrap P10 | Recover start, Nosferatu start, Seraphim P0, Rewarp P5, Entrap P10 |
| Est | Fire start, Thunder 8, Recover P0 | Recover start, Nosferatu start, Seraphim P0 |
| Nomah | Fire start, Thunder start, Excalibur start, Sagittae start, Recover P0 | - |
