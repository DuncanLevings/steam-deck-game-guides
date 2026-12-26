# Mods with Daughters of Ash

Researched 2026-12-25. Nothing downloaded or tested. Base mod descriptions and install steps: `../../dark-souls-prepare-to-die-edition/research/mods.md`.

## What the mod changes

- The author: "completely incompatible with almost any other Dark Souls mod", including randomizers; start from a fresh install. https://daughtersofash.wordpress.com/2019/01/02/release-dark-souls-daughters-of-ash/ (2019-01-02)
- The installer edits `DARKSOULS.exe`. https://dark-souls-1-daughters-of-ash.fandom.com/wiki/Installing_the_mod (2026-11-04)
- PTDE file list: `chr`, `menu`, `msg`, `param`, `script`, `sfx`, `event`, `map`. In `menu` only `ENGLISH/menu_local.tpf`; in `msg` the English `item.msgbnd` and `menu.msgbnd`; no font, DLL or ini. https://api.github.com/repos/Grimrukh/Daughters-of-Ash/git/trees/master?recursive=1 (repository last pushed 2020-02, older than the last PTDE release; the last 0.7% of the listing was not read)

So mods that only override textures through DSfix should not collide (inference from the file list). Mods that replace params, text, maps, events or the exe do.

## Verdicts

| Mod | Verdict | Why | Evidence strength |
|---|---|---|---|
| DSfix 2.4 | **Use**, resolution only: anti-aliasing off, `unlockFPS 0`, install before unpacking | DLL wrapper, edits no game files. No conflict documented. One DoA + DSfix launch crash (Jan 2019, cause unknown, reinstall fixed it); the same player had finished a run with DSfix without DoA | Untested with DoA on Deck |
| High-Res UI and Subtitle Fonts | **Use** (needs DSfix texture override) | Mod ships no font files | Inference, no report |
| Highly Visible Health Bars | **Use** (same) | One HUD texture override; mod ships no shared HUD texture | Inference, no report |
| Steam Deck button prompts | **Use, check prompts** | Texture override; mod ships only an English localised menu texture | Inference; its own author had not done a full run |
| DS1 FPS Unlock (PTDE) | **Unknown: leave off for the first run** | Changes code in memory and the exe's 4 GB flag; recognises PTDE by `SizeOfImage` 0x11C2000 and checks bytes before patching. Nothing says whether the unpacked, DoA-edited exe passes, or how its physics fixes behave with changed maps | No report |

Sources: https://steamcommunity.com/app/211420/discussions/0/1744483505482943460/ (Jan 2019), https://github.com/HotPocketRemix/UnpackDarkSoulsForModding , https://github.com/zofrea1/DS1-FPS-Unlock-PTDE-Remastered

- The author's blanket warning covers all four add-ons in principle. Each "use" above rests on them not touching the files the mod replaces.
- A mod that fails can be removed: delete `dinput8.dll` (or the one texture) without reinstalling.
- DSfix 60 fps keeps its ladder and jump risks (base file). The mod moves routes and adds drops, so treat 60 fps as a further unknown.
- Other overhauls, Replayer's Convenience Fixes and randomizers: **avoid** (they replace the same params and files).
- Start screen crash fix (replaces a video file): unknown; add only if the crash happens.
