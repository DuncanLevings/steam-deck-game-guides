# Phase notes — 30-dark-world-completion

Research pass 2026-12-21, from the library and the zelda3 code.

- Digging game: DW screen 0x68 (DA-014 sprite 0xD5), south of the Village of Outcasts, west of the archery hut (phase 24 puts archery one screen south of the village). zelda3 sprite_main.c `Sprite_D5_DigGameGuy`: 80 rupees, talk from below, he steps aside, 30-second timer, no play with a follower; the per-play counters reset on paying (lines 19181–19182). player.c `DiggingGameGuy_AttemptPrizeSpawn`: each hole 1/8 red, blue, green, magic jar; the heart slot (1/8) pays only from the 25th hole of the play and then 1 in 4, once per play; holes with Link at y ≥ 0xB18 pay nothing. During the game Y always digs (player.c, `is_archer_or_shovel_game`). Shovel animation about 41 frames, so roughly 40 holes fit in 30 seconds if you never stop. RT-017 / RT-031 corrected accordingly (coordinator note).
- He's a Golddigger (S040): 100+ rupees, with room in the purse. Whether it counts per play or in total is not stated: written for one play, `verify` on `-digging`.
- Love the Past: the digging piece is the 24th piece and completes 20 hearts (SY-010), so it fires on `-hearts`, which now also carries poh-22-digging-game.
- Dark World 15 chests (DA-012): village hut 0x106, C-house 0x11C, mire shed 0x10D (2), superbunny cave 0x0F8 (2, phase 19's left cave), spike cave 0x117, hookshot cave 0x3C (4), cave south of the Bomb Shop 0x11E (4, phase 24). All are opened by phase 24, so shady-collection most likely fires there; the step here is a check and catch-up.
- Pond warning from rates.md §5 and MD-040 (overflow bug).
- Wallet: archery RT-013 (+104 a perfect round), statue pull RT-011 / SY-072 linked to phase 24's farm step.
- Backup: slot 2 per `00-setup-save-slots` and phase 33; slot 3 is the no-bottles run (phase 34).
- Coverage: `-digging` hes-a-golddigger; `-hearts` love-the-past + poh-22-digging-game; `-chests` shady-collection + chests-dark-world; `-wallet` rupee-hoarder + up-wallet-999.
- Skeleton changes: poh-22 moved from `-digging` to `-hearts`; `-hearts` is now the digging-heart step, placed second.
- Verify: `30-dark-world-completion-digging` (per play or total).
