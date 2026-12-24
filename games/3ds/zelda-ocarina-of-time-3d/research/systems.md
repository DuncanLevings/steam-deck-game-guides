# Systems: Ocarina of Time 3D

Original summary, Stage 2, 2026-12-24. Handbook outline. Claim IDs are permanent. Sources: S001-S004 and D01-D05 in `source-manifest.md`, S100+ in `mods.md` and `device-compat.md`, S220-S228 in `source-notes/manifest-sys.md`. **S220** is the US message file from the owner's cartridge (Rev 0): it gives effects and prices, paraphrased here. "Planning" or "unsourced" marks anything not established. Directions are normal-quest; Master Quest swaps left and right.

## 1. Controls, items and the touch screen

- **SY-001** A action, B sword, X and Y items, L target, R shield, Start save screen and Options, D-pad minimap. [S120; DC-021]
- **SY-002** Unmodded, two more item slots (I, II), the ocarina button, View/Navi, gear equipping, item assignment, map and song list are on the touch screen. [DC-022]
- **SY-003** With ReFramed single-screen: D-pad Left = slot I, Down = slot II, Right = ocarina, Up = Navi/View, Select = Items; Items, Gear, Map, Save and Options are one controller menu (L/R tabs); ZL toggles the minimap; C-stick is a free camera. Assign to I/II on the Items page with D-pad Left/Down. [mods.md table, MOD-040]
- **SY-004** Iron and Hover Boots are items in this version, not gear: keep them on slots. [DC-023] With ReFramed all four slots are physical buttons (inference, mods.md).
- **SY-005** Aiming bow, slingshot and boomerang can use gyro (3DS motion) or the stick; an Options toggle turns motion off. [DC-024; thonky new-in-3D] Deck gyro is untested.
- **SY-006** Arrow type is chosen by tapping the bow twice in the item menu. [S001 Items > Fairy Bow] The controller route under ReFramed is unverified.
- **SY-007** Leave ReFramed's movement and roll options and manual jump at defaults. [MOD-030]

## 2. Targeting and combat

- **SY-010** L targets (ZR/ZL are not needed). Options offer Switch (lock stays after release) or Hold targeting. [S220] While targeting, pressing R lets Link move with the shield up. [S220] Unsourced: standing still while targeting raises the shield automatically (search summary only).
- **SY-011** A jump attack (A while targeting) does double damage. [S220; S221]
- **SY-012** Damage per slash / jump attack: Kokiri Sword 1/2, Master 2/4, Biggoron 4/8, Deku Stick 2/4 (N64 figures; the 3DS stick is weaker, S001 differences). Hammer, bombs, Bombchus, Hookshot 2; Din's Fire 4. [S221; S222] 3DS values not decoded.
- **SY-013** A charged spin attack is learned at the first Great Fairy; charging it uses magic for the stronger version. [S220; ST-070]
- **SY-014** Deku Nuts stun; they are the ranged option against final Ganon. [S001 Items]
- **SY-015** Unlock points: Kokiri Sword (Kokiri Forest, start), Master Sword (Temple of Time, after three stones), Biggoron (trade, ST-200). Biggoron's Sword is two-handed: no shield while drawn; put it away to block. [S002 biggoron-sword]

## 3. Shields and tunics

- **SY-020** Deku Shield (Kokiri shop, 40) burns (e.g. Fire Keese). [DATA-007; S224] Hylian Shield (80, or free from a night grave in Kakariko) is too large for child Link to use normally. [S004; S220] Mirror Shield (Spirit Temple) reflects beams and light. [ST-184]
- **SY-021** Like Likes eat shields and tunics; killing one returns them, leaving the room loses them. The Kokiri Tunic and Mirror Shield are not eaten. [S223; S224] Burned or lost gear is rebought. [ST-255]
- **SY-022** Goron Tunic (heat; free from Darunia's son or 200) and Zora Tunic (underwater; free from the thawed King Zora or 300). [ST-120, ST-131; DATA-007]

## 4. Magic and spells

- **SY-030** The meter and spin attack come from the Death Mountain summit Great Fairy (child); the Crater fairy (adult, Hammer) doubles the meter. [ST-070, ST-122; S220]
- **SY-031** Cost tiers from the game: Fire and Ice Arrows low, Light Arrows medium, Din's and Farore's high, Nayru's maximum. [S220] Community numbers: Din's 6, Farore's 6, Nayru's 12 of the meter's units. [S222] Arrow numbers are not corroborated.
- **SY-032** **Din's Fire** (Hyrule Castle fairy, child): a fire dome; lights torches, melts, required for the Shadow Temple. [S001 Items; ST-160]
- **SY-033** **Farore's Wind** (Zora's Fountain fairy): sets one warp point, dungeons only; cast again to return. [S220; S001]
- **SY-034** **Nayru's Love** (Desert Colossus fairy, adult, bomb between the two palms): temporary invulnerability to attacks. [S220; S001 Great_Fairy_Fountains] Lasts about 30 seconds (single source, S003 items).
- **SY-035** Lens of Truth (Bottom of the Well) drains magic while on. [S001 Items] Magic restores from jars, Green Potion (30) and Blue Potion. [S220; S001]

