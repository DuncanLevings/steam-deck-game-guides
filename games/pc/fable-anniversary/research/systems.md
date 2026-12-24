# Systems

> **Prima (tags PR, PRs, PB, or "Prima") was re-read on 2026-12-23 with the owner's signed-in account, every cited page displayed in full.** No Prima claim here remains unconfirmed; those marked 1 source still rest on Prima alone.

**Vanilla sources do not prove REDUX values.** Written sources describe The Lost Chapters or unmodded Anniversary. REDUX values appear only where marked [D] or [RX]. Researched 2026-12-23.

## Sources

- **S1** GameBanshee, **S2** Gamepressure: `source-notes/raw/`, page named in brackets.
- **PB** Prima Anniversary eGuide, https://primagames.com/eguides/fable-anniversary-eguide/ plus the page path in brackets. Read in the built-in browser.
- **HB** Heroic announcement posted by the officer account Hohbes, 2014-09-05: https://steamcommunity.com/app/288470/discussions/0/613935404068499712
- **RX** REDUX readme, `source-notes/mods/x/redux/readme.txt`.
- **D** Game data: `source-notes/tables.txt`, the level lists, and the hero records (`MAIN_HERO_STATS`, `CHeroExperienceDef`) in the .bin files read with `source-notes/tools/`. Field names come from the def.xml and are not all proven in play.
- **1 source** = nobody else confirms it.

## Experience

Four pools (S2 developing-a-hero, PB `basics/experience-attributes-spells-classes/experience`):

| Pool | Earned by | Spent on |
|---|---|---|
| General | Green orbs from dead enemies. You must collect them | Anything, once that category's own pool is empty (PB attributes) |
| Strength | Melee | Strength |
| Skill | Ranged, and stealth use (S2) | Skill |
| Will | Magic | Will |

- Spend it in the green light in the Heroes' Guild Map Room (PB attributes).
- **Save general experience for Will.** S1 warns that filling Strength and Skill with it leaves later Strength and Skill experience with nothing to buy (`gameplaytips`, 1 source). The costs agree: Will is about four times dearer.
- Food gives a little: carrot 3 Skill, fish 3 Will, red meat 3 Strength, each multiplied (PB `love-life-money-and-fame/personal-appearance`, 1 source).

## Combat multiplier

- Dealing damage raises it. Experience earned is multiplied by it: 40 base at x20 gives 800 (PB `quests-and-combat/combat`).
- It falls over time. A hit drops it to a lower gate; PB's example is 39 falling to 20. The Heroic file has gates near 10, 20, 30, 40 and 50 [D].
- **Leaving an area halves it** (PB, S2 demon-doors).
- **Physical Shield stops hits lowering it** (PB, S2). It also applies to Ages potions, so build it first (S1, PB).
- It decays faster and climbs more slowly the higher it is [D, our reading of `ComboMultiplierMap`].
- Reported peaks: 51 on Necropolis skeletons (S1), about 125 on the undead (S2).
- **REDUX** raises the gates, so one hit costs less, and its Greatwood Caves door needs 24, not 14 (RX).

## Strength, Skill and Magic Power

Seven levels each. Every Heroic cost below matches Prima's table exactly [D, PB attributes]. Chicken costs are the same.

