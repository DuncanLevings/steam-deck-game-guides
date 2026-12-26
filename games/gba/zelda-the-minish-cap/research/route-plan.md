# Route plan — The Minish Cap (Stage 3 skeleton)

**Approved by the owner 2026-12-25.** Reborn difficulty: Wind if a Stage 4 check of the patched ROM clears the options-reset bug, otherwise Water.

Stage 3, 2026-12-25. Awaiting owner approval. Inputs: `gate.md` (approved 2026-12-25), `stages.md`, `missables.md`, `coverage.md` and `../coverage.json`, `systems.md`, `rates.md`, `endgame.md`, `difficulty.md`, `data.md`, `reconcile.md`, `mods.md`, `device-compat.md`. Phase stubs are in `../phases/` (planned steps in a comment in each), handbook stubs in `../handbook/`. Fusion numbers below are game ids (`fusion-NNN` in `coverage.json`), not the K numbers in `coverage.md`.

## Principles used

- **Story order (ST-001), with optional sweeps where a new tool opens them**: Kinstone Bag (03), Boots (07–08), Ocarina and Flippers (12–14), Lantern and the third Element (17), Cape (20), late fusions (21), Four Sword (22). Each Piece of Heart sits in the first phase where everything it needs is held. The one deliberate return trip is Mt. Crenel (14), which batches Grayblade (needs two copies), the Mole Mitts cave, Melari's beanstalk, the mountain Minish fusions and the Crenel Goron wall into one Ocarina warp.
- **Compounding unlocks first:** Big Wallet on the first town visit (03); the second and third wallets during the Boots errands (07–08), before the 600-Rupee quiver and bomb bag (12); the Boomerang right after the Big Wallet, because Stockwell only shows it after the wallet and the bomb bag only after both (reconcile R08); bottles 1–3 by phase 08 so every dungeon from the Fortress on starts with fairies in bottles.
- **Kinstone fusions are batched where partners stand.** Fixed fusions are done in the phase that visits their partner (mapping below). The 18 shared fusions (reconcile R01) can come from any fuser with a random slot, so every phase fuses whatever is offered, and five sweep steps (08, 12, 14, 17, 21) catch the rest. Shy fusers (30–60% offer chance, rolled on room entry, SY-013) are re-rolled by leaving and re-entering; that is intended and allowed (gate.md exploit classification).
- **Figurines are drawn once, after the credits, with all 136 in the pool (25–27).** From the decoded draw (SY-040, DATA-007), drawing 1–136 at pool 136 costs about **520 shells** expected, against about 600 for 130 before the ending plus 6 after, and 700–900 in batches along the route (RT-001, RT-002). An early batch while the chance is high costs almost nothing extra but saves nothing either, so the guide doesn't schedule one. Shells over 999 are lost, but the route's supply (about 1,400 from fusion chests, dungeon chests and the Cucco game, RT-003) is far more than the 520 needed, so nothing has to be spent early to avoid overflow. Every figurine gate (the 11 optional unlocks: dusty stall 03, Crenel Hermit 04, Postman and Goron Merchant fusions 08, golden enemies 04/12/21, ghost and Gina fusions 17, finished Goron Cave 20, Joy Butterfly 21) is met before the credits.
- **Max difficulty:** vanilla has no difficulty option (DF-001), so the route is calibrated for the game as shipped. Every dungeon phase from 15 on opens with a prep step (bottled fairies, a red potion once Syrup brews it, a charm for bosses) and every boss step will get a `:::plan`. With Definitive Edition on, the file is set to Hero (MOD-041) and those prep steps carry a variant (below).
- **In-game saves only.** Soft reset is A+B+Select+Start or R3 (Reset Content); a reload starts at the last named-location boundary (SY-120), which `02-basics` and `14-dungeons` teach. No step relies on anything else.
- **Times are planning budgets** from `rates.md` and the two walkthroughs' chapter lengths; no source measures them. Each phase is 40–90 minutes.

