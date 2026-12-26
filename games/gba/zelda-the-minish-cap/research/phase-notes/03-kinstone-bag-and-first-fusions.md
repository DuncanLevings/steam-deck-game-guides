# Phase notes — 03-kinstone-bag-and-first-fusions

Research pass 2026-12-25 (Stage 4). Library and game data; no web lookups.

## Stub audit
Stub steps kept. Added the elder report, leave-the-woods, tree Piece of Heart (opened by this phase's fusion), Hagen red piece, bubble fusions and guard steps. Town Wind Crest placed here (S001, Thonky; ZC puts it in its infusion chapter).

## Evidence per step
- elder, bombs: S001, S002, Thonky after-first-dungeon.
- wind crests: Thonky Wind Crest appendix; S001.
- leave-the-woods: Thonky; Eastern Hills 20-shell cave = decoded `Caves_HillsKeeseChest`.
- kinstone-bag: S001, S002; Hurdy-Gurdy fusion 050 blue-S (decoded fusers, data.md); opens `TreeInteriors_HeartPiece` f151 (South Field ~928,552).
- spin-attack: S001, Thonky Tiger Scrolls.
- big-wallet: price table (Big Wallet 80); decomp `roomInit.c` shows the Boomerang appears after the wallet purchase (MOD-083). DE wallets MOD-082.
- cucco-rounds: decoded rounds 1–3 = 2/25 s, 3/25 s, 4/30 s; first-win shells 10, 10, 20; 10 Rupees per white, 50 per gold (rates.md, systems.md). Exploit excluded: Cucco reward storage (not mentioned).
- dusty-stall: S001, Thonky (Beedle's stall rug; figurine 022 unlock).
- hagen-red-piece: decoded chest under Hagen's house; Hagen fid4 fusion 030 red-E, done in phase 08 (route-plan).
- bubble-fusions: systems.md shared pool, re-rolls on re-entry (allowed by the brief).
- bottle: decoded Trilby scrub bottle 20 Rupees; S001.

## Decisions
- Cucco rounds are an optional grind with grants, ifSkipped and done condition; no downstream skipnote needed (later rounds just start earlier).
- Hagen red piece optional here; phase 08 owns the fusion (cross-phase dependency).
- est stays 70m (step sum ~58m plus the optional grind).

## Coverage mapping
item-bombs -> 03-kinstone-bag-and-first-fusions-bombs
windcrest-minish-woods -> 03-kinstone-bag-and-first-fusions-wind-crest-minish-woods
windcrest-south-hyrule-field -> 03-kinstone-bag-and-first-fusions-wind-crest-south-field
item-kinstone-bag -> 03-kinstone-bag-and-first-fusions-kinstone-bag
fusion-050 -> 03-kinstone-bag-and-first-fusions-kinstone-bag
poh-tree-interiors-heart-piece-f151 -> 03-kinstone-bag-and-first-fusions-tree-heart-piece
skill-spin-attack -> 03-kinstone-bag-and-first-fusions-spin-attack
cap-wallet-shop -> 03-kinstone-bag-and-first-fusions-big-wallet
windcrest-hyrule-town -> 03-kinstone-bag-and-first-fusions-wind-crest-town
bottle-1 -> 03-kinstone-bag-and-first-fusions-bottle

## To confirm
None.
