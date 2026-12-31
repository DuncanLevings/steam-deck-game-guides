# Build candidates

Gathered 2026-12-31 for the owner to choose from. Nothing here is in the route yet and nothing was tested in play. **DATA** = the unmodded game files (`text.json`, `EquipParamWeapon`, `Magic`, `CharaInitParam`, item sources from `find.mjs`, boss table from `bosses.mjs`). **WEB** = what a source says. **INFERRED** = my reasoning.

**Source quality is weak.** No readable published build states patch 1.15, and none is staged along a full route with both DLCs. The Fextralife pages show only a wiki edit date, not a build or patch date. So: stat targets are published, item names, needs, places and boss absorptions are DATA, and every stage plan is mine unless marked published. The shortlist, main pick and owner table are at the end.

## Shared facts

**Classes (DATA; Vig/Att/End/Vit/Str/Dex/Int/Fth/Lck).** Stats always add up to soul level + 89.

| Class | SL | Stats | Starts with |
| --- | --- | --- | --- |
| Knight | 9 | 12/10/11/15/13/12/9/9/7 | Long Sword, Knight Shield |
| Mercenary | 8 | 11/12/11/10/10/16/10/8/9 | Sellsword Twinblades |
| Warrior | 7 | 14/6/12/11/16/9/8/9/11 | Battle Axe |
| Herald | 9 | 12/10/9/12/12/11/8/13/11 | Spear, Talisman, Heal Aid |
| Thief | 5 | 10/11/10/9/9/13/10/8/14 | Bandit's Knife, Short Bow |
| Assassin | 10 | 10/14/11/10/10/14/11/9/10 | Estoc, Sorcerer's Staff, Spook |
| Sorcerer | 6 | 9/16/9/7/7/12/16/7/12 | Mail Breaker, Staff, Soul Arrow, Heavy Soul Arrow |
| Pyromancer | 8 | 11/12/10/8/12/9/14/14/7 | Hand Axe, Pyromancy Flame, Fireball |
| Cleric | 7 | 10/14/9/7/12/8/7/16/13 | Mace, Sacred Chime, Heal, Force |
| Deprived | 1 | 10 in all | Club |

**Souls from SL1 (WEB, Fextralife Level page, summed):** SL40 about 141,000; SL80 about 1.02 million; SL120 about 3.5 million.

**Weapon needs, Str/Dex/Int/Fth (DATA).** Two-handing counts Strength as 1.5 times (WEB).
- Light: Broadsword 10/10, Longsword 10/10, Sellsword Twinblades 10/16, Warden Twinblades 10/18, Uchigatana 11/16, Washing Pole 18/20, Darkdrift 10/28, Black Blade 18/18, Frayed Blade 11/40.
- Heavy: Large Club 22/0, Great Club 28/0, Greatsword 28/10, Vordt's Great Hammer 30/0, Lothric Knight Greatsword 24/16, Fume Ultra Greatsword 50/10, Astora Greatsword 16/18.
- Magic: Moonlight Greatsword 16/11/26/0, Friede's Great Scythe 12/16/12/11, Onyx Blade 14/12/15/15, Demon's Scar 0/16/17/17, Sunlight Straight Sword 12/12/0/16, Crystal Sage's Rapier 13/18.
- Catalysts: Court Sorcerer's Staff 6/0/14, Sage's Crystal Staff 7/0/24, Izalith Staff 12/0/14/10, Sunless Talisman 4/0/0/24, Yorshka's Chime 3/0/0/30, Caitha's Chime 3/0/12/12, Pyromancy Flame none.

**Spell needs, Int/Fth (DATA).** Heavy Soul Arrow 13/0, Great Heavy Soul Arrow 18/0, Soul Greatsword 22/0, Farron Flashsword 23/0, Soul Spear 32/0, Crystal Soul Spear 48/0, Old Moonlight 25/0, Pestilent Mist 30/0. Deep Soul 12/0, Great Deep Soul 20/0, Dark Edge 30/0. Fireball 6/6, Great Combustion 10/10, Black Flame 15/15, Black Fire Orb 20/20, Chaos Bed Vestiges 20/10 (2 slots), Great Chaos Fire Orb 0/0 (2 slots). Lightning Spear 0/20, Great Lightning Spear 0/30, Sunlight Spear 0/40, Lightning Blade 0/30, Darkmoon Blade 0/30, Lightning Arrow 0/35, Lightning Stake 0/35, Med Heal 0/15, Tears of Denial 0/15 (2 slots).

**Infusion depends on coals (DATA).** Raw, Fire and Refined need no coal (INFERRED: no coal text lists them).

| Coal | Unlocks | Where |
| --- | --- | --- |
| Farron Coal | heavy, sharp, poison | Road of Sacrifices, near Farron Keep |
| Sage's Coal | crystal, blessed, deep | Farron Keep swamp |
| Profaned Coal | dark, blood, hollow | Irithyll Dungeon |
| Giant's Coal | lightning, simple, chaos | Anor Londo |

So **lightning, chaos and dark weapons all arrive about two thirds through the base game**. Every elemental build needs a bridge weapon until then.

**Respec (WEB, Fextralife):** Rosaria in the Cathedral of the Deep, one Pale Tongue each, five per cycle, never below the class's starting stats. Pale Tongues lie in Undead Settlement and twice in the Cathedral (DATA). Changing stats does not need her covenant ranks. A build choice is not final, but the class's starting stats are.

