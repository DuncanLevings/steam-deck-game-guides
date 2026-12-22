---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install RetroArch with the Snes9x core, lock out save states and rewind, bind the reset to R3 and learn how the game saves."
est: 45m
---

Set up the emulator once so the only way back from a mistake is the game's own save. Everything here is done before the first boot of the game.

<!-- Stage 3 stub: planned steps (title — planned id · kind / priority · coverage · notes). Steps are written in Stage 4.
- Check the ROM is the clean US release — `00-setup-rom-check` · prep / required · — · SHA-1 6D4F10A8…2973 (data.md D01); never download a ROM; headerless 1 MB
- Install RetroArch and the Snes9x core — `00-setup-install` · prep / required · — · Steam RetroArch + free "RetroArch - Snes9x" DLC (SD-ALTTP-01, 02); ROM in the home folder (FE:SD-13); leave Snes9x speed hacks at defaults
- Set up the patched copy — `00-setup-patch-rom` · prep / required, when mod · — · Redux: repo-current `Link to the Past Redux.bps` beside a separately named ROM copy (soft patch, SD-ALTTP-04); separate .srm per name; no optional IPS add-ons, no MSU-1 or FMV patch, never stack Retranslation; check it boots to the Redux title
- Put the menu on L3 — `00-setup-menu-button` · prep / required · — · Linux has no default menu combo (FE:SD-02, 03); no combo on Start+Select
- Lock out save states, rewind and run-ahead — `00-setup-save-lockdown` · prep / required · — · unbind state save/load/slot and rewind, rewind off, auto save/load state off, hide the menu entries (SD-ALTTP-17)
- Clear the keyboard keys for save states — `00-setup-keyboard-lockdown` · prep / required · — · `retroarch.cfg` edits with RetroArch closed: input_save_state, input_load_state, slot ±, input_rewind = "nul" (FE:SD-09)
- Bind Reset Content to R3 — `00-setup-reset-button` · prep / required · — · the game has no soft-reset combo (DA-022); R3 is the one reset (SD-ALTTP-16); R4 never bound
- Learn saving, the reset and the clean exit — `00-setup-reset-and-exit` · prep / required · — · Select → Save and Quit is the only manual save; Game Over → Save and Continue; plain Continue does not save (DA-020); Reset Content then load the file; exit via Close Content then Quit, never Exit Game (FE:SD-11); wait 10 s after saving before sleep
- Plan the three save slots — `00-setup-save-slots` · info / recommended · — · slot 1 = the 100% file; slot 2 = in-game Copy of the file before Ganon (MI-021, completion overwrites the slot); slot 3 = the optional bottle-free file (phase 34)
- Bring this guide up with R4 — `00-setup-app-switching` · prep / recommended · — · guide-authoring R4 wording; bring it up standing still, not mid-fight or mid-transition (SD-ALTTP-18); verify: RetroArch R4 switching and sleep/wake not yet checked on the Deck
-->
