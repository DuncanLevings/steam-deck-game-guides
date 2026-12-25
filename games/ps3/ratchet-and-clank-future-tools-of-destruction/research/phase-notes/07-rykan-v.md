# Phase note: 07-rykan-v (2026-12-24)

Evidence: stages.md §A/§B/§G (Rykan V); S001 L2073-2213 (route, gold bolts, holo-plan), L4067-4109 (skill points); S002 L2917-3101; S003 L291-306; W08 L113-116; RG02 L51-53; RG03 L23-25; W13 L20-21; Lua `rykan v/scripts/skillpoint_magcycle_timer.lua`, `skillpoint_magcycle_damage.lua`, `skillpoint_kill_consumerbots.lua`, `b1_magcycle_vendor_dialog.lua`.

## Decisions
- **Live Strong is first-run-only per level load** (new, from the script): the timer's `current_time` is set once when the script loads and never reset, and a slow run leaves `racing` true. This explains S002's "doesn't count if the tri-pad door was opened before". Route: save by the ship, make the first run the fast one, retry = Restart + load that save.
- Untouchable compares health at the start and end volumes: start at full health so a nanotech pickup can't change it. Coverage `sp-untouchable` sits on its own step (tick it if it popped on run 1).
- Consumer robots: script requires every robot in the level's group dead (comment: 18).
- Free Mr. Zurkon is a Smuggler dialogue option that adds one unit of ammo (`hero_set_ammo`); whether that alone counts as owning the device is not readable, so the step checks Quick Select and falls back to buying one (5,000).
- RYNO quest flag is set by this Smuggler's script on load; the step tells the player to ask about holo-plans.
- **Chorus Line moved to 08-sargasso** (skeleton had it at the Rykan V opening, S003's method). S002 counts waves of up to ~7 here; W07, S001 and S002 all use Sargasso's Anthropod swarms, which also serve the tornado point.
- Gold bolt 1: S002/W08/RG02 description (room on the far left, around the right side, shimmy left) used; S001's rooftop version reaches the same room.

## Gaps
None flagged.
