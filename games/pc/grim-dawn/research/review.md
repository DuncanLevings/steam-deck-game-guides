# Stage 5 review pass — Grim Dawn (2026-12-21)

Scope: 60 phase files, `builds/ghol-acid-ritualist.md`, 13 handbook topics. 568 step definitions (1,386 compiled with pass copies): 38 grinds, 94 bosses, 69 `verify` flags. Mechanical checks by a private script (grinds, `affects`/`ifSkipped`, `missable`, areas and `at=`, `verify` wording and to-confirm listing, save-state text); the rest read file by file. No step ID was renamed, removed or reused.

Result: `npm run validate` 0 errors, no Grim Dawn warnings; `npm run content` run after the edits.

## Checklist

| # | Check | Found | Fixed | Left |
|---|---|---|---|---|
| 1 | Grinds have `est`, `grants`, `Done when:` | 0 | — | — |
| 2 | Bosses have prep / threats / plan; prep doesn't say what the boss does | 0 missing tiers; 24 prep leaks | 24 | 3 (see below) |
| 3 | Non-boss exact solutions in `:::plan` | 12 flagged | 3, then the secret-quest answers (21, 25, 27, 33, 08) | 0 |
| 4 | Skippable steps that affect others have `ifSkipped` + `affects` | 1 step had `affects`; 41 gaps | 35 steps now carry `affects` (7 also got `ifSkipped`) | 13 `ifSkipped` with nothing later depending on them: no `affects` needed |
| 5 | Missables have `missable=`, before the deadline | 11 → 7 missing | 7 added (18 total) | 5 (see below) |
| 6 | Areas: `ends=`, `at=`, play order, no early area end | 0 missing `ends`/`at`; 18 order or ends problems | 18 | 0 |
| 7 | `verify` records tried/remaining, ends "To be confirmed while playing", listed in to-confirm | 10 lacked the closing phrase; 9 not in to-confirm | 19 | 0 (none is about time or readiness) |
| 8 | No spoilers outside `:spoiler[]` in unreached content | ~20 in phases, ~25 in handbook | all listed below | 4 low-severity (see below) |
| 9 | No save states/rewind; retries say what to do | 0 | 2 wording fixes | — |
| 10 | Phase notes cover every phase | 02, 03-warden, 03-cleanup-* only via the Act 1 notes | — | 0 (Act 1 notes written) |
| 11 | Every mechanic a step or the build relies on has a handbook topic or database entry | 33 mechanics checked; 2 without a home (crafted potions, cooldowns) | 2 handbook sections; 186 `learn` links on steps that had none for the mechanic; 7 inline `hb:` links in the build | 1 partial (cooldown reduction as a stat) |

## Fixed

**2. Boss prep leaks** (forms/phases, attacks, tactics removed from prep; threats moved where needed): 05 Tirgan; 06 Grimmaw, Mind Reaper; 07 Messenger, Dravis, Korvaak; 11 Voldrak; 23 Gargabol; 26 Theodin, Allostria; 27 Root, Lokarr; 28 Siff; 29 Blackheart, Evernight; 31 Gruldir (and "they die when he does" moved from threats to plan), Scorv; 32 Prodromus; 33 Excremental, N'erfatal (phase order removed from body); 52 Igron, the Dread.

**3. Solutions in visible text:** 32 Black Lodge (riddle back-out trick moved to plan); 34 Sunken Reliquary (boss attack description cut); 22 Scorv hostile variant (attack list cut to resistances).

**4. `affects` added:** 34 Kymon/Order/Barrowholm/Nemesis → reputation and cleanup steps; 42 and 43 faction grinds → the count achievements, 44 twelve-faction check, Slith, Rhowari, Ravager; 44 dungeons → Revered → formulas, caches, twelve, N'erfatal prereqs; 44 caches → N'erfatal prereqs; 45 Ashes → awaken, ascend; 47/51 Realm → next Realm start; 50 materials → convert/ascend; 50 ascend and 53 farm → 54 reroll; 55 Aspirant/Challenger → Gladiator. New `ifSkipped` + `affects`: 07 pendant → 24 Daila; Hidden Path chain 16 Dreeg → Solael → 17 Bysmiel → 18 temple; 03 inventor → 34 Dangerous Curiosity; 23 Ravager choice → 48 Ravager; 42 Rhowari → 48 Avatar; 48 Essence → Callagadra; build Bloodsworn-free → Bloodsworn-fate.

**5. `missable=` added:** 13 hive (quest in log before the queen), 15 cannon claim (same session), 19 Creed report (same session), 20 Amala (before leaving Fort Ikon), 28 and 30 Keep it in the Family ending (quest before the shield), build Bloodsworn-free.

**6. Areas:** 04 plateau (removed the early "carry on" line); 06 chasm/Grimmaw (Vanguard arrival moved to Grimmaw); 07 throne `ends`; 10 new area "Back in the Undercity"; 11 Smuggler's Pass `ends`; 12 Deeps exit moved to the shrine step; 14 Darkvale village exit moved to the shrine step, quarry shrine moved before the Ravok report; 15 Etram before Bloodfeast's one-way exit; 26 Infestation/Allostria (way down moved to Allostria), Sanctum `ends`; 41 "fourth/four" → "fifth/five" (five boss steps); 44 key dungeons `ends`; 47 Realm `ends`; 49 Conclave `ends`; 50 area title (Malmouth smiths); 52 frozen north `ends` includes the Dread; 55 Crucible `ends`.

