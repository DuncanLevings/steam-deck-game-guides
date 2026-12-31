# Mods: frameworks, convenience, controls, fixes and trackers

Survey date 2026-12-30, for Stardew Valley 1.6.15 and SMAPI 4.5.2. Expansions, new content, difficulty, maps, visuals and audio are in `mods-content.md`.

## Coverage and how to read this

- **Swept by script:** all 4,720 entries in the SMAPI compatibility list (last changed 2026-06-04), saved as `source-notes/data/smapi-compat.json`. 1,109 broke in some game update, and 3,460 are listed as working and still maintained. Search it with `source-notes/tools/smapi-compat-query.cjs`.
- **Cross-checked against** four "best mods" articles, three player threads, one published modpack (svVe) and about 60 GitHub repositories.
- **Works** column: **tagged** = the author's release is tagged 1.6.15; **listed** = the compatibility list has no problem recorded; **old** = listed, but the last release is from before 1.6.9.
- For rows marked **Nexus**, the mod's page wasn't read. What it does is taken from its name or from the articles and threads, so treat it as a lead.
- Nothing has been tested in the game. The list's own site says it's no longer fully updated each month.
- **Popularity:** most download counts are on Nexus, which is blocked. "Named by" shows which independent lists mention a mod: **A** musthavemods.com (March 2026), **B** switchbladegaming.com (2026), **C** laptop251.com (November 2026), **D** Steam thread, December 2024, **E** Steam thread, March 2024 to July 2025, **F** forum thread, May 2025, **G** the svVe modpack (October 2026). GitHub stars are given with their date.

**Effect on challenge:** none, low (saves clicks or walking), medium (saves real game time or resources), high (removes a system).

**Safe to remove:** "yes" means the mod stores nothing the game needs. These ratings come from what each mod does unless a source is named. **SMAPI keeps daily save backups, but copy the save folder before adding or removing anything.**

## SMAPI, saves and achievements

| ID | Fact | Evidence |
|---|---|---|
| MOD-1 | SMAPI says it's compatible with Steam and GOG achievements | 1 source: smapi.io |
| MOD-2 | On **Windows**, so also under **Proton**, achievements and the Steam overlay need the launch option `"<game folder>\StardewModdingAPI.exe" %command%`. The **native Linux** install needs nothing | code: SMAPI installer; its readme |
| MOD-3 | The game's achievement code has no check for mods or cheats | code `Game1::getSteamAchievement`, `SteamHelper::GetAchievement` |
| MOD-4 | SMAPI doesn't change the game's own files, and you can uninstall it at any time | 1 source: SMAPI readme |
| MOD-5 | It backs up saves once a day and keeps ten. It blocks mods known to be broken, and repairs some saves after a location or villager mod is removed | 1 source: SMAPI docs |
| MOD-6 | **Mods can change the 100% list.** Perfection counts whatever fish, recipes and scored villagers are loaded. Without mods: 72 fish, 81 cooking recipes, 150 crafting recipes, 34 villagers. A convenience mod that adds one crafting recipe adds it to Craft Master and Perfection | code `Utility::getFishCaughtPercent`, `getMaxedFriendshipPercent`, `Stats::checkForFishingAchievements` |
| MOD-7 | Big game updates normally break code mods. Before 1.7, set Steam to update the game only on launch | 1 source: switchbladegaming.com; the 1.5 and 1.6 entries in the compatibility list show the same pattern |

## Current picks at a glance

| Job | Pick | Effect on challenge |
|---|---|---|
| Settings menu | Generic Mod Config Menu | None |
| HUD information | **UI Info Suite 2 Alternative** | Low |
| Look anything up | Lookup Anything | Low; spoils |
| Where villagers are | NPC Map Locations | Low |
| Range and coverage overlays | Data Layers | Low |
| Sorting and stacking | Convenient Inventory | Low |
| Reach chests from anywhere | Chests Anywhere | Medium |
| Crafting from chests | Better Crafting | Low |
| Machines run themselves | Automate, or Junimatic for a more earned version | High / medium |
| Field work | Tractor Mod | High |
| Shorter waits | Fast Animations | Low |
| To-do list | To-Dew | None |
| Clock speed | TimeSpeed | Medium to high |
| Controller wheel on the Deck | **Star Control - CustomisationPlus** | None |
| Mod manager | Stardrop | None |

