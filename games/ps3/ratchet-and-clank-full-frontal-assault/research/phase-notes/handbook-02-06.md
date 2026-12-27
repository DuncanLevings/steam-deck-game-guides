# Phase note: handbook topics 02-06 (Stage 4, 2026-12-26)

Tags: D§n = `data.md`, CC§n = `confirm-code.md`, SY = `systems.md`, ST = `stages.md`, DF = `difficulty.md`, GF = `source-notes/data/global_flow.txt`, TX = US text bank `source-notes/data/text_all.tsv`, SP = `source-notes/data/tables/skillpoints.tsv`, F0nn = `source-notes/captures/fandom/`, PM/FE = HUD_Pause.swf / Frontend.swf constants (01.05).

## 02-basics
- Game premise and the three heroes playing alike: F023, ST §A, SY-20.
- Controls table: F023 (Fandom controls page) cross-checked with TX tips: ○ to buy/upgrade/repair (TX "stand near a turret pad and press [CIRCLE]", repair, upgrade), hold ○ for the Swingshot (TX, F023), △ at the PDC console (TX), ✕/R1 for the hacker puzzle (TX), hold R2 + stick for hoverboots (TX; 01.05 adds a ○ variant of that tip, origin unclear, not used), hold L2 Quick Select without pausing (TX tip), D-pad shortcuts (TX tip), hold down to teleport (TX), Select map (TX). F023's "hold △ for Quick Select" is kept as a second option because the in-game tip names L2; the pause menu's controller page (PM HUD_PAUSE_MENU_CONTROLLER) is the tie-breaker. No control-scheme or motion option: FE LOBBY_OPTIONS_* list.
- Moves: F023, F007 (no firing on hoverboots), SY-14/15, TX tips; distance skill point names SP 14-22, melee SP 76-78, Save Ammo SP 10; Cadet slam perk (F030, FE GEN_PERK_WRENCH_SLAM). Bolts reset per level, pods refill health and ammo: F025, ST-13.
- Quick Select: TX tip, F023; weapons only from this level's pods (GF §4 NodeGiveWeapon "for the level", F030).
- Difficulty: CC§6 (lobby Normal/Hard, executable readers unidentified), DF03, DF06; Casual label leftover (CC§6).
- Saving: GF §3, D§3, missables M1/M2/M11, PM pause items; quit path as 00-setup.
- 100% table: `coverage.json` group counts (140 skill points, 9 excluded; 23 trophies, 4 excluded; 20/13/5/12/23/11) and its exclusion reasons; run shape `skeleton.md`.

## 03-bases-and-defences
- Generators, gunners, repair: SY-1, F025, TX repair line; Hard no top-up D§3/DF03; save refused GF §3; medal and Protector rule D§3, GF §2 (base-loss count), SP 27-30; Snow Storm exception D§3.
- Single-generator restore by restart: generators alive are part of the SAVE table (GF §3). Inference, consistent with the save design; stated as a retry tip, not a rule of the medal.
- Waves: SY-2, F025 (detector, waves ignore you), GF §5 (two lanes, fixed squad lists, 4 s gap, early spawn at 30% left, ambient gaps random in Balkai), key-node timer pause GF §4; tanks D§7, F022 hint, D§15 (timers pause correctly in 01.05); player-count scaling D§7, DF05.
- Defences: prices D§15 over D§6 (Plasma Mine 300, Transmorpher 500, Groovitron Mine 500; others disc = wiki F053), stats D§6, turret/barrier health D§15; first levels F053/ST §B; availability by level scripts `lv/*/global.lua` (Korgon first run: Pyro, Chrono only in practice; replay blocks quoted per level; Plasma Barrier never made available). Full refund: F053, F025 (refund amount itself is engine, GF §4). Upgrade with ○: TX. Skill point names SP 100-122, Smorgasbord SP 2, Defenseless SP 1. Barrier names in the skill list: F053 note, SP.
- Major Assault waves: D§3 (4 / 7 / 6 / 6 + escort + 120 s); silent autosave during it GF §3; tactics SY-6 (W-L), TX tips (Pyro behind a barrier, Chrono + two Pyros, Doppelbanger vs bomber, demolitionists target turrets); 20,000 bank for the escort W-L F028.

## 04-pods-and-nodes
- Pods: F025 (choice pod, refill, teleporter, waves), F030, GF §4 (weapon for the level, priority pool, Combuster/Buzz Blades choice at 3+ levels), GF §3 (pod flags saved only at the next save). Swingshot node: D§4 (Balkai count includes it), ST §B, D§10. Korgon major node and Hoverboot Madness: F025, SP 5. Savior: SP 23-26, D§4.
- PDC sequence: ST-4, F025, D§3, TX console line; key-node autosave GF §3; Snow Storm and Lair objectives D§3.
- Nodes by rank: D§4 table, GF §2; team rank CC§2; crate targets D§4/M5.
- Hacker puzzle: SY-10 (F025, IGN, W-X), TX instruction; Rack 'em SP 7 and trophy text; counting rules open (CC§10, D§13 item 6). The Fandom "Hacker" page (F058) is about the Up Your Arsenal gadget and was not used. Korgon bolt crank D§3.

## 05-weapons
- Roster, first levels, roles: ST §B, F025, menu descriptions F022 (paraphrased), TX tips.
- Skill points SP 13, 31-39, 61-63 (Groovitron tiers count dancers, Groovitron or Groovitron Mine). Variety counting open (CC§10).
- Levelling: CC§7 (cap 5, thresholds), D§15 (01.05 changes), XP per kill partial CC§7/CC Summary item 8, per-player XP F025. Alpha names at L3 on disc D§5.
- Which weapon when: TX campaign hints (F022 list), W-H F015 (Insomniac weapons, Defenseless Doppelbanger).

## 06-medals-and-ranks
- Medals: CC§1, D§3, SP 27-30. Target Time: CC§3 (= bronze, sets with level completion), level clock D§3, PM time fields; pause-clock behaviour open (Lua can pause the timer, engine default not read).
- Ranks: CC§2 thresholds, F030 perks (FE GEN_PERK_* names agree), rank skill points SP 128-132, Armored skins at Hero (SY skins row, W-H F018), Promotion Station GF §1 and TX; armour/health per rank F030 (amount not read, CC§6 readers); route rank points from `skeleton.md` running totals.

## Route notes
- `03-bases-and-defences` summary said "twelve defences"; changed to **eleven**: the Plasma Barrier is in the data but no campaign level script makes it available.

## To-confirm
None added as step flags (handbook text states the open points inline): Quick Select button (L2 vs △), hacker streak rules, Variety weapon list, XP per kill, clock while paused, armour per rank, Alpha name level with V5. All are tracked in the phase notes of the steps that rely on them, or need the device.

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- 03 Bases: tanks first appear on Proteus; Balkai's assault ends with Missile Minions (§1). Selling: barriers refund by health; full-price sales take purchases back; what counts; tier pops at 25 (§6). Defenseless: repairs are fine (§5). Escort sell-off note.
