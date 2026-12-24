# Game data — Majora's Mask 3D (3DS, USA)

Stage 2 starts here (`docs/agents/research-and-sourcing.md` → Game data first). Nothing from the dump is committed: not the file, its decrypted contents, decoded tables or in-game text.

## Owner dump (received 2026-12-24)

DATA-001. A decrypted cartridge image, kept on the owner's D: drive (`D:\Steam Deck Game Files\3DS\`), next to the OoT3D image. Read in place with a header parser that streams the zip, so nothing was extracted. The values come from the image's own headers, not the filename.

| Field | Value |
| --- | --- |
| Container | zip (No-Intro-style name) holding one `.3ds` |
| Zip SHA-256 | `de4db485d4cddbdf5baa9e37233eab41c5f8b15cef182be6feec0eff90f9a261` |
| `.3ds` size | 1,073,741,824 bytes (1 GiB card) |
| `.3ds` MD5 | `f77c428d1687534a657d402836d2d301` |
| `.3ds` SHA-256 | `089dc79b6ee4528798a6ab184c9f5f7e8cdcb3ef345817fbfde19061e695600b` |
| `.3ds` CRC32 | `c6bfc23e` |
| NCSD media ID / NCCH program ID | `0004000000125500`, product code `CTR-P-AJRE` (USA) |
| Partitions | 0: game NCCH, 660,172,800 bytes at 0x4000; 1: e-manual, 1,208,320 bytes; 7: system-update data, 28,364,800 bytes |
| Crypto | NCCH flags `0000000001030004`: **NoCrypto**, so ExeFS and RomFS read without keys |
| NCCH version / exheader remaster version | 2 / 0 |

- The cartridge image is **remaster version 0**, the launch build. Whether an eShop update exists and which build Project Restoration targets are Stage 2 checks (`mods.md`). This image's decrypted hashes can't be compared with lists of encrypted dumps.
- Next: extract ExeFS/RomFS into `research/source-notes/` (private), pick the decoding tools and record each decoded table with its validation check here.