## Mod managers

| Mod | Author | Version, date | Notes |
|---|---|---|---|
| **Stardrop** | Floogen | 1.11.0, Nov 2026 | Made for this game, runs on Linux. Pick |
| Amethyst | Not read | Current in Oct 2026 | The svVe author's pick for Linux and Deck |
| Vortex | Nexus Mods | Not read | The svVe author's pick for Windows |

## Frameworks

Install only what a chosen mod asks for. None changes the challenge or the 100% list by itself. Remove one only after removing the mods that need it.

| Mod | Author | Version, date | Works | Does |
|---|---|---|---|---|
| **Content Patcher** | Pathoschild | 2.9.1, Mar 2026 | Listed | Loads data and art mods. Most content mods need it |
| **Generic Mod Config Menu** | spacechase0 | 1.16.0, Oct 2025 | Tagged | Settings for other mods inside the game. Named by B, D, G |
| SpaceCore | spacechase0 | 1.28.4, Oct 2025 | Tagged | Needed by several large content mods |
| Farm Type Manager | Esca | 1.26.1, Nov 2025 | Listed | Spawns forage and monsters for map mods |
| Esca's Modding Plugins | Esca | 1.7.2, Nov 2025 | Listed | Extra features for content mods |
| Central Station | Pathoschild | 1.7.0, Mar 2026 | Listed | One travel network for map mods |
| Alternative Textures | PeacefulEnd | 8.1.1, Jan 2026 | Listed | Swappable art |
| StardewUI | focustense | 0.6.1, Feb 2025 | Listed | Menus. Star Control needs it |
| Better Game Menu | Khloe Leclair | 0.5.10, Mar 2025 | Listed | Lets mods add menu tabs without clashing |
| GMCM Options | Jamie Taylor | Not read | Listed | Extra setting types. To-Dew uses it. Named by D |

## Information and interface

| Mod | Author | Version, date | Works | Does | Challenge | Remove | Named by |
|---|---|---|---|---|---|---|---|
| **UI Info Suite 2 Alternative** | dazuki | 2.9.4, 2026-12-30 | Listed | HUD icons for luck, weather, birthdays, XP, crop timers and ranges; marks items still needed for bundles and more | Low | Yes | G (its key list) |
| UI Info Suite 2 | Annosz, Abs0rbed | 2.3.7, Nov 2024 | Listed | The original | Low | Yes | A, B, C, D, E; 1,757 stars (2026-12-30) |
| **Lookup Anything** | Pathoschild | 1.55.0, Mar 2026 | Tagged | Full details of whatever you point at, including gifts, drops and what still needs it | Low, spoils | Yes | B, C, D, E, F, G |
| **NPC Map Locations** | Bouhm, Pathoschild | 3.5.2, Apr 2026 | Listed | Villagers live on the map, optional minimap | Low | Yes | B, C, D, E, F, G; 102 stars (2026-12-30) |
| **Data Layers** | Pathoschild | 1.23.0, Mar 2026 | Listed | Overlays for sprinklers, scarecrows, bee houses and crops | Low | Yes | B, D, E |
| CJB Show Item Sell Price | CJBok, Pathoschild | 1.11.0, Apr 2026 | Listed | Sell price in tooltips | None | Yes | D |
| Gift Taste Helper Continued x2 | JoXW | 1.2.5, Feb 2025 | Listed | Favourite gifts on the calendar and social page | Low, spoils | Yes | D |
| Better Friendship | Urbanyeti | 1.1.3, Nov 2024 | Listed | Thought bubble shows whether a villager likes what you hold | Low, spoils | Yes | E, F |
| Experience Bars | spacechase0 | 1.4.6, Oct 2025 | Tagged | XP bars only | None | Yes | B |
| Event Lookup | shekurika | April 2024 (A) | Old | Heart events and what triggers them | None, spoils | Yes | A |
| Visible Fish | shekurika | Nexus | Listed | Shows which fish are in the water | Low | Yes | D, E |
| World Navigator | pneuma163 | Nexus | Listed | Directions to a place or villager | Low | Yes | G |
| Informant - The Tooltip Labels | gottyduke | 1.9.5, May 2025 | Listed | Labels on machines and crops | Low | Yes | |
| Compact Searchable Shop Menu | mushymato | 1.4.2, Oct 2026 | Listed | Search and a denser grid in shops | None | Yes | |
| Loved Labels Redux | thespbgamer | 2.2.1, Apr 2024 | Old | Shows which animals still need petting | None | Yes | D |
| Mine Tooltips | Codeize | 1.0.0, Jul 2024 | Old | Tooltips on mine objects | Low | Yes | |
| Simple Crop Label | TheMusketeer | Nexus | Listed | Names and timers on crops | None | Yes | D |
| Ladder Locator | ChaosEnergy | 1.5.2, Jun 2024 | Old | Marks the rock hiding a ladder | High in the mines | Yes | |
| Predictor | JoXW | Repo Dec 2024 | Listed | Predicts random outcomes ahead of time | High | Yes | |

