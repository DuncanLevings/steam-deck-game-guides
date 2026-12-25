# Systems — Ratchet & Clank Future: Tools of Destruction (PS3, USA BCUS98127 v02.00)

Updated 2026-12-24 (Stage 2). Handbook outline. `data.md` (decoded disc) is primary; S001 and the captures supply how things play. Owner scope (`../intake.md`): everything in-game (no trophies, no RetroAchievements), story then one full Challenge Mode (CM) run, intended farms allowed, glitches excluded. Tags as in `stages.md`.

## System table

| System | What matters | Unlock / timing | Caps and efficient use | Evidence |
|---|---|---|---|---|
| Controls | Jump/double jump/glide (Clank), wrench, Hyper Strike (jump + wrench), strafe flip (L2/R2 hold + jump + direction), Quick Select (△), Charge Boots (double-tap R2), Swingshot (R1/○) | start; Charge Boots on Mukow | Disable Sixaxis tilt in options: Decryptor, Geo-Laser and Robo-Wings then use the stick (S001 L563-565, L493-495) | S001 L269-319 |
| Health (nanotech) and hero XP | Kills give hero XP; each hero level raises max health | start | 98 levels, 10 → **999** health at 989,000 XP; one story run ends near level 47-48 (≈172,000 XP), the CM run near level 92-93 | D§7 (`hero.csv`, pools) |
| Weapons | 15 weapons; each levels from 1 to 5 by XP paid per hit, scaled by damage and enemy strength (level 5 renames and changes the weapon); XP stops at level 5 until the Omega is bought | as `stages.md` §B | Levels 6-10 need the Omega version (CM, `MegaPrice`; level 5 is the only condition); weapon XP to level 10 per weapon in D§4 (total 1,530,495 over the 15). Prices, power growth and every upgrade grid in S004 match the tables | D§4; W02 L44; S002 L425-428; S004 L148-156, L1497-1606 |
| Raritanium upgrades | Per-weapon grid of 10-15 nodes bought with Raritanium; buying a node opens its neighbours; one special node per tree (W17: none on the RYNO) | weapon vendor, from the first vendor (Cobalia) | 189 nodes, **164,850 Raritanium** for all 15; node costs per weapon in D§5. Bolt and Raritanium-drop nodes exist (Combuster, Shock Ravager, Mag-Net raise Raritanium drops, W01) | D§5; W01; W17 |
| Raritanium sources | Crystals, crates, pirate chests (20× a crate), Leviathans, Elites and some enemies; space-combat cargo containers | Cobalia on | Story pools total 63,268, so the trees can't be finished in the story; CM pools total 3,687,158 and the CM multiplier also multiplies Raritanium (W04 L104) | D§7; W01 |
| Bolts | Enemies, crates, chests, Leviathan Souls, arena prizes | start | Story pools 1.07 M; CM pools 37.9 M before the multiplier. Jackpot crates double bolts and Raritanium for 30 s (S001 L981-985, S002 L345-347, L755-757); the Jackpot does not stack with the CM multiplier (S002 L4951-4952) | D§7 |
| Armour | Damage taken × 0.75 / 0.60 / 0.45 / 0.35 | Blackstar (Cobalia, 30,000), Helios (Rykan V, 100,000), Terraflux (Reepor, 300,000), Trillium (CM only, 10,000,000) | Buy each as soon as it appears: it is the biggest survivability step at max difficulty | D§6; W14; RG06 |
| Devices | 8 consumable throwables, bought per unit | Cobalia → Igliak (`stages.md` §B); Mr. Zurkon also given on Rykan V (W03) | Golden Groovitron (CM, 2,000,000 Raritanium) = infinite Groovitron (S001 L355-357). Device skill points: Groovitron, Transmorpher, Visi-copter chains | D§4; Lua cobalia/tradeport.lua |
| Gadgets | Swingshot, Grind/Gravity Boots, Clank's Heli/Thruster/Hydro packs (start); Gelanator, Robo-Wings, Charge Boots, Heli-Pods, Holo-Pirate Disguise, Geo-Laser, Decryptor, Gyro-cycle | story (`stages.md` §A) | Gelanator: fill/empty at dispensers; cubes grow over 3 shots (S001 L1039-1051). Holo-Pirate Disguise drops on any weapon use (S001 L455-465) | S001 L421-657; RG06 |
| Items | O2 Mask, Armor Magnetizer (Ardolis), Box Basher 2000 (Jasindu), Treasure Mapper (after Slag) | story | Treasure Mapper shows gold bolts and Raritanium crates on the map (S001 L611-619); the three items carry into CM (W04 L106) | S001 L541-657 |
| Clank sections | Zoni commands: Follow, Levitate, Manipulate, Charge Up (consumes the Zoni); R1 slows time | Fastoon mine, IRIS, Cragmite caves | no CM multiplier in Clank sections (W04 L104) | S001 L1357-1425; W02 L46 |
| Space combat (Aphelion) | On rails; guns, charged missiles (lock up to 6), barrel roll; Clank turret parts | Voron, Rakar, Verdigris | 150 HP, health rings +50; gold bolt = all 5 bonus targets; 3 skill points each; skill points pay out after the boss (S001 L4035-4039). No CM multiplier (W04 L104) | D§9 (`space_combat.csv`); S001 L4715-4753 |
| Leviathan Souls / Smuggler | Soul trades and sales; RYNO IV build (the Golden Groovitron is the Cobalia device vendor's, not his) | Cobalia on | 27 souls per run (Cobalia 3, Nundac 8, Sargasso 16; 6 traded, 21 sold); sell at Sargasso (8,000; CM 800,000) | `stages.md` §E |
| Arena | 18 challenges, Rogar then Magnetum cup; prizes fall after the first win | Mukow (first visit, Magnetum after Sargasso) | CM prizes ×100 (W04 L103) | `stages.md` §C |
| Gold bolts and skins | 32 gold bolts buy 7 skins (3+3+4+4+6+6+6 = 32 exactly); Convict Ratchet by a button code | collected per planet; skins in Extras | Blast-off screen shows gold bolts n/m per planet (S001 L4653-4663) and the holo-plan icon (after Ublik Passage, S001 L5285-5287). A rumour says skins may block some skill points: use the default skin for skill points (S001 L5597-5601) | W16 L90-136 |
| Skill points and cheats | 60 skill points worth 750 points; points unlock 14 cheats/extras at 25 … 750 | Extras menu | All 60 needed for the 750 cheat | `stages.md` §D; W16 L8-84 |
| Challenge Mode | Replay after the credits keeping bolts, Raritanium, gold bolts, holo-plans, weapons with levels and upgrades, armour, devices, skill points; Box Basher 2000, Armor Magnetizer, Treasure Mapper and Charge Boots carry over; Heli-Pods, Gelanator, Holo-Pirate Disguise, Geo-Laser, Decryptor and Gyro-cycle are lost and re-earned through the story (S002 L4889-4908) | after Tachyon (or warp back first) | Enemies use the CM columns (much more HP and damage); Omega weapons and Trillium on sale; ×100 soul and arena prizes; bolt multiplier up to ×20 that grows with kills (each step needs more), resets on any hit but not on falls or drowning, ignores consumer robots and multiplies Raritanium too (S002 L4941-4954, S004 L1504-1514); arena and soul prizes are ×100 but not multiplied (S002 L4957-4969); harder Decryptor puzzles (`is_in_replay()` branches in the Decryptor scripts) | W04 L101-106; D§7, D§9 |
| Hidden dynamic difficulty | Rating 0-10 from play speed against segment target times; changes weapon damage, damage taken, health and ammo per crate | always; fixed in CM (W12) | `difficulty.md` | D§9; W12 L13-28 |
| Saving | in-game saves only (RPCS3 save states locked out) | – | – | `device-compat.md` |

## Handbook outline (proposed topics)

1. **Basics and controls**: moves, Sixaxis off, Quick Select, saving, map icons, blast-off screen counters.
2. **Weapons and levelling**: the 15 weapons, what each is for at max difficulty, XP to level 5 and Omega 6-10, which to level first.
3. **Raritanium upgrades**: the grid, special nodes, which trees to buy first (bolt/Raritanium-drop nodes, ammo), story vs CM budget.
4. **Armour, health and devices**: armour timing, hero levels, device uses (Groovitron, Transmorpher, Mr. Zurkon, Leech Bombs).
5. **Gadgets and Clank**: Gelanator rules, Robo-Wings, Gyro-cycle, Decryptor, Geo-Laser, Holo-Pirate Disguise dance, Zoni commands.
6. **Space combat**: controls, lock-on missiles, bonus targets, the three levels' skill points.
7. **Smuggler and Leviathan Souls**: prices, when to sell, RYNO IV (Golden Groovitron is in topic 4: Cobalia device vendor).
8. **Imperial Fight Festival**: both cups, rules per challenge, prize tiers, CM ×100.
9. **Skill points, gold bolts, skins and cheats**: how the menus work, Everybody Dance Now list approach, skin rumour.
10. **Difficulty and Challenge Mode**: dynamic rating, CM changes, multiplier play, what carries over.
11. **Farming**: Reepor and Fastoon-return spawned enemies, souls, arena repeats (`rates.md`).
