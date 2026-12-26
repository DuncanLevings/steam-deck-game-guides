# Phase notes — 00-setup

Research pass 2026-12-25 (Stage 4, batch 00–06). Library and game data only; no web lookups.

## Stub audit
Stub planned ROM check, install, lockdown, reset button, reset and exit, app switching, new file. Added two mod-only build steps (Reborn, DE) and a keyboard lockdown step (owner's GBA wording in `games/gba/fire-emblem-sacred-stones/phases/00-setup.md`).

## Evidence per step
- rom-check: USA rev 0 SHA-1 `b4bd50e4…7130` (mods.md, data.md).
- install, save-lockdown, keyboard-lockdown, reset-button, reset-and-exit: device-compat.md (RetroArch on Steam + mGBA core, L3 menu, R3 Reset Content, R4 unbound, Close Content to quit, 10 s autosave interval, EEPROM 8 KB `.srm`). Soft reset is exactly A+B+Select+Start; no other combo in this game (device-compat, decomp).
- build-reborn: MOD-070–072 (Patcher64+ `reborn.bps` v1.1 and `Downgrade/us_rev0_to_eu_rev0.bps`; Europe intermediate SHA-1 `cff199b3…6fb7`; result `adcd3e1a…edd2`); MOD-025 (leave the tool's extra options off). RetroArch soft patching cannot chain two patches on a converted base.
- patch-definitive-edition: MOD-060 (soft patch with a same-named .ips), MOD-080–081 (USA 1.4 IPS, result SHA-1 `5de00d88…a743`), MOD-031 (IPS has no source check).
- reset-and-exit DE variant: MOD-082 (pause-screen RESET saves first).
- app-switching: guide-authoring.md R4 template; verify text copied from the Sacred Stones pattern (Deck check covered Disgaea 5 only).
- new-file: vanilla has no difficulty (difficulty.md). Reborn → MOD-090 (below). DE → MOD-082 (Hero on the Options screen; changeable on file select).

## Reborn difficulty finding (MOD-090)
Chosen in game, per file: highlight a saved file, **R** opens Options, **L** cycles Earth → Fire → Water → Wind (fourth icon, blinking), **A** and confirm the save. A new file is saved right after naming, so it can be set before the first start. The Patcher64+ damage options do not apply when Reborn is ticked. The "Wind resets options" bug is real: `CheckHeaderValid` uses `>= 3` while Wind is 3, so the global save header (file cursor, language, header copy of options) can revert to defaults after a reset. Per-file data, including the Wind setting, is never touched. Owner rule "Wind if it checks out" → **Wind**. The step mentions the harmless cursor/language jump so the player isn't alarmed.

## Decisions
- ROM names `Minish Cap.gba`, `Minish Cap Reborn.gba`, `Minish Cap DE.gba` match the owner's D: drive files; each keeps its own `.srm`.
- Setup est stays 30m for vanilla (mod build steps add 5–10m only with a toggle on).

## Coverage mapping
None (setup phase).

## To confirm
- **Question:** Does R4 switching work with RetroArch running the mGBA core (Gaming Mode pause, Desktop Mode behaviour), and does the game survive sleep/wake? (step `00-setup-app-switching`)
  - **Tried:** guide-authoring.md Deck check (Disgaea 5 Complete, 2026-12-17); device-compat.md.
  - **Untried:** a run on the Deck with RetroArch.
  - **Blocked:** needs the hardware; owner check while playing.
