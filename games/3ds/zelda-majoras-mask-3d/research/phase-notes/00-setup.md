# Phase notes — 00-setup

Research pass 2026-12-24 (batch A), from the library. No web lookups.

- Plan: device-compat.md "Plan for 00-setup" (DC-001, DC-006, DC-010, DC-030, DC-042, DC-050 to DC-054, DC-060, DC-061, DC-070 to DC-072) and the OoT3D pack's finished 00-setup (Azahar hash, control map, Steam layout, lockdown list, app-switching text reused; OoT3D DC references inside device-compat.md).
- Game file: DATA-001 (zip name read from the owner's folder listing; `.3ds` SHA-256 from DATA-001). No update (MOD-005, DC-010).
- Mod: MOD-001 (archive name and size, no hash), MOD-010/011 (`v100/citra` code.bps and exheader.bin only, never code.ips), MOD-012 (boot sound), MOD-013 (Circle Pad Pro to Use), MOD-014 (toggle by moving the folder), MOD-015 (faster-aim file left alone), MOD-020/023 (crash test, now the mod-only step `00-setup-mod-check`), MOD-034 to 036 (D-pad Down Deku, D-pad Right ocarina, Select Items, Start Notebook), DC-043 (hold ZL/ZR while mapping).
- Decisions: R5 sends Ctrl+Q as in OoT3D (DC-042 left R5 empty; the clean-exit button doesn't collide with any combo). Reset practice on a throwaway slot-3 file up to the South Clock Town owl (SY-020/021: owls save without a sword). Erase-all warning written as "a four-button hold, most likely A+B+X+Y" (DC-051). Owl position "behind the Clock Tower, near the bank" (S002 first three days; SY-160 bank behind the tower).
- Gaps: log-folder menu path not checked (step says "from its Help menu").
- Verify: `00-setup-gaming-mode-check`, `00-setup-mod-install` (mod only), `00-setup-screen-layout`, `00-setup-steam-layout`, `00-setup-app-switching`, `00-setup-mod-check` (mod only), `00-setup-speed-check`. All are on-device checks (device-compat "On-device checks" 1 to 10). Tried: device-compat.md, OoT3D pack. Untried: the Deck itself.
