# Research gate: Dark Souls II, Scholar of the First Sin

Checked 2026-12-26. **Approved by the owner 2026-12-26: all picks, with the Sorcerer (S4) as the main build instead of S1.** Each phase still gets its own research pass before it is written.

| Area | State | File |
|---|---|---|
| Game data | Vanilla install decoded; items, shops, drops, bosses, enemies, spells, rings, covenants. Thin checks are named in the file | data.md |
| Route, areas, bosses | 41 bosses, all bonfire names checked; two full Scholar walkthroughs plus a third staged one (Steam 3131766994) | stages.md |
| Quests, covenants, missables | Mapped, conflicts settled from event data where possible | missables.md |
| Achievements and unique items | 38 of 38 have an offline method; exact Steam wording recorded | endgame.md, ../coverage.json |
| Systems | Mapped | systems.md |
| Farms | Two needed for achievements | endgame.md section 10 |
| Builds | 15 surveyed, 6 offered | build-candidates.md |
| Mods | Read from their pages, files not opened | mods.md |
| Device | Deck Verified, ProtonDB Platinum; nothing tested on the owner's Deck | device-compat.md |

## Settled at the gate

- Wellager's three spells need the third playthrough (DATA flag 100110). Two full playthroughs plus part of a third.
- Gathering of Exiles: seven people move in, the event checks eleven residents. Both counts were right.
- Boss resistances for almost every fight come from `data/van/boss-resist.txt` (higher = less damage). Mean: lightning 27, magic 32, fire 34, dark 35. This backs the lightning build and replaces the web weakness lists.
- PlayerCommonParam holds 0.05 and 0.5, which fits 5% health lost per death down to half (INFERRED).

## Gaps the owner would accept

1. Nothing played or tested on the Deck. Times are estimates
2. Respawn limit: 12 to 15 kills; no value found. Text will say "after about a dozen"
3. Whether Company of Champions keeps enemies respawning is WEB, with one page against. The medal farm has Bonfire Ascetics as its fallback
4. Mad Warrior's spawn chance is unknown (web: 10% to one in three), so that farm is 3 to 10 hours
5. Aldia's exact triggers for the second ending come from one wiki
6. How enemy attack grows by playthrough isn't decoded
7. 18 item names have no source: 11 duplicates, 7 apparently unobtainable
8. Wiki pages were read through a summariser. PSNProfiles, GameFAQs and two trophy forums refuse automated reading; not needed so far
9. Achievements while Steam is offline: one guide says they are lost. Check before the Deck is used offline (untested)

## Decisions for the owner

- Playthroughs: two full, a third to Wellager (achievements), carrying on to Vendrick for the last boss weapon
- Left out: Lingering Dragoncrest +2 and Ring of Thorns +2 (online only), two cut Illusory rings. No-death and no-bonfire rings as optional challenges
- Company of Champions: offered once Lucatiel's and Benhart's quests are done
- Builds: S1 to S6; main S4 Sorcerer (owner: has played a rapier build before)
- Mods: Lighting Engine off; icon textures and FPS Unlock (screen fill) as optional toggles
