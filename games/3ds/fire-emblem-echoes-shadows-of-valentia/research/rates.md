# Rates

Numbers for every accolade and grind. US 1.1, Hard and Classic, all paid DLC. Marks ([data], [code], [1 src], UNSETTLED) as in `systems.md`.

**Assumptions**

- "Per visit" means one full clear, averaged over which groups the game picks. Rare teams are not included.
- Renown is shown **after** the x1.375 of Hard and Classic.
- Times are budgets, set at about 4 minutes for a small roaming battle, 6 to 10 for a big one, and 5 for travel and menus. They were not measured.
- **Turns:** every battle turn before the Act 5 ending counts for Blitzkrieg (500 at most). That includes dungeons and, by the code, DLC maps. **So long grinds belong in Act 6**, after the ending save. Act 6 turns can't hurt it.

---

## 1. All 32 accolades

| Accolade | Need | Renown | Where it comes from |
|---|---|---|---|
| Maiden Victory | First battle won | 100 | Story |
| Zofia's Champion | Zofia Gate, end of Act 1 (map script) | 200 | Story |
| Shrine Keeper | Seabound Shrine | 200 | Act 2 |
| Temple Liberator | Temple of Mila | 300 | Story, Act 3 |
| Armistice | Rigel Castle, end of Act 4 (map script) | 500 | Act 5 |
| Humanity's Genesis | Duma defeated | 1000 | Act 5 |
| Strategic Retreat | Retreat once | 100 | From turn 3 of any small battle |
| Combat Artist | Use one art | 100 | Wrath Strike, after 10 combats |
| Terrain Pro | 10 combats on a tile with positive avoid | 100 | Natural in Act 1 |
| Wheel of Time | Use the Turnwheel once | 100 | `systems.md` section 13 |
| Triangle Attacker | Triangle Attack | 300 | Palla, Catria, Est around one foe, Act 4 |
| Duma Incarnate | Use Scendscale | 500 | 50 combats with Alm |
| Mila Incarnate | Use Ragnarok Omega | 500 | 25 combats with Beloved Zofia |
| Craftsmanship | Forge any weapon by one star | 300 | Cheapest: Golden Dagger 5 silver, Iron weapon 10 silver. First smith in Act 3 |
| Renowned Knight | Rank 3: 1,300 renown | 300 | Natural, Act 1 to 2 |
| Renowned General | Rank 7: 13,148 renown | 1000 | Natural, Act 4 |
| Renowned Conqueror | Rank 10: 56,434 renown | 2000 | Section 8 |
| Undertaker | 300 of certain undead | 1000 | Section 2 |
| Dragonslayer | 300 dragons | 1000 | Section 3 |
| Gourmand | 30 different foods eaten | 1000 | Section 4 |
| Gold Fiend | Hold 30 gold | 1000 | Section 5 |
| Seasoned Hero | 500 combats | 1000 | Section 6 |
| Indomitable Army | 2000 combats | 2000 | Section 6 |
| Unbreakable Bonds | 20 finished base talk series | 1000 | Section 7 |
| Meteoric Rise | One level-up with 5 of 7 stats | 1000 | Section 9 |
| Archanea's Regalia | Mercurius, Gradivus and Parthia held together | 2000 | Section 10 |
| Mystery Relics | Astra, Luna and Sol held together | 3000 | Section 11 |
| Cherisher of Life | Classic, at the ending | 2000 | Mode |
| Valentia's Conqueror | Hard, at the ending | 2000 | Mode |
| Blitzkrieg | At most 500 battle turns, at the ending | 3000 | Turn log |
| Fire Emblem | Hard, Classic and nobody dead at the ending | 4000 | Zero-loss play |
| Thrum of Despair | The Creation | 3000 | Act 6 |

Sum: 35,600. Needs and renown from [data]; conditions from [code].

---

## 2. Undertaker: 300 undead

