# Phase note: 12-kill-tiers (Stage 4, 2026-12-26)

- Tiers from `skillpoints.tsv`: weapons 50/100/250 (Combuster 500); Groovitron 25/50/100 dance (Groovitron or Groovitron Mine); turrets 25/50/100 (Cryo = freeze); melee 50/100/250. Sonic Eruptor and Buzz Blades have no kill rows.
- Stats labels: TOTAL COMBUSTER/CRYOSHOT/PLASMABOMB/PYRO BLASTER/WARMONGER/MELEE KILLS in the text bank (some lists are All 4 One leftovers), so the step hedges ("some weapons").
- Turrets on sale in a Balkai replay: Combuster (Fusion) + Pyro always; Rocket (Warmonger) with ≥3 levels; Ice Beam (Cryo) after the Snow Storm (Balkai flow §2). Prices: Fusion 2,000, Pyro 1,250, Warmonger 3,000, Cryo 3,500 (data.md §6; unchanged by 01.05 per §15). Selling refunds fully (W-H F053). Wave escalation by node captures (Balkai flow §4). Balkai assault: 7 waves, 2 tanks solo.
- Groovitron in front of turrets: dancing enemies hold still (Groovitron behaviour; tank countdown pause, Proteus flow §4). Combination is a tactic, not a decoded rule.
- Phase est raised 70m → 80m (weapons 40, melee/dance 15, turrets 20, check 5).
- Thresholds: 100 Boltiplier, 105 Unlimited Ammo, 110 Weapon Leveling (W-H F016). Running total 113.

## To-confirm
- None added.

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- Turret step: "sell and rebuy freely" replaced by keep-to-take-off (§6); Major Assault description fixed (§1); farm refill rule added (§8).
- New step `12-kill-tiers-turret-purchase-tiers` (10 min) holds the four turret Hoarder ids moved from phase 09: count kept/destroyed turrets, then buy the remainder of a type all at once, pop, sell back for the refund, cheapest type first (Cryo burst max 87,500 bolts from zero). Fallback: end phase 13 or 15's farm the same way, or replay Balkai for bolts. Phase est 80 → 90 min.
