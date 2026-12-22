# Build notes — Ghol Acid Pet Ritualist (Duskdeep86)

Research pass 2026-12-20. Source B001 (source-manifest.md): forum thread "The Return of the Ritualist | King Ghol" plus its two GrimTools sheets. The sheets were read through GrimTools' own data and resolved to game records; private copies are in `source-notes/builds/B001-*.json`. Check script: `source-notes/tools/checkbuild.py`.

## Patch

- Guide thread: 1.3.1.1 (posted 2026-10-17). Both sheets were saved for 1.3.1.0; GrimTools now shows 1.3.1.2.
- Owner plays 1.3.1.2 (data.md §1). Between them, 1.3.1.2 **buffed** the build's sets: Ghol's Malice pet health 25%, Ghol's Mark Blight Fiend/Briarthorn poison and acid (confirmed in the data, data.md V1). Nothing found that weakens it. No reply on the thread (to 2026-11-25) reports the build broken.

## Masteries and roles

Ritualist = **Necromancer** (primary, mastery 50) + **Shaman** (mastery 40). Main damage: Summon Blight Fiend (acid, 16/16) and Summon Briarthorn, with Ill Omen, Spectral Wrath and the Ghol set adding resistance reduction. Active buttons in the final quickbar: Bone Harvest (1 point, only to fire the Shepherd's Crook celestial power), Call of the Grave, Ill Omen, Mark of Torment, Wendigo Totem, plus the medal augment's granted skill.

## Final sheet (VLJzWyMN), level 100

- Attributes as allocated: Physique 642, Cunning 50, Spirit 330 (sheet totals with gear: Physique 1067, Spirit 685).
- Sheet: 36,028 health, OA 2,742, DA 3,274, armour 3,592; resistances 80-83% on nine types, 13% physical.
- Skills (points): Necromancer 50, Summon Blight Fiend 16, Spectral Binding 12, Master of Death 12, Blight Burst 12, Ill Omen 10, Spectral Wrath 10, Soul Harvest 9, Rotting Fumes 7, Bone Harvest 1, Call of the Grave 1, Mark of Torment 1, Dread 1. Shaman 40, Mogdrogen's Pact 12, Wendigo Totem 12, Emboldening Presence 12, Oak Skin 10, Heart of the Wild 10, Summon Briarthorn 7, Ground Slam 4, Blood Pact 1.
- Devotion (55 = cap): Tree of Life 6, Behemoth 6, Ishtak 6, Shepherd's Crook 5, Ulo 5, Panther 4, Stag 4, Murmur 4, Scarab 4, Lotus 4, Hound 3, Lizard 3, Crossroads 1.
- Celestial powers bound: Tree of Life → Spectral Binding; Ishtak → Master of Death; Murmur → Summon Blight Fiend; Shepherd's Crook → Bone Harvest; Ulo → Ill Omen; Behemoth → Mogdrogen's Pact.
- Gear: Awakened Black Hand of Sanar'Siin (mace; the forum text called it gloves, the sheet has it as the main-hand weapon), Mythical Reaper of the Accursed (off-hand), Ghol's Mark (medal), Ghol's Raiment, Ghol's Reach, Ghol's Mantle (Ghol's Malice set), Eyes of Mogdrogen's Chosen (helm), Awakened Blightshard Amulet, Awakened Rotmender's Ring ×2, Mythical Deathwalker's Grace (boots), Bysmiel-Sect Legguards (rare pants, rolled affixes), Lunal'Valgoth's Waistguard (rare belt, rolled affixes), Mogdrogen's Ardor (relic). Every slot has an Ascended affix (Fangs crafting).
- Components: Vitriolic Gallstone, Silvercore Bolts, Black Tallow, Eldritch Mirror ×2, Aether Soul, Scaled Hide, Mark of Mogdrogen, Enchanted Earth ×2, Bloodied Crystal ×2, Sacred Plating. Augments: Ravager's Eye ×2, Rune of the Dark Progenitor, Kurn Roc Eye ×5, Ateph's Will ×2, Dreeg's Veilward ×2, Sylvarria's Essence.
- Potions (Fangs potion crafting): Perfected Tincture with Menhirus and Sansochromatis; Perfected Vial with Amplicorum and Ventorus.