**What counts** [code 2ff068]: Revenant, Entombed, Bonewalker, Lich, Dracul, Deimos, Titan. **Not** Gargoyles, Mogalls, Fiends, Balors, Tomb Lords or Dagons. The check runs at the start of a later combat, so the accolade can show up one fight late.

| Place | Battles | Undead per visit | Renown | Time |
|---|---|---|---|---|
| **Band of Bandages** (DLC) | 1 | 10 (9 to 11) | ~50 | 5 min |
| Fear Mountain Shrine, area 5 | 4.8 | 22.8 | 195 | 30 min |
| Seabound Shrine, both halves | 7 | 23 | 185 | 40 min |
| Dragon Shrine | 7.1 | 20.4 (plus 4 dragons) | 352 | 40 min |
| Secret Shrine | 4.3 | 18.3 | 287 | 30 min |
| Deliverance Hideout | 2.5 | 10.8 | 87 | 15 min |
| Thabes B9A | 3.8 | 11.4 (plus 1.9 dragons) | 484 | deep in the labyrinth |
| Novis Cemetery | 1 | 9 | 54 | 8 min, refills every time |

**Natural count.** One clear of each shrine gives about 11 + 23 + 20 + 18 + 15 (the fixed group in the Secret Shrine) + 23 + 8 (Sylvan) = **118**. The three graveyards and story Terrors add more. Whether summoned undead count is unsettled. A shortage of about 100 is a fair plan.

**Grind:** Band of Bandages in Act 6. 100 / 10 = 10 runs = about 1 hour. From zero it would be 300 / 10 = 30 runs = 2.5 to 3 hours. The foes run away and rarely fight, so fast units and archers go around the edges first.

Skipping it loses 1,000 renown and the accolade.

---

## 3. Dragonslayer: 300 dragons

**What counts** [code 2ff1c8]: Necrodragon, White Dragon, Fire Dragon, Fafnir, Dagon. Not Duma, not Garuda.

| Place | Dragons | Renown | Note |
|---|---|---|---|
| **Dragon's Maw** (Alm, Act 4) | 5, then sets of 7, 10, 13, 16, 20 | 287 to 820 per set | Chance per turn 100, 100, 50, 30, 10%. Ends when Celica clears Duma Tower. **Act 4 only** |
| Dolth Keep, Duma Tower, Mire groups (Celica, Act 4) | 5 | 205 | 30, 30 and 20% per turn |
| Dragon Shrine | 4 per visit | - | plus 3 fixed once |
| Duma Tower 2 and 3 | 3 and 2 | - | |
| Thabes B8, hall | 5 | 419 | 4 battles |
| Thabes B9 and B9A | 1.8 and 1.9 | 446, 484 | |
| Thabes B9 springs | 7 fixed (3 Fire Dragons, 4 Dagons) | 3,038 | Once per save as far as known |
| Seaways 1 to 6 | Several fixed | 2,905 together | `endgame.md` has the counts |

**When the Maw is open** [scripts, SF agrees]: Alm must step on it in Act 4 **before** Celica reaches the Duma Tower roof. A landslide closes the way north and the dragons come out. Each battle there raises a counter, up to 5, and with it the pack size. At the top the packs of 20 keep coming. Celica's roof scene ends it for good. **It can't be done in Act 6.**

**Arithmetic.** The six different packs once: 5 + 7 + 10 + 13 + 16 + 20 = **71**. That leaves 229, or 229 / 20 = 12 more battles. So **18 battles** give all 300. At 10% per map turn the big pack needs 10 map turns on average. Map turns are not battle turns, so waiting is free. Three packs of five at Celica's end (Dolth Keep, Duma Tower, Mire) and the Dragon Shrine save about one or two of those battles.

**The clash with Blitzkrieg.** 18 battles at 5 to 7 turns are **90 to 126 battle turns** before the ending. Three honest choices:

