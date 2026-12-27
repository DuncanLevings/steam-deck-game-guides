# Phase note: 01-korgon-refinery (Stage 4, 2026-12-26)

Evidence: `data/global_flow.txt` §1 (Phoenix PH1 flow, Q-Force skill point after pho_zurgo_rt); `data/lv/ACID_REFINERY_PRE/flow.txt` §1-§8 and the level Lua (`zone_gameplay_02.lua` tutorial and EnablePurchaseables, `zone_gameplay_03.lua` glide help and Vol_MajorWeaponsNode, `zone_gameplay_nodes.lua` CheckForRankNodes, `global.lua` defences and HOVERJUMP); Fandom F024 (Phoenix), F025 (Korgon walkthrough), F017 (gold bolts), F015 (trophies), F023 (controls); text bank (button prompts: repair ○, turret ○, hack ✕/R1 with white-block bonus, teleport hold down, base button ✕ then □, console △, glide hold ✕, map SELECT, Quick Select hold L2); `data.md` §3-§6, §15; `confirm-code.md` §1-§3; DB `data/defences.json`, `data/weapons.json`.

## Steps
- `phoenix-ii-pick-hero`: PH1 movie, cleaner bots, bridge, pho_zurgo_rt, skill point 2 s later (global_flow §1); F024 for character choice and moves.
- `korgon-first-weapons-tutorial`: tutorial order Z2:543-1150. Fake centre generator, then swarmers target the middle right generator (Z2:562-591). 600-bolt gift, top-up to 1,250 (Z2:768-779). All turret and mine pads open after the shield generators (EnablePurchaseables; Chrono-Mine `set_defense_available(WPN_TIME_MINE, true)`). Fandom F025 says mines are introduced with the major node pod; the script enables mine pads earlier, so the step buys it at the base after the tutorial.
- `gold-bolts-1-3`: F017 bolts 1-3; F025 second pod offers Doppelbanger/Cryoshot/Pyro Blaster, triggers a dropship; fourth and fifth give the other two. Pod captures raise the wave level (flow §4).
- `key-node-bolt-crank` (now the major node step): F025 meteor pad + floating platforms on the right; trophy text "without touching the moving platforms"; `set_skillpoint_avoid_pod(pod_majorNodePlatforms)` starts at level load, so the step says never touch them. Glide hint at volHelp_doubleJumpSucceed_3 supports the double-jump-and-glide method. At Recruit the major pod is nodeCapsule_ryno (the flow note's guess that the major pod only shows at Cadet is contradicted by F025's first-play walkthrough and by the 5-pod list). Plasmabomb recommended for ammo (DB: 10 vs Warmonger 5).
- `gold-bolts-4-5`: F017 bolts 4-5; key node bolt crank in the east, save, bridge, timed waves stop (flow §1 step 9); SKILLPOINT_RUN target = 5 at Recruit (ZN:218), coverage name In Case of Zombie Attack ("all weapons in one level").
- `pdc-4-wave-major`: PDC layered setups, refill 3 s after leaving, casings then generators, △ scanner (flow §1 10-12); base button greys under attack; MA 1P waves (flow §4), Missile Minion wave 4 @25 s; saves after each repelled invasion (flow §2, §8), which gives the restart-and-reload advice for a single lost generator (save holds the generator array; a single generator loss isn't a base loss).
- `take-off-complete-saved`: medal rules (flow §2, confirm-code §1); crates and Target Time deferred per skeleton.
- `check-run-glide-stats`: skillpoints.tsv (1,609 m, 100 m). Skill point list on the galactic map (F024; text "[L2][R2] View Skill Points").
- `thresholds-reached`: rank thresholds confirm-code §2; promotion station camera (global_flow §1); gold-bolt skins F017/F018; Unlockables table F016.

## Decisions and route changes (for the coordinator)
- Step `01-korgon-refinery-key-node-bolt-crank` now covers the major node and Hoverboot Madness only; the key node itself moved into `01-korgon-refinery-gold-bolts-4-5`, because bolt 4 is reached by gliding down from the major node and the key node sits beside it. Ids and covers unchanged.
- **Crushed Ice is started here** and should mostly be done here: Korgon is the only level that hands out all three of Doppelbanger, Cryoshot and Pyro Blaster. Balkai's three minor picks go to the new weapons (Variety), with the Cryoshot only if Crushed Ice is short.
- If Hoverboot Madness fails, 06 (Korgon replay) should carry a retry line.
- Savior after a death is told as "retaken on a replay"; replays 06-09 should mention the Savior retry if a first run missed it.

## Gaps
- Exact layout of the Hoverboot Madness gap (where the last solid ledge is) is not described by any source; the plan gives the method.
- Whether loading the last save after a death keeps Savior available is unknown (engine); not used in the step.

## To-confirm
- None added as `verify` in this phase.

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- Gold-bolt pickup step: Variety is the Spice of Life counts kills (plus one Groovitron dance), not shots, over the whole game (§2). Wording changed from "fire every weapon" to "finish an enemy with each weapon and the wrench".
