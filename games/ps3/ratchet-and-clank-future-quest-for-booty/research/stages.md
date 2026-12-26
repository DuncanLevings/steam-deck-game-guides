# Stages — Ratchet & Clank Future: Quest for Booty (PS3, Europe BCES00301 v01.01)

**Status: Stage 2, 2026-12-25.** Built from the decoded disc (`data.md`, primary wherever it holds the fact) and two complete walkthroughs read in full: S001 (HellViper69, final version, played on Hard) and S002 (Ratchetrules v1.8). S003 (PieingDutchman weapon guide v1.10) cross-checks weapons and mods. The Fandom mission pages (W26-W36, one source) fill gaps. Every stage rests on game data plus two walkthroughs; §F lists each conflict and how it was settled.

**No enemy levels exist.** Enemies have one stat row per story pass (`bot.csv`, D§7): HP and damage rise pass by pass. There is no Challenge Mode, so each pass is played once. The difficulty select (Easy/Medium/Hard) scales the whole game on top (`difficulty.md`).

**Tags.**

| Tag | Source |
|---|---|
| `D§n` | D01 disc data, `data.md` section n |
| `Lua <level>/<file>` | D01 level script, `source-notes/data/gc/levels/<level>/scripts/<file>` (private) |
| `S001 Lnnn`, `S002 Lnnn`, `S003 Lnnn` | walkthroughs and weapon guide in `source-notes/raw/`, by line |
| `Wnn Lnnn`, `RGnn` | Fandom and Ratchet Galaxy captures in `source-notes/raw/` |

## A. Story order

Six passes over five level folders (D§3). The order is the same in S001 (contents L59-68), S002 (contents L16-22) and the scripts' `SAVE.*` flags. There is **no level select and no return trip**: each pass ends with a one-way transport (S001 L495 for Hoolefar; Morrow Caverns asks "Are you sure you want to leave?", Lua viper_caverns/scene_leave_confirm.lua L7).

| # | Pass (folder) | Area | Missions in the in-game log (Lua `*/missions.lua`) | Boss | Gets you |
|---|---|---|---|---|---|
| 1 | Prologue (PROLOGUE) | Azorean Sea: pirate ships | Fight the Pirates | – | six weapons on loan for this pass only |
| 2 | Hoolefar Island (NPC_ISLAND) | Hoolefar beach, 5 wind turbines, supply beacon, Obsidian Eye | Explore Hoolefar Island; Repair the Wind Turbines; Find the Beacon; Find the Guy with the Beacon Part; Buy the Beacon Part; Return the Beacon Part; Repair the Beacon; Find the Mayor; Meet Rusty Pete; Travel to Morrow Caverns | – | VersaBolt (10,000 bolts) |
| 3 | Morrow Caverns (VIPER_CAVERNS) | Morrow Caverns, Darkwater's Tomb | Find the Body of Captain Darkwater; Escape Morrow Caverns!; *Talwyn Rescued!* (optional) | Pythors (killable on the way out) | Combuster, Fusion Grenade, Darkwater's map |
| 4 | Island battle (NPC_ISLAND, `npc_island_return`) | Hoolefar beach and Obsidian Eye | Warn Mayor Worley; Battle the Undead Pirates; Find a Translator; Pay the Smuggler to Decode the Map; Travel to Darkwater Cove | two Walkers, the dock-cannon duels | Tornado Launcher, Shock Ravager; Alpha Disruptor on sale |
| 5 | Darkwater Cove (TREASURE_ISLAND) | Darkwater Cove, then Lythoin Caves (`vc2_*` scripts) | Search for Clues; Solve the Riddles of Darkwater; Fight like a Pirate!; Enter the Treasure Room; Escape the Deadly Caves; Track Down the Fulcrum Star | Sprocket (Lythoin Caves) | Predator Launcher, Nano-Swarmers |
| 6 | Finale (PROLOGUE, after `completed_treasure_island`) | Azorean Sea: Slag's fleet | Recover the Fulcrum Star | Slag/Darkwater ×4 | ending; `complete_game()`, credits, front end (D§8) |

25 log entries in all; all story except *Talwyn Rescued!*.

