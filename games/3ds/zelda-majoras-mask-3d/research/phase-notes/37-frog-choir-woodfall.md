# Phase notes — 37-frog-choir-woodfall

Research pass 2026-12-24 (batch E), from the library. No web lookups.

- One-cycle rule: MI-020, route-plan question 1 (N64 decomp flags not kept). Game text S060 0x0D86-0x0D88: a frog recruited before spring says it will go to the mountains when spring comes, so recruiting before Goht is fine; order inside the cycle is free. Notebook lines per frog: S060 0x21A5-0x21A9, 0x5193-0x5197.
- Laundry Pool frog: decoded scene data (`z2_alley`, En_Minifrog params 4); S006/thonky after-goht, LH heart-pieces.
- Woodfall Gekko route: S001 (Gamer Guides) woodfall getting-the-map, getting-the-compass, getting-the-boss-key: entrance flights, main room lily pads, flytrap room eye switch raises the middle platform, Gekko room. No small key needed. Gekko fight (3 hits, Snapper, flip with bomb/Deku Flower, arrow on the walls, three rounds): S001. Entrance save point: S001 ("save at the entrance", 3DS feature). Song of Soaring inside a temple warps to its entrance: thonky snowhead-temple.
- Restoration: MOD-046 (Woodfall platforms move on their own) as a variant.
- **Decision: Odolwa dropped from this phase.** The stub planned Odolwa for a clean swamp. Decoded scene actors place the Southern Swamp frog (En_Minifrog params 3, room 3, pos 2510/18/3229) in both the poisoned (`z2_20sichitai`) and the healed (`z2_20sichitai2`) swamp, so the boss isn't needed. The step keeps a fallback (boss warp, heal swamp) in case the actor checks a flag the data can't show. est 75m → 50m (sum of steps).
- Swamp frog location: thonky (past the Deku Palace, on a log), LH (south-east side); data shows a trail of five lily pads (Bg_Lotus) leading to it.
- Verify: `37-frog-choir-woodfall-one-cycle` (the existing to-confirm entry "frog choir needs all frogs in one cycle"; moved onto this step id). Tried: N64 decomp (route-plan), S060 frog dialogue. Untried: the 3DS code. Plan is unaffected.
