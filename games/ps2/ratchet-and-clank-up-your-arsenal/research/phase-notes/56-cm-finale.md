# Phase notes — 56-cm-finale

Research pass 2026-12-23, from the library only. Evidence: data.md P2-10 (skin table: 7 bought skins = 40 Titanium Bolts; Old School Ratchet earlier-save only; Constructobot free when byte 0x14279F is set, the 100% flag per S001, not traced); S001 L6827-6838 (skins, Pause → Special → Skins), L6023-6160 (Nefarious three parts and the Biobliterator), L6155-6157 (after the credits: warp back or new Challenge Mode); S002 B3330-3380 (boss tips, PDA ammo); data.md T8 (final boss 4 / 4; new CM increments 0x142692 = ra-beyond-challenged); gate.md (lead decision: Huge Wardrobe and Legendary Lombax stay in scope with a verify); missables.md Open 4 and 6.

## Decisions
- Menu checks (Constructobot, wardrobe, Legendary Lombax) sit before the first area, as whole-game checklists.
- The brief's "final checklist of every 100% item" is placed just before the final fight (`56-cm-finale-checklist`), since nothing after the credits can be checked before the choice screen; starting the second Challenge Mode stays the guide's last step.
- Second run saved into its own slot so the finished run's save survives.
- Est: 3+3+10+20+7+20+7 = 70m.

## Verify
- `56-cm-finale-constructobot`: what the 100% flag counts and when it's set. Tried: data.md P2-10 (flag found, setter not traced), S001 L6838 ("finish the game 100%"). Next: check the Skins screen before the fight and again in the new run.
- `56-cm-finale-wardrobe`: whether RA needs Old School Ratchet. Tried: RA text ("Purchase every skin"; Old School is never sold), gate.md. Next: if it doesn't unlock with all seven bought skins, exclude it with that reason.
- `56-cm-finale-legendary`: whether carried-over skins, ship parts and items count for the single playthrough, and whether Old School Ratchet is required. Tried: RA text, missables.md Open 4. Next: check after the final fight.

## Verify pass 2026-12-24 (game data)
- `56-cm-finale-constructobot` settled: 0x14279F (Constructobot) is set only by the Phoenix's class-7891 object, 10 frames after the Phoenix loads, when trophy flags 0x142790-0x14279D (all but Omega Arsenal) are set (data.md P3-4). Step rewritten with the 14 trophies and the re-land fallback.
- `56-cm-finale-wardrobe`, `56-cm-finale-legendary` still open: RetroAchievements trigger logic isn't in the local evidence (ra-set.json and R-A01 hold titles, descriptions and comments only).