1. Farm the Maw in Act 4 and keep the total at 500 or less. Check the log first: with 330 or fewer turns expected for the rest it fits.
2. Take only part of it, for example 6 battles for 71 dragons, and finish in Act 6 in Thabes. One trip through the B8 hall, B9 and B9A gives about 5 + 1.8 + 1.9 = 8.7. The Seaways and the B9 springs give a one-time block. 200 missing dragons = 23 trips. **This is slow and dangerous**, 45 to 60 minutes each.
3. Accolades belong to all save files. A later playthrough can earn Dragonslayer without caring for turns.

A route that takes Duma Tower first avoids the ambush, and **gives up this farm**. Decide before Celica climbs. The dragons have SPD 6 to 7 and RES 13 to 14, so everyone doubles them. Weapons and spells made for Terrors hit them hard.

Budget: 8 to 12 minutes per Maw battle. 71 dragons take about 1 hour, 300 take 3 to 4 hours.

---

## 4. Gourmand: 30 different foods

- 35 edible base types exist, 33 of them have a fixed source. Shared by all units and both armies. [code 1d71c0]
- Bread counts three times: Bread, Leftover Bread, Bread Piece.
- Drinks with alcohol never count. The six crossover dishes come from a random gift event.

### Fixed sources [data world-rom, events-rom]

| Act | Alm | Celica |
|---|---|---|
| 1 | Ram Village: Carrot, Orange, Flour, Water, Hard Bread. Southern Outpost: Cold Soup, Holey Cheese. Zofia Castle: Blue Cheese. Idols: Mana Herbs | - |
| 2 | - | Priory: Butter, Flour. Novis Greatport: Dried Shieldfish, Holey Cheese, Garlic, Sausage, Herring. Pirate Throne: Dried Meat, Ham, **Golden Apple**. Zofia Harbor: Herring, Cold Soup, Orange. Dagon Fillet: fisherman quest |
| 3 | Desaix's Fortress: Honey, **Pegasus Cheese, Exotic Spice**. Sluice Gate: Bread | Dragon Shrine: **Nethergranate**. Desert Stronghold: Yogurt, Dried Meat, Hard Bread. Grieth's Citadel: Pegasus Cheese, Ham, Yogurt. Temple of Mila: Honey |
| 4 | Nuibaba's Abode: **Medicinal Syrup, Nethergranate**, Blue Cheese. Rigelian Village: Garlic, Flour. Secret Shrine: Duma Moss, **Nectar**. Wages of Sin: **Fruit of Life** | Sage's Hamlet: **Soma, Ambrosia, Sweet Cookie**. Duma Tower: Duma Moss. Clumsy Cleric: Nectar |
| 5-6 | Duma Temple: Duma Moss | Furia, Seaway 6: Dagon Fillet. Thabes B9: Ambrosia |

### The list

Fixed (33): Carrot, Orange, Flour, Water, Hard Bread, Cold Soup, Holey Cheese, Blue Cheese, Mana Herbs, Honey, Pegasus Cheese, Exotic Spice, Bread, Leftover Bread, Bread Piece, Medicinal Syrup, Nethergranate, Garlic, Duma Moss, Nectar, Fruit of Life, Butter, Dried Shieldfish, Sausage, Herring, Dried Meat, Ham, Golden Apple, Yogurt, Soma, Ambrosia, Sweet Cookie, Dagon Fillet.

Random only (2):

| Food | Source and chance per drop |
|---|---|
| Raw Meat | Sylvan Shrine 2 crates 28.6%; Fear Mountain 6 pots 18%, crates 16%; Fear Mountain 1 15.4% |
| Soup | Duma Temple 6 barrels 12.5%; Thabes crates 9% |

- **30 of 33 fixed foods leave three to spare.** With Raw Meat, which shows up by itself, five types could be skipped.
- Good to skip: Exotic Spice (3 gold), Dagon Fillet and one stat food you want to save.
- **Quests come first.** Grand Duke of Dairy wants all three cheeses, other quests want a Medicinal Syrup, a Fillet or an Ambrosia. Eat the second copy.
- Eat in dungeons when fatigue is high, or by hand on the map. It costs no turn outside battle.

Time: 5 minutes of menus in total, spread over the game. No grind.