## Boss absorption (DATA)

Per cent of each damage type a boss takes off; negative = weak. Read from `NpcParam` by `bosses.mjs`. Column order checked against known weaknesses (Greatwood fire, Old Demon King fire, Dancer dark, Oceiros lightning).

| Boss | Slash / strike / thrust | Magic | Fire | Lightning | Dark |
| --- | --- | --- | --- | --- | --- |
| Iudex Gundyr | 18 / 12 / 16 | 5 | 2 | -14 | 38 |
| Vordt | 38 / 18 / 36 | 24 | 18 | 15 | -27 |
| Curse-rotted Greatwood | -75 / -20 / -75 | -14 | -110 | -20 | -20 |
| Crystal Sage | -22 / -19 / -20 | 40 | 0 | 2 | 0 |
| Abyss Watchers | 18 / 14 / 16 | 10 | 8 | -12 | 35 |
| Deacons (main) | -23 / -19 / -21 | 46 | 0 | -2 | 44 |
| Wolnir | 34 / 9 / 36 | 24 | 28 | 40 | 70 |
| Old Demon King | 2 / -2 / 0 | 5 | 78 | 4 | 0 |
| Pontiff Sulyvahn | -3 / 2 / -20 | 12 | 8 | 5 | 5 |
| Yhorm | 17 / 5 / 15 | 5 | 100 | -12 | 0 |
| Aldrich | -2 / 2 / -3 | 65 | -12 | 0 | 75 |
| Dancer | 22 / 19 / 20 | 19 | 18 | 17 | -26 |
| Dragonslayer Armour | 35 / 25 / 35 | 24 | 20 | 72 | 68 |
| Oceiros | 22 / 18 / 15 | 40 | 20 | -40 | 22 |
| Champion Gundyr | 21 / 15 / 19 | 12 | 10 | -12 | 5 |
| Lorian | 22 / 18 / 20 | 5 | 2 | -20 | 70 |
| Lothric | -22 / -18 / -20 | 47 | 2 | 4 | 73 |
| King of the Storm | 21 / 18 / 2 | 10 | 35 | -31 | 0 |
| Nameless King | 22 / 19 / 20 | 24 | 23 | 83 | -8 |
| Soul of Cinder | 17 / 12 / 17 | 19 | 35 | 5 | 15 |
| Sister Friede | -8 / -2 / -8 | 39 | 16 | 3 | 5 |
| Gravetender wolf | 2 / 10 / -2 | 5 | -16 | 7 | 7 |
| Demons of the Dreg Heap | -18 / 1 / -2 | 20 | 78 | 22 | 17 |
| Demon Prince | 0 / 0 / 0 | 0 | 100 | 0 | 0 |
| Darkeater Midir (body) | 53 / 52 / 45 | 75 | 76 | 61 | 89 |
| Slave Knight Gael | 38 / 34 / 34 | 44 | 42 | 41 | 72 (another Gael row has 46) |

Names of the DLC bosses follow `data.md`. Halflight is a human opponent with no row. Head and other weak-point values are not decoded, so Midir's row is his body only.

**What it means (computed from the table):**

| Damage | Average taken off | Bosses that take off 35 or more |
| --- | --- | --- |
| Lightning | **8** | 5: Dragonslayer Armour, Nameless King, Wolnir, Gael, Midir |
| Fire | 22 | 8: Yhorm and Demon Prince (immune), Old Demon King, the Dreg Heap demons, King of the Storm, Cinder, Gael, Midir |
| Magic | 23 | 8: Sage, Oceiros, Deacons, Aldrich, Lothric, Friede, Gael, Midir |
| Dark | 24 | 10, including Lorian, Lothric, Aldrich, Wolnir, Gael, Midir |
| **Better of fire and dark** | **2** | **2: Gael and Midir** |
| Better of magic and lightning | 4 | 2: the same |
| Better of magic and dark | 13 | 5 |

- **Physical is close to lightning** (averages 7 to 9) and is badly cut only on Midir.
- Magic with a lightning resin or weapon covers nearly as well, so S2 should always carry one.
- **Fire and dark cover each other almost perfectly**, and one character (Intelligence and Faith) casts and infuses both. That is the main fact behind my pick.
- **Conflict:** Fextralife's boss table calls the Deacons weak to magic and dark and Wolnir weak to dark. DATA says they resist them. I follow DATA.

**Bleed and frost (DATA, build-up needed, from `data.md`):**
- **Bleed:** eight are immune (Vordt, Greatwood, Wolnir, Old Demon King, Yhorm, Dragonslayer Armour, Demon Prince, Midir). Nearly all others need 252, a long time. Easy ones: Crystal Sage and Gravetender wolf 112, Father Ariandel 154, Iudex 200. Abyss Watchers 542. A proc takes about 8% of a boss's health (WEB, Fextralife, which says older numbers are void since patch 1.11).
- **Frost:** quicker where it works: Iudex 63, Dragonslayer Armour and Lorian 84, Abyss Watchers, Deacons, Oceiros and Champion Gundyr 112, Gael 154. Immune: Vordt, Greatwood, Wolnir, Old Demon King, Yhorm, Dancer, Friede, the demons, Midir.
- So frost is worth building around late; bleed is a bonus, not a plan.

