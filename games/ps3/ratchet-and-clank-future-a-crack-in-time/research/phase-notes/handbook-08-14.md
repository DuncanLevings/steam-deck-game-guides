# Phase note: handbook topics 08–14 (Stage 4, 2026-12-26)

Original wording throughout; numbers from the game data first (D§n = `data.md`), then the executable (`confirm-code.md`), then captures.

## 08-aphelion
- Flying and dogfighting: controls SY03 (WH028); ship HP 100 / 200 / 300 from `confirm-code.md` §9; self-repair after ~10 s (SY13, `acit_tables.txt` Ship); satellites respawn on re-entering a sector (WM002, WM005); dogfight technique S002 L1290; space skill points from `stages.md` ST-03, ST-05, ST-07, ST-23. The S002 "retreat from the satellite" trick is described by its source as a glitch, so it is left out (exploit policy).
- Moons: 29 by sector (D§10 `level.csv` moon segments); kinds and gadget gates from `stages.md` ST-05/07/16/23/24.
- Space missions: 16 and the five sector flags (D§9; `confirm-code.md` §5); names and gates `stages.md` §E; declined missions re-offered (D§9); CM reset (§11).
- Zoni upgrades: thresholds D§10 / `zoni.csv`; effects from WH013 and SY14 (Plasma Torpedoes 40 damage, 4 locks; Swarm Rockets 8 rockets); Tether and Reflector gates Lua (`stages.md` §C).

## 09-collectibles
- Zoni and gold bolt counts per area: D§10 (validated 40 = 40 against Ratchet Galaxy, D§11). Zoni heal fully (WH006); gold bolts pay bolts (WH003). Return lists: `stages.md` §F. Treasure Mapper function: WH015. Skins and thresholds: `confirm-code.md` §6 (9 / 16 / 24 / 32 / 40) and WH032; Captain Ratchet excluded (no QfB save, owner gate answer); Hot Rod as a Customize Aphelion option (WH032).

## 10-ryno
- Ten plans: D§10 (the 11th online entry is the Molonoth mod); locations `stages.md` ST-04/08/09/12/13/14/19/20/22/25. Smuggler messages at 5 and 7 (`global_ryno.lua`, D§10). Build at the Axiom spaceport: WH020, IGN 147. RYNO stats D§4; frame-rate drop DW-04 and the r/SteamDeck report. Omega 1,000,000 CM-only (§3).

## 11-battleplex
- Cup table: `stages.md` §D (data `arena.csv`, names S002 / IGN); Raritanium call conditions Lua (`stages.md` ST-20); vendor/XP pool notes D§7. Replay tiers and ×5 from `confirm-code.md` §3, §11; Quick and the Dead multiplier numbers WH023 L260 (agree with §3's 2m rule). Arcade tips S005 BT17 (paraphrased); 10,000 rule §5.

## 12-skill-points
- 46 / 1,040 and the persistence into CM: `confirm-code.md` §6. Cheat and concept-art thresholds: §6 cheat table matched to WH032 names and options. The three first-pass skill points: `missables.md` M3, M13, M15. Skill-point names in the examples from `stages.md` §F.

## 13-difficulty-and-challenge-mode
- Difficulty table and rules: `difficulty.md` (DF01–DF09) and `confirm-code.md` §1–2. CM start, new save, carry-over and removals: text bank, WH032, §11. ×2.5 scales, ×2 XP, no falloff, Omega gate: §3, §8. Multiplier: §3 and WH023. Farm figures: `rates.md` R1, R3, R4 and D§4. Buying list = farm sets (skeleton).

## 14-post-game
- Warp-back: text bank 00afdd22, S002 L2268, IGN 152; the two descriptions of the warp point (`stages.md` C-ST13) are both given, the walkthrough one behind a spoiler. Vorselon 3: D§3 rows 21–22, WM093 (paraphrased), S005 GT01, `enemy.csv` (6,500 HP; 100,000 bounty). Museum: D§3 row 23, WH030, IGN 154. Strongest-state table: `endgame.md`.

## Corrections found
- `rates.md` R1 and its exploit table call the 100-enemy multiplier challenge Endangered Species; it is **The Quick and the Dead** (WH023, S002). Handbook 11 and 13 use the right name.

## To-confirm
- Crate bolts and the multiplier (T-MULT, crates): stated as unsettled in 13 → The bolt multiplier; carried by the verify on `35-cm-farm-1-farm`.
