# Build candidates: The Convergence 2.2.1

Researched 2026-12-31. **DATA** = this mod's files; **WIKI** = the-convergence-mod.wikidot.com (no version given on class pages); **VIDEO** = published showcase, title and patch only, because YouTube pages gave no text; **INFERRED** = my judgement. Rules and numbers behind this: `systems.md`. Areas and bosses: `stages.md`.

**How to read the numbers.** Attack is one-handed, from `tools/ars.mjs`, without rings or weapon spells. It isn't compared with the game's own screen. Stats are written vig/att/end/vit/str/dex/int/fth and all add up to the level shown. Spells are compared by base damage before the tool. **No published build for 2.1 or 2.2 was found**, so every stat plan here is mine (INFERRED), built on the files.

## 1. Answer first

- **Recommended main build: Abyssal hexblade** (Warlock). Hex caster with a sword in the right hand the whole game: Threaded Hexed Sword, then the Dark Sword, then the **White Mist** frost katana. It is a sorcerer-swordsman with dark swords and a katana, all in one stat plan.
- Its one real fault is dark-proof bosses. The answer uses the same stats: a **moonlight sword** in the second right-hand slot.
- Runner-up: **Frost ronin**. Third: **Blue Flame spellblade**.

### Which element works on which boss (DATA)

Percent less damage taken; negative = weak.

| Boss | Dark | Magic | Fire | Lightning | Physical |
|---|---|---|---|---|---|
| Watchdog of Firelink | 0 | -10 | 15 | 0 | 10 |
| Vordt | **-10** | 0 | 0 | 0 | 0 |
| Archdruid Caimar | **-15** | 25 | 0 | 0 | 0 |
| Crystal Sage | 0 | 40 | -10 | **-20** | 0 |
| Wolnir | 0 | **-20** | 25 | 0 | 20 |
| Deacons (Archdeacon) | 20 | 10 | -20 | **-20** | 0 |
| Royal Darkwraith | 35 | 15 | 0 | 15 | 0 |
| **Abyss Watchers** | **50** | **-20** | 0 | -5 | 0 |
| Old Demon King | 20 | **-20** | 70 | 0 | 20 |
| Aldrich | 40 | 40 | -10 | **-15** | 0 |
| Yhorm | **-20** | 0 | 60 | **-20** | 0 |
| Dancer | **-20** | 30 | 30 | -10 | 10 |
| Consumed King | 40 | 20 | 20 | 0 | 20 |
| Beheaded Knight | **-15** | -10 | -10 | 15 | 0 |
| Dragonslayer Armour | 20 | **-15** | 0 | 20 | 40 |
| King of the Storm / Faraam | 0 / **-15** | 0 / 0 | 50 / -10 | **-15** / 40 | 0 |
| **Lilianne / Vessel** | **80 / 90** | 5 / **-10** | -10 / 50 | 15 / 20 | 20 / 25 |
| Lorian / Lothric | 20 / 0 | 0 / 40 | 0 / 0 | **-15** / 20 | 20 / 0 |
| Pontiff | 0 | 30 | -10 | **-10** | 0 |
| Soul of Cinder | **-15** | 0 | 40 | -10 | 0 |
| Friede 1 / 3 | **-15** | 0 | 0 | **-15 / -10** | 0 |
| Master of the Depths | 30 | 10 | -10 | 0 | 30 |
| Demon pair / Prince | 20 / 0 | 20 / 0 | 50 / 100 | **0 / 0** | 30 / 0 |
| Euclus | 35 | 35 | 30 | 60 | 35 |
| **Midir** | **80** | 40 | 70 | **0** | 60 |
| Gael | 35 | 35 | 35 | 35 | 45 |

- **Lightning** has the fewest bad fights. **Fire** has the most. **Dark and magic cover each other** almost perfectly: only Aldrich, Consumed King, Euclus, Midir and Gael resist both by 20% or more.
- Physical column = standard hits; slash, strike and thrust differ (`stages.md`).

