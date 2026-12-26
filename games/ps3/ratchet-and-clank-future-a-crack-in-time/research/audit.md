# Data audit — A Crack in Time

Run 2026-12-26 after the last edit: `node source-notes/tools/acit_audit.cjs <pack>` (full output in `source-notes/audit-latest.txt`, private).

- Counts against coverage and decoded tables: all ok. Weapons 18 with the wrench, level 5 names 17, Omega 17, Constructo mods 21, armour 3, Aphelion upgrades 10, skill points 46 worth 1,040, hero levels 19, skins and cheats 15.
- Numbers of 1,000 or more in phases, handbook and databases: 409, of which 395 match a table value or a simple derived value. The rest are sums written for the player (purchase totals, prize totals, the 341,000 Rift-plus-Hyperflux check), the update package size and RPCS3 issue numbers; each was checked by hand.
- Name-context flags: 10, all counts or thresholds next to a name (Zoni totals, kill counts, the 63% Hyperflux figure, the 100% scope), none a wrong stat.