| Ability | Effect (PB) | Heroic costs, levels 1 to 7 | REDUX costs [D] |
|---|---|---|---|
| Physique | About 10% more melee damage a level. Level 3 for heavy weapons | 500, 1,200, 3,000, 9,000, 24,000, 45,000, 86,000 | 1,200, 3,400, 6,000, 22,000, 42,000, 69,000, 150,000 |
| Health | Larger health bar | 400, 1,000, 2,500, 6,000, 13,500, 28,000, 58,000 | 1,200, 3,300, 5,900, 21,000, 41,000, 71,000, 150,000 |
| Toughness | About 7% less physical damage taken a level | 350, 900, 1,800, 4,800, 9,000, 19,000, 38,000 | 1,100, 3,000, 5,800, 20,000, 43,000, 68,000, 150,000 |
| Speed | Faster melee swings and reloads | 350, 800, 1,800, 4,600, 8,700, 21,400, 42,000 | 1,200, 3,150, 5,900, 21,500, 43,000, 71,000, 150,000 |
| Accuracy | Ranged aim and damage, better beheading odds | 400, 1,100, 2,900, 8,000, 20,500, 39,000, 81,000 | 1,200, 3,200, 6,000, 20,000, 44,000, 69,500, 150,000 |
| Guile | Better prices, quieter sneaking, Steal and Lockpick | 350, 900, 2,200, 5,000, 10,500, 27,400, 52,000 | 1,200, 3,100, 5,800, 22,000, 44,000, 71,500, 150,000 |
| Magic Power | Larger Will bar | 500, 1,200, 2,800, 6,200, 11,500, 25,000, 54,000 | 1,100, 3,300, 5,700, 21,000, 42,000, 70,000, 150,000 |

- Stored health at Health 0 and 7: 20 and 130 on Heroic; 18 and 150 in REDUX [D]. Will at Magic Power 0 and 7: 1,000 and 4,500; 980 and 4,200 in REDUX [D].
- **Steal comes at Guile 3** (S1, PB). **Lockpick conflicts**: Guile 6 in S1 `expressions`, 5 in PB.
- **REDUX at Physique 7**: flourishes can become faster double-damage Super Flourishes at multiplier 15 or more; unarmed flourishes can rarely do ten times damage at 10 or more. Toughness 7 resists 45%, down from 50% (RX).

## Spells

Four levels each. Good spells cost evil heroes more, and the reverse. **Level 4 of an aligned spell can be bought only by a hero of that alignment** (PB attributes, 1 source). Whether the level is kept after changing alignment is not stated.

Damage is Prima's, for the unmodded game. Costs are the Heroic and REDUX files [D].

| Spell | Side | Does | Heroic costs | REDUX costs |
|---|---|---|---|---|
| Lightning | none | Auto-aimed bolts that hold enemies still; one more bolt a level. 18/30/40/60 | 0, 5,760, 18,200, 48,000 | 0, 9,000, 20,000, 140,000 |
| Fireball | none | Chargeable blast. 80/180/350/700 | 500, 4,500, 17,800, 54,000 | 900, 12,000, 24,500, 140,000 |
| Enflame | none | Fire burst that knocks enemies back and spares allies. 80/180/300/500 | 3,600, 8,500, 22,000, 58,000 | 4,000, 17,000, 28,000, 150,000 |
| Battle Charge | none | Unblockable rush. 100/170/300/500 | 750, 5,400, 17,500, 52,000 | 3,000, 15,000, 25,000, 150,000 |
| Multi Strike | none | 1 to 4 extra hits on each blow | 1,200, 4,680, 15,700, 43,500 | 3,000, 15,000, 25,000, 150,000 |
| Divine Fury | good | Slow-charging area strike. 200/400/800/1,200 | 4,000, 9,000, 25,000, 66,000 | 4,500, 18,000, 33,000, 166,000 |
| Infernal Wrath | evil | Same as Divine Fury | same | same |
| Assassin Rush | none | Appear behind the target | 400, 2,700, 8,100, 20,000 | 3,000, 12,000, 22,000, 144,000 |
| Berserk | evil | Damage up 25/50/75/100%, unblockable, but you take more | 1,600, 6,210, 20,500, 51,000 | 3,000, 15,000, 25,000, 150,000 |
| Ghost Sword | none | One fighting blade a level; its kills give you experience | 2,500, 6,300, 17,200, 51,500 | 2,500, 11,000, 24,000, 144,000 |
| Heal Life | good | Heals you and allies nearby. Level 2 fully heals most allies | 2,300, 5,850, 15,900, 49,000 | 3,500, 12,000, 22,000, 144,000 |
| Multi Arrow | none | 3 to 6 homing arrows over 1 to 4 shots, each about half damage | 1,000, 5,140, 19,500, 47,000 | 3,000, 15,000, 25,000, 150,000 |
| Physical Shield | good | Damage drains Will, not health; protects the multiplier. No Will regeneration while up | **3,300, 6,500, 20,000, 55,000** | 5,000, 25,000, 50,000, 175,000 |
| Drain Life | evil | Steals health; undead, minions, trolls and balverines can resist. 20/40/60/80 | 2,800, 6,750, 16,500, 44,000 | 3,000, 14,000, 27,000, 144,000 |
| Force Push | none | Throws enemies back; little damage | 600, 3,600, 12,600, 40,000 | 2,500, 12,000, 22,000, 144,000 |
| Slow Time | none | Slows the world, pub games included | 2,000, 6,580, 18,800, 47,500 | 3,500, 15,000, 25,000, 150,000 |
| Summon | good | A wasp that is replaced by whatever it kills; not bosses or huge foes | 1,800, 5,030, 14,400, 46,000 | 3,000, 12,000, 22,000, 144,000 |
| Turncoat | evil | Turns an enemy for a while | 3,200, 6,500, 16,000, 45,000 | 2,500, 12,000, 22,000, 144,000 |

