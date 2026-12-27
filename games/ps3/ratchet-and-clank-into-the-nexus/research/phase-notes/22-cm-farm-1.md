# Phase note: 22-cm-farm-1 (Stage 4, 2026-12-27), with the shared evidence for 24–26

One loop for all four farm parts. Evidence: `rates.md` R1, R3, R4 and the exploit table (all routed methods intended); `confirm-code.md` §2 (Omega, XP cumulative, clamp at cap), §3 (1 raritanium per normal cell), §4 (multiplier, loot only), §5 (V6 trophies skip loadout challenges; RYNO counts for Up Your Arsenal), §8 (Iron Lombax repeat 7,500 unscaled); AR (repeat prizes: Gold Cup 1 raritanium, The Bigger They Are 2); D§4 (Omega prices, V3/V6 XP, grid cells and specials); P03:249-251 (Iron Lombax for most; Plasma, Vortex, RYNO on The Bigger They Are, RYNO on the boss only); P03:289 (50,000–60,000 bolts per clear); W015:125-127 (Iron Lombax and Mr. Eye restart for XP); P02:115-119 (setup).

## Per part
- 22: Omegas Winterizer 180,000 + Plasma 300,000; V6 Fusion 645, Repulsor 787.5, Nightmare Box 787; grids 42 + 45 + 43 + 48 = 178.
- 24: Omegas Warmonger 360,000 + Vortex 420,000; V6 Nether Blades 1,312.5, Zurkon 787, Winterizer 1,050; grids 53 + 55 + 48 = 156.
- 25: Omega Netherbeast 480,000; V6 Plasma 1,050, Vortex 1,050, Warmonger 1,531.3; grids 37 + 52 + 54 = 143.
- 26: Omega RYNO 1,000,000; V6 Netherbeast 1,600, RYNO 3,000; grids 55 + 67 = 122; hero L20 12,500.
- Sums: 2,740,000 bolts; 599 raritanium (matches C-DATA3).

## Design
- Every farm step: grind or prep, optional, `est`, `grants`, `ifSkipped`, `affects`, `Done when:`. `affects` point to the next dependent step and to `27-final-check-earn-pride-fastoon` (Up Your Arsenal) or `27-final-check-check-40-skill-points` (strongest state only). `::skipnote` in 24, 25, 26 and 27.
- Rates are budgets (0.5 M bolts/h, 1,500 weapon XP/h); the first step asks the player to time one clear (T-FARM), never `verify`.
- Whether the Nightmare Box and Zurkon earn XP from their allies' kills is not traced, so the steps say to watch the bar.

## To-confirm
- None (T-FARM is a measurement, not a `verify`).
