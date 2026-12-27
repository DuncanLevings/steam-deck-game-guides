# Phase note: 11-weapons-to-v3 (Stage 4, 2026-12-26)

## Design
- Farm = key-node guard refill at Hidden City of Balkai. `gc/scripts/global_nodes.lua` RefillSetup (≈1345-1400): when all heroes leave a setup volume a timer starts; on refill, cover health restored, ammo spawner (if the setup has one) fired once, enemies respawned; active only while the key node is untaken. SetupKeynodeAreaListeners (≈318-345): the invasion pauses while all heroes are inside a key-node area. Balkai flow §3b: guard setups refill 3 s after all heroes leave; stops once the key node is taken. Judged an intended system (designer refill setups), not a bug.
- Balkai pods: 9 nodes at Hero+ incl. Swingshot (8 weapon pods); pool adds Groovitron and a Combuster/Buzz Blades choice with ≥3 levels done (Balkai flow §3a). Sonic Eruptor, Thundersmack, Mr. Zurkon listed for Balkai by the walkthrough (F026). North major node via meteor pad + grind tube (F026).
- XP thresholds 01.05 (`confirm-code.md` §7): Warmonger 14,178, Sonic Eruptor 10,125 at V3; Groovitron 1,000 (doubled by the update). Alpha names at V3 (text bank ALPHA ...). HUD LVL/XP (text "LVL", "XP"; device-compat HUD XP bars).
- Kill credit: weapon earning XP per kill (confirm-code §7, partial). Deployables crediting own kills: inferred from the skill point texts; ACiT precedent.
- Ready for Armageddon: which weapons count not decoded (confirm-code §10); plan takes all 11 to V3, which covers every reading.
- Thresholds: 90 Squad Limiter, 95 Space Western (W-H F016 table; lobby shows needs, `frontend.swf` LOBBY_UNLOCKABLE_NEED). Running total 99 (skeleton).
- Excluded: the competitive-mode Cryoshot-turret XP bug (F018 Bugs), PvP only and a bug.

## To-confirm
- **Refill distance** (`11-weapons-to-v3-laggards-first-warmonger-14`): how far the guard setup volume reaches. Tried: global_nodes refill code (volume is per-setup instance data). Untried: `instances.lua`/`gameplay.dat` volume bounds for Balkai's key-node setups.

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- Farm step: refill starts 20 s after every hero leaves the setup volume (01.05). West volume faces ≈25 m and 33 m on the outer sides, east ≈29 m and 31 m; back toward the centre 267 m (west) and ≈145 m (east) (§8). Practical rule written: ~35 m out on an outer side or well back toward the centre, wait 20 s. Verify narrowed to whether the outer sides are walkable.
- Finish step: last wave's heavy units are Missile Minions (§1).
