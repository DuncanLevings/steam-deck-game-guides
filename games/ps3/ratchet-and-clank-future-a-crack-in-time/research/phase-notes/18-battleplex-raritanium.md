# Phase note: 18-battleplex-raritanium (Stage 4, 2026-12-26)

Research pass: `stages.md` ST-20, §D, C-ST7, C-ST15; Lua SPACE_SECTOR_3/functions.lua:2225-2233 (`f_arena2_unlock`: on entering Korthos after Bernilius has been entered, Mac's call after 5 s and the optional Return to the Battleplex mission); AGORIAN_ARENA main.lua:9-15 and arena_chal_gold_5.lua:153 (Raritanium mission needs `Arena_Visit2` **and** the Gold Cup done; added on landing with an autosave). This settles C-ST7: Gold is required, Vapedia is not (Bernilius entry is). IGN 115; S002 L1518-1556, L2663-2667, L2765-2787; WH023 L270-330 (prizes, replay amounts); `confirm-code.md` §1 (difficulty trophies follow the lowest setting used); enemy table (War Grok 1000 HP; arena Hydra Tank 1500).

## Steps
- `18-battleplex-raritanium-raritanium`: unlock per Lua; challenge rules IGN 115, S002, WH023 (Fire Proof shotgun-only; Double Barrel + Lance per S002, WH023 suggests Perforator which comes in 19). Bolt prizes per data (Fire Proof 5,000 over IGN 9,000, C-ST15).
- `18-battleplex-raritanium-overkill`: IGN 115 (20 rounds then Grok then Hydra Tank, no refill, death restarts) vs S002/WH023 (Grok and Tank as rounds 19-20); step says "about 20 rounds, then". Flawless: not routed on Hard; never lower difficulty (confirm-code §1). Dance, Monkey, Dance method S002 L2667 (X 8). QUIT CHALLENGE is a menu string in the text bank.
- `18-battleplex-raritanium-retries` (new, optional, no coverage ids): fallback for Subzero Hero (13) and Shock Therapy (17), methods S002 L2649, L2687.

## Route notes
- Intro corrected: the RYNO V holo-plan is Toxic Engagement's prize, not Overkill's.

## Gaps
- None.

## To-confirm
- None.
