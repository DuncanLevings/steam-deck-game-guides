---
id: 03-changes
title: "What Rebalanced Awakening changes"
when: mod:rebalanced-awakening
---

## Difficulty and options

Rebalanced Awakening keeps the story, the maps and the rules of the original game. It rewrites the numbers underneath: units, classes, weapons, enemies and many map goals. In every comparison below, the old value belongs to the original game and the new one to this version (4.21).

### The short version

- **Everyone is weaker, enemies too.** Lunatic enemies have less HP, Strength and Speed. Your own units grow slowly and stop growing sooner.
- **Fewer maps ask you to kill everybody.** Many end the moment the commander falls, so anything you have not picked up by then is lost.
- **New enemies act after you see them.** Waves appear at the start of your turn, not the enemy's.
- **Range is the new danger.** From Chapter 8, some mages hit from 3 to 10 tiles away.
- **Renown gives you a large gift** after Chapter 3, instead of small rewards over the whole game.
- **Galeforce moves.** This skill, a second turn after a kill, now belongs to Olivia's new class.

### Check the installation before you play

Start a fresh save. Then look at two things. Either one being wrong means some files were not copied, and you should install again.

- **Prologue:** Robin's starting skill is **Hit Rate +10**. If it says Veteran, stop.
- **Chapter 5:** Ricken's tome is called **Grafcalibur**. If it says Excalibur, stop.

An old version (3.1) crashed on Paralogue 3 on a real console, and also in the renown list. Emulator players did not report the first crash, and the author believed the second was fixed. Whether 4.21 is free of both in Azahar is unconfirmed. Save before each.

### Lunatic

The author balanced Lunatic to be finished without grinding. Enemy levels in the story are close to the original's, and about four lower on most of the children's maps. The stats behind those levels are much lower.

- Chapter 1 boss: 37 HP and 15 Strength → **33 HP and 12 Strength**.
- Chapter 12 boss: 59 HP and 23 Speed → **46 HP and 16 Speed**.
- Chapter 24 boss: 42 Strength and 38 Defence → **34 Strength and 31 Defence**.

Fewer enemies carry forged weapons, and early ones often have bronze or iron. In return, enemies from the middle of the game hit more reliably (Hit Rate +10 or +20), and more of them heal or carry strong skills.

### Lunatic+