## 5. Arrows and items

- **SY-040** Arrows: Fire (Lake Hylia sunrise, after the Water Temple), Ice (Gerudo Training Ground), Light (Temple of Time, late). [ST-142, ST-172, ST-190]
- **SY-041** Child only: slingshot, boomerang, Deku Sticks, Kokiri Sword, masks. Adult only: bow and arrows, Hookshot/Longshot, Hammer, Iron and Hover Boots, tunics, Epona, gauntlets. Both: bombs, Bombchus, nuts, spells, bottles, ocarina, Lens. [S001 Items; S004]
- **SY-042** Bombs: bag 20 (Dodongo), 30 (rolling Goron), 40 (Bombchu Bowling). [ST-060, ST-062, ST-231] Bombchus: max 50; night shop 10 for 100 / 20 for 180 with limited stock; carpet merchant 10 for 200; 40-token reward; bowling. [S002 how-to-get-bombchus; DATA-007] Whether the shop stock is finite on 3DS: single source (ST-253).

## 6. Songs, ocarina and warps

- **SY-050** Twelve songs plus the player-composed Scarecrow's Song (8 notes, taught to the scarecrow at Lake Hylia as child, repeated as adult). [S001 Songs_List; ST-076] The notes are shown in the in-game song list. [S001]
- **SY-051** Effects: Zelda's Lullaby (Triforce marks, fairies), Epona's (call horse, cows give milk), Saria's (Darunia; talk to Saria), Sun's (day/night; freezes ReDead and Gibdo), Time (moves time blocks, Door of Time), Storms (frogs, windmill and well; spawns a fairy at Gossip Stones). [S001 Songs_List; S001 3DS differences; ST-074, ST-150]
- **SY-052** Warps: Minuet (Sacred Forest Meadow), Bolero (Crater), Serenade (Lake Hylia), Requiem (Desert Colossus), Nocturne (graveyard ledge), Prelude (Temple of Time). [S001 Songs_List] Warps during a timed trade item ruin it. [S001] Warp songs are unavailable in some places. [S220]
- **SY-053** Also: owl flights (mountain summit, Lake Hylia), underwater shortcuts Zora's Domain to Lake Hylia (Silver Scale) and Zora's River to Lost Woods (Golden Scale), and the Goron City to Lost Woods tunnel. [ST-044, S002 warp-shortcuts]

## 7. Time travel and day/night

- **SY-060** Pulling the Master Sword turns Link adult; returning it to the pedestal turns him child. [S220] Child travel is first available again after the Forest Temple (single source; G-02). The two ages keep separate item sets (SY-041); planted beans, child skulltulas and child minigames wait for return visits. [ST-091, ST-252]
- **SY-061** Many tokens and prizes are day- or night-only; Sun's Song flips it. [S001 Songs_List] Where the clock is frozen (towns, dungeons): unsourced.

## 8. Epona

- **SY-070** Learn Epona's Song from Malon as child; as adult pay Ingo 10, practise, pay 10, challenge him on Epona (wager 50), win twice, jump the wall. [S001 Getting_the_Horse_Epona; S002] Then call her in Hyrule Field, Lake Hylia, Gerudo Valley and Fortress. Six carrots; emptying the meter adds a delay. [S002 how-to-get-epona] Needed for Big Poes (mounted bow), Biggoron legs and horseback archery.

## 9. Rupees, wallets and shops

- **SY-080** Wallet 99, then 200 (10 tokens), then 500 (30 tokens). [S001 Items; S220] Rupees beyond the cap are lost (game behaviour; unsourced).
- **SY-081** Shop prices from the game's table [DATA-007]: Deku Shield 40, Hylian 80, Goron Tunic 200, Zora 300; potions red 30-50 (shop dependent), green 30; fish 200, Blue Fire 300, bugs 50, Poe 30, fairy 50, Big Poe 50 (potion shop stock); arrows 20/60/90 for 10/30/50; bombs 5 for 25 (child) or 35 (adult), 10 for 50; recovery heart 10. Blue Potion is sold only by Granny after the Odd Mushroom trade, 100 (S001; the data record holds 60: conflict, confirm).
- **SY-082** A buyer (Castle Town as child, Kakariko as adult) pays fairy 25, bug 50, fish 100, Blue Fire 150. [S220; S223] Selling costs less than buying in every case except bugs (equal).
- **SY-083** The ghost shop in the Castle Town gatehouse pays 50 rupees and 100 points per Big Poe; 1,000 points (10) earns the bottle. [S220; ST-210]

## 10. Bottles

