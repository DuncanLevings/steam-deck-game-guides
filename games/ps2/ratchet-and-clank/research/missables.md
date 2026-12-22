# Missables — Ratchet & Clank (2002)

Short answer so far: **nothing collectible appears to be permanently missable.**

| Item | Finding | Evidence |
|---|---|---|
| Planets | Any previously visited planet can be revisited from the ship. | S007 F06 |
| Gold bolts, skill points | Kept through Challenge Mode; the post-win "go back" keeps the final level's gold bolts and its skill point. | decomp pause.c:4720-4770, 7195-7262 (difficulty.md C-CM-6/7) |
| Gold weapons | 5 in the story (Gemlik room), all 10 in Challenge Mode. Not missable, but the Challenge Mode ones require starting it. | S007 F04 |
| RYNO | Sold on Rilgar for 150,000; can be bought later. | S007 F04 |

## Open (must settle before the route)
- Whether every area stays reachable after its story: Gemlik Base, Drek's fleet and the final Veldin level (S007 F02 says Veldin's full plateau opens only at the end; "go back" exists).
- Which gadgets/items are *not* kept in Challenge Mode (`preserved_item_available_indices`, decomp) and whether any coverage item depends on them.
- Anything one-time inside missions (e.g. Gemlik cargo ships for Sitting Ducks: S007 says 7 can be hit during the Qwark jet fight or later with the Visibomb Gun, so not missable).

## Walkthrough merge (S002, S003, S004)

No walkthrough flags a permanently missable collectible, gold bolt or weapon. What is limited **within one playthrough** (Challenge Mode brings them back):

| Item | Window | Evidence | In 100% scope? |
|---|---|---|---|
| Skill point Sneaky | kill every sentry on the Drek's Fleet Hologuise route before that mission ends; they do not respawn | S007 F01 (#28); S003 L1996-2003 and S001 L1263-1268 give the kill-all condition | yes |
| Blarg warship interior | gone once the self-destruct runs (crates and enemies only, no gold bolt or skill point) | S004 L359-370 (single source) | no |
| Bosses (Alien Queen excepted: she respawns, S007 F01) | Snagglebeast, Qwark, Drek are fought once | S002-S004 boss sections | story; no missable reward known |
| Raritanium | consumed when traded for the Persuader | S002 L4389-4393 | matters only if an "own everything" check counts it |
| Abridged Novalis (RA) | get the courier ship without crossing the bridge or triggering its cutscene: first visit only | R-A01 L56 | only if the RetroAchievements set is chosen |
| Alright Where's My Damn Tang (RA) | 30 kills of non-respawning Gemlik enemies without weapons or melee; the pool may run out | R-A01 L1650 | RA only; **to confirm** |
| Pop Ya Some Small Ones (RA) | kill both Batalia bolt thieves before they escape; whether they return is unknown | R-A01 L1637 | RA only; **to confirm** |

Still open: whether the Orxon Screamer (skill point Sniper) comes back after it flies off (S001 L1122, S002 L3893 say it leaves); whether Gemlik Base stays revisitable after Qwark (S001 and S002 assume so for the gold bolt and weapon room).