- **Prima's costs are too low for Heroic on two spells**: Physical Shield (900, 5,350, 17,700, 45,500) and Enflame levels 1 and 2 (3,500, 8,100). The Heroic file and HB both say Heroic charges more. Prima's Summon level 4 is also lower, 45,000 against 46,000 in the file; no source explains it.
- The files also hold `RAISE_DEAD`, which no source lists as learnable.
- S2 (fighting) advises mastering three or four spells: Enflame, Multi Strike, Physical Shield, plus Heal Life 1 for escorts. S1 adds Lightning and Slow Time.

## Fighting

(PB `quests-and-combat/combat` unless marked.)

- **Block** cuts frontal damage and leaves most foes open. **Roll** by moving while blocking.
- **Flourish**: land a few hits in a row until the weapon glows. It is unblockable, stronger and wider. A miss or a hit taken loses it; time does not.
- Light, fast weapons suit enemies that block. Heavy ones suit crowds and enemies that don't.
- **Beheading** needs a human target, full charge and manual aim at the head.
- Locked on and blocking, sidestep a swing and hit from behind. S1 uses this on Maze and the last fist fighter.

## Weapons and augmentations

- Materials, worst to best: iron, steel, obsidian, master, legendary. Bows: yew, oak, ebony, master, legendary. Slots: 0, 1, 2, 3; legendaries come filled (PB `weapons-armour-style-cards/weapons`).
- Damage shown in game is ten times the stored number (data.md D4).
- **Binding is permanent** (PB augmentations).

| Augmentation | Effect | Heroic [D] | REDUX [D, RX] | Price, Heroic / REDUX |
|---|---|---|---|---|
| Sharpening | More damage | +10% | +5%, bleed style against flesh | 2,600 / 30,000 |
| Piercing | Weakens armour | not stated | +5% damage too | 2,100 / 26,500 |
| Silver | Extra against balverines and undead | not stated | +5% damage too | 1,650 / 16,000 |
| Flame | Extra against fire-weak foes | not stated | +5% damage too | 1,450 / 12,000 |
| Lightning | Extra against lightning-weak foes | not stated | +5% damage too | 1,550 / 14,000 |
| Experience | More experience | +10% | +11%, +5% damage | 50,000 / 80,000 |
| Health | Heals over time while equipped | 1 every 2 s | 2 every 2 s, +5% damage | 45,000 / 75,000 |
| Mana | Restores Will while equipped | 6 every 0.4 s | 9 every 0.8 s, +5% damage | 45,000 / not in the changed-price list |

Whether two of the same kind stack is not stated.

## Armour

Ratings by full set, head to feet (PB `weapons-armour-style-cards/armour`, 1 source; unmodded):

| Set | Total | Source |
|---|---|---|
| Archon's Battle Armour | 1,109 (111 + 111 + 444 + 388 + 55) | 25-key chest, Necropolis |
| Plate (no head piece listed) | 900 (100 + 400 + 350 + 50) | Shops, from 990 to 7,920 gold a piece |
| Chainmail | 831 | Shops |
| Leather (no head piece listed) | 598 | Shops |