## Phases

| # | id | Title | est | Gains | Deadline handled |
|---|---|---|---|---|---|
| 0 | 00-setup | Setup | 30m | ROM check, RetroArch + mGBA, lockdown, L3 menu, R3 reset, R4 guide, new file | — |
| 1 | 01-picori-festival-and-minish-woods | The Picori Festival and the Minish Woods | 50m | Smith's Sword, Small Shield, Jabber Nut, 2 PoH | — |
| 2 | 02-deepwood-shrine | Deepwood Shrine | 60m | Gust Jar, Earth Element, HC 1, 2 PoH | — |
| 3 | 03-kinstone-bag-and-first-fusions | The Kinstone Bag and the first fusions | 70m | Bombs, Kinstone Bag, fusion 050 + PoH, Spin Attack, wallet 300, bottle 1, 3 Wind Crests, dusty stall (figurine) | — |
| 4 | 04-mount-crenel | Mount Crenel | 70m | Grip Ring, 2 PoH, bomb bag 30, Crenel Hermit, fusion 059 (golden Tektite), Wind Crest | — |
| 5 | 05-cave-of-flames | Cave of Flames | 70m | Cane of Pacci, Fire Element, HC 2, PoH | — |
| 6 | 06-white-sword-and-the-first-infusion | The White Sword and the first infusion | 60m | White Sword (2 Elements), Rock Breaker, 2 PoH | — |
| 7 | 07-pegasus-boots-and-lake-hylia | Pegasus Boots and Lake Hylia | 60m | Pegasus Boots, Dash Attack, wallet 500, fusions 051/041/098 (Goron Cave opened), 2 PoH | — |
| 8 | 08-boots-side-quests | Boots side quests | 85m | Boomerang, wallet 999, bottles 2–3, 14 fusions, Goron quest start, 3 Tingle trees, PoH | **Gregal's rescue** (MI-001) |
| 9 | 09-castor-wilds-and-wind-ruins | Castor Wilds and the Wind Ruins | 60m | Bow, 3 gold fusions, Wind Crest, fusion 039, 2 PoH | — |
| 10 | 10-fortress-of-winds | Fortress of Winds | 85m | Mole Mitts, Ocarina of Wind, Lake Hylia Wind Crest, HC 3, PoH | — |
| 11 | 11-library-books-and-flippers | The library books and the Flippers | 75m | Power Bracelets, Flippers, Goron wall fusion 037, PoH | — |
| 12 | 12-town-side-quests-and-tingle-trees | Town side quests and the Tingle trees | 90m | Magical Boomerang, Stockwell's quiver and bomb bag, oracles housed (Nayru, Din), Goron walls 042/038, fusion 100, 3 PoH, golden enemy i | Library fusion 084 (MI-005: recoverable, done here anyway) |
| 13 | 13-lake-and-waterway-heart-pieces | Lake and waterway Pieces of Heart | 75m | Peril Beam, 7 PoH, lily-pad fusions, fusion 023 (Wind Ruins beanstalk quiver), fusion-100 chest, golden enemy a | — |
| 14 | 14-mount-crenel-revisited | Mount Crenel revisited | 65m | Roll Attack, 3 PoH, 7 fusions incl. Goron wall 043, golden enemy g, David Jr.'s and Meenie's chests | — |
| 15 | 15-temple-of-droplets | Temple of Droplets | 90m | Flame Lantern, Water Element, HC 4 | — |
| 16 | 16-royal-valley-and-royal-crypt | Royal Valley and the Royal Crypt | 90m | Sword Beam (Grimblade), White Sword (3 Elements), quiver 99, PoH, Gustaf's Gold Kinstone, six graveyard fusions (Spookter, Dampé, Gina) | — |
| 17 | 17-lantern-sweep | The Lantern sweep | 60m | Remote Bombs, bomb bag 99, Simon's PoH, graveyard fusion chests; with Reborn, the oracle fusions and Joy Butterflies | — |
| 18 | 18-veil-falls-and-cloud-tops | Veil Falls and the Cloud Tops | 90m | 6 gold fusions, 2 Wind Crests, 2 PoH (f171, f161), Light Arrows | **Last chance for Gregal** before the whirlwind ride (MI-001, ST-141) |
| 19 | 19-palace-of-winds | Palace of Winds | 90m | Roc's Cape, Wind Element, HC 5, PoH | — |
| 20 | 20-cape-sweep-and-the-goron-cave | The Cape sweep and the Goron Cave | 70m | Down Thrust, 4 PoH (incl. Lake Hylia f8), Goron wall 047, sixth Goron, bottle 4 | — |
| 21 | 21-blade-brothers-and-wind-tribe-fusions | The Blade Brothers and the Wind Tribe fusions | 75m | 3 Joy Butterflies, 14 fusions, golden enemies c, f, 3 sword upgrades, Great Spin, PoH | — |
| 22 | 22-four-sword-and-last-fusions | The Four Sword and the last fusions | 90m | Four Sword, HC 6, 2 PoH (schoolyard, Veil Falls dig cave f77) + garden fountain f148, fusions 014/018/031 and the 18 shared, golden enemies d, e, h, Tingle Trophy | **Library closes** at the Four Sword (MI-002): check step first |
| 23 | 23-dark-hyrule-castle | Dark Hyrule Castle | 75m | — | — |
| 24 | 24-vaati-and-the-ending | Vaati and the ending | 40m | credits, cleared-file save | point of no return for the pre-ending state; save after the credits (ST-191) |
| 25 | 25-biggoron-and-figurines-part-1 | Biggoron and figurines, part 1 | 75m | Mirror Shield, figurines 1–100 | — |
| 26 | 26-figurines-part-2 | Figurines, part 2 | 60m | figurines to 125 | — |
| 27 | 27-carlov-medal-and-music-house | The Carlov Medal and the Music House | 75m | figurines to 136, Carlov Medal, last PoH, phonograph; strongest-state check | — |