## 2. The 14 unmodded builds

| Unmodded build | Here | What changes (DATA) |
|---|---|---|
| Black-flame swordsman | **Changed form, better** | Black Flame is now cryomancy, sold by Einar after the Grave Warden tome (Catacombs). Use Chaos or Dark infusion on a sword plus a flame. Dies as a "fire" build after Farron; becomes the Frost ronin's cousin |
| Chaos pyromancer | **Changed form** | Works from the first minute (Pyromancer or Izalith Legionnaire). Fire is resisted 50 to 100% by Old Demon King, Yhorm, Demon Prince, Midir. Earth or black flame as second element |
| Crimson dancer (bleed) | **Weak, not advised** | Luck and Dexterity no longer raise bleed, Blood infusion is gone, many bosses halve bleed damage (WIKI). Replaced by the Blood Guard |
| Crystal scholar | **Works, stronger** | FP refills by itself and Soul Charge adds 30%. Magic hits 25 to 40% resistance at Caimar, Sage, Aldrich, Pontiff, Lothric, Midir |
| Deep apostle | **Changed form** | Deep miracles moved to Vyasa's blood school (Faith + Int). Lifehunt Scythe is there (Deep tome). Play it as Blood Priest or Blood Guard |
| Greatshield guardian | **Works, slow** | Greatshields are still sold (Lothric Knight Greatshield only after Pontiff). Knight, or Oolacile Vanguard for a shield that belongs to the mod |
| Halberdier | **Works, plain** | Red Hilted Halberd is sold from the start; at +10 with 30/30 it has 349 against 550 to 600 for new weapons. Champion's halberd is gone; Consumed King's Halberd replaces it |
| Heavy strength | **Works, strong** | Great Club +10 at 60 Strength 556; Black Knight Greatsword 576. VIDEO "The Giant", 2.0, shows the same idea. Clan of Giants gives +5% |
| Long katana, then frost scythe | **Changed form** | Washing Pole comes with Easterner's Ashes (Irithyll). The frost scythe idea starts at level 18 now: Forlorn Soldier. Use Frost ronin |
| Lightning cleric-knight | **Works, better** | Lightning is the best element here. Edyrem sells from the start. Blade of Gwyn or Priest of Gwyn |
| Lightning twin blades | **Changed form** | Sellsword Twinblades exist but ordinary weapons fall behind (225 at +10, before the second blade). Dragonslayer Paired Greatswords (580) are the new version |
| Moonlight sorcerer | **Works, much earlier** | Arcane Infiltrator starts with a small moonlight sword. Moonlight Greatsword: 10 Proofs of a Concord Kept at Yorshka in Irithyll, not a boss soul |
| Storm priest | **Works, much earlier** | Priest of Gwyn starts with Lightning Spear. Storm spells from the Sunlight altar |
| Wolf-blood warden | **Works** | Farron Greatsword needs only the Watchers' soul (530 at +10, 30/40). Wolf Knight's Greatsword from the Watchdogs is a dark version (561 with Int 40, Faith 20). VIDEO "The Wolf", 2.0 |

None is impossible. The plain melee ones lose their charm: ordinary weapons end 150 to 300 attack below the mod's own.

## 3. Mod-only builds

Ring names: where they come from and how strong is in `systems.md` section 8. Area numbers = order in `stages.md` (2 High Wall, 3 Settlement, 5 Catacombs, 6 Cathedral, 7 Farron, 9 Irithyll, 10 Dungeon, 12 Lothric Castle, 15 Archives, 16 Ariandel, 17 Realm of Moonlight, 19 Ringed City).

### A. Abyssal hexblade (recommended main)
Dark blade in the right hand, hex staff in the left. Curse, dart, close in, cut with a blade of darkness, roll away.

