# Build check: moonlight-knight, sorcerer, dragonslayer, lightning-cleric

Checked against the pack's decoded data, the current phases and the factcheck notes. All bracket totals and the level 142 reset rows add up. `pack.ts -c` (four builds): 0 errors, 0 warnings. `lint.mjs`: 0 findings.

## Serious, fixed

| Build | Finding | Evidence | Fix |
|---|---|---|---|
| lightning-cleric | Lightning Sword was bought before the boss of Heide, but Licia is behind her | factcheck-a (three mists), order of phase 09; pack.ts order error | Step sits after `09-heide-miracles`; goal, loot, play text and grants reworded; Gold Pine Resin for the boss |
| sorcerer, moonlight-knight | Lizard Staff "on a body, walk round after the fight" | It hangs in a tree only the boss can break, `24-shaded-ruins-najka` line 4 | Told before the fight in both; fallback kept; `verify` removed |
| moonlight-knight | Jump planned with the ring only and "about 900 health" | factcheck-c: 18 m, about 1,200 health with the ring, about 800 with ring and boots; the author wore both | Flying Feline Boots (6,000, paid by the horse's 23,000), light gear, full health, 1,000 health |
| dragonslayer, lightning-cleric | "Dragon Chime passes the Priest's Chime at +3" | 50 Faith, lightning: Dragon +3 377, +4 395, +5 413; Priest's +10 infused 397 | "+5" in the text and the gear check |

## Smaller, fixed

- moonlight-knight: Magic Stone makes the sword weaker than bare (+3 at 22 Int: bare 375, Faintstone 407, Magic Stone 337). The old text said "adds less".
- moonlight-knight: Twinkling count "nine or ten" (data: eight plus the horse's one; the phases mention one more Bastille drop).
- moonlight-knight: Staff of Wisdom beats the uninfused Lizard +6 at +0 already (342 against 320 at 45 Int), not from +2.
- moonlight-knight: Uchigatana link; what stays open in phases 26 to 28; reminders to tick the shared horse and Gavlan steps.
- dragonslayer, lightning-cleric: Targray's shop is settled (opens on the next talk after joining, members only). `verify` removed, line added.
- dragonslayer: `22-cathedral-leave` is done by joining the bell keepers. Ring of Prayer claims hedged. "Hold Y" is "tap Y".
- lightning-cleric: plain and lightning Mace are about even on two late bosses (+10: 306/311, 279/289). Ring of Prayer hedged.

## Checked and right

- Faintstone over Magic Stone. Upgrade and infusion prices. Mace comparisons. Crystal Stallion 4,570 health, magic 37%, fire 23%.
- Harvest Valley doorway: two-way, lands below the ladder. The road past the horse is shut by mists tied to the boss. The five chest Lockstones cover later needs.
- Moonlight fallback: every detour step may be left, and the shared phases 26 and 28 still give the sword.
- Dragonslayer detour: Villard, bonfire, knight, Targray, ring all reachable after phase 13. 6,520 souls. Spear +1 351, bare 307, Mace +5 244. 15 bones before the mirror boss.
- Lightning Sword: flat 250 before the multiplier (AR + 250) x 1.45, 8 casts, Faith 20. Licia, 7,000. About 858 against 718 for Great Lightning Spear at a 342 chime.
- Sorcerer staff numbers.

## Uncertain

- Fall damage at the moonlight jump is an estimate (in the step's `verify`).
- Whether the Ring of Prayer counts towards spell requirements ("should" in the text).
- Whether the mists on the road from the horse behave as the files say this early (`verify`).
- Exact place of the valley doorway as seen by the player (`verify`).
- Nine or ten Twinkling Titanite: `12-38`, `12-161`, `13-122`, `14-28` name four Pursuer-type drops, the placement data shows three.
