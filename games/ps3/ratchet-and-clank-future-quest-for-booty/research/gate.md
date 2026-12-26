# Research gate — Ratchet & Clank Future: Quest for Booty (PS3, Europe BCES00301, RPCS3)

Status: **ready for the owner (2026-12-25)**. Stage 3 waits for approval and the answers under "For the owner".

- [x] **Core sources in the manifest** (`source-manifest.md`): D01 disc (decrypted with the owner's key), D02 executable, walkthroughs S001 and S002 and weapon guide S003 (all read in full), RG01-RG07, W01-W50, P04-P06 device pastes. Gaps explicit: several Ratchet Galaxy and Fandom pages not or only partly reviewed; P05 page 2 not pasted.
- [x] **data.md:** owner's disc (VERSION 01.01, APP_VER 01.00). Config CSVs, level scripts, object placements and text decoded and validated (§11); the decrypted EBOOT read (§12, `confirm-code.md`).
- [x] **Stages** (`stages.md`): prologue, Hoolefar, Morrow Caverns, island battle, Darkwater Cove and Lythoin Caves, finale, from game data cross-checked against S001 and S002; conflicts noted there.
- [x] **Systems** (`systems.md`): every system with unlock, caps and use; handbook outline.
- [x] **Recruitables / classes:** not applicable (only Talwyn's optional rescue, in coverage).
- [x] **Coverage** (`../coverage.json`): 22 items (6 weapons at level 5, Alpha Disruptor, 7 weapon mods, hero level 11, Talwyn Rescued!, 6 story parts), each with a known method and pass (`stages.md`, `missables.md`). Step ids are filled in Stage 3 onwards.
- [x] **Missables** (`missables.md`): deadlines from game scripts and walkthroughs. Open: whether the Cove hub or earlier Lythoin areas can be revisited (T-COVE-RETURN, T-LYTHOIN-BACK); the route takes those mods on the way.
- [x] **Builds:** not applicable.
- [x] **Rates** (`rates.md`): planning budgets, labelled, with assumptions; no source times anything. No bolt or hero farm. Weapon XP equals hero XP per kill, so the Lythoin floating-head farm (1 XP a head) is only a small top-up; levelling depends on giving the high-XP kills to the right weapon.
- [x] **Post-game** (`endgame.md`): there is none. A finished save replays the ending; all targets must be met before the last fight ends.
- [x] **Mods:** no game mods. RPCS3 patches only, so no changelogs apply; the owner picks below.
- [x] **Exploit policy** (`rates.md`): farms used are intended behaviour; the Infinite Ammo patch is a cheat and excluded.
- [x] **Device** (`device-compat.md`): RPCS3 status Ingame; no Deck frame rate or settings recipe found; `00-setup` planned there. Unverified until run on the Deck. (`game.json` says "playable" and lists a frame-rate mod; settle both in Stage 3.)
- [x] **Relay requests:** none. Paste requests P01-P06 answered (`relay/requests.md`).
- [x] **Source registry:** updated (Ratchet Galaxy, Fandom access, RPCS3 APIs, GameFAQs and Neoseeker blocks).

## Open gaps

All in `to-confirm.md`:

- T-MANUAL-SAVE: a backup slot before the finale (route-relevant).
- T-AUTOSAVE: which events autosave.
- T-COVE-RETURN, T-LYTHOIN-BACK, T-ALPHA-MOD: backtracking and the Alpha mod without the Alpha.
- T-BOLTS, T-PROLOGUE-XP: play-only planning questions.
- T-TI-CRATES: which Cove crate holds which mod (research only).
- T-CONVICT: whether the button code still grants Jailbird (outside coverage).
- Device items (`device-compat.md`): frame rate, tilt steering, gyro, pause and resume, save timing.

## For the owner

**(a) RPCS3 patches** (`device-compat.md`; pick any or none):

- **Unlock FPS**: raises the cap above 60. Little use on the Deck; one crash report ties to it.
- **1280x704 Resolution**: sharper than the native 960x704, with more GPU load.
- **Infinite Ammo**: a cheat; excluded by policy.

**(b) Max difficulty = Hard**, chosen at new game and never lowered. Ratchet's weapon damage ×0.5, damage taken ×2, health pickups ×0.5, ammo per crate ×2 (and fewer pickups per crate). Bolts and XP unscaled (`confirm-code.md` #1).

**(c) Scope:** no skill points can be earned, no gold bolts can be obtained and there is no Challenge Mode, so 100% = the 22 coverage items. Cheats and gold-bolt skins stay locked. The Captain Ratchet skin that a finished save unlocks in A Crack in Time is out of scope.

**(d) Accept the open gaps above**, including P05 page 2 (optional) and the items only play can answer.
