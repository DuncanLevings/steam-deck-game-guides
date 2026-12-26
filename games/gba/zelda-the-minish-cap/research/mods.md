# Mods: Minish Cap Reborn and Definitive Edition

Stage 2, 2026-12-25. Original summary; sources in `source-notes/manifest-device.md` (S200-S299). Neither patch was downloaded, applied or run. Evidence: **[DOC]** author's readme or release page - **[SRC]** read from source code or tool scripts - **[REPORT]** user report or search snippet - **[INF]** inference.

Both are optional, mutually exclusive toggles (`mod:reborn`, `mod:definitive-edition`); the owner plays vanilla.

## Summary

| | Reborn | Definitive Edition |
|---|---|---|
| Author | Admentus | Zeldafangirl |
| Version | 1.1 (S204) | 1.4 (S210, S212) |
| Format | BPS inside the Patcher64+ Tool | IPS (distributed as a 7z), USA and Europe files |
| Base ROM | **Europe rev 0**; the tool converts a USA rev 0 first | **USA** (CRC32 ABCEBBB1, SHA-1 b4bd50e4...7130 = owner's dump) or Europe |
| Difficulty | 4 levels | Normal, Hard, Hero |

## Minish Cap Reborn

### Distribution and base

- **MOD-001** [SRC] Formerly "Minish Cap Redux", renamed in the Patcher64+ Tool (S205). The GitHub repo is a fork of the zeldaret decomp: three commits (1.0 on 2024-08-31, 1.1 on 2024-09-12, a licence file) on top of upstream `cd2b8d4b`; no releases (S200, S201). GPL-3.0.
- **MOD-002** [SRC] The playable patch ships as `reborn.bps` inside **Patcher64+ Tool** (a Windows PowerShell program; newest release v25.3.7, 2025-12-31) (S203, S204).
- **MOD-003** [SRC] **Base ROM is the European release.** The tool lists "Rev 0 (PAL)" as the revision for this patch and carries `us_rev0_to_eu_rev0.bps`, applying it automatically when given a USA ROM (S204, S206). The tool's USA entry is MD5 `A104896DA0047ABE8BEE2A6E3F4C7290`, which **matches the owner's dump** [checked 2026-12-25]. European MD5 expected: `2AF78EDBE244B5DE44471368AE2B6F0B`.
- **MOD-004** [INF] Applying `reborn.bps` straight onto the USA ROM (RetroArch soft patching included) should fail its checksum. The owner makes the patched ROM with the tool, or converts then patches. The BPS footer itself was not read.
- **MOD-005** [INF] The result is a Europe-based, multi-language build rewritten to use US wording and US fixes. Whether the shipped BPS matches the repo source exactly is unchecked: the facts below are from the 1.1 source and need a spot check in play.

### Changes vs vanilla

| ID | System | Change [SRC] (S200, S202, S205) | Story point | Route impact |
|---|---|---|---|---|
| MOD-010 | Buttons | Two extra item slots used while holding L (L+A, L+B), assigned by holding Select in the item menu; L+R uses the Pegasus Boots; L+Select plays the Ocarina | Once the items are owned | Handbook controls only |
| MOD-011 | Dialogue | Many automatic Ezlo hint triggers removed (Deepwood Shrine, Cave of Flames, Mt. Crenel caves and paths, Temple of Droplets, Palace of Winds); a forced Ezlo talk is disabled; no Ezlo hint on resuming a file | Throughout | No. Route text must not rely on a hint |
| MOD-012 | Items | Small Key and Kinstone piece no longer play the pickup cutscene every time; Kinstone pickup gets its own sound | Throughout | No |
| MOD-013 | Shells | Cap 999 to 9999; Stockwell's shell purchase follows the new cap | Figurines | Yes: no need to spend early to avoid overflow |
| MOD-014 | Figurines | Minimum new-figurine chance tripled: 45/36/27/18 (vanilla 15/12/9/6) for under 50 / 80 / 110 / above figurines owned | Figurine grind | **Yes**: shell budget and grind time |
| MOD-015 | Kinstones | Din, Nayru and Farore offer their fusion from story progress 5 instead of 7; the oracle left without a house also offers her charm | Mid-game | **Yes**: earlier fusion (Joy Butterfly per the author) and charm access |
| MOD-016 | Mirror Shield | Biggoron's shield exchange is gated on an opening-game flag instead of the game-clear flag, and his wait drops from 36000 timer ticks to 10 | Once Biggoron is reachable (his Kinstone fusion) | **Yes**: moves the step much earlier. Confirm the earliest point against game data |
| MOD-017 | Library | The library guard is no longer placed, so the library stays open after the Four Sword | Late game | **Yes**: removes a library missable, if the vanilla route has one |
| MOD-018 | Rupee Like | Keeps stealing for a fixed ten bites; with no rupees it takes the normal Shield, then a quarter-heart per bite. Like Likes can no longer take the Mirror Shield | Wherever they appear | Handbook note |
| MOD-019 | Difficulty | Press L on the file-select options screen to cycle: Earth (vanilla), Fire (2x damage taken; no low-health heart priority), Water (2x taken, half dealt, no heart or fairy drops, also from pots), Wind (4x taken, quarter dealt, no heart or fairy drops). Set per file, changeable there | New game | **Yes** if used: healing plan |
| MOD-020 | NPC | A new townsperson in South Hyrule Field explains the difficulty levels | Early | No |
| MOD-021 | Text | Near-US wording; "Light Arrow" renamed "Bow of Light" (both item name and pickup text) | Late | Name difference in mod text |
| MOD-022 | Other | Also touches one Goron's punching spot, a map-tile update at story progress 9, and graphics for extra languages (French, German, Spanish, Italian) | - | None expected |

- **MOD-023** [DOC] The readme's "shorter text" claim is limited: apart from hints and pickup cutscenes, only 37 English messages differ from the US script (S202).
- **MOD-024** [SRC] Possible bug to check: the settings-header check rejects difficulty values of 3 or more while the menu allows Wind (3). Wind may reset global options after a restart. Unconfirmed (S202).
- **MOD-025** [DOC] Tool "additional options", off unless ticked: Kinstone Boost (higher piece drop rates), Music House after 10 figurines instead of all of them, Red Rupee Like stealing per 10 rupees, swap A/B, Wind Waker voices, no low-health beep (S204). The guide should assume they are **off**.
- **MOD-026** [SRC/INF] Saves: Reborn moves the equipped-item bytes and adds a difficulty byte. Never share a save between vanilla and Reborn.

## Minish Cap Definitive Edition 1.4

### Distribution and base

- **MOD-030** [DOC] Release page: romhacking.net hack 9976, archive `MinishCapDefinitiveEdition_1.4_IPS.7z` (S211, S212). The page refused the agent (403); facts here come from the author's readme, copied unchanged into the MinishCapRecomp repo (S210), and one search snippet (release date 2026-09-08) (S212). Confirm on the page that 1.4 is still current.
- **MOD-031** [DOC] IPS for clean **USA** (BZME, CRC32 ABCEBBB1, SHA-1 b4bd50e4131b027c334547b4524e2dbbd4227130, the owner's dump) or Europe (SHA-1 cff199b36ff173fb6faf152653d1bccf87c26fb7) (S210). IPS has no source check: apply only to a verified clean copy.
- **MOD-032** [DOC] Version notes: 1.1 fixed a possible soft lock after a new figurine; 1.4 fixed minor glitches and moved the map to Select (Ezlo to L+Select or R+Select) (S210). **Use 1.4 only.**

### Changes vs vanilla

| ID | System | Change [DOC] (S210) | Route impact |
|---|---|---|---|
| MOD-040 | Quick swap | Hold L: Boomerang, Gust Jar, Pegasus Boots, Cane of Pacci, Sword, Shield. Hold R: Roc's Cape, Lantern, Mole Mitts, Bow, Bombs, Ocarina. L+R picks A or B; Start in the wheel shows help. The inventory still works | Controls only |
| MOD-041 | Difficulty | Added to Options on file select, changeable there. Normal = vanilla. Hard: 2x damage taken, sword damage -1. **Hero (hardest): 3x damage taken, sword damage -2, no normal heart drops; Game Over returns you with full health.** Other items keep their damage on Hard and Hero | **Yes**: the guide's setting for this mod is Hero; early fights, healing plan |
| MOD-042 | Wallets | 1000 / 3000 / 5000 / 9999, four-digit counter | **Yes**: rupee targets and overflow |
| MOD-043 | Shells | Cap 9999; loose shells worth 5x; Hyrule Town shop sells 300 instead of 30 | **Yes**: shell grind mostly shrinks |
| MOD-044 | Figurines | The draw is rolled three times and the lowest kept; misses still possible; egg animation near instant | **Yes**: figurine grind |
| MOD-045 | Map and menus | Select opens the map (once owned, per S213), Start the inventory, B leaves; Ezlo on L or R + Select | Handbook controls |
| MOD-046 | Charms | Din, Nayru and Farore charms last 5 minutes (vanilla 1) | Boss strategies |
| MOD-047 | Fairies | Every fairy heals 12 hearts, bottled and revival included | Healing plan (matters on Hero) |
| MOD-048 | Reset | A RESET button on the pause screen saves and returns to title | Handbook. It saves first, so **never use it to undo a mistake**; R3 does that |
| MOD-049 | Other | No low-health beep; clearer hearts | No |

- **MOD-050** [INF] The readme lists no story, acquisition-timing, Kinstone or dialogue changes. No source code exists to confirm that nothing else changes.

## Compatibility with mGBA

- **MOD-055** [REPORT/INF] No mGBA-specific fault report for either patch was found. Both are ordinary GBA ROM patches with the vanilla save type as far as the sources show. MinishCapRecomp's support for the 1.4 patch is not mGBA evidence. Untested on mGBA/Deck.
- **MOD-056** [INF] Player reports for Definitive Edition: the two Reddit threads are unread (relay R01).

## Install and toggle (for 00-setup)

- **MOD-060** [INF] Three separate ROM files, so three separate `.srm` saves: `Minish Cap.gba` (vanilla), `Minish Cap DE.gba` (copy of the USA ROM with a same-named `.ips` beside it, RetroArch soft patch), `Minish Cap Reborn.gba` (already patched by Patcher64+ on a PC; no soft patch). Toggle = load the other file. Never move a save between them.
- **MOD-061** [INF] The two patches are never combined: different base handling and overlapping code.

## Reborn files in hand (2026-12-25)

- **MOD-070** [DATA] Downloaded with the owner's approval from Admentus64/Patcher64Plus-Tool (master `848109a4`): `Files/Games/The Minish Cap/reborn.bps` (345,846 bytes) and `Downgrade/us_rev0_to_eu_rev0.bps` (866,113 bytes). Kept in `D:\Steam Deck Game Files\GBA\Games\Zelda - The Minish Cap\reborn-dl\`; never committed. The PowerShell tool itself was not downloaded or run.
- **MOD-071** [DATA] Applied with a small BPS applier written for this pack (checks the patch, source and target CRC32s; private, not in the repo). USA → Europe gives MD5 `2af78edbe244b5de44471368ae2b6f0b`, SHA-1 `cff199b36ff173fb6faf152653d1bccf87c26fb7`: matches the tool's Europe entry (MOD-003) and the Europe hash in the Definitive Edition readme (MOD-031), two independent checks. MOD-004 confirmed: `reborn.bps` carries the Europe ROM's CRC32 as its source, so it cannot go straight onto the USA ROM.
- **MOD-072** [DATA] Result: `Minish Cap Reborn.gba`, 16 MiB, SHA-1 `adcd3e1aa167aad3577528483b3509583251edd2`, MD5 `242cc4441d6a6d551f3f95e8e4fbd60b`, CRC32 `8ec3bde9`; BPS target check passed. Header title GBAZELDA MC with game code **BZME** (the USA code), although the converted base reads BZMP: Reborn writes the USA code back.
- **MOD-073** [INF] This ROM is Reborn with the tool's default choices only. The tool's own options (its Difficulty, Equipment, Capacity and other tabs, applied by `Files/Scripts/Options/The Minish Cap.psm1` as extra byte and patch changes) are not in it. Whether Reborn's four difficulty levels live in the BPS (picked in game) or in those tool options is the first thing to settle when Reborn is read in Stage 4.

## Definitive Edition files in hand (2026-12-25)

- **MOD-080** [DATA] Owner downloaded `MinishCapDefinitiveEdition_1.4_IPS.7z` (22,192 bytes, SHA-1 `40f98014e0737c106b1c4fad2bc586b48907e11d`) from romhacking.net hack 9976. Listed before extracting: `MinishCapDefinitiveEdition_USA1.4.ips` (26,644 bytes), `MinishCapDefinitiveEdition_Europe1.4.ips` (31,742 bytes) and `README.txt` (2,906 bytes); nothing executable, not encrypted. Extracted to `D:\Steam Deck Game Files\GBA\Games\Zelda - The Minish Cap\de-dl\`; never committed. The README is identical to the copy in MinishCapRecomp (S210), so MOD-030 to MOD-056 stand as read from the author's own file.
- **MOD-081** [DATA] The USA patch, applied to the owner's verified clean USA ROM with a private IPS applier: 472 records, all inside the 16 MiB ROM (highest write 0xDEF82C), no truncation. Result `Minish Cap DE.gba`: SHA-1 `5de00d88ecc367c9d374c6b2601caa51a17ca743`, MD5 `7991937cc07c7ced88058f9fc5ac6a81`, CRC32 `cc74d740`. Header unchanged (GBAZELDA MC, BZME). IPS has no source check, so 00-setup tells the player to patch only the hash-checked USA ROM (MOD-031).
- **MOD-082** [DOC] Release thread (S220, owner paste) matches the README feature list: Normal/Hard/Hero on the Options screen and changeable on the file select screen. Hard doubles damage taken and lowers sword damage by 1; Hero triples damage taken, lowers sword damage by 2, removes normal heart drops, and a Game Over refills health. Other items keep full damage on both. Also: wallets 1,000/3,000/5,000/9,999, shells capped at 9,999 and worth 5×, Stockwell sells 300 shells, figurine draws take the best of three, charms last 5 minutes, every fairy heals 12 hearts, a RESET (save and quit to title) option on the pause screen, no low-health beep. The author says it runs on emulators and flash carts. For max difficulty with this toggle on, Hero is the setting (intake).
- **MOD-083** [REPORT, single] A player (S220 comments, about 3 weeks before capture) says the Boomerang vanished from Stockwell's shop after dungeon 3 without being bought, which would lock out the Magical Boomerang. Vanilla shop logic (decomp `src/roomInit.c` `sub_StateChange_HouseInteriors3_StockwellShop`): the Boomerang appears only after the Big Wallet is bought (`SHOP00_SAIFU`) and stays until the player owns a Boomerang. So the likely cause is the wallet not yet bought, unless Definitive Edition's wallet change alters that flag. **Check in the DE ROM in Stage 4** (the shop room init and wallet purchase); the route buys the Big Wallet and then the Boomerang right after dungeon 2 either way.
- **MOD-084** [REPORT] Player feedback (S220, S221) praises the quick-swap wheel; no other bugs reported. A 3DS Virtual Console suspend-point mishap in the comments does not apply to RetroArch.

## Owner supplies

1. Reborn: done (MOD-070 to MOD-072).
2. Definitive Edition: done (MOD-080, MOD-081).
Files go in `D:\Steam Deck Game Files\GBA\Games\Zelda - The Minish Cap\`; they are never committed.

## Reborn difficulty (Stage 4)

- **MOD-090** [DATA + SOURCE] Reborn's four difficulty levels are chosen **in game**, per file, not in the patcher tool. Evidence: Reborn decomp diff (`source-notes/mods/reborn.diff`, `fileselect.c`): on the file-select screen, **R** on a file with valid save data opens its Options screen (`case R_BUTTON` when `saveStatus == SAVE_VALID`; a new file is saved valid right after name entry); there **L** cycles `currentFile->difficulty` 0→1→2→3→0 and four element icons are drawn left to right (Earth, Fire, Water, Wind; the current one blinks); A/Start confirms and saves, B cancels. The byte lives in each `SaveFile` (offset 0x004) and gameplay reads only `gSave.difficulty` (`collision.c` damage: levels 1–2 ×2 taken, 3 ×4 taken, dealt ÷2 at 2 and ÷4 at 3, minimum 1; `itemUtils.c` and `pot.c` remove hearts and fairies from drops at ≥2; `interrupts.c` keeps the low-health heart priority only at 0). Patcher64+ (`source-notes/mods/reborn-p64`: `Patches.json` tooltip "press L in the file select options menu"; `options.psm1` disables the tool's own damage options when Reborn is ticked). Spot check of the owner's built ROM (read-only): the icon table `24 22 23 21` sits at 0xFCEB8 in `Minish Cap Reborn.gba` and not in the USA ROM, so the selector ships in `reborn.bps`. **Wind reset bug: real but harmless.** `main.c` `CheckHeaderValid` rejects a header difficulty `>= MAX_DIFFICULTY` (3) although Wind is 3, so after a soft reset or reboot with a Wind value mirrored into the global save header, the header can be judged invalid and rewritten with defaults (file cursor 0, language, message speed and brightness 1). File data, including each file's Wind setting, is untouched and per-file options reapply when the file is highlighted. Owner decision applies: **Wind** is the max-difficulty setting for the Reborn toggle. Untried: watching the reset on hardware (no gameplay impact either way).

## Definitive Edition shop check (Stage 4)

- **MOD-091** [DATA] Does Definitive Edition change Stockwell's shop logic or the Big Wallet flag (MOD-083)? **No.** The USA 1.4 IPS (472 records) was compared read-only with the clean USA ROM; `Minish Cap DE.gba` differs from it only inside those records. No record touches `sub_StateChange_HouseInteriors3_StockwellShop` or its literals (ROM 0x4EEBC–about 0x4EF90), its callees (room-list loader 0x4ADDC, inventory and flag checks 0x7CA84–0x7CC30), the shelf entity lists (wallet 0xF57A8, Boomerang 0xF5888, 600-Rupee bomb bag 0xF58A8, all inside 0xF5738–0xF5950), the price table (0xFD964) or the Stockwell scripts. In Stockwell's NPC code (about 0x65040–0x65540, including the wallet sale that sets `SHOP00_SAIFU`) the one change is 0x65498, the shell cap 999 → 9999 (MOD-043). The wallet size table (0xFD590–0xFD59C) becomes 1000/3000/5000/9999 (MOD-042). The new code reached from the `GiveItem` hook (0x54240 → 0xDE806D) only handles shells and Rock Breaker, never the Boomerangs; a literal scan of the patch's new code (0xDE8000–0xDF0000) finds no other inventory writes. So the vanilla rule holds: the Boomerang shows once the Big Wallet has been bought here and until either Boomerang is owned, and it shares its shelf spot with the bomb bag, which replaces it after purchase. Dungeon 3 alone can't remove it; the cause of the MOD-083 report is not established (most likely the wallet not bought first, or a Magical Boomerang already owned). Limits: no symbol map, function identities from call order and code patterns; three other hooks (0x526A1, 0x80F20, 0xA3268) were not disassembled. Guide: phase 08's Boomerang step carries a variant saying the shop logic is unchanged and the wallet must come first.
