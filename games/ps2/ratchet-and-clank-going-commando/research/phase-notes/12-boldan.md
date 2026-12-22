# Phase notes: 12-boldan

Research pass 2026-12-22, from the library only.

## Evidence used
- Route: S004 L2888-2968. Cables: S004 L2906-2913, L4421-4425; F01 (double-jump glitch note). Bolts: S004 L4128-4143, F02 #26-27. Boost: data.md T4 (even 12-hour values, in-level clock keeps time), S004 L4553-4559, F03 #9; mods.md (Boldan Nanotech mod: any hour).
- Mod Shop weapons: data.md T3 / stages.md C (Boldan slots: Lava Gun, Bouncer, Minirocket, Plasma Coil, Spiderbot, Hoverbomb, RYNO II).
- Museum: S004 L3823-3885 (translocator on a park fountain, chime, Thug fight, second translocator; glitch route excluded); data.md T4 (hour-3 object, 03:00-03:59 local); stages.md museum achievements; Electrolyzer answer S004 L4678-4686.
- Armour order warning: R-A02 L244 (one player).

## Decisions
- **Museum time:** the guide tells the player to play at the hour and never to change the Deck's clock. Reasons: the owner's rule (no cheats; intended systems only) and the coordinator's brief to arrange the time honestly; changing the system clock is a workaround outside the game that fakes the condition the developers set, and on the Deck it also shifts Steam's and the OS's clock. The step stays open until a Boldan visit at that hour (phase 13's return, or Challenge Mode). The town clock is the in-game check.
- Boost: `!mod:boldan-nanotech` / `mod:boldan-nanotech` variants; odd hour → carry on and come back, or take it on the phase 13 return.
- Armour step maps no achievement (the armour achievements sit in stages.md C, not this planet); it only says "next tier in order". Armour prices for Tetrafiber/Duraplate are in no source.
- est raised 60m → 80m (museum 30m included).

## verify
- `12-boldan-museum`: whether OpenRAC passes the Deck's local time to the game; number of message stations; how you leave the museum. Tried: data.md T4, S004 FAQ, device-compat.md, mods.md. Next: on device.
