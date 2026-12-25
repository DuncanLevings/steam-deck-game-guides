# Phase notes — 00-setup

Research pass 2026-12-24 (batch a), library only. No web lookups.

- Plan: device-compat.md "Plan for 00-setup" (DC-001 to DC-072 as listed there), the MM3D pack's 00-setup as model (lockdown, reset, R4 text, backup), DATA-001 (size and SHA-256 of the `.wua`, version 0).
- Cemu menu labels checked in the captured Cemu 2.6 source (GeneralSettings2.cpp: "Automatically check for updates", "Async shader compile", "Fullscreen menu bar"; MainWindow.cpp). Cemu 2.6 has no save states or rewind, so the lockdown step only forbids Title Manager save import/export as a rollback, cheats and Picto-Box Fix.
- DC-012 tampered-download window written as "6 to 12 May 2026", without naming the incident source.
- Button naming: the EmuDeck Cemu profile maps by position, so the guide names Wii U buttons (A, B, X, Y, R, ZL, ZR, +) as shown on screen and gives Deck positions once in `00-setup-cemu-settings`. Handbook agent should follow the same convention.
- L4 = Ctrl+Tab (GamePad picture toggle), L5 = long-press Ctrl+Q (quit = the only reset, no in-game reset combo), R4/R5 empty. Desktop Mode: open the pause screen before R4 because Cemu reads background input.
- Mod: MOD (mods.md) for Minimap HD 1.4 archive name/size, graphicPacks location, Remove HUD conflict (DC table), version-0 only.
- Speed fallbacks from DC-028/DC-030; face smudge (OpenGL) from device-compat.
- Hero Mode toggle on the file screen and controller question at every load (systems.md section 1).
- Estimate raised to 70m (sum of steps without the mod steps).

## Verify

- `00-setup-steam-shortcut`: Gaming Mode launch and 30 fps on Cemu 2.6 unmeasured. Tried: device-compat, EmuDeck sources. Untried: the Deck.
- `00-setup-steam-layout`: back-button keyboard chords, Long Press activator and gyro-to-right-stick labels untried with Cemu.
- `00-setup-screen-layout`: touch on the GamePad picture (from Cemu code only).
- `00-setup-app-switching`: R4 freeze/resume with Cemu, sleep/wake, Desktop Mode background input.
- `00-setup-mod-check` (mod only, verifyWhen): mod untested on a Deck.
- `00-setup-speed-check`: no Deck measurement; fallback order inferred (DC-028).