## Levelling sheet (V9nQo1WZ)

Not a staged plan: a single level-100 page with 109 attribute, 22 skill and 4 devotion points unspent and no saved progression. It shows the levelling direction rather than an order:
- Necromancer 50 / Shaman 40. Blight Fiend 16 plus its modifiers; Shaman side leans on Summon Briarthorn 16, Mogdrogen's Pact, Emboldening Presence. One point each in Grasping Vines and Wind Devil to carry celestial powers.
- Devotion (51): Raven, Shepherd's Crook, Eel, Crossroads, Empty Throne, Bysmiel's Bonds, Manticore, Behemoth, Mogdrogen the Wolf, Jackal, Toad, Murmur. Powers: Mogdrogen → Ill Omen; Manticore → Blight Fiend; Behemoth → Master of Death; Shepherd's Crook → Grasping Vines; Murmur → Wind Devil.
- Gear: Scorpius Pummeler (scepter), Bloodsworn Codex (off-hand), both with Vitriolic Gallstone; Zaria's Pendant; Wendigo Gaze medal with Emblem of the Leaping Mantis.
- The thread's text adds the order: Skeletons early, then respec into Blight Fiend (needs another source or play-testing for the level brackets).

## Against the game data (1.3.1.2) and Grimarillion v98

Vanilla: every skill, constellation, item, component and augment on both sheets resolves to a 1.3.1.2 record. 22 + 20 skills, 13 + 12 constellations (559 stars match GrimTools' 559), 15 + 4 equipment slots.

Grimarillion: everything exists. Differences:

| Thing | Change in Grimarillion | Effect on this build |
|---|---|---|
| Bone Harvest | ~36-38% less vitality damage, some pierce added | None that matters: 1 point, used to trigger Shepherd's Crook |
| Ill Omen | animation name only | none (max level 10 in both; an earlier check read the cap from the wrong record) |
| Silvercore Bolts (off-hand component) | grants the active pierce-throw version of Silver Armament instead of the passive +40% damage buff | Loses the passive buff (a player-damage buff; pets do the damage). Small; a different off-hand component may be better, decide when writing the build file |
| Vitriolic Gallstone, Ravager's Eye | can also go on spears/staves | none |
| Ascension altar / item ascension UI | layout only | none; no Ascended affix or Awakened/Mythical item record changed |
| Monster-infrequent drops, enemy spawns | Grimarillion reworks spawns (Grimmest: tougher spawns) and moves some MI drops | Wendigo Gaze, Bloodsworn Codex and other farmed pieces need their drop sources checked in Grimarillion before the route sends the player to farm them |

## Grimarillion additions that strengthen this build (data-confirmed)

Method: every Grimarillion-only item record was scored on pet acid, pet poison, pet all-damage and +levels to the build's skills (`source-notes/tools/petstats.py`, `slotcompare.py` → `data/grim-slot-candidates.json`). An item only counts if another record references it (a loot table, a recipe or a set), so it can drop or be made. Then each candidate was compared with what the final build wears in that slot. "Chance" values work the way vanilla's do: 66 vanilla items use the same `ModifierChance` field (e.g. an augment with "10% chance of +200% total damage").

**Confirmed upgrade on pet damage: Medusa's Sash (belt, level 94).**
- It replaces Lunal'Valgoth's Waistguard, a rare belt whose only build stat is +1 Necromancer.
- What it gives your pets: 10% chance of +1,300% acid (about +130% on average), +70% all damage, and 100% of their fire damage converted to acid. The fire conversion does nothing here.
- What it gives you: 92 armour, 50 defensive ability, 32% chaos resistance, and +75% acid and poison (yours, not your pets').
- Its +skill bonuses go to skills of other masteries, so they do nothing for this build.
- Cost of the swap: you lose +1 Necromancer and whatever the rare belt's affixes rolled. Settle the resistance balance when the build file is written.
- How to get it: it's a random legendary from Grimarillion's belt table, which is wired into the normal accessory and beast master tables used by most monsters, so it can drop anywhere. There's no fixed farm. Its catalog blueprint needs 50 "Unobtainium", and no record drops that material, so crafting it isn't a route. Level-25, 50 and 75 versions drop too: 350%, 700% and 1,000% acid on the same 10% chance. Those help while levelling.

**Not upgrades, for the record:**
- **Rings, head, off-hand:** the best Grimarillion items there (Living Band, Leoric's Signet, Mask of Scarlet Death, Zunimassa's String of Skulls) give less pet damage than Rotmender's Ring, Eyes of Mogdrogen's Chosen and the Reaper.
- **Medal and hands:** Rotbone's Soul and Tasker and Theo Gloves would replace Ghol's Mark and Ghol's Reach, which breaks the Ghol's Malice set.
- **Amulet:** Tall Man's Finger gives pets 20% chance of +1,300% poison and +25% health, against the Blightshard's +150% acid, +150% poison, +1 Shaman and +10% pet speed. It's only better if most of the damage is poison over time. Not confirmed either way.
- **Weapon:** Gaia's Revenge (150% acid and poison for pets) is a different trade from the Black Hand's +3 Briarthorn and +55% all damage. Not confirmed.

## Grimarillion beyond items (data check 2026-12-20)

**What doesn't change**
- Necromancer and Shaman skill trees: the same skills, tiers and caps in both setups (`tools/skilltree.py`).
- Blight Fiend, Briarthorn, Wendigo Totem and their modifiers: no record changed.
- Shaman pet changes touch only Storm Totem and Wind Devil, which the final build doesn't use. The levelling sheet holds a celestial power on Wind Devil, which still works.
- Devotions: the same 559 stars. The changed devotion records only switch skill templates and let some apply to staves and spears.

**Confirmed gains**
- **Free respecs:** skill refunds and devotion refunds cost 0 gold and 0 aether in Grimarillion (vanilla charges rising gold per point, and aether per devotion point). The Skeletons → Blight Fiend switch, and any reshuffle later, cost nothing. Confirm the in-game behaviour once (to-confirm `grimarillion-free-respec`).
- **Apples of Idunn (relic, level 90).** This is a pet-damage upgrade over Mogdrogen's Ardor. It's a trade-off overall:

  | | Mogdrogen's Ardor (current) | Apples of Idunn |
  |---|---|---|
  | Both | +1 all skills, the same completion-bonus table | (same) |
  | Passive to pets | +100% all damage, +6% defensive ability | +100% all damage, +20% health, +15% total speed |
  | Skill | Toggle: you get +12% total speed; pets get +25% health and armour | Cast it: for 8 s every 24 s, pets nearby get +225% all damage and +15% speed; heal and 20% damage absorption |
  | Other | +450 health | +40% vitality resistance, health regeneration |

  How to get it: crafted by Pelanis in the Personal Hideout from Hunger of Limos, Kilrian's Soul, Vicious Jawbone, 15 Electrum Coins and 400,000 gold. Hunger of Limos is itself crafted from Spirit Blight, Bindings of Bysmiel, Leathery Hide, 9 Electrum Coins and 250,000 gold. Electrum Coins drop as a crafting material, and the Shattered Realm chests drop them too. The quickbar needs one more button for its skill.

**Not confirmed: needs an in-game check, or it changes the build**
- **Masamune's "Shattered" affixes (Personal Hideout).** You give him a legendary helm, gloves or boots, plus a Shattering Orb and 250,000 gold, and he rerolls it with random Shattered affixes.
  - The helm affix pool includes Blight Fiend modifiers: one more Fiend per cast, 50% cooldown reduction, or no energy cost. Rings can roll +2 Blight Fiend.
  - But the recipe for Ghol's Reach points to a loot table that makes a helm record, not the gloves. Its notes also say an 80% chance to destroy. Whether the Ascended affix survives is unknown. Don't route it without testing it in game.
- **New masteries.** Several of Grimarillion's 32 masteries have larger pet buffs than Shaman (top values at max level):
  - the Diablo 3 Necromancer: Frenzy +350% pet damage, Commander of the Risen Dead +180% damage and health;
  - Earth: Volatility +390%;
  - Storm: two +154% skills.

  Shaman's best is Primal Bond at +166%, and the final build doesn't use it. Swapping Shaman out would also lose Briarthorn, Wendigo Totem and Mogdrogen's Pact. Ghol's Mark and Ghol's Reach buff Briarthorn, so the set would lose value. That's a different build, not a confirmed upgrade to this one.
- **Inusat and Infernus:** Inusat turns augury cards into items. Infernus turns a legendary's granted skill into a skill rune. Nothing here is a pet gain this build needs.
- **Unused data:** the Shattered pet modifiers with +250-300% all damage aren't referenced by any item or table, so you can't get them.

## Levelling sources (2026-12-20)

Search: 9 fetches and 2 searches, Crate forum. No page was blocked. The skill trees, tiers and point budgets below come from the 1.3.1.2 data (`tools/skilltree.py`). Skill tiers unlock at mastery levels 1, 5, 10, 15, 20, 25, 32, 40 and 50 (`gameengine.dbr`). Points from levels: 27 by level 10, 57 by 20, 87 by 30, 117 by 40, 147 by 50, 187 by 70, 227 by 90 and 237 by 100. GrimTools counts 250 at 100, so 13 come from quests (data.md §7).

| Source | Fit | What it gives | Problem |
|---|---|---|---|
| Maya's Necromancer levelling sheet, quoted in Maya's "Nurgle Bath Bombs" Cabalist and "boO" Ritualist threads, and in Duskdeep86's 1.3.0 Ritualist thread | Necromancer side of this build; the author of B001 points to it | Necromancer skill state at levels 10-94, a devotion order, all Physique | Written for older patches. Checked against 1.3.1.2: the level-10 state fits exactly (27 points). Levels 20 and 30 are 1 point over the level budget, so they need a quest point. The "level 40" state needs mastery 50 and 136 points against 117, so it can't be a level-40 state as transcribed. No Shaman side, items or difficulty levels. |
| Paikis, "[1.2.1.0] Beginner's Fire Pet Cabalist" | Same Necromancer pet opening (Skeletons → Blight Fiend at 15-28) | Point-by-point order and a GrimTools sheet at levels 10, 18, 27, 33, 40, 50 … 100; levelling items with sources (Wendigo Gaze from a Barrowholm quest, Death-Watcher Pendant from Benevald, Lunal'Valgoth's from Malmouth plains) | Occultist second mastery; 1.2.1.0 |
| S.E.P_Ralf, "[1.2.1.5] HC SSF Beginner Vitality Ritualist" | Shaman → Ritualist, not a pet build | A GrimTools sheet every 10 levels, devotions by level, items with sources, Elite at 54 and Ultimate at 71 | Different damage type |
| Duskdeep86 (B001) | The target | Skeletons first, then a Blight Fiend respec; Scorpius Pummeler from Korvan Sands after Act 1 with two Vitriolic Gallstones; Cage Soul prefix armour; Normal SR 26-31 at level 100, Elite once Ghol's set is in, Ultimate once core gear is in | No stages |

Verdict: **no source yet gives a confident, staged plan for this build.** The best way to get one is to read Paikis's per-level GrimTools sheets: they are real saved states, so their point budgets hold. That covers the Necromancer opening (levels 10-27). Add the Shaman side to the final allocation (Briarthorn, Mogdrogen's Pact, Wendigo Totem), then check every bracket with `skilltree.py` against the budget above. Doing that is Stage 3 design work and is checked against data, not guessed.

## Draft levelling brackets (2026-12-20)

**Paikis's sheets, read.** All 11 per-level sheets (10, 18, 27, 33, 40, 50, 60, 70, 80, 90, 100) were pulled from GrimTools and saved privately (`source-notes/builds/B002-paikis-sheets.json`). They were saved under build version 1.1.9.8 and pair Necromancer with Occultist. Against the 1.3.1.2 point budget, level 10 spends exactly what levels give; from level 18 each sheet spends a little more (+1 by 18, +3 by 50, +5 by 80 and 90, +11 at 100). So the sheets assume quest-reward skill points arriving along the way, which matches GrimTools' 250 total. What carries over to this build is the Necromancer opening: Raise Skeletons to 16 first, Undead Legion and Will of the Crypt next, then Blight Fiend from level 18 and to 16 by 33. The Occultist side, gear and devotions don't carry over.

**The draft.** Designed here: the Necromancer opening follows Paikis, the Shaman side is added at Paikis's second-mastery point, and the end state is the author's final sheet. It is checked by script (`source-notes/tools/brackets.py` on `source-notes/builds/B001-brackets-draft.json`) against 1.3.1.2: each bracket spends only the points levels give (no quest points assumed until the final respec), every skill meets its mastery tier, no modifier is taken without its parent skill, and no points are refunded except at the two declared respecs. It has not been played.

| Level (points from levels) | Skills added or raised; earlier points stay unless refunded | Why |
|---|---|---|
| 10 (27) | Necromancer 9, Raise Skeletons 16, Bone Harvest 1, Spectral Binding 1 | Skeletons maxed first |
| 18 (51) | Necromancer 20, Undead Legion 11, Summon Blight Fiend 1, Spectral Wrath 1 | Skeleton numbers, first Fiend |
| 27 (78) | Necromancer 25, Undead Legion 12, Will of the Crypt 12, Blight Fiend 9, Rotting Fumes 1 | Skeleton damage, Fiend grows |
| 33 (96) | Blight Fiend 16, Shaman 10, Summon Briarthorn 1 | Fiend maxed; Shaman opens |
| 40 (117) | Shaman 15, Briarthorn 12, Mogdrogen's Pact 1, Spectral Wrath 5 | Briarthorn carries |
| 50 (147) | **Respec:** refund Raise Skeletons, Undead Legion and Will of the Crypt (40 points). Necromancer 40, Blight Burst 12, Rotting Fumes 12, Spectral Wrath 10, Ill Omen 10, Shaman 20, Briarthorn 16, Heart of the Wild 7, Wendigo Totem 1 | Blight Burst unlocks at mastery 40; the build switches to its Fiend-and-Briarthorn core |
| 60 (167) | Shaman 25, Oak Skin 10, Heart of the Wild 10, Mogdrogen's Pact 3 | Defence |
| 70 (187) | Necromancer 50, Master of Death 10 | Master of Death unlocks at 50 |
| 80 (207) | Master of Death 12, Mogdrogen's Pact 12, Spectral Binding 10 | |
| 91 (228) | Shaman 40, Emboldening Presence 6 | Briarthorn's tier-8 modifier unlocks at 40 |
| 100 (237) | Emboldening Presence 12, Wendigo Totem 4 | |
| 100, final (250) | **Respec:** Rotting Fumes 12→7 and Briarthorn 16→7 (gear +skills cover them). Add Spectral Binding 12, Soul Harvest 9, Dread 1, Call of the Grave 1, Mark of Torment 1, Ground Slam 4, Wendigo Totem 12, Blood Pact 1 | Matches the final sheet exactly; uses the 13 quest points |

- **Quest points (settled 2026-12-21, data.md §7):** 2 skill points per playthrough of Normal and Elite (Kasparov's Experiment in Act 1, The Hidden Path's Keeper), and 9 on Ultimate (the same two plus one each from AoM's The Other You, FG's Tomb of the Eldritch Sun and the three Shattered Realm checkpoint quests, and FoA's Dirge of Night and The Dread). So 4 arrive while levelling on Normal and Elite; most of the 13 need Ultimate and Shattered Realm, which fits keeping them for the final respec. Each extra point goes to the next bracket's first item.
- **Respec cost:** free in Grimarillion (0 in its data). In the base game, the character record charges per refunded point on a rising table, from 25 to 15,000 iron bits. The devotion table has explicit steps every 20 points (0, 20, 40 … 380), which suggests the price rises with points refunded so far rather than with level; the skill table has no step list, so the level-50 refund of 40 points has no exact price yet.
- **Design choices to test in play:** keeping Skeletons to 50, and Briarthorn at 16 until gear +skills arrive.

## Draft devotion order and attributes (2026-12-20)

**Data.** All 105 constellations were decoded from 1.3.1.2 (`source-notes/tools/devotions.py`): stars, affinity needed and affinity given, the same in Grimarillion. The five Crossroads share one name, so they're keyed by the affinity they give. Celestial powers sit on the last star (Shepherd's Call star 5, Acid Spray star 6, Giant's Blood star 6, Howl of Mogdrogen star 6, Cleansing Waters star 5, Nature's Guardians star 6), except Murmur, whose power is on star 4; that's why the build stops Murmur at 4 of 6.

**Check.** Both orders below run star by star through `source-notes/tools/devorder.py` (plan: `source-notes/builds/B001-devotion-draft.json`). A star can only be taken when completed constellations already give the affinity it needs; partial constellations give nothing; a refund is refused if it leaves another constellation short; the total never passes 55. Both orders pass and end on exactly the author's two sets.

**Levelling (51 points, ends on the author's levelling set).** In order: Crossroads (Eldritch) → Raven 4 → Crossroads (Ascendant) → Shepherd's Crook 5 → Crossroads (Primordial) → Eel 3 → Toad 4 → Crossroads (Chaos) → Jackal 3 → Bysmiel's Bonds 5 → Murmur 4 → Empty Throne 4 → Manticore 6 → Behemoth 3 → Mogdrogen the Wolf 6.
- Bind Shepherd's Call to Bone Harvest (taken at level 10), Acid Spray to Summon Blight Fiend, Howl of Mogdrogen to Ill Omen (from the level-50 bracket). These follow the author's sheet.
- The author binds Master of Death to Behemoth, but at 3 of 6 stars Behemoth has no power yet, and binds Murmur to Wind Devil, which these brackets don't take. Where to bind Murmur while levelling is open.

**Final (55 points, rebuilt from zero after refunding the levelling set).** In order: Crossroads (Primordial) → Hound 3 → Lizard 3 → Scarab 4 → Stag 4 → Panther 4 → Lotus 4 → Crossroads (Chaos) → Rat 4 → Behemoth 6 → Murmur 4 → Ulo 5 → **refund Rat** → Tree of Life 6 → **refund Crossroads (Primordial)** → Crossroads (Ascendant) → Shepherd's Crook 5 → **refund Crossroads (Ascendant)** → Ishtak 6. Peak spend is 45, so the temporary stars fit under the cap.
- Bindings, from the final sheet: Shepherd's Call → Bone Harvest, Giant's Blood → Mogdrogen's Pact, Cleansing Waters → Ill Omen, Tree of Life → Spectral Binding, Nature's Guardians (Ishtak) → Master of Death, Murmur → Summon Blight Fiend.
- **Self-support.** The final set has only one Crossroads, but Shepherd's Crook needs Ascendant 1 that nothing else gives, and Behemoth needs Chaos 3 against 2 from other constellations. So whichever Crossroads is kept, one constellation counts its own affinity toward its own requirement. The author's GrimTools sheet is in the same position, so GrimTools allows it; the draft assumes the game does too. The base game's rule isn't in the data. To be confirmed in play at the "refund Crossroads (Ascendant)" step; if the game refuses, the fix is to keep that Crossroads and drop one star elsewhere.
- **Cost of the switch:** free in Grimarillion. In the base game a refund costs 1 Aether Crystal per star plus gold on the same rising table as skills; alternatively a Tonic of Clarity resets all devotions (Grimarillion sells it for 12,000 at Devil's Crossing, Friendly).
- **When devotion points arrive (S001, 2026-12-21):** Normal alone has 55 shrines across Acts 1-8 (GrimTools numbering: Act 1 has 9, Act 2 has 7, Act 3 has 9, Act 4 has 7, Act 5 has 3, Act 6 has 3, Act 7 (FoA) has 6, Act 8 (FG) has 11), which equals the 55-point cap. If each restored shrine gives one point (the usual rule; not yet checked in the data or S002), a full Normal run fills both orders without Elite. Elite has 58 and Ultimate 66 for missed ones. Some shrines need a restoration item, others a fight. Grimarillion's missing Drang'Gal levels hold no shrine on these lists.
- **The 55th shrine needs a faction quest (W002 + S001, 2026-12-21):** Mogdrogen's Shrine in Asterkarn Valley is one of the 55 and is cleansed by Rhowari Legacy, which needs Honored with the Rovers. Without it a full Normal run gives 54 points, one short of both devotion orders.

**Attributes.** The final sheet spends 74 points in Physique and 35 in Spirit (642 and 330). Paikis's sheets put nearly everything in Physique, with a little Spirit early to wear gear. Draft: Physique by default; Spirit only when an item you want to wear needs it; end at 74 and 35. Attributes aren't locked in: the Tonic of Reshaping resets them. In the base game, a blacksmith (Ashes of Malmouth and later) crafts it for 150,000 gold and 1 Aetherial Mutagen; Grimarillion also sells it for 12,000 at Devil's Crossing (Friendly).

**Awakening and Ascension costs (D001 recipes, 2026-12-21).** Awakened Black Hand of Sanar'Siin and each Awakened Rotmender's Ring cost 8 Ashes of Awakening, one component and 200,000 gold at the Runed Orb, plus the Epic item itself. Ascending each legendary at Jornn costs 2 Ashes, 5 Soul Fragments, a Celestial Lotus, an Aspect of Beronath, an Aetherial Mutagen and 250,000 gold. Totals for the final sheet: 54 Ashes and about 4.35 million gold (rates.md).

## Open for this build

- Drop sources under Grimarillion for farmed pieces: **settled 2026-12-21 (D001 loot tables, vanilla vs Grimarillion v98).** Grimarillion removes no drop source for any piece the build uses; it only adds some:
  - Wendigo Gaze: Wendigo monsters (the Wendigo bosses and heroes, the three turned Wendigo and one bounty target). Grimarillion also lists it at two of its item-swap NPCs.
  - Bloodsworn Codex: female Chthonic cultists (the `humanchthonic_cultist*` creatures). Grimarillion also lists it at two item-swap NPCs and adds a "Replica" version at the Darkest Dawn smith.
  - Scorpius Pummeler: scorpions (normal, champion, the four scorpion heroes, the Eldritch scorpion). Same Grimarillion extras as the Codex.
  - Zaria's Pendant: one cultist captain (`cultist_captain_02`). Same extras.
  - Ghol's set pieces, Black Hand of Sanar'Siin, Blightstone Invoker, Reaper of the Accursed, Rotmender's: the general legendary tables (plus craftable versions for the Ghol pieces), unchanged. Grimarillion adds Shattered versions of Ghol's Mark and Reach and a dual-rare focus table.
  - How the item-swap NPCs and the Darkest Dawn smith's replicas work isn't read yet (an optional extra, not needed for the route).
  - Where each monster sits (area per difficulty) comes from stages.md and the walkthroughs when the farm steps are written. Faction purchases are decoded (data.md §6): every augment the build uses is a Revered-tier buy (Barrowholm, Kurn, Bysmiel, Dreeg, Coven).
- Levelling: skill brackets, devotion orders and attribute split drafted and data-checked (above). The base-game respec price is settled (2026-12-22, D001 `femalepc01.dbr`/`malepc01.dbr` `reclamationPointCosts` 25;50;100… with `reclamationPointTiers` 0;20;40…): 40 points from zero cost 20×25 + 20×50 = 1,500 Iron Bits. Still open: where to bind Murmur while levelling, and the self-support step (in play).
- Grimarillion bundles Grimmest (tougher spawns). The author's SR 30-47, Crucible 200 and superboss results are vanilla; how much harder Grimarillion makes them is unknown. Matters for the owner's bar ("easily clears endgame"). **Settled 2026-12-21 (data.md §8):** there's no separate Ungrim download any more; Grimmest's spawn level follows the game's Veteran switch on Normal (Normal = Grimmer, Veteran = Grimmest). Max difficulty is Veteran, so the full Grimmest spawns apply. The build's toughness against them stays a fallback question in each step, not a research gap.
