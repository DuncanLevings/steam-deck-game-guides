# Endgame: achievements and 100% scope

Daughters of Ash on Prepare to Die Edition (PTDE), played offline. Written 2026-12-25.

**Evidence tags**
- `file.py:line` = the author's event scripts in `source-notes/src/`. Events with no body in a script keep the template's version (`build_emevd_from_template`, common.py:2316). So a missing award line is not proof that an award was removed.
- "W: Page" = the mod wiki. Its data mostly comes from the Remastered build; it says the PTDE content is almost identical (W: Prepare to die Edition).
- "Vanilla" = `../../dark-souls-prepare-to-die-edition/research/`.
- **data.md** = the mod's own tables, held since 2026-12-26. Where an older row below says a trigger is not held, data.md wins.

**Ratings**
- **Yes**: the script awards it and the route is documented.
- **Expected**: the route is documented, but the trigger is in a file we do not hold.
- **Doubtful**: something it needs has no known source.

## 1. The 41 achievements

### Story, bosses and endings

| # | Achievement | Rating | How in the mod, and what changed | Evidence |
|---|---|---|---|---|
| 1 | Enkindle | Expected | Light any bonfire. Trigger not in the scripts | m18_01:178 registers the Asylum bonfires |
| 2 | Estus Flask | Expected | Oscar still gives it | W: Estus Flask |
| 3 | Reach Lordran | Expected | Leave the Asylum. The mod runs events 11810000 and 11810150 without redefining them; vanilla awards 28 there | m18_01:207-208 |
| 4 | Ring the Bell (Undead Church) | Yes | Changed: the gargoyles only appear if you own a pair of heavy gauntlets, and the wiki says you must wear them to pull the lever. If this is the second bell, the award comes after the Nito cutscene | m10_01:584-609, 1171, 1190, 1196; W: Mechanics |
| 5 | Ring the Bell (Quelaag's Domain) | Yes | Same second-bell cutscene rule | m14_00:510, 517, 533 |
| 6 | Rite of Kindling | Expected | Pinwheel, now in Bone Chimney | W: Pinwheel |
| 7 | Reach Anor Londo | Yes | Changed: two routes. Return the Pale Eye Orb and ride from the roof of Sen's Forge, or leave the Painted World for the first time | m15_00:879; m11_00:774-795 |
| 8 | Lordvessel | Expected | Gwynevere | common.py:2200; W: Lordvessel |
| 9 | Art of Abysswalking | Expected | Changed: the Covenant of Artorias comes from **Knight Artorias** in Oolacile, not Sif. Its ring id is still 138, the one that carries the vanilla trophy | m12_01:1012; m10_02:276; W: Covenant of Artorias |
| 10 | Defeat Gravelord Nito | Yes | Changed: Nito wakes only after both bells, and Ciaran fights beside him unless her quest is done | m13_01:903; W: Gravelord Nito and Gravedaughter Ciaran |
| 11 | Defeat Bed of Chaos | Yes | Jeremiah can join the fight | m14_01:1893; W: Bed of Chaos |
| 12 | Defeat the Four Kings | Yes | Changed: separate health for each king. Needs the Covenant of Artorias | m16_00:712; W: The Four Kings |
| 13 | Defeat Seath the Scaleless | Yes, **if you kill him** | **Trap.** The award is in his death event. If he flees (Crossbred Dagger or Lifehunt Scythe), the handled branch only removes him and leaves his soul; no award line is there. Kill him normally in one cycle | m17_00:1024-1037 against 404-412 |
| 14 | Defeat Crossbreed Priscilla | Expected | Event 11100000 is run but not redefined; vanilla awards 40 there. Killing her breaks Velka's pact | m11_00:253; common.py:766 |
| 15 | Defeat the Dark Sun Gwyndolin | Yes | Closes Blade of the Darkmoon for the cycle | m15_01:890 |
| 16 | To Link the Fire | Yes | You can leave the Kiln after Gwyn and decide later | m18_00:344 |
| 17 | Dark Lord | Yes | Changed: if the intended DLC route is finished, the Wolf Knight must be beaten first | m18_00:367-379 |

### Covenants

All nine covenants and their leaders exist (W: Covenants). In vanilla the achievement comes with the join prompt (vanilla systems.md, Covenants). That trigger is in talk files we do not hold, so eight are **Expected**; Princess's Guard is not (row 19).

| # | Covenant | Join in the mod | Closes when |
|---|---|---|---|
| 18 | Way of White | Petrus at Firelink, or Reah. Knights and Clerics start in it | Both dead or hostile |
| 19 | Princess's Guard | **Appears impossible.** The join comes only from talking to Gwynevere (flag 11510595, set by her dialogue file alone). She stands behind the locked door, and opening it removes her in the same event, before its cutscene (m15_01:819-823). The wiki's "talk to her" has no route past that. The Ring of the Sun Princess goes with it | Recheck in the installed 1.6.0 files |
| 20 | Blade of the Darkmoon | Gwyndolin at Gwyn's Altar. Changed: the Darkmoon Seance Ring is in drained New Londo | Gwyndolin dead |
| 21 | Warrior of Sunlight | Statue in Allfather's Parish, 25 Faith offline | - |
| 22 | Forest Hunter | Alvina, Darkroot Garden | Alvina dead or hostile |
| 23 | Darkwraith | Kaathe, after the Four Kings and before giving Frampt the Lordvessel. Needs the Covenant of Artorias | You side with Frampt |
| 24 | Path of the Dragon | Everlasting Dragon, Ash Lake | **New:** Havel, once freed, kills the dragon (m13_02:210). Join and cut the tail before freeing him |
| 25 | Gravelord Servant | Coffin in Bone Chimney with an Eye of Death | Nito dead |
| 26 | Chaos Servant | Fair Lady, Fetid Slagmire, after Quelaag; answer Eingyi "Yes" | Fair Lady dead (Jeremiah can cause it) |

### Upgrade paths

The tree and materials match vanilla; five paths have new names (W: Longsword, upgrade tabs). All ten are **Expected**: the award sits on weapon params, and no mod copy is held.

| # | Achievement | Mod path | Ember | Top slab |
|---|---|---|---|---|
| 27 | Strongest | Standard +15 | Faded, Sen's | Titanite |
| 28 | Crystal | Crystal +5, from +10 | Crystal | Titanite |
| 29 | Lightning | **Voltaic** +5, from +10 | None named | Titanite |
| 30 | Raw | Raw +5, from +5 | Faded | None |
| 31 | Magic | Magic +10, from +5 | Oolacile | Blue |
| 32 | Enchanted | **Runic** +5, from Magic +5 | Runic | Blue |
| 33 | Divine | **Blessed** +10, from +5 | Blessed, **Hallowed** | White |
| 34 | Occult | **Profane** +5, from Blessed +5 | Blessed, **Profane** | White |
| 35 | Fire | Fire +10, from +5 | Rendain's | Red |
| 36 | Chaos | **Chthonic** +5, from Fire +5 | Rendain's, Chthonic Spark | Red |

- **Hallowed and Profane share one corpse.** You get Profane while Velka's pact is active and Hallowed otherwise; taking one ends it for that cycle (m11_00:819-838). So 33 and 34 need **two cycles**.
- **Slabs with a fixed source per cycle** (W: slab pages): Titanite 3 (Cloister, Descended Township, Sieglinde), blue 1 (Whispering Halls balcony), white 2 (Undercrypt, Geminate Vestige trade), red 2 or 3 (Asylum Tyrant or Stray Demon, Fiery Cascades). Blue is the tight one: two are needed, so farm a lizard or use the second cycle.

### Collections

| # | Achievement | Rating | Blocker | Evidence |
|---|---|---|---|---|
| 37 | Wisdom of a Sage (24 sorceries in vanilla) | **Impossible** | Remedy and Strong Magic Shield are in no shop, drop or pickup | data.md |
| 38 | Bond of a Pyromancer (19) | **Impossible** | Acid Surge is in no shop, drop or pickup | data.md |
| 39 | Prayer of a Maiden (23) | **Impossible** | Karmic Justice is in no shop, drop or pickup | data.md |
| 40 | Knight's Honor (47 weapon rows, all still present) | **Possible, four cycles** | Both Greatswords and the Greatshield of Artorias need a Soul of Sif each, and only the early DLC gives one per cycle | data.md |
| 41 | The Dark Soul | **Impossible** | Needs 37 to 39 | - |

Dark Orb and Dark Fog also have no known location, but vanilla does not count DLC spells.

**Easy to miss for 37 to 40**

| Item | Rule | Evidence |
|---|---|---|
| Great Heal, Wrath of the Gods, Magic Barrier | Only from Reah. Kill Petrus first or he kills her | W: Reah of Thorolund |
| Replenishment | Only copy: Patches, Undercrypt | W: Replenishment |
| Tranquil Walk of Peace | Trade Gwynevere's Ring to Snuggly. The ring is lost at New Game+ | m18_01:151; common.py:600 |
| Fire Tempest | Meet Quelana before Bed of Chaos, then return | W: Quelana, Bed of Chaos |
| Chaos Fire Whip | Consume the Soul of Jeremiah | common.py:984 |
| Gravelord Greatsword Dance | 10 Eyes of Death (rank not confirmed). Exactly 10 fixed per cycle: 1 in Bone Chimney, 9 from the six dark spirit variants. None can be farmed, so spend none and keep Nito alive | W: Eye of Death, Bosses |
| Great Lightning Spear, Darkmoon Blade | 10 Sunlight Medals; 10 Souvenirs. Both farmable (3%; 6%) | W: Sunlight Medal, Souvenir of Reprisal |
| Black Knight Sword, Greatsword, Greataxe, Halberd | Four hidden Black Knights, visible with the Ashen Ring | W: Ashen Ring |
| Dragon Tooth, Havel's Greatshield | Kill Havel. Freeing him gives his set and Ring of the Rock instead, never both in a cycle | W: Havel's Quest |
| Velka's Rapier | Oswald, 15,000, only after a Velka pact | common.py:678 |

## 2. Proposed 100% scope

Counts are wiki table rows. "Collected once" is the test, not "owned together": New Game+ removes several items (delta.md, New Game+).

| Category | Count | In scope | Exclude or flag |
|---|---|---|---|
| Achievements | 41 | 36 without a known blocker | 37 to 41 flagged above |
| Bosses | **39** = 33 main + 6 dark spirit variants | All | Asylum Tyrant and Stray Demon share a row and depend on whether the Stray Demon was freed. Twilight Vagrant needs 5 listed people dead (common.py:440-457) |
| Spells | **72** = 29 sorceries, 24 miracles, 19 pyromancies | 65 | No known location (6): Remedy, Strong Magic Shield, Dark Orb, Dark Fog, Karmic Justice, Acid Surge. Unconfirmed (1): Great Chaos Fireball |
| Rings | **46**, including the 4 bonds | All | Etched Ring is a starting gift or a New Game+ pickup (common.py:683-687) |
| Bonds | **4**: Lithic, Empyrean, Serous, Beyond | All | - |
| Runes | **9** | All | Reaper's and Ransacker's: one per cycle, set by which gargoyle dies last (m10_01:1954-1960) |
| Weapons | **123** | 122 | Heavy Crossbow is not obtainable (W: Heavy Crossbow) |
| Shields | **43** | All | - |
| Catalysts, talismans, flames | **12 + 8 + 2** | 21 | Gwynevere's Talisman has no known location |
| Armour | **57 sets + 13 single pieces** | All but the flagged | Tishana's Boots likely unobtainable (W: Known Issues). Channeler's Set not obtainable. Guardian Gauntlets: wiki pages disagree (Armor says not obtainable, Guardian Set does not) |
| Quests | **8**: Alternate Oolacile, Ciaran, Havel, Siege of Anor Londo, Ashen Ring, Jeremiah, Four Statues, Velka's Pact | All | Add the character stories (Siegmeyer and Sieglinde, Reah, Logan, Laurentius, Griggs, Lautrec, Solaire) as separate steps |
| Embers | **10**, counting the Chthonic Spark | All | Hallowed or Profane per cycle |
| Etched Ring pacts | 5 | Optional | Challenge handicaps; nothing in scope needs them (W: Etched Ring) |

## 3. Cycles needed: two for all bosses and quests, four for Knight's Honor

Three early-DLC cycles give the three Souls of Sif for Knight's Honor, and one late-DLC cycle gives Knight Artorias, full Manus and Black Dragon Kalameet. With two cycles, two of the three Sif weapons stay uncollected.

| Forces a second cycle | Why |
|---|---|
| Two endings | Each one starts the next cycle (m18_00:336, 371) |
| Hallowed or Profane Ember | One corpse (m11_00:819) |
| Seath killed or Seath fled | The award needs a kill; Velka's pact needs him to flee (W: Velka's Pact Quest) |
| Havel killed or freed | Different rewards (W: Havel's Quest) |
| Priscilla killed or spared | Her achievement and soul against Velka's pact (common.py:766). In the pact cycle she can still be killed after Gwyn, Lord of Sunlight |
| Reaper's or Ransacker's Rune | One corpse |
| Paired boss souls | Two uses each: Quelaag, Core of Sen's Iron Golem, Moonlight Butterfly, Gwyndolin, Sif, Gwyn (Cinder), Artorias, Jeremiah, Manus (W: soul and weapon pages) |
| Frampt or Kaathe | Darkwraith and the Ruinous Hand need Kaathe (m16_00:938) |

The soul pairs fit in two cycles except Sif, whose soul only the early DLC gives.

**Suggested split (to test in the route plan)**
- **Cycle 1, Velka's pact**: intended DLC route before the Lordvessel, Ciaran's quest, free Havel, Seath flees, Profane Ember, Gwyn, Lord of Sunlight.
- **Cycle 2, no pact**: kill Seath, Havel and Priscilla, Hallowed Ember, the other soul weapons.
- The Wolf Knight needs the Dark Lord ending in a cycle where the intended DLC route is done.
- Finish everything that needs Gwynevere's Ring, the Silver Pendant or the Crown of Gold before each ending (common.py:598-604).

## 4. Open items

| Question | What would settle it |
|---|---|
| Do the 1.6.0 PTDE files add the missing spells back? | Check the installed files with tools/where.mjs. The wiki says no |
| How is Great Chaos Fireball given? | Fair Lady's talk file, or joining and ranking up |
| Broken Pendant after New Game Plus | Play, or the installed files |
| Settled: every weapon upgrade achievement group is unchanged from vanilla | data.md |
| Settled: goods and ring achievement groups are unchanged from vanilla | data.md |
| Do the nine covenant prompts still award? | Talk files |
| Does Seath fleeing also award? | His AI and effect data, or play |
