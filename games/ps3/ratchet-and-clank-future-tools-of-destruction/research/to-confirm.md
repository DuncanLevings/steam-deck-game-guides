# To confirm — Ratchet & Clank Future: Tools of Destruction

One list, keyed by step id (Stage 5 review, 2026-12-25). Every step with `verify=` is listed under Open; research-only questions with no step are at the end of Open. Sources checked for every item unless noted: D01 disc data (CSVs, level Lua, `mobys.json`, gameplay.dat pods and volumes, text bank), S001-S004 (read in full), RG01-RG07, W01-W17. The EBOOT was decrypted by the owner with RPCS3 on 2026-12-25 and read for every open item (`confirm-code.md`, `data.md` §13).

## Open

### Device items (only the Deck can answer)

#### 00-setup-config — frame rate on the Deck
- **Question**: does the database config hold 60 fps on the Deck, and which planets drop?
- **Tried**: RPCS3 database settings, the RPCS3 wiki page, a desktop Linux Vulkan full run (`device-compat.md`); no Deck report exists for BCUS98127.
- **Untried**: none; only a run on the device can answer. To be confirmed while playing.

#### 00-setup-pads — PS clear persists, rumble
- **Question**: does the cleared PS binding survive an RPCS3 restart, and does rumble reach the Deck through SDL?
- **Tried**: RPCS3 source (SDL PS default Guide or Start+Back; right-click clears), `device-compat.md` (one vibration report on another pad).
- **Untried**: none; device only. To be confirmed while playing.

#### 00-setup-steam-shortcut — `--no-gui --fullscreen` with the encrypted ISO
- **Question**: does RPCS3 boot the ISO (with .dkey beside it) straight from the launch options?
- **Tried**: RPCS3 source (`rpcs3.cpp` options); fallback written into the step.
- **Untried**: none; device only. To be confirmed while playing.

#### 00-setup-focus — focus-loss pause in Gaming Mode
- **Question**: with background input off and pause-on-focus-loss on, does the game behave alongside the switcher plugin's pause?
- **Tried**: RPCS3 source (defaults and option names).
- **Untried**: none; device only. To be confirmed while playing.

#### 00-setup-app-switching — sleep/wake with RPCS3
- **Question**: does RPCS3 survive Deck sleep and wake with the game paused, and resume cleanly after R4 just after a save?
- **Tried**: R4 test with another game, `device-compat.md`.
- **Untried**: none; device only. To be confirmed while playing.

#### 00-setup-motion — Deck gyro for the Tornado Launcher
- **Question**: can the Tornado Launcher be steered on the Deck (gyro via SDL launch options and Steam Input), or is it unsteered with sensors off?
- **Tried**: `device-compat.md` (one guide says no gyro; one untested workaround), text bank (sensors needed for Tornado and Tempest).
- **Untried**: none; device only. To be confirmed while playing.

### Game items

