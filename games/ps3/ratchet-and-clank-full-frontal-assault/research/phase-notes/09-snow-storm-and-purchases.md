# Phase note: 09-snow-storm-and-purchases (Stage 4, 2026-12-26)

Evidence: `confirm-code.md` §2-3 (36:00; Master at 13 medals); `JUNGLE_RUINS_POST/flow.txt` §2 (every turret, mine and barrier type enabled in this level, not gated: settles the stub's "which level lists all 11"); `data/defences.json` and `data.md` §15 (01.05 prices); Fandom F025 (dismantling a turret refunds its full cost), F053 (defence types), F030 (Master: Super Fast Hoverboot); skillpoints.tsv names; F016 (75 Doom and Gloom, 80 Damage Modifier, 85 Concept Art Pack 3).

## Steps
- `-turret-kill-counts`: phase-wide, before the areas (spans both runs). Optional; phase 12 fallback.
- `-snow-storm-take-off`: route as phase 04 without collectibles.
- `-untimed-replay-buy-sell`: one pad per defence class; price table (2 columns). Wait for an autosave before quitting so the skill points are kept.
- `-thresholds-reached`: Master, QForce Master trophy and skill point.

## To-confirm
- Full refund for mines and barriers, and whether re-buying counts each time. Tried: F025 (turrets only), F053/F064, data tables (no refund field). Untried: play. Fallback written into the step (buy them over later phases).

## Review pass (Stage 4 merge)

- Added `retake-phase-04-misses` (no coverage ids): finish the purchase run as a full run for Savior, generators and crates. Mine/barrier refund fallback now points at phase 12 and 16-19.

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- Purchase step rewritten (id kept). A full-refund sale decrements the purchase counter (0x31ea00 only when the refund fraction is 1.0); barriers refund by health fraction, so a damaged barrier sale stays counted; mines and turrets always refund in full (§6). Buy-and-sell loops add nothing. Verify removed.
- New method: this untimed run finishes the 4 mine and 3 barrier tiers by feeding waves (mines that detonate; barriers sold damaged or destroyed), and keeps Warmonger Turrets to the end. The Hoarder unlock fires inside the increment routine (0x31e43c–0x31e45c), so a tier pops the moment the count reaches 25 and later sales can't revoke it.
- **Ids moved:** `sp-fusion-turret-hoarder`, `sp-pyro-turret-hoarder`, `sp-warmonger-turret-hoarder`, `sp-cryo-turret-hoarder` moved from `09-snow-storm-and-purchases-untimed-replay-buy-sell` to the new step `12-kill-tiers-turret-purchase-tiers` (Balkai's key-node farm funds them). Phase est 85 → 88 min (purchase step 30 → 35 min).
- No in-game purchase readout is known; the player keeps a tally. Pad counts: level data lists about 52 turret and 22 mine purchase clues at the Snow Storm, about 42 and 18 at Balkai (`cluePurchase_*` in instances.lua; not stated in the guide).
- Retake step mentions Dan Johnson (§4).
