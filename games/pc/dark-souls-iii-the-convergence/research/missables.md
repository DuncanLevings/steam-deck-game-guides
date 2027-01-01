# Quests, covenants, endings and missables (The Convergence 2.2.1)

PC, both DLCs, offline (the mod blocks the network). Written 2026-12-31. Nothing here has been checked in play.

- **DATA** unless marked: this mod's event scripts, dialogue scripts, item lots, shop rows and map placements, compared with the unmodded files. Numbers in brackets are event flags, lots or entities. Coordinates are x, height, z on that map.
- **Unchanged, checked** = same dialogue literals (commands, flags, items, text numbers) *and* same event scripts *and* the character still placed on the map.
- **INFERRED** = my reading. **WEB**: no usable source, see Unknown.
- "Load the area" = travel, die or restart so the map loads again. Quest stages move only then.
- Prices, full stock: `shops.mjs "<seller>"`. Tome places: `data.md`. Doors and map order: `gates.md`.

## Summary for the route

1. **Most travelling quests are gone.** Siegward, Anri, Horace, Irina's rescue, Cornyx's cage, Karla's cell, Orbeck's and Greirat's recruiting and the Londor wedding have no characters left in the world.
2. **All 13 teachers and shopkeepers stand in Firelink from the first visit.** Nothing to recruit, no scroll deadline for Orbeck.
3. **Five Cinders of a Lord**, not four: Abyss Watchers, Aldrich, Yhorm, Twin Princes and **Pontiff Sulyvahn** [9211-9214, 9216].
4. **Usurpation is a new, simple ending**: carry the **Fragment of the Abyss** (Black Knight with greataxe on the roof of the dark shrine, 33 m above its bonfire, entity 4000040, m40) past Soul of Cinder. No sigils, no Anri.
5. **Yoel still dies when you first enter the Catacombs** [138]. Draw his five free levels before that, and before Abyss Watchers for one gesture.
6. **Greirat's trips give nothing here.** All his stock is open from the start and he leaves no ashes. Refuse trip 2 and 3, or he's gone for the cycle.
7. **Covenants can't be missed and don't exclude each other.** Badges are rings; swap freely. Gear from covenants is bought with souls and tokens, no ranks.
8. **Covenant achievements only need the badge to be owned** (corrected, see "Covenant achievements").
9. The Estus Ring pile in the Undead Settlement also sets the Sunlight flag, but the badge alone does it.
10. **The gestures achievement looks impossible** in these files (five gestures have no source). Blue Sentinels and Mound-makers only need their badge (corrected).
11. **Ludleth still dies when the Kiln opens** [14000110]. Transpose and buy first.
12. **Three endings, so three cycles**, as unmodded.

## Quests: verdict per character

| Character | Verdict | How checked |
|---|---|---|
| Fire Keeper | Unchanged | Dialogue and events same; Eyes [lot 4000280] and Fire Keeper Soul [4000190] still placed |
| Ludleth | Changed stock only | Dialogue same, 60300 now gives Sword of the Evil Eye; needs Anri's quest, so dead |
| Hawkwood | Quest cut short | Event same; the item his duel needs has no source |
| Yoel | Unchanged, moved | Event 13105600 same; now at 90,-160,-505 in m31 |
| Yuria | Half: shop only | Dialogue same; wedding can't start |
| Anri, Horace | **Removed** | No placement outside unused copies; Firelink copies need [73300151], set only by the removed talk |
| Siegward | **Removed** | Not placed anywhere; his old talk file is now Pontiff's |
| Greirat | Changed | High Wall cell gone; put in Firelink on every load |
| Orbeck | Changed | Road of Sacrifices copy gone; leave-deadline deleted; farewell unreachable |
| Cornyx | Changed | Cage gone; Firelink from start |
| Karla | Changed | Cell gone; Firelink from start |
| Irina | Changed | Settlement cell gone; Firelink from start |
| Eygon | Shortened | Still in the Settlement, moved to 24,-186,-753 |
| Sirris | Unchanged, easier | Dialogue and event 14005570 same; the tongue conflict is gone |
| Leonhard | **Breaks off midway** | Event same; the tongue offer that moves him on was deleted |
| Rosaria | Changed | Offering replaced by a shop; respec and looks kept |
| Patches | Changed | Cathedral copies gone; Firelink trick kept |
| Emma, Dancer | Changed | Banner gone; Basin now needs a fight |
| Yorshka | Changed | Join no longer needs a gesture |
| Hodrick | Changed | His bridge invasion never switches on |
| Gael, Vilhelm, Friede (talk), Painter, settlers | Unchanged | Same dialogue, no quest change in m45 events |
| Lapp, Shira, Hag, Gael's end | Unchanged | Same dialogue; m50 and m51 events differ only at bosses |

