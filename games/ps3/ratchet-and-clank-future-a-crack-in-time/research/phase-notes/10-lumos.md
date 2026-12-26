# Phase note: 10-lumos (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-11, ST-12; S002 L1272-1363 (walkthrough), L2449-2473 (GB 24-28), L3117-3129 (Z 17-20), L3377-3381 (mods), L3481 (HP 4), L2799-2805, Longshot entry (SP); IGN 067-074; CT KRELL_CANYON segments (mine cave gb3; sniper z1 p1; tank gb2 z1; fighters z1 r1; cave z1 p1); vendor D§4 (Plasma Striker 33,000); text bank (Tetramite, Breegus nectar, Hydroplant, versa-fuses, Longshot 30, Bug Bait, camo crates); `zoni.csv` (Plasma Torpedoes 18).

## Steps
- `10-lumos-libra`: S002 L1280-1286 (10 then 15 fighters, barrel-roll method), IGN 067 (mines, shield phases).
- `10-lumos-striker`: IGN 069 (vendor on the ledges past the ship), 070 (R3 zoom, green weak-spot mark).
- `10-lumos-odin`: IGN 069-070, 074; S002 L1296-1330, GB 24-26, Z 17-19, HP 4, rapid-fire mod. Mapping: gb-krell-1 mine-track ledge (GB26), -2 kick-pad platform (GB24), -3 right fork (GB25); zoni-krell-1 below the cliff (Z18), -2 kick-pad ramp (Z19), -3 chase (Z17). The rapid-fire mod name follows both walkthroughs (`stages.md` C-ST12).
- `10-lumos-tanks`: S002 L1332-1348 (tank shields and versa-fuses, air support 40 ships), IGN 071-072 (weak spots under the heads, turret controls).
- `10-lumos-vogal`: IGN 073 (full cave route, slug mod room, Zoni behind crates), S002 L1350-1356, L3129, L3381.
- `10-lumos-sweep`: IGN 074 (exit, fence and waterfall bolts), S002 GB27-28 and Bug Bait L2799-2803 (3 Odin + 4 Vogal lairs, >50 nanotech; route into Vogal from the cliff left of the ship per S002 Z20).
- `10-lumos-camo-crates` (new, optional): Treasure Hunter (Lua KRELL_CANYON/main.lua:1544-1564); spots from IGN 069, 073, 074.

## Changes from the skeleton
- `ship-plasma-torpedoes` moved from the Libra step to the Odin step: 16 Zoni on arrival (11 + Vela 5; GC3 has none), so 18 comes with the second Krell Zoni, not before Libra.
- `ryno-plan-krell` moved from the Vogal step to the Odin step: the holo-plan room is at the end of the Zoni chase course in the open canyon (IGN 074, S002 L3481), with no OmniSoaker needed.
- `sp-longshot` moved from the Striker step to the tanks step (counts weak-spot kills through the riders and tanks).
- `sp-bug-bait` moved from the Vogal step to the sweep (needs the OmniSoaker for all seven lairs in one life).
- `sp-treasure-hunter` moved from the tanks step to a new optional step.
- Step order: Libra, Striker (vendor comes first in the level), Odin, tanks, Vogal, sweep, camo crates.

## To-confirm
- **Krell camo crates** (`10-lumos-camo-crates`): **resolved 2026-12-26** (final to-confirm pass) from game data. KRELL_CANYON `instances.lua` + `gp_prius.dat` via `tools/acit_mobys.cjs`: one class slot (46) holds exactly the 82 `camo_crate*` instances, in zones 15, 18 and 19, which match the three pods `camo_crates1/2/3` (pod_handle zones 15, 18, 19) that main.lua:1533-1567 checks (`on_num_alive(pod, 0)` for each; Treasure Hunter when all three flags are set; the flags are script variables, reset when the level reloads, hence the one-visit advice). Clustering by position (30-unit radius; each cluster spans 1-2 units, so each is a stack): Odin Caves 2 stacks (6 at 12 units from `aphelion`; 8 at 5 units from `goldbolt03`, the waterfall bolt beside `test_hydroplant7`); canyon 7 stacks (4 at 16 from `wall_kick_pad3`; 7 at 12 from a health-crate pile, about 75 from `weapon_vendor_outside`, opposite side from pad 3; 16 on a ledge 18 above the floor beside `dm_hovboot_arrow_ramp1`, 36 from `zoni04`; 6 at 10 from `grindrail_obstacle8`; 10 under `wall_kick_pad1` by arrow ramps 26/29, about 70 from the battery-bot socket room; 5 at 29 from `water_tower_A8` under rail obstacles 1-5; 4 at 21 from `agorian_hydra_tankB3HT_01`, the second tank); Vogal Caves 2 stacks (8 between `KrlFongoidHydroPlant_01` and `ambrosia_plant_05_01`; 8 at height 38 above the last lair `lv_ant_swarm_spawner05_05`, about 50 short of `second_t_bridge`). Landmark words are derived from coordinates and the step text; the IGN "temple stairs" mention does not match a stack position and was dropped. Verify removed.
