# Route skeleton — Ratchet & Clank Future: Quest for Booty (PS3, Europe BCES00301 v01.01, RPCS3)

Stage 3, 2026-12-25. **Approved by the owner 2026-12-25.** Setup, then the six story passes in order (one phase each, with Darkwater Cove and the Lythoin Caves split at the treasure room). Run on **Hard**, chosen at New Game; no RPCS3 patches (owner, research gate). There is no level select, no revisit, no Challenge Mode and no post-game, so every item is taken on its pass and the last Slag fight is the deadline for everything. Stubs are in `phases/` and `handbook/`; planned steps sit in each phase's `<!-- Planned steps -->` comment with kind/priority, a planned step id and the coverage ids they close. Generator (private): `source-notes/tools/skeleton/` (`node gen.cjs <pack> [--table|--map]`, copied from Tools of Destruction and extended with planned step ids; writes the phase and handbook stubs and the `game.json` lists, and fails if any non-excluded coverage id is unplaced or placed twice, a phase is over 90m, or "--" appears inside a planned-steps comment). Check: **22/22 ids placed once, 0 excluded.** `coverage.json` `steps` stay empty until Stage 4 writes the steps (the validator rejects ids that don't exist); the planned ids are in the map below. `npm run validate`: 0 errors for this pack; 59 expected warnings (37 empty handbook sections, 22 coverage items not yet mapped to steps).

## Run structure and totals

| Block | Phases | Time |
|---|---|---|
| Setup | 00 | 45m |
| Story, every mod, Talwyn and the Alpha on their efficient visit | 01-07 | 5h10m |
| **Total** | 8 phases | **5h55m** |

Longest phase 75m (02); none over 90m, so Hoolefar stays one phase. Every time is a planning budget from `rates.md` §0 (no source times anything): prologue 20, Hoolefar 75, Morrow 45, battle 40, Cove 50, Lythoin and Sprocket 40 (includes the optional 15m farm), finale 35 + 5 for the backup save and the level check.

## Phases

| Phase | Title | Spoiler title | Est | Coverage ids |
|---|---|---|---|---|
| 00-setup | Setup | Setup | 45m | 0 |
| 01-prologue | Prologue: Fight the Pirates | Story, part 1 | 20m | 1 |
| 02-hoolefar | Hoolefar Island | Story, part 2 | 75m | 1 |
| 03-morrow-caverns | Morrow Caverns | Story, part 3 | 45m | 3 |
| 04-island-battle | Battle for Hoolefar | Story, part 4 | 40m | 3 |
| 05-darkwater-cove | Darkwater Cove | Story, part 5 | 50m | 1 |
| 06-lythoin-caves | Lythoin Caves and Sprocket | Story, part 6 | 40m | 4 |
| 07-finale | Recover the Fulcrum Star | The finale | 40m | 9 |

No later area or boss name appears in a spoiler title.

## Grinds and money

| Item | Where | Optional? |
|---|---|---|
| Six weapons to level 5 (10,651 XP; per kill, same as hero XP, unscaled by Hard) | Newest weapons as mains each pass: Combuster and Grenade on the Morrow escape (03); Tornado and Ravager in the battle's fixed-payout waves (04); Predator and Swarmers from the Cove arrival (05-07). Checked before the last fight (07) | Required. No timed farm is relied on (`rates.md` R2): S001 reached level 5 on all six by Slag 4 without grinding |
| Lythoin floating-head farm | 06, by the last crank, before Sprocket | **Optional**, up to 15m. Grants about 1 weapon XP a head. Done when Predator and Swarmers read level 5 or 15 minutes pass. Skipped: they finish in the finale, whose steps favour them; nothing else changes |
| Hero level 11 (15,000 XP) | Arrives near the end (designer total 14,200 at the boss; finale pirates pay fixed XP). Checked in 07 | Required; no farm (`rates.md` R3) |
| Bolts: 72,500 (VersaBolt 10,000 in 02, map 12,500 in 04, Alpha 50,000) | Smash every crate; the Alpha is bought at the first point it is affordable: 04 only if 50,000 remain after the map, else 06 after Sprocket (bolt check), else the 07 barge | No bolt farm (`rates.md` R1); T-BOLTS |

## Missables and deadlines (`missables.md`)

| Id | Item | Handled in | Deadline in the step |
|---|---|---|---|
| M1 | Talwyn Rescued! | 03 | before the leave prompt; checked at 03-leave |
| M2 | Pyrocidic Precipitation | 03 | same |
| M3, M4 | Concussion Detonators, Voltage Multiplier | 04, on landing | before telling the Smuggler you are ready; checked at 04-leave |
| M5 | Gyro-Turbine | 05, before Angstrom's Tune | T-COVE-RETURN; checked before the treasure room |
| M6 | Zero-Kelvin Laser Diode | 06 | before leaving the first Pythor's area (T-LYTHOIN-BACK) |
| M7 | Dual Target Detectors | 06 | before the bolt crank to Sprocket |
| M8 | Alpha Disruptor | 06 (after Sprocket), fallback 07 barge | barge, before stepping onto Slag's ship |
| M9 | Anti-Matter Transfluxor | 07 | before the catapult; Alpha bought first (T-ALPHA-MOD) |
| M10, M11 | Weapons at 5, hero level 11 | 07 level check | end of the last Slag fight |

**Backup save** (07, on the barge after the Alpha): save into a second slot, then save into slot 1 again so autosaves stay there (`endgame.md`; T-MANUAL-SAVE, fallback: copy the save folder outside the game). A finished save only replays the ending, so this is the only way back. 00 plans the two slots.

