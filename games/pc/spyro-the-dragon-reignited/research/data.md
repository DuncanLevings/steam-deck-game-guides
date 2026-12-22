# Game data

Status: **readable, and validated for level contents.** Read 2026-12-21 from the owner's Steam install, build 3849171.

## Files

Unreal Engine 4.19 pak files, version 4, not encrypted. The checksum is the SHA-1 of each pak's index, stored in its footer. The paks themselves weren't hashed.

| Pak | Bytes | Files | Index SHA-1 |
|---|---|---|---|
| pakchunk0 | 9488523551 | 58539 | e8da0b4eff79555bb5228091c653734c3b59533b |
| pakchunk1 | 22454390892 | 99043 | 5773d4ed015e6f591fbd6659d3d8588bb6c1e69e |
| pakchunk2 | 6870068824 | 31623 | 01e019402f7fdc8738559b7ba4f51bafc7e4f939 |

Levels are plugins named `LS1xx` (first game), `LS2xx` (second) and `LS3xx` (third). Each has separate maps for loot, enemies, design, cinematics, transport and more.

## Tools

Private, in `source-notes/tools/`; decoded output is in `source-notes/data/`.

- `pak-index.mjs`: lists the paks. Run it first.
- `ue.mjs`: reads a package's names, imports, exports and properties.
- `collect.mjs <game> <out> [expected]`: every actor that holds an item, with its contents and position, totalled per level.
- `drops.mjs`: compares enemy lists with their drop states.
- `flight.mjs`: flight level timers. `locres.mjs`: English text. `bps.mjs`, `grep-names.mjs`, `refs.mjs`, `peek.mjs`, `peek2.mjs`, `gaps.mjs`: inspection helpers.

## Decoded: gems, dragons and eggs per level (first game)

How contents are stored:

1. The actor's own saved item list.
2. If it has none, its blueprint's default list.
3. A loose gem with neither is worth its colour's value.
4. An enemy with neither drops the gems listed in its death state.
5. When an enemy's saved list and its drop states disagree, the drop states win.

Gem values, from the gem blueprints: red 1, green 2, blue 5, yellow 10, purple 25.

Validation against S002, per level:

- **Dragons**: 80 of 80, every level matches.
- **Eggs**: 12 of 12, every level matches.
- **Gems**: all 30 levels with placed gems match exactly, once rule 5 is applied. Rules 3 to 5 were added after the first comparison to explain mismatches; none changed a level that already matched.
- **Flight levels** (5): no placed gems. S002 says 300 are awarded for finishing.

Rule 5 matters in two levels, both of which looked too high before it:

- **Gnorc Cove**: the 14 Engineers list two gems each but drop one. 433 becomes 400.
- **Gnasty Gnorc**: Gnasty lists six purple gems but drops one when hit and four when beaten. 525 becomes 500.

Checked over 596 enemies: 577 have a saved list equal to their single largest drop. The rest are the 14 Engineers and Gnasty above, Doctor Shemp and Blowhard (whose drops over several hits add up to their list), and 2 Artisans gem thieves with nothing readable.

**Gnasty's Loot**: decoded contents add up to exactly 2000.

## Decoded: world gates, flight timers, counts

- **Balloonists**: goal type and value on each placed Balloonist. Marco 10 dragons, Gosnold 1200 gems, Tuco 5 eggs, Cray 50 dragons, Amos 6000 gems. S011 agrees on all five.
- **Gnasty's World heads**: the scripts' function names show what each checks, not the exact logic. Twilight Harbor: a dragon and a portal exit. Gnasty Gnorc: a portal exit. Gnasty's Loot: completion percentage, a dragon and a portal exit.
- **Flight levels**: start time, targets and bonus seconds (systems.md). Sunny and Crystal Flight's start times match S004.
- **Achievement objects**: placed counts match the written methods for 7 vultures, 3 skiers, 5 spiders, 5 mushrooms, 6 gears, 3 + 2 fairies, 4 Tree Tops ramps, 8 bulls.
- **Default controls**: Config/DefaultInput.ini.
- **English text**: menus and subtitles, used for hints only. Never copy it into the guide.
- **Rosters**: enemies, chests, whirlwinds and fairies per level, in source-notes/data/s1-roster.json.

## Second and third games

The reader runs on both without errors. Their totals haven't been checked against any source, so they are leads only.

## Not decoded

- Exact script logic of achievements and skill points: only names, counts and placed objects were read, not the compiled code. Methods come from written sources (methods.md).
- Which key a locked chest needs: keys aren't stored as readable item types. Key places come from the walkthroughs.
- Turning positions into useful directions. Coordinates alone don't say how to reach something.