- Holy Warrior and Daemonic helms rate 100 and lean good or evil by 5. They fill plate's missing head slot.
- Bright pieces push alignment up, dark ones down. This changes current, not base, alignment (S1 `mapdarkwoodsouth`).
- How rating turns into damage reduction is not stated.

## Alignment

- Base runs to 2,000 either way [D]. Good: killing enemies, helping. Evil: crime, killing innocents (PB personality-traits).
- Small steps: tofu +5, crunchy chick -5 (PB); REDUX makes both stronger (RX). Theft from a home -5, from a shop -8, vandalism -5, lockpicking -6 [D]. Divorce -600 (PB).
- **Temple of Avo**: donate. The change depends on **base** alignment and is better for evil heroes. Rewards: the Sentinus, lost years, Paladin title. Reported cost: about 32,000 fully evil, 50,000 neutral (S1 `mapwitchwoodwest`; S2 about 50,000). PB gives 50,000 for the Paladin title.
- **Chapel of Skorm**: sacrifice followers. It uses **current** alignment, so wear bright clothes, and works best when good and at night (S1). Rewards: Skorm's Bow, lost years, Necromancer title. Hired bodyguards teleport with you, which makes them easiest.
- Effects: halo or horns (PB), spell prices, expressions, attractiveness to some NPCs.
- Killing Theresa makes you evil at once (S2 battle-jack).
- S1 says good or evil changes little in the story.

## Renown and titles

| Level | Prefix (PB) | Cost from the last level, Heroic [D] | REDUX [D] | Followers, Heroic / REDUX [D] |
|---|---|---|---|---|
| 0 | Unknown | | | 0 / 0 |
| 1 | Unsung | 500 | 500 | 1 / 1 |
| 2 | Recognised | 1,000 | 2,300 | 2 / 2 |
| 3 | Familiar | 1,500 | 4,100 | 3 / 3 |
| 4 | Well-Known | 2,500 | 6,300 | 4 / 5 |
| 5 | Famous | 4,500 | 9,500 | 6 / 7 |
| 6 | Very Famous | 7,500 | 20,000 | 8 / 10 |
| 7 | Legendary | 10,000 | 38,000 | 10 / 16 |

Whether these costs are steps or running totals is not proven.

- Sources: quests, kills, competitions, trophies, marriage (PB). A wedding gives 1,000 (PB, 1 source).
- **Trophies**: use one in a crowd within the time limit. Each pays again only if you beat your best audience. The Guild, Knothole Glade and evening taverns are good (PB).
- **Titles** come from the vendors at Lookout Point and the Arena. Necromancer and Paladin are earned (PB). No source gives them a gameplay effect.
- The field `RenownLossOnDeath` is 100 on Heroic, 300 in REDUX; `MoneyLossOnDeath` is 50 and 500 [D].

## Age, appearance and weight

- Start at 18; each level bought adds 0.7 years; cap 65 (PB, 1 source for the rate; S2 agrees on the cap). **REDUX raises the cap to 110** [D].
- Age changes looks only (PB, S1).
- The temple and the chapel can each take years off once (S2). Save them until you are old.
- **Attractiveness and scariness**: clothes count most, and hair and beards matter too. Tattoos raise scariness and lower attractiveness, and clothing hides them. Alignment, age and weight don't change attractiveness (PB).
- **Weight**: rises only when you eat at full health. Obese takes 25 pies, 27 red meat, 40 fish or 100 beers. It wears off in about two hours (PB); the REDUX figure is ten times faster [D].

## Property and rent

- One marital home a town, and one home for sale in each to start with (PB). Other buildings come up for sale only once empty, which normally means killing the owner (PB, S2). **Albion Deeds removes that need** (mods-survey.md).
- Collect rent at the sign outside. It stops building up at a limit, so visit often (PB making-a-living).
- Better decor or trophies on the walls raise rent and price. Homes sell for what you paid (PB, 1 source).