---

## 5. Gold, silver and Gold Fiend

### Fixed gold [data, scripts]

| Source | Gold |
|---|---|
| Chests: Sylvan Shrine 2, Secret Shrine back room, Duma Temple 4 | 3 |
| Drops: Grieth, Nuibaba's Cantor, Jerome, Garcia, Jamil, Seaway 6 | 6 |
| Mila's Bounty (free DLC gift 3): Gold Purse | 5 |
| Thabes B7: Gold Purse | 5 |
| Faraway Frontiers quest | 3 |
| **Total** | **22** |
| Exotic Spice sold at 3 gold: Desaix's Fortress, Grand Duke of Dairy, A Fishy Request | 9 |
| **Total with spices** | **31** |

The wiki also lists gold in Duma Tower. The data read here does not show it: **UNSETTLED**.

### Repeatable income

| Source | Per run | Gold value | Time |
|---|---|---|---|
| **Wealth Before Health** (DLC) | about 8 waves x 61 + 67 from the starters = 555 silver, plus 0.56 gold | about 1.7 | 12 min, dangerous |
| **Wretches and Riches** (DLC) | 10 x 50% x 20 + 2 x 30 + 4 x 21 = **243 silver** | 0.49 | 5 min, safe |
| Thabes B9 springs, grass | (3 + 2 + 1) x 16.7% = 1.0 gold | 1.0 | a full descent |
| Lost Treescape grass | 30 to 80 silver, 0.4% gold each | about 0.3 | 10 min |
| Any shrine with grass | 12 to 30 silver | under 0.1 | on the way |

- Wretches odds: ten ordinary foes keep their purse half the time; two have a Purse+ one time in three and a plain purse otherwise; the four thieves always carry one. [scripts; settles the open item in `endgame.md` A5. It assumes one comparison code means "not equal", as it does in the other scripts]
- Leaders in Wealth Before Health carry gold only from wave 5 on: 9%, then 19% from wave 7. Early waves always bring Purse+ or Purse++.
- 500 silver buys 1 gold. One gold sells for 100 silver.

### Gold Fiend: 30 gold held at once [code: at least 30]

- **Do it before the Regalia and relic evolutions**, because spending makes the count start over. Accolades stay once earned.
- Everything fixed and unspent is 31. Spending even 2 gold on weapons means extra farming.
- From N gold short: N / 1.7 runs of Wealth Before Health, or N x 500 / 243 = 2.1 x N runs of Wretches and Riches.
- Example, 10 short: 6 Wealth runs (1 h 15) or 21 Wretches runs (1 h 45).
- If the Regalia are already paid for (14 gold), selling a spare relic or weapon helps little: payout is half.
- The last gold of the fixed list sits in Act 6, so plan the accolade there.

SF's shortcut: save, sell valuables to reach 30, get the accolade, then load the save. Accolades are stored outside the save slots (DAT-24). It uses only in-game saves. **Owner decision**; the plan above doesn't need it.

---

## 6. Seasoned Hero 500 and Indomitable Army 2000

**What counts** [code 2feb7c]: **each combat between two units**, whoever starts it, in any battle. Not maps, not strikes. A healing spell is not a combat. Both armies share the number.

- Rule of thumb: about 2 combats per enemy, one on your turn and one when it attacks.
- Fixed story battles have about 700 foes. With one visit to each shrine about 1,000 are fought by the ending: **1,500 to 2,000 combats**. This is a judgement, not a count.
- So 500 arrives by itself in Act 3 or early Act 4. 2,000 arrives near the end of Act 5 or in Act 6.

| Place to finish it | Combats per visit | Time |
|---|---|---|
| Secret Shrine | 19.3 foes x 2 = 39 | 30 min |
| Fear Mountain areas 5 and 6 | 44 foes x 2 = 88 | 60 min |
| Lords of the Grave | 10 turns, about 30 | 15 min |
| Band of Bandages | 10 foes, about 20 (they strike back) | 5 min |

