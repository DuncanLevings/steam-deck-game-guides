# Systems — Ratchet & Clank Future: Quest for Booty (PS3, Europe BCES00301 v01.01)

Updated 2026-12-25 (Stage 2). Handbook outline. `data.md` (decoded disc) is primary; S001, S002 and S003 supply how things play. Owner scope (`../intake.md`): everything in-game, ticked by hand; max difficulty; intended farms allowed, glitches excluded. Tags as in `stages.md`. Facts from the executable cite `confirm-code.md`.

## System table

| System | What matters | Unlock / timing | Caps and efficient use | Evidence |
|---|---|---|---|---|
| Controls | Jump and double jump, wall jump between close walls, ledge grab and shimmy, R2 drop/crouch, strafe (L2), first-person aim (L1), fire (R1 or ○), ■ wrench, △ tap = last weapon, △ hold = Quick Select, Select = map (L1/R1 cycles maps) | start | Hyper Strike (jump + ■, more damage from higher up), Comet Strike (R2 + ■ throws the wrench), 3-hit combo | S001 L73-88; S002 L105-131; S003 L161-170 |
| Kinetic tether (OmniWrench Millennium 12) | Hold R2 near an object with a white wrench icon, press ■, steer it with the right stick: bridges, spring pads, catapults, rotating ledges, sliding platforms, the shadow puzzle. The camera is locked while tethered; ○ or ■ releases (S002 L375 says ■, S003 L191-192 says ○); limited range | start (taught on Hoolefar) | Grapple range 16 (`weapon.csv`) | S001 L249-256; S002 L375; S003 L176-192; D§4 |
| Wrench carry and throw | ■ picks up magma rocks, heliogrubs and green pirate skulls; R1/○ throws (crosshairs show). Rocks break gates, steel crates and hurt enemies; grubs light the way and drive off bats; skulls break green barriers and strip Darkwater's form from Slag | start | Jump + throw to reach high gates (S001 L340-341); grabbing a rock from a grind rail (S001 L344-346) | S001 L286-292, L403-412, L677-678; S002 L406-416 |
| Wrench as a weapon | Damage scales with Ratchet's own health: 35% of his HP per hit, 50% for the slam; no ammo, no levels | always | Best for crates, beetles and the little robots (save ammo; S002 L200, S003 L172-174) | D§4 (`weapon.csv`) |
| Weapons and levelling | 7 weapons. Six level by XP from 3 (start) to 4 and 5; level 5 renames the weapon and adds an effect. The Alpha is bought already at level 5 and never levels | prologue (loan), then returned in passes 3-5 (`stages.md` §C) | L4 / L5 thresholds: Combuster 350/1,575, Grenade 525/1,838, Tornado 600/1,800, Ravager 575/1,725, Predator 725/1,994, Swarmers 625/1,719. Weapons earn the same XP per kill as the hero and cap at level 5 (`confirm-code.md` #3). S001 (Hard) had five at level 5 by Slag 3 and the Swarmers at 5 during the last fight without grinding (S001 L704-706, L722-723) | D§4; S001 L132; S002 L282 |
| Weapon mods | One mod per weapon, a hidden pickup that installs itself ("<MOD> installed."). No Raritanium, no upgrade grid, no shop | passes 3-6 (`stages.md` §C) | 7 in all; each is in a pass the story leaves for good (`missables.md`) | D§5; S001, S002 L342-372; S003 |
| Ammo | Ammo comes only from crates and drops; there is no ammo vendor (`confirm-code.md` #5). Crates refill a weapon that needs it (S002 L404), by the `weapon.csv` `CrateAmmo` amount, ×2 on Hard, capped at what is missing | always | Ammo crates around Sprocket's arena keep refilling after the fight (S001 L654-655) | D§4; S002 L402-404; `confirm-code.md` #5 |
| Health (nanotech) and hero XP | Kills give hero XP; 11 hero levels, 10 → 20 nanotech, +1 per level; a level-up refills health and blasts nearby enemies (W02 L74) | start | Level 11 at 15,000 XP; story XP pools 31,400 with per-pass limits, designer running total 14,200 at the boss (D§7, D§11). Level 11 is the cap; each level-up fully heals (`confirm-code.md` #3) | D§7; W02 L74 |
| Bolts and the Smuggler | Only three purchases: VersaBolt 10,000, map decoding 12,500, Alpha Disruptor 50,000 (72,500). The Smuggler is the only seller | Hoolefar (first visit), then the battle pass, Cove and finale barge for the Alpha | Pools 131,500 (D§7); fixed payouts in the battle and finale passes; crates | D§4, D§7; S001 L199-205; S002 L396 |
| Gadgets | Swingshot (jump at a target, hold ○/R1; blue targets pull, green swing or ride), Grind Boots (lean + jump to switch rails; only the wrench works on a rail), Gravity Boots (metal ramps; single jump only, no charging), Hydro-Pack boost underwater (R1, S001 L500-501), O2 Mask (no air limit) | all from the start | Grind-rail obstacles: electro rings, trains (D§7 hazards) | S001 L95-181; S002 L373-385; S003 L486-530 |
| Story items | VersaBolt (bought), Darkwater's Treasure Map (Morrow Caverns) | passes 2-3 | – | S002 L386-392; S003 L541-550 |
| Puzzles | Darkwater's three riddles (Angstrom's Tune, Brew, Shadow), each with three rounds; failing the Tune spawns bugs (S002 L207). Solutions in S001 L551-592 and S002 L215-219 | pass 5 | Solutions go in `:::plan` blocks | S001; S002 |
| Allies | Talwyn (prologue, Morrow start, battle if rescued, Cove, finale cage), Rusty Pete (Morrow) | – | Talwyn's HP rises per pass (`bot.csv`); she can distract turret gunners (S001 L230-232) | D§7 |
| Difficulty | Easy / Medium / Hard chosen at new game, changeable from the pause menu with no lockout | all three from the start | Hard = max: weapon damage ×0.5, damage taken ×2, health pickups ×0.5, ammo per crate ×2, pickups per crate ×0.5; bolts and XP unscaled (`difficulty.md`) | D§8; S001 L186-189; `confirm-code.md` #1 |
| Dynamic-difficulty rating | The Tools of Destruction rating table is still present; each setting pins it (Easy 0, Medium 5, Hard 10) | always | The adaptive rating never applies from the menus | D§8; `confirm-code.md` #1 |
| Saving | Autosave with an indicator, into the current slot (the last one saved or loaded); a new game saves right after the difficulty choice (medium-high). In-game saves only (RPCS3 save states locked out) | – | Keep a separate manual save from before the finale: a finished save only replays the ending. Wait for the write before exiting | `confirm-code.md` #2, #7; `device-compat.md` |
| Motion controls | Tornado Launcher steered by tilting; pause menu has a motion-sensor toggle | pass 4 | Deck behaviour open (`device-compat.md`) | S002 L319; S003 L333-338 |

## Handbook outline (proposed topics)

1. **Basics and controls**: moves, wrench combos, strafe, Quick Select, map, saving, Hard.
2. **The kinetic tether and wrench throws**: icons, steering, magma rocks, heliogrubs and bats, green skulls.
3. **Weapons and levelling**: the seven weapons, what each is for on Hard, level thresholds, which to use to level the late ones (Swarmers, Predator).
4. **Weapon mods**: what each does, where it waits (spoiler-gated), why each is missable.
5. **Health, ammo and bolts**: hero levels, nanotech crates, ammo crates, the three Smuggler purchases and how to afford the Alpha.
6. **Gadgets and traversal**: Swingshot, Grind Boots lane switching, Gravity Boots, swimming, wall jumps.
7. **Darkwater's riddles**: rules of the three puzzles (solutions stay in steps).
8. **Bosses and big fights**: Pythors, Walkers, dock cannon, Sprocket, Slag and the skull mechanic.