**Why the Alternative.** It's a fork of UI Info Suite 2 with fixes and more features, and its author says it exists because the original had slowed. It was released the day of this survey. The original's last release was November 2024. The original still works by the list, and article C reports a warning on its entry. In the saved data that warning is only about Android. Never install both.

**Overlap.** NPC Map Locations and UI Info Suite 2 both draw villagers on the map. Turn that off in UI Info Suite 2. Informant, Simple Crop Label, Experience Bars and Loved Labels mostly repeat what UI Info Suite 2 does.

**On the Deck.** Lookup Anything works without a cursor: it uses the tile in front of you. Most of these mods open with keyboard keys, so they need a binding (see Controller and Steam Deck).

## Inventory, chests and crafting

| Mod | Author | Version, date | Works | Does | Challenge | Remove | Named by |
|---|---|---|---|---|---|---|---|
| **Convenient Inventory** | gaussfire | 17 Mar 2026 (A); repo Sep 2026 | Listed | Quick stack to nearby chests, favourites that can't be dropped, auto-organise, controller support | Low | Run its `convinv_clearmoddata` command first | A, B, G |
| **Chests Anywhere** | Pathoschild | 1.30.1, Mar 2026 | Listed | Open any chest from anywhere, name and sort them | Medium | Yes | B, C, D, G |
| **Better Crafting** | Khloe Leclair | 2.18.0, Mar 2025 | Listed | Better crafting and cooking menus, bulk crafting, uses nearby chests | Low | Yes | D, G |
| Remote Fridge Storage | EternalSoap | Repo Apr 2024 | Old | Cook from chests marked as fridges | Low | Yes | |
| Bigger Backpack | spacechase0 | 7.3, Jun 2024 | Listed (tagged 1.6.8) | A paid fourth row | Medium | **Empty the extra row first** | A |
| The Return of Custom Backpack Framework | platinummyr | Not read | Listed | Custom backpack sizes | Medium | Empty extra rows first | |
| Stack Everything Redux | thimadera | 1.2.1, Sep 2025 | Listed | Stacks tackle, furniture and more | Low | Split stacks first | |
| Item Bags | SlayerDharok | 3.1.1-beta1, May 2025 | Tagged | Bags that hold many item types | Medium | **Empty the bags first** | |
| Carry Chests | LeFauxMatt | 1.3.0, Feb 2025 | Tagged | Pick up full chests | Low | Put chests down first | |
| Convenient Chests Unofficial | SummerFleur | Repo Dec 2026 | Listed | Chests that remember what belongs in them | Low | Yes | |
| Categorize Chests (for 1.6.15) | putaohuqi | Nexus | Listed | Same job | Low | Yes | |

**Compared.** Better Chests was the big all-in-one. Its author has abandoned it, and the compatibility list sends its users to Convenient Inventory. It isn't needed in the first hours, so add it when storage becomes a chore.

**Bigger Backpack** is the most used of its type but dates from 1.6.8. If it misbehaves on 1.6.15, try platinummyr's framework.

## Time savers