If 300 are missing after Act 6: 300 / 20 = 15 runs of Band of Bandages, 75 minutes. It counts for Undertaker at the same time, so do both together. To raise the number, chip with weak weapons.

---

## 7. Unbreakable Bonds: 20

**What counts** [code 2d8840 to 2d8b54]: the counter goes up by one when you read the **last** base conversation of a character. Unlock at 20. About 30 characters have a series, so 10 can be missing. Support conversations don't count.

Numbers are the act that opens each talk. "after X" means the talk also needs that battle.

| Alm's army | Talks | Celica's army | Talks |
|---|---|---|---|
| Lukas | 1, 1 after South of Zofia, 3 | Mae | 2, 3, 4 after Dolth Keep |
| Gray | 1, 1, 3, 4 | Boey | 2 after Pirate Throne, 3, 4 after Dolth Keep |
| Tobin | 1, 1, 3, 4 | Genny | 2, 3, 4 |
| Kliff (with Alm only) | 1, 3, 4 | Saber | 2 after Pirate Throne, 3, 4 |
| Faye (with Alm only) | 1, 3, 4 | Leon | 2, 3 after Zofian Coast, 4 |
| Silque | 1, 3, 4 | Valbar | 2, 3, 4 after Dolth Keep |
| Clair | 1, 3, 4 | Kamui | 2, 3, 4 after Dolth Keep |
| Python | 1, 3, 4 | Atlas | 3, 3 after Grieth, 4 |
| Forsyth | 1, 3, 4 | Palla | 3, 3 after Grieth, 4 |
| Clive | 1, 3, 4 after Dragon's Maw | Catria | 3, 3 after Grieth, 4 |
| Mathilda | 3, 4, 4 after Rigel Plains | Jesse | 3, 3 after Grieth, 4 |
| Luthier | 3, 4, 4 after Rigel Plains | Est | 3, 4, 4 after Dolth Keep |
| Delthea | 3, 4, 4 after Rigel Plains | Sonya or Deen | 3, 4, 4 after Dolth Keep |
| Tatiana | 4, after Rigel Falls, after Rigel Castle | Nomah | 4, after Mire Boneyard, after Duma Gate |
| Zeke | 4, after Rigel Falls, after Rigel Castle | Conrad | 4, 4 (story flag), 4 after Duma Gate |

- That is 15 + 15 = 30 series. Lukas closes first, in Act 3. The other 19 close in Act 4.
- Units stand in the settlement near the army. Leave and enter again to shuffle who appears. Units still inside a dungeon party don't show up: Evacuate them. [1 src: SF]
- Whether unread talks are lost at an act change is **UNSETTLED**. Read everything in its act.

Time: about 1 minute a talk. 95 talks, so 1.5 hours over the whole game. No battle turns.

---

## 8. Renowned Conqueror: 56,434 renown

### Fixed sources [data placements, scripts]

| Source | Base | On Hard and Classic |
|---|---|---|
| Prologue | - | 88 |
| Act 1 battles | - | 1,506 |
| Act 2 battles | - | 715 |
| Act 3 battles | - | 4,260 |
| Act 4 battles | - | 9,422 |
| Act 5: Berkut 907, last altar 4,125, scripted temple and tower fights | - | 7,917 |
| Fixed one-time dungeon fights | - | 678 |
| Act 6: Seaways 2,905, B5 gate 233, The Creation 1,375 | - | 4,513 |
| Thabes B9 springs | - | 3,038 |
| Recruits | 2,225 | ~2,907 |
| Sub-quests | 4,300 | ~5,912 |
| **Total without any grind** | | **~40,950** |
| Accolades without this one | 33,600 | not multiplied: 33,600 |
| **Everything** | | **~74,550** |

