# Game data — Vampire Survivors

Decoded 2026-12-30 [D1]. Tools and output are private: `source-notes/tools/`, `source-notes/data/`.

## Build

- Owner's Steam install, Windows depot, build 27500607, Unity 6000.3.24f1, IL2CPP. The in-game version string has not been read yet; Steam's 1.17.127 notes are for the earlier build 27402167.
- SHA-256: `GameAssembly.dll` 5aa13fdd3c4615014662645d870f47f9e79cfe2acacf6fa588d16e559c895641; `global-metadata.dat` a67a3875a80c181ffef111361aafbe5c8320a029875e28337b47657425d2d27a
- Data tables are JSON text in `resources.assets` and in one `<codename>_persistent_assets_all.bundle` per DLC. Some hold comments and trailing commas, so read them with `tools/lenient.mjs`.
- Codenames: moonspell, foscari, chalcedony (Emergency Meeting), firstblood (Operation Guns), thosepeople (Ode to Castlevania), emeralds (Emerald Diorama), lemon (Ante Chamber), bloodmoon.

## Record counts

These are raw table records. Except for achievements, they include hidden, internal or duplicate entries and are not yet a checklist.

| Table | Base | Moonspell | Foscari | Emergency Meeting | Operation Guns | Castlevania | Emerald Diorama | Ante Chamber | Bloodmoon | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| Achievements | 225 | 25 | 22 | 20 | 30 | 104 | 41 | 11 | 23 | 501 |
| Characters | 74 | 12 | 9 | 9 | 12 | 118 | 21 | 5 | 12 | 272 |
| Weapons | 167 | 19 | 16 | 24 | 27 | 166 | 52 | 10 | 22 | 503 |
| Secrets | 178 | 13 | 11 | 9 | 13 | 151 | 20 | 5 | 24 | 424 |
| Stages | 26 | 1 | 2 | 1 | 2 | 6 | 1 | 1 | 1 | 41 |

Also in the base file: 9 adventures, 69 adventure stages, 29 PowerUps, 79 arcana records.

## Checks

- Achievements: 501 in total, 225 base and 276 DLC, the same three figures as Steam's public achievement page (2026-12-30).

## Not decoded yet

- Unlock conditions behind secrets, and runtime rules in code.
- `firstblood_persistent_assets_all.bundle` threw an error while its non-text objects were being listed. Its text tables were saved first and are counted above.
