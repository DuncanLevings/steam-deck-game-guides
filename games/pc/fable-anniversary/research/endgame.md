# Endgame: the strongest hero

> **Prima (tags PR, PRs, PB, or "Prima") was re-read on 2026-12-23 with the owner's signed-in account, every cited page displayed in full.** Its text is confirmed as cited, but two of its entries stay doubtful: the Harbinger's 135 damage and the extra Sharpening on the Sword of Aeons.

**Vanilla sources do not prove REDUX values.** Written sources describe the unmodded game. REDUX facts appear only where marked [D] or [RX]. Researched 2026-12-23. Source tags are those of [systems.md](systems.md); TA3 and TA4 are in [achievements.md](achievements.md).

## What a finished hero has

- **Everything maxed.** S2 says one hero can max every stat without tricks (1 source). Alignment locks level 4 of good and evil spells (PB), so a full set needs both alignments in turn, if the level is kept. That is not stated.
- **Total experience** [D]: Heroic 351,950 Strength, 330,900 Skill, about 1.45 million Will, so about 2.13 million. REDUX: 877,900, 887,250 and about 3.78 million, so about 5.54 million.
- All 13 permanent elixirs.
- Archon's Battle Armour.
- The best weapon for each use, below.

**Buying order (our recommendation from the sources).** Physical Shield 1, Slow Time 1, Heal Life 1. Then Health, Toughness, Physique and Speed. Then Multi Strike and Enflame. General experience goes to Will last (S1). Both guides back Physical Shield for farming; S1 leans on Slow Time for bosses, S2 on Enflame.

## Weapons

Shown damage is Prima's, checked against S2. Prima doesn't state a difficulty. REDUX figures are stored damage times ten [D], before augmentation bonuses, so compare them only with each other.

| Weapon | Shown damage | Heroic x10 | REDUX x10 | Source, vanilla |
|---|---|---|---|---|
| Solus Greatsword | **314** | 285 | 265 | Lady Grey's gift, or buy in Bowerstone North |
| The Bereaver | 285 on PC (Prima gives 314 on Xbox) | 285 | 280 | Necropolis Demon Door, for all your keys |
| Murren Greathammer | 270 | 270 | **304** | 20-key chest, Guild |
| The Sentinus | 255 | 255 | 258 | Temple of Avo |
| Murren Greataxe | 240 | 240 | 248 | 15-key chest, Hook Coast |
| Sword of Aeons / Avo's Tear | 230 | 230 | 240 | Story choice |
| Katana Hiryu | 215 | 195 | 195 | 15-key chest, Bowerstone Manor |
| The Harbinger | **conflict**: 135 Prima, 198 S2 | 180 | 232 | Sword in the Stone |
| The Avenger | 180 | 180 | 270 | 30-key chest, Lost Bay |
| Cutlass Bluetane | 165 | 165 | 178 | Greatwood Caves Demon Door |
| Ronok the Axe | 165 | 150 | 166 | Grey House Demon Door |
| Dollmaster's Mace | 135 | 135 | 135 | Abandoned Road Demon Door |
| Wellow's Pickhammer | 120 | 120 | 105 | Greatwood Gorge Demon Door |
| Frying Pan (4 empty slots) | 100 | 100 | 160 | Hidden Booty Hunt |
| Skorm's Bow | **264** | not decoded | not decoded | Chapel of Skorm |
| Arken's Crossbow | 220 | not decoded | not decoded | 15-key chest, Darkwood Lake (Prima's weapon page says Darkwood Marshes, its achievement page the Lake) |

The Harbinger and Avenger rows assume `LEGENDARY_LONGSWORD` and `_02` in that order. The Lost Bay chest confirms `_02` is the Avenger. Prima's Harbinger row repeats the Master Longsword's numbers, so it is probably a misprint. S2's 198 is the stored 180 plus the 10% of the Sharpening that Prima lists on it, the same sum that gives the Solus, Katana Hiryu and Ronok figures (our reading).

