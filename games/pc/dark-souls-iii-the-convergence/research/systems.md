# Systems: The Convergence 2.2.1 for a first-time player

Researched 2026-12-31. **DATA** = this mod's files (tools in `source-notes/tools/`). **WIKI** = the-convergence-mod.wikidot.com, no version on most pages (its item pages are often older than the files). **INFERRED** = my reading. Class kits, tomes and item sources: `data.md`. Areas and bosses: `stages.md`. Builds: `build-candidates.md`.

## 1. What shapes a first character

1. **FP comes back by itself**, about 5% a second (WIKI new-mechanics). Magic is a main weapon from the first minute, not a limited extra.
2. **Weapon scaling has no soft cap.** Every point up to 99 adds the same. HP and FP do have breakpoints (section 4).
3. **Upgrades beat stats early.** A weapon goes from x1.0 to x1.5 attack at +10, a spell tool from x1.0 to **x2.0**. Upgrade the tool first on a caster.
4. **One element per weapon.** A dark sword deals only dark, an infused sword only its new element. A boss that resists it halves the whole build, so carry a second element.
5. **Every spell takes one slot**, and all twelve teachers are in Firelink from the start (DATA placement; `missables.md` agrees for Karla, Cornyx, Irina).
6. **Any class can become any build.** The class sets the first two hours, not the end. There is no class ascension: the "altars" are covenant shops (section 7).
7. **Level up, split Estus and craft at any bonfire** (menu text DATA, WIKI).
8. **The first boss** (Watchdog of Firelink) has 960 HP and a starting weapon hits for about 140 to 280. Vordt has 1,500.

## 2. Classes

30 classes plus Lost Soul (level 1, no gear). The full table with stats, weapons, spells, rings and covenants is in `data.md`; not repeated here.

