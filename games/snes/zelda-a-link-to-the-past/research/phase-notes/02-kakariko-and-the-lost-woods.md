# Phase notes — 02-kakariko-and-the-lost-woods

Research pass 2026-12-21, from the library.

- Route: S001 Lost Woods, Kakariko Village and Eastern Palace (Magic House) pages; S002 ch. 2.1 and 2.2; S002 wiki Heart Pieces; stages.md ST-014 to ST-022. Both walkthroughs agree on every stop.
- Order changed from the stub: the witch trade comes right after the Lost Woods, before Kakariko, so Kakariko is visited once with the powder already in hand (cucco date and sweeping woman need it). Same number of long walks as the stub order.
- Positions in Kakariko come from game data, not the walkthroughs alone: entrance tile positions (usdasm bank_1B `OverworldEntranceTileIndex`) and the phase-2 sprite list for area 0x18 (bank_09 `Overworld_Sprites_Screen18_1`): well north-west (176,192), cucco-pot house west (192,352), hideout north centre (512,160) with the elder's house just east (608–672,160), portrait house east (832,416), sick boy (624,640), inn back door (640,784) directly south of him, chicken hut (384,656), sweeping lady (400,704) and running man (464,736) outside it, bottle seller (384,352), shop (432,832). Matches S001/S002 and S041 descriptions.
- Portrait (`its-a-me-hario`): object 0x12A "portrait of Mario" (bank_01 `RoomDraw_PortraitOfMario`) is in rooms 0x101, 0x102, 0x106, 0x11C; the rupee-pull sprite 0x33 is only in room 0x101, lower-left quadrant. Entrance 0x3E ("Eastern snitch house") enters 0x101 at the lower-left quadrant (bank_02 EntranceData y $21D8, x $0278); 0x3F (cucco house) is the lower-right. So the paying portrait is the east house. Payout from `RupeePull_SpawnPrize` (bank_1D): 0 kills nothing, 1–3 green, 4+ with a hit blue, 4+ no hit red (RT-011).
- Witch: zelda3 `Sprite_Witch` takes the mushroom when Y is pressed while touching her with the mushroom selected; powder appears in the shop afterwards (both walkthroughs: leave the screen first).
- Bombs: well chest is "3 BOMBS" (chests.json room 0x2F, plus three 20-rupee chests and the heart). Three walls in this phase use exactly three; shop bombs 10 for 50 (DA-018, room 0x11F stock DA-019).
- Hideout crack: S001 and S002 walkthrough say the north (top) wall centre; S002 wiki says "to the right". Went with the two that agree.
- Cucco frenzy: zelda3 `Sprite_0B_Cucco` summons the swarm at 35 hits (ST-021 said about thirty).
- Sweeping lady: sprite 0x2A only in the phase-2 list (MI-005); the deadline is the castle-tower wizard, not the Master Sword (S041 is corrected by data). Re-entering the screen reloads the overworld list, so an escaped fairy can be retried.
- Shop boy marks Sahasrahla (S001); S002 says none of the elder chain is required. Kept as a short story step at the palace grounds.
- Redux: bomb bag 20 from the start (MD-073), fairy 8 hearts vs 7 (MD-021) — variants only.
- Coverage: grove-heart → poh-01; mushroom → item-mushroom; powder → magic-powder, item-magic-powder; well → bombs, item-bombs, poh-10; cucco-date → a-fowl-date-for-link; hideout → poh-11; portrait → its-a-me-hario; inn-bottle → bottle, bottle-2; net → bug-catcher, item-bug-catching-net; sweeping-woman → grannys-coming-along-for-the-ride, bottle-fairy; cuccos → kamicucco; race → poh-12; elder → none.
- Verify: `02-kakariko-and-the-lost-woods-portrait` — whether the achievement needs blue rupees specifically (S040 current text: "rupees"; S041 heading: "blue rupees").
