# Phase note: 17-holostar-studios

Written 2026-12-23 (Stage 4).

## Evidence
- Missions M35-M37, vendor (Rift Inducer 180,000), casino, Hacker locks, last room: S001 L3355-3654; S002 B2816-2862. Price: data.md T1/T2 (Holostar lists the Rift Inducer).
- Bolt 1 on the stands left of the elevator in the casino: S001 L3484-3488, S002 B3664-3665.
- Bolts 2 and 3 (Gravity Boots ramp by the ship, funnel, double helix, tower top; glide onto the other walkway, alcove): S001 L3575-3638, S002 B3666-3672.
- Clank trophy: S001 L3640-3651 (after the mission, teleporter to the trailer, stay on the hacked elevator, boost jump to the left ledge); S002 B3823-3830 (needs Clank's pack; orange platform). Placed after the escape for that reason.
- Jackpot: S001 L3379-3391, L3491-3512 (10 bolts a pull; red crate explodes; Inferno crate = jackpot; machines return on a revisit with fewer enemies; teleporter by the ship to the trailer). D-SP "Win the jackpot on the slot machines".
- Snow: S001 L3561-3565 (green button in a corner of the last room turns blue). Disc text 3635 (unused skill-point text, `text_en.json`): "Have all the weather generators create snow".

## Decisions
- **Jackpot is not missable** (S001 L3508-3512: machines come back on a revisit). The stub's missable note and intro line were dropped; the step gives the revisit as the fallback. Placed in the casino, with a mention at the film-set machines.
- No `missable=` on the film shoot, Giant Clank or the escape: they are forced story sections (completing them is required to go on).
- Giant Clank boss written as a help-ladder step; boss name in a spoiler.

## verify
1. `17-holostar-studios-useless-switch` (`ra-what-were-you-intended-for`): location unknown. Tried: S001, S002, R-A01 comments (none), disc text (no matching line). Inference: RA unlock rate 48.44% vs 48.23% for the film shoot suggests it is on Clank's sets. Next: play, or a source for RA 3073's switch.
2. `17-holostar-studios-snow`: whether more than one weather button exists (unused task text says "all the weather generators"). Tried: S001 (one button), S002 (silent), disc text. Next: play; the step tells the player to turn every green button blue.
