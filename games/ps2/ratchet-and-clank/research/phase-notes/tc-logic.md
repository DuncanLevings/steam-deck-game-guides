# To-confirm batch: game logic from the decompilation (2026-12-21)

Sources: OpenRAC decomp at `research/source-notes/tools/rac1-decomp` (paths below are relative to its `src/`), the owner's US v1.00 disc files at `research/source-notes/data/` (gameplay placements and pvars, level `lit`/`vtbl`, `SCUS_971.99`). Level folders match the decomp's level enum (`l06_blarg` = level_06 and so on): checked.

Scratch readers (not committed, in the session scratchpad): `mob2.cjs` (placements plus mission and spawn flags), `pv.cjs` (pvar fields by offset), `vt.cjs` (class hook tables), `mc.cjs` (save block table). Placement record layout used: +0x04 mission, +0x08 spawn flags, +0x0C uid, +0x18 class, +0x30 pos, +0x48 group, +0x58 pvar index (from `overlays/shared/level_gameplay_loading.c:1065-1175`).

## Shared rule: what comes back after a death or a revisit

Everything below leans on this rule, so it's stated once.

- **A death or a fall rebuilds the level.** It does not reload the planet. `run_level_main_loop` (`overlays/shared/level_runtime_and_menus.c:300-311`) calls `load_level_archive_resources(0, respawn)`. That re-runs `load_level_gameplay`, which re-creates every moby from the disc placements (`level_gameplay_loading.c:602`, `:2136`). At the end it restores the last checkpoint (`restore_or_clear_level_state`, `overlays/shared/pause_menu.c:1256`).
- **A planet change is a full load.** The level's BSS is zeroed (`level_runtime_and_menus.c:111-119`). The level's own data comes fresh from the disc, and that data holds the "killed this visit" bits (`session_moby_killed`) and the checkpoint state. The persistent per-level kill bits (`level_moby_killed`) are saved and survive.
- **Each placement's spawn flags decide whether it comes back** (`level_gameplay_loading.c:1080-1120`):
  - Killed before the last checkpoint, with that kill committed: it is skipped.
  - Flags with bit 1 or bit 2 set are tied to a per-level progress flag (the placement's "mission", a row of `saved_mission_state`):
    - Bit 1: placed while that flag is still open.
    - Bit 2: placed once that flag is done.
    - Being killed before only halves its bolts.
  - Flag 8: gone for the rest of the visit once killed.
  - Flags & 0xC == 4: gone for good once killed.
  - Flag 0: always placed again.
- **Committing kills.** `set_checkpoint` (`pause_menu.c:1199-1215`) commits a kill only if its progress flag is already done in the saved state (or it has no flag). So on a death, enemies of a part of the level you haven't finished all come back.
- **The progress flags are read once per planet load.** `mission_state` is copied from `saved_mission_state` only on a full load (`level_gameplay_loading.c:1981`). Finishing a flag mid-visit changes the layout on the next visit, not before.

## pre-route: Shattered Glass / 11-gemlik-oltanis-shattered-glass

- **Answer:** Yes, one life. Every streetlight comes back on any death or fall, and on any revisit.
- **Evidence:**
  - Oltanis has 22 class-1511 lamps (level_14, uids 995-1016, group 38). All have spawn flags 0 and no mission.
  - The lamp's update (`breakable_lamp_update`, `overlays/shared/trigger_switches_and_hoverboard.c:1102-1216`) spawns a broken-lamp moby, debris and bolts, then deletes itself. It never calls `SetDeathBits`, so a checkpoint can't commit it either.
  - The death rebuild re-places all 22, and the award (`l14_oltanis/bolt_thief_and_path_cameras.c:1862`) needs the group empty.
  - Extra detail: a hit only counts if it lands within 0.8 of the lamp's tip, unless it is a blast-type hit (flag 0x800000) (`:1150-1157`).
- **Confidence:** settled.

## pre-route: manual save / 00-setup-saves

- **Answer:**
  - **Manual saving:** There is a manual save. The Options menu has "Save" ("Save your progress") and "Load" ("Load a saved game") entries, with five file slots.
  - **New Game slot:** New Game asks for a slot and writes a fresh save there.
  - **Which slot autosaves use:**
    - Autosaves always go to the current slot.
    - Saving manually to another slot, or loading a save, moves the current slot to that one.
    - Starting Challenge Mode with a slot also moves it there.
- **Evidence:**
  - Disc strings at ISO offset 0x238C8BC hold the options list: Options, HelpDesk, Save, Load, Video, Sound, ... with the descriptions "Save your progress" and "Load a saved game". There are also "Select file", "Load Game", "Save Game" and "New Game".
  - The save list screen is `saving_data_menu` (`game/ui/pause.c:5182-5260`, wired at `data/shared/data.c:3156`). It calls `prepare_save_game`, which sets `card[0].save_index = slot` (`pause.c:7153-7168`).
  - New Game: `start_memory_card_save` (`pause.c:7171-7185`, reached from `saving_data_menu2`, `:5497-5499`). Loading sets `save_index` too (`pause.c:5449`).
  - Autosave: `memcard_Save` (`game/system/memcard.c:1651-1712`) writes to the current slot (`card[0].x14`). `MEMORY_CARD_SLOTS` is 5 (`include/structs/memcard.h:7`).
- **Confidence:** strong. The code and strings agree. I didn't decode the exact menu tree from the disc (the page data is not in the decomp's C), so confirm once in play that Save sits under Options.