## B. Pass by pass

Bot names are the `bot.csv` classes (D§7). The walkthrough names they map to are inferred from HP, behaviour and level and marked "≈".

### 1. Prologue: Fight the Pirates (S001 L210-233; S002 L136-145; W26)

- **Enemies:** skinny pirates, melee and gun (≈ buccaneers, HP 10, damage 2), an electrified pirate that jumps out of a crate (S001 L224, S002 L141), turret gunners. Turrets can be manned (S001 L228-229).
- **Route:** crates, bolt-crank door, cabin, ladder, catapult to the second ship, turret, ladder, catapult; cutscene.
- **Weapons:** all six of Combuster, Fusion Grenade, Tornado Launcher, Shock Ravager, Predator Launcher and Nano-Swarmers are held (Lua prologue/main.lua L37-42; S003 L144-146). S001 already reached Combuster level 4 here (L219). All six are taken at the start of pass 2 (Lua npc_island/island_training.lua L27-32). W31 L14 says they come back at the level they had when lost (one source; `to-confirm.md` T-PROLOGUE-XP).
- **Pools:** 10,000 bolts, 2,400 XP (D§7).
- **Bolt sources:** crates, cabin tables (S002 L139), pirates.

### 2. Hoolefar Island, first visit (S001 L237-386; S002 L147-170; W27-W29)

- **Enemies:** burrower beetles (≈ arthropods/bugs, wrench kills, S001 L245; S002 L148). Only the wrench is available; nothing else fights back.
- **Teaches:** gravity ramps, Swingshot, kinetic tether (bridge, spring pad, catapult, platforms; S001 L249-256), zipline, magma rocks thrown with the wrench (S001 L286-292), wall jump (S001 L325-327), grind-rail lane switching (S001 L341-352).
- **Turbines:** Alpha first (it opens the doors), then the other four in any order (facts.md; S001 does Beta, Gamma, Delta, Epsilon at L284-353; S002 does Epsilon, Delta, Beta, Gamma at L154-166). Hazards: steam vents, turbine blades, gravity-tube saws, grind-rail electro rings (D§7 hazards).
- **Beacon:** Talwyn sends you to the beach; the Smuggler sells the **VersaBolt for 10,000 bolts** (S001 L367-368; S002 L168; Lua npc_island/scene_smuggler.lua). The beacon climb is a tether-platform puzzle over lasers (S001 L369-378; S002 L168-170).
- **End:** the Mayor's door opens; Rusty Pete arrives; board his ship (S001 L381-386).
- **Pools:** 60,000 bolts, 20,000 XP (the largest of the game, D§7). Extra crates: a small ledge near the beach (S002 L168), the island behind Beta's gate (S002 L162).
- **Mods:** two mod pickups are placed in this folder, below sea level (D§5). Both are in the bay tunnel and need a weapon to open the gate, so they are taken on pass 4 (S003 L267-270).

### 3. Morrow Caverns (S001 L392-463; S002 L172-191; W30-W31)

- **Enemies:** cave bats (driven off by light; HP 15), Cave Viper (≈ Pythor, HP 75: unbeatable until the weapons return, then killable, S001 L449-451, S002 L189), skinny pirates (HP 14, ≈ undead buccaneers) on the way out, spawning in waves that stop (W31 L14).
- **Teaches:** heliogrubs (carry, set down, throw to clear bats; S001 L403-412; S002 L175-177).
- **Story beats:** Talwyn is cut off behind a gate in the first room (S001 L399-401; S002 L173). Darkwater's Tomb chase with the Pythor (S001 L424-437). At Darkwater's ship Pete revives Slag and Darkwater; **Combuster and Fusion Grenade return** (S001 L440-442; Lua viper_caverns/main.lua L902-904); Darkwater's map is taken (S003 L542).
- **Escape:** back through the caves; break the gate where Talwyn was trapped (Fusion Grenade or magma rock, W31 L16).
- **Mod:** **Pyrocidic Precipitation (Combuster)** behind the steel-crate wall on the left just inside Talwyn's gate (S001 L455-459; S002 L189, L343-345; S003 L226-231).
- **One-off:** **Talwyn Rescued!** Kill the Pythor holding her (Lua viper_caverns/main.lua L1090-1103 sets `talwynfree` once it is dead). She then fights beside you in the island battle; otherwise she reappears after it (W31 L18; Lua npc_island/island_battle.lua L133). The "promise" prompt changes nothing (W31 L18).
- **Pools:** 17,500 bolts, 3,000 XP. Spiky mushrooms on the walls drop a few bolts (S001 L397-398).
- **Exit:** board the ship, confirm the leave prompt (S001 L462-463; S002 L191).