#### 12-jasindu-penguins — do Sargasso's red-bug swarms reappear on a story revisit? (T-PENGUIN)
- **Question**: after Sargasso is finished, do the Anthropod swarms spawn again on a story return, so the penguin points can be done right after Jasindu?
- **Tried**: S001, S002, S003, W07 (all do them on Sargasso after the Transmorpher, none says story or CM); Sargasso Lua (no spawner or completion gating for them); `mobys.json` (53 `EnemySegBeetle` instances placed in the level, so they're level instances, not script spawns; whether killed instances stay dead is engine-side).
- **Untried**: none. The decrypted EBOOT was searched from named anchors (moby and level-save bindings) without finding where killed level instances are remembered across visits (`confirm-code.md` §7); only play can answer. Fallback in the step: do the three points on Sargasso in CM. To be confirmed while playing.

#### 29-cm-farm-1-measure — Reepor cave loop on a revisit
- **Question**: once Reepor is finished, how far back through the caves the path stays open from the elevator behind the ship, how many enemies each pod releases in CM, and whether the caves reset faster than by flying away and back.
- **Tried**: level Lua (`cragmite ruins/scripts/main.lua`, `c5_second_arena.lua` always runs, `c3_first_arena.lua`, `c1_traversal.lua`), S001 L3319-3325 (about 10 per pod), S002 L4578-4583, S003 L408-415, W08.
- **Untried**: none; the spawn counts are engine-side and the path is a play check. The step's timing measures the loop either way. To be confirmed while playing.

### Research questions with no step

- **T-DIFF — fixed dynamic-difficulty rating in CM**: W12 says it's fixed; at which value? EBOOT: every rating update returns early in CM and the time factor is pinned at 1.0, so it is frozen; the CM start copies the rating from a runtime record, so the value is whatever was stored, not a constant (`confirm-code.md` §7). Tried: `difficulty.csv`, `difficulty.lua`, W12, S002, S004, EBOOT. Untried: none. No step depends on it.
- **T-RYNO — level-5 RYNO name**: RYNO 4-Ever (`vendor.csv`, text bank) or RYNO IV Xtreme (W10; the string exists in the text bank but in no table). Tried: `weapon.csv`, `vendor.csv`, text bank, W10, S004 L1151, L1432-1434, EBOOT. EBOOT: both tag sets exist (4-Ever with description and an Omega variant, IV X with name only) but no table or code links either to weapon level 5; weapon names come from level data (`confirm-code.md` §6). Untried: none; in play, the level-5 name on screen. Display name only; handbook 03 names both.
- **T-FARM — measured farm rates**: bolts, Raritanium and XP per hour at the planned farms. All `rates.md` figures are planning budgets (times are never `verify`); measured in 29, 30 and 32.

## Resolved

- **18-tachyon-challenge-mode — CM start and the save (T-CM-SAVE)** (2026-12-25, EBOOT): neither end-screen choice calls the save system and the create-CM-save text is unused; CM rebuilds the game in place and loads Kerwan. Autosaves go to the slot last saved or loaded (save manager 0x694a70, autosave callback 0x6958c8). 18-tachyon-story-save now makes a second working save after the story save; 18-tachyon-challenge-mode rewritten; handbook 11 updated. Verify removed. High.
- **21-cm-voron-mukow-rogar — CM arena prizes (T-ARENA)** (2026-12-25, EBOOT): CM start zeroes all 23 win counters, so first CM wins pay the full first prize ×100; tiers P, ~⅓, ~1/10 (rounded to 50) ×100; item challenges pay one win later (reward 0x2ceab0, reset 0x35d9a0). Steps 21 and 25 and handbook 09 updated. Verify removed. High.
- **T-MULT — CM multiplier** (2026-12-25, EBOOT): ×m → ×m+1 takes 2m experience-giving kills (380 from ×1 to ×20), cap ×20, any health loss resets (0x1e2568, 0x1e25f0). Handbook 09/11 and phase 19 updated; handbook 09 no longer says two They Were On Sale wins reach ×20 (about ×14). High.
- **09-mukow-revisit-inspector — O2 Mask (T-O2)** (2026-12-25, EBOOT): object id 9 is set only by the hero setup block with the packs and boots (0x1e36dc–0x1e3778): owned from the start. Step and handbook 06 updated, inventory check kept. Verify removed. Medium-high.
- **17-court-ryno-skins — Convict code** (2026-12-25, EBOOT): 9 single presses watched by the pad manager; the unlock is applied in the frame update path that runs while paused (0x274af0 from 0x48bed0). Step now enters it in the pause menu, unpaused as fallback; handbook 10 updated. Verify removed. Medium-high.
- **Skins, skill points, cheats re-checked from the EBOOT** (2026-12-25): tables 0x840b00, 0x10026654, 0x10026384 match coverage exactly (costs, 60 points / 750, 14 thresholds).
- **05-nundac-alphabet — dancing zone on Nundac** (2026-12-25): `Skill_Dance_Pod` is pod 0 of Apogee's gameplay.dat pod section (0x7900: {list offset, count}; list words carry the moby index in the low 16 bits; pod 2 `A1_pod_All_Leviathans` decodes to exactly the 8 Leviathans, confirming the format). The pod holds 76 enemies across all six asteroids, so any five dancing at once count, on any asteroid (S002's Beta and S003's Gamma are both right). Step updated, verify removed.
- **03-fastoon-voron-wrench-ninja — where the Aphelion lands on Kortog** (2026-12-25): Stratus City volume `A0_ninja_start_vol` (volume section 0x7740, centre at record +0x30) is centred at (177.6, -1.1, -61.3), about 18 × 4 × 29 units; `RatchetShip`, shown once the level has been left (`main.lua`), stands at (177.9, 0.9, -66), inside it. The ship lands where the wrench-only check starts. Step updated, verify removed.
- **03-fastoon-voron-voron, 06-ardolis-rakar-rakar — replaying space battles (T-SPACE)** (2026-12-25): every planet's galactic-map instances include `gmap_sci`, `gmap_scii` and `gmap_sciii` beside the 15 planet entries (`mobys.json`, class 1082); the space levels are unlocked with the same `unlock_level` call as planets; the blast-off screen shows their gold bolt counts (S001 L4655-4663). They can be flown again. Steps 03, 06, 11 and handbook 07 updated, verify removed.
- **Leviathan Soul count** (2026-12-25): data places 8 on Nundac (class 775, per asteroid 1/1/2/2/1/1) and 16 Grunthors on Sargasso (class 724); Cobalia has 3 scripted Basilisks. 27 in all, 6 traded, 21 sold (W11's "7 traded / 20 sold" doesn't match the scripts). Phase 22 corrected (Beta has 1, not 2).
- **T-WXP — how weapon XP is earned** (2026-12-24): per hit, scaled by damage and enemy strength (S002 L425-428, S004 L148-156, L769-770); a weapon stops at level 5 until its Omega is bought (S004 L155-156, L1497-1500).
- **T-OMEGA — what unlocks an Omega purchase** (2026-12-24): weapon level 5 is enough (S002 L4932-4936, S004 L1497-1499).
- **T-SP — skill point list and Giant Hunter** (2026-12-24): 60 skill points, 750 points; Giant Hunter = story Basilisk + 2 in the donut cave (S002 L1021-1027, W07).
- **T-GB — Kortog gold bolt 1** (2026-12-24): first visit, right after the Robo-Wings (S002 L1308-1322).
- **Arena story fights** (2026-12-24): the four story fights pay no bolts on the first win; first wins of the other 14 total 121,000 (W06, S002).
- **RYNO IV builder** (2026-12-24): Sargasso Smuggler in the story; Rykan V too in CM (S002 L4851-4852, S004 L1175-1176, L1215-1218).
- **Gotta Catch 'Em All method** (2026-12-24): finish Reepor, leave, return, net the Cragmites up the elevator (S002 L4578-4583, S003 L408-415).
- **Fast and the Fiery-ous timing** (2026-12-24): before the archway at the bridge's arena end (S002 L2063-2065, S003 L194-197).
- **Hero cap** (2026-12-24): level 98, 999 health (`hero.csv`, W02 L41, S002 L430).
- **Gold bolts / holo-plans** (2026-12-24): 32 / 13 (`mobys.json`, S001, S002).
- **Skin costs** (2026-12-24): 3, 3, 4, 4, 6, 6, 6 gold bolts (= 32) + Convict Ratchet by code (S001, S002 L5327-5372, W16).
- **Cheat thresholds** (2026-12-24): 25 … 750 skill points, 14 cheats (S001, W16, S003).
- **CM soul prices** (2026-12-24): ×100 (Lua, S002 L4961-4964).
- **Golden Groovitron** (2026-12-24): CM only, 2,000,000 Raritanium, Cobalia device vendor (Lua `tradeport.lua`; W01; S003 L472-476).
- **Trillium Armor** (2026-12-24): CM armour vendor, 10,000,000 (W14, RG06, `armor.csv`).
- **Arena list** (2026-12-24): 18 challenges; 4 `arena.csv` rows unused.
- **Weapon, Omega and tree prices** (2026-12-24): S004 matches `vendor.csv` and `mods.csv` on all 15.
