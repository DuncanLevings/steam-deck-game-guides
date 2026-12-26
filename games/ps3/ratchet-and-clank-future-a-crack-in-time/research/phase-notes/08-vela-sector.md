# Phase note: 08-vela-sector (Stage 4, 2026-12-26)

Evidence: `stages.md` ST-07, §E, §F; S002 L1160-1192 (missions), L2421-2443 (GB), L3081-3111 (Z), L3371 (Sigma mod), L2843-2849 (SP), L900-906 (Phylax tow), L2363 (Quantos GB 11); IGN 045 (Quantos hover-ramp bolt), 051-060; CT SS2 segments (Alpha/Beta/Gamma gb+z, Delta z, Epsilon z, X mod, Y gb); Lua SPACE_SECTOR_2/space.lua:113 (Grave Robber); text bank (Chasing Tail 15 s, graveyard, Head like a Rock 100 crates); `zoni.csv` thresholds.

## Steps
- `08-vela-sector-abg`: Alpha IGN 052 + S002 L2421/L3081; Beta IGN 053 + S002 L2431/L3087; Gamma IGN 056 + S002 L2437/L3111. Coverage numbering: vela-1/2/3 = Alpha/Beta/Gamma for both GB and Z (gb-vela-4 = Tau).
- `08-vela-sector-de`: Delta IGN 054, S002 L3093-3095; Epsilon IGN 055, S002 L3101-3103. Zoni count 11 → 16 (Tether at 12 falls during ABG; ticked here once both upgrades are held).
- `08-vela-sector-sigma-tau`: IGN 057-058; S002 L3371, L2443.
- `08-vela-sector-missions`: IGN 059-060, S002 L1160-1192 (all three need the Tether; comet also Harmonic Plating); SP S002 L2843-2849, IGN 059.
- `08-vela-sector-head-like-a-rock` (new, optional): text bank condition; S002 method. Cumulative from the Hoverboots, so it gets its own check step with a fallback instead of being ticked inside the Alpha-Gamma step.
- `08-vela-sector-phylax-tow`: S002 L900-906 (1,000 bolts); IGN Stranded Terachnoid page title.
- `08-vela-sector-quantos-return`: S002 L2363, IGN 045.

## Changes from the skeleton
- `sp-head-like-a-rock` moved from `08-vela-sector-abg` to the new optional step `08-vela-sector-head-like-a-rock`.

## Gaps
- None needing `verify`.