### 4. Hoolefar Island, island battle (S001 L468-510; S002 L193-202; W32)

- **Before the Mayor (optional order):** dive in the bay, swim through the mine tunnel (bottom left) and blast two gates: **Concussion Detonators (Fusion Grenade)** behind the first, **Voltage Multiplier (Shock Ravager)** on a ledge behind the second, with a Dan action figure lit by a heliogrub (S002 L194, L349-356; S003 L267-270, L311-316; S001 L499-508 does it after the battle). Dive with ■, boost with R1 (S001 L500-501).
- **Weapons:** the Mayor hands over the **Tornado Launcher and Shock Ravager** (Lua npc_island/scene_battle_mayor.lua L77-81; S001 L474-476; S003 L280-281, L326-327).
- **Battle:** three waves on the beach; ship cannon fire marked by white circles; dock cannon duel against three ship cannons (HP 1,000 each, XP 10) and green ghost missiles; fall back to the Obsidian Eye door; waves and a Walker (≈ Skull Walker, HP 200); a second, tougher push with small robots (security bots), shielded pirates (Ravager recommended, S002 L200) and more Walkers; second cannon duel (S001 L474-488; S002 L196-200).
- **Payouts:** in this pass enemies pay fixed amounts, not the pool: Hothead Pirate 400 bolts/75 XP, Skull Walker 750 bolts/100 XP, skinny pirates 300/45 (D§7). Pool XP and bolts are 0.
- **After:** talk to Talwyn, the Mayor, then the Smuggler: **12,500 bolts to decode the map** (Lua npc_island/scene_postbattle_smuggler.lua; S001 L493-494; S002 L202). The **Alpha Disruptor (50,000)** is first offered here (S001 L495-497; Lua same file L15, L434-449).
- **Exit:** talk to the Smuggler again to leave; Hoolefar can't be revisited (S001 L495, L510).

### 5. Darkwater Cove and Lythoin Caves (S001 L515-659; S002 L204-241; W33-W35)

- **Arrival:** the Smuggler returns the **Predator Launcher and Nano-Swarmers** free (Lua treasure_island/treasure_island.lua L84-88; S001 L520-523; S003 L366, L410). Alpha on sale from his ship (S002 L205; Lua treasure_island/scene_smuggler.lua L299-316).
- **Pirate door:** answer that you are Captain Angstrom Darkwater; fight two waves of beetles (S001 L523-525; S002 L205).
- **Hub with three paths** (S001 L529-531):
  - Left → catapult, sliding door held open with the tether, spring pad. **Gyro-Turbine (Tornado Launcher):** from the spring pad, jump over the small fence towards the grind rail and cross the platforms (S001 L536-540; S002 L207, L357-359; S003 L352-356). Then **Angstrom's Tune** (organ; three sequences, failure spawns bugs; S001 L544-555; S002 L207).
  - Right → sinking platforms, Swingshot, heliogrub section, zipline to **Angstrom's Brew** (bartender, three drinks, S001 L558-576; S002 L209-218).
  - Middle → **Angstrom's Shadow** (light-and-shadow tether puzzle, S001 L579-592; S002 L219).