- **SY-090** Four bottles: Ruto's Letter (M), Talon's Super Cuccos, Anju's Cuccos (child), Big Poes (adult). [ST-234]
- **SY-091** Contents: **fairy** (auto-revive on death, full health in 3DS; S001 differences; thonky new-in-3D); **red** (health), **green** (magic), **blue** (both); **milk** (two drinks, five hearts each) [S220]; **fish** (release to Jabu-Jabu, sell); **bugs** (release on soft soil for a Gold Skulltula, sell); **Blue Fire** (melts red ice, King Zora); **Poe/Big Poe** (sell). [ST-080, ST-130, ST-220]
- **SY-092** Efficient use on max difficulty: two fairies plus one blue or red potion before every boss with all four bottles; keep a spare bottle for bugs or Blue Fire when the area needs it (planning).

## 11. Health and Double Defense

- **SY-100** 3 hearts at the start; 8 Heart Containers and 36 Pieces of Heart (4 each) make 20. [S001, S003, S004; ST-197]
- **SY-101** Double Defense: last Great Fairy behind a pillar outside Ganon's Castle, needs the Golden Gauntlets; halves enemy damage. [S220; ST-191; MQ-228] Gauntlets come from the Shadow trial (normal, ST-191) and the Spirit trial (MQ, MQ-225).

## 12. Gold Skulltulas

- **SY-110** 100 tokens: 44 in dungeons, 56 outside. [DATA-004] Out-of-reach tokens need Boomerang or Hookshot. Soft soil needs a bottled bug. [ST-196] Rewards at the Kakariko house: 10 Adult Wallet, 20 Shard of Agony, 30 Giant's Wallet, 40 ten Bombchus, 50 Piece of Heart, 100 a 200-rupee payout repeatable on each re-entry. [ST-195; S223]
- **SY-111** When an area has no tokens left, an icon appears by its name on the map screen. [S220]
- **SY-112** Shard of Agony: replaces the Stone of Agony; sounds near secrets, faster when closer. [S001 3DS differences; S220]

## 13. Great Fairies

- **SY-120** Six: summit (spin, magic), Hyrule Castle (Din's), Zora's Fountain (Farore's), Crater (double magic), Desert Colossus (Nayru's), outside Ganon's Castle (Double Defense). Play Zelda's Lullaby on the Triforce mark. [ST-235; S001] Pink-fairy fountains are separate: catch or touch them. [S001]

## 14. Magic beans, Gossip Stones, Sheikah Stones

- **SY-130** Ten beans from the Zora's River seller, 10 rising by 10 to 100 (550 total); plant as child in soft soil, ride as adult. [ST-073, ST-220]
- **SY-131** Gossip Stones give hints; the Mask of Truth reads them; Song of Storms at one releases a fairy. [ST-204; S001 Items, 3DS differences]
- **SY-132** Sheikah Stones (by Link's house and in the Temple of Time) show hint videos; optional and untracked; **absent in Master Quest**. [ST-241; S220; MQ-005]

## 15. Saving, dying and reset

- **SY-140** Start then Save almost anywhere outside events. Loading puts a child at Link's house, an adult at the Temple of Time, or at the entrance of the dungeon saved in. [S120; DC-052]
- **SY-141** Game Over Continue restarts at the area or dungeon entrance. [DC-052] For rollback use the emulator core Restart and load (device-compat); never save states. Boss Challenge cannot be saved mid-run. [S220]
- **SY-142** After the credits the game offers Master Quest unlock and saves; normal and MQ have separate files and MQ starts fresh. [S220; MQ-001] Exactly where the normal file reloads afterwards: unsourced (G-05).

## 16. Boss Challenge

- **SY-150** Link's bed: Nap (refills hearts) or Relive a battle. Unlocked when Sheik mentions it after the Forest Temple; lists beaten bosses, fixed loadouts, timed; Ganondorf excluded. [ST-240; S220; S003]
- **SY-151** Master Quest version: double damage, no healing items, child bosses 3 hearts, adult bosses 5. Gauntlet (all eight, one of two chests between fights, no refills) starts with 3 hearts in MQ, 5 in normal; unlocked by beating them in Boss Challenge through Twinrova (S003) or by defeating all eight (S001). [S003 boss-challenge; S001 3DS differences; MQ-006, MQ-007]

## Coverage sweep

Source page read per system: controls (S120), items and spells (S001 Items), gear (S003 gear, S004 upgrades), songs (S001 Songs_List), skulltulas (ST-195/196), fairies (S001 Great_Fairy_Fountains), bottles (S002 list-of-bottles), minigames (S002, S225), Epona (S002, S001), shops (DATA-007, S220), combat (S221, S222, S224), Boss Challenge (S003). Targeting and Sheikah/Gossip have only game-text plus short notes.

## Open questions

1. 3DS damage and magic numbers are community or N64 values (not decoded).
2. Blue Potion price (100 vs 60).
3. Where the clock is frozen; post-credits reload (G-05).
4. ReFramed arrow-type selection without touch: check on device.