- **Class**: Warlock, level 13, 9/15/10/8/10/11/17/14. Starts with the sword, staff, Dreg Dart, Dark Affliction and Deep Ring.
- **Sources**: VIDEO Hexer, patch 1.6.3 (youtube.com/watch?v=slSChqvyVHQ); WIKI `/warlock`. Both older; the sword half is mine.

| Level | Stats |
|---|---|
| 30 | 16/17/12/8/10/12/22/14 |
| 50 | 21/17/12/8/16/15/28/14 |
| 80 | 30/20/18/12/16/15/35/15 |
| 100 | 37/20/22/14/16/15/40/17 |
| 120 | 40/24/28/18/16/15/40/20 |

| Weapon | Attack | From |
|---|---|---|
| Threaded Hexed Sword | 181 start, 268 at +5 (level 50) | class |
| **Morion Greatsword** (option, dark, bleeds) | 283 at +0, 332 at +3, 401 at +5, 560 at +10 | Firelink, 27 m from the bonfire and 16 m up (rafters or roof). `gates.md`: the tower door is gone, so it is **probably reachable in area 1** (INFERRED, not walked). Needs 15/0/18/18: ten levels for a Warlock |
| Uchigatana (option, katana) | 134 at +0; Dark-infused 248 at +5, 360 at +10 | dropped by the Sword Master outside Firelink, area 1 (whether he stands there from the start isn't checked). Needs 11/16. Infusing needs Dreamchaser's Ashes, area 7 |
| Dark Sword | 249 at +0, 322 at +5 (level 50), 452 at +10 | area 7, 17 m from Depths of the Swamp |
| **White Mist** (katana, frost) | 342 at +5 (level 50), 415 at +8 (level 80), 488 at +10 | area 16, Rope Bridge Cave altar: 10 Frozen Tears. 8 lie in Irithyll, at least 6 in Ariandel; the altar also makes them |
| Royal Dark Sword (option) | 510 at +10 | Royal Darkwraith's soul, area 7; Faith 20, weight 10.5, casting speed +40 |
| **Moonlight Straight Sword, then Moonlight Greatsword** (dark-proof bosses) | 334 at +5; 490 at +8, 558 at +10 | Dexterity 16, area 12; Greatsword 16/11/26 from Yorshka, area 9 |

- The small moonlight sword lies on the High Wall map, 50 m from its Lothric Castle bonfire, most likely behind the Dancer (INFERRED). So **take the Greatsword at Yorshka** (area 9, free portal near Merchant's Caravan).
- **Farron Keep (7) is the hard test**: the Royal Darkwraith (dark 35) must die before the Watchers' gate opens (`gates.md`; `stages.md` calls him optional), then the Watchers (dark 50). Before moonlight, use a **Crystal-infused** Bastard Sword (319 at +5) or Uchigatana (237 at +5), plus Soul Arrow. The Crystal Gem comes with Dreamchaser's Ashes in the same area.
- **Tool**: Heretic's Staff, then Sceptre of Shadows (area 7, 67 m from the Watchers' bonfire).
- **Spells**: Dreg Dart and Dark Affliction (start); Deep Soul, Dreg Burst, Shadow Form (Tome of Darkness, 3); **Dark Edge**, Great Deep Soul (Tome of Dregs, 7); Dreg Bolt, Great Soul Dregs (Tome of Manus, 10); **Umbral Edge** (Aldrich altar in the Cathedral, 10 Human Dregs, Int 37 / Faith 17). Black Flame Arc from Einar, no needs: +80 dark on any of these swords (needs a flame tool in a spare slot). Soul Arrow for dark-proof enemies.
- **Covenant**: Children of Velka (cast speed), then Aldrich Faithful (+5% dark).
- **Rings**: Deep Ring (start); Nether Ring (5); Ring of Favor (3); Chloranthy (4); Ring of Manus (9); Shell of Graz'zt (first Greater Foe, earliest in the Catacombs, 5).
- **Strength**: early good, middle good with one bad boss (Watchers), late strong.
- **First-timer**: good. Range from the start, curse damage while you roll, 1,000 HP at Vigor 20. Low health in the first two areas is the risk.
- **Solo offline**: yes, nothing needs others.
- **Weak bosses**: Watchers, Lilianne and Vessel, Midir, Aldrich, Consumed King, Royal Darkwraith. Swap to moonlight for the first three (Midir still takes 40% less). Aldrich and Consumed King resist both a little: Lightning or physical resins, patience.
- **Shines**: Vordt, Caimar, Yhorm, Dancer, Beheaded Knight, Faraam, Soul of Cinder, Friede.

### B. Frost ronin
Great frost scythe from the first minute, then the frost katana. Freeze, then burst it with black flame and freeze again.

- **Class**: Forlorn Soldier, level 18, 11/14/10/12/8/18/13/13. Pontiff Knight Great Scythe, Dark Flame, Frost Form.
- **Sources**: VIDEO Cryomancer, 1.6.3 (2Py0XF0MIX4); WIKI `/cryomancer` names the freeze-and-cancel loop. A 2021 player (Steam, about 2.0) found the first boss easy with frost.
- **Stats**: 33: 18/14/12/12/8/18/16/16. 54: 22/16/14/12/8/18/23/22. 92: 31/20/20/14/8/20/30/30. 114: 35/22/22/14/8/20/37/37. 137: 40/26/28/16/8/20/40/40.
- **Weapons**: scythe 221 at start, 339 at +5, 548 at +10; White Mist 449 at +8, 563 at +10. Skill of White Mist: a stance with a long frozen slash or a frost wave.
- **Tool**: Dark Flame, then Void Flame (10) or Frozen Flame (16).
- **Spells**: Frost Form; Frost Orb, Ice Burst, Black Flame Arc, Frozen Weapon (Einar, no tome); **Oblivion**, Black Flame, Black Fire Orb, Dark Storm (Grave Warden tome, 5); Ice Rush, Seething Frost, Ice Spear (Frozen tome, 16); Black Ice Burst (Wolnir's soul).
- **Covenant**: Children of Velka, then Forlorn Dissenters (+5% dark). **Rings**: as A, with Shell of Polarri instead of Graz'zt.
- **Strength**: early very good, middle good, late strong. **First-timer**: good; the scythe is slow but long. **Offline**: yes.
- **Weak bosses**: the same dark-proof list as A, and frost immunity at Vordt, Yhorm, Dancer, Friede 1 and 3, Pontiff. **No second element inside the plan** except an Essence or Chaos infused sword. That is why it is second.

### C. Blue Flame spellblade
The sword is the staff. Slash, cast and slash again without changing hands; a real staff in the left for its skill.

- **Class**: Sorcerer, level 15, 10/16/12/10/8/10/20/8.
- **Sources**: VIDEO Crystal Sorcerer, 1.6.3 (GSuPYpwNcL0) for the magic; no published Blue Flame plan found.
- **Stats**: 32: 18/17/14/10/8/10/26/8. 54: 24/20/16/10/8/12/35/8. 91: 32/24/20/12/12/12/50/8. 114: 38/26/24/14/12/16/55/8.
- **Weapons**: Blue Flame 148 at start, 260 at +5, 355 at +8, 428 at +10 and as a spell tool at the same time. Moonlight Greatsword 668 at +10 with Int 60 for big openings (raise Strength to 16).
- **Spells**: Farron Dart, Flashsword (75 FP); Soul Arrow, Magic Weapon (no tome); Farron Hail, Soul Burst (Sage's Scroll, 4); Soul Greatsword (ground, 7); Soul Spear, Soul Blade (Logan's, 9); Crystal set (15); Moon spells and Darkmoon Blade (Yorshka, 9, Int 40).
- **Covenant**: Students of the Dragon, then Darkmoon Faithful. **Rings**: Young Dragon (start), Crystalline Loop (7), Bellowing Dragoncrest (10), Shell of Anse Syen.
- **Strength**: early fair (the lowest starting blade here), middle good, late strong. **Blue Flame can't take weapon spells** (DATA). **First-timer**: fair to good. **Offline**: yes.
- **Weak bosses**: Sage, Caimar, Aldrich, Pontiff, Dancer, Lothric, Midir. Answer: a Dark Sword or Light-infused sword, or Halflight's lightning sorceries, which use the same Int.

### D. Storm battlemage
Axe or giant blade wrapped in wind; leap in, blow enemies back.

- **Class**: Battlemage, level 18, 10/14/12/10/18/10/18/5. **Sources**: VIDEO Aeromancer, 1.6.3 (9x_OS-wXN-o); GameRant, May 2021, suggests this class for newcomers.
- **Stats**: 32: 18/14/14/10/18/10/22/5. 54: 24/16/16/12/20/10/30/5. 92: 32/20/20/16/25/15/38/5. 116: 36/22/24/18/25/15/50/5.
- **Weapons**: Lion Knight Axe 235 at start, 348 at +5, 454 at +8, 544 at +10. **Divine Blade 915 at +10**, 508 even at +0: the highest attack found, but it needs all 6 Divine Fragments and the last is in the Ringed City (19).
- **Spells**: Cloud Form (faster casting, free sprint), Repulse; Gust; Air Blade, Vortex (Forossan Scroll, 3); Storm Strike, Tornado, Hurricane, Lion Knight's Gambit (Tempest Scroll, 10).
- **Tool**: Drake Staff, Tempest Staff (13). **Covenant**: Forossan Survivors, Sages (3). **Rings**: Manipulation (start), Telekinetic (7), Battlemage Band (12), Shell of Malphas or Asmodeus.
- **Strength**: early strong, middle strong, late strong. **First-timer**: very good; most of the damage is an ordinary axe. **Offline**: yes.
- **Weak bosses**: Dragonslayer Armour, Midir, Gael, Euclus. Answer: Magic Weapon spells use the same Int.

### E. Blade of Gwyn
Quick lightning sword, bolts at range, own heals. The safest element.

- **Class**: Blade of Gwyn, level 16, 12/14/10/5/10/18/8/18. **Sources**: WIKI `/blade-of-gwyn`; VIDEO Priest of Gwyn, 1.6.3 (jl-7bs5afpk); Steam player, Dec 2021, about 2.0, on 65% lightning bonus.
- **Stats**: 31: 18/14/12/8/10/18/8/22. 57: 23/17/15/8/12/20/8/33. 98: 32/20/22/12/16/22/8/45. 121: 38/22/26/18/16/22/8/50.
- **Weapons**: Astora Straight Sword 191, 285 at +5; Sunlight Straight Sword (5 Sunlight Medals, altar in area 7) 519 at +10; Dragonslayer Swordspear 568; Dragonslayer Paired Greatswords 580 (25 Strength, weight 18); **Dragonslayer Greataxe 840** with 40 Strength and 40 Faith, from the Dragonslayer Armour's soul (13).
- **Spells**: Lightning Touch, Lightning Arrow (start); Lightning Blade (+80, no tome), Lightning Spear; Lightning Stake (Blessed tome, 4); Sunlight set (17, altar).
- **Covenant**: Seekers, then Warrior of Sunlight. **Rings**: Morne's (start), Static (7), Lightning Clutch (10), Sun's First Born (17).
- **Strength**: good, strong, very strong. **First-timer**: very good. **Offline**: yes. **Weak bosses**: Faraam part two, Euclus; both take a Dark or Divine sword.
- Less "only here" than the others: the same idea exists unmodded.

### F. Gravelord
Death knight with a maul or toxic sword and a skeleton at your side.

- **Class**: Death Knight, level 23, 10/14/13/10/18/12/7/18. **Sources**: WIKI class page exists; no showcase video found.
- **Stats**: 34: 14/14/13/10/18/12/7/25. 62: 22/16/16/12/22/12/7/34. 100: 32/20/20/16/30/12/7/42. 122: 37/20/24/18/38/12/7/45.
- **Weapons**: Maul of the Dead 269 at start (best of all classes), 395 at +5, 540 at +8, 600 at +10. **Gravelord Sword** (Catacombs, 53 m from High Lord's Antechamber, Dexterity 18) 648 at +10, toxic.
- **Spells**: Wither, Putrid Fumes; Call Skeleton, Thrall, Bonewheel, Warden Skeleton, Darkwraith; Gravelord Dance (650 base); Lich Form (double HP, +20% damage, weaker resistance).
- **Covenant**: Gravelord (altar Catacombs). **Rings**: Young Dragon and the magic line, as C.
- **Strength**: very strong, strong, strong. **First-timer**: excellent; a companion draws attacks. **Offline**: yes. **Weak bosses**: the magic-proof list in C.

### G. Druid summoner
Beasts fight, you throw nature magic from behind them.

- **Class**: Druid, level 15, 10/16/12/10/8/10/14/14. **Sources**: VIDEO Druid, 1.6.3 (r1MI1pTp94E); GameRant 2021 and a Steam player, Dec 2021, recommend it for a first run.
- **Stats**: 31: 16/18/12/10/8/10/18/18. 57: 22/22/14/10/8/10/25/25. 91: 30/28/16/12/8/10/33/33. 114: 35/32/18/12/8/10/40/38.
- **Tool**: Verdant Bough (342 at +10). **Spells**: Hound-Rat, Hound, Wretch, Ghru, Elder Ghru; Water Orb, Virulent Strike, Essence Storm (Caimar's soul); Regrowth, Life Force; Life Weaving.
- **Covenant**: The Conclave (3). **Strength**: strong, good, fair to good. **First-timer**: easiest of all, but **teaches the least**, and one-on-one bosses still have to be learned. **Offline**: yes.
- **Weak bosses**: magic-proof list; two-stage area attacks kill beasts (INFERRED).

### H. Blood Guard
Life-stealing duellist: serrated casting blade, long dark axe, heals by hitting.

- **Class**: Blood Guard, level 16, 8/14/10/9/9/16/14/16. **Sources**: VIDEO Blood knight, 1.6.3 (PwURhEHppv4); WIKI `/blood-guard`.
- **Stats**: 32: 16/14/12/9/9/16/18/18. 61: 24/16/14/10/10/18/25/24. 100: 32/20/20/12/10/20/33/33. 124: 38/22/24/12/10/20/40/38.
- **Weapons**: Evangelist's Axe 227, 347 at +5, 539 at +10; Sacrificial Blade 142, 423 at +10 and casts.
- **Spells**: Vampirism, Lifehunt Blade; Bite, Blood Orb (ground, Foot of the High Wall); Blood Feast (6); Lifehunt Scythe (Deep tome, Irithyll map); Blood Blade, Rise Again (Londor tome, 12).
- **Covenant**: Velka, Rosaria's Fingers. **Strength**: fair, good, strong. **First-timer**: hard. **Blood spells cost health** (1 to 40%, WIKI). A 2021 player found blood magic weak until the tomes. **Offline**: yes. **Weak bosses**: dark-proof list.

### I. Oolacile lightblade
Knight of light: small shield-sword, light sorceries, later a sword of pure light.

- **Class**: Oolacile Vanguard, level 12, 10/14/12/12/11/11/15/8. **Sources**: VIDEO Light sorcerer, 1.6.3 (ON9PU34Si-g).
- **Stats**: 29: 18/14/14/12/12/12/20/8. 52: 24/17/16/12/12/12/32/8. 89: 34/20/22/14/12/12/48/8. 111: 38/20/26/16/12/12/60/8.
- **Weapons**: Eagle of Light 190, 295 at +5, 484 at +10; Sword of Guiding Light (Spears altar, Farron, Int 30) 487 at +8, 584 at +10.
- **Spells**: Flash; Light Beam, Lightfall, Luminous Blade (Golden Scroll, 7); Light Channel, Final Flash, Parallax Weapon (Oolacile Scroll, 8); Ritual Spears, Light Shell (Dusk, 18).
- **Covenant**: Oolacile, Spears of the Church. **Rings**: lightning line as E.
- **Strength**: good, strong, strong. **First-timer**: good. **Offline**: yes. **Weak bosses**: Faraam, Euclus; swap to a moonlight sword on the same stats.
- An intelligence build with the best element. **The quiet favourite if element safety matters more than dark style.**

### J. Izalith fire dancer
Dash through enemies with a burning curved sword.

- **Class**: Izalith Legionnaire, level 16, 10/14/10/10/8/15/15/15. **Sources**: none found for this class.
- **Stats**: 32: 17/14/12/10/8/16/18/18. 60: 23/16/15/10/8/20/25/24. 101: 32/20/20/12/8/24/33/33. 126: 37/22/24/12/8/25/40/39.
- **Weapons**: Legionnaire's Cutlass 237, 363 at +5, 501 at +8, 603 at +10. **Spells**: Flame Dash, Fire Surge (15 FP), Great Combustion, Chaos Storm, Detonation.
- **Strength**: strong, fair, fair. **First-timer**: good start. **Weak bosses**: Old Demon King 70, Yhorm 60, storm drake 50, Demon Prince 50 and 100, Midir 70, Cinder 40. White Mist or a Dark Sword fits the same Int + Faith and fixes it.

### K. Dreadnought
Turn to stone, ignore hits, crush.

- **Class**: Dreadnought, level 15, 10/14/10/20/25/5/10/10; the only one that starts with Havel's Ring. **Sources**: VIDEO Dreadnought, 1.6.3 (HKLGFsZ9v0c).
- **Stats**: 41: 20/14/14/20/25/5/16/16. 70: 27/16/18/24/25/5/22/22. 110: 34/20/24/30/28/5/29/29. 134: 38/20/28/30/30/5/36/36.
- **Weapons**: Stone Hammer 212, 422 at +8, 505 at +10. **Spells**: Stone Form (30% absorption, no stagger, 30 s); Boulder Throw, Great Boulder Throw (no needs); Poison Orb; Seismic Crack (800 base).
- **Strength**: strong, good, good. **First-timer**: very good, forgiving, slow. **Offline**: yes. **Weak bosses**: Dragonslayer Armour, Midir, Gael.

## 4. Gimmicks: plain warnings

| Idea | Why not as a build |
|---|---|
| **Alchemist** | Attack comes from bought and crafted urns. Fun for a while; runs on souls and reagents, starting blades are weak. Nothing published shows it finishing the game |
| **Paladin, reflect shield** | WIKI calls it tanky with weak single-target damage. Long boss fights. VIDEO 1.6.3 exists |
| **Pure necromancer** | Starts with 5 Vigor (500 HP) and 4 stats short. Play Gravelord instead |
| **Dark Pact** (Aldrich) | Cuts attack and spell power by **85%** |
| **Living Death, Aspect of the Ancients** | Turn off casting and FP regain for a melee bonus |
| **Curse of Mortality** | 700 FP to remove the last 15% of health; bosses not tested |
| **Exsanguinate / bleed stacking** | Bosses halve bleed; some are immune |
| **Soul Instability, Band of Quickening** | Half HP; or double FP cost. Not for a first run |
| **Bow or dagger only** | VIDEO 2.0 for both. Possible, slow and dull |
| **Whirlwind Twinblades** | Need 25 in all four stats |

## 5. Ranked shortlist

| # | Build | Early / middle / late | First-timer | Fun for this owner | Only in this mod |
|---|---|---|---|---|---|
| 1 | **Abyssal hexblade** (A) | good / good / strong | good | highest: dark swords, katana, sorcery | yes |
| 2 | **Frost ronin** (B) | very good / good / strong | good | high | yes |
| 3 | **Blue Flame spellblade** (C) | fair / good / strong | fair to good | high | yes |
| 4 | Oolacile lightblade (I) | good / strong / strong | good | high | yes |
| 5 | Storm battlemage (D) | strong / strong / strong | very good | medium to high | yes |
| 6 | Gravelord (F) | very strong / strong / strong | excellent | medium to high | yes |
| 7 | Blade of Gwyn (E) | good / strong / very strong | very good | medium | partly |
| 8 | Blood Guard (H) | fair / good / strong | hard | high | yes |
| 9 | Moonlight knight (Arcane Infiltrator) | strong / good / strong | good | high | partly |
| 10 | Izalith fire dancer (J) | strong / fair / fair | good | medium to high | yes |
| 11 | Druid summoner (G) | strong / good / fair to good | easiest | medium | yes |
| 12 | Dreadnought (K) | strong / good / good | very good | medium | yes |
| 13 | Giant's strength (Great Club, Clan of Giants) | good / strong / strong | very good | low to medium | no |
| 14 | Wolf-blood warden, dark greatsword | good / strong / strong | fair | medium | partly |

Moonlight knight in short: Arcane Infiltrator, level 15, 15/14/10/9/10/16/15/5; Moonlight Straight Sword 216 at start, Moonlight Greatsword from area 9, 668 at +10 with Int 60. Same spells, rings and weak bosses as C, but its swords **do** take weapon spells.

## 6. Three candidates for the main build

| | Abyssal hexblade | Frost ronin | Blue Flame spellblade |
|---|---|---|---|
| Feels like | sorcerer-swordsman of the abyss | wandering frost swordsman | battle mage with one blade |
| For | sword and spells from minute one; three blades to look forward to; second element on the same stats | strongest opening of the three; showy | unique idea, no hand switching |
| Against | dark-proof Watchers, Lilianne, Midir | same, without a clean answer; katana only in area 16 | weakest start; blade can't be buffed; more magic-proof bosses |
| Blades by area | Hexed 1 (Morion Greatsword 1, unconfirmed), Dark Sword 7, Moonlight 9, White Mist 16 | scythe 1, White Mist 16 | Blue Flame 1, Moonlight 9 |

**Recommendation: Abyssal hexblade.** It matches all three of the owner's tastes, nothing like it exists unmodded, it is never stuck in melee or at range, and the moonlight sword closes its weakness from Irithyll on.

**The owner should know before choosing**: the White Mist arrives late, since Ariandel's enemies have five times the opening health. The altar stands in Rope Bridge Cave, so a quick trip after Irithyll to trade 10 Frozen Tears may work. INFERRED and risky; whether it is safe needs a look at the path. For a katana earlier, the Sword Master's Uchigatana outside Firelink can be infused Dark from area 7, with less attack than the Dark Sword (248 against 322 at +5).

## 7. Unknown

- How many summons at once and how they scale: affects F and G. Files read, no answer; no wiki page.
- How tool attack turns into spell damage: spell and sword damage can't be compared exactly.
- Whether same-element rings add up.
- Whether the Morion Greatsword and the Sword Master can be reached right after the first boss. Firelink and the Untended Shrine share one place in the files, so positions alone don't tell. **Worth one early check: it gives build A its best opening.**
- Real play with weapon spells on dark weapons (flag read, not seen).
- 2.1 and 2.2 balance changes: Nexus changelog refused (403). A relay request would settle it. YouTube showcases need a person to watch them.
