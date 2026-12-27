# Mods

Survey for the intake, 2026-12-26. Nexus lists 208 files for the game; sorted by endorsements in the built-in browser. **Agreed 2026-12-26:** Explorer (136), Extremely Larger Loot Beams (235), Remove Checkpoint Flashbang (200), No Intro Fix (204), and Auto Loot (195) as an optional extra. Added the same day: Trait Max Level Cap 60 (57) and Extra Ring and Amulet Slots (239). From Hell will be its own version pack, after this guide. None are checked on the Deck.

| Mod | What it does | Fit |
|---|---|---|
| Remnant: From Hell (Nexus 36) | Overhaul: removes Normal and adds a Hell difficulty, roaming Challenger bosses, reworked areas and fights, new gear, rebalanced items. Updated 2022-02-25 | Would be its own version of the guide, not a toggle |
| Vanilla Bug Fixes 1.0.3 (separate file on the same page) | Fixes, plus some balance changes; see below | Not recommended for this guide |
| Remnant Save Manager (Razzmatazzz, GitHub) | Backs up saves, and reads a save to list the events and items its worlds rolled | A Windows tool, not a mod. Its analyser reveals what a roll holds |

Left out: 100% save files, and mods that multiply ammo, scrap, iron, experience, or raise level caps. They remove the grinds and limits the guide is built around.

## Vanilla Bug Fixes 1.0.3

Read from the mod page, its file list and the team's release notes (S162 to S164, all one team). No file was downloaded.

- **Repairs items that don't work as described:** Amulet of Epicaricacy, Radioactive Ember, Stalker's Brand (it raises enemy awareness in the unmodded game), Band of Discord, Guardian Axe with Arcane Strike, the Seeker mod, some melee charge attacks, and four tooltips.
- **Also changes balance:** removes hidden bonuses from the Akari War Band and Deceiver's Band, makes the Root Horror tougher, makes Obryk's helmet breakable, and stops Frostbite and Frozen stacking.
- Effect on achievements isn't stated anywhere, no Proton report was found, and development has stopped.

Recommendation: play without it. The unmodded faults above matter for the handbook and the builds, so record them there. Stalker's Brand agrees with the data: its awareness value is +15, while Ring of Shadows has -25.

Sources: S161 (Save Manager), S162 to S164 (mod 36), and the Nexus game page sorted by endorsements.

## Quality-of-life survey (2026-12-26)

Every page of the Nexus list was read by title, summary, date and endorsements (208 files). The pages of the promising ones were read in full, with comments where there were any. No file was downloaded. Nothing is tested on the Deck. Numbers are Nexus mod ids.

### What players say is missing

- Evidence is thin: one GameFAQs thread (S240) and review summaries. Asked for: faster movement, saved loadouts, favourites in the inventory, better controller buttons.
- Not pausing alone is already recorded in device-compat.md. Out-of-combat stamina was changed by the developers in Remnant 2.
- No mod was found for favourites or controller buttons. Loadouts: Armor Sets Loadout (21) is a Windows AutoHotkey script that reads the screen at 1920x1080 or above, so it won't suit the Deck. Quick Weapon Equip (201) binds weapons to keys and needs UE4SS.

### Pak files (drop into Remnant/Content/Paks/~mods)

| Mod | What it does | Evidence | Verdict |
|---|---|---|---|
| Explorer, Better Stamina (136) | Free sprinting when nothing is chasing you and no enemy is within 20 metres | 119 endorsements; author answers; one report of glitchy inventory text over time | Recommended |
| Extremely Larger Loot Beams (235) | Beams on rings, amulets, trait books and Simulacrum, seen through buildings | November 2026, 3 endorsements, no comments | Recommended, unproven. Reveals where items are |
| BIGGER Loot Beams (123) | Smaller version of the same | 309 endorsements, but three 2025 comments say it does little or nothing | Fallback only |
| Remove Checkpoint Flashbang (200) | Removes the white flash at checkpoints | 26 endorsements, no bugs | Recommended |
| No Intro Fix (204) | Blank start-up videos. Replaces game files; Steam's verify restores them | Says deleting the videos breaks the menu | Optional |
| Quiet Dog (222), No Vignette (98) | Less barking; no dark screen edges | Little feedback | Optional taste |

### Script mods (need UE4SS, a loader added to the game folder)

