# Missables, deadlines and points of no return — The Wind Waker HD (Wii U, USA)

Original summary, Stage 2, 2026-12-24, stages agent. Claim IDs `MI-nnn` are permanent. Sources as in `stages.md` (S001 Prima HD eGuide, S002 Zelda Central, S003 Gamer Guides, S004 Zelda Xtreme HD). The main session checks deadlines against decoded actor and event conditions (`data.md`).

Grades: **2+ sources**, **1 source** (single-source, flagged), **lead** (inferred, not stated by a source). Policy context: in-game saves only, every optional grind skippable.

## Summary

Almost every tracked collectible stays available to the end: Pieces of Heart, charts and their sunken treasure, upgrades, bottles, songs, Tingle Statues and minigame prizes can all be collected after the Triforce hunt, before entering Ganon's Tower for good. The real permanent losses are **Nintendo Gallery photo subjects** that leave or die. Figurines carry over into the Second Quest (S001, S002), but this pack treats one file, so those windows are deadlines. The other permanent line is the **end of Ganon's Tower** (MI-030).

## Nintendo Gallery photo windows (permanent on this file)

A colour photo needs the Deluxe Picto Box (ST-034). Carlov's gallery opens after the Forbidden Woods (ST-063); the photo can be kept in the Picto Box (12 slots) and handed in later, so the deadline is for **taking** the photo, not delivering it — except at the very end (MI-030).