| Mod | Author | Version, date | Works | Does | Challenge | Remove | Named by |
|---|---|---|---|---|---|---|---|
| **Fast Animations** | Pathoschild | 1.16.2, Mar 2026 | Listed | Speeds up slow animations, set one by one | Low; some options save game time | Yes | B |
| **To-Dew** | Jamie Taylor | 2.6.3, Aug 2026 | Tagged | To-do list on screen, repeating items | None | Yes | A, D |
| Deluxe Journal | MolsonCAD | 1.4.0, Nov 2024 | Listed | Tasks that tick themselves, inside the journal | None | Yes | G |
| Skip Intro | Pathoschild | 1.9.25 | Listed | Straight to the title or load screen | None | Yes | D |
| Passable Crops | NCarigon | 1.3.2, Nov 2026 | Listed | Walk through crops and trellises | Low | Yes | A |
| Yet Another Harvest With Scythe | bcmpinc | 7.5, Mar 2025 | Listed | Harvest crops with the scythe | Low | Yes | A |
| No Fence Decay Redux | EnderTedi | 1.2.0, Jun 2024 | Listed | Fences last | Low | Yes | D, E |
| Automatic Gates | ScheKaa | Nexus | Listed | Gates open as you pass. Use Nexus: ModDrop's copy is out of date | None | Yes | D, E |
| Auto Animal Doors | taggartaa | 4.2.0, Apr 2024 | Old | Barn and coop doors open and close themselves | Low | Yes | |
| Better Ranching | Urbanyeti | Nexus | Listed | Shows when animals are ready and stops failed milking | Low | Yes | D |
| Horse Flute Anywhere | Pathoschild | 1.3.6 | Listed | Call the horse anywhere | Low | Yes | |
| Self Serve for 1.6 | NeverToxic | 1.0.1, Mar 2024 | Old | Buy when the shopkeeper is away | Medium | Yes | A |
| Bulk Museum Donations | Spiderbuttons | Repo Sep 2026 | Listed | Donate many items at once | None | Yes | |
| Crops Anytime Anywhere | Pathoschild | 1.7.3 | Listed | Grow anything in any season | **High**: breaks the calendar route | Yes; crops may die | |
| AutoForager | Jag3Dagster | 4.1.2, Oct 2026 | Listed | Picks forage and shakes trees as you pass | Medium | Yes | |
| Auto Trasher | Jag3Dagster | 1.3.0, Oct 2026 | Tagged | Bins listed junk | Low; could bin a collectable | Yes | |
| Combat Controls Redux | NormanPCN | 1.4.3, Jul 2026 | Listed | Hold to swing, and attacks go the way you aim | Medium | Yes | |
| Horse Overhaul | Goldenrevolver | 1.5.9, May 2024 | Old | Saddlebag, faster and thinner horse | Medium | Empty the saddlebag | |
| Confirm Mine Ladder, Confirm Sleep | John Peters | 1.0.2, Jan 2025; not read | Listed | Ask before leaving a floor or sleeping | None | Yes | |

**To-Dew or Deluxe Journal.** To-Dew is newer and tagged for 1.6.15, so it's the pick. This guide already lists the steps, so both are optional.

## Automation

| Mod | Author | Version, date | Works | Does | Challenge | Remove | Named by |
|---|---|---|---|---|---|---|---|
| **Automate** | Pathoschild | 2.6.1, Mar 2026 | Listed | Chests next to machines feed and empty them. Its readme says XP, achievements and results match doing it by hand | High | Yes | B, C, D, E, G |
| **Junimatic** | NermNermNerm | 2.2.1 | Listed | Junimos do that work, earned through quests. Its author calls it a balanced alternative to Automate | Medium | Finish or drop its quests first; adds items | |
| **Tractor Mod** | Pathoschild | 4.24.4, Mar 2026 | Tagged | Garage bought from Robin; clears, waters, plants and harvests with no energy or water cost | High | Demolish the garage first | B, C, D, E |
| Questable Tractor | NermNermNerm | Not read | Listed | Makes you repair the tractor through quests | Medium | As Tractor Mod | |
| Tractor Lite | ZeroXPatch | 1.0.0, Jan 2026 | Tagged | A smaller take on the tractor | High | Not read | |
| Better Junimos | hawkfalcon | Not read | Listed | Junimo huts plant, fertilise and work in rain | Medium | Yes | B |
| Deluxe Grabber Redux 1.6, or Fixes | Nykal145; Rafia-Bee | Nexus | Listed | Auto-Grabbers also pick up truffles, forage and crops | Medium | Yes | B (its older name) |