## Handbook

| Id | Title | Sections |
|---|---|---|
| 01-links | Links | kept (the undeclared frame-rate patch link removed: no patches) |
| 02-basics | Basics | controls on the Deck; moves and the wrench; Quick Select and the map; saving, retrying and the backup save; Hard; how 100% is counted |
| 03-tether-throws | The kinetic tether and wrench throws | tether; magma rocks; heliogrubs and bats; green skulls |
| 04-weapons | Weapons and levelling | the seven weapons; XP and level 5; which to use when; Tornado steering |
| 05-weapon-mods | Weapon mods | how mods work; the seven mods; deadlines |
| 06-health-ammo-bolts | Health, ammo and bolts | hero levels; health and ammo on Hard; bolts and the Smuggler; affording the Alpha |
| 07-gadgets | Gadgets and getting around | Swingshot; Grind Boots; Gravity Boots; swimming; wall jumps and ledges |
| 08-riddles | Darkwater's riddles | Tune; Brew; Shadow (rules only; answers in steps) |
| 09-bosses | Bosses and big fights | Pythors; Walkers and dock cannons; Sprocket; Slag and the skulls |
| 10-checklist-missables | 100% checklist and deadlines | what counts; not in this game; deadlines; before the finale |

From `systems.md`'s eight-topic outline plus a checklist topic, as in Tools of Destruction.

## Device and 00-setup

From `device-compat.md` → 00-setup plan: RPCS3 AppImage or EmuDeck after the 2026-10-02 freeze fix; firmware from Sony; encrypted ISO with its `.dkey` beside it; BCES00301 v01.01, no game update. Per-game config: Vulkan, LLVM, frame limit 60, MSAA Disabled, Audio Enable Buffering off (the config database's two values), resolution 100%; fallbacks only when seen (SPU Block Size Mega, Driver Wake-Up Delay, caches plus OpenGL once for a Sprocket freeze). Pads on SDL with the PS mapping cleared; R4 unbound. Lockdown: clear Savestate, Savestate 1-4, Open Home Menu and Toggle Framelimit shortcuts and keep `savestates/` empty. Background input off, pause on focus loss on. Steam shortcut. R4 step keeps id `00-setup-app-switching`. Motion: gyro test for the Tornado Launcher, else motion sensor function off. Saves: autosave to the current slot, two-slot plan; reset = RPCS3 Restart or Stop and relaunch, then load; clean exit after the save icon. New game on Hard in slot 1. RPCS3 status Ingame; `game.json` compat stays "playable" (owner gate note), `verified: false`. Mods: none.

## Exclusions

None. All 22 coverage items are placed. Out of scope (no counter in the game): gold bolts, skill points, cheats, skins, Challenge Mode, the Easter eggs (`stages.md` §E).

## Open items, by phase

- 00: PPU hash, frame rate by area, gyro, Tornado with motion off, pause and sleep, shortcut clearing, save timing (device-compat Open); T-AUTOSAVE.
- 01: T-PROLOGUE-XP (not route-critical).
- 05: T-COVE-RETURN (recovery note only). 06: T-LYTHOIN-BACK, T-BOLTS.
- 07: T-MANUAL-SAVE, T-ALPHA-MOD.

## Coverage map

| Coverage id | Phase | Planned step |
|---|---|---|
| `story-prologue` | 01-prologue | `01-prologue-second-ship` |
| `story-hoolefar` | 02-hoolefar | `02-hoolefar-leave` |
| `mission-talwyn-rescued` | 03-morrow-caverns | `03-morrow-caverns-talwyn` |
| `mod-pyrocidic-precipitation` | 03-morrow-caverns | `03-morrow-caverns-combuster-mod` |
| `story-morrow-caverns` | 03-morrow-caverns | `03-morrow-caverns-leave` |
| `mod-concussion-detonators` | 04-island-battle | `04-island-battle-bay-mods` |
| `mod-voltage-multiplier` | 04-island-battle | `04-island-battle-bay-mods` |
| `story-island-battle` | 04-island-battle | `04-island-battle-obsidian-eye` |
| `mod-gyro-turbine` | 05-darkwater-cove | `05-darkwater-cove-gyro-turbine` |
| `mod-zero-kelvin-laser-diode` | 06-lythoin-caves | `06-lythoin-caves-zero-kelvin` |
| `mod-dual-target-detectors` | 06-lythoin-caves | `06-lythoin-caves-dual-target` |
| `story-darkwater-cove` | 06-lythoin-caves | `06-lythoin-caves-sprocket` |
| `wpn-alpha-disruptor` | 06-lythoin-caves | `06-lythoin-caves-alpha` |
| `mod-anti-matter-transfluxor` | 07-finale | `07-finale-alpha-mod` |
| `wpn-combuster` | 07-finale | `07-finale-level-check` |
| `wpn-fusion-grenade` | 07-finale | `07-finale-level-check` |
| `wpn-tornado-launcher` | 07-finale | `07-finale-level-check` |
| `wpn-shock-ravager` | 07-finale | `07-finale-level-check` |
| `wpn-predator-launcher` | 07-finale | `07-finale-level-check` |
| `wpn-nano-swarmers` | 07-finale | `07-finale-level-check` |
| `hero-level-11` | 07-finale | `07-finale-level-check` |
| `story-finale` | 07-finale | `07-finale-slag-4` |
