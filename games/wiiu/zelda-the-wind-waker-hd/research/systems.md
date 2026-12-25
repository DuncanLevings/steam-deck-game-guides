# Systems: The Wind Waker HD

Original summary, Stage 2, 2026-12-24 (systems agent). Handbook outline. Claim IDs are permanent. Sources S050-S058 are in `source-notes/manifest-systems.md` (merge into `source-manifest.md`). **HD** marks a change from the GameCube release; **GC** marks a figure a source gives only for the original; **single** marks one source; **data** marks a value the main session should check against the decoded dump (`data.md`, D-range). Where to find things is stages.md's job; this file owns how things work and how many.

Source notes: S050 (Zelda Wiki) and S053 (Nintendo Everything) both draw partly on the 2013 Zelda Universe change list (S056, blocked), so they are not fully independent for HD change claims. S051 (Zelda Xtreme) and S052 (Prima HD eGuide) are independent HD sources. S052 still carries a few GC-era figures (flagged where they conflict).

## 1. Controls and screens (HD)

- **SY-001** Three item buttons; items are assigned from the Item subscreen. With the GamePad, the Item and Quest Status subscreens and the map stay on the GamePad screen, and an item can be dragged onto one of the three slot icons without pausing (**HD**). With the Pro Controller, or GamePad-only play, you pause to reach the subscreens. [S052 How to Play > Game Screens > Subscreens; S050 TWWHD page; S051 What's New > Controls] Button letters on the Deck and Cemu screen layout: device-compat.md.
- **SY-002** The Wind Waker has its own D-pad button and never needs equipping; while sailing the Grappling Hook (salvage) and the cannon also sit on the D-pad (**HD**). [S051 What's New > Controls; S053 UI; S052 Game Screens > Special Commands]
- **SY-003** Gyro aiming for Bow, Hookshot, Boomerang and Grappling Hook, switchable off in Options; Link can walk while aiming in first person (**HD**). [S051; S053; S050 TWWHD page] Under emulation the gyro depends on the device setup (device-compat.md).
- **SY-004** Options: targeting Hold or Switch; camera left/right reverse; first-person up/down invert; controller (GamePad or Pro Controller, also asked at every load); gyro on/off; UI display (hide prompts and item icons). [S052 Game Screens > Game Options; S052 Game File Management > Controller Selection]
- **SY-005** Smaller HD changes that affect play: grabbing and climbing blocks both use the action button (press into a block to climb); rope swing direction can be changed mid-swing; the Deku Leaf shows a landing marker; text is faster; the opening cutscene can be skipped. [S051 What's New > Controls, Graphics; S053 Actions, UI]

## 2. Combat

- **SY-010** Sword: unlocked slash combos (horizontal when not targeting, vertical when targeting), thrust (target, hold forward + sword), jump attack (target + action button), spin attack (hold sword about 1 second, or rotate the stick and press sword), roll, sidestep and backflip while targeting, shield (hold the guard button with sword drawn; reflects projectiles). [S052 Controlling Link > Fighting]
- **SY-011** **Parry**: while targeting with the sword drawn, press the action button when the sword icon flashes; Link dodges and counters. Vertical swings make Link roll behind the enemy; horizontal swings make him leap over. Not available while shielding. Best against Moblins, Darknuts, Magtails, Floormasters, and required for Ganondorf. [S050 Parry Attack; S052 Controlling Link > Parry Attack]
- **SY-012** Enemies have shorter invincibility after a hit in HD, so some moves hit twice (**HD**). [S051 What's New > Bosses and Enemies; S053 Actions]
- **SY-013** **Hurricane Spin**: taught by Orca on Outset for 10 Knight's Crests; performed by charging a spin attack; costs magic per use (amount: **data**). Orca's letter arrives once Link reaches Windfall looking for Bombs. [S050 Hurricane Spin, Knight's Crest; S052 Common Items > Knight's Crest]
- **SY-014** **Hero's Charm** (Quest Status, toggled on/off): shows the targeted enemy's health bar, and a long bar for most bosses; it shows nothing for Puppet Ganon and Ganondorf. **HD:** found in the chest at the bottom of the Savage Labyrinth (GC: Mrs. Marie's 40-pendant reward). [S050 Hero's Charm; S051 Items > Upgrades; S052 Quest Items > Hero's Charm]
- **SY-015** Enemy weaknesses worth teaching (S052 Characters and Enemies > Common Enemies unless noted):

| ID | Enemy | Weakness / method |
| --- | --- | --- |
| SY-015a | Darknut (all kinds) | parry to strip armour; helm splitter removes helmet, back slice cuts straps; Mighty Darknut cape must be cut or burned first; disarmed Darknuts can't be parried, so let them re-arm. Most hits do 2 hearts (normal mode) [S050 Darknut] |
| SY-015b | Armos | arrow to the eye, then sword on the back crystal; it spins and explodes |
| SY-015c | Armos Knight | bomb into the open mouth |
| SY-015d | Beamos | projectile to the top while it fires |
| SY-015e | Boko Baba | one Boomerang hit, or jump attack then cut the stem |
| SY-015f | Bubbles | red: any arrow; blue: Ice Arrows only; Hookshot or Deku Leaf gust stuns both |
| SY-015g | ChuChus | yellow/blue: stun first (Boomerang, bomb, Skull Hammer); dark: Mirror Shield light then throw or hammer, or Light Arrow |
| SY-015h | Poes, ReDeads | Mirror Shield light solidifies Poes and paralyses ReDeads [S050 Mirror Shield] |
| SY-015i | Big Octo | destroy every eye with a projectile (Boomerang) before the whirlpool pulls you in; HD marks destroyed eyes blue [S052; S051 Big Octos] |
| SY-015j | Any non-boss | one Light Arrow kills it [S052 Quest Items > Hero's Bow] |

- **SY-016** Boss changes in HD: the Boomerang no longer damages Kalle Demos's core on the return; Molgera's tongue can't be Hookshotted mid-flight. Gohma, Gohdan, Helmaroc King, Jalhalla, Puppet Ganon and Ganondorf work as on GC. [S051 Bosses; S053 Quest]
- **SY-017** Enemy weapons (Boko Sticks, Moblin spears, Darknut swords) can be picked up; some barred doors open only to a thrown enemy weapon. [S052 Common Items > Enemy Weapons]

## 3. Sailing

- **SY-020** The boat needs the Sail (Zunari, Windfall). **HD:** Zunari won't sell it until Tingle is freed from the jail; price 80. Wind blowing from behind is fastest; into the wind is a crawl. Without the sail the boat creeps (useful for lining up salvage). [S050 Zunari; S052 Controlling Link > Sailing; S052 Quest Items checklist > Boat's Sail]
- **SY-021** **Wind's Requiem** changes wind direction (outdoors only) and opens Wind Crest chests. **HD:** the wind-direction picker is a small corner overlay, the beat starts on the first input, and each song's full performance plays only once per session. [S050 Wind's Requiem; S053 UI; S051 Controls]
- **SY-022** **Swift Sail** (**HD**): won at the Windfall Auction once Link has the Wind Waker. While sailing, A switches between Sail and Swift Sail. It is faster: S053 says double speed, the Gamer Guides HD-differences page (stages agent's capture) says +50% (conflict: **data** or measure while playing). It turns the wind to follow the bow, so the Requiem is no longer needed for sailing. [S050 Swift Sail, Windfall Auction; S051 What's New > Sailing; S053 Sailing]
- **SY-023** Sea quality-of-life in HD: hits no longer knock Link out of the boat (except big ones such as exploding barrels); the cannon shows a trajectory; items dropped by sea enemies fly to you; salvage and grapple animations are faster (about 4x per S053). [S051 Sailing; S053]
- **SY-024** **Ballad of Gales** (from Cyclos after hitting him with an arrow inside one of his cyclones; three cyclone sites): warps to nine fixed points: Mother & Child Isles, Windfall, Dragon Roost, Tingle Island, Greatfish Isle, Tower of the Gods, Southern Fairy Island, Forest Haven, Outset. Needed to enter Mother Isle (Fire and Ice Arrows). [S050 Ballad of Gales; S052 Great Fairies checklist #6]
- **SY-025** **Song of Passing** (Tott, Windfall hill, show him the Wind Waker): toggles day and night; works only where the sky is visible (not indoors, in dungeons, under the sea, during the Jabun search or in the first Forsaken Fortress). Uses: Carlov's overnight figurines, Lenzo's moon phases, night-only events. The only optional song. [S050 Song of Passing]
- **SY-026** Story songs: Command Melody (Tower of the Gods; control Medli/Makar and statues), Earth God's Lyric, Wind God's Aria. [S050 Command Melody] Song list: stages.md.

## 4. Sea Chart, Fishmen, salvage

- **SY-030** The Sea Chart is a 7x7 grid of 49 sectors. Sectors are drawn in when the local Fishman is fed All-Purpose Bait (Fishmen appear after Dragon Roost Cavern). **HD:** a Fishman's tip can be re-read from the Sea Chart, and Fishmen no longer swim off after being fed. [S050 Sea Chart, Fishman; S052 Game Screens > Fishman's Tips; S051 Sailing; S053 UI]
- **SY-031** Fishman target practice (after the Bow): 10 Rupees per hit, 200 for all 10. [S050 Fishman; S052 Minigames]
- **SY-032** **Treasure Charts:** 46 in HD (41 GC plus 42-46). Open one on the Sea Chart to see its sector; the right side shows charts found and treasures salvaged. Unique sunken treasures stay at 54 in HD: 3 Triforce Shards, 6 special charts, 14 Pieces of Heart, 25 Silver Rupees (200), 5 Orange Rupees (100), 1 Purple Rupee (TC18; GC Green). **HD** [S050 Sunken Treasure HD tab; S050 Treasure Chart; S052 Game Screens > Treasure Charts; S051 Triforce Quest]
- **SY-033** **Triforce:** HD has 3 Triforce Charts (Tingle deciphers each for 398 Rupees) and 5 shards lying in the chests that held charts on GC. [S050 Triforce Chart; S051; S052 Translating the Charts] Locations: stages.md.
- **SY-034** **Salvage:** drop the Grappling Hook (D-pad in the boat) inside a ring of light. Rings fade as you get close; chart rings (with a light beam) fade sooner; chimes get louder near the spot. Use the open chart's zoomed sector view to line up, cruising without the sail. Light Ring Chart rings hold Red/Purple Rupees and appear at night or full moon; their respawn every full moon is an unverified wiki claim. [S052 Quest Items > Treasure-Hauling Tips; S050 Light Ring, Sunken Treasure]

## 5. Picto Box and Nintendo Gallery

- **SY-040** **Picto Box** (Windfall jail crawlspace chest): **HD** holds 12 pictographs (GC 3). Photo is rated as it's taken (**HD**, S053). Selfies with X and a choice of expressions: S050's main page and S051 say nine, S050's Picto Box table shows eleven (conflict; cosmetic). [S050 Picto Box; S051 Items; S053 Pictographs]
- **SY-041** **Deluxe Picto Box** (colour): Lenzo's three exercises (Garrickson posting his letter, Gossack trembling at the Cafe Bar, Anton glancing at Linda). **HD:** given straight after the third exercise; no Forest Firefly needed (Lenzo gives a Joy Pendant for one). [S050 Lenzo's Research Assistant, Deluxe Picto Box; S051; S052 Quest Items checklist]
- **SY-042** **Carlov's rules:** colour pictograph; subject facing the camera; most of the body visible; a subject Carlov sculpts. **HD:** a gold Carlov icon marks qualifying pictographs in the box, so you don't need to visit to check. [S050 Carlov, Nintendo Gallery]
- **SY-043** **HD gallery throughput:** Carlov takes up to 12 pictographs at once and finishes them overnight (GC one per day); you can hand in several per visit. Song of Passing twice skips the wait. [S050 Carlov, Nintendo Gallery; S051 Items and Side Quests; S053 Pictographs]
- **SY-044** Gallery facts: 134 figurines, 6 need Legendary Pictographs (S050 intro; the count's edition is not stated: **data**). HD requires Knuckle's figurine (he appears on Tingle Island after all 5 Tingle Statues). A Beamos pictograph yields Armos; boss pictographs taken in the Ganon's Tower rematches are accepted even though those fights are monochrome; Darknut and Silver Darknut count as one subject (shield and no-shield versions). Finishing the gallery leaves Link in charge of it (Link & King of Red Lions figurine reward per Zelda Dungeon, blocked, unverified). [S050 Figurines, Nintendo Gallery, Darknut, Knuckle; S051; S052 Nintendo Gallery > Knuckle] Missable subjects: missables.md.
- **SY-045** **Legendary Pictographs** (Lenzo, after the Deluxe Picto Box): seven subjects (Wind Sage, Earth Sage, King of Hyrule, Ganondorf, Great Fairy, Jabun, Queen of Fairies), one per day, chosen by moon phase (waxing crescent through waning crescent, in that order); only for subjects Link has met (Ganondorf after the Helmaroc King); needs a free slot. **HD price 150** (S050, S051; S052's shop table still says 50, a GC figure). Deleting or handing it in lets you buy it again at the next matching phase. [S050 Legendary Pictograph, Lenzo]
- **SY-046** Tingle Bottle pictographs could once be saved into the Picto Box for figurines; dead since Miiverse closed (SY-080). [S050 Picto Box, Nintendo Gallery]

## 6. Auction House

- **SY-050** Nightly at the Windfall Auction House; talk to Zunari. Random lot per auction; leave and re-enter for a new one. A lot someone else wins comes back later (nothing is lost). Lots and opening bids: Joy Pendant 40, Piece of Heart 80, Treasure Chart 18 at 5, Treasure Chart 38 at 60, Swift Sail 100 (**HD**). [S050 Windfall Auction; single for bids: **data**]
- **SY-051** Rules: one minute of bidding time. Mash A to fill your gauge, then bid any amount above the current one; the gauge also fills by itself and forces a bid when full. A big raise stuns the others for about 10-15 seconds: at a current bid of 40 or more, +10%, +20%, +50% or doubling give growing stuns; at 20-39 you need +50%; under 20 nothing stuns. Bidding 999 wins outright. [S050 Windfall Auction] Single source; the efficient line (open low, stun-raise near the end) is in rates.md.
- **SY-052** Breaking the Auction House vases costs 10 Rupees each after a warning, until Maggie's family owns the house. [S050 Auction House]

## 7. Rupees and wallet

- **SY-060** Values: green 1, blue 5, yellow 10, red 20, purple 50, orange 100, silver 200. [S050 Rupee; S052 Common Items > Rupees]
- **SY-061** **Wallet:** 500 at start in **HD** (GC 200), so no upgrade is needed for Tingle's 398 fee. Two Great Fairy upgrades (Outset's Fairy Woods behind a boulder; Northern Fairy Island), taken in either order, give 1,000 then 5,000 (Zelda Central's HD guide, stages agent's capture, agrees). S052's 2,000 is wrong: the game code caps the wallet at 500 / 1,000 / 5,000 (data.md DATA-006). The Rupee icon colour shows the tier (green 500, blue next, orange 5,000). [S050 Wallet; S051 Items; S052 Common Items > Rupees and Game Screens]
- **SY-062** The Rock Spire shop items cost 900 and 950, so they need the first wallet upgrade. [S050 Rock Spire Shop Ship; S052 Beedle's Shop Ship]
- **SY-063** **HD price changes:** Legendary Pictographs 150 (GC 50); All-Purpose Bait 30 (GC 10); spoils sell to Beedle for 10-20 (GC 1-5); pots that held three items now hold two. [S051 What's New > Prices; S050 Spoil; S052 Beedle's Shop Ship]
- **SY-064** **Magic Armor** (Zunari, after the flower trades in the Island Trading Sequence): blocks all damage while on. **HD:** each hit costs Rupees instead of the armour draining magic; it switches off at 0 Rupees. Cost per hit: unsourced (**data**). [S050 Magic Armor, Rupee, Life Gauge; S051 Items]

## 8. Magic

- **SY-070** Magic Meter comes with the Deku Leaf; doubled by the Great Fairy freed from the Two-Eye Reef Big Octo. S050 gives 16 base "doubled to 36" (internal inconsistency: **data**). Uses: Deku Leaf gliding (gusts need some magic but don't spend it), Fire and Ice Arrows, Light Arrows (small cost), Hurricane Spin. Refill: magic jars (large refills only part), Green or Blue Potion, Elixir Soup, Fill-Up Coupon, Great Fairies. [S050 Magic Meter; S052 Quest Items > Deku Leaf, Arrow Types; S052 Game Screens]

## 9. Bags, spoils and trading items

- **SY-080** **Tingle Bottle** (**HD**, from Tingle when freed from the Windfall jail, replacing the Tingle Tuner): sent messages and pictographs to other players through Miiverse. Miiverse closed in November 2017; offline it does nothing and holds nothing (it isn't an Empty Bottle). No Tingle Tuner means no Tingle Bombs, Tingle shop or hints; Tingle Statues are found with ordinary bombs (no in-game hint). Whether fan-run Miiverse replacements work with the game is unchecked and out of scope (network). [S050 Tingle Bottle, Tingle Statue; S051 Items, What's New; S053]
- **SY-081** **Spoils Bag** (Niko's rope challenge on Tetra's ship): up to 99 of each of 8 spoils. **Bait Bag** (Beedle): 8 slots (Hyoi Pears singly, All-Purpose Bait in 3-use bundles). **Delivery Bag** (Quill, Dragon Roost): 8 slots for letters, Cabana Deed, trade decorations, Complimentary ID, Fill-Up Coupon. [S050 Spoils/Bait/Delivery Bag; S052 Quest Items]
- **SY-082** Spoils, sources, HD sell price to Beedle (GC in brackets), and uses [S050 Spoil table; S052 Common Items]:

| ID | Spoil | Source (also Grappling Hook steal) | Sells | Use |
| --- | --- | --- | --- | --- |
| SY-082a | Red Chu Jelly | red/yellow/dark ChuChu | 10 (1) | 5 = Red Potion at Doc Bandam |
| SY-082b | Green Chu Jelly | green/yellow/dark ChuChu | 10 (2) | 15 unlocks Green Potion (free sample), then 5 per sample |
| SY-082c | Blue Chu Jelly | Blue ChuChu, one each, finite: 23 (S050; the randomizer table agrees, data.md DATA-006; S052 says 22) | 15 (3) | 15 unlocks Blue Potion, then 5 per sample. Selling more than the spare dooms the unlock (Hollo still makes Blue) |
| SY-082d | Boko Baba Seed | Boko Baba | 20 (5) | 4 = Blue Potion at Hollo (Forest Haven) |
| SY-082e | Golden Feather | Kargarok, Peahat, winged Mothula | 20 (5) | 20 to Hoskit (Dragon Roost) = Orange Rupee, then Piece of Heart by letter |
| SY-082f | Joy Pendant | Bokoblin (one each), chests, auction, quests | 20 (5) | Mrs. Marie (SY-083) |
| SY-082g | Knight's Crest | Darknut (steal only once the armour is off) | 20 (5) | 10 to Orca = Hurricane Spin |
| SY-082h | Skull Necklace | Moblin | 20 (5) | 20 to Maggie's father = Treasure Chart 2, then 20/40/60 tips; 3 per Piggy-Sitting game |

- **SY-083** **Mrs. Marie** (School of Joy, after the Killer Bees' hide-and-seek): first pendant gives a Red Rupee; at 20 the Cabana Deed (Private Oasis, holds a Triforce item); at 40 total **HD** Treasure Chart 45 (GC Hero's Charm); after that 20 Rupees for 1-2, 50 for 3-4, 100 for 5+ per handover, up to 99 pendants (tiers flagged GC/unverified in S050). [S050 Mrs. Marie, Joy Pendant; S052 Common Items > Joy Pendant; S051 Items and Side Quests]
- **SY-084** **Piggy-Sitting** (Dampa, Windfall): 3 Skull Necklaces per try; return three pigs in two minutes; **HD** first win gives Treasure Chart 42 (S050 flags verify), then a Purple Rupee. [S050 Piggy-Sitting, Skull Necklace; S052 Minigames]
- **SY-085** **Island Trading Sequence:** Zunari's Town Flower traded through the Goron merchants (Bomb Island, Mother & Child Isles, Greatfish Isle), each trade costing Rupees; the flowers unlock the Magic Armor; the Shop Guru Statue at Greatfish gives a Piece of Heart; decorating Windfall gives another. Trade table: S050 Island Trading Sequence (GC-sourced table, **data**). Route through it: stages.md.

## 10. Healing, bottles, fairies, Elixir Soup

- **SY-090** **Four Empty Bottles** (as on GC): Medli at Dragon Roost, Mila at Zunari's safe at night, the Bomb Island submarine, Rock Spire shop 500. [S050 Empty Bottle; S051 Bottles; S052 Quest Items > Empty Bottles] The Tingle Bottle is not a fifth.
- **SY-091** **Potions** [S050 potion pages, Chu Jelly Juice Shop; S052 Shops]: Red (full life) 20 at Doc Bandam, 30 at Beedle/Rock Spire/Rats; Green (full magic) 10 after unlock; Blue (full life and magic) 60 after unlock, 4 Boko Baba Seeds at Hollo, or 80 from a Rat. Each potion fills one bottle (one drink).
- **SY-092** **Fairy:** heals 10 hearts on touch; bottled, it revives Link at 0 with 10 hearts. Sources: Great Fairy fountains after their upgrade (renewable), Mother & Child Isles, some pots: one outside each boss door except Forsaken Fortress and Earth Temple (single), Savage Labyrinth entrance pot (2 or 3: conflict). [S050 Fairy, Great Fairy, Savage Labyrinth; S052 Common Items > Fairy, Great Fairies]
- **SY-093** **Elixir Soup:** after Link cures Grandma by releasing a bottled Fairy near her (Jabun search onward). Fills a bottle with two servings; each restores all hearts and magic and doubles sword damage until Link is hit. Grandma refills free whenever you have none. She also mails a Red Rupee. [S050 Elixir Soup, Grandma; S052 Shops (free)] HD confirmation: the US HD game text says the soup restores all life and magic and doubles attack power until Link first takes damage (settled 2026-12-25, game text).
- **SY-094** **Beedle membership:** one point per purchase. 30 points: Silver, Complimentary ID by post (one-time: refills hearts at a Beedle ship). 60 points: Gold, Fill-Up Coupon (one-time: refills hearts, magic, arrows, bombs). [S050 Beedle, Complimentary ID, Fill-Up Coupon; S052 Quest Items]
- **SY-095** **Forest Water** (Forest Haven): stays potent 30 minutes out of the forest in **HD** (GC 20); water all eight withered trees in time for a Piece of Heart. [S050 Forest Water; S051; S052 Quest Items]

## 11. Ammunition and upgrades

- **SY-100** Arrows: 30 at first, 60 then 99 from the Western and Thorned Fairy Island Great Fairies (Skull Hammer to reach). Bombs: 30, then 60 and 99 from the Eastern and Southern Fairy Island fairies (either order). [S050 Quiver, Bomb Bag, Bomb; S052 Common Items > Arrow; S052 Great Fairies] S050's Arrow page says 60 at start (outlier).
- **SY-101** Ammo prices: Windfall Bomb Shop 10/20/30 for 20/35/50; Beedle 30 bombs or 30 arrows for 60 (10 arrows 30 at the Windfall Beedle). [S052 Shops and Vendors, Beedle's Shop Ship; S050 Bomb, Rock Spire Shop Ship]
- **SY-102** Fire and Ice Arrows: Queen of Fairies in Mother Isle (Ballad of Gales). Light Arrows: story, Ganon's Tower. [S052 Arrow Types]
- **SY-103** Master Sword: drawn in Hyrule; reaches full power after both new sages pray (Earth and Wind Temples, story). Mirror Shield: Earth Temple, replaces the Hero's Shield. [S050 Master Sword, Mirror Shield; S051 Items]

## 12. Saving and files

- **SY-110** Save from the Item or Quest Status subscreen at any time (in-game, permanent), or on the Game Over screen. Loading a dungeon save starts at the nearest dungeon entrance; an overworld save starts in the sector where you saved (the manual warns the restart point can differ from where you stood). Files are "Quest Logs" with Copy and Erase. [S052 Game File Management; S205 Nintendo e-manual §7 (device agent's capture, EU edition)]
- **SY-112** **Game Over** (no hearts and no bottled fairy): the game offers to save, then CONTINUE restarts from a set point on the island or dungeon, or quit to title. [S205 §8 Game Over] For the guide's retry rule, a Game Over continue is an in-game mechanic; the owner's zero-loss default is a soft reset to the last save instead (decide in `00-setup`).
- **SY-111** Mode and controller are confirmed each time a file is created or loaded (SY-004; DF-001).

## 13. Tingle Statues

- **SY-120** Five gold Tingle Statues, one per main dungeon (Dragon Roost Cavern, Forbidden Woods, Tower of the Gods, Earth Temple, Wind Temple), each in a chest revealed by bombing a fixed unmarked spot (**HD**: ordinary bombs; no hint in game). Ankle on Tingle Island pays 50 per statue and 500 for all five; Knuckle then appears (figurine needed, SY-044). The GC renewable 100-Rupee clue source is gone in HD. [S050 Tingle Statue, Knuckle; S051; S052 Nintendo Gallery > Knuckle; S053] Spots: stages.md.

## 14. Second Quest

- **SY-130** HD has the Second Quest: after the final battle the game saves and makes a Second Quest file. GC rules (S050, TWW text): Grandma gives the invisible Hero's New Clothes; Link starts with the Deluxe Picto Box and any stored pictographs; figurines carry over; Hylian speech is translated; chart treasures sit in different spots. HD carry-over details are not separately sourced. [S050 Second Quest (in-game HD quote and HD screenshot), Hero's New Clothes]

## Open (systems)

- **data** checks settled: wallet tiers 500 / 1,000 / 5,000, Blue Chu 23, figurine total 134, Squid-Hunt second prize TC 7 (data.md DATA-006, DATA-009). Still open (code, not decoded): magic meter units, auction opening bids, Magic Armor Rupee cost per hit, Hurricane Spin magic cost, Elixir Soup attack double in HD — see to-confirm.md.
- Selfie expression count (9 vs 11): cosmetic, leave.
- Game Over flow: settled by S205 (SY-112).