## pre-route: post-story access

- **Answer:** The screen after Drek takes two buttons.
  - **Circle** opens the Challenge Mode save list:
    - Cross on a slot saves the new Challenge Mode game there (asking before overwriting).
    - Circle in that list starts Challenge Mode without saving.
    - Challenge Mode is a new game that keeps the items listed under 26-challenge-dreks-fleet-everything below.
  - **Cross** keeps playing the current game:
    1. It restores a kept copy of the game (the decomp calls it "the game at the start of the last level", marked assumed).
    2. It keeps what you gained after that copy: cheats, goodies, Veldin 2's gold bolts and the Going Commando skill point.
    3. It sets the "game beaten" flag (unlocks the goodies menu and cutscene skipping), autosaves, and respawns you at the level's checkpoint.

    From there the ship flies wherever the galaxy list in that copy allows, which is every planet you had unlocked.
- **Evidence:**
  - End screen: `process_global_state_flags` (`pause.c:4729-4775`, bound at `data/shared/data.c:3527`).
  - Challenge save list: `saving_data_menu2` with `SAVE_FOR_CHALLENGE` (`pause.c:5495-5497`, `:5570-5592`). Challenge start: `load_level_zero_preserving_progress` (`pause.c:7214`).
  - The "game beaten" flag is `challenge_mode`. It is saved (US 0x15EEA0, block 0x1F of the save table at US 0x1A04C0) and used at `pause.c:178` and `cutscene_and_movie_playback.c:621`.
- **Confidence:** strong. What the kept copy holds is the decomp's assumption, so whether Drek can be fought again after Cross is not settled.

## pre-route: skill point hit counters

- **Answer:**
  - **Deaths and planets:** The hit counters carry over through deaths, falls, planet changes and loading a save. Nothing in the game sets them to zero, and they aren't in the save file.
  - **Power-off:** Turning the console off loses them. After a fresh boot, every counter starts again from 0.
  - **Challenge Mode:** Starting Challenge Mode doesn't touch them either.
  - **Girl Trouble:** The Girl Trouble flag is different: it lives on the Queen and is cleared whenever she is rebuilt, so on any death or revisit.
- **Evidence:**
  - Counters (PAL addresses; US is 0x100 lower): `aridia_skill_ship_kills` 0x15EEF4, `eudora_skill_snow_plow_hits` 0x15EEF8, `gaspar_skill_ship_kills` 0x15EEFC, `skill_point_18_kill_count` 0x15EF00, `helicopter_hit_count` 0x15EF04, `fighter_skill_hit_count` 0x15EF08, `elite_commando_reward_hit_count` 0x15EF10.
  - They live in the executable's data, outside the level BSS (0x161F00-0x1660B0).
  - The save block table in `SCUS_971.99` (US 0x1A04C0) saves US 0x15EDE8-0x15EDF0 (the options) and then jumps to 0x15EE1C. It skips US 0x15EDF4-0x15EE10, which are exactly the counters.
  - The address shift was checked on `sound_volume` (PAL 0x15EEF0 = US 0x15EDF0, `config/names_ntsc.tsv:8016`).
  - Neither `memcard_RestoreGame` (`memcard.c:105`) nor `load_level_zero_preserving_progress` writes them.
  - Girl Trouble: `unk_178` is zeroed in the Queen's state 0 (`l06_blarg/hangar_door_and_gas_vents.c:2313`).
