# Phase notes — 18-smiths-and-the-south

Research pass 2026-12-21, from the library.

- Smith: S001 Ice Lake (Reunion of the Blacksmiths) and S002 ch. 10.1 agree: frog in a pen of heavy skulls south-west of the Village of Outcasts (the library's spot), mirror one screen east of the village, enter the smithy. ST-103.
- No tempering: reunion sets `$7EF3C9` bit 0x20 when the returning smith reaches his bench (zelda3 `Smithy_Homecoming`, Thankful state); tempering is three yes/no prompts only when talked to (DA-046, DA-050). Step tells the player not to talk to them; missable MI-011.
- Locked chest: appears once the smiths are reunited, no Tempered Sword needed (DA-049). Man on screen 0x3A (DA-052), one screen west of flute point 7 (zelda3 messaging.c `kBirdTravel_*`: point 7 at x 0x770, y 0xF30 = screen 0x3B; point 6 = 0x38). S002 route: Village → mirror → flute 7 → west.
- Follower rules (zelda3 tagalong.c): the chest (follower 12) is set down when A is newly pressed (dash, lift) and picked up again by walking up to it while not running (`Follower_NotFollowing`); it survives mirror and bird travel unless already set down (player.c `HandleFollowersAfterMirroring`, ancilla.c). Ledge-jump caution kept from ST-104.
- Stake garden: S003 #20 (22 stakes, any order, dark rocks lifted with the Mitt), S001 Stake Field, S002 10.1. Room 0x127 on screen 0x62.
- Mire west cave: S002 10.1, S003 #21 (block solution, left chest has the heart; put in `:::plan`). Data: room 0x10D holds the heart piece and 20 rupees.
- Desert ledge: S001 heart pieces (alcove in the north-east of the marsh), S002 10.1, S003 #22. Room 0x126 placed heart. No puzzle solution in any source beyond "push the blocks out of the way", so none written.
- Redux: Flute renamed Ocarina (MD-060), point 6 and 7 unchanged (only point 1 moved, MD-055). Variants added on the flute steps.
- Coverage: all-your-bottles-belong-to-us + bottle-4-dark-world-smith-chest-o (`-bottle-4`), poh-21-stake-garden, poh-23-mire-west-cave, poh-13-desert-ledge.
- Skeleton changes: added `18-smiths-and-the-south-pick-up-chest` (carrying the chest is its own stretch of play before the bottle). Stake garden moved before the chest (no follower yet).
- Verify: none.
