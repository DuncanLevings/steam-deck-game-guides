# Mods

Owner asked about Nexus Mods, sorted by downloads, on 2026-12-30. Read that day: the first three list pages (60 of 218 mods) and the pages of mods 43, 58, 123 and 124 [S7]. Earlier notes: `source-notes/r-deck-mods.md`. **Choice pending.** The route's facts come from the unmodded build.

## Proposed

| Mod | Use | Changes to the guide |
|---|---|---|
| Mod Importer 1.5.2, ModUtil 2.9.0 | loaders the others need | setup step |
| Pony's Quality of Life 2.6.4, information features only | hidden boon requirements and clashes, hammer lists, chamber counter, boss health numbers, bulk trades, fishing practice, urn warning | short variants in the boon, fishing and Broker text |
| RoomSecretIndicator (2021) | lists fishing spots, troves and Chaos gates before leaving a room | fishing and trove text. Its page has not been read, only the list entry |

## Pony's features that change the rules (all on by default, set in `config.lua`)

| Feature | Effect on this route |
|---|---|
| CompleteAllBounties | One high-Heat win pays every lower bounty of that weapon. Removes most of the 60-hour bounty grind |
| AlwaysEncounterStoryRooms | Sisyphus, Eurydice and Patroclus appear every attempt. Removes most waiting in three stories |
| GodKeepsakes | A god's keepsake works again in each region. Easier builds and boon lists |
| PostBossWeaponSelect | Swap weapon after a boss |
| BloodRefund | Titan Blood can be taken back for Keys |

Off by default and to stay off: ForceThanatos, ForceRoomRewardType, UnlockHiddenAspects, RoomObjectSpawnChances, GodMode, CustomPerRunLoot, DisableAchievements.

## Not proposed

- **OlympusExtra 1.4.3**: Apollo, Hestia, Hera and Hephaestus boons. In beta by its own page, warns about crashes and damaged saves. More gods in the pool make the original boon lists slower. Better on a separate save after 100%
- **Electro's Tweaks, Mirror of Night Extended, Weapon Mastery, Pony's Adjustable Balance**: change progression or balance, so the guide's numbers would be wrong
- **Resources Scale with Heat, Reroll Everything**: fair but easier; every resource budget would change
- **Cheats**: Codex Menu, free Broker, contractor, aspects or Mirror, Easier Fishing, Perfect Automatic Fish Catch, Lower Keepsake Threshold, finished save files

## Open

- Installing on a Deck: the importer is a program run after each change. A Python version exists. No written Deck guide for this game was found, so it is untested
- Pony's page says to install while not in an attempt
- Achievements: the DisableAchievements feature is off by default, which suggests they work; not confirmed by a page
- Mods need game files that match build 10929685; nothing on the pages names a build