- **Confidence:** settled.

## 04-eudora-nebula-g34-queen / 14-cleanup-and-bolts-damn-morpheus / 19-challenge-nebula-rilgar-morpheus

- **Answer: does she return?** After her first defeat she stays gone only until you own the Grindboots. Once you have them, she is there again on every load of Nebula G34.
  - **What the two flags are:**
    - `menu_item_enabled_19[4]` is "Queen beaten". It sits in the saved special-item flags at PAL 0x13D4B3 and is set in her state 14 (`hangar_door_and_gas_vents.c:2569`).
    - `race_gates_base[8]` is `items_acquired[29]`, "Grindboots acquired":
      - `race_gates_base` = 0x13D605 = `items_acquired` (0x13D5F0) + 21. ITEM_GRINDBOOTS = 29 (`include/enums/item_id.h`).
      - Cross-checks: Pokitaru sets `race_gates_base[0xE]` when the Persuader is given (`l11_pokitaru/resort_owner_and_water.c:1222-1225`), and 21 + 14 = 35 = ITEM_PERSUADER.
      - Fred, who sells the Grindboots, deletes himself when the same byte is set (`l06_blarg/fred_and_commando.c:915`).
  - **Her rule** (`hangar_door_and_gas_vents.c:2326`): she is deleted at load only if she was beaten and you don't have the Grindboots yet. Her placement (uid 4, mission 2, flags 3) is always re-placed.
  - **Challenge Mode:** It starts from a fresh new-game save, so both flags are clear. She is there, and you must buy the Grindboots again: they are not in the kept item list.
- **Answer: can the Morph-o-Ray morph her?** Yes, and she has her own handling for it.
  - Her target-info block sits at pvars+0x20. That is confirmed in the disc pvars: pvar 632's first word is 0x20, and her moby flags are 0x20 (has blocks).
  - Its byte 0x0E (`hit_state` at +0x2E) is set to 1 at init (`:2309`).
  - When the beam finishes, `spawn_morphoray_chicken` sets that byte to 2 instead of deleting her (`overlays/shared/morphoray_chicken_and_drones.c:597-598`). Only the Morph-o-Ray sets this value anywhere in the C.
  - Her update then sees bit 2 and goes to state 14 (`:2737-2743`). There she:
    - sets "beaten";
    - hides herself and opens the exit door (`:2572-2580`);
    - gives no Girl Trouble skill point (that award is only on the normal death branch, `:2601-2608`).
  - **What a morph takes:**
    - The morph drains her current health (`walloper_and_beam_effects.c:1415-1436`): 30 when unhurt, so a full beam.
    - The beam's target scan skips only Drek's final robot and the Snagglebeast (`:1255-1257`).
- **Confidence:** settled for the return rule and for the morph handling. One thing wasn't read: the beam only picks mobys whose class type is "creature" (`:1262`), and I didn't decode her class header's type. The dedicated handler makes it very likely.

## 04-eudora-nebula-g34-mills

- **Answer:** Yes. All five red lumberjacks (big axebots, class 217) are rebuilt on any death, as long as Eudora progress flag 2 is still open.
  - Their kills are only committed at a checkpoint once that flag is done, and no C code that completes flag 2 was found.
  - Four of the five (flags 1) exist only while flag 2 is open. The fifth (uid 459, flags 3) always comes back.
  - A big axebot that falls well below its home point is deleted without death bits (`l04_eudora/big_axebot.c`, inside `big_axebot_update`). Even after a commit, that one would return on a revisit.
