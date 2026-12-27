# Other mods beside From Hell

Checked 2026-12-26 for the owner's seven mods. From Hell's own file list is decoded (data.md). The other files aren't downloaded, so what they touch comes from their pages, and "no overlap" is worked out from that. Nothing was run.

| Mod | What it has to change | Does From Hell change it? | Verdict |
|---|---|---|---|
| Explorer (136) | Its page names one conflict file: `Character_Master_Player` | No | Should work |
| Extra Ring and Amulet Slots (239) | Player character and inventory screen | Neither | Works, by its author's own statement, which also covers Explorer |
| Trait Max Level Cap 60 (57) | The cap is stored in each trait's own file: 51 files | Two of them, Catalyst and Demolitionist | Should work, small overlap, below |
| Extremely Larger Loot Beams (235) | Page doesn't say. Probably the loot light effects | Not the base effects. It does change the trait book item | Likely, needs its file |
| Remove Checkpoint Flashbang (200) | Page doesn't say. Checkpoint files | None of the checkpoint files | Should work |
| No Intro (204) | Two videos in `Content/Movies` | No | Works: separate files |
| Auto Loot (195) | A script, no game files | Not applicable | Author lists From Hell's materials by name, for version 1. Version 2 not stated |

## Details

- **Trait cap:** its file name ends in `_P`, From Hell's doesn't, and the engine normally gives `_P` files priority. If it replaces both shared traits, From Hell's repair of the Amulet of Epicaricacy bonus is lost for characters with Catalyst. Demolitionist has the same values in both. If From Hell wins instead, those two traits stop at 20.
- **Tattered Books** need the maximum trait points. The cap mod raises the limit per trait, not the total of 1,000, so this shouldn't change.
- **Loot beams:** if it edits the trait book item rather than its light, the two clash there and spare books might not become Tattered Books. Dark Slivers use From Hell's own light, so they won't get the big beam.
- **Seven together:** no source tested them. Explorer and Extra Slots both change the player character; the Extra Slots page says that pair works.
- **From Hell's team** advises against mixing with mods from others.
- Vanilla Bug Fixes is already inside From Hell. Never install both.

## To settle it for certain

Read the file lists of 57, 136, 200, 235 and 239 with `pak-index.mjs` and compare them with From Hell's. The owner has to download them: Nexus needs a login. Put them in `source-notes/raw/`.

## Exact file comparison (2026-12-26)

From the owner's downloads. File lists compared with From Hell's. Nothing was run in the game.

| Mod | Result |
|---|---|
| Explorer (136) | No shared files with From Hell |
| Extra Ring and Amulet Slots (239) | No shared files with From Hell. Shares the player file with Explorer; its author reports that the pair works |
| Remove Checkpoint Flashbang (200) | No shared files |
| Trait Cap 60 (57) | Shares `Trait_Catalyst` and `Trait_Demolitionist`. If its copy wins, From Hell's Epicaricacy fix is lost; the other is harmless |
| BIGGER Loot Beams (123) | No shared files, but this isn't the agreed mod. Players say it does little |
| Extremely Larger Loot Beams (235) | Not downloaded, not checked |
| No Intro (204), Auto Loot (195) | Not downloaded, not checked |