- **Fight like a Pirate!** Waves of pirates, two hot-heads on ledges throwing floating heads, then a Walker (≈ Skull Walker, HP 260 here). Opens the treasure room (S001 L595-600; S002 L221). Bots this pass: skinny pirates HP 27.4, damage 4; Hothead Pirate HP 39 (D§7).
- **Lythoin Caves** (after the treasure-room trap; S001 L602-639; S002 L223-232):
  - First Pythor; go **left** with a heliogrub to the **Zero-Kelvin Laser Diode (Nano-Swarmers)** (S001 L605-609; S002 L224, L365-367; S003 L431-435).
  - Steam wall jumps, shimmy ledges, grub toss and Swingshot; hot-head pirates spawning floating heads until killed (S001 L612-620).
  - Second Pythor and bridge crank; narrow beam bridge with bats; left branch has ammo and nanotech crates (S001 L622-628; S002 L228-230).
  - Tether panels, gate, steel crates, spring pad: **Dual Target Detectors (Predator Launcher)** on the upper ledge (S001 L630-635; S002 L230, L361-363; S003 L395-400).
  - Two hot-heads by the last crank (S001 L637-639).
- **Boss: Sprocket** (bot class Shingle Pirate, 400 HP; Lua treasure_island/vc2_scene_shingle.lua). Cannonballs that roll or explode, a ground shockwave to jump, steam vents; at half health the two hot-heads start throwing floating heads (S001 L641-652; S002 L236-239; W35 L28). The three talk options before the fight (bath, bribe, beg) only change his reply (Lua vc2_scene_shingle.lua L44-73).
- **After:** ammo crates around the arena keep refilling (S001 L654-655); elevator, grind rail to the beach, Smuggler's ship. Choose to stay to buy the Alpha before "follow them" (S001 L656-659; S002 L241).
- **Pools:** 40,000 bolts, 6,000 XP (Cove and Lythoin share the folder, D§7).
- **Mods placed:** three pickups in this folder (D§5), matching Gyro-Turbine, Zero-Kelvin and Dual Target.

### 6. Finale: Recover the Fulcrum Star (S001 L663-728; S002 L243-276; W36)

- **Before boarding:** the Smuggler on the barge sells the Alpha one last time (W36 L14; Lua prologue/scene_smuggler.lua L142-158).
- **Slag 1** on the first ship; pirates; Talwyn caged behind a green barrier, broken by a green skull dropped by undead pirates (S001 L669-678; S002 L249-251; W36 L18).
- **Anti-Matter Transfluxor (Alpha):** on the roof, ride the zipline from the crates at the front instead of the catapult (S001 L680-684; S002 L253, L369-372; S003 L468-471; W36 L18).
- **Slag 2** (giant Darkwater form: sword waves; throw ghost-pirate skulls to expose Slag), transport ship with an electrified pirate, crank lift, **Slag 3**, skull at a force field, catapult, Swingshot across three ships, **Slag 4** (two skulls, then three) (S001 L686-724; S002 L255-274; W36 L20).
- **Boss data:** one class, `BossCaptainSlagwater`, 1,500 HP; his bullets hit harder on Hard (Lua prologue/finale_boss_slag.lua; D§8). Boss-pass skinny pirates HP 38.4 and pay fixed 300 bolts/130 XP; hunchback pirates 550/330 (D§7).
- **Pools:** bolts 4,000, XP 0.
- **End:** credits; `complete_game()` and a return to the front end (D§8). What the save holds afterwards is open (`endgame.md`).

## C. Weapons, mods and purchases by pass

| Pass | Weapons gained | Mods available | Smuggler |
|---|---|---|---|
| 1 Prologue | six on loan (taken in pass 2) | – | – |
| 2 Hoolefar | – | (bay mods placed, not reachable without a weapon) | VersaBolt 10,000 |
| 3 Morrow | Combuster, Fusion Grenade | Pyrocidic Precipitation | – |
| 4 Battle | Tornado Launcher, Shock Ravager | Concussion Detonators, Voltage Multiplier | map 12,500; Alpha 50,000 |
| 5 Cove | Predator Launcher, Nano-Swarmers | Gyro-Turbine, Zero-Kelvin Laser Diode, Dual Target Detectors | Alpha 50,000 |
| 6 Finale | – | Anti-Matter Transfluxor | Alpha 50,000 (barge, last chance) |