**Total: 1,985 minutes, about 33 hours** (32.6 h without setup). Stage 4 data pass: 15 and 18 raised to 90m, step budgets trimmed so required and recommended steps fit every phase. Final Stage 4 placements, 2026-12-25 merge: the Crenel golden Tektite and David Jr.'s chest moved 12 → 14; f148 and golden d/e/h sit on 22's last-fusions step; Grimblade and the graveyard fusions moved 17 → 16.

Figurine phase split from the decoded odds at pool 136 (one shell per try): 1–100 about 181 draws, 101–125 about 163, 126–136 about 177; at 15–20 s per draw (RT-004) that is 45–60 minutes each.

## Big grinds

| Grind | Phase | Budget | Optional? |
|---|---|---|---|
| Figurines, 136 (SY-040, RT-001) | 25–27 | about 520 shells, 2.2–2.9 h at the machine | yes: skipping loses the Carlov Medal and the Music House Piece of Heart (19¾ hearts) |
| Shell top-up at Stockwell, 30 per 200 Rupees (RT-003) | 26 | 0–15 min | yes; only if the count in 25 is under about 600 |
| Kinstone pieces for 100 fusions (RT-020 to RT-023) | collected along the route; top-up steps in 12 (White Picolyte, grass and bombs) | 30–60 min total | the pieces themselves are not optional if the Tingle Trophy is wanted; each fusion step says what it grants |
| Anju's Cucco game, 10 rounds (RT-030, RT-031) | 03, 08, 12 | 15–25 min | yes (120 shells, 3 pieces, PoH at round 10) |
| Simon's Simulation | 17 | 5–10 min | yes (PoH) |
| Rupees for the quiver and bomb bag (1,200) | 12 | 0–20 min | not a grind if fusion chests are opened as they appear (RT-013); a top-up note in 12 |