Lunatic+ gives every enemy two random extra skills. This version changes no program code, so the mode should still open after a Lunatic clear and work the same way. **No player report of anyone playing it here was found.** See [Lunatic+](hb:15-lunatic-plus#the-seven-skills).

## Combat rules

The formulas are the same. What you put into them is not.

### Doubling and damage

A unit strikes twice when it is at least 5 Speed faster. Enemy Speed is much lower here, so more of your units double. Your own Defence is lower too, so a single hit still hurts. Frederick is the clearest case: Defence 14 → **9** when he joins.

### Pair Up gives less

A partner adds a bonus from their class, plus one from their own stats ([Pair Up](hb:06-pair-up#what-a-partner-gives)). The class bonus is now smaller and usually covers one or two stats.

| Partner's class | Bonus, old → new |
|---|---|
| Lord | Speed +3, Luck +3 → **Speed +2** |
| Great Lord | Speed +4, Luck +4 → **Speed +2, Luck +6** |
| Cavalier | Strength +2, Skill +1, Speed +1, Defence +2 → **Strength +2** |
| Great Knight | HP +1, Strength +3, Defence +3 → **HP +1, Defence +2** |
| Knight | Strength +2, Defence +4 → **Defence +2** |
| General | Strength +3, Defence +5 → **Strength +2, Defence +2** |
| Swordmaster | Speed +5, Luck +3 → **Strength +2, Speed +2** |
| Hero | Skill +3, Speed +3, Defence +2 → **Skill +4, Speed +2** |
| Mage | Magic +4, Skill +2 → **Magic +2** |
| Sorcerer | Magic +3, Defence +2, Resistance +3 → **Magic +2, Skill +4** |
| Cleric, Priest | Magic +2, Luck +2, Resistance +2 → **Luck +6** |

- The class part never gives more than +2 Strength, Magic, Speed or Defence. Large bonuses are left only in Skill (+4), Resistance (+4) and Luck (+6).
- You can no longer make a frail unit safe by standing a Knight behind it. Use the partner for attack or Speed, and keep frail units out of range.
- Archers, Mercenaries, Assassins and Heroes give Skill +4. Skill raises Hit and the chance of [Dual Strikes](hb:06-pair-up#dual-strike-and-dual-guard).

### Reinforcements arrive on your turn

In the original's Lunatic, new enemies appear at the start of the enemy turn and attack at once. Here, every wave in the story and in the paralogues appears at the **start of your turn**. You always get one turn to kill them, block them or step back.

- Some waves also change their turn, size or place. Follow the chapter, not a plan written for the original.
- Chapter 5 and Paralogue 14 have **no reinforcements** at all.
- The paid extra maps at the Outrealm Gate keep the old rule on most of their waves: **new enemies there still attack at once**.

See [Reinforcements](hb:05-lunatic#reinforcements).

### Attacks from 3 to 10 tiles away

In the original, tomes with this range appear only from Chapter 21. Here they start in Chapter 8:

- **Chapter 8:** four Dark Mages with Mire, who fire from turn 1 and never move. Each hits for 22 before Resistance.
- **Chapter 14:** one Sage with Meteor. **Chapter 15:** the boss, with Bolting.
- **Chapter 17:** the boss and two Valkyries, with Meteor and Bolting.
- **Chapter 20:** four mages near the throne, with Meteor, Tornado and Fenrir.
- **Chapters 21, 23, 24 and 25:** Mire, Tornado and Fenrir. The original already had Mires in Chapters 21 and 25.

What it means in play:

- Check the enemy range before every turn ends. A back row is not automatically safe.
- Two such mages on one weak unit usually means a death. Never leave anyone with low Resistance in both ranges.
- These tomes cannot hit nearer than 3 tiles. Some of the mages also carry a normal tome, so look before you walk up.

More in [Long-range magic](hb:16-dangerous-weapons#long-range-magic).

### Monsters rarely miss

Risen, the undead enemies, fight with claws. Their Hit goes from 75 (Blighted Claws) and 65 (Blighted Talons) to **125**. Do not rely on dodging them. Two monster classes are weaker instead: a Revenant now has 5 HP, and an Entombed has 80 HP but no Defence and moves 4 tiles instead of 6.

## Units and classes

### Growths, starting stats and caps

At each level a unit has a chance to gain each stat. That chance, the **growth**, is the unit's own number plus one from the class.

- **Class growths fall sharply.** Cavalier: HP 45 → **10**, Strength 20 → **15**, Speed 20 → **10**. Sorcerer: HP 45 → **0**, Defence 10 → **5**, but Magic 20 → **25**. Luck now has a class part in most classes, up to 20; it had none before.
- **Personal growths mostly stay.** Lissa, Miriel, Ricken, Maribelle and Tharja lose 10 HP and gain 10 Speed. Lissa and Maribelle also gain 10 Strength, Ricken 10 Magic. Cherche gains 10 Magic. Donnel loses 10 HP and 25 Luck.
- **Starting stats are not simply lower.** Most first-army units join with about 5 more HP. Classes built on Defence lose some of it, and most units gain Luck.

A **cap** is the highest value a class allows. Most caps drop by a fifth to a third. HP stops at 80 for every promoted class in the original. Here it stops between 50 and 70.

| Class | Strength, Speed and Defence caps, old → new |
|---|---|
| Great Lord (Chrom) | 43, 41, 42 → **30, 34, 29** |
| Grandmaster | 40, 40, 40 → **31, 29, 28** |
| General | 50, 35, 50 → **38, 27, 40** |
| Swordmaster | 38, 46, 33 → **30, 36, 27** |
| Wyvern Lord | 46, 38, 46 → **33, 29, 35** |
| Hero | 42, 42, 40 → **32, 32, 30** |

What it means in play: no unit becomes untouchable. Spread experience over a solid team, and use stat boosters on units that still have room. Every [class card](db:classes/class-great-lord) lists its own numbers.

### Class changes to know

- **[Great Lord](db:classes/class-great-lord):** swords and lances → **swords and bows**. Movement 6 → **7**. Chrom can hit from 2 tiles, but has no lance against swords. No other player class changes its movement.
- **[General](db:classes/class-general):** gains swords, on top of lances and axes.
- **[Griffon Rider](db:classes/class-griffon-rider):** gains swords, on top of axes.
- **[Priest](db:classes/class-priest)** (men only): gains swords, so he can fight before promotion.
- **[Tactician](db:classes/class-tactician):** the level 1 skill is Hit Rate +10 instead of Veteran.
- **[Dark Flier](db:classes/class-dark-flier):** the level 15 skill is **Shadowgift instead of Galeforce**. Shadowgift lets a unit who is not a dark mage use dark tomes.

### Dance Fighter, the new class

In the original a Dancer never promotes. Here :spoiler[Olivia] can use a Master Seal and become a **[Dance Fighter](db:classes/class-dance-fighter)**.

- Swords only, 6 movement. Caps: Strength 30, Speed 38 (the highest of the normal classes), Defence 27.
- Skills: **Astra** at level 5 (may strike five times at half damage), and **[Galeforce](db:skills/skill-galeforce)** at level 15 (one more action after a kill, once per turn).
- The class description says she still dances. The game's data agrees, but it is unconfirmed in play.

Galeforce is no longer learned by Pegasus Knights through Dark Flier. In the original, any woman who reaches that class can have it. Here plan for one user, plus a child who inherits it. Ignore advice elsewhere that builds a team on it.

### New class choices

A Second Seal lets a unit move to one of a few classes ([Second Seal](hb:07-classes#second-seal)). These sets differ:

- **Robin:** the data now names Tactician, Dark Mage and Mercenary. In the original those places are blank, because Robin can enter almost any class. Whether that wide choice remains is unconfirmed: look at the list before you spend a seal.
- **Donnel:** Cavalier instead of Fighter.
- **Panne:** Barbarian and Cavalier instead of Wyvern Rider and Thief. Barbarian is otherwise for men only, so check that it works before relying on it.
- **Nowi:** Mercenary instead of Mage.
- **Cherche:** Dark Mage instead of Troubadour.
- :spoiler[Basilio: Archer instead of Fighter. Flavia: Wyvern Rider and Myrmidon instead of Thief and Knight. Emmeryn: Myrmidon instead of Troubadour.]

### Characters who change

- **[Robin](db:units/unit-robin):** starts with Hit Rate +10 instead of Veteran. Veteran gave half again as much experience while paired. Robin now earns experience like everybody else and will not race ahead of the army.
- **[Frederick](db:units/unit-frederick):** HP 28 stays, Strength 13 → **11**, Defence 14 → **9**. He still carries the first maps, but he can be killed. See Steve, below.
- **Virion, Stahl and Lon'qu** join one level higher: 3, 3 and 5. Sully and Stahl can both use better swords and lances (rank D) from the start. Sully brings an Iron Lance, Stahl an Iron Sword.
- **[Ricken](db:units/unit-ricken):** joins with Grafcalibur instead of Elwind.
- **[Maribelle](db:units/unit-maribelle):** Magic 5 → **9**, Speed 6 → **10**, and she already knows Rally Resistance.
- :spoiler[Olivia joins with a Rapier instead of an Iron Sword.]
- :spoiler[Henry joins promoted, as a level 1 Sorcerer instead of a level 12 Dark Mage. Magic 13 → 21, Speed 8 → 16.]
- :spoiler[Lucina: HP 28 → 36, Strength 10 → 13, Defence 9 → 10.]
- :spoiler[Every other child has 3 points more in every personal starting stat.]
- :spoiler[Basilio also knows Counter. Flavia also knows Axebreaker. Basilio starts with rank A in axes and bows, Flavia in swords and axes.]

## Weapons and items

Might (Mt) is the damage a weapon adds. Hit and Crit are its chances to land and to strike for triple damage.

### Bows, wind and fire

- **Every bow gains 3 might.** Iron 6 → **9**, Steel 9 → **12**, Silver 13 → **16**, Brave 10 → **13**. Archers are real attackers, and so are the enemy's. Keep fliers well away.
- **[Wind magic](db:items/item-wind) no longer hurts fliers more.** This goes for Wind, Elwind, Arcwind, Rexcalibur and Forseti. Against Pegasus Knights and Wyvern Riders use bows or Grafcalibur.
- Fire and wind tomes gain 1 might each: Fire 2 → **3**, Elfire 5 → **6**, Arcfire 8 → **9**, Bolganone 12 → **13**, Valflame 16 → **17**, Wind 1 → **2**, Elwind 4 → **5**, Arcwind 6 → **7**, Forseti 14 → **15**. Rexcalibur stays at 10.
- The data also gives Wind, Elwind and Arcwind +2 Speed, but not the setting that makes such bonuses work on other weapons. Don't count on it.

### Renamed weapons

These old special weapons have a new name and usually a new job. Ranks go from E (anyone) up to A.

| Old → new name | What it is now |
|---|---|
| Excalibur → [Grafcalibur](db:items/item-excalibur) | Mt 13 → 8, Crit 30, 40 uses, rank A → D. Hurts fliers. By the data, only Ricken and :spoiler[Walhart] can use it |
| Eirika's Blade → [Rapier](db:items/item-eirikas-blade) | Mt 5, Crit 10, 35 uses, rank E. Hurts armour and riders. No longer strikes twice. By the data, only :spoiler[Olivia and Owain] can use it. Chrom's own Rapier is a separate weapon |
| Alm's Blade → [Barrier Sword](db:items/item-alms-blade) | Mt 15, Hit 90, range 1 → 1 to 2, 30 uses. Defence and Resistance +5. Deals magic damage |
| Imposing Axe → [Barrier Axe](db:items/item-imposing-axe) | Mt 14 → 19, Hit 35 → 80, range 1 to 2, 30 uses. Defence and Resistance +5 |
| Roy's Blade → [Zanbato](db:items/item-roys-blade) | Mt 8, as before. Described as strong against beasts and riders |
| Titania's Axe → [Dragon Axe](db:items/item-titanias-axe) | Mt 12 → 20. Described as strong against dragons |
| Orsin's Hatchet → [Pugi](db:items/item-orsins-hatchet) | Mt 4 → 12, Crit 5 → 30, range 1 to 2, rank D → B |
| Sigurd's Lance → [Jousting Lance](db:items/item-sigurds-lance) | Mt 14 → 25, Hit 95, Crit 15. **One use** |
| Underdog Bow → [Ballistician Bow](db:items/item-underdog-bow) | Mt 9 → 16, range 3 to 6, 20 uses, rank C. The text says Archer classes only |
| Micaiah's Pyre → [Meteor](db:items/item-micaiahs-pyre) | Mt 10, Hit 70, range 3 to 10, 3 uses, rank C |
| Katarina's Bolt → [Bolting](db:items/item-katarinas-bolt) | Mt 12, Hit 60, Crit 25, range 3 to 10, 3 uses, rank C |
| Celica's Gale → [Tornado](db:items/item-celicas-gale) | Mt 12, Hit 80, range 3 to 10, never wears out. Hurts fliers and dragons |
| Aversa's Night → [Fenrir](db:items/item-aversas-night) | Dark. Mt 16, Hit 85, range 3 to 10, never wears out. No longer drains HP |
| Superior Jolt → [Purge](db:items/item-superior-jolt) | Mt 16, Hit 85, Crit 30, range 1 to 5, drains HP. An enemy weapon |
| Goddess Staff → [Valkyrie](db:items/item-goddess-staff) | Heals every ally fully. 1 → 3 uses, and it reaches the whole map |
| Soothing Sword → Sword of the Forest | Name only |

**Zanbato and Dragon Axe:** the text promises extra damage, but the game's data holds no such effect for either. The combat forecast settles it before you attack. Treat an enemy's Zanbato as dangerous to riders until you have seen its number.

### Legendary weapons

- **More range:** Hauteclere and Armads reach 1 to 2 tiles instead of 1. Goetia reaches 1 to 3 instead of 1 to 2, but has 20 uses instead of 25.
- **Hauteclere:** Mt 21 → **15**. It gives Defence and Resistance +5 and can no longer be used to heal.
- **Armads:** Mt 17 → **14**. Defence +5 → **Luck and Resistance +10**.
- **Gradivus:** Mt 19 → **15**. Still heals its user fully.
- **Mercurius:** Mt 17 → **15**, Crit 5 → **10**.
- **Sol Katti:** Mt 8 → **15**, Crit 50 → **10**, Hit 100 → **95**. No Resistance bonus. Hurts dragons, and its description still limits it to Myrmidon classes.
- **Tyrfing:** Resistance +5 → **+10**. **Mystletainn** and **Mjölnir:** Skill +5 → **+10**.
- **Ragnell:** Hit 70 → **75**, 25 → **50** uses. **Amatsu:** Hit 60 → **75**, 30 → **50** uses.
- **Missiletainn:** 35 → **50** uses and no Skill +1. By the data it can now trigger both Sol (heal by half the damage) and Luna (ignore half the enemy's Defence).
- **Double Bow:** range 2 to 3 → **2 only**.

### Other changes

- **Finn's Lance:** strikes twice and gives Luck +10. Hit 85 → **75**, Crit 10 → **0**.
- **Wilderwind:** strikes twice. Mt 2 → **8**, Hit 70 → **95**, 5 → **30** uses, rank D → **C**. Not strong against fliers any more.
- **Wyrmslayer:** Mt 8 → **10**. **Levin Sword** and **Longbow:** 25 → **30** uses. **Nosferatu:** 20 → **30** uses. **Mire:** Hit 65 → **70**.
- **Beaststone** (Panne): Strength +3 → **+5**, Skill and Speed +5 → **+6**, Defence +1 → **+4**, Resistance 0 → **+2**. She can stand in the front line.
- **Beaststone+:** Strength +5 → **+7**, Defence +4 → **+6**, Resistance +2 → **+4**, Luck +6 → **+4**.
- **Physic**, the staff that heals from afar: rank C → **D**, so healers use it much sooner.
- **Ward** and **Pure Water:** Resistance +5 → **+7**, fading each turn.
- **Tree Branch:** a joke stick that is now one of the best swords. Mt 2, range 1 to 2, strikes twice, Skill +95, Speed +10, Defence +3, 20 uses, rank E. It hurts fliers and armour, and can trigger Astra. You get one from renown.

### Shops and gold

- **[Rescue](db:items/item-rescue) costs 3,840 instead of 1,280.** The staff pulls an ally out of danger, so still own one. The renown gift includes one free.
- **[Nosferatu](db:items/item-nosferatu) is gone from every shop.** One comes from renown. Two wandering merchants, at the Chapter 9 and Paralogue 3 locations, can still have it by chance. A run built on this draining tome is no longer easy to supply.
- **Physic is sold from Chapter 13**, in Nosferatu's old place. The merchants at the Chapter 4 and Chapter 7 locations can have it earlier, instead of a Wyrmslayer and a Rescue.
- **[Bullion](db:items/item-bullion-l) sells for half:** small 1,000 → **500**, medium 5,000 → **2,500**, large 10,000 → **5,000**. Seals still cost 2,500, so plan purchases ([What to buy](hb:11-money-and-forging#what-to-buy)).
- Small price changes: Hand Axe 750 → **700**, Longbow 2,150 → **2,400** and Levin Sword 1,600 → **1,920**, both with more uses.
- **Reeking Box**, which calls a battle on the world map: base price 500 → **50**. On your difficulty that means 480 instead of 4,800.
- **Random finds** look plainer. The data marks which items can turn up by chance, and the odd named weapons have been swapped for bronze and iron weapons, basic staves and tonics. That is unconfirmed in play.

## Chapters and side maps

### New goals

A map won by **defeating the commander** ends when that one enemy dies, even with others still standing.

- **Changed from "defeat everyone":** Chapters 1, 2, 4, 5, 6, 7, 8, 9, 11, 12, 15 and 24, Paralogue 17, and the second half of Chapter 23.
- **Not changed:** the two opening maps, all other chapters, and Paralogues 1 to 16.

::callout[On these maps, open every chest, visit every village, recruit everyone and kill every enemy who drops something before you touch the commander. Commanders often walk towards you. Keep strong counter-attackers out of their reach until you are ready.]{type=missable}

### Steve

**Steve** is a new enemy: a Swordmaster, a fast sword fighter, with a Rapier. That weapon does triple might against armour and riders.

- He first appears in the **Prologue**, near the canal, and moves on turn 1. He hits Frederick for 18 twice, and Frederick has 28 HP. **He kills him in one round.** Keep Frederick out of his reach.
- Steve drops a small Bullion there.
- He returns in Chapters 14 and 20, stronger each time. An unnamed copy guards the boss in Chapter 25.
- In Chapter 4 the enemy leader Marth also carries a Rapier and kills Frederick the same way. Marth starts moving on turn 5.

### The early chapters

- **Chapter 1:** one more enemy, an Archer in the north-east who moves on turn 1.
- **Chapter 2:** the Iron Lance and Iron Sword drops are gone.
- **Chapter 4:** a healer with Physic stands by Marth and undoes your damage. Kill her for the staff.
- **Chapter 5:** nobody comes from the forts, so the Hand Axe drop is gone. The waiting Wyvern Riders fly at you instead: two on turn 2, the boss and two more on turn 3.
- **Chapter 6:** four **Assassins** replace the Thieves. They have **Pass**, which lets them walk through your units, so blocking a doorway fails. Keep a guard next to the person you protect and kill each Assassin as it arrives. The boss hits harder, with 30 magic attack instead of 25.

### The middle chapters

- **Chapter 9:** the boss has Gradivus, with range 1 to 2. Healers with Physic support him. An Elfire replaces the Hand Axe drop.
- **Chapter 11:** five extra enemies wait in the north-west corner and charge on turn 5. One of the enemies who drops an item also leaves a Steel Sword.
- **Chapter 12:** four War Clerics heal from the ship. The boss strikes twice.
- **Chapter 13:** five Snipers with Longbows and two Nosferatu users guard the bridge.
- **Chapter 14:** new named guards. New drops: Meteor and a medium Bullion.
- **Chapter 15:** four fast Assassins with Pass. The boss drops Bolting and Hammerne instead of a Master Seal.
- **Chapter 16:** the southern wave starts a turn earlier. Extra drops: a second Concoction and a Shockstick.
- **Chapter 17:** new drops: two Meteors and a Bolting. On **turn 18**, seven Snipers and a Meteor mage appear on your starting tiles. Nobody should still be there.

### The late chapters

- :spoiler[Chapter 18: Yen'fay and his guards leave their post on turns 6 and 7 and attack. The Silver Axe drop is gone.]
- :spoiler[Chapters 19 and 20: Walhart has Vantage+ and always strikes first in range. Hit him from outside his range.]
- :spoiler[Chapter 20: a new throne guard. New drops: Pugi, Killer Axe, Superior Axe, Catharsis, a second Elixir and a second large Bullion. The Bolganone and Physic drops are gone.]
- :spoiler[Chapter 22: the twelve Deadlords are level 20, and each carries and drops a legendary weapon or staff. All twelve charge on turn 5, not turn 3. The twelve: Gáe Bolg, Mystletainn, Helswath, Valkyrie, Yewfelle, Mjölnir, Gungnir, Forseti, Balmung, Book of Naga, Valflame and Tyrfing. The Recover staff is gone.]
- :spoiler[Chapter 23: the Wyrmslayer and Silver Axe drops are gone.]
- :spoiler[Chapter 24: an enemy healer who never moves can heal the whole enemy army from anywhere. Finish enemies you have wounded.]
- :spoiler[Chapter 25: waves come more slowly, on turns 5, 7 to 12, 14 and 16. Aversa has Vantage+. Extra drop: Catharsis.]
- :spoiler[Endgame: Grima has Vantage+ too and hits far more often (Hit 80 → 115), but his stats are much lower: Strength 50 → 41, Speed 45 → 33, Defence 50 → 30.]

**Vantage+** means the enemy strikes first even when you attack. Attack from outside their range, or with somebody who survives the hit.

### Side maps

- **Paralogues 1 to 17** keep their recruits, and all but Paralogue 14 keep their items.
- **Paralogue 2:** in one case, talking to Anna can make her leave the map. When exactly is unconfirmed. Don't talk to her while the village still needs guarding.
- **Paralogue 3:** the villagers no longer run about. Ring them and defend.
- **Paralogue 14:** the event that opens the later villages is missing. Their Speedwing, large Bullion and Valkyrie staff look impossible to get. This is unconfirmed in play. The first village and the recruit still work.
- **Paralogues 18 to 23:** in the original these need SpotPass, an old online service. Here they are ordinary side maps that open after Chapter 25, so they belong to your 100%. The author's list of changes says so too, but we found nobody who describes playing them. If they don't appear, skip them. They add six recruits: :spoiler[Gangrel, Walhart, Emmeryn, Yen'fay, Aversa and Priam].

### The paid extra maps

The mod does not include any of these maps, so placements, events and rewards are the original's. The enemies use the new classes and are weaker, and so are you. Read [the Outrealm Gate](hb:13-outrealm-gate#the-maps-in-order) for the maps themselves.

- **Four maps may be broken.** Three weapons (Tyrfing, Mystletainn and Gáe Bolg) had their internal names changed, but Lost Bloodlines 3 and Rogues & Redeemers 1 to 3 still ask for the old ones. The program has no answer for a missing weapon, so those maps will probably crash while they load. Whether the emulator gets past that is unknown. Players mentioned bugs in these maps in version 3 without details. **Save before each one.**
- **Dread Scroll:** in the original it makes a man a Dread Fighter. That class is replaced by Dance Fighter, so the scroll gives a man that class instead. Women can't use it. The two Dread Fighter skills, Resistance +10 and Aggressor, have no class to teach them.
- **Bride:** this women's class from the Wedding Bouquet was left alone. Its caps stay at 39 to 45, with 80 HP, against about 25 to 40 for everyone else. No other class comes close.

## Renown

Renown is a running score. In the original you gain 10 for a chapter or a world map battle, and rewards unlock at 33 totals between 50 and 99,999. Boots, for example, need 50,000.

**Here all 33 rewards are replaced, and each needs only 1 renown.** By the data, everything is ready as soon as renown opens, after Chapter 3. Think of it as a starting gift.

- **Stat boosters:** 2 Seraph Robes, 2 Speedwings, Energy Drop, Spirit Dust, Dracoshield, Naga's Tear and **Boots** (movement +2).
- **Seals:** 2 Master Seals and 2 Second Seals.
- **Weapon ranks:** 2 Arms Scrolls.
- **Critical weapons:** Killing Edge, Killer Lance, Killer Axe and Killer Bow.
- **Weapons that strike twice:** Brave Sword, Brave Lance, Brave Axe and Brave Bow.
- **Other weapons:** Levin Sword, Longbow, Nosferatu and the Tree Branch.
- **Staves:** Physic and Rescue.
- **Gold:** 4 large Bullions, worth 20,000 together.

How to use it well:

- Collect it before Paralogue 1 or Chapter 4 and hand things out with a plan. Each reward comes **once per file**.
- Put the stat boosters on units you will train to the end.
- Brave weapons need a high rank. They are for later, not for Chapter 4.
- Rescue is the most valuable item early on, because buying one is so expensive.

The original's rewards are gone from this list, including Mercurius, Gradivus, Parthia, the Talisman, the Goddess Icon and the Supreme Emblem. See [Renown rewards](hb:12-renown-and-barracks#renown-rewards).

## What does not change

- **Story, map layouts and recruits.** The same people join on the same maps in the same way. Permanent death works as before.
- **What each skill does.** All skill effects are the same. Only who learns some of them changes: Robin, Dark Flier, Dance Fighter and a few characters above.
- **[Supports](hb:09-supports#earning-points) and marriage.** The same pairs, at the same speed, with the same children. Only the support log is rebuilt, and what that does in play is unconfirmed.
- **Seals and learning levels.** The same prices and level rules. Base classes teach at levels 1 and 10, promoted ones at 5 and 15.
- **[Forging](hb:11-money-and-forging#forging) and tonics.** The same limits and costs.
- **Armouries**, apart from the staff and tome changes above.
- **Experience.** Lunatic still gives little, and world map battles are still a poor place to grind.
- **Which extra skills Lunatic+ can hand out**, as far as the files show.
