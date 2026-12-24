# Difficulty — Ratchet & Clank: Size Matters (PSP, USA v1.01)

Updated 2026-12-24 (Stage 2). Numbers from `data.md` (owner's disc, game data first); walkthrough sources S001–S004 cross-check. Owner decision (intake): story, then Challenge Mode (CM1), then a second Challenge Mode (CM2) only as far as Chameleon armour and leftovers need. Hardcore Mode excluded.

## No difficulty setting
The game has no difficulty menu (data.md §8; F01 §4). The only harder states are Challenge Mode and the Hardcore Mode cheat.

## What each run changes

| Claim | Story | CM1 | CM2 | Evidence |
|---|---|---|---|---|
| D-1 Enemy values | story column of the per-planet table | CM column | same as CM1 (the code only asks "in CM or not") | data.md §8 CM-4, CM-9 |
| D-2 Max health | 50 (229,500 XP) | 75 (488,250 XP) | 75 | data.md §8 CM-5 |
| D-3 Bolt multiplier | none | x1 → x12 over 50 kills; any damage resets it | same | data.md §8 CM-1, CM-2; S001 L254-259; S002 L4634-4638 |
| D-4 Crate bolts | 1,000 × planet number per planet | x2 | x2 | data.md §8 CM-3 |
| D-5 Vendor | story stock | adds the RYNO (Pokitaru) and 10 CM-only mods; Titan versions of V4 weapons | same | data.md §6, CM-6; S001 L240-245; S002 L4644-4650 |
| D-6 Armour pickups | five sets | adds Hyperborean | adds Chameleon | data.md §7 (`playthroughReq`); S001 L1299-1354; S002; S003 L826-866 |
| D-7 Skill point thresholds | base | some higher: Terror of the Skies 950 (600), No More Varmints! 2,000 (1,535), Bury the Pygmies 5 (4) | same as CM1 (assumed) | S003 L390, L444, L527; S004 SKIL11, SKIL18 |
| D-8 Weapon XP catch-up | planet − planet acquired | planet + 10 − planet acquired (capped at a third of the level per kill) | same | data.md §4, CM-7 |

## How much harder Challenge Mode is (D-1, data.md §8 table)

Health and attack tiers per planet, CM divided by story (lowest and highest tier):

| Planet | Health x | Attack x |
|---|---|---|
| Pokitaru | 48 – 64 | 32 – 40 |
| Ryllus | 28 – 36 | 16 – 44 |
| Kalidon | 13 – 17 | 27 – 66 |
| Metalis | 4.2 | 30 |
| Dreamtime | 11.5 – 13.5 | 20 – 25 |
| Medical Outpost Omega | 9 – 12 | 11 – 14 |
| Challax | 7 – 8 | 20 – 27 |
| Dayni Moon | 5.8 – 7 | 14 – 17 |
| Inside Clank | 5.2 – 5.7 | 10 – 14 |
| Quodrona | 5 – 6 | 8.3 – 14 |

Read this as: the early planets get the biggest boost, so they stay dangerous against carried-over V4 weapons; the late planets change least in ratio but have the highest absolute values (Quodrona attack up to 500 against Ratchet's 75 health, before armour). Which block is health and which is damage is inferred from where the code stores them (medium confidence); units are the game's own.

## Why this plan is max difficulty
- **Challenge Mode is the hardest enemy state in the game.** The code treats "in Challenge Mode" as playthrough > 0 **and not Hardcore** (data.md §8). So a Hardcore game runs on the story enemy values; its extra difficulty is only that nothing is saved (data.md §10, text 1989). Excluding it (owner rule) loses no enemy difficulty. (Medium confidence: read from the flag test, not played.)
- **CM2 is exactly as hard as CM1** (D-1, D-2): the only use of the playthrough counter found is the armour gate (data.md CM-9). A third CM would add nothing.
- **The bolt multiplier rewards no-hit play.** Any damage resets it to x1 (CM-2), so the money plan (rates.md) depends on avoiding hits, which is the max-difficulty way to play CM anyway.
- **Armour is the main mitigation.** Damage is multiplied by (1 − summed reduction); full sets reach 92% (Hyperborean) and 96% (Chameleon) in the game's table (data.md §7). S003 L877-917 lists higher set numbers (e.g. Wildfire 28 vs 20 in the table); the gap matches the untraced extra term (`0x5E0`, probably a set bonus). Strategies should assume the table values.

## Consequences for the route
- Story strategies assume no CM help: 50 health cap, story vendor, no multiplier. Data found no death-based easing like Up Your Arsenal's, but none was searched for specifically (open, see below).
- CM1 boss and skill point strategies are calibrated for the factors above, with Pokitaru, Ryllus and Kalidon called out as the biggest jump.
- Skill points with lower story thresholds (Terror of the Skies, No More Varmints!, Bury the Pygmies) are planned in the story run; CM is the fallback with the higher number.
- CM2 is routed for the Chameleon pieces and leftovers only (endgame.md); it needs no new strategies, as nothing in its enemy data differs from CM1.

## Open
- Whether the story has any hidden easing after repeated deaths (not searched in the code; nothing in S001–S004 mentions it). Not needed for the route.
- Whether a Static Barrier / Repulser Field hit counts as damage for the multiplier reset (S003 L565-568 says shield hits don't cost health for a no-hit skill point; the multiplier path is called from the hero-damage function, data.md CM-2). To confirm while playing; it changes how safe multiplier farming is.