Skipping adapts downstream through `ifSkipped`/`affects` in Stage 4: e.g. skipping a Forest Minish fusion drops its Piece of Heart step; skipping the Goron walls drops the fourth bottle and Biggoron; skipping figurines drops the Music House and the Medal; skipping the Great Fairy quiz leaves the quiver one size smaller.

## Missables and deadlines

| Missable | Handled | Deadline |
|---|---|---|
| **Light Arrows** (MI-001) | 08: Stranger's fusion (015), warp, pull the ghost off Gregal (`missable=`). 18: a last-chance step before the whirlwind ride (`missable=`) | The game allows it until the Wind Tribe tower after all five cloud fusions (R02); the route keeps the walkthroughs' earlier deadline as a margin |
| **Library closes** (MI-002) | 12: Librari's fusion (084). 22: a check step before placing the fourth Element | The Four Sword. Only minor items are lost (MI-004 belongs to the Flippers quest, MI-005 can be redone at Lake Hylia) |
| Boss Heart Containers | each dungeon's final step takes it before the warp | none (R03: it waits in the boss room) |
| Version trap (MI-007) | Reborn variant in 08 | Europe-only bug; see below |

Nothing else is lost for good (missables.md → Checked and not missable).

## How the patches change the route

Both are optional, mutually exclusive toggles; the owner plays vanilla. Route order is the same for all three setups. Patch text goes in `:::variant{when="mod:…"}` blocks, mod-only steps (`when=`) or the two mod-only handbook topics.

**Reborn (`mod:reborn`, mods.md MOD-001 to MOD-026, MOD-070 to MOD-073):**
- `00-setup`: a mod-only step to load the pre-built `Minish Cap Reborn.gba` (Europe base converted from the USA dump; its own `.srm`, MOD-060).
- **Mirror Shield earlier (MOD-016):** the trade is gated on an opening flag and the wait drops to 10 ticks, so with Biggoron awake (fusion 014, Four Sword) the shield is collected in 22 (mod-only step) instead of 25 (those steps get `when="!mod:reborn"`). Earliest point to be confirmed in the Reborn ROM in Stage 4.
- **Oracle fusions earlier (MOD-015):** Din, Nayru and Farore offer from story progress 5 instead of 7, so the three Joy Butterflies move to 17 (mod-only step) from 21 (`when="!mod:reborn"`), and the homeless oracle also offers her charm. The exact progress point is settled in Stage 4.
- **Figurines (MOD-013, MOD-014):** floors 45/36/27/18 and a 9,999 shell cap make phases 25–27 much shorter; variant text gives the new budget.
- **Library stays open (MOD-017):** the 22 check step gets a variant saying nothing closes.
- **Europe base (MI-007):** a variant in 08 says to finish Eenie's fusion without cancelling or leaving.
- Extra item slots, L+R Boots and L+Select Ocarina (MOD-010), fewer Ezlo hints (MOD-011), "Bow of Light" name (MOD-021), Rupee Like changes (MOD-018): handbook only.
- **Difficulty (MOD-019): owner decision needed.** Reborn has four levels; max difficulty would be Wind (4× damage taken, ¼ dealt, no heart or fairy drops). MOD-024 flags a possible bug where Wind resets options after a restart, and MOD-073 leaves open whether the levels live in the patch or in the tool's options. Proposal: Wind if the Stage 4 check clears MOD-024, else Water; the prep and boss steps get a Reborn variant either way.