**Compared.** Automate is the standard and the best maintained. It removes the daily machine round, which is most of the late-game chore work. If you want that earned, choose Junimatic. Don't run both on the same machines. Junimatic and Questable Tractor add quests and items, so check their recipes against MOD-6 before using them for 100%.

## Fishing helpers, cheats and convenience

None of these blocks achievements (MOD-3). They're listed for completeness, not as advice to use them.

| Mod | Author | Version, date | Works | Does | Challenge | Remove | Named by |
|---|---|---|---|---|---|---|---|
| **TimeSpeed** | cantorsdust, Pathoschild | 2.8.1, Mar 2026 | Listed | Slows, speeds up or freezes the clock | Medium at a mild setting, high if frozen | Yes | A, D, E |
| **Skip Fishing Minigame 2** | philosquare | 1.2, Mar 2024 | Old | Catches the fish without the minigame | High | Yes | |
| Skip Fishing Minigame | DewMods | Nexus | Listed | Same job | High | Yes | |
| Yet Another Fishing Mod | NeverToxic | 1.2.0, Nov 2024 | Tagged 1.6.14 | Adjust difficulty, bar size and automation piece by piece | Low to high | Yes | D |
| Full Fishing Bar | Jag3Dagster | 1.2.1, Aug 2026 | Listed | A full-height bar | High | Yes | |
| Fishing Assistant 2 | ChibiKyu, KilZenc | Not read | Listed | Fishes for you | High | Yes | |
| **CJB Cheats Menu** | CJBok, Pathoschild | 1.42.0, Apr 2026 | Tagged | Money, time, warps, friendship and more | High | Yes; changes stay | B, D, E |
| CJB Item Spawner | CJBok, Pathoschild | 2.5.6, Mar 2026 | Tagged | Any item | High | Yes; items stay | |
| Skull Cavern Elevator | Bifibi | 1.6.2, Nov 2024 | Tagged 1.6.11 | Lift stops in the Skull Cavern | High there | Yes | B, D, E |
| No Friendship Decay - Reborn | The Fluffy Robot | 28 Dec 2024 (A) | Listed | Friendship never drops | Medium | Yes | A |
| All Professions | cantorsdust | Not read | Listed | Every profession at once | High | Not read | |
| Recatch Legendary Fish | cantorsdust | Not read | Listed | Legendary fish more than once | Medium | Yes | |
| Instant Grow Trees | cantorsdust | Not read | Listed | Trees grow overnight | High | Yes | |

**Best softener for fishing:** Yet Another Fishing Mod. It eases the minigame instead of removing it, and it's newer than Skip Fishing Minigame 2.

## Controller and Steam Deck

| Mod | Author | Version, date | Works | Verdict |
|---|---|---|---|---|
| **Star Control - CustomisationPlus** | nnnextra | 1.1.9-hotfix, 2025-12-25 | 1.6.15 (search summary of its CurseForge page) | **Pick, if you want a radial menu.** Wheels for tools, items and other mods' actions. Resized for small screens, and its page shows it at 1280×800. Needs StardewUI. Remove the original first |
| Star Control | focustense | 1.0.1, Feb 2025 | Listed | **Skip.** Its readme asks for at least 1920×1080 |
| Controller Quick Menu | Greenpoison | Repo Sep 2026 | Not in the list | One button opens a list of mod actions. Made for the Deck, but its notes call parts unfinished. Its LB + RB default also needs changing |
| Zoom Level | thespbgamer | 4.5.1, Feb 2026 | Tagged | Zoom and UI scale on buttons, wider range than the game. 41 stars (2026-12-30) |
| Device Specific Zoom | cameronhimself | Repo Apr 2025 | Listed | Keeps zoom per device. Useful if you share a save with a PC (DEV-25) |
| Zoom Per Map | DecidedlyHuman | 1.0.4, Mar 2026 | Listed | A zoom level for each area |
| Font Settings | Becks723 | Repo Jul 2024 | Old | Larger or different fonts. In svVe |
| Custom Toolbar | aedenthorn, Erinthe | 0.1.3, Aug 2025 | Tagged | Move and resize the toolbar |
| Disable Joystick Chat | Spiderbuttons | Nexus | Listed | Stops the stick click opening chat |
| Smart Building (controller build) | DecidedlyHuman | 1.9.5, Jul 2026 | Tagged, experimental | Drag to place floors and fences with a pad |
| Controller Radial Keybindings | spacechase0 | 1.0.0, May 2023 | Tagged 1.5.6 | Skip: too old |

