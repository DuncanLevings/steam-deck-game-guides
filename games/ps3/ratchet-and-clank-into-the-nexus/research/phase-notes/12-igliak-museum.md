# Phase note: 12-igliak-museum (Stage 4, 2026-12-27)

Evidence: Lua `MERIDIAN_CITY` zone scripts (museum vendors: Netherbeast 85,000, Terachnoid 70,000; cp_1_12 "Museum Complete" closes the start door; `zone_gp_p1_gameplay_6.lua` Groovitron timer on start_grooveatron_experience, on_elapsed(45), stop at volume_stop_grooveatron_music; gift_shop_nether_wraith; set_skillpoint_trees1 = museum bulbs); W032, W002, W029 (Biobliterator replica 300 HP, robot beam), W014 (Dead like Disco, Glass Ball Buster), W065-W067 museum missions; P01 museum route (vents R-L-L-R, laser room, troglosaur crank); P02 (holo-plan on the balcony, Disco shortcut).

## Steps
- `-buy-terachnoid-armour-netherbeast`: vendor data; In Case of Zombies from W014/P02.
- `-break-glass-bulbs-museum` (new, collect, no covers): splits Glass Ball Buster because the museum is one-way.
- `-climb-troglosaur-museum-holo`: P01, P02, W008.
- `-beat-biobliterator-replica`: W029, P01. No scare state (confirm-code §5).
- `-reach-groovitron-room` (new, story): P01 route through the Hall of Villainy.
- `-clear-groovitron-room-inside`: Lua timer; P02 route and shortcut. Wait-before-retry is inferred from the timer not resetting on failure.
- `-fight-off-nether-invasion`: Lua gift-shop brute; W067; P01 (2 raritanium behind the counter).

## Changes from the skeleton
- Two steps added (`-break-glass-bulbs-museum`, `-reach-groovitron-room`). Planned ids and covers kept.

## To-confirm
- None opened here (Glass Ball Buster's open point is in 13).