- Stats add up to level + 89 except four classes that are short: **Aeromancer -10, Light Sorcerer -13, Cryomancer -4, Necromancer -4** (DATA; INFERRED a quiet handicap).
- Every class starts wearing or carrying a covenant item and a ring, with 3 Estus charges and the Coiled Sword.
- Can't use their own gear at first: Paladin's Aegis (18 Strength), Assassin's bow (12 Strength).
- Easiest openings by attack at the start (DATA, one-handed): Maul of the Dead 269 (Death Knight), Legionnaire's Cutlass 237 (Izalith Legionnaire), Lion Knight Axe 235 (Battlemage), Evangelist's Axe 227 (Blood Guard), Pontiff Knight Great Scythe 221 (Forlorn Soldier), Moonlight Straight Sword 216 (Arcane Infiltrator), Stone Hammer 212 (Dreadnought), Lothric Sword 198 (Knight), Astora Straight Sword 191 (Blade of Gwyn), Eagle of Light 190 (Oolacile Vanguard), Threaded Hexed Sword 181 (Warlock), Blue Flame 148 (Sorcerer), Sacrificial Blade 142 (Blood Guard's second).
- Never take as a gift: Ashen Pendant (stops FP regain), Vulnerability Pendant (75% less HP), Impairing Pendant (75% less damage). They are self-handicaps.
- WIKI class pages show different stats or weapons for several classes (Sorcerer, Blood Guard, Assassin, Necromancer). The files win.

## 3. Schools of magic

| School | Teacher | Stat | Damage type | First tool | Tomes, in opening order |
|---|---|---|---|---|---|
| Crystal sorcery | Orbeck | Int | magic | Sorcerer's Staff | Sage's, Logan's, Crystal Scroll |
| Hexes | Karla | Int, some Faith | dark | Heretic's Staff | Darkness, Dregs, Manus |
| Aeromancy | Volaris | Int | physical | Forossan Drake Staff | Forossan, Tempest Scroll |
| Light sorcery | Halflight | Int | lightning | Pilgrim Staff | Golden, Oolacile, Dusk |
| Pyromancy | Cornyx | Int + Faith | fire | Pyromancy Flame | Great Swamp, Carthus, Izalith |
| Cryomancy | Einar | Int + Faith | dark, frost | Dark Flame | Grave Warden, Frozen |
| Geomancy | Morax | Int + Faith | physical, some fire | Doused Flame | Earthen, Quelana, Forbidden |
| Druidism | Olek | Int + Faith | magic, summons | Verdant Bough | Conclave, Verdant, Nature |
| Lightning miracles | Edyrem | Faith | lightning | Canvas Talisman | Blessed, Lordran |
| Blood miracles | Vyasa | Faith + Int | dark, bleed | Corrupted Talisman | Blood, Deep, Londor |
| Holy miracles | Irina | Faith | physical, heals | Cleric's Sacred Chime | Carim, Righteous, Mystery |
| Necromancy | Brazius | Faith | magic, summons | Necromancer's Talisman | Necromancer's, Dead, Immortal |

- Full spell list with FP, needs, slots and source: `node tools/spells.mjs`. Base damage: `node tools/spelldmg.mjs`. Tome places: `data.md`.
- **The tool's element decides its strength.** The item text rates each tool per element: Heretic's Staff is Strong in dark, Moderate in magic, Weak in physical and lightning. The files' curves are 100 / 80 / 60 / 40%. Use the school's own tool.
- **Tool curves**: tools that use one stat grow to 99; tools that use Int **and** Faith stop growing at **50 in each** (curves 23-26).
- First tools: base 100, scaling 65. Second tools (Sceptre of Shadows, Frozen Flame, Tempest Staff, Sunlight Talisman ...): base 110, scaling 75.
- Example, Heretic's Staff: 120 at the Warlock's start, 200 at +5 with Int 28 / Faith 14, 309 at +10 with 40 / 20. Sceptre of Shadows +10 at 40 / 20: 358.

### Weapons that also cast (new kind of gear)
Sword hand and magic hand are one, and they upgrade like tools (attack x2.0 at +10). **They can't take resins or weapon spells** (DATA flag; checked on Blue Flame and Sacrificial Blade).

| Weapon | Casts | Element | Source |
|---|---|---|---|
| Blue Flame | sorceries | magic | Sorcerer class; ground, Irithyll (Distant Manor) |
| Sacrificial Blade | blood miracles (from the class kit) | dark | Blood Guard class; Schiyo's drop, Settlement or Cathedral |
| Heysel Pick | sorceries | magic | ground, Road of Sacrifices (Halfway Fortress, 54 m) |
| Golden Ritual Spear | sorceries | lightning | Halflight sells it |
| Maelstrom Razor | aeromancy (INFERRED) | physical | ground, Archdragon Peak |
| Star of Despair; Demon's Scar; Caimar's Greatstaff | conjurations | dark; fire; magic | Realm of Moonlight; Chaos Citadel; Caimar's soul |
| Preacher's Right Arm | sorceries | dark | Ringed City |

### Soul Charge
Ten damaging crystal sorceries charge the next one for **+30%** (item text and effect value 1.3, DATA).

### Weapon spells
Flat damage added to the right-hand weapon. They work on nearly every weapon with its own element too, for example Dark Sword, Royal Dark Sword, White Mist and Moonlight Greatsword (DATA flag; not on Moonlight Swordspear). Not seen in play.

| Spell | Adds | Seconds | FP | Needs |
|---|---|---|---|---|
| Magic / Great Magic / Crystal Magic Weapon | 40 / 60 / 80 magic | 90 / 60 / 30 | 200 / 300 / 400 | Int 16 / 30 / 40 |
| **Black Flame Arc** (Einar, no tome) | 80 dark | 60 | 500 | **none** |
| Living Flame Arc (Olek, no tome); Putrefied Blade (Brazius) | 80 magic | 60 | 400; 500 | Int 10 + Faith 10; Faith 20 |
| Carthus Flame Arc (Carthus tome) | 80 fire | 60 | 500 | Int 5 + Faith 5 |
| Lightning Blade (Edyrem, no tome) | 80 lightning | 60 | 350 | Faith 18 |
| **Darkmoon Blade** (Yorshka's covenant) | **160 magic** | 60 | 350 | **Int 40**, not Faith |
| Frozen Weapon (Einar) | frost build-up 40 a hit | 60 | 500 | none |
| Blood Blade (Vyasa, Londor tome) | 80 dark (INFERRED column) | 60 | 750 | Int 10 + Faith 20 |

Wiki rule: only one buff per category at a time (page mentions 2.0 to 2.1).

### Summons
- **Druid**: Hound-Rat (9/9), Hound (10/10), Giant Rat (15/15), Centipede (16/16), Wretch (17/17), Rock Lizard and Ghru (20/20), Giant Crab (22/22), Ravenous Lizard and Elder Ghru (25/25). All 200 FP. Forlorn Dissenters add Outrider Knight (27/27).
- **Necromancer**, Faith only: Skeleton 15, Hollow Soldier 18, Thrall 20, Writhing Corpse 22, Hollow Manservant and Bonewheel 25, Lycanthrope 30, Warden Skeleton 33, Darkwraith 35, Deep Accursed 37, Pus of Man 40. 150 to 650 FP.
- Commands: Targeting Crystal and Green Separation Crystal, 100 souls each (Handmaid, Olek, Brazius). Druid and Necromancer start with both.
- **How many can be out at once, how long they last and how they scale isn't decoded** (section 14).

### Casting speed
- Casting covenants give +15 or +20; Royal Dark Sword +40 while held; Band of Quickening +99 but spells cost double (item text). No attribute was found that raises it (WIKI page on it was empty).

## 4. Attributes

| Stat | Values (DATA curves) | Aim |
|---|---|---|
| Vigor, HP | 1: 100, 5: 500, **20: 1,000**, 40: 1,400, 99: 2,000 | 20 early (33 a point from 5 to 20, then 20, then 10). 35 to 40 late |
| Attunement, FP | 1: 500, 20: 1,000, 40: 1,400, 60: 1,800, 99: 2,000 | 16 to 24 for a sword caster, 30 or more for a pure caster |
| Strength, Dexterity, Intelligence, Faith | attack rises evenly from 1 to 99 | meet the weapon's needs, then only the best-scaling stat |
| Endurance | stamina curve not identified | 20 to 28 late (INFERRED from the unmodded game) |
| Vitality | load curve not identified | only as much as the armour needs |
| Luck | item discovery x1.0 at 1, x1.2 at 20, x1.6 at 40, x1.8 at 60, x2.0 at 99 | leave it, unless you want to farm |

- **Stats give no defence or resistance at all.** Defence and every resistance come from soul level only: 50 at level 1, 100 at 100, 150 at 200, 200 at 300 (DATA). Luck no longer raises bleed or poison (both curves are 0).
- **Level cost**: the curve row is empty in both games, so the program holds the formula. INFERRED unchanged. Bosses pay far more than unmodded (Vordt 4,000 up to Midir 150,000).
- **Respec**: "Reallocate attributes" exists in the menu text; `missables.md` has Rosaria (Cathedral) keeping respec and appearance. The price wasn't read.

## 5. Weapon upgrades

| Path | +1 to +10 |
|---|---|
| Ordinary (Titanite) | Shard 2/4/6, Large Shard 2/4/6, Chunk 2/4/6, Slab 1 |
| Special (Twinkling Titanite or Titanite Scale) | 2/3/4/5 (+1 to +4), Titanite Slab 1 (+5), Metallic Shard 1/2 (+6, +7), Large Metallic 3 (+8), Metallic Chunk 2 (+9), Metallic Slab 1 (+10) |
| Spell tools and casting weapons | first material 3/5/7/9 (+1 to +4), then the school's titanite: Shard 1/2, Large 1/2, Chunk 2, Slab 1 |

- **Everything ends at +10**; there are no +5 weapons (WIKI agrees).
- School materials: Arcane Crystal then Crystal (magic); Sacred Idol then Galvanic (lightning); Murky Sediment then Ebony (dark); Smoldering Stone then Molten (fire); Glimmering Dust then Etched (physical). Teachers sell the second kind for Hollow's / Soldier's / Knight's / Champion's Remains plus 500 / 2,500 / 10,000 / 40,000 souls. Greirat does the same for Metallic.
- **Attack per level**: +5% each for normal and special weapons, scaling x1.40 rising to x1.60. Raw weapons and Wolf Knight's Sword, Bronze Axe: attack up to x2.70, no scaling.
- **Farmable offline without limit**: Twinkling Titanite and Scales are sold (Greirat after Pontiff 16,000 and 18,000 souls; Prisoner Chief's Ashes 32,000 and 36,000). Boss refights give Remains and the soul again (WIKI, `stages.md`).

### Infusions
- **Heavy, Refined, Sharp, Raw** as before. **Crystal, Air, Light** (with Int); **Lightning, Divine, Grave** (with Faith); **Stone, Chaos, Essence, Dark** (with Int + Faith); **Luck**. Gone: Simple, Fire, Deep, Poison, Blood, Blessed, Hollow.
- An elemental infusion turns the **whole** attack into that element; it doesn't split it.
- Infused weapons still take resins and weapon spells (DATA flag on every infusion row checked). In the unmodded game elemental ones can't.
- **All four coals are sold by the Handmaid from the start**, 1,000 souls each. Gems 2,500 each, no limit: Heavy, Refined, Sharp with Mortician's Ashes (Undead Settlement), the rest with Dreamchaser's Ashes (Farron Keep).
- Weapons with an element of their own (most new ones) can't be infused.

## 6. Status effects

| Effect | What it does (DATA) | Notes |
|---|---|---|
| Bleed | A burst of a share of max HP plus a flat part, different per weapon: Black Blade 5% + 150, Dragon's Blood Blades 7% + 50 | WIKI: about half the bosses take 50% less bleed damage, Gael 80% less in part three |
| Frost | Pontiff Knight Great Scythe and White Mist: 5% + 50, then an 8-second state. Build-up 50 a hit for the scythe, 30 for the katana (50 for its skill) | Whether the target also takes more damage in that state, as unmodded, isn't decoded |
| Frost and black flame | Oblivion (Einar): dark hits do more damage and cancel the frost, so it can be built again. WIKI names this loop as the cryomancer's plan | Text says +10%, the effect row says x1.2 |
| Poison, toxic | Over time, share of HP plus flat. Toxic arrow 0.1% + 13 a second for 90 s, and slower stamina | Bosses' limits vary: `stages.md` |
| Curse | Some hexes and basilisks | not checked |

- **999 = immune** in the boss table. Frost fails on Vordt, Yhorm, Dancer, Friede (first and third parts), Pontiff, Master of the Depths and the Vessel or Lilianne. Bleed fails on Wolnir, Pontiff, Old Demon King, Dragonslayer Armour.
- Best targets: Abyss Watchers (bleed 150, frost 100), Consumed King (bleed 100), Dragonslayer Armour (frost 100), Friede (bleed 100).

## 7. Covenants

Wear one covenant item; it is a passive bonus **and** a 10% chance of its material (and school material) on kills, offline (`data.md`). Unkindled Warriors drop titanite at about 20%.

| Bonus | Covenants |
|---|---|
| +5% of one damage type | Darkmoon Faithful magic; Aldrich Faithful, Forlorn Dissenters dark; Warrior of Sunlight lightning; Izalith Disciples fire; Mound-makers, Unkindled Warriors physical |
| Weapon play | Clan of Giants +5% weapon attack; Watchdogs of Farron 10% less weapon stamina; Assassin's Brotherhood +3% weapon damage and stamina speed |
| Casting speed | +15 Children of Velka, Stray Wanderers, Forossan Survivors, Seekers of Sunlight; +20 Forossan Sages, Lloyd's Devout |
| FP | +10% Spears of the Church; +5% Oolacile Survivors, Conclave, Gravelord; +3% Students of the Dragon |
| Cheaper spells | Followers of Flame 5% (conjurations), Way of White 5% (miracles) |
| Health | Way of Blue +5% HP, Rosaria's Fingers 2 HP over time |

- **Altars are shops.** They trade gear and the strongest spells for 5 to 20 covenant materials plus souls. Each altar also sells its own material without limit: 1,000 souls + 3 of a first-tier school material (DATA: Aldrich, Dissenters, Sages, Sunlight, Spears, Lloyd's, Gravelord, Rosaria, Conclave, Izalith, Mound-makers, Darkmoon, Watchdogs, Brotherhood). **Nothing here needs other players.**
- Places: `missables.md`. Blue Sentinels (+15 casting speed) has no reachable source there. Owning a badge is enough for its achievement.

## 8. Rings that matter early to late

| Ring | Effect (DATA values unless "text") | Where |
|---|---|---|
| Life Ring | HP x1.10 | Handmaid, Dreamchaser's Ashes (Farron Keep) |
| Chloranthy Ring | stamina speed +20 | Road of Sacrifices, Sage's Ruins (42 m) |
| Ring of Favor | HP, stamina, load x1.06 | Undead Settlement (45 m) |
| Havel's Ring | load x1.35 | Dreadnought class; Beheaded Knight's soul |
| Element rings, +5% | magic, fire, lightning, dark, physical | most classes start with one |
| Element rings, +10% | Charred Band (Settlement), Nether Ring dark (Catacombs, 8 m from High Lord's Antechamber), Static, Telekinetic, Crystalline Loop (Farron, Great Bridge) | as listed |
| Element rings, +15% | Ring of Manus dark (Irithyll, Merchant's Caravan 61 m), Bellowing Dragoncrest magic (Dungeon), Witch's fire (Smouldering Lake), Sun's First Born lightning (Realm of Moonlight), Battlemage Band physical (Lothric Castle) | as listed |
| Clutch rings | +15% of one type, 10% more damage taken | Irithyll, Dungeon, Demon Ruins |
| Lloyd's Sword Ring | +15% all attack at full HP (text) | Cathedral, Sacrificial Chamber (124 m) |
| Shell of Graz'zt / Anse Syen / Asmodeus / Malphas | dark / magic spells +10% / weapons +12% / physical spells +10% | Ludleth: one Soul of a Greater Foe + 7,500 souls. **Text says one Shell at a time** |
| Ring of the Lost | +2 to five stats | Aedan, Irithyll |
| Red Tearstone, Leo, Hornet, Hunter's, Knight's | as unmodded in name; values not checked | `avail.mjs item` |

Four ring slots as before. Whether the +5, +10 and +15 rings of one element add up isn't tested; they use separate effects (INFERRED yes, and a 2021 player on 2.0 reports 65% lightning from four rings and the covenant).

## 9. Estus, embers, recovery

- **Estus Flask**: 450 at +0, 787 at +5, 1,125 at +10 (unmodded 250, 535, 600). At 1,000 HP one early sip is 45%.
- **Ashen Estus**: 400 FP at +0, 600 at +5, 800 at +10 (unmodded 80, 150, 200).
- FP refills alone, so most flasks should be Estus; casters keep one or two Ashen for bosses (INFERRED).
- **Ember**: HP x1.3 (DATA).
- Alchemy at bonfires turns reagents into resins, urns, potions and elixirs. List: `shops.mjs "Alchemist's Guild"`.

## 10. Rolling, weight, poise, stamina

- Poise table (ToughnessParam) and movement table (MoveParam): **unchanged, checked** (all rows identical to unmodded). So poise still only helps in heavy swings.
- Roll limits 30 / 50 / 70% are in the program, not the tables: INFERRED unchanged. **Stay at or under 70%.**
- Armour: 372 pieces changed, 199 new. Many new robes give casting discounts or +1 / +2 to stats (WIKI class pages).
- Weapon weights to plan for: White Mist 8, Royal Dark Sword 10.5, Moonlight Greatsword 10.5, Dark Sword 4.5, Blue Flame 2, Dragonslayer Paired Greatswords 18.
- Weapon stamina is cut by Watchdogs of Farron (10%), Shell of Asmodeus (12%) and Lion Knight's Gambit (20%).

## 11. Controls and new moves

- Casting, attuning and skills use the unmodded buttons. No dual-cast control was found in the menu text; "dual casting" is two different tools, one in each hand.
- 110 new weapon skills. **Tool skills are worth a button**: Heretic's Staff +15% dark spell damage for 60 s, Sceptre of Shadows and Sacrificial Blade 15% cheaper spells for 60 s. They work from either hand, so a second tool can sit in the off hand only for its skill.
- Katana movesets were changed in 2.2 (WEB, changelog excerpt; not read in full: Nexus refused).
- Moonlight Straight Sword and Moonlight Greatsword send a wave on a fully charged strong attack.

## 12. Hollowing, curse, luck

- The Hollow infusion is gone, so **hollowing has no build use**. Dark Sigils, Yoel and Yuria still exist for the ending (`missables.md`).

## 13. New Game Plus and difficulty

| | Unmodded | This mod (DATA) |
|---|---|---|
| Watchdog / Vordt, second playthrough | - | x3.4 / x3.1 |
| Middle bosses | - | x1.45 to x2.9 |
| Late bosses and DLC | - | exactly x1.5 |
| Later cycles, HP factor | 1.0 to 1.4 | 1.2, 1.5, 1.7, 1.9, 2.1, 2.3, 2.5, 2.7 |
| Later cycles, damage factor | not compared | 1.0, 1.3, 1.5, 1.7, 1.9, 2.1, 2.3, 2.5 |
| Boss souls | - | x2 in the second playthrough |

Which factor belongs to which cycle is INFERRED from row order.

- Enemy strength by area rises from x1.0 health (High Wall) to x2.6 (Irithyll), x4.1 (Lothric Castle), x5.4 (Ringed City): `stages.md`.
- **Harder than unmodded**: more elemental resistances, much larger late boss health (Pontiff 11,250 against 5,106), five Lords, two-boss fights (Lilianne with the Vessel, Master with Greatwolf).
- **Easier than unmodded**: FP regain, double-size Estus, coals and teachers at once, refightable bosses, crafting at bonfires.
- WEB: players call it harder than the unmodded game (Steam thread, Dec 2021, 2.0), and one says it eases off once magic buffs are in place (Dec 2021).

## 14. Conflicts and unknowns

| Item | State |
|---|---|
| White Mist | WIKI: Str 6, Dex 12, 85 dark. Files: Dex, Int, Faith 15, 140 dark. Files win |
| Dark Sword base | WIKI 243 at +10; files 135 x 1.5 = 203. Older version (INFERRED) |
| Boss HP | WIKI numbers are about 1.2 to 4.5 times the files' and look older |
| Oblivion | text +10%, effect x1.2 |
| Attack numbers here | `build-ar.mjs` / `ars.mjs`; Dark Sword and Heretic's Staff agree with a hand calculation, others not compared with the game |
| **How a spell's damage comes from the tool's attack** | not decoded. Compare spells by base damage only |
| Summon count, lifetime, scaling | BulletCreateLimitParam has one new row (203, value 250), meaning not known; no wiki page |
| Stamina and equip-load curves; exact roll limits; level cost | not in the tables read |
| Damage taken while frostbitten; curse | not decoded |
| Do same-element rings add up | not tested |

Checked against `gates.md`, `stages.md`, `missables.md` and `endgame.md` on 2026-12-31. One conflict: `stages.md` calls the Royal Darkwraith optional, `gates.md` says his death is needed to put out Farron Keep's third flame.

Tried and refused: Nexus mod page 672 and article 194 (403), nichegamer.com (403), a guessed fandom address (402). **The Nexus changelog for 2.1 and 2.2 is worth a relay request.** WIKI pages for changelog, rings and casting speed gave no content; npcs, summons, covenants don't exist (404). YouTube build videos gave titles only.