- **56,434 - 40,950 = 15,484 renown must come from accolades.** They offer 33,600. So a 100% file passes the mark by itself, with 18,000 to spare. No renown farming is needed.
- The recruit line leaves out the DLC characters. Roaming groups are also not counted, so the real total is higher.
- At the Act 5 ending, without Act 6: about 33,300 + the accolades. The four ending ones that Hard and Classic give, together with Armistice and Genesis, pay 4,000 + 2,000 + 2,000 + 3,000 + 500 + 1,000 = **12,500**.
- Expect rank 10 in early Act 6, or at the ending if several long counters are already done.

### Best renown per visit, if ever needed

| Place | Renown | Time |
|---|---|---|
| Duma Tower 4 | 912 | 40 min |
| Dragon's Maw, set of 20 | 820 | 12 min |
| Inner Sanctum | 663 | 45 min |
| Fear Mountain 3 + 5 + 6 | 1,106 | 90 min |
| Lost Treescape | 481 | 30 min |
| Nuibaba's witches | 298 | 8 min |
| A glowing rare team | Dracul 303, Titan 296, Guardian 474, Garuda 866, Fafnir 1,224, Balor 1,691, Dagon 2,063 | 10% per entry |

### Sub-quest renown (base)

500 Faraway Frontiers. 300 each: Grand Duke of Dairy, Royal Requiem, Taken Treasure (both), A Few Gears Short, Merchant of Death. 200 each: Corraling Coral, Bargain Bauble, Goylenapped, A Fishy Request, the prisoners. 100 each: Sommelier, Wages of Sin, One Man's Trash, Peace for the Departed, Famished Fisherman, Dried Delicacy, Search of a Son, Mythic Medicine, Clumsy Cleric, Do You Ear. Repeatable quests pay nothing.

One written table gives 2,000 for the prisoners quest. The scripts pay 200.

---

## 9. Meteoric Rise: 5 stats in one level-up

**Rule** [code 1a7964]: at least 5 of the 7 stats (HP to RES) rise in one level-up. RES hardly ever does, so it is 5 of 6 in practice.

Chance per level-up, from personal growths [data]:

| Chance | Characters |
|---|---|
| 10 to 11% | Zeke 10.9, Alm 10.5, Celica 10.0 |
| 7 to 9% | Est 9.1, Conrad 8.6, Mathilda 8.1, Clair 7.6, Luthier 7.5 |
| 4 to 5.5% | Palla 5.3, Silque 4.9, Boey 4.9, Delthea 4.5, Catria 4.5, Sonya 4.5, Jesse 4.3, Mae 4.1, Valbar 4.1 |
| 2 to 4% | Tatiana 3.7, Forsyth, Genny, Saber, Deen 3.0, Kliff 2.9, Lukas, Leon 2.7, Faye 2.4, Kamui 2.3, Python 2.2, Clive 2.1 |
| under 2% | Tobin 1.8, Gray 1.5, Atlas 1.5 |

- Alm alone over 19 level-ups: 1 - 0.895^19 = **88%**. With Celica's 19 as well: 1 - 0.12 x 0.135 = 98%. It comes by itself in Act 2 to 4.
- If it doesn't: hold a Star Jacinth (+30 to all growths) or any shard with several growths during level-ups.
- Capped stats can't rise, so don't leave it to a finished unit.

---

## 10. Archanea's Regalia

| Weapon | Path | Cost |
|---|---|---|
| Gradivus | Duma Temple, area 13 | free |
| Mercurius | Blessed Sword: 30 silver, 1 gold, 1 gold, then evolve 5 gold | 7 gold + 30 silver |
| Parthia | Blessed Bow: 30 silver, 1 gold, 1 gold, then evolve 5 gold | 7 gold + 30 silver |
| **Total** | | **14 gold + 60 silver** |

- [data] SF says 16 gold. The forge table gives 14, checked again on 2026-12-26.
- All three must be in the convoy or on units at the same time. Do it in Act 6, when the convoys have merged and the Blessed Bow (Thabes B6) is in hand.
- Farming 14 gold from nothing: 8 Wealth runs or 29 Wretches runs. The 22 fixed gold cover it, but see Gold Fiend first.
- Order: **Gold Fiend, then Regalia, then relic cleaning (3 gold)**. Total gold ever needed: 30 held, 17 spent.

