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
- `peek.mjs`, `peek2.mjs`, `gaps.mjs`: inspection helpers.

## Decoded: gems, dragons and eggs per level (first game)

How contents are stored:

1. The actor's own saved item list.
2. If it has none, its blueprint's default list.
3. A loose gem with neither is worth its colour's value.
4. An enemy with neither drops the gems listed in its death state.

Gem values, from the gem blueprints: red 1, green 2, blue 5, yellow 10, purple 25.

Validation against S002, per level:

- **Dragons**: 80 of 80, every level matches.
- **Eggs**: 12 of 12, every level matches.
- **Gems**: 28 of the 30 levels with placed gems match exactly. Rules 3 and 4 were added after the first comparison, to explain seven levels that didn't match. They closed five and changed no level that already matched.
- **Flight levels** (5): no placed gems. S002 says 300 are awarded for finishing.

Not settled:

- **Gnorc Cove**: decoded 433, written 400.
- **Gnasty Gnorc**: decoded 525, written 500.

Both are over, so something is probably counted twice or never appears in play. Until that is explained, use the written totals and don't publish item lists for these two levels.

## Second and third games

The reader runs on both without errors. Their totals haven't been checked against any source, so they are leads only.

## Not decoded yet

- Achievement and skill point conditions. Per-level blueprints exist (for example `BP_LS102_TulipSkillPoint`, `BP_104_SkillPoint`).
- Portal and Balloonist entry conditions
- Enemy rosters, chest types per level, extra lives
- Turning positions into useful directions. Coordinates alone don't say how to reach something.