**Mod hotkeys without a mod.** Steam Input can send keyboard keys from L4, L5, R5 or a touch menu. That covers Lookup Anything (**F1**), Chests Anywhere (**B**), Data Layers (**F2**) and Automate's overlay (**U**). **Never use R4.** Several mods also let you set a controller button in Generic Mod Config Menu.

**Clashes to change.** In the svVe key list, Convenient Inventory uses the left stick for quick stack while Chests Anywhere uses it for search.

## Bug fixes and performance

No accepted all-in-one unofficial patch exists for 1.6.15. Don't install fixes in advance. Add one only when you meet its bug.

| Mod | Author | Version, date | For |
|---|---|---|---|
| Blink Fix | AlanBF | 1.2.1, Oct 2026 | Farmer blinking |
| Spouses in Ginger Island Fix | AlanBF | Repo May 2026 | Spouse visits to the island |
| Penny Schedule Fix | barrichelly | Nexus | Penny's schedule |
| Category Ingredient Display Fix | Nereithr | Repo Dec 2025 | Recipes that accept any item of a type |
| Critter Fixes | juminos | 2.1.1, Dec 2024 | Small creatures |
| Colored Object Stack Size Fix | mytigio | Nexus | Stacks of coloured items |
| Staircase Placement Fix | Becks723 | Nexus | Placing staircases |
| Fix Animal Tools | bcmpinc | 7.1, Mar 2024 | Using animal tools |
| Linux Coop Fix | Mosty | Not read | Multiplayer on Linux only |

| Performance mod | Author | Version, date | Verdict |
|---|---|---|---|
| Profiler | SinZ | Not read | Finds which mod is slow. Only useful for a large mod list |
| SinZational Speedy Solutions | SinZ | Not read | Speeds up slow game and mod code. Try only if a large setup stutters |
| Performance patches for Automate and NPC Map Locations, Background Tick Throttler | ZeroXPatch | Repo Mar 2026 | Listed, but no independent report was found. Skip unless you see the problem |
| Customizable Performance and Debug HUD | ZeroXPatch | Repo Mar 2026 | The Deck's own overlay does this |

**On the Deck the unmodded game needs none of these** (DEV-1).

## Completion trackers

| Tool | Author | Version, date | Does | Notes |
|---|---|---|---|---|
| **Stardew Checkup** (website) | MouseyPounds | 5.0.5, Apr 2024 | Reads a save file and lists what's missing for achievements and Perfection | **Pick.** No install and no effect on the save. Needs a connection. Spoils |
| UI Info Suite 2 Alternative, Lookup Anything | above | above | Mark items still needed as you find them | Enough for most collections |
| Bundle Helper | Feanor4 | Nexus | Bundle checklist | Listed |
| Museum Donation Checker | Hitaxas | Nexus | Undonated items | Listed |
| CraftCook Tracker | Cactusan | 1.2.0, Jun 2025 | Uncrafted and uncooked recipes | Listed |
| Fishing Perfection Helper | ForgetfulDoryFish | Nexus | Uncaught fish | Listed |
| Perfection Stats | ReichelHz | Nexus | Perfection details early | Listed |
| Achievement Checklist | TetsuRemo | Nexus | Achievements in game | Listed |
| Collection Progress Helper | VISION21A | Nexus | Collection totals | Listed |

These only read the game, so they're safe to remove. The guide does the same job. Their one advantage is that they know what you've already done.

## Not recommended

