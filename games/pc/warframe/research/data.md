# Game data — Warframe

Snapshot 2026-12-31, Update 45 (Tau). The owner's PC has Steam build 27245542, never launched there. That build is the 9 December release; the game's launcher patches the rest, so the installed files may lag the live game.

## What was read

| Source | What it holds | Status |
|---|---|---|
| Public Export (content.warframe.com/PublicExport, English) | The developer's own published data: Warframes, weapons, companions, mods, arcanes, relics, recipes, star chart nodes, intrinsics, Nightwave | Downloaded and decoded |
| Official drop tables (warframe.com/droptables, dated 16 December 2026) | Every published drop chance, by mission, relic, bounty and enemy | Downloaded and decoded |
| Steam achievement page and global rates | 193 achievements with conditions and completion rates | Downloaded and decoded |
| Installed game files (`Cache.Windows`, .toc/.cache pairs) | Packed assets | Not decoded. The two official sources above publish the facts the guide needs |

Files, hashes and tools stay private in `source-notes/`: `data/2026-12-31/` (raw), `data/tables/` (decoded), `tools/decode.mjs`, `tools/achievements.mjs`. The first 16 hex digits of SHA-256 for the key files: Warframes `839464ac2e428837`, Weapons `627251fdfeada5b2`, Recipes `998e6cb0bd1cf5f8`, Regions `b99bf88cc8a49f9d`, Upgrades `013f2bf1a4c0db5a`, RelicArcane `3b7769284901587e`, drop tables `2573a0692ff6aea9`.

## Decoded tables and checks

Checked against the wiki's Total Mastery table, last updated for Update 45 (`wiki/mastery_rank.md`), and Steam's own count.

| Table | Rows | Independent check |
|---|---|---|
| frames | 129 | 121 Warframes, 5 Archwings, 2 Necramechs: all equal the wiki. The other row is an extra form, not a Mastery item |
| weapons, primary | 198 | 198 on the wiki |
| weapons, companion | 24 | 24 on the wiki |
| weapons, Archgun | 22 | 20 on the wiki; the export lists Mausolon three times |
| weapons, Archmelee | 8 | 8 on the wiki |
| weapons, melee | 228 | 239 on the wiki, which counts Zaws in this row |
| weapons, "Pistols" | 329 | Not a weapon count: the export files modular parts, Antigens and Mutagens here. 148 secondaries on the wiki. Must be split before use |
| companions | 35 | Not a Mastery count: it leaves out modular companions. The Mastery list in `acquisition.json` covers them all |
| nodes | 281 | 252 Origin System, 9 Höllvania and 12 Tau nodes: each equals the wiki's star chart page. The other 8 are Dark Refractory instances. Railjack's 33 nodes are not in this table; the export names only 10 of them, so the Railjack list comes from the wiki. The wiki states 308 in total, but its parts add up to 306 |
| mods, arcanes | 1,632 and 185 | Physical damage mods match the Update 45 notes (15 names checked). The export repeats some names with different values (which version each one is was not identified), so look mods up by id, never by name alone |
| achievements | 193 | 193 on Steam's rate list, all ids matched |
| drops | 62,873 lines | Not yet checked beyond a small look; includes blank separator lines |
| acquisition | 828 | Every Mastery item, with its source. Equipment Mastery adds up to 3,068,000, equal to the wiki total; 20 rows checked against their pages, and 18 more by the main session |

Unchecked tables are leads, not evidence, until the check is recorded here.

## Limits

- The export gives crafting recipes, not where a blueprint comes from. Sources come from the drop tables and the wiki.
- Quest names are in the export, but quest order and requirements are not.
- The game changes often. Re-run both tools and compare before publishing, and after each major update.
