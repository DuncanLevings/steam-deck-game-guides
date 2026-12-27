# Difficulty — Ratchet & Clank: Full Frontal Assault (PS3, BCUS98380 + 01.05)

Updated 2026-12-26 (Stage 2). Tags: D§n = `data.md` section n (disc v01.00), W-L/W-H = Fandom captures (`source-manifest.md`).

## What "max difficulty" means here

| Id | Claim | Evidence |
|---|---|---|
| DF01 | The game has a **difficulty menu: Casual, Normal, Hard**. No harder setting, Hardcore mode or Challenge Mode exists | D§8 (menu text; scripts use `DIFF.HARD` / `DIFF.NORMAL`); W-H F060 lists FFA among games with no Challenge Mode. The Fandom Difficulty page has no FFA section (W-H F061), so the wiki is silent rather than contradicting |
| DF02 | **Route setting: Hard for the whole run.** It is the hardest on offer and there is no post-credits mode to step up to | DF01; intake |
| DF03 | **The only difficulty effect found in the scripts:** after losing all six generators the checkpoint reloads with generators topped up — Casual up to 4, Normal up to 3, **Hard none**. On Hard a full base loss reloads with whatever generators were alive at the checkpoint | D§3 (`global_herobase.lua` 399-431), D§8 |
| DF04 | `difficulty.csv` is flat (every multiplier 1), so any enemy health or damage scaling by difficulty would be in the executable, which is still unread. No source reports enemy stat changes by difficulty | D§8, D§13 item 3 |
| DF05 | **Invasions scale with the number of players, not difficulty or rank** (co-op gets more enemies, shorter gaps and extra tanks) | D§7; W-L F025 |
| DF06 | **No trophy or skill point names a difficulty**, so nothing needs a second pass on another setting | D§8; trophy list D01 |
| DF07 | Whether difficulty can be changed mid-run: **not established.** The data shows a menu but not where it is offered (new save only, or the options menu too). Play check on the first boot; record it in `00-setup` | D§8 (menu location not decoded) |

## How Hard shifts the route

- **Generator discipline matters more.** A full base loss on Hard reloads with no free generators (DF03), and the Saved All Generators medal and Protector skill point need all six alive at take-off with no full base loss at any point (D§3). Plan final assaults with turrets stacked on one lane and the player on the other (W-L).
- **Checkpoint and save behaviour** interacts with Hard: saving is refused while no generator is alive (D§3), so a bad save cannot lock in a lost base.
- **Speed medals and Insomniac times** are fixed times, unaffected by difficulty (D§9). They are easier on replays with levelled weapons and higher rank (W-L F025, W-H F015).
- **Defenseless** (no defence purchases) is the hardest single run on Hard; Korgon with high-level weapons and a Doppelbanger is the suggested level (W-H F015).
- Solo vs co-op: solo has fewer enemies per wave (DF05) but no partner; the route is solo, with co-op only for QForce, Activate! and, optionally, Over the Top.

## Open

- DF07 (menu location and mid-run change).
- Any engine-side stat scaling (DF04).
