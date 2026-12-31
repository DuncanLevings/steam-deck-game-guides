# Fact-check 00-10 (phases 00 to 10, handbook 01 to 05), 2026-12-31

Fixed. DATA = find.mjs, world.json, params; FX = darksouls3.wiki.fextralife.com.

| Step or topic | Was wrong | Evidence | Fix |
|---|---|---|---|
| hb 04 sigils | Untrue White Ring hides the hollow face | data/rings.json, systems.md 12: the Dark one does | Ring and link changed |
| 07 gallows | Fire Clutch Ring: more damage "from everything else" | data/rings.json: 15% fire attack, 10% physical | Numbers given |
| 10 level | Handmaid has no Firebombs yet | common event 700 sets her row's flag; FX lists them from the start at 100 | Price given |
| 01 character | All other gifts are found later | Sovereignless Soul has no source in items.json | Reworded |
| 03 right, roofs | Only the first black mass gives Ember and shard | Two enemies, each its own one-time flag (53000980, 53000981) | Both said |
| 03 right | Halberd hollow by the Longbow not mentioned | world.json, npc 110510 | Threat added |
| 05 banner | "Down the first stairs" to the bonfire | FX: dropped off where the bonfire is | Reworded |
| 05 shrine | Leonhard "behind the thrones" | S002: by Lothric's throne | "By the empty thrones" |
| 06 giant | "Two brutes" on the bridge; robed woman and dogs left out | world.json: three c1260 there, c1230 and two dogs before it | Threats changed |
| 07 sewer | One dog by the tree | world.json: two dogs and a robed woman | Changed |
| 08 Hodrick | Sword held in both hands | CharaInitParam 27740: Flamberge, Sunset Shield, Pyromancy Flame | Changed |
| hb 03 | Life Ring sold, unlock not said; "almost nothing" up to 18; an upgrade beats ten levels | Shop row needs Dreamchaser's Ashes; curve gives 25% by 18; Long Sword +1 is +14, ten Strength is +14 | Reworded |
| hb 04 | "About 54" Embers | Ground lots add up to 57, 46 without the expansions | "More than 50" |

## me3, rechecked against its docs and source (v0.14.0)
Install line, `~/.local/bin`, the PATH message, `[[supports]]`, `[[packages]]` with only `path`, paths relative to the profile, `launch -p` with the game read from the profile, `start_online`: all as written. File order is kept when no load order is given (dependency.rs), so drops last holds. The launcher never clears its environment, so WINEDLLOVERRIDES in front of the command is passed on. It reads the normal entry's Proton choice, and the quoted Proton error is its own text.
Any Aspect Ratio and DS3 Pause steps match their READMEs. darksouls3-mod gives no launch option: said in the verify.

## Verify flags
- Settled: 10-shrine-1-yoel (S002 and the FX page agree, S003's death counts fit them), 06-settlement-1-knight (a Steam thread has him fall into the shaft, another player saw him get stuck; text says so), 00-setup-offline (Cinders wiki, DS3 Pause README and a 2016 guide all put it under System, Network).
- Left: all others in 00-setup; they need the Deck or the mod files.

## Conflicts
- FX says Yoel also dies when the Abyss Watchers die. The scripts only test the Catacombs flag 138 (m40 event 14005740). Phase 21 comes after the Watchers.

## Outside the block
- 35-wedding, line 58: Untrue White Ring should be Untrue Dark Ring.
- systems.md 9 and data.md: 54 ground Embers; the lots add up to 57.
