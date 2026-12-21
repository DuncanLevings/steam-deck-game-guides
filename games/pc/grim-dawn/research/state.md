# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md. Installed: Grim Dawn **v1.3.1.2** (Steam build 26655545), all expansions + Crucible; **Grimarillion v98** installed 2026-12-20 in `mods/grimarillion` (data.md §1). The "1.3.2.0" mention was wrong for the owner's build.
- Current stage: 2, research (intake checkpoint passed 2026-12-18)
- Last updated: 2026-12-20
- Completed: faction vendors (data.md §6); Grimarillion check for the Ritualist (items: Medusa's Sash; beyond items: free respecs, Apples of Idunn relic; build-notes); levelling-source survey (B002); scaffold; intake research (intake/*.md); Grimarillion install; **data.md** (vanilla + Grimarillion databases extracted, tables generated, 6 checks, Grimarillion diff); the three open intake checks (below).
- Answers to the intake's open checks (data.md §4-5):
  - Shattered Realm in Grimarillion: kept, plus additions (extra floor, items, D3 nemesis bosses, opt-in Boss Rush/Lootable toggles). The 2023 "chunks removed" claim is false for v98.
  - New gap: Grimarillion's world map lacks **Drang'Gal Fortress** (Fangs roguelike): achievements GDX350-353 can't be done there. Owner accepts the gap (2026-12-20): exclude them in coverage.json with this reason.
  - Fangs of Asterkarn starts once Act 4's "A Forgotten Evil" is in progress or done: "Trouble in Asterkarn" → Scout Avins, Fort Ikon → northwest into Frostveil Highlands. No level gate.
  - Ritualist build in Grimarillion: every named skill and item exists. Only Bone Harvest's damage is cut (~36-38% vitality; the build uses it as a proc trigger). Both GrimTools sheets now checked: all 22 skills, 13 constellations and 15 gear slots exist; only small Grimarillion differences (build-notes/ghol-acid-ritualist.md).
- Ritualist levelling: 11 Paikis sheets read; skill brackets for levels 10-100, levelling and final devotion orders and attribute split drafted and data-checked (build-notes → Draft levelling brackets; Draft devotion order).
- Source library started 2026-12-21 (source-manifest.md): W001 Japanese community wiki quest pages captured (first complete walkthrough); W002 Fandom wiki chosen as the second, readable in the built-in browser only; S001 GrimTools checklist captured (shrines, chests, point-giving quests), which settled the 13 quest skill points and 10 attribute points (data.md §7); S002/S003 listed for the systems sweep.
- Current task: Stage 2: stages.md from W001, cross-checked act by act against W002 in the built-in browser.
- Open gaps and consequences:
  - Grimarillion v98 loads from Custom Game (owner, 2026-12-20).
  - Achievements in Grimarillion: in-game test still needed; 236 achievement tags vs 234 on Steam (data.md V6).
  - Drang'Gal Fortress: gap accepted by owner (GDX350-353 excluded); 3 frozen underground levels missing, content unknown.
  - Grimarillion moves some monster-infrequent drops; per-item check for build gear.
  - Grimarillion v98 changelog not read (in-game patch notes are a placeholder).
  - Deck: Playable (not Verified), ProtonDB Platinum; official Steam Input layout reportedly broken (intake/game.md §6).
- Sources or private captures unavailable: Grimarillion Discord (private), exophase (403). Fandom wiki and Nexus work in the built-in browser only (no direct or scripted requests to Fandom: auto mode blocked one, 2026-12-21).
- Next bounded tasks, in order:
  1. Owner, while playing: try the Drang'Gal Gate when reached; watch whether the first boss-kill achievement unlocks.
  2. Ritualist (build-notes/ghol-acid-ritualist.md → Open): drop sources for farmed pieces; Grimmest difficulty and any non-Grimmest option.
  3. Reputation thresholds and sources (vendor stock done, data.md §6; devotion cap 55 from playerlevels.dbr); validate the monster resistance table.
  4. Read Grimarillion's v98 changelog (Nexus, built-in browser) and diff the 11 remaining overridden scripts.
  5. Source library: core picks done (W001, W002, S001). Next: stages.md (W001 full review + W002 act by act), achievement guide (W001 Achievements page plus the game's own achievement text), systems sweep (S002 and one dedicated guide per system); then systems.md, builds.md survey (6-10 guides), device-compat.md, rates.md, coverage.json (full Steam list from the browser).
- Gate / owner checkpoint status: research gate not started.
