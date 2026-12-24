# Phase notes — 41-mq-boss-gauntlet

Research pass 2026-12-24 (batch mq8), library only.

- Sources: EG-036 (unlock: after Shadow and Spirit, beat every boss once in Boss Challenge), EG-037 (order from Gohma, chest after each fight, only bottled items heal between fights, total time recorded), EG-038 (MQ: 3 hearts for the whole run, double damage, chests can add Heart Containers). Raw S053 chest table (normal quest, small and large chest per boss).
- Chest choice: the pasted S053 table lost its column structure, so which chest size holds which reward can't be read, and it describes the normal-quest Gauntlet. Rewards are random with overlapping pools (Heart Containers and bottles appear for several bosses). The step tells the player there is no reliable best pick and to open the nearer chest.
- Healing rule written as "potions from chests and Heart Containers" only; whether a recovery heart from a chest heals under MQ rules is unclear (EG-038 says no healing except potions), so it's not counted on.
- Plan: per-boss condensed no-hit plan, potion and restart rules, arrow check before Bongo Bongo. Restart = Azahar Restart and load the bed save.
- est 60m → 70m (several attempts expected).

## Verify
- None flagged. Possible owner note: if one chest size proves to hold Heart Containers more often, add a chest rule.
