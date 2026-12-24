# Phase notes — 00-setup

Research pass 2026-12-24, from the library (device-compat.md, mods.md, data.md). Models: LA and ALttP 00-setup.

- Runtime and file: DC-001..003 (Azahar 2127.1.1 AppImage, size and SHA-256), DC-010/011 (`.3ds` NoCrypto runs as is; `.cia` refused), DATA-002 (zip name, `.3ds` SHA-256 `6510135a...`, CRC32 `2ac8aa30`).
- Controls: DC-042 (EmuDeck pad profile used as the model: L/R on L2/R2, ZL/ZR on L1/R1; A on SDL button 1 = Deck B position), qt-config default buttons are keyboard (S112 `default_buttons`), so a manual install must map the pad. New 3DS mode DC-009/MOD-031. Motion option DC-024.
- Layout: DC-030/031 (vanilla Large Screen, proportion 2, bottom right), DC-032 (mod: Single Screen), DC-062 (fullscreen hides the menu bar).
- Back buttons: DC-043 plan (L4 F9 swap, L5 long press F6 restart, R4 free). **Deviation:** R5 = Ctrl+Q (Azahar exit, DC-040/054; asks to confirm by default) instead of "nothing", because fullscreen hides the File menu and the clean exit needs a button in Gaming Mode.
- Lockdown: DC-060..063 hotkey names; EmuDeck template chords (DC-041) replaced by the plain Gamepad template.
- Reset/save: DC-050 (A+B+X+Y at boot erases saves), DC-051 (Restart, no confirmation), DC-052 (Start > Save; reload points), MI-034, DC-055 (wait for the save, then quit from the menu).
- Pause in background: DC-071/073. R4 step follows guide-authoring.md wording.
- Mod: MOD-001 (2.5.1 Single Screen Mods zip, size, hash), MOD-011 (ROM patch won't apply), MOD-012/013 (Rev 0 should work; Rev 1 CIA fallback), MOD-020..024 (install path, textures conflict resolved as "follow the zip"), MOD-030 (movement options at defaults), MOD-041 (name entry may need the swap).
- On-device checks (device-compat list 1-8) placed as: 1 → `00-setup-gaming-mode-check`; 2 → `00-setup-speed-check`; 3 → Done-when of `00-setup-screen-layout`; 4, 5 → `00-setup-app-switching` item 7; 6 → `00-setup-steam-layout` and `00-setup-lockdown` Done-whens; 7 → `00-setup-reset-and-exit`; 8 → `00-setup-motion-check` (optional).
- Save slots: normal quest slot 1; MQ has its own three (MI-001, DF-032).

## Verify
- `00-setup-gaming-mode-check`: Gaming Mode launch crash risk (DC-006).
- `00-setup-mod-install` (verifyWhen mod): ReFramed 2.5.1 on Rev 0 (MOD-010/012).
- `00-setup-screen-layout`: layout menu paths inferred from setting names (DC-030); readability (DC-031).
- `00-setup-steam-layout`: Steam Input keyboard keys F9/F6/Ctrl+Q to Azahar untested.
- `00-setup-app-switching`: R4 with Azahar, sleep/wake, pause-in-background label (DC-070/071).
- `00-setup-speed-check`: no Deck performance report (DC-008/009).
- `00-setup-motion-check`: Azahar motion on Deck not researched.
