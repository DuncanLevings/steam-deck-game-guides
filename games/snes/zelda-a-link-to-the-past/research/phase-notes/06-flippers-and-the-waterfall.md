# Phase notes — 06-flippers-and-the-waterfall

Research pass 2026-12-21, from the library.

- Route to King Zora: S002 ch.4 4.1 (shop boulder, dash rocks, south branch to the north-east corner); S001 Lake Hylia agrees on the place and price. 500 rupees: DA-018, SY-045.
- Zora's River heart: S001 Heart Pieces and S002 wiki agree (south over the first small waterfall, hug the left wall, land, west).
- Whirlpool by the Waterfall of Wishing to the south of Lake Hylia: S002 (south of the pond) and S001 (south lake whirlpool to the waterfall pool). Bridge camper: S001 and S002 (channel north-east, up a screen, left a screen). Bottle needs Flippers (S003 via ST-048).
- Waterfall fairy: zelda3 `Sprite_WishPond3`. Light World upgrades only for the Boomerang (to the Magical Boomerang), the Fighter's Shield (to the Red Shield) and an empty bottle (to green medicine); everything else comes back unchanged. The upgrade follows the honest first answer. One throw per approach (state resets to 0 after each). S001, S002 and S041 agree on all three.
- Red Shield blocks small fireballs (SY-009); Magical Boomerang reaches the screen edge and cuts grass (SY-030).
- Rupee pull: SY-072, RT-011 (80 per pull with 4+ kills and no hurt). The Kakariko painting is a pull object (SY-072, S041 "Hario"). Repeat pulls on return visits are inferred, so the step carries a verify.
- Order: bridge bottle before the waterfall so an empty bottle is certain for the medicine (bottle 1 may hold something after phase 04); the lake whirlpool brings you back.
- Coverage: overpriced-merchandise + eq-zoras-flippers (flippers); poh-07-zora-falls (zora-heart); bottle-3-bridge-camper-by-links-h (bridge-bottle); the-magic-of-the-boom + item-magical-boomerang (boomerang); magical-shield + eq-red-shield (shield, missable MI-013); this-ones-on-the-house + bottle-medicine (medicine).
- Skeleton changes: added `06-flippers-and-the-waterfall-kakariko-rock` (Redux-only info step, optional) so the rock's verify stays out of the shared rupee step.
- Redux: MD-056 rock (own step, verify under `verifyWhen="mod:redux"`); MD-060 Medicine to Potion (variant in the medicine step). MD-053 (Zora sign restored) not mentioned: flavour only.
- Verify items:
  - `06-flippers-and-the-waterfall-rupees`: does the Kakariko painting pay out again on each return visit? Settled, see below.
- **Settled (Stage 5): painting repeat pulls.** ROM sprite list (bank_09, scratchpad `z/rspr.cjs` with id 33): the only underworld pull-for-rupees sprite (0x33) is in room 0x101 (Kakariko east house, entrance table). zelda3 `Sprite_33_RupeePull` sets the sprite's state to 0 after the pull without setting the room death flag (`Sprite_ManuallySetDeathFlagUW` is only on the enemy death path), and `Sprite_ResetAll` clears room sprite flags on entry from the overworld, so the painting reloads on every visit. `RupeePull_SpawnPrize`: no kills = nothing, 1–3 = four green, 4+ hurt = four blue, 4+ unhurt = four red; both counters (`num_sprites_killed`, `number_of_times_hurt_by_sprites`) are only cleared by a pull. Verify removed; step text tightened (zero kills, counters carry over, painting returns).
  - `06-flippers-and-the-waterfall-kakariko-rock` (Redux only): exact spot of the Glove rock in the castle grounds' south-west quarter (MD-056).