Seven mods = seven `0x74C` pickups = seven "installed" strings (D§5). The pickups' instance names don't match the weapons they serve (`powerup_combuster` and `powerup_tornado` sit in the Hoolefar bay; `fusion_grenade_glove_upgrade` in Morrow Caverns), so the walkthrough locations, which agree three ways, decide which is which. The counts per folder (Hoolefar 2, Morrow 1, Cove 3, finale 1) fit them exactly.

Bolts the story requires: 10,000 + 12,500 = 22,500; with the Alpha, **72,500** (S001 L199-205; S002 L396; D§4).

## D. Bolt and XP sources

- **Pools (designer budget per pass, D§7):** bolts 10,000 / 60,000 / 17,500 / 0 / 40,000 / 4,000 = 131,500; XP 2,400 / 20,000 / 3,000 / 0 / 6,000 / 0 = 31,400. Pools pay out over the pass's crates and enemies; past each pass's XP limit rewards depreciate.
- **Fixed payouts** in the battle and finale passes (§B4, §B6).
- **Crates:** reward weight 1; breakables 0.25. No pirate chests or Leviathans are placed (D§7, D§9).
- **Observed:** S001 (Hard) reached 50,000 in hand at the treasure room after paying 22,500 (S001 L601). S003 says the Alpha can't be afforded until after the Cove (S003 L445-447). See `rates.md` R1.

## E. Not in this game (checked)

No gold bolts, skill points, Challenge Mode, Raritanium, armour, devices, vendors, arena or trophies (D§5-§9; S002 L448-462; RG and W pages). Easter eggs with no counter: Insomniac moon (S002 L419-421), sunken Qwark statue (S002 L423-425; S001 L501-502), Dan figure (S002 L427-429).

## F. Conflicts and how they were settled

| # | Topic | Claims | Settled |
|---|---|---|---|
| F1 | Concussion Detonators' weapon | S001 L503-505: Nano-Swarmers. S002 L349-352, S003 L262-270: Fusion Grenade | **Fusion Grenade**: the text bank and `mods.csv` give the knockback mod to the Grenade and the freezing ray to the Swarmers (D§5). S001 is wrong |
| F2 | When to take the bay mods | S002 L194: on landing, before the Mayor. S001 L499-508: after the battle | Both work: the Grenade is already held and the bay stays open until leaving with the Smuggler. The route can take them on landing |
| F3 | Turbine order | S001 Alpha-Beta-Gamma-Delta-Epsilon; S002 Alpha-Epsilon-Delta-Beta-Gamma | Not a conflict: Alpha first, the rest free (facts.md) |
| F4 | Lythoin boss name | S001 L642 "large pirate boss"; S002 L236 "Giant Robot"; S003 L395-397, W35, W01 L51 Sprocket | **Sprocket**, bot class Shingle Pirate (data) |
| F5 | Where the Alpha is sold | S001 L495-497: Hoolefar after the map; S002 L205, L241: Cove; W36 L14: finale barge | All three: one Smuggler script per level (D§4) |
| F6 | Can the Alpha be afforded before the finale? | S003 L445-447: not until after the Cove; S001 L601: 50,000 at the treasure room on Hard | Depends on bolts collected; see `rates.md` R1 |
| F7 | Power numbers | S002 L290 Combuster L4 37; S002 L314 Tornado L3 210; S003 L240 Grenade 154; S003 L343 Tempest 244 | Data (×10 of `weapon.csv` damage): Combuster 30/36/43, Grenade 150/180/216, Tornado 200/240/288. The weapon screen shows 41 for the Magma Combuster (W25, S002, S003) against 43 from the table; the difference is unexplained and changes nothing in the route |
| F8 | Names | "Pyrocidic Precipitator" (S002 L293) vs Precipitation; "Raptor Launcher" (S001-S003) vs Raptor Rockets; "Alpha Disruptor" vs "Alpha Cannon" (S003 L455-460) | Use the text bank: Pyrocidic Precipitation, Raptor Rockets; sold as Alpha Disruptor, held as Alpha Cannon |
| F9 | Ammo per crate | S003 L245 Grenade 3, L324 Tornado 2 | Data `CrateAmmo`: Grenade 2, Tornado 1, Combuster 15 (matches S003). Hard changes ammo per crate (`difficulty.md`) |