---

## 11. Mystery Relics: Astra, Luna and Sol

All three held at once. **Rusted copies don't count** [code 167ed0]. Cleaning costs 1 gold each. There is no fixed copy of any of them.

### Every source [data]

| Relic | Enemy drops, per kill |
|---|---|
| Astra | Garuda 0.05%, stronger Gargoyle 0.02%, Deathgoyle 0.02%, Gargoyle 0.01% |
| Luna | **Guardian 1.25%**, stronger Fiend 0.25%, Fiend 0.2% |
| Sol | Balor 0.2%, stronger Mogall 0.08%, Mogall 0.04% |

| Breakables | Chance per drop, for each relic | Drops per run | Per run, each relic |
|---|---|---|---|
| Thabes B9 pots (rusted) | 1 / 385 = 0.26% | 9 | 2.3% |
| Inner Sanctum, type C pots (**finished** relics) | 2 / 1538 = 0.13% | 8 | 1.0% |
| Thabes B10 crates | 1 / 1557 = 0.06% | 3 | 0.2% |
| Astral Temple | 0 | - | 0, against what SF says |

| Kills per visit | Chance |
|---|---|
| Luna: Duma Temple 4 | 1.0% |
| Luna: Duma Tower 4, Lost Treescape, Duma Temple 12 | 0.6% |
| Sol: Thabes B7 hall, B4 well | 0.15% |
| Astra: Duma Tower 2, Sylvan Shrine 2, Fear Mountain 6 | 0.08 to 0.1% |

### Expected effort

One full trip = Thabes to B10, 9 pots, 3 crates and the kills on the way: about 2.6% for each relic, a little more for Luna. For three different items of equal chance p, the average wait is (1 + 1/2 + 1/3) / p = 1.83 / p.

| Method | p each | Trips on average | Time |
|---|---|---|---|
| Inner Sanctum pots only, no fights | 1.04% | 176 | 5 min each = 15 h |
| Thabes B9 pots and crates | 2.5% | 73 | 40 min each = 49 h |
| Both, plus normal play | - | about 170 Sanctum runs | about 14 h |

- **The Inner Sanctum is the best method by time.** Break the type C pots, evacuate, repeat. No battle means no turns. [data for odds, 1 src WOD for the pots being reachable without a fight]
- Those pots also give Dracoshield, Mercurius, Gradivus and Parthia at the same rate. So they may save the 14 gold.
- They also give Astral Shards: type A pots 0.73%, B 1.58%, C 2.6% each.
- **This is the longest grind in the game.** Bad luck is normal: after 176 runs one relic is missing in about four of ten cases. Mark it optional.
- Entering a dungeon also rolls the 10% for a glowing team. A Guardian team is Luna 1.25%.

Skipping it loses 3,000 renown and one accolade. Renowned Conqueror still works: 74,550 - 3,000.

---

## 12. Levels and classes

### Kills for a level 1 to 20 final class (P = 1: Gold Knight, Baron, Bow Knight, Falcon Knight, Priestess) [computed]

| Foe | Exp at level 1 | At level 10+ | Kills for all 19 levels |
|---|---|---|---|
| Tomb Lord L6 (Lords of the Grave) | 54 | 20 (its minimum) | 28 + 50 = **about 78** |
| Entombed L5 (Band of Bandages) | 27 | 6 | 56 + 167 = about 220 |
| Fire Dragon L14 | 46 | 11 | about 130 |
| Necrodragon L18 | 26 | 6 | about 220 |

For P = 2 (Dread Fighter, Sage, Saint, Hero, Princess): Tomb Lord L6 gives 100 at level 1 and 20 from level 10. About 65 kills.

**Below the final class**, one Entombed is a whole level or close to it: Soldier or Cleric L5 100, Mercenary L5 94 to 100, Mage L5 67 to 100, Myrmidon L5 54 to 75, Paladin L5 40 to 57.