## Quests that still work

### Yoel and Yuria
1. Accept Yoel in the Undead Settlement [73100152]. Beckon gesture.
2. Firelink: five draws, each a free level and a Dark Sigil. More open as you die, as unmodded.
3. **Deadline: first step into the Catacombs** [138] kills him, recruited or not.
4. After five draws he dies and Yuria arrives on the next load. Dignified Bow gesture; Morion Blade [60400] by talk or from the ground in m40.
5. Stop there. The wedding [50006193] needs Anri married [1561], which only the Catacombs talk could set. **The Sword of Avowal, the last three sigils and the eight-sigil ending are out of reach** (INFERRED from the missing characters).
- Yuria sells Purging Stone, Dark Hand, Darkdrift, Untrue Dark Ring and Untrue White Ring, plus poison knives. No unlock flags.
- Curing sigils still sends her off. No ending depends on that now.

### Greirat
- In Firelink at once [1201]. Buy anything; nothing waits for a trip, a boss or ashes.
- Trip 1 is safe: agree [74000303], kill a boss, load Firelink. Trip 2 is offered after the Catacombs [138] and Deacons [9311]. **It kills him** unless Patches is told: with Patches trading in Firelink and Greirat away, talk to Patches [74000920] before the next boss kill. Siegward's rescue is gone. Trip 3 always kills him.
- Blue Tearstone Ring: only from his body, 100%, in Firelink or (after trip 3) in the Grand Archives. Kill him last thing in a cycle after buying everything, or run all three trips with Patches' help.
- Curl Up gesture needs Loretta's Bone, which has **no source**.

### Orbeck
- In Firelink at once. Takes Sage's, Logan's and Crystal Scrolls.
- **No "one scroll before the sixth boss" rule**: that block was deleted.
- **He never leaves.** His farewell needs purchase flags [73301100-73301330] that no shop row sets any more.
- Learn his story in talk [70000200], then talk after **Crystal Sage** and again after the **Consumed King** [6302]: **Silent Ally** gesture and Slumbering Dragoncrest Ring [61310]. The ring's lot is shared with Volaris and Halflight, and he sells it for 5 Arcane Crystals.
- His body in the Archives and his summon sign belong to the lost farewell.

### Irina and Eygon
- Irina teaches from the start; three holy tomes. She can't be turned dark: she takes no dark tome.
- **She never moves or changes**: her tower and dark branches need purchase flags [73101610-73101750] that no shop row sets any more.
- Prayer gesture came from her Settlement talk, which is gone.
- Eygon: talk in the Settlement [73100304]; after Abyss Watchers he's in Firelink; talk [74000650]; after Dragonslayer Armour [9308] he is dead and his gear is at the Handmaid's or on his body. Killing him early gives the same gear. His hostile finale needs Irina's dark spells, so it can't happen.

### Sirris
1. After Road of Sacrifices is reached [133], talk in Firelink [74000750].
2. Dreamchaser's Ashes (m33) to the Handmaid, talk [74000751]: Darkmoon Loyalty gesture.
3. Her sign on the Irithyll bridge, now at 393,-258,-810: beat Creighton [8200]. Talk [74000752]. (Dialogue lots for the ring and mail breaker are gone; Silvercat Ring lies in m33.)
4. Her sign by the archdruid's courtyard (133,-181,-874), only once Caimar [9303] and Aldrich [9314] are dead (event 13100180); the fight is in the pit: beat Hodrick [8220]. The Sunset Shield needs it. Talk and accept the vow [74000755].
   - Hodrick can be done from step 2 on, but that **skips Creighton for good**.
   - **Hodrick's defeat gives the Mound-makers achievement flag** [13105721, lot 4210].
