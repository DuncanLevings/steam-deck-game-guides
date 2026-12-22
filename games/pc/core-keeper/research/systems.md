# Systems — Core Keeper (PC 1.3.1.3, solo, Hard)

Source IDs: source-notes/readers/systems-sources.md. Claim IDs `SYS-*`. Rates: rates.md. Achievements: achievement-methods.md. Exact item numbers come from the game-data decode, not from here. Single-source means one fan site (RD) unless a Y01-Y03 ID is given.

Farming method classes: **intended** (a designed system), **bug** (excluded).

## SYS-SKILL — Skills and fastest legitimate levelling
Source: Y05 "Gathering and Utility Skills", "Combat Skills"; Y28 "Skills and Experience".
- 12 skills. Combat (melee/ranged/magic) XP scales with attack interval since 1.3.0.1, so weapon speed no longer matters. Training Dummy and burn damage give none.
- Melee: low-damage, unbreakable weapon on a durable target (intended). A swing counts once however many it hits. Stormbringer never needs repair.
- Ranged/magic: projectile must deal 1+ damage. Magic needs mana regeneration.
- Targets (intended): Shrooman Brute while guarding; Materializer with a non-boss figurine (copies drop nothing); Hive Mother larvae; Igneous (large health); Urschleim bulbs (1,000 Vitality XP each, regrow; touching the boss kills instantly).
- Summoning: full minion count on one target. Explosives: any repeatable target plus bombs.
- Mining: hit walls for 12+ damage; bombs, ground digging, Great Wall, obsidian and silicate give nothing; sledgehammer gives 1 per swing.
- Running: on foot only; mounts, vehicles, dodging and belts give nothing.
- Crafting: mass-craft 1-wood bridges from a wood farm. Repair gives no XP. Zero-value materials do not count.
- Cooking: many pots, take dishes by hand (robot arm gives none; bonus dishes give none).
- Gardening: large farm, area hoe, sprinklers. Mushrooms give none.
- Fishing: rod only. School casts are fastest; nets give no XP.
- Vitality: kill by your own hit (burn kills give none); high-health enemies.
- Bug, excluded: melee XP from invulnerable targets (fixed 1.3.0.1). Stale: 2022 AFK Hive Mother guides and "1 hit = 1 XP" advice predate the current rule.