## Attack ratings (estimate)

From `source-notes/tools/build-ar.mjs`, one-handed. Matches a published Friede's Great Scythe figure (643 at 40/40; I get 646) and is 4% under a published Moonlight Greatsword figure (593 at Int 55; I get 567). No Luck part, no swing speed, no spell damage. **Not damage per second.** A split rating is reduced by two defences.

| Weapon | Str/Dex/Int/Fth | Rating | Made of |
| --- | --- | --- | --- |
| Moonlight Greatsword +2 / +5 | 16/11/40/7 | 378 / 549 | 131 physical, 418 magic at +5 |
| Moonlight Greatsword +5 | 16/11/60/7 | 573 | Int 40 to 60 adds only 24 |
| Crystal Astora Greatsword +6 | 16/18/40/7 | 440 | 165, 275 magic |
| Friede's Great Scythe +5 | 12/40/40/11 | 644 | 386, 258 magic; frost |
| Dark Broadsword +6 / +10 | 18/18, 30/30 / 40/40 | 417 / 516 | 157, 359 dark at +10 |
| Dark Astora Greatsword +6 / +10 | same | 514 / 641 | 185, 456 dark at +10 |
| Chaos Broadsword / Astora Greatsword +10 | 16/18/40/40 | 513 / 638 | fire instead of dark |
| Dark Lothric Knight Greatsword +10 | 24/18/40/40 | 763 | three types, 4% drop |
| Onyx Blade +5 | 14/12/40/40 | 521 | before its flame buff |
| Dark Black Blade +10 | 18/18/40/40 | 473 | |
| Lightning Broadsword +6 / +10 | 16/12/7/41 / 12/12/7/60 | 372 / 476 | 165, 311 lightning at +10 |
| Lightning Lothric Knight Greatsword +10 | 24/18/9/60 | 677 | 199, 478 lightning |
| Sharp Sellsword Twinblades +10 | 14/40 / 14/60 | 370 / 394 | Dex 40 to 60 adds only 24 |
| Sharp Washing Pole +10 | 18/40 | 404 | |
| Darkdrift +5 | 14/60 | 360 | |
| Frayed Blade +5 | 14/60 | 466 | 76 of it dark |
| Heavy Greatsword +10 | 40 / 55 / 66 Str | 581 / 610 / 623 | all physical |
| Heavy Great Club +10 | 40 / 66 Str | 551 / 590 | all physical, strike |
| Fume Ultra Greatsword +5 | 66 Str | 594 | |