### DLC experience maps

| Map | Kills per run | Danger | Use it for |
|---|---|---|---|
| **Band of Bandages** | 10, of which 3 to 5 Entombed | Very low, they run | Base and second classes: 3 to 4 levels a run |
| **Lords of the Grave** | 12 to 20 in 10 turns | High. L6 has 31 ATK | Final classes: about 3 levels a run spread over the team |
| Astral Temple, Inner Sanctum | 24 and 17 foes | Medium, high | Shards more than experience |

- Lords of the Grave: up to two arrive each enemy phase, faster after 4 and 8 kills, and one always after 12. Tomb Lords gain a level per two kills. They pay 27 renown each and don't count for Undertaker.
- Budget for one unit, final class 1 to 20: 78 kills = 5 to 6 full runs = 1.5 hours if it takes every kill.
- DLC turns count for Blitzkrieg. **One or two Band of Bandages runs before the ending are cheap (5 to 8 turns each). The rest waits for Act 6.**

### Without DLC

| Act | Place | What it gives |
|---|---|---|
| 1 | Deliverance Hideout: 11 weak undead | 7 to 30 exp a kill for Villagers and Soldiers |
| 2 | Novis Cemetery: 9 Revenants and the like, always back | 12 to 25 a kill for Mages, Mercenaries |
| 3 | Dragon Shrine (Celica), Sylvan Shrine (Alm) | |
| 4 | Fear Mountain, Secret Shrine: Entombed groups | 40 to 100 a kill for second classes |
| 6 | Thabes B9 | 6 to 21 a kill for final classes |

### Targets

- First promotion as soon as the level allows. Class bases are worth more than the lost level-ups.
- Final class at the first level that allows it, because experience at level 8+ is slow anyway.
- Duma Temple needs strong final classes around level 5 to 10. See `endgame.md` for Thabes.
- Overclass: level 20 in the matching final class (DLC).

### One Dread Fighter lap in Act 6 [computed]

26 level-ups. The Villager, Mercenary and Myrmidon parts take 1 to 2 kills a level on Entombed: about 25 kills, 5 runs of Band of Bandages (10 undead each, half of them Entombed). Dread Fighter 1 to 10 takes about 15 Tomb Lords or 20 Entombed. **About 1 hour a lap for one unit**, gaining around 9 points in each stat at 35% growth.

---

## 13. Suggested order

1. **Before the ending:** never go out of the way, except foods, base talks, the Maw farm if the turn log allows it, and one visit to each shrine. Log the turns.
2. **Ending save** with Blitzkrieg, Cherisher, Conqueror and Fire Emblem earned.
3. **Act 6:** quests and gold from Furia, Seaways, Thabes to B7 (gold purse). Unspent gold plus three spices is about 31: **Gold Fiend**.
4. Regalia with the same gold. Rank 10 follows.
5. Band of Bandages until Undertaker and Indomitable Army are done, with a looping unit taking the kills.
6. Dragons still missing for Dragonslayer, in Thabes.
7. Inner Sanctum for the relics, last, with no time pressure.

| Grind | Budget |
|---|---|
| Gold Fiend, if 10 short | 1 h 15 |
| Undertaker, rest | 1 h |
| Indomitable Army, rest | 1 h, shared with the above |
| Dragonslayer | 3 to 4 h at the Maw, far more in Thabes |
| One team of ten to final class 15+ | 6 to 8 h |
| Mystery Relics | 15 h on average, optional |

---

## 14. UNSETTLED

| Point | Effect |
|---|---|
| Does the Maw roll only the 10% pack at the top level, or smaller ones too? | Waiting time on the map |
| Gold in Duma Tower (wiki only) | Gold Fiend margin |
| One comparison code in the purse script | If read the other way, Wretches gives a different sum |
| Do kills of summoned undead count for Undertaker? | Would make it faster |
| Reaching the type C pots without a fight | One source |
| Combats per map (2 per foe) | A judgement, read the real number in play |
| All times | Budgets |