- **Evidence:**
  - Level_04 class 217: uids 16 (270.3,310.9), 151 (218.5,297.1), 458 (329.1,256.9), 459 (320.5,248.3), 460 (312.0,256.9). All are mission 2.
  - Three of them surround the Suck Cannon pickup, class 1120, uid 449 at (324.5,246.0). That matches "5 red lumberjacks then the Suck Cannon" (R-A01 L1546).
  - They call `SetDeathBits` on death (`big_axebot.c` around lines 703 and 1003 of the file). They also delete themselves when morphed (target info byte 0x0E not 1).
  - The rebuild and commit rules are in the shared section above.
  - The lieutenant completes Eudora flag 1 (`l04_eudora/snow_plow_and_woodcut_bot.c:1853-1855`), not flag 2.
- **Confidence:** strong. A death brings all five back unless flag 2 is done, and what completes flag 2 wasn't found (it may be in unmatched assembly).

## 08-pokitaru-orxon-sniper

- **Answer:** The Screamer never leaves.
  - Once it wakes it flies a set path, rousing other enemies at marked points. At the path's end it hovers around a spot there, and it is only removed when killed (`l10_orxon/platforms_doors_and_bombthrower.c:2324-2505`, states 1-10; death in state 11).
  - A death puts it back asleep at its start. So does leaving the planet and coming back, if its placement is re-placed:
    - The two near the Sniper box are uid 213 (185.0,280.0,42.0), mission 0, flags 3, which is always re-placed, and uid 203 (176.0,275.0,42.0), mission 0, flags 1, which is only re-placed while Orxon flag 0 is open.
    - The other five are flags 1 (missions 3 and 4).
  - The Sniper box is level cuboid 71, centred at (176.0,300.9,42.2), about 7.6 x 10 x 7.2 units (class 1344's pvar +0x1C, `toxic_crabs_and_gates.c:1772`). The award needs you inside it at the moment of the killing hit.
- **Evidence:** the code above; level_10 placements and pvars (+0x174 = 1 on all seven, so none is deleted at init); the cuboid table at gameplay header +0x60.
- **Confidence:** strong on the behaviour. Which Screamer the walkthroughs mean, and whether it can be hit from inside the box once it has moved, can only be checked in play.

## 10-revisits-persuader-alien-invasion

- **Answer:** Yes. Pokitaru's ship escort circles forever, before and after the jet fight, and a shot-down ship comes back.
  - Pokitaru has 52 class-1319 Blarg ships, all with spawn flags 0 and no mission. 48 are path ships (pvar `angle_index` +0x88 = 0) in four groups of 12 (groups 52-55). Each oil-tanker front puts its group on a looping path in its state 0.
  - That happens *before* the tanker checks whether its own progress flag is done and deletes itself (`l11_pokitaru/ship_flight_and_oil_tanker.c:2487-2495`, distributor `:2834-2870`). So the escort gets its paths even after the fight is won and the tankers are gone.
  - A shot-down path ship hides, then reappears and resumes its loop about 1 s later (60 ticks), once it is out of view and more than 32 units from you (`FlyingCraftUpdate`, `:3157-3260`, states 2-3).
  - The other 4 (`angle_index` 1-4) are the hunters. They wait hidden for the jet fight and hide again when you leave the jet (`overlays/shared/homing_missile_and_water_sheet.c:1336-1342`).
  - The skill point counts any hit whose source is a Visibomb missile on Pokitaru (`:1316-1323`). You don't have to be in the jet: aim-lock needs it, a hit does not.
- **Confidence:** settled for "they're still there and they respawn". Whether their loops pass within Visibomb range of where you stand is level geometry, so check it in play.

## 10-revisits-persuader-eat-lead / 23-challenge-batalia-hoven-eat-lead

- **Answer:**
  - **Which tanks count:**
    - The tanks tagged 1 and 2 (the ones the award needs) are the walled-city pair, both under Batalia flag 1:
      - uid 148 (183.5,294.0,31.1), tag 1;
      - uid 149 (180.1,305.4,31.0), tag 2.
    - Tag 3 is uid 1 (272.3,202.3,35.5), the tank at the first bridge. Tag 4 is uid 12 (299.7,294.6,28.5). Both are under flag 0.
  - **How long the mouse follows:** The sand mouse follows for 5400 ticks, which is 90 s. It stops early after 100 shots, or if you:
    - ride the hoverboard;
    - die;
    - enter a vehicle;
    - take the Sonic Summoner off.
  - **Re-placement:** All four tanks have spawn flags 0x13 (bolt source plus flag-linked, both bits), so they are re-placed whole on every planet load, whatever was destroyed. On a death, a destroyed tank stays gone only if its kill was committed at a checkpoint after its flag was done. This **corrects** phase-notes 06/09, which say a finished wreck is "gone for the playthrough": it isn't.
  - **Which hits count:**
    - The first-stage hit (turret off) can come from anything except the wrench (class 71) and class 425.
    - Only the wreck's killing hit must come from the sand mouse's projectile (class 1633) (`l08_batalia/bomb_and_scoutbot.c:791-866`).
- **Evidence:**
  - Tank tags: class 253 pvar +0x184 (`part_id`, struct at `bomb_and_scoutbot.c:720-753`).
  - Follow time: `sand_mouse_follow_duration_frames_gp`, read from the disc's level `lit`. It is the same value in levels 01, 02, 04, 06 and 08: 5400. The shot limit is the next byte, 100.
  - Follow logic: `overlays/shared/water_pool_and_sand_mouse.c:1972-1975` (timer set while called) and `:2065-2080` (stop conditions).
  - "Walled city" = the pair beside bolt thief uid 64 (217.2,279.4) (`tc-web.md`) and the pillar-circling pair in S001 L1059-1078. The coordinates fit, but the landmark is inferred.
- **Confidence:** settled for the tags, the timer and the re-placement. The walled-city landmark is strong (inferred from coordinates).

## 12-quartu-kalebo-heavy-traffic

- **Answer:** Nothing in the code blocks riding the rail again after the Map-o-Matic.
  - The Heavy Traffic trigger (class 1561, uid 1118 at (140.3,122.6,128.3), spawn flags 0, no mission) is a two-box check with no item or progress test (`l16_kalebo3/gadgetron_ceo_and_env_maps.c:374-399`).
  - The only Map-o-Matic-dependent thing on the planet is the return taxi. It shows at its other two stops only once you own the Map-o-Matic (`l16_kalebo3/test_dummies_and_conveyors.c:3361-3381`, state 6 at `:3319-3328`). So owning it opens a ride back; it doesn't close the rail.
  - The skill point can also be earned on the first ride. The end box needs no Map-o-Matic.
- **Confidence:** strong. Whether you can physically reach the rail's start again is geometry, so check it in play.

## 12-quartu-kalebo-kaboomy-vacuumy / 25-challenge-oltanis-to-kalebo-kaboomy

- **Answer:**
  - **Swallowing:** The Suck Cannon cannot swallow a tester. On Kalebo III it can only take Chompers (class 1445) and non-gold Morph-o-Ray chickens (class 270).
  - **Retries:** Testers come back. Each has a lives count and reappears at its start 1 s after bursting until the count runs out. The Bomb Glove room is the thrower room:
    - It has 6 testers (class 541, kind 0), uids 1, 2, 3, 4, 5, 7 at x 196-200, y 277-298.
    - Their lives are 1, 2, 2, 1, 2, 1, so 15 bursts empty the room, at 2 health each.
  - **On a death or revisit:** Their placements (mission 0, flags 3) are always re-placed. After a death they all come back unless committed after Kalebo flag 0 was done.
  - **Nearest swallowable ammo:** the six Chompers at (179-187, 262-266) (uids 33-38, mission 0, flags 3), next to that room.
  - **Gold Suck Cannon:** It holds 10 instead of 5 (`FITS_IN_SUCK_CANNON`, `overlays/shared/nanotech_ball_and_suck_cannon.c:889`). It is the same item id. Whether RetroAchievements accepts it is RA logic, not in the game.
- **Evidence:**
  - Suckable means `MOBY_IS_TARGET` plus a class "pull" hook (`nanotech_ball_and_suck_cannon.c:1036-1043`).
  - Hook tables come from the disc's `vtbl`. On Kalebo, testers 541/556/876 use the default stub table (0x1E9020); only 270 and 1445 have their own.
  - Lives and respawn: `test_dummy_update` (`test_dummies_and_conveyors.c:1288-1331`). Kind and lives are pvars +0xC0 and +0xC8.
- **Confidence:** settled for what can be swallowed and for tester respawns. Whether the RA set accepts Chomper shots isn't in the game.

## 15-veldin-final-smd

- **Answer:** The mines Drek's fight launches are the Suck Cannon ammo, and the game counts them as hits on him only after they've been swallowed.
  - The pool is 20 class-568 mines, group 67, around (597-608, 420-431). Each is launched with its `command` set to 0 (`l18_veldin2/rockets_and_platforms.c:650-707`).
  - Drek ignores hits from class 568 whose `command` is 0 (also from classes 624 and 564) (`l18_veldin2/drek_boss_fight.c:1993-2001`).
  - When the Suck Cannon grabs a mine, its hook stores its state in `command` (3 for a landed mine) (`rockets_and_platforms.c:756-775`). So a swallowed-and-fired mine hits Drek; an unswallowed one doesn't.
  - Class 568 has its own Suck Cannon hooks on Veldin 2's `vtbl` (along with 270, 749 and 1906).
- **Confidence:** strong. The hook path and Drek's filter are clear. Whether one fired mine registers as one RA "hit" isn't in the game.

## 16-challenge-start-kerwan-heli

- **Answer:**
  - **Leaving it standing:** The spawner doesn't block you; nothing in its code ties to doors or progress. The route past it is geometry, so the Kerwan spawners are not something you must destroy.
  - **Are they there on the phase 17 revisit:** Only if Kerwan flag 1 was still open when the planet loaded.
    - Kerwan has two pooled spawners (class 455): uid 52 (270.4,391.4,81.1) and uid 36 (297.2,312.1,75.1). Both are mission 1 with spawn flags 0x11, meaning placed only while flag 1 is open.
    - Once flag 1 is done, they never appear again, standing or not.
    - The robot dogs placed around them are flag 1 with flags 3, so those return either way.
  - **What completes flag 1:** not found. Big Al completes flag 0 and Helga flag 2 (`l03_kerwan/taxi_and_mine_layer.c:1748`, `:1361`; class 909 uid 165 mission 0, class 890 uid 158 mission 2).
- **Evidence:** level_03 placements; the shared rebuild rule above; spawner update `overlays/shared/helicopter_gunship_and_spawners.c:362-470` (death bits only when destroyed).
- **Confidence:**
  - Strong for the rule.
  - Unresolved on what completes Kerwan flag 1. It may be in unmatched assembly. Check in play whether the spawner is still there on the revisit.

## 16-challenge-start-kill-rules

These are game-side facts only; the session rule itself is RetroAchievements logic and isn't in the game.

- A death and a fall out of the level are the same event to the game. Both set `fall_fade_pending` and rebuild the level without a planet load (`level_runtime_and_menus.c:300-311`). Kill bits and checkpoint state survive.
- Leaving the planet is a full load: the level's BSS and data are fresh from the disc.
- In-game hit counters survive both (see skill point hit counters above).
- Pooled spawners revive children while they stand (`helicopter_gunship_and_spawners.c:205-300`).

## 26-challenge-dreks-fleet-everything

Game-side facts only; which items the Intergalactic check reads is RetroAchievements logic.

- **What Challenge Mode keeps.** It restores the disc's empty new-game save (`load_and_initialize_level_chunk`, `game/system/memcard.c:139-158`), then puts back:
  - only these item ids: 9, 10, 11, 13-21, 23, 24, 25 (weapons), 32 (PDA), 33 (Map-o-Matic), 34 (Bolt Grabber), 35 (Persuader). This list was read from US 0x1D5BA0 in `SCUS_971.99`;
  - Premium and Ultra Nanotech;
  - gold weapons, ammo, bolts, gold bolts, skill points, cheats and goodies (`game/ui/pause.c:7214-7262`).
- **What it drops.** Not kept: the Swingshot (12), Hydrodisplacer (22), Trespasser (26), Metal Detector (27), the packs, helmets, boots, Hoverboard and Hologuise. The Zoomerator, Raritanium and CodeBot special-item flags are gone, and so is everything in `items_acquired`.
- **What that means for the step.** On the final Challenge Mode level you hold only what you re-earned in that run plus the kept list. Gadgets and special items have to be picked up again.
