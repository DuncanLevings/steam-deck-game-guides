# Difficulty — The Legend of Zelda: A Link to the Past (vanilla USA 1.0, Redux)

Original summary, 2026-12-21. "Max difficulty" is a fixed project rule (AGENTS.md); this file records what it can mean for a game with no difficulty menu. Source IDs: `source-notes/manifest-systems.md`. Claim IDs are permanent.

## What the game and Redux offer

- **DF-001 There is no difficulty setting in the game.** The manual summary covers saving, death, hearts, magic and keys and mentions no difficulty or mode choice; the only per-file choices are the three save slots. [S088] None of the other pages read (Wikipedia gameplay summary, Zelda Wiki Game Over page) mention one, and `data.md` DA-024 records that the code has no difficulty setting or harder mode. [S099, S075]
- **DF-002 Difficulty is the world, not a dial.** Enemy toughness is fixed in the code and rises by world: the same enemy type is set up with different hit points and contact damage in the Dark World. Examples read from the code: Keese 1 HP / damage group 0 in the Light World against 4 HP / group 5 in the Dark World; Rope 4 HP against 8 HP. [S092 bank_06.asm:1760 to 1810 `SpritePrep_Keese`, `SpritePrep_Rope`] After the first Agahnim fight the Light World also gains more patrols and different tree rewards. [S097] So the game's own "hard mode" is the Dark World; there is no lever to pull on top of it.
- **DF-003 The armour you can take is the only damage lever.** Green, Blue and Red Mail (full / half / quarter damage on most enemy groups; some groups ignore mail: 4/4/4 and 8/8/8). The Blue Mail (Ice Palace) and Red Mail (Ganon's Tower) are optional for the story but in the 100% scope. [S070; S092 bank_06.asm:23127 to 23141 `BumpDamageGroups`]
- **DF-004 Redux adds no difficulty option.** Its readme and optional patch list (original or larger bomb/arrow caps, mirror both worlds, move blocks indefinitely, start at full hearts, no low-health beep, Pikit cannot steal shields, pink hair, static tunic order, Triforce subtitle, FMV, Kakariko shortcut, green Agahnim) contain nothing that raises or lowers enemy strength; the default Redux changes that touch survivability are **fairies heal 8 hearts** and **larger bomb and arrow caps (60 and 99)**. [S093] The difficulty-lowering optional patches are start at full hearts and Pikit cannot steal shields; leave them off for max difficulty. A full Redux changelog is another agent's (`mods.md`); this is only what the Redux readme says on difficulty.

## What the community does instead

- **DF-005 Challenge rules are self-imposed and aimed at *fewer* resources, which conflicts with 100%.** The Three Heart Challenge (finish without gaining any Heart Container) is, per Zelda Wiki, **not possible in this game without a glitch** because the Pendants and Crystals appear only after the container is collected; "Low%" removes optional upgrades and healing items; "No Damage" takes no hits. [S084] A search turned up a minimalist-quest thread with similar rules (heart, upgrade, shield, tunic and bottle restrictions) but the page was not readable (HTTP 403, not retried), so it is a lead only. All of these shrink the 100% scope, so none is compatible with "collect everything".
- **DF-006 The community's own 100% definition.** The TASVideos "full inventory" category counts: every boss, all 10 boss heart containers, all 24 Pieces of Heart, all 7 Crystals and 3 Pendants, half magic, and the final tier of each item (Golden Sword, Silver Arrows, etc.); it excludes arrow/bomb capacity and dungeon-only items. That is a speedrun scope, not a difficulty rule, but it shows the same arithmetic used in `systems.md` SY-010. [S098]

## Options for "max difficulty"

| Option | Rule | Effect on the route | Verdict |
|---|---|---|---|
| A. As shipped (recommended) | Play the base game. The only difficulty is the game itself: the Dark World enemy set, the boss patterns, and no healing except what you find. Project defaults still apply (zero-loss soft reset on any death, no save states). | None. The route is written for the shipped game; boss and dungeon steps assume the player may carry the best gear the route has found so far. | **Recommended.** No source offers a harder in-game setting, and the owner's standing preference is not to play optional hardcore-style modes. |
| B. Fewer resources (Low% or three-heart variants) | Skip optional hearts, armour, bottles. | Breaks "100%". Excluded. | Reject. |
| C. Order-only discipline | Do the dungeons in the intended order with only the upgrades forced by progression, and pick optional hearts, armour, bottles and the pond after the dungeon they would trivialise. | The route would move every optional upgrade to after the boss it makes easier. Changes the order of most optional steps. Not a game mode; it only trades safety for tension. | Available as an **owner choice** if the owner wants hard bosses; not applied by default, since the 100% goal and the "zero-loss" reset policy already punish mistakes. |
| D. Redux difficulty patches | none exist | n/a | Not possible. |

## Recommendation and route effect

- **DF-007 Recommendation: Option A.** Play the shipped game on its only setting, with the project defaults (zero-loss reset on death, in-game saves only). It is the game's maximum difficulty by definition (there is no higher setting). The route then has **no extra mandatory prep**: bosses in each dungeon are calibrated from the best gear in the route up to that point, not from a level target (the game has no levels).
- **DF-008 Consequences for route and handbook.**
  - There is no grinding for power; the only grinds are for rupees (`rates.md`) and fairies/potions.
  - The handbook should teach: sword beam needs full hearts, armour tiers, mail ignores some groups, the Cape and Byrna, bottled fairies as the 'second life'.
  - Boss steps should say which items hurt it most (Ice/Fire/Bombos tables are `data.md`'s) and which bottles to bring. Healing between fights is allowed (the game's own systems).
  - In Redux the larger consumable caps, 8-heart fairies and 99 arrows make the game slightly easier; the owner has chosen Redux, so the guide should note the deltas but not remove them (`mods.md`).
- **DF-009 Open item.** Whether the owner wants Option C is a Stage 3 question; if yes, `endgame.md` EN-020 gives the latest sensible acquisition point for every upgrade, which is the input for that ordering.
