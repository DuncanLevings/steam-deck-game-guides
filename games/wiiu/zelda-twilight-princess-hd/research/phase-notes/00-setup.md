# Phase notes — 00-setup

Research pass 2026-12-26 (batch 00–07). Library only.

- Model: WWHD `phases/00-setup.md` (same Deck, Cemu 2.6, owner rules); step ids follow its pattern, `00-setup-app-switching` kept for R4.
- Evidence: device-compat.md DC-001/003 (file size, SHA-256 from `source-notes/decoded/wua.sha256`, v81 already in the file), DC-010..018 (Perfect rating, no Deck report, Vulkan over OpenGL DC-014, 1.x picture faults DC-012), graphic-pack table (Remove HUD, Mega Cheats, Disable Mirroring off; Performance Resolution 1280x720 fallback), DC-045 (single screen, L4 swap), DC-050/055 (GamePad, Deck-Gamepad-Gyro, layout), DC-060..066 (Collection screen Save Game, Retry vs Return to Title, no soft reset, L5 quit, `1019e500`, save-creation report), DC-070 (no save states in Cemu), DC-080/081 (freeze, right stick after wake), DF-001/DC-061 (Hero Mode at creation only, after names). Mod step: mods.md MOD-004/005/010/011/012/020.
- Decisions: gyro via Steam Input to the right stick (gate answer), so in-game **Motion Controls left off** (the stub said "turn on"; with no DSU the game gets no motion data, and the right stick aims per handbook 02). Shortcut and layout kept as two steps (one outcome each). One on-device step gathers checklist items 1–6; item 7 (MOD-020) is inside the mod-only step. Hero file step carries `missable=` (MI-001).
- Practice file uses Normal mode so the real file is the only Hero one; delete option named generically ("delete the practice file from the file screen").

## Coverage mapping

None (setup).

## To confirm

All covered by step `verify` text (shortcut/speed, Steam layout and gyro, touch on GamePad picture, R4 with Cemu, on-device checks, mod step). Entry for to-confirm.md:

- **Question:** Does Cemu 2.6 run TPHD v81 at steady 30 fps on the Deck, with counters, mini-map and slingshot/bow reticle drawn, gyro-to-right-stick aiming, taps as GamePad touch, and R4 freeze/resume plus sleep/wake? **Tried:** device-compat sources (no Deck report for 2.x). **Untried:** on device. **Blocked:** needs the owner's Deck.
