# Systems — The Legend of Zelda: Link’s Awakening (Switch 2019, update 1.1.0)

Original summary, Stage 2, 2026-12-22. Outline for the handbook. Claim IDs are permanent. Sources as in `coverage.md`: S001 Zelda Dungeon, S002 Gamer Guides, S003 Zelda Wiki, D01 LAS Randomizer logic, **D02** game datasheets from `la-re-notes` (game data: conditions, reward tables, fish sizes, warp list; no prices, no damage numbers). The handbook assumes the player has never played the game.

No enemy HP, damage values, drop odds by mode or sword multipliers were read: those live in the executable and event files, which no source decodes. Every such gap is marked.

## 1. Always-equipped gear

- **SY-001 Fixed buttons.** Sword, Shield, Power Bracelet and Pegasus Boots each have their own button once owned and are never assigned; two item buttons hold everything else (S003 game page; S001 mentions equipping a bottle to X or Y). Inventory slots are fixed; the Boomerang takes the slot of the item traded for it (S003).
- **SY-002 Sword.** Found on Toronbo Shores at the start (all sources). Slashes in eight directions (S003). The **Koholint Sword (Lv2)** comes from the Seashell Mansion at 40 shells (S001, S002, S003, D01); it hits harder and fires a beam while hearts are full (S001 items page). The exact damage factor is unsourced.
- **SY-003 Shield.** Tarin returns it at the start; it blocks projectiles and flips Spiked Beetles (S001). New in the remake: blocking a shielded enemy’s attack staggers it, opening it up (S003 game page). **Mirror Shield** (Eagle’s Tower) also reflects beams and stops the Evil Eagle’s feather gusts pushing Link off (S001 items page). The Trendy Game can drop a Shield and the shop restocks one (D02 `CranePrize.Shield`, `ShopItem` slot 0), which implies it can be lost; what takes it is not in the captures.
- **SY-004 Power Bracelet.** Lv1 (Bottle Grotto) lifts rocks, pots and skulls; **Lv2, the Powerful Bracelet** (Face Shrine) lifts heavy objects such as the elephant statues and the Eagle’s Tower iron ball (S001 items page; D01 `bracelet` ×2).
- **SY-005 Pegasus Boots** (Key Cavern). Dash; dash with the sword out to break crystal blocks; **dash into trees** to shake out seashells (three in the coverage list) and apples; Boots + Feather gives a long jump (S001 items and heart list).

## 2. Assignable items

- **SY-010 Roc’s Feather** (Tail Cave): jump over pits and hazards; the most-used item (S001).
- **SY-011 Magic Powder:** Sleepy Toadstool (Mysterious Forest) to Syrup the Witch; lights torches, transforms some enemies (Buzz Blob, Giant Buzz Blob boss weakness), restores Tarin from the raccoon, and wakes the Li’l Devil (capacity upgrades). Refills: Trendy Game prize (×10, D02) and drops. Can no longer kill Cuccos (S003 game page).
- **SY-012 Bombs:** shop from the Conch Horn on (D02 `ShopBombCondition`; S001 “10 for 10”), crane prize ×20 after the Surf Harp (D02). Bombs on one button and the Bow on the other fire a bomb arrow when both are pressed (S001, S003).
- **SY-013 Shovel:** shop, 200 (S001, S002). Digs seashells (14 dig spots in coverage.md), hearts and rupees. Becomes available once the shield is owned (D02 `ShopShovelCondition`).
- **SY-014 Bow:** shop, 980 (S001). Appears only after the Shovel is owned (D02 `ShopBowCondition`, and S001: “leave and re-enter”). Arrows 10 for 10 at the shop once you have the Bow (D02 `ShopArrowCondition`; price from S003 Arrow page, a general LA statement).
- **SY-015 Hookshot** (Catfish’s Maw): pulls Link to chests, stumps, vines and trees (trees are new, S003), pulls items, stuns enemies; also speeds the Rapids raft (S001).
- **SY-016 Boomerang:** traded from the Secret Goriya after the Magnifying Lens (CV-041). One of the strongest weapons, fetches items, turns Sparks and Anti-Fairies into fairies (S001 Face Shrine chapter). The old one-hit kill on DethI no longer seems to work (S003 game page: “seemingly no longer”).
- **SY-017 Magic Rod** (Turtle Rock): fireballs, lights torches; required for Hot Head (S001).
- **SY-018 Ocarina** (Dream Shrine, Mabe Village) and songs: Ballad of the Wind Fish (Marin) opens the Egg with all eight instruments and wakes the walrus’s seashell; **Manbo’s Mambo** (Manbo, after Flippers) warps to any activated warp point, or to the dungeon entrance when played inside a dungeon (S001, S003); **Frog’s Song of Soul** (Mamu, 300 rupees, S001, S002) revives the Flying Rooster.
- **SY-019 Flippers** (Angler’s Tunnel): swim, and dive to reach underwater pieces and shells (S001 items page).