**Definitive Edition (`mod:definitive-edition`, MOD-030 to MOD-056, MOD-080 to MOD-084):**
- `00-setup`: a mod-only step to soft-patch a copy of the hash-checked USA ROM (`Minish Cap DE.gba` + `.ips`, own `.srm`); the new-file step sets **Hero** in Options (MOD-041).
- **Hero (3× damage taken, sword −2, no heart drops, Game Over refills health):** every prep step from 02 gets a variant: keep every bottle on fairies (each heals 12 hearts, MOD-047), use charms for whole fights (5 minutes, MOD-046), and fight bosses with bombs and arrows where they work (item damage is unchanged). Zero-loss still applies: a Game Over means soft reset, not continue.
- **Wallets 1,000/3,000/5,000/9,999 (MOD-042):** no overflow worries; purchase order unchanged.
- **Shells ×5, Stockwell sells 300, best-of-three draws (MOD-043, MOD-044):** the shell top-up step mostly disappears and 25–27 get shorter.
- **Boomerang report (MOD-083):** the 08 step buys the Boomerang right after the Big Wallet either way; Stage 4 checks the shop logic in the DE ROM.
- **Pause-screen RESET saves first (MOD-048):** handbook warns never to use it to undo a mistake; R3 does that.
- Quick-swap wheels and map on Select (MOD-040, MOD-045): handbook only.

Both patches change balance, not just quality of life, so each gets a mod-only "What … changes" topic (03, 04) per `content-schema.md` → Version differences topic.

## Device and `00-setup`

RetroArch on Steam with the free mGBA core (DC-001), same as the owner's other GBA packs. Steps: ROM SHA-1 check (`b4bd50e4…7130`), install, lockdown of every save-state, rewind and replay hotkey plus Quick Menu entries and `retroarch.cfg` keys (DC-040 to DC-043), Menu on L3 and Reset Content on R3 with R4 left unbound (DC-050 to DC-053, DC-070), soft reset A+B+Select+Start and the clean exit (Close Content, then Quit; wait 10 s after an in-game save, DC-032), `00-setup-app-switching` in the four-part wording, and the new file. Mod steps per patch as above. Hardware checks stay `verified: false` (device-compat.md → On-device checks).

## Exclusions

None proposed. All 364 items in `coverage.json` map to a phase (summary below); Stage 4 fills the step ids. Not tracked in `coverage.json` and so not exclusions: phonograph tracks (an optional step in 27), Picolytes, the frozen 100-shell chest (17), Rupee and shell chests.

## Coverage mapping summary

