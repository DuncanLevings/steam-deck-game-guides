---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install LAS Recomp on the Deck, give it your own 1.1.0 game files, lock away the cheat menus, learn the reset, and start a Hero Mode file."
est: 45m
---

Set the runtime up once so the only way back from a mistake is the game's own save. Everything here happens before the real file is created.

<!-- Stage 3 stub: planned steps (title — planned id · kind / priority · coverage · notes). Steps are written in Stage 4.
- Check what you need first — `00-setup-requirements` · info / required · — · your own dump of the game with update 1.1.0 merged (never download one); about 12 GB free; Deck is a supported target (DC-014, DC-015)
- Install LAS Recomp v0.6.4 as a Steam shortcut — `00-setup-install` · prep / required · — · pinned `LAS.Recomp-v0.6.4-linux-x86_64.AppImage`, check its sha256 (DC-010); add as a non-Steam game; launch options `APPIMAGE_EXTRACT_AND_RUN=1 %command%` (DC-012); no nightly builds (DC-011)
- Turn the update check off — `00-setup-update-check` · prep / required · — · add `LARECOMP_NO_UPDATE_CHECK=1` to the same launch options so the start screen never offers a newer build (DC-013)
- Give it your 1.1.0 game files — `00-setup-game-files` · prep / required · — · the extracted `exefs` and `romfs` folders with 1.1.0 merged; first launch recompiles locally, wait for it (DC-014); start screen must show 1.1.0, not 1.0.0 (DC-016, DC-003, DC-004)
- Lock away the cheat and editor menus — `00-setup-lockdown` · prep / required · — · menu opens with Home, F1 or View + Menu (DC-050); leave Cheats, Save Editor, Warp, Walk speed, Hookshot anything, Damage taken and One-hit KO at their defaults and never open those tabs (DC-041 to DC-045, owner decision 3); look through every tab once and confirm there is no save-state entry (DC-040)
- Bring this guide up with R4 — `00-setup-app-switching` · prep / recommended · — · guide-authoring wording rules (Game Guides first, then the game; Cancel if Steam asks to quit; R4 shows, R4 returns; never Exit Game); R4 is unbound in LAS Recomp's defaults, check the shortcut's Steam layout (DC-063); leave Pause on focus lost and Allow background inputs off (DC-060); bring it up standing still, not mid-fight or while saving; verify: freeze/resume and sleep/wake not yet tested with this runtime (DC-061, DC-062)
- Learn the reset and the clean exit — `00-setup-reset-and-exit` · prep / required · — · save: Plus → R to the System page → Save (DC-080); reset: Plus → System → Load reloads the last save, LAS menu → Reset Game is the fallback (DC-081, DC-051); never pick a save option after a Game Over; clean exit: save in game, then LAS menu → Quit → Quit (DC-052); never Steam's Exit Game
- Check how a death is counted, on a throwaway file — `00-setup-death-count-check` · info / recommended · — · make a spare file, die once, note the Game Over options, choose not to save, reload, and check the grave-icon death count on the file screen stays 0; then delete the spare file; verify: to-confirm "Game Over labels and the death count" (DC-082)
- Start a new file on Hero Mode — `00-setup-hero-mode-file` · prep / required · — · pick Hero Mode when creating the file; it cannot be changed later (DF-001, DC-083); monster icon on the file and HUD confirms it; LAS Damage taken stays Default (DC-043)
-->