5. Kill Twin Princes, load Firelink: she's dead and the Handmaid sells the Sunless set. The vow must be in before **Twin Princes**.
- Refusing the vow, then a boss kill, makes her hostile in the pit.
- Tongues no longer hurt her: nothing sets [73500150] any more.

### Leonhard
- High Wall open or Vordt dead: talk, five Cracked Red Eye Orbs [74000850].
- Holding a Pale Tongue, with Cliff Underside lit or Caimar dead: talk [74000851]. He gives a carving, **not the Lift Chamber Key**.
- He then leaves Firelink until the High Wall Darkwraith dies [13000380], but that enemy [3000660] is no longer placed, and the tongue offering after it was deleted too. **Black Eye Orb, Rosaria's murder and the Anor Londo invasion can't happen.**
- Nothing lost: Soul of Rosaria lies in m35, Crescent Moon Sword in m33. His set: Handmaid after his death [1158] (attack him in Firelink **before** the second talk, or he's away; INFERRED).
- Applause gesture: his Firelink talk file is kept.

### Hawkwood
- Collapse gesture at the start. After Caimar or Crystal Sage: a Titanite Shard. **After Abyss Watchers: Farron Ring**, its only source; talk to the end.
- His duel [ent 3300720, 308,-248,-492] needs a Twinkling Dragon Torso Stone, which has no source. The Archdragon meditation spot gives the Dragonslayer Swordspear instead [3200900]. No reward found missing.

### Patches
- **Catacombs entered and Deacons dead**, then walk into the Firelink tower: he locks you in [1364]. Leave the tower area and he becomes a merchant [1365]. Prostration and Patches Squat gestures.
- Whether the tower can be entered without the Tower Key (no source) is a gate question: `gates.md`.
- The Catarina rows in his shop need [70000403] from the removed Cathedral scene. The set lies in m39 anyway.

### Emma, Way of Blue and the Dancer
- Talk for **Way of Blue** [62310] and three Healing Potions; it also drops from her. She has no banner to give.
- **Basin of Vows is a fight now**: Emma dead, stand in her chapel, and 10 seconds later the **Spirit of the High Priestess** attacks. Beating it gives the Basin [52400].
- So killing Emma opens the Dancer at any level, as unmodded. **She never dies by herself**: her dying scene needs flag 711, only common event 710 sets it, and the mod no longer starts 710 (the unmodded common event 0 does). She must be struck.

### Yorshka
- Same tower spot. **No Darkmoon Loyalty check**: talk, say yes, badge [60600]. Killing her drops it but closes her shop for the cycle, the only seller of the Darkmoon gear.

### Painted World and Ringed City (unchanged, checked)
- **Chillbite Ring**: talk to Friede before moving the statue.
- Vilhelm: kill for the key. Painter: free her, later bring Gael's Blood of the Dark Soul: **Titanite Slab**.
- Corvian settler: talk before and after Friede: Titanite Slab.
- Gael's first copy leaves the Cathedral once the Dreg Heap is reached; the painting stays usable.
- **Lapp**: Dreg Heap talk twice, treasure talk, toast, Demon Prince, inner wall, tell him of the Purging Monument **before Gael's fight**, then the kick. Slab, Siegbrau, set. Toast and Patches Squat are learned here.
- **Shira**: accept her request (two Spear Ornaments), kill Midir, take the slab **before touching Filianore's egg**. Missed gifts drop from her later. Her armour is also sold at the Divine Spear Monument.
- **Hag**: sells until the egg is touched. Old Woman's Ashes have no source here, so **her stock is really lost** for the cycle.
- The Church of Filianore boss is now Euclus. **Halflight is a teacher in Firelink.**

## Removed quests: what replaced the rewards

| Lost quest | Its rewards now |
|---|---|
| Siegward | Storm Ruler, Pierce Shield, Catarina set: ground, m39 (171,-362,-823). Yhorm fought alone. Emit Force: Irina. No Sleep or Rejoice gesture |
| Anri | Ring of the Evil Eye: m39 chest. Anri's Straight Sword: not in this mod's item names. Quiet Resolve gesture gone |
| Horace | Blue Sentinels badge itself gone, its achievement is not. Elite Knight set: Old Wolf shop |
| Londor wedding | New ending item |
| Irina's rescue | Prayer gesture gone |
| Loretta's Bone | Ring of Favor etc.: ground; Curl Up gesture gone |

**Gestures**: the achievement event [6099] still wants 26. Five have no reachable source: **Prayer, Rejoice, Sleep, Quiet Resolve, Curl Up**. So achievement 14 looks impossible (DATA for the missing sources). "My thanks!" is now given near Tsorig or on his flag [13800196 or 13800398].

## Endings

| Ending | Achievement | How |
|---|---|---|
| Link the First Flame | 1 | Touch the bonfire after Soul of Cinder |
| End of Fire | 2 | Give the Fire Keeper her Eyes, use her sign, wait |
| Usurpation | 3 | Hold the **Fragment of the Abyss** when Soul of Cinder is dead; use the prompt a few steps from the arena bonfire (-127,1583,97). Takes the Fragment |
| Attack her in the End of Fire scene | none | As unmodded |

- **Fragment**: kill the greataxe Black Knight (champion) at 272,-23,606 in m40. Dies once, drops it 100% [90080-90083]. After that Ludleth sells more for 50,000 souls, **until the Kiln opens**.
- **Kiln**: needs all five cinders [9211-9214, 9216]. With Abyss Watchers, Aldrich, Yhorm and Twin Princes dead, a prompt in Firelink warps to **Realm of Moonlight**, before Pontiff [14001800].
- The two old ending events stop when any ending is set in the cycle. The new one has no such check [14105814], so it may work after another ending in the same cycle. INFERRED, untested; **plan three cycles**.
- The old eight-sigil branch at the bonfire is still in the script but can't be reached.
- Kindled Cinders of the Lords (Soul of Cinder; also a Grand Archives fight) opens the rekindled **Abyss Watcher** (Rekindled Farron Greatsword) and **Yhorm** (Rekindled Yhorm's Machete) at their arenas.
- Suggested order, INFERRED: Usurpation or Link first, End of Fire second; all three need no long quest now.

## Covenants

**How they work.** A badge is a ring in the covenant slot. Wearing it gives a small bonus and a 10% chance of its token per kill (35% alchemists), anywhere except six regions (`data.md`). No join fee, no penalty and no lock found; change at will. Altars open their shop without the badge on; a few first ask you to join.

| Badge | Bonus | Token | Get it | Spend at |
|---|---|---|---|---|
| Warrior of Sunlight | +5% lightning | Sunlight Medal | Ground m33 | Altar of Sunlight: m30_01; m33 93,-170,-429 |
| Darkmoon Faithful | +5% magic | Proof of a Concord Kept | Yorshka | Yorshka |
| Watchdogs of Farron | -10% weapon stamina | Wolf's Blood Swordgrass | Join at Old Wolf | Old Wolf, m33 128,-261,-475; some rows after Abyss Watchers |
| Aldrich Faithful | +5% dark | Human Dregs | Ground m35, or join | McDonnell m37 508,-260,-1209; altar m35 -350,-172,-620 |
| Mound-makers | +5% physical | Vertebra Shackle | Ground m33; Hodrick | Sacrificial Altar, m33 96,-278,-454 |
| Rosaria's Fingers | +2 health over time | Pale Tongue | Join at Rosaria | Rosaria, m35 |
| Spears of the Church | +10% max FP | Filianore's Spear Ornament | Ground m33 | Monument m33 -28,-256,-392; m51 -484,-120,-436 |
| Assassin's Brotherhood | +3% weapon damage, stamina | Bloody Coin | Ground m31 | Dead Drop, m31 218,-192,-724 |
| Forossan Sages | +20 cast speed | Storm Debris | Ground m31 | Altar m31 1,-110,-751 |
| The Conclave | +5% max FP | Essence Shard | Ground m31 | Great Spirit-Tree, m31 pit |
| Lloyd's Devout | +20 cast speed | Divine Relic | Ground m35 | Caitha's Statue, m35 -377,-197,-515 |
| Clan of Giants | +5% weapon attack | Broken Manacle | Ground m33 | m33 -18,-236,-567 |
| Minions of the Gravelord | +5% max FP | Gravelord Relic | Ground m38 | Altar of the Dead, m38 431,-269,-538 |
| Izalith Disciples | +5% fire | Chaos Remnant | Ground m38 | Altar of Chaos, m38 214,-346,-878 |
| Forlorn Dissenters | +5% dark | Frozen Tear | Ground m45 | m45 6,-1,-150 |
| Unkindled Warriors | +5% weapon attack | Titanite | Ground m40; class item | - |
| Followers of Flame | -5% conjuration FP | Smoldering Stone | Cornyx, free | upgrade use |
| Students of the Dragon | +3% max FP | Arcane Crystal | Orbeck, Olek, Brazius, free | upgrade use |
| Children of Velka | +15 cast speed | Murky Sediment | Karla, Vyasa, Einar, free | upgrade use |
| Way of White | -5% miracle FP | Glimmering Dust | Irina, free | upgrade use |
| Stray Wanderers | +15 cast speed | Glimmering Dust | Morax, free | upgrade use |
| Forossan Survivors | +15 cast speed | Glimmering Dust | Volaris, free | upgrade use |
| Oolacile Survivors | +5% max FP | Sacred Idol | Halflight, free | upgrade use |
| Seekers of Sunlight | +15 cast speed | Sacred Idol | Edyrem, free | upgrade use |
| Way of Blue | +5% max health | Consumables | Emma | - |
| Apprentice, Journeyman, Master Alchemist | +5 luck each; Master +5% discovery | Alchemy Reagents, three grades | Ground m30_00, m39, m34_01 | Crafting at bonfires |
| Blue Sentinels | +15 cast speed | Proof of a Concord Kept | **No reachable source** | Yorshka |

**Costs.** One of everything a covenant sells. Tokens: 10 from head pieces and most weapons and spells, 15 chests and top spells, 5 hands and legs, 20 a few.

| Covenant | Tokens | Covenant | Tokens |
|---|---|---|---|
| Darkmoon | 230 | Gravelord | 130 |
| Lloyd (Caitha) | 180 | Mound-makers | 130 |
| Dissenters | 150 | Aldrich | 130 |
| Assassins | 145 | Chaos | 125 |
| Sunlight | 142 | Watchdogs | 120 |
| Sages | 140 + 6 Divine Fragments | Rosaria | 115 |
| Conclave | 140 | Spears | 115 |
| Giants | 135 | | |

- **Buying tokens**: every altar sells its own for 1,000 souls and 3 of a common material, without limit. So all of it is offline and farmable; no online play needed.
- The Firelink crow turns spare tokens back into materials, 3 at a time, without limit.

### Covenant achievements

**Corrected 2026-12-31 (DATA):** event common/9080, started by common/50, sets each flag as soon as the matching badge is owned, at the latest after a loading screen. So **owning the badge is enough, wherever it came from**, and all eight are possible. The award follows the item number: Followers of Flame (10070, Cornyx) gives Blue Sentinels, Assassin's Brotherhood (10060) gives Way of Blue, Darkmoon Faithful (10000) gives Darkmoon. The table lists the extra lots that also set the flag; none of them is needed.

| Achievement | Flag | What sets it here |
|---|---|---|
| Warrior of Sunlight | 6700 | The glowing pile at 186,-174,-635 in the Undead Settlement, now the **Estus Ring** [4100] |
| Mound-makers | 6710 | Hodrick beaten through **Sirris's quest** [8220] |
| Watchdogs of Farron | 6720 | Join at the Old Wolf |
| Aldrich Faithful | 6730 | "Join" at McDonnell, even if you own the badge |
| Blue Sentinels | 6740 | Only Horace [62600] or Lloyd's unplaced altar [4240]: neither is needed, see above |
| Darkmoon | 6750 | Yorshka's badge, talk or drop |
| Rosaria's Fingers | 6760 | Join at Rosaria |
| Way of Blue | 6770 | Emma's badge, talk or drop |

- The Sunlight and Sacrificial altars only show the shop, never "join": their join line needs a flag that is always on.

## Merchants

| Who | Where, when | Sells |
|---|---|---|
| Shrine Handmaid | Firelink, always | Basics, all four coals. More with each ashes; boss and character sets after their deaths |
| Greirat | Firelink, always | Arms, armour, metallic titanite, embers, blessings, titanite scale and twinkling |
| Orbeck, Cornyx, Karla, Irina | Firelink, always | Sorcery, pyromancy, hexes, miracles |
| Morax, Vyasa, Volaris, Einar | Firelink, always | Geomancy, blood, wind, cold; matching titanite and sets |
| Edyrem, Halflight, Olek, Brazius | Firelink, always | Lightning, light, druid, necromancy; matching titanite and sets |
| Yuria | Firelink, after five draws | Above |
| Ludleth | Firelink until the Kiln opens | Boss trades; shell rings and slabs for Soul of a Greater Foe |
| Patches | Firelink, after his tower trick | Thief gear, bugs, talismans |
| Aedan, the Travelling Merchant | m37 465,-239,-978; m34_01 -155,63,226 | Upgrade remains, Marrowstrike, Ring of the Lost, Cursebearer set (315,000 souls); Archives copy adds potions and blessings |
| Hag | Dreg Heap until the egg | As unmodded |
| Any bonfire | Always | Alchemy crafting |
| Covenant altars | Above | Above |

- Spells have stock 1 per teacher. **Tomes and scrolls are taken away at the start of a new cycle** [common/50]: hand each in the cycle you find it.
- Handmaid sets by trigger: Caimar, Crystal Sage (hat), Wolnir (crown), Lilianne [9320] (Consumed King's set), Dancer (also High Priestess), Aldrich (Moonlight Arrow), Friede (Ordained), Soul of Cinder (Firelink), Tsorig (Black Iron), two Archives phantoms (Faraam, Black Hand), Exile watchdogs, Leonhard, Sirris, Lapp.
- Endless Titanite Slabs: Handmaid with Alchemist's Ashes (from Gianni, Archives).

## Invaders and named fighters

### Need Ember form and a living boss (event 20005750)

| Invader | Place | Closes with |
|---|---|---|
| Yellowfinger Heysel, twice | m33 -19,-262,-461 and 104,-279,-433 | Abyss Watchers |
| Londor Pale Shade | m33 42,-279,-444, only with Yuria lost [70000004] | Abyss Watchers |
| Londor Pale Shade | m37 316,-260,-1022, only with Yuria lost [70000005] | Aldrich |
| Longfinger Kirk | m35 -319,-195,-561 | Deacons |
| Creighton | m37 502,-237,-973, after Sirris's fight | Aldrich |
| Alva | m39 189,-310,-900 | Yhorm |
| Kriemhild | m40 112,-49,499 | Lilianne |
| Ledo, Moaning Knight, Seeker | m51, any form | As unmodded: Midir, and the church boss |

- **Sieglinde of Catarina** (new): attacks once in m39 near 179,-363,-816 on entering the area; drops a Zweihander [58900]. No boss closes it.
- Removed: Tsorig in the Catacombs. Hodrick on the Settlement bridge is placed but nothing switches him on.
- Pontiff's beast stalks you in Irithyll; its final kill gives Soul of the Frigid Wyvern [2410].

### New named fighters: always there, once, reward straight to the bag (event 20008100)

| Area | Who (reward) |
|---|---|
| m30_00 | Dreadnought Faraaz (Gargoyle Flame Hammer, Mask of the Father) |
| m30_01 | Vanguard Rinoa (Eagle of Light), Berserker Dino (Winged Knight Twinaxes) |
| m31 | Battlemage Eden (Drake Staff, Scimitar), Fallen Knight Zath (Valorheart) |
| m32 | Aeromancer Suzie |
| m33 | Apprentice Tricky (Magic Stoneplate Ring), Lucy |
| m34_01 | **Gianni (Alchemist's Ashes)**, Flippius, Dist |
| m35 | Aron, Blood Priest Paul (Apostate set), Schiyo (Sacrificial Blade), Oroboro |
| m37 | Squilla, Gino (Penitent set), Vswed (Smough's set), Rachel, Darkmoon Hominid; an Evangelist carries **Dark Miracle Tome of the Deep** |
| m38 | Appa, Meowriianne, Orcus |
| m39 | Kwitty |
| m40 | Seki (Eastern set) |
| m45 | Cryomancer Ghost (Northern Savage set), Loreena, Lobos, Giggle |
| m50, m51 | Lily; Nova, Jester Prod |

- "Champion" enemies (one or more in most areas) each give one **Soul of a Greater Foe**. m40's carries the Fragment.
- None of these has a closing condition. They come back next cycle.

### Friendly summons, gone when that boss dies

Vordt: Albert, Sword Master. Consumed King: Hawkwood. Beheaded Knight (m30_01): Sirris, Eygon. m32: Hawkwood. Crystal Sage: Eygon. Abyss Watchers: Gotthard, Heysel, Pale Shade, Sirris. Deacons: Sirris. Pontiff: Anri. Old Demon King: Cuculus, Tsorig. Twin Princes: Sirris. Lilianne: Sword Master. Soul of Cinder: none (Yuria and Pale Shade need the lost wedding). Demon Prince: Lapp, Gael. Midir: Shira. Church boss: Patches.
- Gestures from summons: **Proper Bow** from Heysel, **Duel Bow** from Pale Shade, **By My Sword** from Gotthard, all in m33: **before Abyss Watchers**, one chance per cycle.
- **Pale Shade's sign needs Yuria friendly in Firelink** [70000002], so all five of Yoel's draws come before Abyss Watchers too. DATA.
- Some other signs also need a quest stage: Sirris hers, Orbeck his lost farewell (so no sign), Hawkwood his departure.

## Deadline table

| Event | Do before it | Or lose this cycle |
|---|---|---|
| **First step into the Catacombs** | Five draws from Yoel | Free levels, Yuria, her gesture and shop |
| **Abyss Watchers** | Yoel's five draws and Yuria; Heysel twice; summon Heysel, Pale Shade, Gotthard | Fights, two or three gestures |
| After Abyss Watchers | Talk Hawkwood to the end | Farron Ring |
| Deacons | Kirk | His drops |
| Leonhard, second talk (Pale Tongue held) | Kill him first if you want his set | Leonhard's set |
| Greirat trip 2 | Patches trading, then tell him | Greirat and his stock |
| Hodrick (Sirris) | Creighton first | Creighton's step and later invasion |
| Aldrich | Creighton's invasion | His drops |
| Yhorm | Alva | Her drops |
| Lilianne | Kriemhild | Souls |
| Twin Princes | Sirris's vow | Sunless set at the Handmaid |
| Soul of Cinder's gate: **opening the Kiln** | All transpositions, shell rings, spare Fragment | Ludleth |
| Soul of Cinder | Fragment in the bag for Usurpation; Eyes given for End of Fire | That ending |
| Ending | Tomes handed in, shops emptied | Unused tomes, scrolls |
| Friede's statue | Chillbite talk | The ring |
| Filianore's egg | Hag's stock; Shira's slab | Hag for good this cycle |
| Gael | Tell Lapp about the monument | Lapp's set |
| Killing Yorshka or Greirat | Buy everything | Their shops |

Latest safe point for every quest: stand before the Kiln door with all the above done.

## Conflicts that force more than one playthrough

| One | Other | Way out |
|---|---|---|
| Each ending | The other two | Three cycles |
| Each boss soul's results | Each other | One per soul per cycle |
| Yuria friendly: Pale Shade's sign, Duel Bow | Pale Shade invasions (Yuria lost) | Separate cycle; the invasions are optional |
| Greirat alive | Blue Tearstone Ring | Kill him at the end of a cycle |
| Reviving or using Soul of Rosaria | One copy per cycle | Next cycle |

No longer conflicts: Rosaria against Sirris; dark against light tomes; wedding against Anri's sword; Irina against Eygon.
New Game Plus items: `data.md` (20 pickups only from the second cycle, 12 only from the third).

## Unknown

| Question | Tried | Next |
|---|---|---|
| Gestures: blocked in play too? | Lots, talk, shops, events, placements | Players' reports |
| Usurpation after another ending in the same cycle | Event has no guard | In play |
| Dialogue "Yes" at McDonnell when the badge is owned | Script gives the lot again | In play |
| Firelink tower entry (Patches, Fire Keeper Soul) | Tower Key has no source | gates.md |
| WEB check | convergencemod.com covers the Elden Ring mod only; Nexus page 672 and article 194 refuse automated reading; two searches found no 2.x quest or covenant page | Relay request for the Nexus changelog |

Shared tool faults: `find.mjs` names every shop row from 200000 "Patches" and mislabels 170000-190000; use `shops.mjs`.
