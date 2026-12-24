# Missables, deadlines and points of no return — Majora's Mask 3D (3DS, USA)

Original summary, Stage 2, 2026-12-24, coverage agent. Claim IDs `MI-nnn` are permanent. Sources as in `stages.md` (S001 to S006), `systems.md` (S050 to S060; S060 is the cartridge's US message file, cited by message id, never quoted), `mods.md` (S100 to S112), `data.md` (DATA-) and S300 (`source-notes/manifest-cov.md`). Coverage ids are in `coverage.json`.

Grades: **game text** (S060), **data** (decoded scenes), **official** (Nintendo e-manual S050/S200), **2 sources**, **1 source**, **lead**.

Policy context: in-game saves only (owl and quill statues), zero-loss (soft reset on any death), every optional grind skippable.

## Summary

Nothing in `coverage.json` is permanently missable. Every event, prize and collectible comes back after the Song of Time, and everything tracked is kept once earned (masks, songs, hearts, remains, upgrades, bottles, Great Fairy gifts, notebook entries, owl statues, Tingle maps, fish records). The real risks are **cycle deadlines**: work that only counts if finished, delivered or banked before the cycle ends. Missing one costs a repeat cycle, never the item. Three things can actually lose progress: (1) the moon falling or a reset after the last statue save, (2) items stolen by a Takkuri and not bought back, (3) the v1.0 Honey & Darling sword bug on the owner's card (MI-040).

## The three-day reset

| ID | Point | Detail | Sources | Grade |
|---|---|---|---|---|
| MI-001 | Kept by the Song of Time | Bank balance, masks, songs (not the Scarecrow's Song), Kokiri or Gilded Sword, shields, bow and arrow types, Hookshot, Lens, Pictograph Box, bags, quivers, wallets, bottles (empty), Boss Remains, hearts and pieces, Great Fairy gifts, dungeon maps and compasses, notebook entries, owl activations, Tingle maps | SY-013; S054 three-day table; S050 p6 | official for the principle, 2 sources for the list |
| MI-002 | Lost by the Song of Time | Wallet rupees, ammunition, bottle contents (incl. Gold Dust, fairies, Chateau Romani), Moon's Tear, title deeds, Room Key, letters, pendant, Powder Keg, keys, **undelivered Stray Fairies** (Clock Town's too), temple and world progress, Razor Sword (back to Kokiri), Chateau's unlimited magic, the Scarecrow's Song | SY-012; S054 three-day table; S050 p6 | 2 sources; Stray Fairy loss settles stages G-07 for routing |
| MI-003 | Moon falls | Back to Day 1 with the inventory of the last Song of Time and **no save**: everything since the last statue save is gone too. With in-game saves only, save at a statue before every risky late-cycle task | SY-014; SY-022; S050 p6 | official |
| MI-004 | The Song of Time doesn't save (vanilla) | Saving is only at owl and quill statues; the song and the moon's fall don't save. **Project Restoration** adds an optional save prompt after the song (defaults to No; MOD-040), so the reset can be saved in that setup only | C-09 resolved; SY-020 to SY-022; DC-050; MOD-040 | official (S050/S200, S207) |
| MI-005 | Game Over | No health and no bottled fairy restarts you at the dungeon entrance or the area's entry point with the cycle intact; no save is loaded. The owner's zero-loss policy soft-resets to the last statue save instead | SY-024; DF-002; S050 p6 | official |
| MI-006 | Bank before every reset | The bank is the only way to carry rupees. Deposit before the song; 200 gives the Adult Wallet, 5,000 the piece, cumulative across cycles | SY-160; S060 0x516C, 0x516D | game text |

## Things that only count inside one cycle

Each must be finished, delivered or used before the Song of Time; missing it means repeating the chain next cycle. None is permanent.

| ID | Chain | Deadline inside the cycle | Coverage ids | Sources | Grade |
|---|---|---|---|---|---|
| MI-010 | Stray Fairies | All 15 of a temple collected and delivered to its fountain in one cycle; carried fairies vanish at reset | `sf-*`, `gf-*` | SY-015; S054; S050 p6 (fairy count screen) | 2 sources |
| MI-011 | Spider Houses | All 30 tokens in one day. **Oceanside: clear it on Day 1** — Day 2 pays 50 rupees, the Final Day 20 (C-05) | `gs-*`, `mask-truth`, `upg-giant-wallet` | S060 0x113B, 0x1140, 0x516E, 0x51B0, 0x51B1; D06 | game text |
| MI-012 | Gilded Sword | Razor Sword (100) handed in Day 1, Goron Race won (spring) and Gold Dust given by Day 2; collect on the Final Day. Razor and Gold Dust are lost at reset | `equip-gilded-sword`, `bottle-goron-race` | ST-082; SY-130; S060 0x5191, 0x5192 | 2 sources |
| MI-013 | Anju and Kafei | One cycle, schedule in stages.md ST-102 (times settled in C-07). Keaton Mask and the Mama letter come Final Day afternoon; then **either** Madame Aroma (Chateau bottle) **or** the Postman (Postman's Hat): one per cycle, so two cycles for both | `mask-kafei`, `mask-keaton`, `mask-couples`, `mask-postman-hat`, `bottle-aroma-chateau`, `nb-anju-*`, `nb-aroma-search`, `nb-postman-delivery` | ST-100 to ST-102; S060 0x5141 to 0x514E; S051 checklist | 2 sources |
| MI-014 | Old lady and the Kafei chain | Stopping the Night 1 thief (Blast Mask, Big Bomb Bag at the Bomb Shop, All-Night Mask on the Final Night) is reported to break Anju and Kafei that cycle (S001, S006, S054). Do them in different cycles; the masks stay | `mask-blast`, `mask-all-night`, `upg-big-bomb-bag` | ST-101; SY-125; EG-021 | 3 sources (S051 silent); routing settled |
| MI-015 | All-Night Mask needs the Giant Wallet | 500 rupees on the Final Night; Grandma's two pieces need the mask (Day 1 or 2 of a later cycle) | `mask-all-night`, `hp-grandma-*` | ST-028, ST-029; DATA-008 | data (price) |
| MI-016 | Romani Ranch | Milk Road boulder blasted with a Powder Keg on Day 1; balloon game Day 1; barn defence from 02:00 Night 1 (game text); Cremia's escort Night 2 only if the barn held | `song-epona`, `bottle-alien-defense`, `mask-romani` | ST-090 to ST-093; S060 0x515A, 0x515C | game text |
| MI-017 | Gorman's milk (3DS) | Troupe Leader's Mask already owned (Night 1 of this or an earlier cycle); Gorman upstairs in the inn before noon Day 2 (inn opens 08:00, C-10); milk from the brothers after 12:00; delivered within 2 real minutes, no Soaring | `bottle-gorman-milk` | ST-106; SY-138; S060 0x1813, 0x511A | 2 sources plus game text |
| MI-018 | Three-day minigames | Honey & Darling and Deku Playground: a win on each of Day 1, 2 and 3 of one cycle. Lottery: one win per day (notebook) | `hp-honey-darling`, `hp-deku-playground`, `nb-lottery` | S060 0x5172 to 0x517E | game text |
| MI-019 | Healed-region tasks | Koume's cruise, Deku Princess and Butler race, swamp frog (after Odolwa); Goron Race, keg test, smithy, Gilded Sword, spring chest, frog choir (after Goht); fisherman's game (after Gyorg) — all inside the cycle the boss is beaten. Each temple's entrance gives a boss warp for later cycles | `bottle-koume-cruise`, `mask-scents`, `hp-frog-choir`, `hp-goron-road-spring-chest`, `hp-fisherman-jumping` | SY-016; ST-005 | 2 sources |
| MI-020 | Frog choir | Laundry Pool frog, Woodfall and Great Bay temple frogs (after each Gekko), swamp frog (purified), then spring Mountain Village. S006 says all in one cycle with Goht beaten; the notebook records each frog separately. Plan it in one cycle as the safe reading | `hp-frog-choir`, `nb-frog-choir` | ST-083; S060 0x5193 to 0x5197 | 1 source for the one-cycle rule |
| MI-021 | Title-deed chain | Moon's Tear to Land, Swamp, Mountain and Ocean deeds in one cycle; deeds lost at reset. The heart pieces behind deed trades (HP-14, HP-21, HP-34, HP-35) and the toilet hand (HP-04, takes a deed or letter) are taken along the chain | `hp-tourist-center-roof`, `hp-goron-village-ledge`, `hp-zora-hall-lulu-room`, `hp-ikana-canyon-ledge`, `hp-inn-toilet-hand` | ST-182; S060 0x5167 to 0x516B | game text |
| MI-022 | Scarecrow's Song | Taught again in each cycle that needs it (HP-28, HP-29) | (excluded) | SY-012 | 2 sources |
| MI-023 | Pictograph contest | Only while the swamp is poisoned: before Odolwa in that cycle (repeatable after a reset) | `hp-pictograph-contest` | ST-044; S051 checklist | 2 sources |
| MI-024 | Don Gero's Mask | Hungry Goron only in winter Mountain Village, before Goht that cycle (repeatable after a reset) | `mask-don-gero` | ST-064; ST-183 | 2 sources |
| MI-025 | Graveyard nights | Night 1 Song of Storms, Night 2 Iron Knuckle piece, Final Night Big Poe piece: each only on its night (C-11) | `song-storms`, `hp-graveyard-night-2`, `hp-graveyard-night-3` | S060 0x51A6 to 0x51A8 | game text |
| MI-026 | Time-of-day windows | Kamaro 00:00 to 06:00; Rosa Sisters and Guru-Guru Nights 1 to 2; Curiosity Shop from 22:00; Postman's game Day 1 from 15:00 (C-08); Mayor's Residence 10:00 to 20:00; shops and galleries by their signs (S060 0x1809 to 0x1823) | various | ST-020; S060 signs | game text |

## Losses outside the reset

| ID | Risk | Detail | Sources | Grade |
|---|---|---|---|---|
| MI-030 | Takkuri thefts | The Termina Field Takkuri can take a bottle, a sword or other items; the Curiosity Shop sells them back at night (bottle 20, swords 50, Great Fairy's Sword 100, shield 20). Whether a reset restores an item never bought back is unsourced. **Rule: if anything is stolen, buy it back that night before resetting** (or soft-reset to the statue save). Stone Mask makes it ignore you; the money grind (RT-003) starts with a statue save at Milk Road | S060 0x009B to 0x009F; DATA-008; S051 monsters; S005 bosses | game text (buy-back exists); reset behaviour unknown |
| MI-031 | Like Like | Eats the Hero's Shield; buy another (Trading Post 80, Zora Shop 90). Mirror Shield isn't eaten per any source read | SY-132; DATA-008 | 2 sources |
| MI-032 | Razor Sword dulling | Dulls after 100 hits; irrelevant once it's reforged | SY-130 | 2 sources |

## Moon, ending and after the credits

| ID | Point | Detail | Sources | Grade |
|---|---|---|---|---|
| MI-035 | Entering the Moon | Oath to Order at the Clock Tower top after 00:00 on the Final Night with all four remains. A save statue stands on the Moon; save there before the children | ST-170; SY-170 | 2 sources |
| MI-036 | Giving away masks | The four children take 2, 4, 6 and 8 of the 20 non-transformation masks; the Fierce Deity's Mask needs all 20. The masks return after the credits | SY-126; ST-173; S060 0x51AB to 0x51AF; S051 Final Boss | 2 sources plus game text |
| MI-037 | After the credits | The game saves after the credits and the next load starts at Dawn of the First Day with everything, Fierce Deity included. So the ending loses nothing; any leftover work is done afterwards (and the Moon can be re-entered for unclaimed trials in a later cycle) | EG-027; ST-175; S051 Final Boss; S005 3ds-whats-new | 2 sources |
| MI-038 | Unclaimed boss Heart Container | Not described by any source read. Take it before the warp | — | lead |

## Version and mod notes

| ID | Point | Detail | Sources | Grade |
|---|---|---|---|---|
| MI-040 | v1.0 Honey & Darling sword bug | The owner's card is v1.0 (DATA-002) and must stay unpatched for Project Restoration (MOD-005). Nintendo's 1.1 fixed a glitch in Honey & Darling's games that could leave Link without a usable sword; reports tie it to hanging from a ledge during a game. Restoration keeps it (MOD-006). **Rule: save at a statue before Honey & Darling, play the games normally, and soft-reset if B stops swinging the sword** | MOD-006; S108; S300 (search summaries of the 1.1 notes) | official that the bug existed; trigger 1 source |
| MI-041 | Project Restoration timing | Inverted Song of Time runs at 1/3 speed instead of 1/2, except during the old lady's robbery, the barn defence and while Kafei is visible (MOD-039). Captain Keeta is faster (MOD-045). Neither moves a deadline; time budgets differ by mode | MOD-039; MOD-045 | mod source |
| MI-042 | Project Restoration saving | Optional save after the Song of Time (MOD-040): convenient, never needed. No coverage item is added, moved or removed by the mod (coverage.md CV-005) | MOD-040 | mod source |
| MI-043 | Glitches excluded | Restoration restores Infinite Sword Glitch, Mask Storage and Ocarina Dive (MOD-055); v1.0 has a bottle duplication (MOD-006). None is used | MOD-006; MOD-055 | — |
