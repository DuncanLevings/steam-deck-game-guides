# Game data

Stage 2 starts here (`docs/agents/research-and-sourcing.md` → Game data first). Nothing from the dump is committed: not the file, its decrypted contents, decoded tables or in-game text.

## Owner dump (received 2026-12-22)

| Field | Value |
| --- | --- |
| File | `0004000000033500 … (CTR-P-AQEE) (v0.1.0) (U).legit.cia`, kept in the owner's Downloads folder (not copied into the repo) |
| Format | CIA with the console's legit ticket |
| Size | 477,205,504 bytes |
| MD5 | `ee86c150c63dae63973b4e9a1aef0b2e` |
| SHA-256 | `29f2094e1c02d903ad915b44ef705f011219f96c7f796ea90b7dd01a8cd14a09` |
| CRC32 | `b060db70` |
| Title ID (TMD) | `0004000000033500`, USA (product code AQEE) |
| Title version (TMD) | 16, which is v0.1.0 |
| Content 0 | main NCCH, 476,643,328 bytes, SHA-256 `d4d7f658…539b16`, **encrypted** (TMD type 0x1) |
| Content 1 | e-manual NCCH, 532,480 bytes, SHA-256 `90b11ba4…bd4b0b8`, encrypted |

Read with a small CIA header and TMD parser (Python, kept outside the repo). The values above come from the file's own header and TMD, not from the filename.

## DATA-001: the contents are encrypted

Both contents carry the TMD "encrypted" flag, and the first NCCH header doesn't show the `NCCH` magic in the clear. So the data can't be read until the dump is decrypted. That takes keys from the owner's own console. Keys are never downloaded or searched for (AGENTS.md rule 16).

Options for the owner, all on their own 3DS with GodMode9:

1. Make a decrypted copy of the game. GodMode9 can decrypt a CIA in place or build a decrypted `.cia`/`.3ds` from the installed title or the cartridge.
2. Or dump the console's own key material (boot9/`aes_keys.txt`) for Azahar and the extraction tools to use locally. Those files stay out of the repo and out of any report.

Option 1 is simpler. Azahar's handling of encrypted titles is checked in Stage 2 (`device-compat.md`) either way.

**Privacy:** a legit ticket can carry the owner's console and eShop IDs. The CIA must never be shared or uploaded.

## Revision checks still to do (Stage 2)

- Whether v0.1.0 (title version 16) is the only USA revision, and whether Ocarina ReFramed's USA build targets it (`mods.md`).
- The tables to decode once the data is readable: item and collectible locations (Gold Skulltulas, Pieces of Heart), Master Quest dungeon differences, damage values, shop prices, text. Each gets a validation check here.