| Mod | What it does | Problem |
|---|---|---|
| Auto Loot Drop Item (195) | Picks up scrap, iron and ammo that enemies drop | Best of the group (28 endorsements, users confirm version 2). Needs UE4SS 3.0.1 build 946. Going back to the main menu can break it |
| SoloPause (242) | Pauses the game in menus when alone | Eleven days old, one endorsement. Listens for the Esc and I keys, so the Deck needs buttons mapped to them. Asks for UE4SS 4.0.0. The R4 plugin already freezes the game in Gaming Mode |
| Map Overlay (193), Map Name (196) | Large see-through map; area name on screen | Small text on a 7 inch screen; keyboard toggle |
| Both Boss Rewards (231) | Both boss materials from one kill | The only comment says it doesn't work. Would remove part of the route |

- UE4SS on Proton needs the launch option `WINEDLLOVERRIDES="dwmapi=n,b" %command%`. Its developers have open reports of newer Proton versions failing to load it (S241). No Remnant report on the Deck was found.
- The two best script mods ask for different UE4SS versions. Whether one version runs both is unknown.

### Not recommended

- 100% saves, skipping the Root Mother fight, multiplied loot: they remove the goal itself. For other balance mods see below.
- Difficulty Changer (225): not needed, since a new roll sets the difficulty.
- Individualized DoTs (85): only matters with other players.
- Survival Consumable Pause (240): does nothing on Apocalypse, where the Survival clock keeps running in the hub.

### Achievements

One Steam guide's author says they still got achievements after installing mods that replace character models (S242), and mentions no ban. Nothing was found for gameplay mods.

Sources: S240 gamefaqs.gamespot.com/boards/243493-remnant-from-the-ashes/78042786; S241 github.com/UE4SS-RE/RE-UE4SS/issues/1189; S242 steamcommunity.com/sharedfiles/filedetails/?id=2962870847; the Nexus pages by id, all read 2026-12-26.

## Balance changers (2026-12-26)

Enemy levels follow gear levels, not traits (systems.md), so extra trait levels are pure gain while extra gear levels are not.

| Mod | What it does | Evidence | Verdict |
|---|---|---|---|
| Trait Max Level Cap 60 (57), pak | Each trait goes to 60 instead of 20. Total points still stop at 1,000 | 368 endorsements, 25 comments. A user says traits stay above 20 after removal until reset with Reggie's item. One user's Bark Skin stuck at 53. Said to break the Elder Knowledge and Sagestone buff mods | Agreed |
| Extra Ring and Amulet Slots (239), pak | Third ring, second amulet | New (2026-12-08), but two users say it works. Its page says it works with Explorer and From Hell. Take the extras off before uninstalling | Agreed |
| 10-hour food buffs (29), pak | Hour-long food lasts ten hours | 337 endorsements. Page not read in full | Optional |
| Unequip Boss Weapon Mods, fixed version (234), script | Boss weapon mods move between guns | Two endorsements, tested on one save. Needs UE4SS | Later, if at all |
| Extended Weapon Upgrades (202), script | Guns level up with use | Needs UE4SS and a keyboard hotkey | Later, if at all |
| Trait Limit 9999 (101), Unlimited character levels (100) | No real limit | 60 is already hard to fill: 1,000 points is about 1.5 million experience | Not needed |
| Weapon and Armor Upgrade 200 (102, 103) | Gear levels to 200 | An experienced modder explains that enemies outscale the gear and upgrades can't be undone | Avoid: makes the game harder |
| Move speed +50% (128) | Faster movement, 100 more stamina | Compatibility with Explorer not stated | Skip, Explorer covers travel |
| Elder Knowledge and Sagestone buffs (45, 31, 63) | Faster experience | Reported to clash with the trait cap mod | Skip |

Compatibility of the trait cap with the extra slots isn't stated anywhere.

## From Hell, second look (2026-12-26)

From its release notes (S164) and page.

- Adds 50 guns, mods, rings and amulets, and four armour sets, mostly bought from McCabe, the Root Mother and a trinket shop. Over 50 existing items are changed, never weakened by policy. The bug fixes are included.
- Hell difficulty: bosses have about double Apocalypse health; enemy numbers nearly double. Dark Sliver, the new material, drops from bosses on Nightmare and above.
- The Shroud, Two Lizzes, Raze, Root Mother, Singe, Undying King and Dreamer fights are reworked. Bosses roam the open areas.
- Nothing in the notes changes the worlds, the campaign order or the achievements, so much of the base route could be reused.
- The team describes it as a challenge for seasoned players and advises against combining it with mods from others.
- A From Hell guide needs its 331 MB file decoded. That is a download, so ask the owner first.

Decision (owner, 2026-12-26): its own version pack, `remnant-from-the-ashes--from-hell`, after the base guide.