| Group (count) | Phases |
|---|---|
| Pieces of Heart (44) | 01 ×2 (Minish Woods f60, village side house); 02 ×2; 03 (South Field tree); 04 ×2 (Crenel fairy and water caves); 05; 06 ×2 (Grimblade, North Field hallway); 07 ×2 (Lon Lon Minish path, Minish Woods f61); 08 (inn); 09 ×2 (Swiftblade I grave, ruins Minish cave); 10; 11 (town Minish caves); 12 ×4 (Western Wood tree, Eastern Hills beanstalk, Cucco game, Castle Garden east fountain via shared fusion 024); 13 ×7 (Waveblade, Lake f8 and f9, Castor cave, Minish water caves by Link's house, south-east, south-west woods); 14 ×3 (Grayblade, Crenel dig cave, Crenel beanstalk); 16 (grave); 17 (Simon); 18 (Veil Falls f171); 19; 20 ×4 (town bell, Lake f10, Lake beanstalk, Lon Lon field f126); 21 (Gale's waterfall cave); 22 ×3 (schoolyard, Veil Falls platform, Veil Falls dig cave); 27 (Music House) |
| Heart Containers (6) | 02, 05, 10, 15, 19, 22 (Librari, fusion 018) |
| Kinstone Fusions (100) | 03: 050. 04: 059. 08: 015, 022, 030, 033, 034, 041, 044, 051, 064, 081, 082, 089, 090, 098. 09: 006, 007, 008, 039. 12: 011, 013, 017, 020, 023, 027, 036, 037, 038, 042, 046, 052, 061, 063, 069, 076, 077, 084, 091, 100. 13: 062, 075, 087. 14: 026, 043, 056, 067, 079, 099. 17: 010, 028, 040, 048, 049, 058, 065, 066. 18: 001–005, 009. 20: 035, 047. 21: 012, 016, 019, 021, 025, 029, 032, 072, 073, 074, 092, 093, 094, 097. 22: 014, 018, 031. Shared pool (18: 024, 045, 053, 054, 055, 057, 060, 068, 070, 071, 078, 080, 083, 085, 086, 088, 095, 096): as offered from 03, sweeps in 08, 12, 14, 17, 21, last call in 22 |
| Figurines (136) | 25–27 (unlock gates met along the route, listed under Principles) |
| Sword Techniques (11) | 03 Spin; 06 Rock Breaker; 07 Dash; 13 Peril Beam (10 hearts reached by then); 14 Roll; 17 Sword Beam; 20 Down Thrust; 21 three upgrades and Great Spin |
| Bottles (4) | 03 (Trilby Scrub), 08 ×2 (Fifi, fusion 022), 20 (Goron Cave) |
| Capacity Upgrades (9) | wallet: 03 shop, 07 Great Fairy, 08 ranch pool. Bomb bag: 04 Great Fairy, 12 shop, 17 fusion 010. Quiver: 12 shop and fusion 023, 16 Great Fairy |
| Equipment (29) | 01 Smith's Sword, Small Shield, Jabber Nut; 02 Gust Jar, Earth Element; 03 Bombs, Kinstone Bag; 04 Grip Ring; 05 Cane, Fire Element; 06 White Sword, two Elements; 07 Boots; 08 Boomerang; 09 Bow; 10 Mitts, Ocarina; 11 Bracelets, Flippers; 12 Magical Boomerang; 15 Lantern, Water Element; 16 three Elements; 17 Remote Bombs; 18 Light Arrows; 19 Cape, Wind Element; 22 Four Sword; 25 Mirror Shield (22 with Reborn) |
| Joy Butterflies (3) | 21 (17 with Reborn) |
| Wind Crests (8) | 03 ×3 (Minish Woods, South Field, town), 04 Crenel, 07 Lake Hylia, 09 Castor Wilds, 18 ×2 (Veil Falls, Cloud Tops) |
| Great Fairies (3) | 04 Crenel wall, 07 Minish Woods, 16 Royal Valley |
| Golden Enemies (9) | 04 b; 12 a, g, i; 21 c, f; d, e, h from shared fusions, killed when spawned |
| Completion (2) | 22 Tingle Trophy; 27 Carlov Medal |

**Stage 4 final placements:** the `steps` in `../coverage.json` are authoritative. Main differences from this table: golden b in 06 (fusion 059 stays 04), a in 13, g in 14, d/e/h on 22's last-fusions step with the Castle Garden fountain piece f148; Lake Hylia Wind Crest in 10; fusions 051/041/098 in 07, 037 in 11, 023 and the fusion-100 chest in 13, 043 in 14, Grimblade and the six graveyard fusions in 16; Sword Beam in 16; Veil Falls f161 and f171 in 18, f77 in 22; Lake Hylia f8 in 20, f9 and f10 in 13; Librari 084 in 12 only (22 is a fallback).

Placement notes for Stage 4: the Lake Hylia (f8, f9, f10), Minish Woods (f60, f61) and Veil Falls (f161, f171) pieces are named by map position in `coverage.json`; the phases above follow their requirements in `coverage.md` and are matched to exact spots when each phase is researched. The town Minish caves piece (f195) and the Lon Lon field piece (f126) may move one phase earlier once their entrances are traced.

## Handbook topics

01 Links · 02 Basics · 03 What Minish Cap Reborn changes (mod-only) · 04 What Minish Cap Definitive Edition changes (mod-only) · 05 Hearts, bottles and healing · 06 Swords, Elements and clones · 07 Sword techniques · 08 Items and equipment · 09 Shrinking and Minish portals · 10 Kinstones and fusions · 11 Figurines and Mysterious Shells · 12 Rupees, shops and minigames · 13 Getting around · 14 Dungeons · 15 Bosses · 16 Checklist and missables.
