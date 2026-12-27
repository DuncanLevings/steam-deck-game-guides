# Phase note: 05-zurgos-lair (Stage 4, 2026-12-26)

Evidence: `source-notes/data/lv/JUNGLE_RUINS_BOSS/flow.txt` (§1 flow, §3 8 nodes, §5 Zurgo, §8-9 saves); Fandom F029 (approach and boss); `confirm-code.md` §8 (Galactic Hero at fight end, 01.04+), §9 (HP 3,500; fire-bomb 12); `data.md` §15; Fandom F018 / facts.md (Zurgo and Dan Johnson skins); `device-compat.md` (split screen, two pads, Strict Rendering); core text bank (late join, "Split-screen games are not supported at your current resolution", Promotion Station texts).

## Steps
- `-force-field-generators-disarm` (story, route in :::plan): F029 order of pods and enemies; 5:00 timer, autosave and reload on expiry (flow §1d); detonator uses the pod hacker puzzle (F029).
- `-stuart-zurgo-qwark-mech`: shield and back fuse (F029; flow §5 power source); stun 4.5-5 s; blaster overheat after 20-22 s; bomb order and guard types by HP; shared countdown 90/80/70 s, reset on each defuse; expiry restarts with full HP; final 25% phase, 120 s, restart at 25%; Groovitron allowed except during shield raise and rockets; ammo refilled once, none on respawn. Mech name kept out of the visible body. The Bully is not mentioned (phase 17).
- `-pair-second-pad-map`: device-compat.md 00-setup plan step 8.
- `-play-co-op-split`: QForce, Activate! text (split screen counts). Korgon chosen as shortest. More enemies and one fewer gunner in co-op (data.md §7, systems SY-22); team rank = best player's (confirm-code §2).
- `-thresholds-reached`: 9 medals → Legend (confirm-code §2); Box Breaker at Legend (F030, text bank).

## Gaps
- `play_credits` is commented out in the boss script; the step says "the ending plays" without promising credits.

## To-confirm
- Dan Johnson skin when a Protector is earned after the campaign. Tried: F018, data.md §10, confirm-code §10 item 14 (unlock tables not found). Untried: executable unlock tables.
- How player 2 joins split screen, and the resolution message. Tried: text bank (late join strings, resolution message), device-compat.md. Untried: play.

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- Zurgo step: verify removed. Dan Johnson keys off saved medals: Complete on all five levels + All Generators on the four planet levels, checked at every skin refresh, so a replay medal unlocks him later (§4). Skin conditions confirmed: gold bolts 1/3/5/8/12/15/20, armoured trio at Hero, Zurgo at all five Complete.
- Temple plan item 6: dance prompt now lists brawler, soldier, bomber (grungoid turret, drone and elites dropped).
