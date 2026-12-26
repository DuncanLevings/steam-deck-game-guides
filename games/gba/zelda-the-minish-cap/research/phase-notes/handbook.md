# Handbook 02–16: research notes (Stage 4, 2026-12-25)

Handbook batch. Evidence per topic; link, don't repeat. Claim IDs are in the research files named.

## Evidence per topic

- **02-basics**: buttons from decomp `src/code_0805EC04.c` `ConvInputToState` (A interact + item 1, B item 2, R context/lift/action, L fuse); Select = Ezlo (`CanDispEzloMessage`). Save button is an Items-page slot (`src/menu/pauseMenu.c` `MENU_SLOT_SAVE_BUTTON`); L/R turn pages (`PauseMenu_Variant2`). Reload position SY-120 / R04. Soft reset SY-121 / DC-050; R3 Reset Content DC-051; clean exit DC-032, DC-060. Game Over 3 hearts SY-091. No difficulty DF-001. Reborn/DE variants from mods.md.
- **03-reborn-changes**: mods.md MOD-001–026, 070–073; source read in `source-notes/mods/reborn.diff` and `mods/reborn/src` (see the Wind check below). Figurine cost 362 shells computed from the floors (same method as RT-001).
- **04-definitive-edition-changes**: `source-notes/mods/de/AUTHOR_README.txt` (MOD-040–050, 080–082). Best-of-three: README says the roll is taken three times and the lowest kept; a roll below the chance wins, so effective chance = 1 − (1 − p)³ (15% → 38.6%). Full-set cost 240 shells computed the same way.
- **05-hearts-and-healing**: DATA-004 (3 + 44/4 + 6 = 20), R03 (container persists), DATA-010 contact damage (2 units; Eyegore/boulders/Vaati eye 4), SY-092 drop weights, SY-090 / R12 bottle healing (`playerItemBottle.c`: milk 40 units twice, blue 80, red 160, fairy 32), SY-081 / R11 charms. Charm giving is free and repeatable while you don't hold that charm: `data/scripts/hyruleTown/script_NayruMovedIn.inc` (CheckBottleContaining, GivePlayerItem, no price). Two houses: Thonky `water-element` (Gorman's house, then Bremor's carpenters). Like Like returns the shield on death: `src/enemy/likeLike.c` `LikeLike_OnDeath`. Syrup prices DATA-009.
- **06-swords-elements-and-clones**: SY-060, SY-061, stages ST-060/130/170. Sword formula DATA-010 (`swordDamage × 2 + 4`, thrust `+8`); per-sword values not decoded, so the topic makes no claim about which sword hits harder. Clones vanish when Link is hit (`src/object/playerClone.c`, iframes check) or a clone takes a hit (health 1). Shells after Earth Element DATA-011.
- **07-sword-techniques**: DATA-008 (teachers, order, requirements, no Rupee cost); CV-300–310; techniques' inputs from Thonky `swiftblade-tiger-scrolls`; dojo fusions R12.
- **08-items-and-equipment**: Zelda Central `r-items-equipment`; capacities DATA-005; prices DATA-009; shop order R08 / MOD-083; Gust Jar golden enemy CV-346; Like Like code as above. Light Arrows: no charge mechanic found in `src/item/itemBow.c`, so the topic says only "a stronger arrow".
- **09-shrinking-and-minish-portals**: SY-001, SY-002; "stand on the portal and press R" from Zelda Central walkthrough; Heart Container full size R03.
- **10-kinstones-and-fusions**: DATA-006 (100 fusions, colour counts, shared pool 18 / 61 fusers, chest contents), R01, R09b / RT-024 (100/60/50/30, rolled on room entry; named fusers from systems.md SY-013), RT-020 (shape totals), RT-021, RT-022 (Trilby and Syrup's hut), DATA-009 Goron prices (USA flat), bag cap 99 per shape (`src/common.c` `AddKinstoneToBag`), SY-015 map markers, EG-008 / DATA-011 drops stop.
- **11-figurines-and-shells**: SY-030, SY-040, DATA-007 (pool tiers, odds, floor, refund 5), RT-001 / route-plan (520 vs 600 vs 700–900), CV-201–203 (Carlov, hold R ×10, Herb, glitch report), CV-343 / R12 phonograph 28/52, missables MI-006.
- **12-rupees-shops-and-minigames**: DATA-005 / CV-330 wallets; DATA-009 prices and scrub offers; R08 shop order. **Picolyte price: 200 each in the USA build** (`src/itemMetaData.c`, `#else` branch; the EU branch has white at 100), which is why the walkthroughs say 100; data wins. Beedle stock gating: `data/scripts/hyruleTown/script_Beedle.inc` (red, green, white unconditional; blue, orange, yellow behind DRUG flags); one per colour (`Beedle_IsBottleInInventory`). Duration R05. Colour effects from SY-100 (single source, see To confirm). Cucco RT-030, RT-031, SY-110. Simon: 10 Rupees, PoH, replayable (Zelda Central). Borlov: DF-002 (harder level by fusion); prizes not decoded, so no figures given. Golden enemies CV-346, DATA-010 (64 vs Octorok 2), R12.
- **13-getting-around**: CV-342 Wind Crests; Ocarina Zelda Central items page; Great Fairy answers R11; reach routes CV-331/332 and Zelda Central (Cane hole for the Minish Woods fairy).
- **14-dungeons**: R04 reload; R03 containers; dungeon items Zelda Central; DATA-003 (map/compass in chests).
- **15-bosses**: boss extraction from S001, S002, S003 walkthroughs (subagent summary of `cap/zd/txt`, `cap/zc/txt/w-*`, `cap/thonky`); boss health not decoded (DATA-010), so no hit counts except the two walkthrough counts (Madderpillar ~16, Mazaal hand ~4, Castor Darknut 4). Disagreement kept: Big Octorok boulders (sword per S001/S003, shield per S002).
- **16-checklist-and-missables**: missables.md MI-001, 002, 005, 006, 007 (Reborn variant); R02 (real Gregal deadline later than the route's); ST-170–172, ST-200–203; EG-001–008; coverage.md totals (364).

## The Reborn Wind check (MOD-024, MOD-073)

Settled from the 1.1 source (`source-notes/mods/reborn.diff`, `mods/reborn/src`):

- **The levels live in the patch, chosen in game**: `src/fileselect.c` `sub_08050EF4` cycles `currentFile->difficulty` 0→3 with L on the file's options page; icons blink. Not a Patcher64+ option (the tool's `options.psm1` has no difficulty switch for this game).
- **Effects**: `src/collision.c` `CalculateDamage`: damage to Link ×2 (1, 2) or ×4 (3), applied before the charm divisor, minimum 1; damage to enemies ÷2 (2) or ÷4 (3) after charm multipliers, minimum 1. `src/interrupts.c`: low-health heart priority only at level 0. `src/itemUtils.c` and `src/object/pot.c`: at level ≥ 2 heart and fairy drops become a green Rupee. Fairy fountains use `object/fairy.c`, not the drop code.
- **The bug**: `src/main.c` `CheckHeaderValid` rejects `gSaveHeader->difficulty >= MAX_DIFFICULTY` (3), so a header carrying Wind fails at boot or soft reset and `InitSaveHeader` rewrites the **shared header** with defaults (message speed, brightness, language, last file id, name). The header copy is only set from the file when a file starts (`HandleFileStart`) or options load. **The file's own `difficulty` byte lives in the SaveFile and is not touched**, and gameplay reads `gSave.difficulty`. So Wind stays on; only shared options may reset. **Check cleared: Wind** (owner's rule). The handbook says so and tells the player to re-set message speed or brightness if they change, and to check the Wind icon at load.
- Caveat (MOD-005): read from the repo source, not disassembled from the shipped BPS. The 00–06 batch owns MOD-090; the main session should reconcile if that batch reached a different reading.

