# Phase note: 02-hidden-city-of-balkai (Stage 4, 2026-12-26)

Evidence: `data/lv/JUNGLE_RUINS_PRE/flow.txt` §1-§8 and Lua (`zone_whitebox_gameplay_1.lua` PDC sequence 576-961, EnablePDCGenerators 817-847; `zone_gameplay_nodes.lua` MissileFaceBossSpawn 290-305; `invasion_database.lua` MA 188-309); Fandom F026 (walkthrough), F017 (gold bolts), F046 (bomber), F039 (Missile Minion), F014 (Cryoshot shatter); text bank (Swingshot prompt, crate prompts, "Crates Destroyed" label, Doppelbanger-vs-bomber tip, demolitionists target turrets, soldiers weak when reloading); `data.md` §4 (7 nodes at Cadet, crate target 264), §15 (Plasma Mine 300, barrier HP 150, ambient squads first at 900 s); DB `data/defences.json`, `data/enemies.json`.

## Steps
- `buy-fusion-turret-plasma`: first-run defences Combuster (Fusion) and Pyro turrets, weak barricade, plasma and time mines; 2 barricade pads (flow §2). Prices 2,000 / 300 / 600 (DB, 01.05). Combuster from the first pod (F026).
- `hacker-puzzles-white-segment`: pod hack text; counting rule open (confirm-code §10). Placed as a running instruction.
- `west-side-gold-bolts`: F017 bolts 1-2; Swingshot pod left path then two platforms right (F026); west key node force-field generators 1a/1b/1c, node generator, turnstile (flow §1d); guard refill (flow §3b); first key node saves (flow §1d). Swingshot button: text bank has both "Press and hold [CIRCLE] to activate swingshot" and "Hold [TRIANGLE] Swingshot" (the latter likely an All 4 One leftover); Fandom F023 says ○. Step says "the button the prompt shows (○)".
- `centre-east-gold-bolts`: F026 first major node via meteor pad on the broken bridge and grind tube; F017 bolts 3-4; second key node drops the PDC field, saves and stops waves (flow §1e, §4).
- `swingshot-node-gold-bolt`: F026 second major node via Swingshot tower; F017 bolt 5. Crate sweep; 264 = placed breakable crates (flow §5).
- `shatter-frozen-enemies-cryoshot`: freeze then any solid hit shatters (F014).
- `pdc-shield-generators-missile`: entrance flyers, entrance generator, pdc_1 generators, guards, then MissileFaceBossSpawn; final generators invulnerable until the boss dies, then casings, then generators; scanner △ (flow §1f). The boss is a Missile Face (script and music "Missile Face 2.0"); the unlock popup lists Missile Face as a new Balkai enemy alongside Shooter and Mortar, which match Fandom's soldier and demolitionist, and Fandom's new Balkai enemy is the bomber, so the step calls it a bomber.
- `7-wave-major-assault`: 7 waves, delays 12/12/12/14/16/5 s, wave 5 a Missile Face, wave 7 two `boss_tank` clues (flow §4). Fandom F026 says a Missile Minion partway and two bombers at the end; F050 lists no tanks in Balkai round one. Kept as `verify`.
- `take-off-medals-savior`: as 01; Crate Hater 264.
- `first-weapon-v3`: Pyro Blaster 945 XP (confirm-code §7).
- `thresholds-reached`: Officer at 3 medals; Zephyr at 8 bolts; Unlockables 20/25 (F016).

## Decisions and route changes (for the coordinator)
- Pod picks: Balkai has 3 minor pods at Cadet (7 = Combuster, Swingshot, 2 majors, 3 minors from a pool of six). The step picks Sonic Eruptor, Mr. Zurkon, Thundersmack (new weapons, for Variety), Cryoshot instead of Thundersmack only if Crushed Ice is short. So **The Decoy v1 and The Big Chill v1 (placed here) will probably not complete in 02**; they are counters and should be expected in the kill-tier phases (11-12). Same caution for other kill tiers placed in 01-03.
- Gold bolt 5 and the second major node come after the east key node (PDC open, waves stopped), which makes the crate sweep safer.

## Gaps
- Whether the pause stats show a Crates Destroyed line (text label exists, location unknown). The step says "if".
- Which pod sits where and which weapon each offers is engine data; picks are given as preferences.

## To-confirm
- Balkai wave 7 heavy units: bombers or tanks. Tried: wave table (`boss_tank` clue twice in 1P), Fandom F026 (two bombers), F050 (tank locations exclude Balkai round one), squad contents are engine data. Untried: native director/squad data. To be confirmed while playing.

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- Major Assault step: wave 7's two heavy units are upgraded Missile Minions (`mm v2`, `is_new = 3`, no `is_tank`), not tanks; co-op adds two more (§1). Verify removed; threats and plan rewritten for flyers. Balkai has no tanks.