**Most damage is reached at 40 in a stat**; past that, health is the better buy. The exception is staffs and chimes: their curve is flat early and steep from 45 to 60 (DATA curve 16, INFERRED use; it fits the published Court Sorcerer's Staff value of 238 at Int 60). So a **pure caster wants 60**, a **sword user can stop at 40**.

---

## Candidates

### B1. Pure sorcerer

- **Source:** [Glass Cannon Mage](https://darksouls3.wiki.fextralife.com/Mage_Build), SeyroonTheMage, PvE and PvP; no patch. Backed by [GamerGuides: The Caster](https://www.gamerguides.com/dark-souls-iii/guide/basics/character-builds/the-caster) (Dec 2020), nearly the same plan.
- **Class:** Sorcerer. **SL82:** Vig 27, Att 30, End 9, Vit 7, Str 7, Dex 12, Int 60, Fth 7, Lck 12. **SL120:** Vig 40, Att 40, End 12, Vit 10, Str 8, Dex 12, Int 60, Fth 15, Lck 12. Order: Int 30, Vig 20 and Att 18, Int 60.
- **Gear (DATA places):** Heretic's Staff (Crucifixion Woods), **Court Sorcerer's Staff** (mimic, Profaned Capital), Scholar's Candlestick in the other hand (Handmaid 3,500 after ashes; or 2% in the Archives). Young Dragon Ring (Orbeck), Sage Ring (near Crystal Sage), Bellowing Dragoncrest Ring (Irithyll Dungeon), Magic Clutch Ring (Irithyll), Crown of Dusk (Road of Sacrifices).
- **Spells:** Great Heavy Soul Arrow (Orbeck 4,000), Soul Greatsword (Orbeck or Yoel 5,000), Soul Spear (Logan's Scroll, Profaned Capital, 5,000), Crystal Soul Spear (Crystal Scroll, Grand Archives, 15,000), Pestilent Mist.
- **Strong:** range; kills before being touched. **Weak against:** Crystal Sage, Deacons, Aldrich 65, Oceiros, Lothric 47, Friede 39, Gael 44, Midir 75.
- **Comes together:** SL60 to 80, Irithyll Dungeon. **Rating: strong in areas, medium on bosses.** Eight bosses resist its only element.

### B2. Spellsword with rapier, then moonlight

- **Source:** [Windalf the Mage](https://darksouls3.wiki.fextralife.com/Windalf+The+Mage), Eluciddator; PvE, updated for both DLCs, no patch. **The only sorcery source that comments on DLC spells and gives stages.**
- **Class:** Sorcerer or Assassin. **SL120:** Vig 20, Att 24, End 20, Vit 20, Str 16, Dex 25, Int 60, Fth 12, Lck 12. Early: Int 23, Att 18, Vig 15.
- **Gear:** raw Rapier, then Crystal Sage's Rapier or Astora Greatsword, then Moonlight Greatsword; Sage's Crystal or Court Sorcerer's Staff.
- **Notes from it:** give Orbeck a scroll before the Abyss Watchers or he leaves; Pestilent Mist scales with the target's health and helps on Midir; Old Moonlight is good, Frozen Weapon is not worth a slot.
- **Weak against:** as B1, softened by a blade. Vig 20 is thin for a new player (INFERRED). **Rating: medium to strong.**

### B3. Moonlight sorcerer

- **Source:** [Paledrake Sorcerer](https://darksouls3.wiki.fextralife.com/Paledrake+Sorcerer), SL120, PvP page with PvE notes; [Steam thread](https://steamcommunity.com/app/374320/discussions/0/1636416951446849965) (2019 to 2022), Int-first sword at about SL100.
- **SL120:** Vig 40, Att 25, End 35, Vit 7, Str 16, Dex 12, Int 55, Fth 7, Lck 12.
- **Gear:** **Moonlight Greatsword: Ludleth, 10,000 souls and Oceiros's soul (DATA)**. Before it, a crystal Claymore or Astora Greatsword. Crystal Gems: one fixed in Road of Sacrifices, one in the Archives, one in Ariandel (DATA).
- **PvE spells:** Great Heavy Soul Arrow as the staple; Crystal Soul Spear does about a third more for triple the cost (WEB).
- **Comes together:** Oceiros, after the Dancer. **Late.** The sword's beams cost FP and stamina.
- **Weak against:** as B1. The sword still carries 131 physical, not enough to matter. **Rating: medium to strong.**

### B4. Frost scythe

- **Source:** [Steam: any decent build around Friede's Great Scythe?](https://steamcommunity.com/app/374320/discussions/0/1692659135916018082) (Jan 2018, after both DLCs, mostly PvP). TrueArchery's version, SL120: Vig 44, Att 14, End 30, Vit 8, Str 12, Dex 40, Int 40, Fth 14, Lck 7. Two other posters agree on 40/40.
- **Gear (DATA):** **Friede's Great Scythe: Ludleth, 10,000 and Friede's soul.** Snap Freeze and Frozen Weapon in Ariandel.
- **Strong:** the highest normal rating here for its needs, frost on every hit, cuts through part of a shield (WEB). **Weak against:** needs the first DLC beaten; Friede resists magic but you no longer need her; Midir.
- **Comes together:** after Ashes of Ariandel. **Rating: strong, but only for the last third.** Needs a different first 80 levels.

### B5. Dark hexer

- **Source:** [Izali](https://darksouls3.wiki.fextralife.com/Izali), PvE and PvP, no author, date or patch. **SL120:** Vig 29, Att 20, End 20, Vit 10, Str 12, Dex 18, Int 45, Fth 45, Lck 10.
- **Gear:** dark Gotthard Twinswords (Grand Archives, DATA: too late; use a dark Broadsword first), Izalith Staff (Demon Ruins), Scholar's Candlestick.
- **Spells:** Great Deep Soul (Aldrich Faithful rank 1, 10 Human Dregs, WEB), Black Flame and Black Fire Orb (Karla, 10,000 each after the Grave Warden tome), Dark Edge (Karla, 8,000), Black Serpent (Wolnir's soul). Dark Clutch Ring (mimic, Irithyll Dungeon).
- **Strong:** the darkest style in the game; Dancer, Vordt, Nameless King. **Weak against:** **ten bosses resist dark**, worst Midir 89, Aldrich 75, Lothric 73, Gael 72, Wolnir and Lorian 70.
- **Rating: medium if dark only.** Much better with fire beside it, which is S1.

### B6. Black-flame katana

- **Source:** [Vessel of Blackflame](https://darksouls3.wiki.fextralife.com/Vessel_of_Blackflame), Alva_The_Wayfarer, PvE, mentions both DLCs. Author's own difficulty score 7/10. Listed as SL125 with Vig 27, Att 20, End 40, Vit 15, Str 30, Dex 30, Int 30, Fth 30, Lck 10, but **that adds up to SL143**: the page counts gear bonuses.
- **Gear (DATA):** Black Blade (Catacombs mimic near Wolnir), Dark Gem, **Pyromancer's Parting Flame** (Ariandel). Rings: Prisoner's Chain, Milkring, Chloranthy, Steel Protection. **Spells:** Black Flame, Black Serpent, Black Fire Orb.
- **Weak:** spreads over six stats, so everything is second best; dark-only again. **Rating: medium, high on style.**

### B7. Pyromancer

- **Sources:** [Standard Pyromancer](https://darksouls3.wiki.fextralife.com/Standard+Pyromancer+SL+120), MercwithMouth82; [Pyromancer-Swordman](https://darksouls3.wiki.fextralife.com/Pyromancer-Swordman+Hybrid+Build+(SL125)), PvE and PvP; [Steam: best PvE builds](https://steamcommunity.com/app/374320/discussions/0/597391905481821844) (Feb 2025, so patch 1.15 era).
- **Swordman SL125:** Vig 30, Att 24, End 26, Vit 8, Str 18, Dex 21, Int 40, Fth 40, Lck 7, chaos Astora Greatsword +10, Witch's Ring, Sage Ring. **Conflict:** the Standard page lists Faith 60, which adds up to SL135; the build index gives 40/40, which fits.
- **2025 advice (WEB):** Great Combustion and Black Flame, quick and strong; Parting Flame in the left hand, a dark or chaos weapon in the right; **fire and dark cover each other's bad match-ups.** DATA agrees.
- **Gear (DATA):** Great Combustion (Cornyx, 3,000, no tome), Great Swamp Ring (Farron Keep), Witch's Ring (Demon Ruins), Chaos Bed Vestiges (Old Demon King's soul, 5,000), Great Chaos Fire Orb (Izalith tome, 10,000), Fire Clutch Ring (Undead Settlement).
- **Weak against (fire only):** Yhorm immune, Old Demon King and the Dreg Heap demons 78, King of the Storm, Cinder. **Rating: strong with dark beside it, medium alone.**

### B8. Lightning cleric

- **Source:** [Pure Faith SL120](https://darksouls3.wiki.fextralife.com/Pure_Faith_Build_SL_120), MercwithMouth82, no patch. **SL120:** Vig 45, Att 30, End 23, Vit 7, Str 12, Dex 12, Int 7, Fth 60, Lck 13. Lightning Broadsword, Longsword or Mace; Yorshka's Chime; Lightning Clutch Ring; Med Heal, Sacred Oath, Lightning Stake.
- **DATA:** Yorshka's Chime comes only from killing or losing Yorshka, so it conflicts with 100% unless taken last; use the Sunlight or Saint's Talisman. Lightning Clutch Ring: Archdragon Peak. Lightning Gem: Irithyll. Lightning Stake: Smouldering Lake.
- **Strong:** best element in the game, plus healing. **Weak against:** Nameless King 83, Dragonslayer Armour 72 (carry a raw Mace). **Rating: strong once the Giant's Coal is found, plain before.**

### B9. Buffed estoc, faith

- **Source:** [Righteous Punishment](https://darksouls3.wiki.fextralife.com/Righteous_Punishment), GV Aldric, SL125, PvE and PvP, no patch. Assassin; Vig 45, Att 24, End 35, Vit 10, Str 14, Dex 14, Int 12, Fth 50, Lck 10. Raw Estoc, then Lightning Blade; author says it holds into New Game Plus.
- **Verdict:** very strong and staged, but it is the thrusting build the owner already called boring. **Left out on taste.**
- Related: [Dex-Faith Melee](https://darksouls3.wiki.fextralife.com/Dex-Faith_Melee_build), SL100, Dex 32, Fth 30, Carthus Curved Sword with Lightning Blade; its author calls it untested.

### B10. Twin blades

- **Sources:** [Steam: best PvE builds](https://steamcommunity.com/app/374320/discussions/0/597391905481821844) (Feb 2025) names a "Dex Sellsword" with Lightning Blade as the best PvE build for damage; I read that as the Sellsword Twinblades. No stats given. [Bloody Dancer](https://darksouls3.wiki.fextralife.com/Bloody+Dancer), SL120, bleed version: Vig 35, Att 14, End 30, Vit 18, Str 18, Dex 40, Int 12, Fth 12, Lck 30, hollow Warden Twinblades, Carthus Rouge.
- **DATA:** Mercenary starts with the Sellsword Twinblades; everyone else finds them near Farron Keep. Warden Twinblades are a 4% drop.
- **Infusion (WEB, [Sellsword page](https://darksouls3.wiki.fextralife.com/Sellsword+Twinblades)):** sharp plus a weapon buff beats blood infusion.
- **Strong:** from the first minute to the end; both blades carry the buff. **Weak:** short reach, no shield, drains stamina. **Against:** Midir. **Rating: very strong.**

### B11. Bleed and Luck

- **Source:** [The Hollow Knight](https://darksouls3.wiki.fextralife.com/Hollow_Knight), KingM, PvE, SL63 to 120. **SL120:** Vig 30, Att 11, End 30, Vit 25, Str 15, Dex 40, Int 10, Fth 8, Lck 40. Hollow Great Scythe or Anri's Straight Sword.
- **100% problem:** it needs Yoel's hollowing and suggests killing Anri, which ends quests. **Bosses:** eight are immune to bleed and most others are slow to bleed. **Rating: medium.** Keep Carthus Rouge (Catacombs, DATA) as an item instead.

### B12. Heavy strength

- **Source:** [Efficient Strength](https://darksouls3.wiki.fextralife.com/Efficient_Strength_Build), KingAmbrose, SL120 (SL89 without Faith). Vig 22, Att 14, End 35, Vit 32, Str 45, Dex 12, Int 8, Fth 30, Lck 11 before rings. Heavy Greatsword +10; Havel's, Favor, Prisoner's Chain, Knight's Ring. The author calls the Faith part untested and prefers the Greatsword to the Fume Ultra Greatsword.
- **DATA:** Greatsword: Farron Keep, on the ground. Great Club: a dark spirit in Farron Keep, 100%. Large Club: Undead Settlement. Vordt's Great Hammer: Vordt's soul, free. Heavy Gems: Undead Settlement and Road of Sacrifices, so **the final infusion is ready by the second area**.
- **Strong:** staggers, no element to be resisted, few stats needed. **Weak against:** quick bosses (Dancer, Friede, Pontiff) and stamina. **Rating: strong all game, earliest to finish.**

### B13. Londor katana

- **Source:** [Yuria of Londor](https://darksouls3.wiki.fextralife.com/Yuria_of_Londor_Build), Cosmos, SL89+. About Vig 43, Att 15, End 40, Dex 30 or more. Darkdrift +5 and Dark Hand.
- **100% problem (DATA):** Darkdrift comes from Yuria's death or the end of her line, so it depends on the ending route. Rating 360, lower than a plain Washing Pole. **Rating: medium.** Use another long katana (S6).

### Other pages read

- [PvE build index](https://darksouls3.wiki.fextralife.com/PvE_Builds): 58 entries, mostly one line. [Friede's Great Scythe](https://darksouls3.wiki.fextralife.com/Friede%27s+Great+Scythe), [Bleed](https://darksouls3.wiki.fextralife.com/Bleed), [Bosses](https://darksouls3.wiki.fextralife.com/Bosses).
- [Dexerto](https://dexerto.com/gaming/best-dark-souls-3-pve-pvp-builds-2048168) (Feb 2024) and [a ranked list](https://gamesnet.pages.dev/posts/the-10-best-dark-souls-3-pve-builds-ranked) (Jan 2020): ideas only. Both put casters and twin blades near the top for PvE.
- [Court Sorcerer 2.0](https://darksouls3.wiki.fextralife.com/Court_sorcerer_2.0): SL200, sorcery plus dark pyromancy with no weapon; a possible later-cycle goal for S1 or S2.
- progameguides.com refused access (403) and was left alone.

---

## Shortlist

Six that play differently. Stage plans are **INFERRED** unless marked published; every row was summed to SL + 89. Ratings are judgement from the tables above, not a test. Stages: **SL40** = legs 1 to 6 of `stages.md` section 13 (up to the Abyss Watchers); **SL80** = legs 7 to 15 (Catacombs to the Grand Archives; about SL60 at the Dancer); **SL120** = legs 16 to 20 (Archdragon Peak, both DLCs, the ending). Weapons are about +4 by leg 6, +6 at the Dancer and +10 from leg 15.

**Boss souls:** each soul buys one trade per cycle, and `stages.md` advises spells and rings first, weapons in New Game Plus. A build that takes the weapon first pushes a spell or ring to the next cycle; that is noted per build.

### S1. Black-flame swordsman (suggested main)

**Base:** B7 (Pyromancer-Swordman, 40/40; Steam 2025) with the dark spells of B5 and B6. **Class:** Pyromancer.

**Plays:** a dark greatsword or straight sword in the right hand, a flame in the left. Cut, then burn at arm's length with Great Combustion or Black Flame; throw orbs at range; add staff hexes later. Swap fire for dark when a boss resists one.

| Stage | Vig | Att | End | Vit | Str | Dex | Int | Fth | Lck | Gear really available |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SL40 | 20 | 14 | 16 | 8 | 12 | 12 | 20 | 20 | 7 | Broadsword (High Wall), Fire Gem (Undead Settlement), Great Combustion (Cornyx 3,000), Great Swamp Ring, Fire Clutch Ring |
| SL80 | 27 | 18 | 20 | 8 | 16 | 13 | 30 | 30 | 7 | Witch's Ring, Izalith Staff, Chaos Bed Vestiges; Profaned Coal and Dark Gem (High Wall or Catacombs) for a dark Broadsword; Karla's Black Flame and Black Fire Orb |
| SL120 | 33 | 24 | 23 | 8 | 16 | 18 | 40 | 40 | 7 | Dark Astora Greatsword +10 (Cathedral), chaos second weapon, Great Chaos Fire Orb, Dark Edge, Parting Flame and Onyx Blade (Ariandel), Dark Clutch Ring |

- **Comes together:** plays properly from Cornyx in the second area; the full version from Irithyll Dungeon and Karla.
- **Good against:** Greatwood, Vordt, Dancer, Nameless King, Aldrich (fire), Yhorm (dark). **Weak against:** Midir and Gael resist both; there it is only average. Wolnir is awkward but simple.
- **100%:** meets the needs of most pyromancies and hexes, so you can use the spells you collect. Needs Cornyx, Karla and four tomes, all wanted for 100% anyway. Aldrich Faithful rank 1 is needed too.
- **Watch out:** two casting stats and a sword; levels 40 to 70 feel thin. Free Karla early.
- **Rating: strong.** Best element coverage of any caster (2% average taken off), a real sword, and few truly bad bosses.

### S2. Moonlight sorcerer

**Base:** B3 for the end, B1 for the start, B2 for the DLC notes. **Class:** Sorcerer.

**Plays:** arrows and spears from range first; from Oceiros on, a greatsword that throws beams.

| Stage | Vig | Att | End | Vit | Str | Dex | Int | Fth | Lck | Gear really available |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SL40 | 18 | 18 | 12 | 7 | 10 | 12 | 33 | 7 | 12 | Great Heavy Soul Arrow (Orbeck 4,000), Young Dragon Ring, Sage Ring, Crown of Dusk, crystal Broadsword (Crystal Gem in Road of Sacrifices, Sage's Coal) |
| SL80 | 27 | 24 | 18 | 7 | 16 | 12 | 46 | 7 | 12 | Court Sorcerer's Staff, Bellowing Dragoncrest and Magic Clutch Rings, Soul Spear |
| SL120 | 38 | 30 | 27 | 7 | 16 | 12 | 60 | 7 | 12 | Moonlight Greatsword +5, Crystal Soul Spear, Old Moonlight (Midir's soul, a spell trade) |

- **Weak against:** Aldrich 65, Midir 75, Lothric 47, Deacons, Gael, Oceiros, Crystal Sage, Friede. Carry a raw or fire weapon for them.
- **100%:** Orbeck's scrolls are wanted anyway. **Cost:** Oceiros's soul also buys White Dragon Breath, so that spell moves to New Game Plus. Since New Game Plus is needed anyway, nothing is lost.
- **Watch out:** the sword comes at leg 13 of 20, about SL70, and starts weak (378 at +2). Until then this is a pure sorcerer.
- **Rating: strong in areas, medium to strong on bosses.** Easiest first third for someone who likes range. It is closest to the owner's Dark Souls II main.

### S3. Lightning cleric-knight

**Base:** B8. **Class:** Cleric.

**Plays:** steady sword or mace and shield, thrown lightning, heals instead of Estus.

| Stage | Vig | Att | End | Vit | Str | Dex | Int | Fth | Lck | Gear really available |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SL40 | 20 | 14 | 15 | 8 | 12 | 10 | 7 | 30 | 13 | Starting Mace (raw), Lightning Spear (Undead Settlement), Med Heal (Irina 3,500), Morne's Ring |
| SL80 | 30 | 18 | 22 | 10 | 16 | 12 | 7 | 41 | 13 | Lightning Blade (Irithyll Dungeon), Lightning Gem (Irithyll), Giant's Coal, Ring of the Sun's First Born |
| SL120 (published) | 45 | 30 | 23 | 7 | 12 | 12 | 7 | 60 | 13 | Lightning Broadsword or Mace +10, Lightning Clutch Ring, Lightning Arrow (Ringed City) |

- The published row lowers Vit and Str, so it needs one rebirth; or keep Vit 10 and Str 16 and take seven points from Att.
- **Good against:** Oceiros, Lorian, Yhorm, Gundyr twice, the storm dragon. **Weak against:** Nameless King 83, Dragonslayer Armour 72, Wolnir 40.
- **100%:** Great Lightning Spear and Sacred Oath are Sunlight covenant rewards you collect anyway. Sunlight Spear costs the final boss's soul, so it is a New Game Plus spell.
- **Rating: strong and the most forgiving**, plain until Irithyll.

### S4. Lightning twin blades

**Base:** B10 (Steam 2025) with my stats. **Class:** Mercenary.

**Plays:** two curved swords, long spinning combos, a lightning buff before each boss. Fast, close, no shield.

| Stage | Vig | Att | End | Vit | Str | Dex | Int | Fth | Lck | Gear really available |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SL40 | 22 | 12 | 18 | 10 | 10 | 30 | 10 | 8 | 9 | Starting twinblades, Sharp Gem (Undead Settlement), Farron Coal, Chloranthy Ring, resins |
| SL80 | 30 | 12 | 25 | 12 | 10 | 40 | 10 | 21 | 9 | Pontiff's Right Eye (Irithyll), Carthus Milkring, Carthus Rouge |
| SL120 | 44 | 18 | 35 | 13 | 10 | 40 | 10 | 30 | 9 | Lightning Blade, a talisman, Farron Ring; Gotthard Twinswords as a change |

- Dex stops at 40 on purpose: 60 adds about 6%.
- **Good against:** nearly everything, since it is mostly physical. **Weak against:** Midir (short reach under a dragon), big arena sweeps, armoured knights in Lothric and the Ringed City.
- **100%:** nothing special needed; no quest is harmed.
- **Rating: very strong, best damage of the six.** Hardest on stamina and nerves for a first-time player.

### S5. Heavy strength

**Base:** B12. **Class:** Warrior.

**Plays:** wait, one huge two-handed blow, roll away. Bosses stagger and open up.

| Stage | Vig | Att | End | Vit | Str | Dex | Int | Fth | Lck | Gear really available |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SL40 | 24 | 6 | 20 | 16 | 26 | 9 | 8 | 9 | 11 | Large Club; Heavy Gem, Farron Coal; Great Club two-handed (Farron Keep) |
| SL80 | 32 | 6 | 28 | 24 | 41 | 10 | 8 | 9 | 11 | Heavy Greatsword or Great Club +6 to +8, Ring of Favor (Irithyll), Leo Ring |
| SL120 | 40 | 6 | 38 | 32 | 55 | 10 | 8 | 9 | 11 | Heavy Greatsword +10, Havel's Ring, Prisoner's Chain, Knight's Ring; Fume Ultra Greatsword as a change |

- **Weak against:** Dancer, Friede, Pontiff (few safe openings); swings miss small fast enemies. Dragonslayer Armour and Midir take less.
- **100%:** nothing in the way, but it cannot cast anything it collects. Take Havel's Ring and Prisoner's Chain first (both are ring trades); Vordt's soul should buy Pontiff's Left Eye, so use the Large Club before Vordt's Great Hammer.
- **Rating: strong, and finished earliest.** Easy to learn, slow to play.

### S6. Long katana, then frost scythe

**Base:** B4 for the end; the first two stages are mine. **Class:** Assassin.

**Plays:** wide sweeps with an oversized katana and a magic edge; from Ariandel, a scythe that freezes.

| Stage | Vig | Att | End | Vit | Str | Dex | Int | Fth | Lck | Gear really available |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SL40 | 20 | 14 | 18 | 10 | 12 | 22 | 14 | 9 | 10 | Uchigatana (the swordsman outside Firelink Shrine, 100%), Magic Weapon, Sharp Gem |
| SL80 | 28 | 14 | 24 | 10 | 12 | 36 | 26 | 9 | 10 | **Washing Pole** (Handmaid 7,500 after the Easterner's Ashes in Irithyll), used two-handed; Great Magic Weapon (Farron Keep) |
| SL120 | 42 | 14 | 30 | 10 | 12 | 40 | 40 | 11 | 10 | Friede's Great Scythe +5, Snap Freeze; Washing Pole kept as the second weapon |

- **Weak against:** Midir; magic-resistant bosses blunt the scythe's second half. The Washing Pole wears out fast (WEB, common advice).
- **100%:** Friede's soul buys no spell or ring, so taking the scythe costs nothing; Rose of Ariandel waits for another cycle. Do not take the Frayed Blade first: Midir's soul also buys Old Moonlight.
- **Rating: medium until Ariandel, strong after.** The most stylish melee choice and the most uneven.

**Left out:** B9 (thrusting, on taste), B11 (bleed: eight bosses immune, most others slow; harms Anri's quest), B13 (Darkdrift depends on Yuria's fate), B2 (inside S2), B5 and B6 (inside S1).

## Recommended main: S1 Black-flame swordsman

1. **Fits the owner's taste best:** dark sword and sorcery, a big blade and spells in the same fight. It keeps the casting they liked as a sorcerer in Dark Souls II without repeating that character.
2. **Best coverage of any caster.** Picking the better of fire and dark, the average boss takes off 2%, against 23% for pure sorcery. Only Midir and Gael resist both.
3. **Works early.** Great Combustion costs 3,000 souls in the second area. Moonlight waits for Oceiros and the scythe for Friede.
4. **Good for 100%.** It can cast most of what the full spell collection asks you to gather, and its teachers are needed anyway.
5. **Recent support.** The 2025 Steam advice says the same thing the game's numbers do.

**Honest limits:** S4 does more damage and S3 is safer. If the owner wants the least trouble, choose S3 or S5. If they want the moonlight sword above all, choose S2 and accept a harder set of bosses. Starting as Pyromancer leaves S2 open through a rebirth (Luck 7, Faith 14 are the only losses).

## Carrying over to the overhauls (unchecked)

**Nothing here was checked against either mod's files or wiki.** WEB says The Convergence splits magic into about twelve schools with their own classes, vendors and catalysts, and Cinders has 27 classes and hundreds of added weapons and spells. Everything below is a guess.

| Shortlist build | The Convergence | Cinders |
| --- | --- | --- |
| S1 dark and fire | Likely survives, probably as separate dark and fire schools; mixing both may cost more | Likely |
| S2 moonlight and sorcery | Sorcery very likely; whether the sword stays central is unknown | Likely |
| S3 lightning faith | Very likely | Very likely |
| S4 twin blades | Doubtful: the mod is built around casters | Likely |
| S5 heavy strength | Doubtful, same reason | Very likely |
| S6 frost | Very likely as a caster (a Cryomancer class is named, WEB) | Unknown |

Each overhaul also needs a search for builds only it can offer. Places, prices, stats and boss absorptions here must not be reused for them.

## Gaps

- No published build states patch 1.15 or stages itself along a full route with both DLCs. Tried: Fextralife index and 16 build pages, Steam threads and guide search, GamerGuides, Dexerto, general searches.
- Spell damage and catalyst spell buff are not decoded. How S1 and S2 compare in spell damage is opinion.
- Not decoded: weak-point values such as Midir's head, and when Gael's second dark value (46) applies.
- Black Flame, Black Fire Orb, Crystal Soul Spear and Great Chaos Fire Orb are sold after handing in a tome or scroll. The shop flags are DATA; which tome sets which flag is common knowledge, not traced here.
- Whether Yorshka's Chime can be had without harming her covenant is for `missables.md`.
- Boss advice per fight should be read from `stages.md` section 6 when a build is written.

## Owner table

| | Build | Feels like | Bosses | First run | Strong from | Main catch |
| --- | --- | --- | --- | --- | --- | --- |
| **S1** | **Black-flame swordsman (suggested)** | Dark greatsword and close-up fire | Strong | Medium | Undead Settlement, full from Irithyll Dungeon | Levels spread thin in the middle |
| S2 | Moonlight sorcerer | Kills from range, later a beam sword | Medium to strong | Medium, fragile | Road of Sacrifices | Eight bosses resist magic; sword comes late |
| S3 | Lightning cleric-knight | Sword, thrown lightning, healing | Strong | Easiest | Irithyll | Plain before that |
| S4 | Lightning twin blades | Fast spinning combos | Very strong | Hard | First minute | No shield, eats stamina |
| S5 | Heavy strength | One huge hit at a time | Strong | Easy to learn | Undead Settlement | Slow; no spells |
| S6 | Long katana, frost scythe | Wide sweeps, later ice | Medium, then strong | Medium to hard | Irithyll, then Ariandel | Best weapon needs the first DLC |