- **Heaviest hit, vanilla**: Solus Greatsword (S2 and Prima). Needs Physique 3.
- **Best light weapon**: the Sword of Aeons or Avo's Tear. Both carry Health, Mana and Experience augmentations; Prima gives the Sword of Aeons an extra Sharpening. S1 and S2 call the two swords identical.
- **Best ranged**: Skorm's Bow (S2, S1). Four or five shots finish Jack's second phase with Slow Time (S1).
- **REDUX changes the ranking.** The Murren Greathammer has the highest stored damage. The Sword of Aeons, Avo's Tear, the Avenger, the Bereaver and the Harbinger become heavy and need Physique 3 (RX).
- **REDUX moves the chests** [D]: Greathammer behind the Darkwood Marshes Demon Door; Katana Hiryu in a 20-key chest on the Cliffside Path; Arken's Crossbow in a 20-key chest at Darkwood Lake; a legendary repeater crossbow in a 20-key chest in Oakvale. Demon Door legendaries stay put, and the Greataxe stays at Hook Coast.
- Slots: only the Frying Pan (4), master weapons (3) and a gifted Solus (Prima: three empty slots) can be built freely.

## Armour

Archon's Battle Armour totals 1,109, against 900 for plate plus a 100 helm (Prima, 1 source). It comes from the 25-key chest in the Necropolis (S1, S2, Prima). The files call it PLATINUM: the same Necropolis chest holds that five-piece set in both versions. **REDUX raises the chest to 30 keys** [D]. Until then: Bright Plate if good, Dark Plate if evil.

**Key order**: a chest does not use up your keys, but the Necropolis Demon Door takes them all (S2, TA4). Open every key chest (12 in vanilla, more in REDUX), unlock the 30-key achievement, then feed the door.

## Permanent potions

Vanilla: **7 Elixirs of Life and 6 Will Master's Elixirs** in the level files [D]. Matched to S1's maps:

| Elixir of Life | Will Master's Elixir |
|---|---|
| Heroes' Guild Demon Door | Barrow Fields Demon Door |
| Knothole Glade Demon Door | Grey House cellar (Investigating the Mayor) |
| 5-key chest, Greatwood Lake | 5-key chest, Hobbe Cave larder |
| Fishing, Orchard Farm | Treasure cache chest, northern Greatwood (`Greatwood_1`, S1 `mapgreatwoodnorth` point 7) |
| Fishing, Lost Bay | Fishing, Witchwood Lake |
| Fishing, Northern Wastes, two spots | Fishing, Northern Wastes |

- **S1 lists six Elixirs of Life, the files seven.** S1's maps show only two in the north; the files show three (`LostBay`, `NorthernWastes1`, `NorthernWastes3`).
- `SUPER_HEALTH` and `SUPER_MANA` are matched to the elixirs by location, not by an in-game name.
- **REDUX** also has 7 and 6 [D]. The Guild and Barrow Fields Demon Doors no longer hold one; a new 30-key chest in Lychfield Graveyard holds one of each. It raises the cap on elixir gains (RX, D).
- Prima says blueberry pies only restore health. REDUX's readme implies they raise it permanently. Unresolved; keep the cook's pie in Guild Training.
- **Grey House cellar**: starting the investigation while unmarried offers Lady Grey's hand. Accepting leads to the Thunder fight; refusing exposes her (S1). Marrying first and investigating later still opens the cellar.

## Fastest experience

| Method | Verdict | Evidence |
|---|---|---|
| Physical Shield up, farm respawning undead to a high multiplier. Lychfield and the Old Graveyard Path first, Necropolis later | **Intended** | Prima describes the shield's multiplier protection as its design. S2 claims max stats in half an hour at about x125; vanilla, not Heroic. S1 reached x51 in the Necropolis |
| Save every Ages potion, drink them all at the peak | **Intended** | Prima gives the sum: 1,000 times the multiplier. S1, S2 agree. Do not leave the area first: that halves it |
| Experience augmentation or the Sword of Aeons / Avo's Tear equipped | **Intended** | +10% Heroic, +11% REDUX [D]. One is buried in the Darkwood Bordello Demon Door area [D]; Hook Coast sells it |
| Ghost Sword kills | **Intended** | Prima: they pay you |
| Buy Ages potions | **Intended** if stocked | No source confirms steady stock, and Heroic changes it [D2] |
| Fail the Arena on purpose after a hero save, then repeat it | **Ask the owner. Leans exploit** | S1 suggests it. It relies on the hero save keeping rewards while the quest resets |
| Hero save, reload, take the same item again (Ages potions, keys) | **Exploit. Excluded** | S1 `gameplaytips`. Duplicates one-off items |
| Experience grind during the Maze fight at Hook Coast | **Unclassified. Do not route** | TA3 only points to a video, not watched. TA2 says the game has an "exp glitch"; this may be it |

