# Phase notes — 20-koholint-sword

Research pass 2026-12-22, from the library.

- Animal Village cave: ST-086 (S001 6.1 thrown bomb on the cracked block; S002 bomb-arrow, not available before the Bow). D01 `animal-village-cave`: bombs & hookshot & feather.
- Kanalet stairs seashell: ST-089 (S001 6.1; D01 `kanalet-south-cave`). S002 takes it later; no conflict on the spot. Count 40.
- Forest three-rock cave: ST-087 (S001 6.1, S002; D01 `woods-north-cave-*` need bracelet + hookshot). 50-rupee chest is not a coverage item.
- Graveyard cave: ST-087, C-04 (route via the Hookshot, as planned). S001: rocks south of the Witch's Hut, bomb, hookshot, Feather.
- Dampé: Treasure Vault unlocks after A Passage Across + Catfish's Maw; Passageway Central after Treasure Vault (S003 chamber-dungeon). Passageway Central as the 4th Level 2 clear gives the Piece of Heart (CV-015, CV-021; S002 table). Assumes Key Hunter (phase 14) and Bombs Away! (phase 16) are done. Neither source gives a layout solution; steps give Dampé's brief and the Y check (SY-053).
- Fishing seashell: CV-035 says first fish of size 100+ (D01 `fishing-100`, D02 sizes in cm); R01 F7.3 says 45 inches. Bloopers 80–120 (D02), after the Wind Marimba (D02, S003). The step's done condition (the fisherman gives the seashell) holds under either threshold, so no verify. Count 41. Blooper handling from S001 7.1.
- Money grind: RT-011 (Bloopers 45–60).
- Bow: 980 (ST-079, RT-001). New finding from D02 (`ShopItem` slot 2, `Conditions`): the Bow slot needs a Shovel owned; with no Shovel the shop offers a Shovel (needs ShieldGet). Category 11 is assumed to be "item held", untested for a traded item, so the step covers both cases and carries a verify. If the shop sells a Shovel for 200, the Goriya buy-back in phase 25 (300) is unnecessary: lead agent to adjust 25-bird-key-shovel and RT-001.
- Grind done-when raised from "980 + 100" to 1,280 to cover the possible 200 Shovel.
- Koholint Sword: EN-001, ST-095, CV-037; effects from S001 (double damage, beam at full health).
- est raised 70m → 75m.

## To confirm

- Whether the Town Tool Shop shows the Bow, or a Shovel, while the Shovel is traded to the Goriya (D02 `ShopBowCondition`/`ShopShovelCondition` imply a Shovel). Step `20-koholint-sword-bow` has a verify. Tried: D02 Conditions and ShopItem; no walkthrough buys the Bow after the trade (S001 and S002 buy it before). Untried: none in the library.

- Settled by the lead (2026-12-22): D02 `Conditions` show the shop restocks a Shovel (200) whenever you have none, and the Bow only while you own one. Step `20-koholint-sword-bow` now buys the Shovel then the Bow; verify removed; the Goriya buy-back step in phase 25 was dropped.
