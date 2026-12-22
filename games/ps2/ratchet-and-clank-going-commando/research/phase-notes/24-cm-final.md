# Phase notes — 24-cm-final

Research pass 2026-12-22. Evidence: data.md T1 (last seven Mega prices), P2-6 (end-of-game choice: go back before the Qwark fight, or start CM; CM byte increments), C-CM-3/C-CM-11 (wrench tier 5, enemies not tougher); stages.md B21 (boss behaviour), D ("go back" point conflict); missables.md (Dismantling the Mutant: one chance per fight, reload before it); S004 L3678-3744; R-A01 L2474-2478 and comments L2763, L2779, L2833.

## Decisions
- Order: last Megas → Ultras → 100% checklist → wrench-only boss → choice step, so nothing is left after the credits.
- Boss step uses the help ladder; retry = quit to title before the fight ends and load the manual save made at the vendor.
- Final step: vanilla variant picks "go back in time" (keeps the run-2 file); the NG++ variant defers the choice to phase 25. Neither variant names the mod outside `mod:ng-plus-plus`.
- Fallback farm for missing bolts: Damosel town Protopets with the multiplier (bolts and XP together). No arena-repeat farm routed: repeat-prize values are undecoded.

## verify
- None flagged. The exact attacks of the Mutant Protopet are only described generally by S004; the plan stays general.

## Stage 5 review (2026-12-22)
- End prompt: vanilla variant now says Cross (go back, as phase 16 and 25 use Cross/Circle), adds Save Game, and drops 'any planet can still be revisited' (unsettled, endgame.md Open). NG++ variant links `25-ngpp-setup-go-back`.
- Ultra fallback adds Grelbin's Protopets: the R-A01 comment (L2761) names Grelbin's, not Damosel's.
