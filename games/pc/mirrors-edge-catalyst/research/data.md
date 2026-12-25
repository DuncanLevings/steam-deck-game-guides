# Game data

Source S010: the owner's Steam install, app 1233570, build 10351434, read 2026-12-24. Read only; nothing decoded is committed.

- Frostbite archives, LZ4 blocks. **Readable without a key.** The settings files (`initfs_Win32`) are plain too
- `source-notes/tools/fb.mjs` reads them, `index.mjs` lists every object (about 2 s), `survey.mjs` counts
- 1,244 bundles, 43,704 named objects. In a sample of 219, 218 unpacked with a matching SHA-1. The other one was missing from the catalogue read so far
- The `Patch` folder wins over `Data`. Its catalogues have a second table for patched objects that the reader skips for now

| Found | Count | Check |
|---|---|---|
| Electronic part pickups | 251 (159 boxes, 92 kiosks) | Matches the 251 in the collectibles guide seen in search |
| Delivery missions | 18 | By level name only |
| Other city jobs | 40 | By level name only |
| Achievement codes | 49 | Matches Steam |
| Difficulty table | none | The settings mention a debug difficulty table that isn't in the shipped data. S005 also says there are no difficulty modes |

Stage 2: gridLeaks, documents, recordings, bags, Dash star times, upgrades, enemies, English text.
