# To confirm — Ratchet & Clank Future: Quest for Booty

One list, keyed by step id (Stage 5 review, 2026-12-25). Every step with `verify=` is listed under Open; research-only questions with no step are at the end of Open. Sources checked for every item unless noted: D01 disc data (CSVs, 129 level scripts, `mobys.json`, text banks; `data.md`), the decrypted EBOOT (`confirm-code.md`, plus this pass's traces in `phase-notes/`), S001-S003 (read in full), RG01-RG07, W01-W50 (QfB sections). No source is blocked for these items: GameFAQs material arrived as owner pastes (S001-S003), and no relay is open.

## Open

### Device items (only the Deck can answer)
Evidence and sources in `device-compat.md` → Open.

#### 00-setup-config — frame rate and old faults on the Deck
- **Question**: 60 fps and drops by area; are the old crashes, black screens between areas and the silent final cutscene gone on the current build?
- **Tried**: RPCS3 config database, compatibility list, issue tracker, wiki (P04) and forum pastes (P05-P06).
- **Untried**: none; device only. To be confirmed while playing.

#### 00-setup-pads — PS clear persists, L4 long press
- **Question**: does the cleared PS binding survive a RPCS3 restart, and does L4's long-press Ctrl+R reach the game window?
- **Tried**: RPCS3 source.
- **Untried**: none; device only.

#### 00-setup-focus — focus-loss pause in Gaming Mode
- **Question**: background input off and pause on focus loss alongside the guide plugin's pause.
- **Tried**: RPCS3 source defaults.
- **Untried**: none; device only.

#### 00-setup-steam — booting the encrypted image from the shortcut
- **Question**: does `--no-gui --fullscreen "<iso>"` boot the image with its `.dkey` from Steam?
- **Tried**: RPCS3 source (`rpcs3.cpp` options); fallback written into the step.
- **Untried**: none; device only.

#### 00-setup-app-switching — sleep and wake with RPCS3
- **Question**: sleep and wake with the game paused; resuming after bringing the guide up just after a save.
- **Tried**: R4 on the Deck with another game; RPCS3 issue 12123 (2022 sleep freeze).
- **Untried**: none; device only.

#### 00-setup-motion — Deck gyro for the Tornado Launcher
- **Question**: does the SDL workaround steer the Tornado Launcher; how does it behave with motion off; which tilt prompts occur?
- **Tried**: EmuDeck manual, RPCS3 issue 13196, disc text (prompts shared with Tools of Destruction).
- **Untried**: none; device only.

### Game items

#### 05-darkwater-cove-gyro-turbine — can the left path be reached after the caves (T-COVE-RETURN)
- **Question**: after Sprocket, the grind rail returns to the beach (S001 L656-657). Can the left path's mod spot be walked to again?
- **Tried**: S001, S002, S003, W33-W35 (none says). Lua this pass: `ti_checkpoints.lua`, `treasure_island.lua`, `main.lua`, `vc2_gameplay.lua`, `vc2_scene_exit.lua`. Setting `completed_treasure_island` only warps the hero to the caves' exit, shows the elevator and hides Talwyn; no path is obviated, the beach door re-opens from its save flag, and the hub checkpoint and puzzle scripts run unconditionally. Nothing in the scripts blocks a return.
- **Untried**: none except play: whether the level geometry (one-way drops on the left path) lets you back can't be read from scripts or moby positions. The route takes the mod on the way, so this only affects the recovery note. To be confirmed while playing.

#### 06-lythoin-caves-zero-kelvin — walking back in the Lythoin Caves (T-LYTHOIN-BACK)
- **Question**: can the player walk back from the Sprocket bridge to the Zero-Kelvin ledge?
- **Tried**: S001, S002, S003 (silent). Lua `vc2_gameplay.lua` this pass: the door-close calls are commented out, the first bolt crank stays complete on reload, checkpoints only set respawn points; no script blocks backtracking.
- **Untried**: none except play (geometry). Route takes each mod on the way. To be confirmed while playing.

#### T-CONVICT — does the Convict code still grant Jailbird (research only, not in coverage)
- **Question**: does the Tools of Destruction button sequence still give the Jailbird skin?
- **Tried**: EBOOT: the sequence is registered at boot; no direct caller, trampoline or TOC load leads to the grant (`confirm-code.md` §5). This pass: the skin-grant helper 0x1382a8 is referenced only from its function descriptor (0x810fc0), and nothing references that descriptor.
- **Untried**: none except entering the code in play. Not route-relevant.

## Resolved

- **`00-setup-saves`, `07-finale-backup-save` — second save slot (T-MANUAL-SAVE)**: the EBOOT imports `cellSaveDataListSave2` and `cellSaveDataListAutoSave` (NIDs 2de0d663, 4dd03a4e in the import table), so a hand save opens the system save list, and the core text bank's "Create a new saved game." is its new-save entry. Autosaves go to the slot last saved or loaded (`confirm-code.md` #7). Same engine and wording as Tools of Destruction, whose guide uses it. Both verify flags removed; the folder copy stays as optional extra safety. High.
- **`00-setup-saves` — where the game autosaves (T-AUTOSAVE)**: from the 87 Lua `request_auto_save` lines: the new game after the difficulty choice and the opening cinematic; arriving in Darkwater Cove and the finale barge; Talwyn's first gate in Morrow Caverns, Darkwater's Tomb and Talwyn's rescue; each turbine, the beacon and Pete's arrival on Hoolefar; the battle's start and first duel; each riddle stage, the start and end of Fight like a Pirate!, the Sprocket trigger and the caves' exit; each Slag power level; the VersaBolt, the map decoding and the Cove's Alpha purchase. **The Alpha purchases on Hoolefar and on the barge do not autosave** (scripts read in full); text fixed in `00-setup-saves`, `07-finale-barge` and handbook 02. The ~20 engine-side request sites stay unnamed; they can only add autosaves to the current slot, and every retry in the guide names a hand save. Medium-high.
- **`07-finale-alpha-mod` — Transfluxor without the Alpha (T-ALPHA-MOD)**: it installs. The 0x74C class's collect handler (0x239020, in the class vtable at 0x81a788 beside its spawn code at 0x238fa8) checks only that the hero touched it, then sets the mod bits on the weapon record for the pvar's weapon id (hero +0x1ac4 + id×20, via 0x34e508) with no ownership check. Buying a weapon (0x34f348) sets its owned byte and leaves the mod bits. Without the Alpha the mod does nothing, and the Alpha can't be bought after the barge. Verify removed; steps and handbook 05 updated. Medium-high (the vtable slot's caller was not traced).
- **`06-lythoin-caves-alpha` — affording the Alpha on Hard (T-BOLTS)**: designer bolt pools before the barge total 127,500 (D§7) against 72,500 needed, bolts are not scaled by Hard (`confirm-code.md` #1), and S001, played on Hard, held 50,000 at the treasure room after paying 22,500 (S001 L601). S003's "not until after the Cove" (L445-447) is not a full-clear count. Verify removed; the step keeps its count and the barge fallback. Medium-high.
- **`01-prologue-first-ship` — loaned weapon levels (T-PROLOGUE-XP)**: they carry over. `hero_take_weapon` (0x1b5e80 → 0x34f2d0) zeroes ammo and clears the owned byte only; `hero_give_weapon` (0x1b6028 → 0x34f348) re-levels from the stored XP, and its XP argument defaults to −1 (keep) (wrapper 0x1ef7f4). The story's returns omit that argument (`viper_caverns/main.lua` L902-904, `scene_battle_mayor.lua` L77-81, `treasure_island.lua` L84-88). Agrees with W31 L14. Verify removed; handbook 04 updated. High.
- **T-TI-CRATES — which Cove crate holds which mod**: by `mobys.json` positions against named neighbours: `powerup_crate1` (instance 200) is 53 units from `organ_pirate` among the left path's catapult pads → Gyro-Turbine; `powerup_crate` (147) is 41 from `vc2_entrance_viper1` → Zero-Kelvin Laser Diode; `powerup_crate` (517) is 16 from `wrench_spring_pad`, 28 from `vc2_hothead_gratedoor`, 56 from `vc2_boltplatform2_boltcrank` → Dual Target Detectors. Matches the walkthrough locations and the steps. Medium-high.
- **T-WEAPON-XP**: per kill, the same XP value as the hero, not scaled by Hard; levels stop at 5 (`confirm-code.md` #1, #3; high).
- **T-DIFF**: Hard = Ratchet's weapon damage ×0.5, damage taken ×2, health pickups ×0.5, ammo per crate ×2, pickups per crate ×0.5; bolts and XP unscaled; open from the start, no lockout on changing (`confirm-code.md` #1; high, ungated medium-high, crate-count target medium).
- **T-HEROCAP**: level 11 (15,000 XP, 20 HP) is the cap (`confirm-code.md` #3; high).
- **T-POSTGAME**: `complete_game()` only raises a completion counter and autosaves; no Challenge Mode; a post-finale save replays the ending on every load (`confirm-code.md` #2; high).
- **No skill points, gold bolts, Challenge Mode or trophies**: D01 (`data.md` §8-§9, no `TROPDIR`), S002 L448-458, W01 L38, W10 L4.
- **Concussion Detonators' weapon**: Fusion Grenade (D§5 text and `mods.csv`; S002 L349-352; S003 L262-270). S001's Swarmers claim is an error (`stages.md` F1).
- **Lythoin boss**: Sprocket, Shingle Pirate class, 400 HP; talk options cosmetic (Lua `vc2_scene_shingle.lua`; S003 L395-397; W35).
- **Talwyn Rescued!**: optional mission entry set by killing her Pythor; changes only her presence in the battle (Lua viper_caverns/main.lua L1090-1103, missions.lua; W31 L18).
- **Alpha sale points**: Hoolefar after the map, Cove (arrival and after Sprocket), finale barge (Lua per level; S001, S002, W36 L14).
- **Organ and brew answers**: read from `scene_organ_pirate.lua` L101-164 and `scene_drink_pirate.lua` L218-228; they match the steps (the brew's third tank is "purple" internally, green on screen per S001 and S002).