**No source rates these on Heroic or REDUX.** HB says Heroic cuts enemy experience by 40%. Physical Shield 1 costs 3,300 on Heroic and 5,000 in REDUX, not Prima's 900 [D].

## Fastest gold

| Method | Yield | Verdict and evidence |
|---|---|---|
| Arena, all rounds without a break | 28,600 | **Intended**. S1. Killing Whisper adds 10,000 and costs alignment (S1) |
| Marry Lady Grey | 15,000 | **Intended**. S1, S2 |
| Story quests | 20,000 for Jack; 16,000 for Maze | **Intended**. S1, S2, D. **In REDUX the final dragon pays 750,000** [D] |
| Merchant escort, Lookout Point to Orchard Farm | Up to 500 and a gem, repeatable | **Intended**. S1 `maplookoutpoint` |
| Pub games with Slow Time, up to 1,000 a bet | Varies | **Intended**. Prima and S2 both recommend it; the spell works in them by design |
| Bordello ownership | 570 a day, 2,000 in REDUX | **Intended**. S1, D. Keeping it forfeits +400 alignment |
| Rent | See systems.md | **Intended**, slow. REDUX shops pay far more: a Bowerstone North shop 6,500 a day [D] |
| Buy where stock is high, sell where it is wanted | Varies | **Intended**. Prima presents it as the trading system, with Guile and stock setting prices |
| Buy out one shop's emeralds and sell them straight back | About 100,000 | **Ask the owner. Leans exploit**. TA4 calls it a glitch. REDUX's author calls it the buy/sell exploit and cut it (RX). It uses normal pricing rules, so opinions may differ |
| Steal shop stock at night, leave, return, sell it back | Varies | **Intended**. Prima teaches it. Each theft costs 8 alignment [D] |
| Duplicating by hero save | | **Exploit. Excluded** |

## Final weapon choice: Sword of Aeons or Avo's Tear

After the first Jack fight (S1, S2):

| Choice | Result |
|---|---|
| Kill Theresa | Sword of Aeons now. You turn evil at once (S2) |
| Throw the sword into the vortex | Avo's Tear soon after, from The Hidden Sword: Maze's shelves in the Guild, then the empty eastern grave in the courtyard |
| Walk out | S2 mentions it as a third way. Result not stated (1 source) |

**Strongest for the main hero**: nearly a tie. Same damage in both files [D: 23 Heroic, 24 REDUX]. Prima alone credits the Sword of Aeons with an extra Sharpening. S1 and S2 say the swords match. Avo's Tear costs only a short quest and keeps your alignment, so take it unless the Sharpening is confirmed. Prima's own table shows 230 for both, with no 10% added for the Sword of Aeons; it adds none for the Sentinus either, so this settles nothing. Give the other sword to the second hero.

Only one is possible per hero (S1, S2).

## Both endings

After the dragon (S1 `thefinalbattle`, S2 endings, TA3):

| Choice | Meaning | Practical effect |
|---|---|---|
| Throw the mask into the lava | Jack is destroyed for good | None reported |
| Wear the mask | Jack takes the hero over | TA3: afterwards the outfit achievement can no longer be earned (1 source) |

- No source gives a reward for either. S1 says it makes no real difference.
- **Watch the credits to the end** to keep playing (S1, S2). S2 puts them at about 20 minutes. Archon's Folly is then closed.
- **Main hero**: destroy the mask. **Second hero**: wear it.
- Finishing gives the opposite alignment's expressions (TA3, TA4; S1 suggests the same).
- Two REDUX features open late: new enemies and chests after the human Jack fight (RX). Post-Game Encounters adds four fights after the credits (mods-survey.md).

## Open questions

1. The Harbinger's true shown damage, and whether the Sword of Aeons has Sharpening. The weapon records' augmentation fields could settle both.
2. Skorm's Bow and Arken's Crossbow in REDUX: the ranged damage field is not decoded.
3. Whether REDUX still sells Thunder's doll in the vanilla shops.
4. Whether level 4 of opposite-alignment spells can all be owned at once.
5. **Owner decisions**: the emerald resale loop, and repeating the Arena after a hero save.