**7. `verify`:** closing phrase added to 04 urn, plateau stash, Hidden Refuge; 05 Titanovore, Dreeg report; 06 Grimmaw; 07 Sunward; 08 Yurrith; 21 Stormheart urn; 48 Essence. New to-confirm entries for those 04-07 items, 10 fragments and the build's Bloodsworn-fate.

**8. Spoilers.** Phases: area titles and `ends` naming bosses (07, 17, 21, 26, 27, 33), titles (01 Viloth, 11 Zarthuzellan, 19 Seal of the Loghorrean, 28 Ulfgarn), body reveals (13 Ballog'Nath, 14 Wraith of Sorrows, 26 Rodalgar/Hagalvar, 28 Obsidian Swordsman, 34 Gutworm), 44 "Questing Beast" in text and attributes. Handbook: Beronath, Callagadra, Stormheart, Chillheart, Story of D, Tomb of Korvaak, the Dread, Avatar, Ravager, Cast Off the Flesh wrapped (06, 08, 10, 11, 12, 13).

**9. Saves:** 01-basics now says the game saves as you play and on exit (matches 10-death-and-saves); 11-secrets' lost-soul retry says exit to the main menu and load again.

## Left, with reason

- **2:** threats that say an attack hits harder at range (11 Zarthuzellan, 13 Gollus, 16 Dreeg) and the Dread's "damage over time wears off fast": kept as attack properties; the plans hold the response.
- **3 (fixed):** secret-quest answers now sit in `:::plan`: 21 ghost (Salt Bag, circle) and pyre torch, 25 Loose Torch, 27 memento, urn spot, hidden door and the way on past the Edge of Reality, 33 carving trades, Patched Notes chest and the hill spot, 08 crate locations (first seal door, refuge, oasis, Abyd, valley, tomb). The visible steps keep the goal, `at=`, an area hint, conditions, missables and Done when. 08's maggot rules and 07's sarcophagus warning stay visible as conditions.
- **5:** 15 Manticore Venom timing, 24 Blazeheart (don't sell), 34 Barrowholm (can be befriended again), 13 crypt and 14 burn branches: not permanent misses, or already choices.
- **8:** 13 pledge's "Order's champion"/"Archon", 11 Ilgorr in a visible line, 23 Ravager form names in the choice step (the Ravager is Barrowholm's god, known by then), handbook 09's Nemesis list and 01/03's "Ascendant"/"Shattered Realm" mentions: mild, left.
- **10 (fixed):** the Act 1 notes for 02, 03-act-1-warden, 03-act-1-cleanup-crossing and 03-act-1-cleanup-burrwitch are in `phase-notes/01-act-1-devils-crossing.md` (second section). 00-setup is covered by `device-compat.md`.
- Mechanical-check notes: 8 `verify` texts name their sources ("the walkthroughs disagree", "the forum guide only") rather than saying "tried"; their to-confirm entries hold the Tried lines.

## 11. Mechanics coverage

Scanned every step and the build for mechanics they rely on. Each is explained in the topic named (or a database), and steps that lean on it now point there with `learn=` (first step per phase for devotion shrines and resistances, every step for the rest; at most two added per step) or an inline `hb:` link in the build.

| Mechanic | Where it's explained | Status |
|---|---|---|
| Difficulties, Veteran, enemy level ranges | 01-basics → Difficulty | covered |
| Riftgates, Personal Rift, Iron Bits | 01-basics → Controls & UI | covered |
| Levels, attribute points, masteries, mastery bar, modifiers | 03 | covered |
| Respecs (Spirit Guide, Tonic of Reshaping) | 03 → Respecs | covered; build links it |
| Skill cooldowns | 03 → Masteries (new bullet) and the skills database | **added**; cooldown reduction as a stat is not in the research (gap, low) |
| Devotion points, shrines (restore, corrupted), affinity, celestial powers and binding, refunds | 04 | covered |
| Rarities, affixes, item level versions, sets, components, augments, relics, monster infrequents, heroes | 05 | covered; build links it |
| Blacksmiths, blueprints, Mythical relics, the Inventor (dynamite, dismantle, Alteration) | 06 | covered |
| Crafted potions (cauldron, vials, aspects, True Sight) | 06 → Crafted potions | **added** (systems notes S5; phases 28, 44) |
| Awakening (Runed Orb), Soul Echoes and Fragments, rerolls | 06 → Awakening | covered |
| Ascension (Jornn), Altar of Ascension offerings | 06; 12 | covered |
| Damage types, resistance cap, difficulty penalties, resistance reduction, speed caps | 07 | covered |
| Pets (scaling, Pet Attack, keeping them alive) | 08 | covered |
| Reputation tiers, vendors, bounties, Writs, Mandates, infamy, Nemeses | 09 | covered |
| Faction choices (Kymon's Chosen or the Order, Outcast, Barrowholm) and the reputation lock | 09 → Choices | covered |
| Death penalty, tombstone, autosaves, reload for random spawns, shared stash | 10 | covered |
| Lore notes, one-shot chests, hidden caches, True Sight, Skeleton Keys, lost souls, monster totems, secret quests | 11 | covered |
| Shattered Realm (shards, Waystones, rewards) | 12 | covered |
| Crucible (difficulties, checkpoints, Tributes, blessings, mutators, sixth spawn point) | 12 → The Crucible | covered |
| Ascendant mode (Tempest Totems, Troves, Voidmarked chests, the Dread) | 12 | covered |
| Key dungeons | 12 → The key dungeons | covered |
| Superbosses, Celestial Essence | 13; 10 | covered |
| Grimarillion's changes (spawns, Zeke, free refunds, crafters) | 02 (mod-only) | covered |
| Items, skills, devotions, factions by name | `data/` databases | linked (see audit.md → Linking) |

