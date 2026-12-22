# Phase notes — 22-turtle-rock-trinexx

Research pass 2026-12-21, from the library.

- Route: S001 Turtle Rock (Basements 1–3) and S002 ch. 12.3 agree on every room; S041 chest list 1–11 matches.
- Chests this phase: Mirror Shield 0x24 (big), small key 0x04 (switch room), four in 0xD5 (1, 5, 20 rupees and a small key). With phase 21's five, all 11 (DA-012). The 0xD5 room is the last chest, so tanked-the-turtle / chests-turtle-rock sit on `-chests`.
- The door north of the Mirror Shield is a big-key door: room 0x24 door list has type 0x1E (zelda3: big key check). Key count confirms it: 6 small keys (DA-040) for 6 small-key doors on the route.
- Dead-end room walls: type 0x28 (bomb or dash) in room 0x04; locked stairs 0x22 to the dark floor. Four-chest room exit: type 0x2A, bomb only (S002 bombs it).
- Rupee room: S001 only (two tongue statues, 54 blue rupees, three spike bars); S002 says "a room filled with rupees". Written as optional, "about 50"; which statue opens the door isn't sourced, so the step says to try one and switch if bombs fall.
- Dark track room: S002's ride (right, then always south to the centre switch, step on it once); S001 agrees on the centre switch and the bottom-wall shutter.
- Restart point after re-entering through the four-chest room's balcony: S002 (Mirror and death both return there). Single source; not contradicted by S001.
- Mirror Shield laser blocking and the left-hand note: S001.
- Boss data (decoded/sprites.json): fire and ice heads 40 HP; Ice Rod 4 on the fire head only, Fire Rod 4 on the ice head only (so 10 rod hits each); rock head/body Hammer 8 (5 hits, matching S041). Contact damage 32/8 = 4 hearts in green mail. Fighter's Sword does nothing (DA-009); the route never swings a sword here.
- RA conditions (S040): elemental-master = fire head completely by Ice Rod, then ice head completely by Fire Rod, then hammer the snake; bested-trinexx = no damage, no Cape or Byrna; i-shoulda = before any other maiden. S041: rods damage while the head is frozen; fire head must be done first.
- Threats: S002 (left red fire, right blue ice, ice stays on the floor, tail wags before the lunge), S041 (lunge dodged by walking straight; snake slows before turning), S001 (flashing core).
- Coverage: elemental-master-ice-fire-and-hammer, bested-trinexx, boss-trinexx on `-boss`; crystal-in-the-rock, i-shoulda-saved-the-others-too-well-excuuuuuuse-me-princess, hc-turtle-rock, crystal-turtle-rock on `-crystal` (new; the crystal is its own moment after the kill). Each of those two steps carries two achievements that unlock on the same action (the kill; the crystal), so they weren't split further.
- Skeleton changes: added `-bomb-walls`, `-rupee-room` (optional), `-dark-room`, `-maze`, `-crystal`; `-north-key` is now just the switch-room key.
- Redux: no changes in this dungeon (MD-071, MD-072). No variant needed.
- Verify: none.