## SYS-TALENT — Talents
Source: Y06; Y03 Conf/Talents; Y02 InventoryUtility.
- 8 talents per skill, up to 5 points each, 25 points per skill at 100, so builds must choose.
- Each skill tree can be reset for 200 Ancient Coins (code).
- Priorities (one fan site's opinion): melee Quick strikes, Building anger, Strength of the Ancients; ranged Rapid shots, Keeping momentum, Weakness detection; magic True sight, Fully charged, Mana recharge; summon Ferocious creatures, Efficient binding, Critical command. Vitality "Maxed out!" for all. Explosions engineer is in the Mining tree.
- Stale: Magic tree was rearranged and Summoning changed in 1.3.0.1; 0.x talent guides are wrong.

## SYS-COOK — Cooking
Source: Y08 "How Cooking Works"; Y02 CookBookUI.
- Cooking Pot, two ingredients; the dish takes both cooked effects, only the higher of a duplicated effect. Permanent max health stacks.
- Rare x1.25, epic x1.5. One golden crop makes the dish rare; two golden crops add x1.15. A rare fish or shiny meat does not. Master chef only upgrades the bonus dish.
- A new food replaces an active effect only if its duration is at least as long, even if weaker.
- About 80 ingredients (RD list 79; 81 prefabs carry the ingredient component, some possibly obsolete). Cookbook entries are dish + ingredient pair; rarity variants merge and obsolete ingredients are skipped (code). So "all recipes" is every pair, about 3,000. **Scope question for the research gate.**
- Strongest combos (RD calculation, normal rarity): melee Golden Pinegrapple + Tornis Kingfish; ranged Golden Pewpaya + Tornis Kingfish; magic Golden Sunrice + Tornis Kingfish; summon Golden Lunacorn + Greenhorn Pico; healing Atlantean Worm Heart + Starlight Nautilus.

## SYS-FARM — Farming and golden plants
Source: Y09.
- Seed on tilled, watered ground; 10 minutes. Sprinkler covers 5x5 (24 tiles), no power or water.
- Golden is rolled at planting: 3%, up to 18% with Expert gardener (take it before planting). Plant golden-crop farms by hand.
- Automation: Robot Farm Arm harvests and plants (no seeds back, no golden bonus); Seed Extractor supplies seeds; golden crop gives 2 seeds + 1 Gold Ore.
- Cattle eat grown crops; fence fields off.
- Cherry trees: 10 blossoms (cherry season ground spawns) craft one tree, pink or white.

## SYS-FISH — Fishing
Source: Y10; Y29 (1.3.1.2 fix).
- Hold and release to cast (0.7-3 tiles), press when the bobber sinks. The reeling minigame is now optional ("Legacy fishing minigame" setting). Older guides describe the minigame as standard: stale.
- Outside schools 40% fish / 60% item; schools always fish. Avoid schools when hunting item loot.
- Required fishing: 20 Undergrounds/Clay, 60 acid, 100 Ruins, 140 Azeos, 160 mold, 180 Sunken Sea, 220 Desert, 240 lava, 260 Shimmering, 280 Passage. Below it you catch nothing.
- Rods: Wood, Tin, Iron, Scarlet, Octarine, Galaxite, Solarite; not upgradable. Lava needs Galaxite or Solarite.
- Lures (off-hand): Spicy (speed), Sweet (fish), Glowing (items), Sticky (double), Green, Red, Purple (rarity); a seventh in data is the Expert Lure (octopus boss), effect not checked.
- Fishing Net + Critter Catcher give passive fish, no XP, no rarity bonus.

## SYS-PET — Pets
Source: Y07; Y02 PetExtensions, InventoryUI; Y29.
- 19 pets (10 melee, 5 ranged, 4 buff). Egg in a powered Egg Incubator 30 min, then use the cracked egg. Removing the egg loses progress; power cuts only pause.
- Max level 10; XP from damage dealt by you, pet or minions. 1 talent point per 2 levels (5). 9 talents are rolled per individual pet from its pool, duplicates possible; reset 200 coins keeps the roll. "All pets" hunting for talent rolls is extra.
- Colours: most species have 8 skins; the Jr. slimes, Prince Slime and Momo have 1; Dave has none listed.
- Eggs: Glurch (orange slime), Morpha (blue), Ivy (purple), Igneous (lava), Azeos (Azeos Jr.); others from digs, pots, crates, chests, enemies, fishing (RD table, Y07).
- Best for damage: Owlux/Pheromoth/Arcane Symbiote with "Triple Trouble"; summoner Earie.
- Stale: guides saying 8 or 11 pets.

## SYS-CATTLE — Cattle and mounts
Source: Y11, Y12.
- Moolin, Bambuck, Drohmble, Strolly Poly, Orex, Dodo, Kelple. They do not respawn. Move with Leash or single-use Cattle Transport Box; fence; Feeding Tray. Mossy Soil or Hardened Sap in the pen feeds them.
- Breeding: two fed adults, breeding on, 30 meals each, within 2 tiles.
- All seven ride with Saddle or Racing Saddle (about 16% faster). Remove via inventory while mounted. Riding drains no movement hunger.

## SYS-VEHICLE — Vehicles and racing
Source: Y12; Y28.
- Minecart (2 kinds), boat (Boat, Speeder), go-kart (Primitive, Renegade, Speeder). Go-Kart Workbench is built at the Galaxite Workbench; Primitive karts also sit at race tracks. Since 1.3.0.1 vehicles return to inventory on death and karts have a handbrake.
- No racing achievement; only the three-kart collection. Timed-track rewards, if any, were not researched: gap.

## SYS-MAGIC — Magic and mana
Source: Y14, Y13, Y05.
- Magic weapons spend mana; sustain with max mana, regeneration and food (Glow Tulip, Riftian Lampfish, Sunrice). Magic barrier feeds "The best offense".
- Titan Breath and Sun Caller are magic weapons. Each active minion reserves mana (15 at a level 12+ tome).
- No dedicated mana guide found: gap (formulae not checked).

## SYS-SUMMON — Summoning
Source: Y13; Y28.
- Tomes summon minions; they persist until dismissed and the whole allowance can be summoned at once (1.3.0.1).
- 1 base minion up to 11 from gear, Chieftain 2-piece (+2) and pet Earie; no talent or food raises it.
- Scepters curse targets so minions hit harder.
- Stale: guides describing minion durations or summon cooldowns.

## SYS-BOOM — Explosives
Source: Y15; Y05.
- Bombs, grenades, mortars, zookas, Sun Caller. No critical hits; damage bonuses do not raise wall damage.
- Stack: Sulfossil helm/chest + Bomb Scarab legs, explosive accessories, skill 100, "Explosions engineer".

## SYS-GEAR — Upgrade, reinforce, repair, salvage
Source: Y16.
- Upgrade Station: up to level 20, Ancient Coins plus tier material. 4,347 coins from level 1 (data.md).
- Salvage and Repair Station: repair (Scrap Parts; Bearded Merchant, 5 coins), reinforce (double durability, about +15% stats while above original maximum; not Legendary), salvage (30-49% of materials plus scrap).
- Gear at 0 durability stops working but is not destroyed. Death removes 15%+1 from worn armour. Repair in big chunks.

## SYS-SET — Set bonuses
Source: Y17 (partly read).
- 70 armour and accessory sets; bonuses from 2 or 3 worn pieces; broken pieces do not count. Relevant: Chieftain (+2 minions), Sulfossil (explosion damage), Larva armour (disguised as a larva), Larva jewellery, Rock and Stone rings (mining), Core Commander (melee/ranged), Arcane Monk (magic).
- Full table belongs to the data decode.

## SYS-SOUL — Souls (boss powers)
Source: Y18; Y01 Souls.
- Six Titans. Collect within 5 minutes by standing under the orb; toggle in the Souls tab.
- Azeos thunder on melee crit 10%; Omoroth tornado on range hit 3%; Ra-Akar projectile 5% melee/range; Druidra +10% health; Crydra +10% armor; Pyrdra +10% damage.
- Azeos beams damage blocks and ceilings and can heal the Azeos rematch: turn off at base.

## SYS-TRAVEL — Waypoints, portals, minecarts
Source: Y19, Y12.
- Walk near a waypoint to activate; waypoints and built portals are one network. Portals need a charge (6 or 10 min in vanilla: the code constant is 360 (6 min if seconds), the game text and the Codex say 10. Moot with InstantPortalCharge). Waypoints can be drilled up and moved. Recall Idol returns to the Core. Bed sets spawn.
- Rails: Railway Forge (from Copper Workbench); Minecart faster than Wonky Minecart.

## SYS-AUTO — Electricity and automation
Source: Y20, Y09.
- Generator (no fuel) and wire; signal weakens with distance. Drill on ore boulder, belt, arm, chest; furnaces only copper/tin/iron. More drills give diminishing returns. Item Collector, Shredder, Incinerator, Table Saw, logic circuits. All intended.

## SYS-SPAWN — Enemy spawning and mob farms
Source: Y21; Y05.
- Spawn tiles counted per 16x16 world chunk; 13 of a tile gives 99% for a 30% enemy; no spawns within 6 tiles of you or 12 of the Core; objects on tiles block; leftovers cut the chance to about 0.2 each. Kill with traps, belts, drills or infighting.
- Materializer copies a figurine's enemy with no drops (XP use).
- Classification: spawn-tile farms, traps, Materializer and boss-target XP are **intended**. Nothing found that is a current farming exploit. Excluded bugs: merchant restock by reload (fixed 0.7.3.3), invulnerable-target XP, multiple tombstones from Recall Idol (fixed 1.3.1.2). Copying save files to duplicate items is excluded and also breaks the no-restore rule.

## SYS-NPC — Merchants and housing
Source: Y22.
- Room: walled, 64 tiles or less, a bed, one free floor tile, summoning item. Bearded (Slime Oil Idol), Cloaked (Mysterious Idol), Fishing (Pile of Chum Idol), Brave (Nuclear Battery Idol), Otherworldly (Void Idol), Seasonal (Seasonal Calendar), Cobra (Oxygen Bundle).
- Restock 25-35 min; instant only from four one-off story events. Move by placing the item in a new room and breaking the old bed. Explosions and player attacks can hurt them.

## SYS-SEASON — Seasons and override
Source: Y23; Y01 Menu OverrideSeason/TurnOffSeasons; Y02 ServerPrefsData.seasonOverride.
- Lunar New Year (Jan 31-Feb 13), Valentine (Feb 14-27), Anniversary (Mar 8-21), Cherry Blossom (Mar 22-31), Easter (Apr 5-16), Halloween (Oct 25-Nov 7), Christmas (Dec 14-Jan 4), by device date.
- **Settled:** the override is a game setting (held in the host's server preferences), not a world option. It cannot be changed while in a world: quit, change, reload. It can also switch seasons off. difficulty.md's "sources conflict" is closed.
- It is a normal settings option, so intended. Ground items (letters, envelopes, blossoms) and event drops only appear during the event; Seasonal Merchant sells all six collections year-round for event currency. Christmas is active today.

## SYS-ORACLE — Oracle cards
Source: Y24; Y03.
- Nine: Entity (Malugaz), Aura (dig spots), Brilliance (Ancient Crates), Wisdom (scene-only), Metropolis (Vending Machine), Inspiration (City Dungeon chest, Caveling Scholar), Radiance (Desert dig spots), Temperance (Desert fishing items), Endurance (Charred Crate). Combine with Thread of Fate (a dig-spot drop) into the Oracle Deck.
- Wisdom: CitySewers scene (decoded). Metropolis: the working Vending Machine in the Forlorn Metropolis (decoded). The Thread of Fate is needed: it carries the deck recipe and the nine cards are its materials.

## SYS-MUSIC — Music and instruments
Source: Y25; Y02 MelodyData.
- Any instrument (Harp from Music Workbench; Flute; Ocarina found). Keyboard: Z X C V B N M = C to B; Q W E R T Y U one octave up. Controller: D-pad down/up/left/right, A, X, B (C to B).
- Music doors: play the painted notes within 5 tiles.
- Ocarina cannot be crafted (no station lists it in the decode, though a recipe record exists); find it in pots and ancient crates.

## SYS-DEATH — Death and tombstones
Source: Y26.
- Standard: tombstone holds the bag; hotbar row and equipment stay. Armour loses 15%+1. Respawn at bed or Core with full health, 70 food. Hit the tombstone to recover; it stays until broken. Boss regains health when you leave.

## SYS-WORLD — World generation settings
Source: Y26 "world-settings"; difficulty.md.
- Mode fixed at creation. Eight options: biome chaos, ore density, tunnels, chambers, rivers, lakes, pits, ceiling holes (Off to Chaos; per-option ranges unconfirmed). Game recommends defaults. Fixed after creation; content bundles can be added, never removed (all added to new worlds).
- Hard: enemy health x1.5, damage x2, boss loot x1.5 (difficulty.md).
- Whether extreme values can block completion: unresolved. Use defaults.

## SYS-SAVE — Saves and backups (PC)
Source: Y26 "save-data"; Y01 Menu CreatedSaveBackup.
- Autosave; quit with "Save and Exit". Path %USERPROFILE%\AppData\LocalLow\Pugstorm\Core Keeper\Steam\<id>; Linux ~/.config/unity3d/Pugstorm/Core Keeper/Steam/<id> (under Proton it would be inside the prefix: check for Deck setup).
- Ctrl+Alt+B on the main menu writes CoreKeeperSaves.zip to the desktop (keyboard needed). Steam Cloud syncs. Backups for data safety only (owner rule).

## Disagreements and stale advice
- Gossip Group: guide says wear the larva set. The interaction code checks no gear; the set disguises you, which is what lets you get close.
- Pet colours: guide says one pet type. Code: the five slimes pool together (needs 5); others need all 8.
- In a Rush: threshold "unclear" in guide; code needs bonuses above +100%.
- Cherry trees: guide says plant 10; code counts 10 existing trees not belonging to generated scenes.
- Beam Me Up: "use a waypoint"; code needs a teleport started from a waypoint.
- Portal charge: 6 or 10 min in vanilla: the code constant is 360 (6 min if seconds), the game text and the Codex say 10. Moot with InstantPortalCharge. Seed words (Fandom) unverified.
- 1.3.1.1-1.3.1.3 change no combat or skill rules (Y29); RD pages are 1.3.1.0.

## Gaps
- Set table, mana formulae, go-kart race tracks, scene-only Oracle cards, Expert Lure, world-option ranges.
- Most Fandom-derived mechanics (breeding, automation, mob farm) rest on one origin.
