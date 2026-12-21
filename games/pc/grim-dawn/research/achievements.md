# Achievements — Grim Dawn, 1.3.1.2 (Steam)

Status: **list complete and reconciled (2026-12-21); methods mapped by group; per-achievement step mapping waits for the route skeleton.** `../coverage.json` holds every item (244) with an original short description and either `steps: []` or an exclusion.

## Sources

- **D001 (game text):** achievement titles and descriptions from the game's text tags: base 72, AoM 50 (4 of them empty placeholders, GDX1047-1050), FG 55, FoA 59, Crucible 12 (`tags_survivalui`). Private: `source-notes/drafts/achievements-full.txt`, `source-notes/data/tables/achievements.json`.
- **S004, Steam community achievements page** (https://steamcommunity.com/stats/219990/achievements, read in the built-in browser 2026-12-21): 234 = base 72 + AoM 46 + FG 55 + FoA 49 + Crucible 12. Every Steam title matches a game tag (three spelling variants: "Speciality", "Sovereign of the Skies", "Tracker of Hounds"). Steam hides 6 base, 13 AoM, 8 FG and 14 FoA entries until unlocked; revealing them confirmed the match.
- **Not on Steam:** GDX350-359, the Drang'Gal Fortress (350-354) and Burning Depths (355-359) achievements, exist in the game text but not in Steam's FoA set (FoA on Steam = 59 - 10 = 49). They are kept in coverage as in-game entries; whether the in-game achievement panel lists them is to be confirmed while playing.
- **Blocked:** steamhunters.com (Cloudflare 403 in the built-in browser), not worked around. The W001 achievements page isn't read yet; it's the walkthrough cross-check for the methods below.

## Exclusions (23)

- **Hardcore-only (14):** base 017, 043, 045, 062, 072; AoM 009, 040, 044; FG 231, 243, 252; FoA 331, 354, 359. Owner never plays Hardcore (content-schema rule, owner 2026-12-17).
- **Burning Depths (4):** foa-355 to foa-358. The dungeon isn't released in 1.3.1.2 (owner decision 2026-12-21; systems.md §0); revisit when 1.3.2.0 ships.
- **Berserker beast form (1):** foa-308. Needs the Berserker mastery; owner chose to exclude it rather than add a character (2026-12-21).
- **Drang'Gal Fortress (4):** FoA 350-353. Not Steam achievements, and the dungeon is missing from Grimarillion's map (owner accepted the gap 2026-12-20).

## Methods by group

Coverage IDs in brackets. "Where" points at stages.md or a system still to research.

| Group | Items | Method | Where | Notes |
|---|---|---|---|---|
| Story completion | base-067, 068, 044; aom-029, 030, 031; fg-228, 229, 230; foa-328, 329, 330 | Finish each campaign's last main quest on Normal, Elite, Ultimate | stages.md, all acts | Ultimate is the route's endgame anyway |
| Named bosses (Normal and Ultimate) | base-013 … 025, 047, 053, 060, 061, 063 … 066, 070, 071; aom-010 … 023, 042, 043, 045, 046; fg-209 … 222; foa-310 … 321 | Kill the named boss; the Ultimate twin needs the same kill on Ultimate | stages.md boss columns per act | Several are optional dungeon bosses (Steps of Torment, Bastion of Chaos, Port Valbury, Ancient Grove, Tomb of the Heretic) |
| Story beats and one-offs | base-026, 027, 028, 046, 050, 051, 052, 054, 058, 059, 069; aom-001, 004, 007, 018, 019, 024, 034, 041; fg-201, 203 … 207, 223; foa-301 … 307, 309, 322, 323, 325 | Quest or event in the act | stages.md quest rows | base-046 (New Harbor peaceful) and the cult quests are choices: see below |
| Choices that exclude each other | aom-002 vs 003 (Barrowholm friendly or hostile); aom-005 vs 006 (old friend: talk or fight); fg-202 plus fg-224/225/226 (Revered with all three cults) | Make each side once | stages.md choices sections | Needs different choices on different difficulties or characters; whether the choice resets per difficulty is to be checked in stages.md before the route plans it |
| Cumulative counters | base-001 … 003, 006 … 008, 029 … 031; aom-032, 033; fg-232, 233 | Hero kills, total kills, items crafted | systems (handbook) | Tracked per character or per profile: to confirm. Ends of the scale: 250,000 kills, 2,500 hero kills, 1,000 crafts |
| Exploration counters | base-035 … 038, 055 … 057; aom-037 … 039; fg-234 … 236; foa-332 … 334 | One-shot chests (40), devotion shrines (65), lore notes (100) | S001 shrine and chest captures; lore notes not captured | 65 shrines needs Elite or Ultimate shrines on top of Normal's 55 (S001: Ultimate adds Hallowed Hill and The Hidden Path shrines) |
| Levels | base-039 … 042; aom-008 | Character level 10/35/50/85/100 | build brackets | |
| Factions | base-009 … 012; aom-025 … 028; fg-224 … 227; foa-326, 327 | Revered with named factions; Revered with 6, 9, 12 | systems.md factions (to write) | Hranaak faction (foa-327) not under that name in faction tags (data.md V5) |
| Crafting relics | base-032 … 034 | Craft a relic, a Transcendent and a Mythical relic | systems (crafting) | |
| Veteran mode | base-048, 049 | Veteran on: kill Warden Krieg before level 11; claim the Burrwitch rift | Act 1 | Route plays Veteran anyway (max difficulty); base-048 limits early levelling |
| Build-specific | aom-036 (18 pets at once); fg-208 (rush through 15 enemies); foa-308 (Berserker beast form) | Skill or mastery feature | build-notes | aom-036 fits the Ritualist. fg-208 needs a rush-type skill. foa-308 needs the Berserker mastery: excluded (owner, 2026-12-21) |
| Ascendant mode | foa-324, 335 … 347; foa-355 … 358 (Burning Depths) | Altar of Ascension, then Ascendant kills | systems (Ascendant) | foa-336 needs every material slot filled |
| Hidden caches | foa-348, 349 | Reveal 1 and 10 concealed caches | D001 (2026-12-21) | The 18 "Ancient Offerings" chests (17 areas plus one Ultimate-only), invisible until a True Sight cauldron potion reveals them; the aspect's recipe is sold at Revered with the Noktukari (systems.md §4 Exploration) |
| Shattered Realm | fg-237 … 242, 244 … 248 | Shards 2, 6, 10 on Normal and Ultimate; souls; essence stacks; shrines | systems (Shattered Realm) | Kept in Grimarillion (data.md §4) |
| Tomb of the Heretic | fg-249 … 251, 253 … 255 | Roguelike dungeon: event, boss, Riggs' associates and debt, seven Magi | systems (roguelike dungeons) | |
| Crucible | crucible-001 … 012 | Waves to 150 on each difficulty, score 10,000,000, defenses, blessings | systems (Crucible) | crucible-007 (Gladiator wave 150 with the 6th spawn point) is the hardest item in the list |

## Open

- Whether GDX350-359 appear in the in-game achievement list, and whether achievements unlock in Grimarillion at all (to-confirm: grimarillion-achievements).
- Per-difficulty reset of the exclusive choices; counter scope.