## Decisions

- **Charm houses**: the handbook recommends **Nayru first, Din second** (Farore as the safer alternative to Din), from the decoded effects (R11). Thonky recommends Farore; data shows Nayru is the strongest defence. Phase 12's oracle step should match.
- Boss headings kept as planned (phase steps already link `#madderpillar-and-big-green-chuchu`, `#darknuts`, `#big-blue-chuchu-and-big-octorok`); later boss names inside bodies are under `:spoiler[]`.
- firstSeen: 02 none; 03/04 mod-only, none; 05 01; 06 06; 07 03; 08 01; 09 01; 10 03; 11 02; 12 03; 13 03; 14 02; 15 02; 16 01.
- No `verify` text in the handbook.

## Cross-phase dependencies for the main session

- Phase 12 oracle housing step: Nayru then Din (handbook `05#charms`).
- Phase writers linking `hb:12-rupees-shops-and-minigames#beedle-s-picolyte` must use the hyphenated anchor (slugify turns apostrophes into hyphens). Same for `#herb-s-music-house`, `#the-sword-s-stages`, `#anju-s-cucco-game`, `#simon-s-simulation`, `#borlov-s-chest-game`, `#stockwell-s-shop`, `#carlov-s-machine`, `#swiftblade-s-lessons`, `#roc-s-cape`.
- Any phase quoting the White Picolyte price should say 200 Rupees (USA data), not the walkthroughs' 100.

## To confirm

- **Question:** What do the blue, yellow and orange Picolytes boost? The handbook gives one source's list (red hearts, orange fairies, yellow Rupees, green shells, blue other items, white Kinstones). **Tried:** systems.md SY-100 (one wiki), the decoded drop tables (`decoded/droptables.json`; the picolyte offset into the enemy table didn't line up cleanly with the item ids within budget). **Untried:** tracing `picolyteType` to its table index in `src/itemUtils.c`; a second written source. **Blocked:** none. Low stakes: only White Picolyte is used by the route. To be confirmed while playing.