## 3. Health, healing and defence

- **SY-020 Hearts.** Start 3, maximum 20: 9 Heart Containers (8 bosses + Dampé) and 32 Pieces of Heart (coverage.md CV-016, CV-017). Damage can now be as small as a quarter heart (with the Guardian Acorn; S003 game page).
- **SY-021 Recovery sources (normal mode):** recovery hearts from grass, pots and enemies (D02 `ItemDrop` tables carry Heart entries), apples shaken from trees with the Boots (red 1 heart, green 3: S001 items page; new in the remake, S003), the Trendy Game recovery-heart prize, the shop’s heart pack (D02 `ShopItem` slot 1; price unsourced), fairies, the Secret Medicine. Hero Mode removes some of these: `difficulty.md`.
- **SY-022 Fairies and bottles.** Three bottles (coverage.md CV-052). A bottled fairy is used by hand from the item button; it does **not** revive Link automatically when he falls (S001 Tail Cave chapter and items page). Fairy sources seen in the captures: fairy fountains (one behind a bombable wall near Eagle’s Tower, S001), the Boomerang on Sparks and Anti-Fairies, lighting both torches in a Face Shrine room (S001). How much a fairy heals is unsourced (gap).
- **SY-023 Secret Medicine.** Revives Link automatically with all hearts refilled when they run out, then is used up; only one can be carried (S003, S001). Sources: Tracy’s house north of the Witch’s Hut (price conflict: S002 42; S001 says 68 for later purchases; S003 lists 7, 28, 42 across versions: **to confirm**) and one chest each in Face Shrine, Eagle’s Tower and Turtle Rock (S003, D01 `medicine` ×3). If Link already has one, the chest keeps its medicine (S003, quoting the remake’s message), so those chests act as refills after the medicine is used.
- **SY-024 Tunics** (Color Dungeon, entered by pushing the cemetery gravestones in the order from the library book, which drops when you dash into the shelf; S001, S002). **Red** doubles sword strength; **Blue** halves damage taken (S001 Color Dungeon section; S002 “Offense or Defense buff”). In the remake Link can switch between Green, Red and Blue (S003 Color Dungeon: by clearing the dungeon again; S001: come back and change). Exact switching method: to confirm.
- **SY-025 Pieces of Power and Guardian Acorns.** Random enemy drops: the Piece of Power raises attack (small explosions on hits, slightly faster run); the Acorn raises defence; both wear off after Link takes several hits (S001 items page). D02 `ItemDrop` has buff-replace flags, so they substitute for a normal drop; odds not decoded.

## 4. Capacities and money

- **SY-030 Li’l Devil upgrades** (Magic Powder on the altar): powder to 40 (Mysterious Forest well), bombs to 60 (Martha’s Bay), arrows to 60 (west Tal Tal near Turtle Rock). Order in S002: powder first (after Bottle Grotto), bombs before Catfish’s Maw, arrows on the way to Turtle Rock. Starting bomb cap 20 (S003 Bomb page). Starting powder and arrow caps: unsourced.
- **SY-031 Rupees.** Wallet cap **9,999** (up from 999); green and blue rupee values swapped versus the original (S003 game page). Fixed sources: D01 lists 2 × 300, 5 × 100, 19 × 50, 38 × 20, 28 × 5 in chests and pickups across the island and dungeons; Dampé Level 4 pays 3,600; the 50-shell reward includes 300 (rates.md).

## 5. Town Tool Shop (Mabe Village)

- **SY-040 Stock (D02 `ShopItem`, six slots; conditions in `Conditions`):** Shield (if you own one), recovery hearts, Shovel then Bow then Arrows, Bombs (after Conch Horn), a Chamber Stone slot that releases seven stones in turn (2 after the Color Dungeon, 1 after the Coral Triangle, 4 after the Thunder Drum: `ShopPanelItem`), and the Piece of Heart (until bought). Prices from walkthroughs: Shovel 200, Bow 980, Piece of Heart 200, bombs 10 for 10 (S001, S002); Chamber Stone 1,280 (S003 only). Shield and heart prices: unsourced.
- **SY-041 Stealing.** You can walk out with an item while the shopkeeper looks away. Afterwards villagers call you THIEF and re-entering the shop gets Link killed on the spot (S001 Key Cavern chapter and items page; S003 game page describes the remake’s furious face before the kill). The route never steals: it costs a death (zero-death ending, Hero Mode reset) and the shop must stay usable for seven Chamber Stones and the Piece of Heart. This is a choice, not an exploit exclusion.

## 6. Minigames and side systems

