# Phase notes: 39-wind-fishs-egg

Research pass 2026-12-22. Sources: S001 the-awakening 9.1–9.3 and wiki-bosses; S002 finale wind-fish-s-egg and appendix bosses; S003 game page (Switch changes) and game-original-title (Perfect Ending).

- **Open.** Ballad with all eight instruments opens the Egg; the Owl tells Link to enter (ST-120, S001, S002). Added: save again at the open Egg so retries skip the opening scene. Opening changes nothing collectible (MI-003), so overwriting the phase 38 save loses nothing.
- **Maze.** Walk north, fall, follow the arrows, fall again (ST-120, S001, S002). Nothing to collect (MI-003). Wrong-turn behaviour unsourced: `verify` on `-maze`; fallback is reloading the Egg save.
- **Shadow chain (ST-121).** Zol: powder, 3 doses (S001), dodge then powder on landing (S002). Agahnim: return the big fireball; the cross-shaped shot (S001, S001 wiki) or white orbs (S002) can't be returned. Moldorm: tail, faster, no pit (S001, S001 wiki, S002). Ganon: bats, trident blocks front, open after the throw; Boots dash or spin attack (S001, S001 wiki, S002). Lanmola: C-18 conflict (S001 walkthrough spin attack vs S002 Magic Rod); S001's own wiki says the sword doesn't hurt it and most items kill it in one hit, so the plan uses the Rod with Boomerang/arrows as backup and drops the spin attack.
- **DethI.** Jump the arms with the Feather just before they meet (S001); stand at the bottom (S002); arrows at the open eye. Switch cut arrow hits from 16 to 10 (S003 game page); Boomerang "seemingly no longer a one-shot kill" on Switch (S003), against S001 wiki's one-hit claim (written for older versions): the plan says it takes several hits.
- **Item buttons.** Only two item buttons; sword, shield, bracelet and Boots have their own (SY-001). Plan swaps Powder → Rod → Bow via Plus between shapes; that a pause works mid-transformation is assumed (pausing is always available in fights in the walkthroughs), not stated.
- **Hero Mode.** Double damage, no heart drops (DF-002, MI-030); fairies used by hand (SY-022, DF-011); Medicine auto-revives (DF-010). The 8-heart fairy threshold is a planning margin.
- **Ending.** Stairs, Owl, Wind Fish, Ballad, credits (ST-122, S001 9.2–9.3). The seagull scene needs no deaths (MI-002, DF-031, S001, S003 Perfect Ending, R01 F1.2). Whether an unsaved death or a Medicine revive counts is open (G-03; to-confirm "Game Over labels and the death count"): `verify` on `-ending`; prep tells the player to reload rather than finish on a used Medicine. Whether Link plays the Ballad automatically is unclear in S001's wording, so the step says to play it if the game waits.
- **Coverage.** story-wake-the-wind-fish and story-no-death-ending on `-ending` (as planned). All five planned ids kept.

## To confirm

- **What a wrong turn does in the Egg maze** (back to the start, a loop, or nothing): sources only say follow the arrows. Flagged on `39-wind-fishs-egg-maze`.
- **Whether a Secret Medicine revive counts as a death for the extra ending scene** (G-03, narrows the existing death-count item): flagged on `39-wind-fishs-egg-ending`.
