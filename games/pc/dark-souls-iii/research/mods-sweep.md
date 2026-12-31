# Mod sweep, Nexus Mods (2026-12-31)

Read logged out in the built-in browser; optional cookies rejected. No login, captcha or refusal met. Nothing downloaded or tested. Every claim is WEB (author's page) unless marked INFERRED. No mod below is verified on the Deck.

## 1. Coverage

Site total: 1,690 mods (adult content hidden). 20 per page; larger pages are premium-only. Base URL `https://www.nexusmods.com/games/darksouls3/mods`.

| Listing | URL suffix | Read |
|---|---|---|
| Endorsements, all time | `?sort=endorsements` | pages 1-20, 400 mods (down to about 78 endorsements) |
| Last updated | `?sort=updatedAt` | pages 1-14, 280 mods, back to late Nov 2025 |
| Trending | game home page `/games/darksouls3` | first block only (6 mods). The list has no trending sort |
| User Interface | `?categoryName=User+Interface&sort=endorsements` | 60 of 138 |
| Gameplay Changes | same pattern | pages 8-10 (ranks 141-200) of 282; higher ranks fall in the all-time list |
| Utilities | same | 83 of 83 |
| Miscellaneous | same | 71 of 71 |
| Visuals and Graphics | same | 100 of 209 |
| Weapons / Audio / Creatures | same | 60 of 162 / 40 of 70 / 24 of 24 |
| Keyword searches | `?keyword=` pyromancy, spells, miracle, deck | little found (title-type matching, INFERRED) |

62 mod pages opened; posts tabs searched for Deck/Proton/crash on 10. Not covered: low-endorsement mods not updated in the last year and outside the lists above; most posts and bug tabs; model, armour and save categories (excluded).

## 2. Install rules that decide what combines

- `dinput8.dll`: Mod Engine 1 (Convergence, Cinders 1.15.0) and many small DLL mods want the same name. Only one fits unless it chains others (Honest Merchant `dll=`, Lazy Loader id 677 v2.0.0, DS Mod Loader id 2148, Ashen Loader id 2487 v2, 22 Dec 2026). INFERRED: me3 can load several as `natives`, the cleanest route on Deck.
- Param mods (`Data0.bdt`) replace one file: one at a time, unless merged in Smithbox. Never with an overhaul unmerged.
- Proton: `dinput8` mods need `WINEDLLOVERRIDES="dinput8=n,b" %command%` (stated by Any Aspect Ratio; INFERRED for the others).
- All offline only. Game 1.15.2 unless noted; most pages state no game version.

Links: `https://www.nexusmods.com/darksouls3/mods/<id>`. "Route" = does the guide's route change. ME = Mod Engine.

## 3. Candidates

### Display and text

| Mod (id) | Version, updated | Install | Route | Combines / caveats / Deck |
|---|---|---|---|---|
| Any Aspect Ratio (2509) | 1, 23 Dec 2026 | dinput8 | no | Fills 16:10, skips intro, forces offline. Author gives Deck launch option; no user report |
| Keyboard Icons UI and 16x10 fix (2343) | 2.0, 18 Dec 2026, 1.15.2 | drag-and-drop | no | 16:10 and bar fixes; keyboard icons on by default (vanilla text mode exists). 38 posts |
| 16x10 UI Fixes (1832) | listing Jul 2024 | ME2/UXM | no | UI only; title claims Deck compatible |
| Compact menu 16x10 (2266) | 1, 5 Jun 2026 | ME2 + exe hex edit | no | Makes menus smaller; bad for a 7" screen |
| Numerical Weapon Scaling (2457) | 1, 26 Nov 2026 | param | no | Numbers instead of letter grades; 67 users |
| Better Descriptions (1859) | 1.53, 15 Sep 2026 | not read | no | Effects and softcaps in item text; more small text. 1.2k users |
| Unowned Equipment Indicator (2477) | 1.1.4, 11 Dec 2026 | dinput8, chains | no | Marks unbought gear in shops; 32 users |

No mod found that enlarges text or HUD.

### Controls

| Mod (id) | Version, updated | Install | Route | Notes |
|---|---|---|---|---|
| Analog and Movements fix (2519) | 1.5, 27 Dec 2026 | DLLs, not read | no | Analog walk speed, smoother turning at unlocked fps; 52 users |
| Disable Camera Auto-Rotation and Reset (2397) | 1, 11 Oct 2026 | dinput8 | no | 593 users |
| DS3 Enhanced Controls (2134) | 2.7, 31 Jan 2026 | DLL + in-game rebinds | no | Roll on press, separate sprint; Xbox pad or Steam Input |
| Dedicated Actions (2417) | 1.0.0, 26 Oct 2026 | ME external DLL | no | Kick and jump attack keys; suits Deck back buttons |

### Quality of life

| Mod (id) | Version, updated | Install | Route | Combines / caveats / Deck |
|---|---|---|---|---|
| DS3 Pause (2439) | 1.1, 16 Nov 2026 | dinput8 + exe it launches | no | Real pause, hold Back+Start. 234 users. A second exe under Proton is untested |
| Freeze Fix (2453) | 1.1, 29 Nov 2026, 1.15.2.0 | dinput8 | no | Removes a ~150 ms hitch every 2-5 min caused by copy-protection checks. Patches memory: soft-ban online |
| More Options At Bonfire (1837) | 1.0.0, 20 Oct 2026 | ME2 external DLL | yes: level, shop, smith, respec at any bonfire | Items toggle in `moab.ini`; works beside file mods. A Deck question (Oct 2025) has no confirming answer |
| Stakes of Marika (2167) | 1.0.1, 1 Aug 2026 | mod manager | slightly: no run-backs | 1.7k users. Posts report incompatibilities and one crash |
| Max Drop Rate, covenant and rare items (2126) | 1.0, 6 Dec 2025 | game files / ME | yes: farming steps collapse | 4k users. Not an item giver; only drop rates |
| Grinding and Farming No More (1795) | 1, 16 Jun 2024 | param | yes, large (10x to 50x souls) | Too big a change |
| Honest Merchant (607) | 0.4.2, 14 Jan 2023, 1.15.2 | dinput8, chains | yes: sells nearly everything | 205k users, 15 bug reports. Borders on item giver; do not offer for 100% |
| Infinite Respecs (2041) | 1.0, 29 Jul 2025 | ME2 folder | yes, for builds | Removes 5-per-cycle limit; Pale Tongue cost stays |
| Bonfire Additions (434) | 1.0, 27 Nov 2019 | ME script | slightly | Level and Estus anywhere; MOAB covers it |
| Intro skip: Fast Launch (1817) / skip-intro + fps (2174, 0.2.0) | Jan / Feb 2026 | menu folder or DLL / `d3dcompiler_43.dll` | no | 2174 tested on Linux Wine 11; redundant with 2509 |
| Remove Firelink fog gates (1764) | 1.0, Mar 2024 | UXM | no | Unpacking; not worth it |
| No Online NPC Invasions (1681) | 1.3, Jan 2026 | ME map files | yes, removes invaders | Breaks 100%; skip |
| The Missing Usefulness (2452) | 1.2.2, 27 Dec 2026 | not read | no | In-game map and quest tracker; overlaps the guide, spoils |
| DS3-Tweaks (2503) | 1.0.0, 24 Dec 2026 | not read | no | Start at a chosen NG+, FP regen; 46 users |

### Visual and performance

| Mod (id) | Version, updated | Install | Notes |
|---|---|---|---|
| Improved Post-Processing (2160) | 1.1, 6 May 2026 | ME2/me3 | No vignette, colour filter, heavy bloom or chromatic aberration. Not ReShade; INFERRED no frame cost |
| DS3 Upscaler (2426) | 1, 3 Nov 2026 | DLL in Game, F11 menu | FSR 2 for more frames on any GPU; DLSS irrelevant. 1.7k users; one "not working" post. Added shadows/AO cost frames |
| Map optimization, low end (1364) | v1, 2022 | files | Partial (mostly Pontiff area) |
| Performance Increase (1842) | 1.05, Aug 2024 | files + ReShade | Removes shadows; page itself says it may not work |
| TAA ReShade (1546) | 1.0, 2022 | ReShade | Too heavy (tuned on 1080 Ti) |
| No Floating Fog (2015) | 1.1, Feb 2026 | UXM + exe patch | Unpacking; skip |
| DS3LightingEngine (2514) | Dec 2026 | renderer | Path tracing; too heavy |

### Audio

| Mod (id) | Version, updated | Install | Notes |
|---|---|---|---|
| Modern Sound Overhaul (2053) | 1.2, Sep 2025 | UXM or ME | Spell, weapon, armour sounds; 721 users |
| Remastered Soundtrack (2402) | 1, 21 Oct 2026 | sound banks | Boss and menu music from the official release; 99 users |

### Weapons, spells, bosses with the route intact

| Mod (id) | Version, updated | What it opens | Caveats |
|---|---|---|---|
| Blades of Ashina (572) | 5.7, 16 Dec 2026 | Sekiro weapons with own movesets, magic, two classes, Afflicted no-Estus class, infinite respec, i-frame backstep | me3 (author's update); needs HoodiePatcher and Havok Crash Helper; 8 bugs; Deck question May 2026. 23.7k users |
| Vanilla Plus (534) | 2.8, 24 Dec 2026 | 15 new weapon classes, new spells, longer combos, infusion changes | Vanilla assets; install not read; 966 users |
| Darkdrift Reborn (525) | 1.0, Apr 2020 | **A blackflame-blade katana**, 20 Dex / 15 Int / 15 Fth: fits the black-flame swordsman main | Old; incompatible with other param mods; 3.7k users; not checked on 1.15.2 |
| Ds3 Powerstance (2494) | 1, 22 Dec 2026 | Dual wield any two same-class weapons | New, AI-assisted, 103 users |
| Hunter's Combat (498) | 1.0, May 2020 | Bloodborne trick weapons | 13 bugs, old |
| All spells use one slot (2044) | listing Aug 2025 | More pyromancy/miracle variety on low Attunement | Page not opened |
| Guard Parry (1813) | 1.1, 26 Nov 2026 | Timed-block parry, shieldless swordsman | 2.5k users |
| Boss Arena (1854) | 2.3, Sep 2025 | Refight practice | Own character slot only |

### Difficulty

| Mod (id) | Version, updated | Notes |
|---|---|---|
| Eclipse (2415) | 101, 24 Oct 2026 | Classic to Legendary; see below |
| Darker Souls (506) | 3.01, Dec 2024 | 3x enemy HP, reworked scaling, shields, infusions, passive FP |
| Ascended Mod RPG (362) | V12.5, Sep 2026 | "Extremely hard", new enemies and placements; UXM unpack |
| Easier: Comfort (536, 2020), Light Souls (2157, 2026) | | Against the max-difficulty policy |

### Randomisers

| Mod (id) | Version, updated | Notes |
|---|---|---|
| Static Item and Enemy Randomizer (361) | 0.4.1, 9 May 2026 | The standard; items and enemies separately; modifies static files. 128k users, 47 bugs; posts mention crashes. Route order breaks |
| Fog Gate Randomizer (551) | 0.2, Feb 2022 | Randomises area links; latest Steam patch only; 14 bugs |
| Item Randomiser and Auto-equip (241) | 5.0.1, Apr 2020 | DLL; 26 bugs; superseded |
| Enemy Randomizer (484) | 0.14 beta, Apr 2020 | ME1; superseded |

### Overhauls and big mods

| Mod (id) | Version, updated | Users | Verdict |
|---|---|---|---|
| Eclipse (2415), by the Cinders author | 101, 24 Oct 2026 | 389 | me3. Difficulty select, deflection, passive reinforcement, fewer bonfires, boss teleports and refights, class builder, new rings and armour. Same world, so a delta guide on the vanilla one. But two months old, few users, no Deck report, and passive reinforcement removes the upgrade-material route |
| Archthrones Demo (1765) | 1.1.3, 15 Mar 2025 | 200k | New world, bosses, weapons, spells. Demo only; 426 bug reports; needs its own guide from nothing |
| Champion's Ashes (488) | 2.8, 29 Mar 2025 | 68k | PvP-first; offline PvE value limited. (`mods.md` says nothing found: wrong) |
| Modern DS3 Experience (2046) | 1.23.0, 2 Oct 2025 | 4.4k | Vanilla-friendly: DS1 poise, all weapons buffable, ranged rework, FP ring. 566 posts |
| Hollow (537) | 3.4.0, Feb 2023 | 21k | Needs the old 1.15.0 exe; 22 bugs |
| Echoes of Boletaria (2227) | 1.5.1, 24 Oct 2026 | 744 | Demon's Souls reshaping; ongoing |
| Dark Dynasty (492) | 1.4.0.1, Jan 2021 | 5.4k | Dynasty Warriors crossover; dead |
| Pocket Souls (690) | 1.0.4.5, 2020 | 41k | Creature capture; a different game |
| Reforged (1358) | 1.2, 2022 | 1.9k | Predates current exe |

## 4. Recommendation

**Up to 8 on/off options** (all untested on the Deck):

1. Any Aspect Ratio
2. DS3 Pause (test the helper exe under Proton)
3. More Options At Bonfire (only the items wanted)
4. Stakes of Marika
5. Max Drop Rate (covenant farming)
6. Improved Post-Processing
7. Freeze Fix
8. DS3 Upscaler (FSR 2 only; test frame rate)

1, 2 and 7 all claim `dinput8.dll`: offer them only with a tested loader (me3 natives or Lazy Loader). Test that before writing install steps.

**Up to 5 worth their own guide** beside The Convergence and Cinders:

1. Eclipse: best fit for this project, revisit after a few updates
2. Archthrones Demo: most played; own short guide
3. Blades of Ashina: large enough for a guide section or delta
4. Modern DS3 Experience: delta guide
5. Vanilla Plus: delta guide

**For builds:** Darkdrift Reborn (black-flame main), Blades of Ashina, Vanilla Plus (casters and new weapon classes), Infinite Respecs (several builds on one character), All spells one slot (caster variety).

## 5. Unknown

- Deck behaviour of every mod: no confirming report found anywhere read. Only general me3 Linux support (https://github.com/garyttierney/me3) and one Flatpak desktop guide for Convergence + Seamless Co-op (https://jeefy.dev/post/2025-12-18-ds3-mods-flatpak/), which also reports a "path too long" bug under Proton fixed by a shorter library path.
- No me3 compatibility list for DS3 found (one web search).
- Install method or game version where marked "not read" or not stated.

## Overhaul pages read by the lead, 2026-12-31 (Nexus pages, WEB)
- Blades of Ashina: no enemy or map changes ("a cool gear pack"); Sekiro gear sold by Issei at Firelink; Afflicted class without Estus; covenant drop chance three to four times; infinite respec; can start mid-playthrough. Fits as an optional mod with its own build on the finished guide, not a separate route.
- Modern DS3 Experience: poise like the first game, everything buffable, hexes on both stats, bonfire menu, covenant items sold by the Handmaid, second boss trades for souls only (no NG+ needed), fewer materials, Jailers no longer drain health, fall damage -80%. Same maps. Mostly easier.
- Vanilla Plus: 15 weapon classes, new spells, combos to 4 hits, 23 downloads files; details hidden in spoilers, not read.
- Archthrones demo: five new worlds, 17 bosses, voiced quests, non-linear, guard counters and deflection; page says Steam Deck/Linux works; 426 bug reports.
