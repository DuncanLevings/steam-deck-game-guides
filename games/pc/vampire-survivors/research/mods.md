# Mods — Vampire Survivors

Surveyed 2026-12-30: Steam Workshop, GitHub, Nexus (search results only), Thunderstore (both community addresses tried returned 404). No choice made yet.

## Chosen by the owner (2026-12-30)

All are optional switches. The route is written for the unmodded game.

| Mod | Version | Evidence and limits |
|---|---|---|
| Vampire Survivors UX | 0.2.0 | GitHub, MIT. Tested by its author on 1.16.107 with Proton. 5x speed still needs the game's own Speed-Up relic |
| VS Evolution Helper, BepInEx version (n3rdyguy) | 1.14.5 | Made for 1.16.x. Tooltips open by holding the controller selection for 0.5 s; pause-map icons need a pointer. Open report of heavy lag since 1.14.5 (about 180 to 40 fps on a PC). Has spoiler switches for secrets and bestiary |
| Always Pick Coin Bag | 1.0.2 | Made for 1.16. Switches on the game's own setting, which the game itself offers after 100 big coin bags. No save changes |
| More Weapon Slots and Passive Slots | 1.0.2 | Made for 1.16. +2 and +2 by default, no save changes. Changes balance, so hard clears get easier |
| VS3D | 0.1.2 | Needs be.788 or newer. Controls listed are keyboard and mouse only |
| Workshop characters | n/a | Official, no loader. Ten most subscribed, below |

Not included: VSTweaks (Nexus 87, 5.0.0, updated 2026-12-23). Its page describes the current download as a helper that other mods build on.

## The loader decides everything

- Your build runs Unity 6000.3.24f1. BepInEx issue 1440 names that exact version: builds 788 and 793 crash at start-up, even with no plugins.
- Build 794 (from the 2026-12-18 commit that updated Il2CppInterop and Cpp2IL) is the one to use. One reply on the issue, 2026-12-20, says it seems fixed. The issue is still open.
- Not found: a report of any chosen plugin running on 1.17, or of build 794 on the Deck.
- After changing the loader build, delete `BepInEx/interop` and `BepInEx/cache`. If the first start crashes, set `UnityLogListening = false` in `BepInEx/config/BepInEx.cfg` (mod authors' advice).
- **Steam Deck:** the native Linux build uses Mono and can't load these plugins. Force Proton, copy `winhttp.dll` to `version.dll`, and set the launch option `WINEDLLOVERRIDES="version=n,b" %command%` (UX mod README). Check that the save follows from the native build to Proton.

## Achievements

- No source says that mods or Workshop characters stop achievements. The official Workshop guide (pasted, N04) doesn't mention them.
- Safe order for the guide: test one easy achievement before relying on a mod.

## Workshop characters

Steam's list sorted by total unique subscribers, 2026-12-30: Shovel Knight 3848893340, Jill Stingray 3849014567, Mina the Hollower 3848803917, Virgil 3849568294, Crusader 3850911900, Plague Doctor 3850912087, Darwin 3856393888, Katana Zero 3849197553, Deadman Danny 3856673069, Cadence 3849576058. The item pages answer 429, so what each character does is not recorded yet. Workshop characters also work online; local custom characters are single player only.

## Not recommended

Gold and XP multipliers, unlimited rerolls, free evolutions, time stop, unlock everything, cheat menus, save editors and trainers: they remove the clears or unlocks this guide is about. The most endorsed Nexus mods date from 2022.

## Later content

Announced, not released: Final Update (Terraria DLC, February 2027), Pyroclasm, a fourth poncle expansion, Final Flight. Append phases when they arrive.

## Sources

- https://github.com/jaysonsantos/vampire-survivors-ux, https://github.com/Lawgikill/vs-evolution-helper, https://github.com/OffTheClockMods/vampiresurvivors-mods, https://github.com/DevelopmentStatus/VS3D
- https://steamcommunity.com/app/1794680/workshop/
- https://vampire.survivors.wiki/w/Updates/FINAL_UPDATE, https://vampire.survivors.wiki/w/Updates/1.17.127_Changelog
- https://github.com/BepInEx/BepInEx/issues/1440, https://github.com/n3rdyguy/VSEvolutionHelperEx
- Owner pastes N01 to N04, 2026-12-30 (Nexus mod list first page, Nexus 105, Nexus 87, Steam custom characters guide)
