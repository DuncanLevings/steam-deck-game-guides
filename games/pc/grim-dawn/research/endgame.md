# Endgame — Grim Dawn 1.3.1.2 + Grimarillion v98

Status: **second pass (2026-12-21).** Sources: private notes `source-notes/systems/endgame-bosses.md` (EB) and `endgame-modes.md` (SYS-E), Crate patch notes (PN), the Japanese wiki's boss pages (W001), and the game data (D001). A second pass is needed for summon steps, drops and the community's "done" benchmark.

## What "strongest state" means here (draft)
- Level 100 (cap, D001); 55 devotion points; every quest skill and attribute point (13 and 10, data.md §7).
- The build's final sheet in place: Ghol's Malice set, the Awakened and Mythical pieces, Ascended affixes on all 15 slots, Medusa's Sash (build notes).
- Revered with the factions whose Revered augments the build uses (Barrowholm, Kurn, Bysmiel, Dreeg, Coven; data.md §6).
- Proof targets (owner's "easily clears endgame"): Ultimate with Ascendant mode on, Shattered Realm 32+ (1.3.1.2 eased physical damage from shard 32 up, PN), Crucible Gladiator wave 150 with the 6th spawn point (achievement), and every superboss below. Max shard and the Crucible's top wave are still open (systems.md).

## Superbosses (EB first and second pass, W001, stages.md)
| Boss | Where / how | Ultimate-only? | Notes |
|---|---|---|---|
| Avatar of Mogdrogen | Rhowari Legacy (Act 2 side quest, Honored with the Rovers): two random-spawn items placed at Mogdrogen's shrine, then waves, then the Avatar | no | Its shrine is also the 55th devotion shrine. W001's "Asterkarn Canyon" location is unexplained; the quest decides. |
| Ravager of Flesh / Mind / Soul | Act 5 faction quest "Cast Off the Flesh" (Barrowholm, Honored); the dialogue choice picks which Ravager | not stated | Drops helms (EB). This settles the missables.md item "Cast Off the Flesh outcomes undocumented". |
| Callagadra | Korvan Sands altar, needs a Celestial Essence from a random "Korvan Secrets" chest in Forgotten Gods | conflict: one forum thread says yes, W001 doesn't | Drops helms. |
| Crate of Entertainment | the Forgotten Gods secret quest (stages.md "Crate of Entertainment" section: 6 seal crates, Chillheart, Bonebleach Basin, 5 levers, Reality's Edge) | yes | Drops Mildly Amusing Box and Wilhelm's Wondrous Wargem (EB). |
| Clone of John Bourbon | the Stormheart secret quest's last step (stages.md ST-S-stormheart-09); the clone splits as it dies (D001 has its forms) | yes | |
| Lokarr, Master of the Crucible | last boss of the Ashes of Malmouth secret quest "The Story of D" (stages.md ST-S-d-01 to 09: Sadina's Token, Dark Heart, Storm Heart, the ghost in Mournedale, the Sanctum of the Chosen, the Edge of Reality). Settled 2026-12-21: W001's "Loroch" is Lokarr, and the game text names his set (Lokarr's Gaze, Mantle, Coat, Boots: "Lokarr's Spoils", D001 GDX1 tags). The other guide's "Daila's quest" route mixed it up with the Stormheart chain, which shares the Storm Heart and the Edge of Reality but ends with the Bourbon clone. | yes | One random set piece per kill; repeatable (ST-S-d-08, 09). |
| N'erfatal, the Questing Beast | Fangs of Asterkarn secret quest ("Got Wood?", Crate forum guide by Ceno, 2026-07-28, single source; data from D001 `areahnpcspecial.lua`). Ultimate only. Needs the Wooden Carving (Black Lodge's Ultimate chest), the Patched Notes and Shadowheart (six daggers, five from urn clusters and one from a Port Valbury merchant, merged); carrying them opens a passage near Pilgrim's Rest. Then a maze, the Kastorran temple and the boss Nuktuk, Guardian of the Way, whose death spawns N'erfatal. A beaver smith (the Portable Throne) then crafts the Armorum Excrementis set and the Mark of N'erf. | yes | Uber N'erfatal: Ascendant only, after a first kill (script token). Dagger and urn spots are in the guide author's Google Drive, not read. |
| The Dread | random in Ascendant mode; Celestial Essence at the altar raises its odds; can be turned off since 1.3.0.4 | Ascendant | Grimarillion v98 reduced its soul drops in Eternal (data.md §8). |
| Igron Worldbreaker, Ulderthorm Tempestborn | Fangs of Asterkarn giants (D001; achievements have Ultimate versions) | no | Placement in stages.md. |

1.3.0.0 raised superboss health about 15% (PN). Superbosses resist around 90% of everything, with high leech resistance (W001).

## Shattered Realm, Crucible
See systems.md §4. Waystones start up to shard 42-50 and the realm is endless (W001, single source). Open: the Crucible's top wave (150 base, 170 with Ashes of Malmouth, and Fangs of Asterkarn's "Crucible Expanded" adds 30: probably 200, from arithmetic only).

## Grimarillion endgame extras (data.md §4, §8)
- Eternal (Crucible-like mode, reworked); Shattered Affixes; Grimarillion's extra Shattered Realm floor and Diablo 3 nemesis bosses; the Lanternkin "pumpkin" boss (Halloween, Hideout). Known v98 bugs: Eternal's Reaper of Rot can't be hit and its "upper gods" quest can't complete. These are optional extras, not 100% items.

## Open
- Dagger and urn locations for N'erfatal's chain (in the guide's linked files); the three Fangs of Asterkarn superbosses the official page mentions; superboss achievements.
- Max SR shard; Crucible top wave; the community benchmark for "endgame done".
