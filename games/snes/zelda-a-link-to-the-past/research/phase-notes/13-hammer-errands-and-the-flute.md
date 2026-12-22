# Phase notes — 13-hammer-errands-and-the-flute

Research pass 2026-12-21, from the library.

- Order changed to follow the ground: lake heart → swamp portal → grove-ledge heart → Shovel → Flute → play for the boy → anvil → half magic → bird → Bombos → save. Same ids as the stub plus one new step, `13-hammer-errands-and-the-flute-save` (save on the tablet ledge so the reload is a Light World start, Link's House).
- Lake heart: S002 7.1 (west through the maze, out the south-west corner, west 1, nine stakes, south 1, jump in, swim south-east to shallow water, mirror); S003 #15 (ring of stones around shallow water, NW of the dark lake); S001 heart pieces agrees on the ring of rocks.
- Swamp portal: S002 7.1 (from Link's House down 1, left 1, hammer a stake, lift the rock); Warps page (S002 wiki) lists the north-west Great Swamp portal behind hammer stakes.
- Grove-ledge heart: S001 ("oval of plants" south of the dark grove, mirror to a cliff cave), S003 #14 (circle of flowers), S002 (south-west corner of the screen beside a large rock). Written as the flower ring next to the rock in the south-west of the screen west of the portal.
- Shovel and Flute: S002 7.1 and S001 Swamp Palace > Flute and Duck (upper-left corner of the Light World grove); S002's warning about mirroring next to the stump is included. Redux: Shovel separate and random digs (MD-011, MD-025), Flute named Ocarina (MD-060).
- To the Hereafter: S041 (talk to him with the Flute, play it). Bird: S002 and S001 (stand south of the weathercock and play). Bird menu controls from zelda3 `FluteMenu_HandleSelection` (left/up previous, right/down next, A/B/X/Y confirm); spot 4 = Link's House from the coordinate table and S002. Redux: point 1 moved (MD-055), B cancels (MD-013).
- Anvil: S041 (approach from above, hit with the Hammer). zelda3 `Smithy_ListenForHammer`: the Hammer must be swung while touching the smith at the anvil, then message 0xE4 (the scolding).
- Half magic: S001 Kakariko (D), S002 7.1, SY-022: hammer the stake by the smiths' house, drop into the hole, Powder on the pot one room north. HUD ½ mark: zelda3 `Hud_Update_Magic`.
- Bombos: S002 7.1 (Link's House spot 4, portal, down 1, left 1, stand north of the last pink stake, mirror, walk left, Book); S041 agrees (west end, mirror). S001 says "east end of the canyon"; S002 + S041 followed. Tablet rule from zelda3 `BombosTablet`: face up, Book on Y, Master Sword or better.
- Coverage: poh-18-lake-hylia-islet (lake-heart), poh-15-haunted-grove-ledge (grove-heart), item-shovel-and-flute (flute), to-the-hereafter (play-for-boy), a-link-between-jobs (anvil), cursed-magic + item-half-magic-upgrade (half-magic), bird-is-the-word (bird), ring-of-fire + item-bombos-medallion (bombos).
- Not added: the Plains of Ruin 300-rupee cave (S002 7.1, RT-002) is on this route but has only one walkthrough source here and no phase in the skeleton; reported to the coordinator.
- Verify: none.