| Building [D] | Price, Heroic / REDUX | Rent a day, Heroic / REDUX |
|---|---|---|
| Bowerstone South home, basic to best | 1,500 to 4,100 / 1,500 to 6,000 | 75 to 205 / 100 to 500 |
| Knothole Glade home, basic to best | 9,000 to 25,000 / 10,000 to 33,000 | 360 to 1,000 / 375 to 1,200 |
| Hook Coast home, basic to best | 29,000 to 56,000 / 29,500 to 56,500 | 580 to 1,120 / 620 to 2,000 |
| Bordello | quest reward | 570 / 2,000 |
| Bowerstone North shop | 154,000 / 155,000 | 308 / 6,500 |

Check: S1 reports 1,710 every three days from the bordello, which is 570 a day. Home prices match S1's 1,500, 9,000 and 29,000.

## Marriage

(PB `love-friendship-and-marriage`; S2 interacting agrees on the outline.)

1. Find someone who shows a small heart. Alternate flirting, talk and different gifts until it throbs.
2. Give a real wedding ring. You get one proposal per person. Rings are cheaper in Oakvale than in Bowerstone.
3. Own a home in the town, or bring them to one. They propose; accept for a dowry and 1,000 renown.

- Multiple marriages are allowed, one home a town, with no evil penalty.
- Visit, flirt and give gifts, or they divorce you (-600 alignment).
- **Lady Grey** is separate: black rose, a house, the necklace, then beat Thunder. 15,000 dowry (S1, S2). **One-time offer.** REDUX makes her prefer evil, less attractive heroes (RX).

## Boasts

- Extra wagers on a quest, made at the Lookout Point podium or from the quest card. You stake gold and are paid only if you succeed (PB questing).
- Common ones: No Protection (underwear only; **Physical Shield fails it**), Fist Fighter (no weapons or attack spells), Without a Scratch (no damage; Physical Shield helps). Others are quest-specific (PB).
- Stakes and payouts: not stated. Boasts per quest: S1 and `tables.txt`.

## Potions

(PB `quests-and-combat/potions`.)

| Potion | Effect |
|---|---|
| Health, Will | Refill |
| Ages of Might, Skill, Will | 1,000 of that experience times your multiplier |
| Elixir of Life | Permanently longer health bar |
| Will Master's Elixir | Permanently longer Will bar |
| Resurrection Phial | Revives you on death. Most you can hold is nine (S1) |

Elixir gains are capped: 60 stored health and 2,000 Will on Heroic, 200 and 3,500 in REDUX [D]. The gain from one elixir is not stated.

## Saving

- **World save**: outside quests. Keeps everything. **Hero save**: during a quest. Keeps your hero's gear and experience, not the world and not quest items (S1 `thebirthdaygift`, `gameplaytips`).
- Loading a hero save in the original restarts the quest. Exception: Rescue Scarlet Robe has a midpoint in the prison (S1).
- **Anniversary adds checkpoints** that save as you change region during gold and silver quests (PB questing, 1 source). How a checkpoint and a hero save interact, and what a reload keeps, is not stated.
- The Souls of Heroes is three separate quests, so you can world save between choices (S1).
- **Known exploit, excluded**: hero saving after taking an item, then loading to take it again (S1 `gameplaytips`).

## Heroic differences

HB's claims against the files:

| Claim (HB) | Evidence |
|---|---|
| No Resurrection Phials | Store page agrees. **Open**: vanilla chests still hold them (difficulty.md) |
| 40% less experience from enemies | Only HB. Not found in the files read |
| Wraiths double damage, balverines triple, red wasps far more | First balverine 5 to 15 confirms triple [D] |
| Bandits carry better weapons; nymphs and trolls appear sooner | Not checked |
| Shops stock fewer, dearer, weaker potions | Stock differs [data.md D2] |
| Traders pay 50% less | Not checked |
| Physical Shield and Enflame cost more and do less | Costs confirmed [D] |

Ability costs outside those two, elixir locations and housing are the same on both difficulties, as far as the records show.

## Not stated anywhere read

- Boast payouts, elixir size, armour formula, weapon speed figures.
- Whether level 4 of an aligned spell survives an alignment change.
- Rent storage limit.
