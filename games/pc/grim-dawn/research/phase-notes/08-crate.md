# Phase notes — 08-crate-secret

Written 2026-12-21. Evidence: stages.md "Secret quest: Crate of Entertainment" (ST-S-fgsecret-01..10, FGS = W001 FG Secret Quest page), A7:436-447 (Bonebleach monsters level 90+), S001 Ultimate shrines (Act 8 "Sanctum of the Chosen", Skeleton Key), and D001 game data.

## Game data (D001)
- Script `scripts-gdx2/.../areagnpcspecial.lua`: crates are tokens AREAG_CRATE01..06_BROKEN, spawned only on Ultimate (`Difficulty.Legendary`); the Cairan Docks barricade breaks once all six tokens are held. Levers: white, yellow, green, blue, purple (`leverDBRS`), token AREAG_LEVERSECRET. Vanguard ritual: Ultimate only, 10 trigger ticks, drops `d205_sword` (Chillheart, legendary, level 94) once per character (token AREAG_VANGUARDRITUAL); notification "Something falls through the rift...".
- Boss `creatures/enemies/special/sand_01.dbr` (Crate of Entertainment, SuperBoss): 80% all resists and bleed, created with SpecialBoss01CreateArgs (Ultimate min 105, so monster level ~112, boss charLevel+3 = ~115). Skills: aura Posthaste (12 m, -18% total speed, physical), thrown crate (physical + vitality, 3 fragments, applies Nerfed: -20% life, 7% current life, -70% damage 1 s, 3 s), spark whirlwind (lightning, slow), Apocalypse (every 18 s, 14 m, fire/physical, 3 s stun), disengage (pierce, petrify 1.6 s, -defensive ability), summon (every 24 s, up to 4 crates: cold 16%, lightning 42%, fire 42%, 60 s life, each splits through 5 generations crate_0Xb..e), generator (crate_04 every 8 s, up to 3, 10 s life, gory eruption 75% current life + physical/aether, 3.3 m; aura2 "Lazy Design" 5 m, no stats), enrage below 50% (+damage, 35% absorption).
- Drops: `z001_test` = Mildly Amusing Box; `areag_n` = Wilhelm's Wondrous Wargem (legendary amulet). Chance 25% from FGS.
- Yugol's Ichor (`elixir_special_01`): dispels own buffs, 120 s; sold by merchant table c201, NPC "Yurrith" (location not found).

## Verify
- Where Yurrith stands (maggot step).

## Placement
Crates and the Chillheart fit the Ultimate pass here. Bonebleach (90+) and the boss (~115) are endgame: better placed after 40-level-100, near 48-superbosses-1.
