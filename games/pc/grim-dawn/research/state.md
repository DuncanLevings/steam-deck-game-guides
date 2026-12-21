# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md. Installed: Grim Dawn **v1.3.1.2** (Steam build 26655545), all expansions + Crucible; **Grimarillion v98** installed 2026-12-20 in `mods/grimarillion` (data.md §1). The "1.3.2.0" mention was wrong for the owner's build.
- Current stage: 2, research (intake checkpoint passed 2026-12-18)
- Last updated: 2026-12-21
- Completed: faction vendors (data.md §6); Grimarillion check for the Ritualist (items: Medusa's Sash; beyond items: free respecs, Apples of Idunn relic; build-notes); levelling-source survey (B002); scaffold; intake research (intake/*.md); Grimarillion install; **data.md** (vanilla + Grimarillion databases extracted, tables generated, 6 checks, Grimarillion diff); the three open intake checks (below).
- Answers to the intake's open checks (data.md §4-5):
  - Shattered Realm in Grimarillion: kept, plus additions (extra floor, items, D3 nemesis bosses, opt-in Boss Rush/Lootable toggles). The 2023 "chunks removed" claim is false for v98.
  - New gap: Grimarillion's world map lacks **Drang'Gal Fortress** (Fangs roguelike): achievements GDX350-353 can't be done there. Owner accepts the gap (2026-12-20): exclude them in coverage.json with this reason.
  - Fangs of Asterkarn starts once Act 4's "A Forgotten Evil" is in progress or done: "Trouble in Asterkarn" → Scout Avins, Fort Ikon → northwest into Frostveil Highlands. No level gate.
  - Ritualist build in Grimarillion: every named skill and item exists. Only Bone Harvest's damage is cut (~36-38% vitality; the build uses it as a proc trigger). Both GrimTools sheets now checked: all 22 skills, 13 constellations and 15 gear slots exist; only small Grimarillion differences (build-notes/ghol-acid-ritualist.md).
- Ritualist levelling: 11 Paikis sheets read; skill brackets for levels 10-100, levelling and final devotion orders and attribute split drafted and data-checked (build-notes → Draft levelling brackets; Draft devotion order).
- Source library started 2026-12-21 (source-manifest.md): W001 Japanese community wiki quest pages captured (first complete walkthrough); W002 Fandom wiki chosen as the second, readable in the built-in browser only; S001 GrimTools checklist captured (shrines, chests, point-giving quests), which settled the 13 quest skill points and 10 attribute points (data.md §7); S002/S003 listed for the systems sweep.
- stages.md drafted 2026-12-21: W001 read in full for all 8 acts and 4 secret quests (263 claim rows), cross-checked against the game's 475 quest files and W002's quest index. Open there: 5 quests in the game files W001 doesn't list, Witch Gods, enemy levels, Grimarillion quest changes, W002 per-quest pages.
- stages.md second-source pass done 2026-12-21: W002's 185 quest pages agree with W001 on every point, bag and choice; W002 filled the missing reputation gates and rewards. Finding: all 55 devotion shrines need Rhowari Legacy (Honored with the Rovers).
- FoA second walkthrough done 2026-12-21: Namu wiki (W003) agrees with W001 on 26 of 48 FoA rows; 3 conflicts (Blood Rage giver, Legacy of War giver, Chillborn Curse outcome) and 13 single-source rows listed in stages.md.
- Enemy levels added to stages.md 2026-12-21 from GrimTools map data (S001, game-file derived), Normal minimum cross-checked on 5 W002 area pages; limit_area001-008 proxies found unused. Open: 13 areas with no value, Grimarillion map ranges.
- FoA single-source rows checked against the game's quest journals 2026-12-21: 12 of 13 agree (name and place corrections: Ravager's Redoubt, Noktukari, Akathon, Nadala, Grul'Thunn, Rinn'Valgoth; Toil and Trouble is done in Ugdenbog). Blood Rage and Chillborn Curse settled; Legacy of War's first giver still open; no FoA secret quest found.
- Achievements 2026-12-21 (achievements.md): coverage.json filled with 244 items (Steam's 234 + 10 in-game-only GDX350-359), reconciled title by title with Steam's page; 19 excluded (14 Hardcore, 4 Drang'Gal, Berserker beast form by owner decision 2026-12-21); methods mapped by group. Open: hidden caches method; W001 achievements page not read.
- Systems sweep 2026-12-21 (systems.md): game data plus three dedicated-source passes (source-notes/systems/, private). Finding: Drang'Gal Fortress is 1.3.2.0 content (playtest), and Burning Depths is in no source: GDX350-359 look unreleased in 1.3.1.2 (owner question `unreleased-dungeons`).
- Also 2026-12-21 (owner away, work continued):
  - Grimarillion v98 changelog read (data.md §8, source G001). Grimmest follows the Veteran switch (no off switch); nothing in v98 touches Necromancer or Shaman.
  - Ritualist drop sources settled: Grimarillion removes no source for any farmed piece (build notes).
  - Hidden caches settled from the data: 18 "Ancient Offerings" chests revealed by the True Sight potion, recipe at Revered with the Noktukari (systems.md §4).
  - Death penalty formula from the data; tombstone returns half (systems.md §1).
  - device-compat.md drafted (verified: false; on-device checklist); endgame.md first pass (superbosses thin); difficulty.md and missables.md drafted (compiled, no new research).
  - Faction choices per difficulty narrowed from W001: the Kymon/Vigil pick and the cult pick are made per difficulty (systems.md §2).
- Burning Depths GDX355-358 excluded as unreleased (owner, 2026-12-21): 23 exclusions in coverage.json.
- **In play (to-confirm.md):** `faction-choice-per-difficulty`, `crucible-wave-count`, `deck-on-device`.
- Current task: Stage 2: endgame.md second pass (superboss summon steps), then missables.md, difficulty.md, rates.md, builds.md survey, gate.md.
- Open gaps and consequences:
  - Grimarillion v98 loads from Custom Game (owner, 2026-12-20).
  - Achievements in Grimarillion: in-game test still needed; 236 achievement tags vs 234 on Steam (data.md V6).
  - Drang'Gal Fortress: gap accepted by owner (GDX350-353 excluded); 3 frozen underground levels missing, content unknown.
  - Deck: Playable (not Verified), ProtonDB Platinum; official Steam Input layout reportedly broken (intake/game.md §6).
- Sources or private captures unavailable: Grimarillion Discord (private), exophase (403). Fandom wiki and Nexus work in the built-in browser only (no direct or scripted requests to Fandom: auto mode blocked one, 2026-12-21).
- Next bounded tasks, in order:
  1. Owner, in play: the to-confirm items (Drang'Gal Gate, first boss-kill achievement in Grimarillion, Deck checklist).
  2. endgame.md second pass: superboss summon steps (Lokarr, Crate, Bourbon, N'Erfatal), drops, max SR shard, Crucible top wave.
  3. rates.md (from stages.md, systems.md and the build notes); review missables.md's single-source items.
  4. builds.md: survey 6-10 build guides (docs/research/grim-dawn-build-survey.md is the worked example) plus the Ritualist section.
  5. Validate the monster resistance table; Witch Gods; the 13 map areas without levels.
  6. gate.md, then the research-gate review with the owner.
- Gate / owner checkpoint status: research gate not started.
