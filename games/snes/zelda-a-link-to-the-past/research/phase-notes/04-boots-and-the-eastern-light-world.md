# Phase notes — 04-boots-and-the-eastern-light-world

Research pass 2026-12-21, from the library.

- Route: S001 Eastern Palace (Pegasus Boots), Great Swamp and Lake Hylia pages; S002 ch. 3.1; S002 wiki Heart Pieces; stages.md ST-028 to ST-036; S041 for the achievements.
- Order: Boots → Sanctuary rocks → Kakariko (running man, bottle 1, Book) → swamp (Toppo, drain, fish returned) → Lake Hylia (300 rupees, Ice Rod, Good Bee into bottle 1) → back via the swamp with a fish to the Kakariko bottle seller (fish sale and bee sale together). Bottle 1 must be bought before the bee, and both sales happen at the seller, so one return trip covers them.
- Sahasrahla's wall: three chests 50, 3 bombs, 50 (chests.json room 0x105; RT-002). Both walkthroughs: dashable.
- Path from the palace to the Sanctuary is S002's ch. 2.2 directions reversed.
- Sanctuary rocks: S002 wiki (left one screen, onto the cliff, back right); S001 (approach from the west). How to get onto the cliff on the screen west of the Sanctuary isn't described by either source; written as "climb up onto the high ground there". Not marked verify (route detail, visible in play), but worth a glance while playing.
- Toppo: sprite 0x4D only in the phase-2 lists of screens 0x34 (south of Link's house) and 0x3B (MI-006). zelda3 `Sprite_4D_Toppo`: he picks one of four tufts 32 px from a centre point and is "flustered" (drops loot) if the tile under him is no longer tall grass.
- Swamp ruins: blocks and right lever (S002 wiki, S001). zelda3 `Module09_LoadAuxGFX` and `FluteMenu_LoadSelectedScreen` clear the drained flag (`save_ow_event_info[0x3b]` bit 0x20) and the ruins room's lever state, so the pond refills and the lever resets after leaving: written into the fish-sale step. The heart only exists while drained (`HeartUpgrade_CheckIfAlreadyObtained`).
- Fish: zelda3 `Sprite_D2_FloppingFish` gives a red rupee when thrown into deep water; `BottleMerchant_DetectFish` buys a fish whose hitbox overlaps the seller (reward bundle RT-018). Nearest deep water: S001 says north, S041 north-west; a tile-type read of screen 0x33 (map32/map16/tile types, same tables as tools/redux-rock.cjs) shows a block of deep water in its lower right, just north of the ruins.
- Thief cave = "Mini moldorm cave" room 0x123 on screen 0x35, tile position (96,752) of the lake area (west edge, lower half); chests 20, 20, 3 bombs, 10 arrows (chests.json). Thief 300 (S002, RT-002).
- Ice Rod cave and bee cave are side by side on screen 0x37 (tile positions 64 and 144 px across the top); Ice Rod chest room 0x120. S001: bomb the rocks left of the open cave; S002: same, and also mentions a cracked wall inside the bee cave, written as conditional.
- Good Bee sale 100 (RT-018); resale not routed (RT-024). Bottle seller present before and after the wizard (DA-051).
- Achievement split: stub `04-...-fish` now holds `a-friend-in-need-is-a-friend-indeed`; new `04-...-fish-sale` holds `a-fishy-exchange`. Stub `04-...-good-bee` holds `golden-honey-friend` and `bottle-good-bee`; new `04-...-bee-sale` holds `the-joy-of-entomology`.
- Redux: Golden Bee name (MD-060) as a variant. Nothing else in these areas changes (MD-074 to MD-076).
- est raised 70m → 75m (sum of step budgets 69m plus walking).
- Verify: none.
