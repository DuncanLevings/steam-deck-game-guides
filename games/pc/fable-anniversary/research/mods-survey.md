# Mod survey: Fable Anniversary

Surveyed 2026-12-23. All 75 Nexus listings were read by title, summary, date and counts. Full description pages were read for mods 22, 27, 40 (page and readme), 74, 86, 90, 99, 104, 105 and 106; everything else rests on its listing summary. ModDB lists none. PCGamingWiki lists only the Camera Wobble Fix. No mod has been installed or tested, on PC or Deck.

## File conflicts

- `game.bin` drives Chicken (normal) difficulty and `gamehard.bin` drives Heroic (mods 90 and 104). A mod that ships only `game.bin` should do nothing on Heroic.
- Whole-file replacements of `gamehard.bin` exclude each other. `.fmp` packages load through Fable Explorer (mod 50) into an existing file, so they may combine. Untested.
- REDUX and Post-Game Encounters also replace level files and need Freeroam (mod 25).

## Gameplay: pick at most one

| Mod | What it does | Heroic? | Reception and date | Risk |
|---|---|---|---|---|
| FA: REDUX (40) | Full rebalance, cut content, new chests, moved silver keys, changed Hero Doll sources, new late enemies | Built for Chicken. Readme v2.13: renaming its game.bin and script.bin to gamehard.bin and scripthard.bin "should work" but the author hasn't tested it | 913 endorsements, 42.6k downloads, 2025-06 | Untested on Heroic; needs Freeroam. Umap files also need the Modding DLC |
| Actually Heroic Mode (104) | No potion drops, dearer level 4+ abilities, stronger armour differences, distinct weapon families | Yes, gamehard.bin only | 1 endorsement, 32 downloads, 2026-09 | Almost no player feedback; edited with ChatGPT's help, per the author |
| Hell on Albion (27) | More enemy health, new enemies in new places, tougher bosses, changed spells | Yes, gamehard.bin | 41 endorsements, 1.1k downloads, 2020-02 | Thin documentation |
| FATAL Fable (41) | Enemy damage 5 to 10 times, player weapons 3 to 5 times | Not checked | 7 endorsements, 304 downloads, 2021-03 | Unfinished per its summary |
| Spellmaster Reborn (65) | Custom Game.bin used with REDUX | Not checked | 102 endorsements, 4.7k downloads, 2024-02 | Depends on REDUX |

## Fixes and quality of life

| Mod | What it does | Notes |
|---|---|---|
| Camera Wobble Fix (90) | Stops the side-to-side camera wobble | Ships gamehard.bin and an .fmp. Prefer it to Stable Camera Fix (99), which ships only game.bin |
| Knothole Glade missing NPC fix (86) | Prevents the bug that makes a property there unbuyable | .fmp; must be in before first entering Knothole Glade |
| Fishing Competition Fix (22) | Reopens the competition if it breaks | One line in FinalAlbion.qst. Rescue only: installed early it can duplicate the fisherman |
| 60 fps menus (44) | Smoother menus | UI movies only, so no .bin conflict expected |
| FA Configurator (105) | FOV, depth of field, day length, expression wheel on LB+RB, smoother HUD | Author gives a Deck launch option. New (2026-11), 185 downloads. Its d3d9.dll conflicts with ReShade |
| Physical Shield, No Sound Effects (64) | Removes the shield's buzzing | Summary says normal and hard; probably a .bin replacement |
| No Aging, No Scars (12) | Stays 18, no scars, no buzzing | Probably a .bin replacement; Heroic support not checked |
| Skip intro videos | Not a mod: launch option `-nostartupmovies` | PCGamingWiki |

## Extra content

- Post-Game Encounters (74): four hard fights with reward chests after the Dragon Jack credits. Any difficulty. Level files only; needs Freeroam.
- Albion Deeds (106): buy occupied houses and shops without killing anyone. Patches the exe and needs Node.js on Windows. New (2026-11), 70 downloads.

## Left out

- Undermine the game's challenge or progress: cheat tables, FableMenuAnniversary, Mega OP, OP weapons (29, 68), Stop Time, Some Changes (55), Better APlus Prizes, ready-made and achievement saves, Weapons Everywhere, Arena Mod.
- Looks only: ReShade presets, faces, eyes, meshes, statures, weapon models, horns and baldness, foliage, restored intros, Jack of Blades skin.
- Not relevant to this Deck setup: ultrawide fix, PlayStation 5 icons, translations, lag fix.
- Tools or novelty: Fable Explorer, Bones config editor, Creature Randomiser, longer days (88; the Configurator covers it).

## Other findings

- The REDUX readme says Great Balls of Fire! can't be earned on Chicken, so that achievement needs Heroic. Confirm with a second source.
- ProtonDB (read 2026-12-23): Gold, Deck Verified. Several Deck reports say it runs well on Proton 9 and 10. Reported problems: very quiet dialogue on some PCs (fixed with dsound), occasional failure to start, slow loads above 60 fps.
