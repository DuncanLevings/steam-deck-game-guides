---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Install a current RPCS3, add your disc image and update 01.20, set the per-game config, keep R4 for this guide, lock out save states, and start a new game on Hard."
est: 50m
---

RPCS3 reads the encrypted disc image when its key file sits beside it, and the first boot compiles the game. Every emulator shortcut that could undo an outcome is removed before you start.

<!-- Planned steps:
- Install RPCS3 (AppImage or EmuDeck), a build dated after 2026-10-02 (prep/required)
  id: 00-setup-install
  note: series freeze fix
- Install the PS3 system software (File, Install Firmware) (prep/required)
  id: 00-setup-firmware
- Add the disc image with its key, install update 01.20, check BCUS98124 shows 01.20, let the modules compile (prep/required)
  id: 00-setup-add-disc
  note: no patches
- Custom per-game config: Vulkan, LLVM, frame limit 60, Read Color Buffers on, anti-aliasing Auto, resolution scale 100% (prep/required)
  id: 00-setup-config
  note: fallbacks for freezes; frame rate verify
- Pads: SDL, player 1; clear the PS button mapping; leave R4 unbound (prep/required)
  id: 00-setup-pads
- Remove the save-state routes: clear every savestate and frame-limit shortcut, keep the savestates folder empty (prep/required)
  id: 00-setup-lockdown
- Background input off, pause on focus loss on; add RPCS3 with the game to Steam (prep/required)
  id: 00-setup-focus
- Bring this guide up with R4 (prep/required)
  id: 00-setup-app-switching
  note: step id 00-setup-app-switching
- Learn how the game saves: save points, autosave into the current slot, a backup slot before big fights (prep/required)
  id: 00-setup-saves
  note: autosave overwrite behaviour
- Learn the retry and reset routine (RPCS3 Restart, then load) and the clean exit (prep/required)
  id: 00-setup-reset
  note: crashes reported: save often
- Start a new game on Hard; never lower the difficulty (prep/required)
  id: 00-setup-new-game
  note: difficulty trophies
-->