- **SY-050 Trendy Game.** 10 rupees a play (all sources). Press and hold one button to move the crane one way, then the other; when both are used it drops (S003 controls; S001: each button once). Prizes obey physics and can slip (S001). Prize list and the figure chain: coverage.md CV-030, CV-031. Featured prizes autosave when won (D02).
- **SY-051 Fishing Pond.** 10 rupees per session. Hold A to cast, tilt the stick to wiggle the lure, tap A to reel; reeling while the fish faces away or is out of the water risks breaking the line (S003; S001: stop tapping while it pulls away). Five fish types with size and rupee ranges, unlocked by instruments (coverage.md CV-035; D02). Ol’ Baron appears where a glowing ring shows on the pond (S003).
- **SY-052 Rapids Ride.** Raft Shop above the Face Shrine area, reached through a Hookshot cave; 100 rupees per ride; Raid or Race modes (S001). The Hookshot pulls the raft (S001). Prizes: CV-036.
- **SY-053 Chamber Dungeon (Dampé’s Shack, Tal Tal Heights).** Arrange chamber panels on a grid from entrance to the Nightmare’s Lair; every placed exit must connect, keys come from chest chambers, so place at least as many chests as locked doors; press Y to see what blocks the layout (S002 overview; S003 challenge texts). Chambers come from cleared story dungeons, Dampé’s rewards and Chamber Stones (S002, S001). Effect panels (+Bombs, +Hearts, +Monsters, +Wallmasters, +Rupees, +Shadow Link) add behaviour to a chamber (S001 items page). Rupees collected inside are kept (S002). Rewards and unlocks: coverage.md CV-021.
- **SY-054 Seashell Mansion** (south-east of Kanalet Castle). Stand on the scale; rewards at 5/15/30/40/50 held (CV-037). The **Seashell Sensor** (15) chimes near an uncollected shell (S001 items page, S003). BowWow, while walked, also sniffs out **buried** shells (S003).
- **SY-055 Trading sequence.** coverage.md CV-040. The inventory has one trade slot; each trade replaces the item.

## 7. Travel and information

- **SY-060 Warp points.** D02 `WarpPoint` lists ten: four pedestal portals (Ukuku Prairie, Tal Tal Mountain by Turtle Rock, Tal Tal Heights, east of Martha’s Bay by Animal Village) and six non-pedestal points (Manbo’s Pond, Dampé’s Shack, Seashell Mansion, Tal Tal Mountain East, Martha’s Bay, Tal Tal Mountain West). A point works once visited (S001); one near Eagle’s Tower is dug up with the Shovel (S001). Stepping on a portal lets you pick the destination (S003 game page); Manbo’s Mambo reaches any of them.
- **SY-061 Owl statues and Stone Beaks.** Each dungeon has a Stone Beak; with it, the dungeon’s owl statues give a hint (S001 items page). Overworld owl statues are landmarks in several seashell and heart directions. Ulrira’s telephone booths give hints (S002).
- **SY-062 Map, pins, Memories.** The map takes markers and pins; the Memories screen replays conversations and marks where every obtained Piece of Heart and Secret Seashell came from (S003 game page). Use it to audit the coverage checklist.

## 8. Companions

- **SY-070 BowWow** (rescued after Tail Cave, walked to Bottle Grotto, then returned): eats Goponga flowers, sniffs buried shells (S001, S003). **Marin** follows Link from the Toronbo Shores cliff scene to the walrus (after the Ocarina, before Yarna Desert); extra reactions, no reward (S001). **Ghost** follows after Angler’s Tunnel: house at the west of Martha’s Bay, then his grave: Bottle (S001, S002, D01). **Flying Rooster** (Song of Soul at the weathervane): carries Link over gaps; Bird Key route (S002, D01).

## 9. Saving

- **SY-080 Autosave.** Almost every permanent pickup autosaves: D02 `Items` sets `autoSave` for all equipment, keys, dungeon items, instruments, trade items, seashells, Pieces of Heart, Heart Containers, bottles, songs, capacity upgrades, Chamber Stones and rupees of 20 or more; it is off for arrows, hearts, 1- and 5-rupee pickups, fairies (loose or bottled), apples and the attack/defence buffs. Featured crane prizes also autosave (`CranePrize` options). A soft reset therefore returns to the last such pickup or save, which makes the zero-loss policy cheap: little progress is ever lost.
- **SY-081 Manual save, game over and quit options** are not described in any capture (gap; `00-setup` and the first-play notes must confirm). The zero-loss policy and the death count depend on this: `difficulty.md` DF-006.

## 10. Hero Mode

- **SY-090** Chosen when a new file is created; double damage, no recovery hearts, mini-bosses drop no fairies; a monster icon marks the file and the HUD (S003 Hero Mode page). Details and consequences: `difficulty.md`.