| ID | Subject | Deadline | Sources | Grade |
|---|---|---|---|---|
| MI-010 | Kogoli (Rito on the Dragon Roost ledge) | Before he leaves: before Dragon Roost Cavern (S001) or before Medli is awakened with the Earth God's Lyric (S002). Take it on the first Dragon Roost visit to satisfy both | S001 rito-aerie; S002 figurine-collection, 100-completion-checklist | 2 sources, deadline disputed (C-05) |
| MI-011 | Big Octo | Before all six Big Octos are defeated (they don't return) | S001 nintendo-gallery, the-spirit-of-water…__introduction; S002 figurine-collection | 2 sources |
| MI-012 | Zephos & Cyclos (one photo of Cyclos in his cyclone) | Before Cyclos is shot down for the Ballad of Gales (ST-100). S001's triangle page instead says photograph Zephos while Cyclos is still around | S001 nintendo-gallery, northern-triangle-island; S002 figurine-collection | 2 sources |
| MI-013 | Helmaroc King | During the Forsaken Fortress 2 boss fight only (e.g. while its beak is stuck) | S001 nintendo-gallery, ff-a1 (visit 2); S002 figurine-collection | 2 sources |
| MI-014 | Tetra (also gives Gonzo, Mako, Niko, Nudge, Senza, Zuko) | Between the Helmaroc King and the scene in Hyrule that reveals her as Zelda (she follows Link). S002 adds a Second Quest chance on Outset | S001 nintendo-gallery, ff-a1; S002 figurine-collection | 2 sources |
| MI-015 | Red (masked) Wizzrobe, Wind Temple mini-boss | Before defeating it | S001 nintendo-gallery, wind-temple-d1; S002 figurine-collection | 2 sources |
| MI-016 | Gohdan | **Not missable** (settled 2026-12-25): the Gohdan head actor is placed in every layer of `SirenB_Room0` (DATA-011), is never deleted after the fight, and registers itself as a photo subject every frame it is drawn [zeldaret/tww `d_a_bst.cpp`]. S001: boss room can be re-entered | S001 nintendo-gallery; DATA-011 | dump + decomp + 1 source |
| MI-017 | Gohma, Kalle Demos, Jalhalla, Molgera | First fight, or the Ganon's Tower rematch rooms | S001 nintendo-gallery, ganons-tower; S002 figurine-collection | 2 sources |
| MI-018 | Mighty Darknut (caped) | Between returning to Hyrule with the full Triforce and the end of Ganon's Tower | S001 nintendo-gallery; S002 100-completion-checklist | 2 sources |
| MI-019 | Phantom Ganon | Forsaken Fortress 2 mini-boss or any Ganon's Tower maze fight, before the last one | S001 ganons-tower; S002 figurine-collection | 2 sources |
| MI-020 | Puppet Ganon | During the fight. S001: photograph the boar form, then save and reload (Link returns to the Phantom Ganon room) to carry the photo out; S002 the same, then use the portal to reach Carlov | S001 nintendo-gallery, ganons-tower; S002 figurine-collection | 2 sources |
| MI-021 | Ganon and Princess Zelda | Photo during the final fight (save after, reload) **or** buy Lenzo's Legendary Pictographs (Ganon's; King of Hyrule's gives Zelda too per S001). Legendary pictographs depend on moon phase and story progress (S002) | S001 nintendo-gallery; S002 100-completion-checklist > VI | 2 sources; the pictograph route is the safe one |
| MI-022 | Korok sprouts (Aldo, Drona, Elma, Irch, Linder, Oakin, Olivio, Rown) | Not missable: in Forest Haven before the Woods, then on their tree islands | S001 nintendo-gallery; S002 figurine-collection | 2 sources |
| MI-023 | Knuckle | Needs all five Tingle Statues (dungeon chests); he then appears on Tingle Island. No deadline given | S001 nintendo-gallery; S002; S004 hd-whats-new | 2 sources |

Rich/poor pairs (Maggie's father, Mila's father) and young/old pairs (Komali, Medli) come from one photo or have two chances, so they are not deadlines (S001, S002).

## Story state changes

| ID | Point | Detail | Sources | Grade |
|---|---|---|---|---|
| MI-001 | Outset pig herding | Rupee errand exists only during the prologue; rupees only, nothing tracked | S001 islands-of-the-great-sea__outset-island-b7 | 1 source; not a coverage loss |
| MI-002 | Forsaken Fortress visit 1 | PoH 1 can be taken on either visit (S001); not a deadline | S001 ff-a1; S002 heart-piece-locations | 2 sources |
| MI-003 | Dungeon revisits | Dungeons stay enterable after their bosses; no source says a dungeon chest, chart or Tingle Statue is lost after clearing (S001 sends the player back to Dragon Roost Cavern for TC 39/11 via the warp pot) | S001; S002 | lead; data confirms dungeon flags |
| MI-004 | Tower of the Gods after Gohdan and after the Triforce | Stays enterable (Beedle sells there; the final return uses it). No source reports a chest becoming unreachable | S001 islands-of-the-great-sea__tower-of-the-gods-e4; S002 | lead |
| MI-005 | Windfall on the pirates' night (Bombs) | Side quests closed during that visit only | S001 the-spirit-of-water…__windfall-island-d2 | 1 source, temporary |
| MI-006 | Ghost Ship | Boarding is one-time: after its chest the ship never returns. The only reward is a shard, which can't be skipped | S001 triforce-shard-3-diamond-steppe-island-a6 | 1 source |
| MI-007 | Big Octos | Each stays dead; the reward is taken at once (ring of light). Only the figurine is affected (MI-011) | S001 legendary-checklist__big-octos; S002 big-octos | 2 sources |
| MI-008 | Blue ChuChus | Each drops its Blue Chu Jelly once (later kills drop a rupee). Doc Bandham needs 15 of them for Blue Potions; enough exist (21–23, CV-071) | S001 legendary-checklist__blue-chuchus; S002 blue-chuchus | 2 sources |
| MI-009 | Selling spoils to Beedle | Selling Joy Pendants, Skull Necklaces, Golden Feathers or Knight's Crests can leave the player short for Mrs. Marie (40), Maggie's father (20), Hoskit (20), Orca (10). Not permanent (enemies drop more) | S002 100-completion-checklist > IX | lead |

## Points of no return

| ID | Point | Detail | Sources | Grade |
|---|---|---|---|---|
| MI-030 | Ganon's Tower | The main hall's torch puzzle opens a portal back to the sea, so the tower isn't a trap until the final doorway after the warp-pot platform. Hand every photo to Carlov and finish all collection before the final stairs; the Puppet Ganon/Ganon photos rely on saving and reloading (MI-020, MI-021) | S001 ganons-tower; S002 ganons-tower | 2 sources |
| MI-031 | Credits | After Ganondorf the game offers a cleared save for the Second Quest; nothing more can be collected on the original file | S001 ganons-tower; S002 ganons-tower | 2 sources |
| MI-032 | Hero's New Clothes / Second Quest outfit | Second Quest only (Link keeps his everyday clothes, Aryll wears pirate clothes); a reward of finishing, not a 100% item for this file | S001 ganons-tower; S002 ganons-tower | 2 sources; excluded (CV-099) |

## Timed or conditional, never permanent

| ID | Item | Condition | Sources | Grade |
|---|---|---|---|---|
| MI-040 | Withered Trees (PoH 40) | All eight watered from one bottle of Forest Water within 30 minutes (HD; 20 on GC); failure just restarts | S001 legendary-checklist__withered-deku-trees; S002 the-forest-water-challenge; S004 hd-heart-pieces | 3 sources |
| MI-041 | Auction | One item per night, random order; every item stays on offer until won | S001; S002 | 2 sources |
| MI-042 | Fire Mountain / Ice Ring | 5-minute freeze/thaw windows; repeatable | S001; S002 | 2 sources |
| MI-043 | Lenzo's Legendary Pictographs | Change with the moon phase and story progress; 150 Rupees in HD (S001 island page, S004; S001's shop table says 50, a GC leftover) | S001; S002; S004 | 2 sources |
| MI-044 | Ghost Ship location | Island by moon phase (S001 lists G7, G3, B4, E1, A6, F5, C2); Song of Passing advances nights | S001 islands pages; S002 triforce-shard-quest | 2 sources; phase-to-island mapping → data |
| MI-045 | Full-moon light rings (Light Ring Chart) | Rupees only, full moon only | S001 legendary-checklist__rings-of-light | 1 source; not tracked |
| MI-046 | Forest Firefly → Lenzo | HD gives a Joy Pendant for it (S001, S004); repeatable source of fireflies not stated | S001 forest-haven-f6-b; S004 hd-whats-new | 2 sources |

## Gaps

- Exact actor conditions for Kogoli (C-05): data or first play. Gohdan's wall photo and the Legendary Pictograph schedule were settled from the decomp and dump (DATA-011, DATA-012).
- Whether Carlov keeps accepting photos once Ganon's Tower opens (S002 says go back through the portal; nothing says he stops).
