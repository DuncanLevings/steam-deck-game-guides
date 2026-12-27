# Phase note: 03-plasma-harvester (Stage 4, 2026-12-26)

Evidence: `data/lv/PLASMA_HARVESTER_PRE/flow.txt` §1-§9 (drone intro, key nodes either order, tank triggers and timers, Groovitron pause, PDC chains and two Missile Minion bosses, drones in the PDC, MA waves, grind-rail pause); `data/global_flow.txt` §1 (PH3 bridge scene, Revenge of the Nerd skill point); Fandom F027 (walkthrough), F017 (gold bolts), F001 (Groovitron); text bank ("Wrecking Drones detected", "Destroy Wrecking Drones when they're close to other enemies", "Warmonger Turrets are your best defense against Grungarian Tanks", tank weakness dancing); `data.md` §4 (8 nodes at Officer), §7, §15 (tank timers pause correctly in 01.05; Groovitron Mine 500); `confirm-code.md` §2; DB `data/defences.json`, `data/enemies.json`; coordinator note (Missile Minions spawn on the Harvester).

## Steps
- `buy-warmonger-turret-groovitron`: first-run defences (flow §2); prices 3,000 / 500 / 1,000 (DB). Drone intro and periodic drone pairs (flow §1c, §4; F027). First pod Buzz Blades (F027).
- `north-gold-bolts-1`: F017 bolts 1-2. Tank 2 at the third non-key weapon capture at Officer, 180 s (flow §4, N1 = 3 at rank 2); Swingshot node doesn't count. Grind-rail pause of waves and drones (flow §4).
- `timed-tanks-kill-one`: tank triggers 300 / 180 / 240 s, backup unless dancing, Groovitron pauses countdown (flow §4); Pyro Blaster best, tank crushes defences, attacks only at the base (F027).
- `start-dance-list-groovitron`: types on this level (F027 infobox incl. grungoid turret); Missile Minions with tank 3 and as PDC bosses (flow §4, §1e; coordinator note). Grungarian Disco v1 = 25 dances (skillpoints.tsv).
- `docks-swingshot-gold-bolts`: Swingshot pod via charge-pad ramp, grind tube to the major node near base, tubes NE and west (F027); west major-node generator gates its swing points (flow §3); F017 bolts 3-5.
- `weapon-used-least-once`: counting rule open (confirm-code §10) → `verify`.
- `key-nodes-pdc-6`: flow §1d-h and §4 MA (W4 Missile Minion, W6 tank lane 1 at 18 s); remaining tanks spawn at PDC power if not sent (flow §1f).
- `take-off-medals-savior`: as 01; crates 490 at Hero deferred (data.md §4).
- `phoenix-ii-bridge-scene`: har_plum_rt and PH3 pho_noob_rt, map locked until the scene ends, skill point after (flow §1h, global_flow §1); cleaner bots (F027).
- `check-run-glide-stats`: 5,000 m and 804 m (skillpoints.tsv).
- `thresholds-reached`: Hero at 5 medals (confirm-code §2; F027's "six" is superseded); Armored skins at Hero, Brawler 12 and Snowman 15 bolts (F017/F018); Unlockables 30-45 (F016).

## Decisions and route changes (for the coordinator)
- Order inside the phase: the tank step and the dance step now come right after the north step, before the docks, because the third weapon pod (likely in the north stretch) sends a 3-minute tank. Ids and covers unchanged.
- Pod picks: Groovitron, Pyro Blaster, Buzz Blades, Thundersmack (if skipped at Balkai), Mr. Zurkon.

## Gaps
- Pod contents are engine data; picks given as preferences.

## To-confirm
- Variety is the Spice of Life: which weapons count and whether use on earlier levels counts. Tried: confirm-code §10 (native trophy call not mapped), skill point text. Untried: native trophy unlock callers under 0x28c4e8. To be confirmed while playing.

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- Dance step: Intergalactic Dance Party needs 9 class bits (anthropod, brawler, bomber, Missile Minion, soldier, grungoth, demolitionist, tank, Zurgo); elites share their base class; grungoid, grungoid turret and (separately) wrecking drone aren't required; the mask is profile-wide; only hero-caused dances set it, so the guide steers to the thrown Groovitron over the mine (§3).
- Variety step: verify removed. Needs non-zero lifetime counters for Combuster, Warmonger, Plasmabomb, Pyro Blaster, Thundersmack, Doppelbanger, Mr. Zurkon, Cryoshot, Buzz Blades, Sonic Eruptor (kills), melee (kill) and Groovitron (a dance). Turrets and Swingshot ignored; earlier levels count (§2). Checklist rewritten to match.
