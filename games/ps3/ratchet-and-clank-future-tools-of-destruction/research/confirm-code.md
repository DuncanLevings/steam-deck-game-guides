# Confirm pass from code — Ratchet & Clank Future: Tools of Destruction (PS3), USA BCUS98127 v02.00

2026-12-25. This pass reads the game's decrypted executable (`EBOOT.elf`, decrypted by the owner with RPCS3; hash and tools in `data.md` § EBOOT) for the open items in `to-confirm.md`. Addresses are virtual addresses in that ELF (big-endian PPU, 32-bit pointers). Only names and numbers appear here; no code or game text is copied.

How the code is reached: the Lua binding table (name → function descriptor, ~0x889xxx, 1,443 bindings across the three TOC regions) and the Lua constant tables ({name, value}, 2,098 constants, text tags → text indexes) give named entry points. Game state is a block at 0x101efb20 (the hero's state pointer at hero + 0x1a68 points to it). Challenge Mode is the "replay" count at state + 0x906ec (getter 0x2d1860), 0 in the story.

| # | Item | Result | Confidence |
|---|---|---|---|
| 1 | Starting Challenge Mode and the save | **No new save and no prompt.** Choosing CM rebuilds the game in place and loads Kerwan. Autosaves go to the **current slot** (the one last saved or loaded), so CM writes over the finished story if that was the last save. The "create a CM save" text is never used by the code. | high (no save call on either end-screen path; autosave target), medium-high (that the Kerwan arrival autosave fires straight away) |
| 2 | Arena prizes in CM | Win counters are **cleared** when CM starts, so each first CM win pays the **full first-win prize ×100**. Tiers: 1st win P, 2nd floor((0.33P+25)/50)×50, 3rd+ floor((0.10P+25)/50)×50; item challenges pay bolts one win later; ×100 in CM. Not multiplied by the bolt multiplier. | high |
| 3 | Bolt multiplier | Step from ×m to ×m+1 takes **2m kills** (each experience-giving kill adds half a step's progress at ×1; progress resets to m at each step); **cap ×20**; 380 kills ×1→×20. **Reset to ×1 when health drops** (any loss). Steps only on kills that grant experience. Read by the shared bolt-drop routine. | high (step, cap, reset), medium (which drops use it: the shared drop routine; individual callers not mapped) |
| 4 | O2 Mask | Object id 9. Granted only by the hero setup code, together with the Heli-Pack, Thruster-Pack, Hydro-Pack, Grind Boots and Gravity Boots: **owned from the start**. No other code or script grants id 9. | medium-high (the setup block's gating flag was not identified) |
| 5 | Convict Ratchet code | A 9-press single-button sequence registered with the pad manager; the grant is applied in the per-frame update, which runs this check **while the game is paused** (time scale 0). Sequence values match the published code. | high (sequence, single presses), medium-high (works paused); unpaused not traced |
| 6 | Skins, cheats, skill points, RYNO 5 | Skin costs, the 60-entry skill point table (750 points) and the 14 cheat thresholds all **match coverage exactly**. RYNO level-5 name: not settled. | high (tables), open (RYNO name) |
| 7 | Other open items | T-DIFF: the rating is **frozen in CM** (all updates return early), but its value is a runtime record, not a constant. Penguin swarm persistence, Reepor loop: not answerable from the executable in this pass. | medium (T-DIFF frozen) |

## 1. Challenge Mode start and the save

- End-of-game menu state machine 0x3cf378 (jump table 0x3cf3dc). The two-choice dialog (0x3cf6a8–0x3cf878) uses text indexes 843 (choose CM), 844 (choose time warp) and 318 (CM description).
- Choice 0 → 0x3ced40: rebuilds the live state from the end-of-game snapshot, partial reset through 0x35e110 / 0x35d9a0, replay count = min(replay + 1, 1000) at 0x3cf0e8–0x3cf124, copies state + 0x906f0, then loads level 0 (Kerwan) through 0x2d16a0(0, 0, 1). Choice 1 → 0x3cf1b8: restores the snapshot and loads level 18 (Fastoon, final fight). **Neither path calls the save manager.**
- Text 319 (create-CM-save line): no instruction loads 319 as an immediate and no data word refers to it. Unused.
- Save manager dispatcher 0x694a70. Type 1 (list save UI, thread 0x6957a0) is only requested from the Lua `request_save_interface` path (0x24e78), i.e. the pause menu. Type 4 (autosave, thread 0x6955c8, cellSaveData list-autosave import at 0x839d8c) runs only when the current slot (manager + 0xec) is set; its fixed callback 0x6958c8 writes into that slot, or makes a new numbered slot if none is set.
- Current slot + 0xec is set by a manual save (0x695870), a load (0x6c7970) or an auto-created slot (0x6959c8), and cleared only at save-manager init (0x694d28, from 0x35e2d0). About 20 type-4 call sites, among them planet arrival (0x2d166c).
- Route consequence: the story save made in 18-tachyon-story-save becomes current, so CM would overwrite it. The step now makes a second new save straight after (the working slot), which then receives every autosave.
- Not read: the exact timing of the first CM autosave (only that the arrival path issues one).

## 2. Arena prizes

- Reward function 0x2ceab0 (Lua `get_challenge_bolt_reward`, 0x261e0). Challenge records at 0x101b9ee8 + 0x11770 + 52 × ch: prize P at +0x18, item-prize field at +0x1c. Win count n from state + 0x56d8 + 4 × ch (getter 0x279b8).
- If the item field is set, n − 1 (clamped at 0). n = 0 → P; n = 1 → floor((0.33P + 25) / 50) × 50; n ≥ 2 → floor((0.10P + 25) / 50) × 50; then ×100 when the replay count is non-zero. Paid in `set_challenge_success` 0x27a9c8 before the counter increments (0x27aacc / 0x27ab4c); the item is given only if not owned (0x466b70 / 0x252b08). The multiplier getter is not called.
- CM start (item 1 path) runs 0x35d9a0 on state + 0x5528, zeroing 23 words at + 0x1b0 = state + 0x56d8: **all 23 win counters**. The CM build copies only the blocks at 0..0x484, 0x5754, 0x577c, 0x637e and 0x737e from the live state, none of which holds the counters.
- Checks against sources: Crushto 5,000 → 1,650; Zorthan 6,000 → 2,000; 15,000 → 4,950 → 1,500; Zorthan's Revenge 13,000 → 4,300 → 1,300. All match W06 / S002.
- Not settled: the handbook's story figure for Noobius Maximus (1,000 then 300) doesn't fit the formula (it gives 350 for a 1,000 prize); `arena.csv` has no row priced 1,000 and the runtime record wasn't read. Left as sourced.

## 3. Bolt multiplier

- Multiplier float at state + 0x428 (via hero + 0x1a68); hero + 0x1784 current health, + 0x21c4 last seen health, + 0x21c8 step progress.
- Getter 0x1e2568 (CM only): if last health > current health → multiplier = 1.0 and progress = 1.0; then last = current. Any health loss resets.
- Step 0x1e25f0 (CM only): progress −= 0.5; when it falls below 0.01, multiplier = clamp(m + 1, 1, 20) and progress = the new m. So ×m → ×m+1 takes 2m steps; ×1 → ×20 takes 380.
- Only caller 0x1e5e0c: the hero's message loop. Type-106 and type-107 messages both add their value to hero experience (0x23e338 → 0x23e090, which adds to state + 0x418 and checks the level table at 0x101b9ee8); only type 107 with a positive value calls the step. So **one step per experience-giving kill**; crates and objects don't step it.
- Hero respawn/setup (0x1e36b0–0x1e36c4) resyncs last health and progress.
- Consumers of the getter: 0x2d073c inside the shared bolt-drop routine 0x2d0058 (17 call sites), 0x246d1c (display), 0x253f80 (helper returning ×1 outside CM). Which drop sources use the routine wasn't mapped site by site; sources already settle the list (S002, S004).

## 4. O2 Mask

- Lua constants (registration 0x298d40–0x298e08, values loaded from the TOC): OBJ_HELI_PACK 0 … OBJ_BOX_BASHER 7, OBJ_ARMOR_MAGNETIZER 8, **OBJ_O2_MASK 9**, OBJ_QWARK_INFO_BOT 10, through OBJ_TYPE_COUNT 23.
- Object counts at state + 0x300 + 4 × id (has-object 0x26f40; set 0x23d970; add 0x23d870).
- Hero setup 0x1e36dc–0x1e3778 sets ids 0, 1, 2, 3, 4 and 9 to 1 (Heli, Thruster, Hydro, Grind Boots, Gravity Boots, O2 Mask) when state byte + 0x24 is set. Fixed-id grants elsewhere: Charge Boots (id 5) at 0x30475c, souls (id 16) at 0x307624. Generic paths (Lua give, pickups) take the id as data; no level script passes id 9 (earlier research).
- Not identified: what sets state byte + 0x24 (likely the new-game setup). The step keeps its inventory check.

## 5. Convict Ratchet code

- Code object 0x101e7ae0; setup 0x274b88 (called from game init 0x39921c) copies a 9-entry button table from 0x100610c4 and registers it with the pad manager (0x10724c1c, up to 8 listeners at + 0x194, fed by the press handler 0x664e70 only for single-button presses).
- Grant 0x274af0: when the sequence-complete flag (+ 0x18) is set, writes skin 7 (Jailbird) as owned and selected (state + 0x478 / + 0x480), prints a confirmation and clears the flag. Called from the per-frame update 0x48bcf8 at 0x48bed0, on the path taken when flag bit 0x1 is set and 0x4 clear; the caller 0x48c768 sets 0x1b when the game's time scale is 0 (paused), so the grant runs while paused.
- Button values (8, 2, 8, 2, 0x1000, 0x1000, 1, 0x4000, 0x1000) repeat the published pattern exactly (Square, Circle, Square, Circle, Up, Up, Triangle, Down, Up).
- Not traced: the unpaused flag value from the outer loop (0x48d0b0).

## 6. Skins, cheats, skill points, RYNO

- Skins 0x840b00 (16-byte records: cost, name, description, enum; getter 0x1f0d60): Dan Johnson 6, Snowman 3, Cragmite 6, Rusty Pete 6, Cronk 4, Zephyr 4, Jailbird 0 (special case in `is_skin_available` 0x24b38), Mustachio 3. Purchase 0x27aa0 takes gold bolts from state + 0x424.
- Skill points 0x10026654 (16-byte records: value, name, description, level; count loop 60 at 0x255b8): 60 entries, 750 points; 10 each except No Up Yours 40, Roflcopter 20, Golden Children 40, Everybody Dance Now 40, Global Thermonuclear War 20, Even Better the Second Time 40, The Hardest of Core 20. Same order and values as `coverage.json`.
- Cheats 0x10026384 (48-byte records; value getter 0x35ca20): thresholds 25, 50, 75, 100, 150, 200, 250, 300, 350, 400, 450, 500, 600, 750, in coverage order. Entry 5 is skipped when the language setting (0x100d6478) isn't 1.
- RYNO level 5: tags for both names exist (the 4-Ever set has name, caps, description and an Omega variant; the IV X set only name and caps). No table or immediate links either to weapon level 5 (weapon names come from the level data, not the executable). Open.

## 7. Other items

- T-DIFF: rating updates return early in CM (0x2ce328 / 0x2ce350, 0x2ce620 / 0x2ce640); the time factor uses table 0x10026194 index 0 (1.0) in CM (0x2cea00 / 0x2cea24); CM init (0x2ce0d0 → 0x2ce24c) takes the rating from a runtime record (0x101f8264 + 0x10), reset to 1.0 by 0x2cdd48. Frozen, value not a constant.
- T-PENGUIN (swarm instances after Sargasso), Reepor loop: moby death persistence wasn't found from named anchors; not answered.