| Mod | Why |
|---|---|
| Save Anywhere Redux, Quick Save, Multi Save Checkpoint | Break the in-game-saves rule |
| SVSF (Do Not Use) | The list's own name says so |
| Always Active Window, Better Always Active, No Pause When Inactive | Stop the pause that makes checking the guide safe (DEV-41) |
| Stardew Get Achievement Now, Achievement Trigger | By their names, hand out achievements |
| Perfection Exclusions (rokugin, 1.0.0) | Removes items from Perfection, so the 100% list no longer matches |
| Better Chests | Abandoned; use Convenient Inventory |
| No Friendship Decay (hitachihex) | Broken since 1.2; use Reborn |
| UI Info Suite (Cdaragorn) | Abandoned; broken since 1.5.5 |
| Harvest With Scythe (ThatNorthernMonkey) | Replaced by bcmpinc's version |
| Loved Labels, Show Birthdays, Extended Reach, Fast Loads | Broken by a game update |
| Pony Weight Loss Program, Custom Reminders | Last releases 2019 and 2023 |
| cjber's Homestead Helper | Works on 1.6.15, but too new to have any feedback |

## What this means for the route

- **Frameworks, information, trackers, controller mods:** no route change.
- **Convenient Inventory, Better Crafting, Fast Animations, Passable Crops:** no route change, days get easier.
- **Chests Anywhere, Tractor, Automate, TimeSpeed:** the route stays valid, but its time budgets get too generous.
- **Crops Anytime Anywhere, CJB Cheats, item spawners, fishing skips:** whole steps stop mattering.
- **Any mod that adds recipes, fish or villagers:** the 100% list changes (MOD-6).

## Open

- **Nexus is needed for:** download and endorsement counts, current versions of every row marked Nexus or "Not read", and known-bug posts.
- **Owner decision:** Pathoschild's StardewModDataset has a folder of Nexus page data. Its author says Nexus gave permission. It wasn't opened, because our rule forbids mirrors of blocked sites. Allowing it would settle most missing versions and dates.
- Not all "listed" mods were checked on 1.6.15 by their authors. The list was last changed in June 2026.
- Whether Star Control - CustomisationPlus runs well on a real Deck.
- Whether Junimatic, Questable Tractor or Tractor Mod add crafting recipes that count towards Craft Master.
- Conflict: article A dates No Friendship Decay to December 2024 without naming the author. Reborn is the only version still listed as working.

## Sources

All read 2026-12-30.

- `https://github.com/Pathoschild/SmapiCompatibilityList` (Pathoschild and contributors; last change 2026-06-04)
- `https://github.com/Pathoschild/StardewModDataset` (CurseForge and ModDrop records only)
- `https://github.com/Pathoschild/SMAPI` 4.5.2 and `https://github.com/Pathoschild/StardewMods` (readmes and release notes)
- `https://smapi.io` and `https://smapi.io/mods`
- Mod repositories: dazuki/UIInfoSuite2Alt, Annosz/UIInfoSuite2, alanperrow/StardewModding, nnnextra/StardewControllers-CustomisationPlus, focustense/StardewControllers, Greenpoison/StardewControllerMenu, ncarigon/StardewValleyMods, bcmpinc/StardewHack, Dunc4nNT/StardewMods, Hedgehog-Technologies/StardewMods, spacechase0/StardewValleyMods, NormanPCN/StardewValleyMods, thespbgamer/ZoomLevel, cjber/stardew-qol and others named by author above
- A: `https://musthavemods.com/stardew-valley-quality-of-life-mods/` (2026-03-27)
- B: `https://www.switchbladegaming.com/stardew-valley/best-mods-2026-smapi-guide/` (Michael R.; shows both 2026-03-16 and 2026-10-29)
- C: `https://laptop251.com/choose-stardew-valley-mods-by-what-you-want-to-change/` (2026-11-14)
- D: `https://steamcommunity.com/app/413150/discussions/0/595136540368183353/` (15 of 51 comments seen)
- E: `https://steamcommunity.com/app/413150/discussions/0/4290314417250253998/` (15 of 16 seen)
- F: `https://forums.stardewvalley.net/threads/mod-recommendations.41725/` (one poster)
- G: `https://jenna-juffuffles.gitbook.io/svve` (JennaJuffuffles; reviewed 2026-10-02)

Not reached: nexusmods.com and stardewvalleywiki.com (blocked, not opened); a note.com list (404); smapi.io/stats (no data loaded).
