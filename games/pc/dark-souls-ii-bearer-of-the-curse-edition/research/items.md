# Items, merchants, characters and missables: what this mod changes

Bearer of the Curse Edition 1.5.1, offline solo. Written 2026-12-30. Nothing here has been checked in play.

- **DATA**: the mod's decoded files compared with the unmodded game's. Numbers in brackets are event flags, lots or object ids.
- **WEB**: the mod page and its comments (`web-research.md`, `source-notes/raw/nexus-posts-trim.txt`). **INFERRED**: my reading.
- **Base** = [the unmodded game's missables.md](../../dark-souls-ii-scholar-of-the-first-sin/research/missables.md). Whatever isn't named here is unchanged.
- "Near" gives the closest bonfire and the straight-line distance in metres, floors ignored.
- Lists with every changed source: `source-notes/diff-items-area.txt` (by area), `diff-items-full.txt` (by item). Tools: `itemdiff.mjs`, `lotdiff.mjs`, `npcspawn.mjs`, `covwalk.mjs`.
- "Black armor" weapons, reskins and mod-only facts belong in mod text only.

## Summary for the route

1. **No spell or ring needs a third playthrough.** Wellager's NG++ stock is gone. DATA: no shop row waits for NG++.
2. **The four Old souls drop on the first kill** of the Lost Sinner, Old Iron King, the Rotten and Freja. Each still buys a spell **or** a weapon, so each boss must be beaten twice (Ascetic or NG+).
3. **All quest logic is unchanged, checked.** Every talk script is byte-identical. Rewards, ghost prices and a few places differ.
4. **Lucatiel at Earthen Peak now stands by The Mines bonfire**, five metres away.
5. **Benhart has a new sign at the Burnt Ivory King. That win doesn't count.**
6. **Covenant ranks need far fewer tokens**, 1 to 9. Selfless Giver is easy.
7. **Hidden Weapon, Sunlight Spear, Climax and Great Chaos Fireball are now found or sold.** Farming a covenant for them is optional.
8. **All three DLC keys lie on one corpse in the Majula mansion.**
9. **Majula's mansion chest is worth an early trip:** seven weapons that exist nowhere else.
10. **Loot the back room of the Shrine of Amana before trading Vendrick's soul**, or Ornifex won't offer his three weapons that cycle.
11. **Soothing Sunlight still has one source**, Licia's invasion.
12. **Dead ends:** Transgressor's Staff and Leather Shield, the Dark Armor pieces and the Basement Key have no source.

## 1. Items by area

Only what matters to 100% or a build. "Was" is the unmodded source or content. All DATA.

### New in the world

| Item | Where now |
|---|---|
| **Seven reskins**: Bluemoon Sword, Kuro Murakumo, Kurotetsu Katana, Dark Sting, Golden Greataxe, Stained Great Club, Crimson Caestus | Metal chest in the Majula mansion [10045500], with the Soul Vessel |
| **Black Flamestone Dagger, Parma** | Gutter corpse [10256350], near Hidden Chamber (70). Was Wellager |
| **Yellow Quartz Longsword, Shield** | Iron Keep corpse [10196210], near Ironhearth Hall (28). Was Wellager |
| **Bound Hand Axe, Wooden Shield** | Huntsman's Copse corpse [10236010], near Undead Purgatory (23). Was Wellager |
| **Homunculus Mace** | Aldia's Keep, one hollow mage, 100%, near Ritual Site (42) |
| **Homunculus Wooden Shield** | Aldia's Keep corpse [10156150], same corpse as the Dragon Scale |
| Bracing Knuckle Ring+1, Illusory Ring of the Exalted | Rat King ranks 2 and 3 |
| Illusory Ring of a Conqueror | Bell Keepers rank 2. Was a no-death, no-bonfire reward |
| Lingering Dragoncrest Ring+2, Ring of Thorns+2 | The Graverobber, Varg and Cerah fight at intensity 2 or NG+. Were engine rewards |

### No longer obtainable

| Item | Effect |
|---|---|
| **Transgressor's Staff, Leather Shield** | Wellager dropped them and nothing replaced them. Exclude from 100% |
| **Dark Armor, Gauntlets, Leggings** | Only the Dark Mask remains [20216010] |
| **Basement Key** (was Iron Key) | No lot or shop holds it. The Forest door [event m10_10, group 5000] still asks for it, so treat that door as closed (INFERRED) |

### Moved, by area

| Area | Now there | Was there, or where it came from |
|---|---|---|
| **Things Betwixt** | Pyromancy Flame and Combustion [10026060]; **Ring of Binding** [10026100]; five Human Effigies in the wooden chest; one Ascetic from the ogre [300000]; Fire Seed from one figure [705800] | Estus shard gone; Stone Ring gone |
| **Majula** | **Estus shard** [10046070] on the body in the mansion cellar; **Soul Arrow** [10046020]; Guidance and Cleric's Sacred Chime [10046000]; **Agape Ring** [10046030]; **Dragon Talon, Heavy Iron Key, Frozen Flower, one Fragrant Branch** on the mansion corpse [10046100]; Pharros' Lockstone [10046140] | Mansion shard gone; Agape was Straid's |
| **Majula pit side** | Estus shard [10295000], unchanged | |
| **Forest of Fallen Giants** | **First Dragon Ring** [10105030]; Faraam set [10105080]; **Estus shard in a metal chest by Cardinal Tower** [10105070]; Bonfire Ascetic [10105110]; Fire Seed [10106520]; Claymore [10106220]; Greatsword [10106470]; Uchigatana [10106360]; Heide Knight Sword from one knight, 100% | Life Ring, Chloranthy, Restoration, Flame Quartz+1, Hawk Ring, Heavy Iron Key |
| **Heide** | **Life Ring** [10315000]; Ring of Restoration [10315030]; **Heal** [10316050]; Monastery set [10316110]; Elite Knight set [10305010]; Petrified Dragon Bone and Watchdragon Parma from a Drakekeeper | Estus shard gone; Guardian Dragon placement gone |
| **No-man's Wharf** | Knight set [10185070]; Zweihander [10185050]; Fireball [10185120] | Pyromancy Flame moved to Betwixt |
| **Lost Bastille** | **Estus shard chest moved 88 m**, near The Tower Apart (52) [10165050]; Bastille Key corpse moved, near Servants' Quarters (37) [10166180]; Covetous Silver Serpent Ring chest moved, near McDuff's Workshop (18) [10165140] | Same contents |
| **Huntsman's Copse** | Estus shard [10236140] same; **Stone Ring** [10236220]; **Token of Spite** [10236000]; Token of Fidelity [10236150] same | |
| **Harvest Valley, Earthen Peak** | **Avelyn** [10175060]; Murakumo [10176010]; second Ring of Life Protection [10176570]; Divine Blessing [10176170]; Lightning Spear chest moved 82 m [10175150], Poisonbite Ring chest moved 70 m [10175130], both nearest Central Earthen Peak | A Titanite Slab here became Twinkling |
| **Iron Keep** | **Red Tearstone Ring** [10195120]; Flame Quartz Ring+1 [10195030]; Flash Sweat [10196080]; Titanite Chunk chest [10195000] | Immolation to Rosabeth; Iron Key gone |
| **Shaded Woods** | **Fang Key on a corpse** near Shaded Ruins (19) [10326130]; **Hidden Weapon** [10326170]; Chloranthy Ring [10325020]; Fragrant Branch [10326200]; **Estus shard from the petrified lion warrior** near Shaded Ruins (16) | Fang Key was the lion's; Red Tearstone; Chloranthy+1 |
| **Doors of Pharros** | Three Pharros' Lockstones on one corpse [10336070] | Was one |
| **Gutter** | Estus shard [10256400] same; Dark Pyromancy Flame and Xanthous set [10256000]; Combustion [10256250]; Ring of Giants+1 with a **Forgotten Key** [10255090]; Heide Greatlance from one knight, 100% | Havel's set |
| **Tseldora** | Estus shard [10146200] same; Tseldora set [10146280]; Lizard Staff from one mage; two Slabs became Twinkling | |
| **Aldia's Keep** | **Forbidden Sun** from one petrified hollow, 100% [1157000]; Dispelling Ring from one ogre; Soul Geyser moved 45 m [10156070]. **The two-Ascetic hollow is gone** | Forbidden Sun was Navlaan only |
| **Dragon Aerie, Shrine** | **Havel's set and Greatshield** [10275040]; Bountiful Sunlight [10275050]; Titanite Slab [10275070]; Drakekeeper's Ultra Greatsword [10276060] | Third Dragon Ring; Crystal Magic Weapon |
| **Drangleic Castle** | Estus shard [20215070], Soul Greatsword [20215140], Great Combustion [20215080], all moved; **Royal Soldier's Ring+1** [20216110]; Titanite Slab [20215120]; Ruin set [20215050]; Gower's Ring from one Drakekeeper, 100% | Frozen Flower |
| **Shrine of Amana** | Bracing Knuckle Ring+2 [20116030]; Staff of Amana [20116000]; Vendrick's room now holds a Slab [20115070] and a Great Hero soul [20115500] | Estus shard gone |
| **Undead Crypt** | King's Armor, Gauntlets, Leggings [20246500]; Insolent set [20245050] | |
| **Memory of Vammar** | Third Dragon Ring from Drummond; three Divine Blessings [20105020] | One of its three Ascetic spots is gone |
| **Shulva** | **Estus shard** [50355200]; **Chloranthy Ring+2** [50355260]; **Splintering Lightning Spear** [50355190]; Curved Twinblade [50355050]; Soul Vessel [50356280]; Sanctum Repeating Crossbow [50356390] | |
| **Brume Tower** | **Estus shard** [50365700]; **Sunlight Spear** [50365540]; Old Mirrah Greatsword [50365510]; Rebel's Greatshield [50365000] | Two Soul Vessels, three Ascetics |
| **Eleum Loyce** | **Estus shard** [50375560]; **Crystal Magic Weapon** [50375640]; **Great Chaos Fireball** [50375710]; Hawk Ring [50375740]; Catarina set [50375600] | Splintering Lightning Spear |

WEB: Splintering Lightning Spear is said to be behind a locked door at the start of Dragon's Sanctum.

### Estus, dust, vessels, Ascetics

| Item | Unmodded | Mod | Notes (DATA) |
|---|---|---|---|
| **Estus Flask Shard** | 12 | 11 on the map, plus the lion's | Charges by shard count start at 3 and reach **15 with 11 shards**. One lion (Shaded Ruins) drops at least one. A starting gift also gives one |
| **Sublime Bone Dust** | 5 | 5 | Same five chests |
| **Soul Vessel** | 9, plus Saulden's | 7 | Majula mansion, Straid's Cell, Vammar, Castle, Crypt, Shulva [50356280], Eleum |
| **Bonfire Ascetic** | 32 | 27 on the map | Grandahl ten and Chloanne one for 7,500. Dark Chasm phantoms 20%, 50% from intensity 2 (unchanged) |
| **Fire Seed** | 16 | 17 | |
| **Human Effigy** | 69 | 90 | Replaces many Cracked Eye Orbs |
| **Fragrant Branch** | 11 | 12 | |

- Missing three of the base game's shard places won't matter: skip Betwixt, the Majula mansion, Heide and Amana.
- Shards in the three DLCs are three of the eleven, so **the full flask needs at least one DLC shard** unless the lion gives two (8 elsewhere, plus the lion's and the starting gift's).

### Upgrade stones on the map

| Stone | Was > now | Stone | Was > now |
|---|---|---|---|
| Titanite Shard | 47 > 41 | Twinkling Titanite | 54 > 61 |
| Large Titanite Shard | 32 > 38 | Petrified Dragon Bone | 36 > 39 |
| Titanite Chunk | 20 > 27 | Boltstone | 7 > 4 |
| Titanite Slab | 8 > 7, and the Congregation's is gone | Other infusion stones, Dull Ember | Same |

- More Slabs: Chloanne sells ten; Champions rank 3 gives four; two dragon-type enemies (Dragon Aerie, Castle) still drop one each at 100%.

### Boss rewards that changed

| Boss | Mod |
|---|---|
| Lost Sinner, Old Iron King, Rotten, Freja | **Old soul on the first kill** (was intensity 2). From intensity 2 also a Fire Seed, Skeptic's Spice, Petrified Something or Simpleton's Spice |
| Vendrick | **His soul and the King's Crown at once** |
| Ancient Dragon | **His soul** (was a Dragon Bone) |
| Dragonrider, Heide | Also a **Token of Fidelity** |
| Executioner's Chariot, intensity 2 | **Chloranthy Ring+1** (was +2) |
| Graverobber, Varg and Cerah, intensity 2 | Also Lingering Dragoncrest+2 and Thorns+2 |
| Congregation | Petrified Dragon Bone (Slab) |

Other +2 rings from bosses at intensity 2: unchanged, checked.

### What still needs intensity 2 or NG+

- Every +2 or later ring the base file lists, now also Chloranthy+1, Lingering Dragoncrest+2 and Thorns+2.
- A second Old soul from each of the four great bosses, for the other half of each spell and weapon pair.
- Every second and later weapon from a boss soul with several offers. Unchanged.

## 2. Merchants

**Two places at once.** Melentia, Gilligan, Chloanne, Carhillion and Gavlan (Wharf) no longer leave their first place: the condition that hid them now reads an empty flag (DATA; meaning INFERRED, and the mod page says the same). Conditions for the second place are unchanged. Cale, Licia, Rosabeth, Ornifex, Benhart, Lucatiel and Grandahl still move. Stock rows belong to the person, so stock is shared (INFERRED).

Majula spots moved a little: Melentia, Chloanne and Rosabeth all stand 12 to 20 m from the bonfire.

### Stock that matters

| Merchant | Mod, prices in souls (DATA) |
|---|---|
| **Melentia** | Lifegem 300: **100, then unlimited after the Shrine of Winter** (was unlimited once in Majula). Amber Herb 800 x25. Human Effigy 1,500 x10. Brightbug 6,000 x10 after any great-soul boss. Dingy set. **No Soul Arrow or Heal** |
| **Lenigrast** | Titanite Shard 800, arrows and Repair Powder unlimited |
| **Chloanne** | Titanite Shard 400, **ten only**. After Old Iron King: Large Shard 4,000 unlimited, Chunk 12,000 x10, Ascetic 7,500 x1. Chunk unlimited after Looking Glass Knight. After Velstadt: Slab 20,000 x10, Twinkling 15,000 and Dragon Bone 17,500 unlimited |
| **McDuff** | All weapons unlimited at once: Uchigatana 5,000, Bastard Sword 3,000, Greataxe 6,200, Large Club 1,600, Grand Lance 12,000, Glaive 3,500, Long Bow, Light Crossbow, Knight set. **Large Titanite Shard 4,000 only after a great-soul boss.** No Scythe |
| **Rosabeth** | Pyromancy Flame 3,000, **Immolation 6,350, Warmth 5,200** (burrs gone) |
| **Shalquoir** | **Silvercat Ring 6,000** (13,400), Ring of Soul Protection 8,000 x10, Human Effigy 1,500 x10, Lifegem 150 x10, Lenigrast's Key 2,000 |
| **Carhillion** | Amber Herb unlimited, Simpleton's Spice x3 |
| **Straid** | Crimson Water 4,200 x3; no Agape Ring |
| **Navlaan** | **Climax 17,600**; no Ascetics (was ten) |
| **Magerold** | Old Knight set 6,000 a piece; Human Effigy 2,400 x25; no Dragonrider set |
| **Wellager**, at once | **Ring of Steel Protection+1 5,400, Bountiful Sunlight 11,000, Crescent Sickle 5,000**, Llewellyn armour, both Spices 6,500 x10 |
| **Wellager**, after Looking Glass Knight | **Wrath of the Gods 8,200, Great Chaos Fireball 17,400**, Spirit Tree Shield 10,000, Dragonrider set, Royal Dirk, Llewellyn Shield |
| **Ornifex** | **Avelyn 7,000 unlimited**, Amber Herb 800 unlimited |
| **Targray, Gren** | Spirit Tree Shield 10,000; Cracked Red Eye Orb 5,000, NG+ only |
| **Agdayne, Grandahl** | Human Effigy 3,000 x30; 6,000 unlimited |
| Maughlin, Gavlan, Gilligan, Licia, Felkin, Cromwell, Vengarl, Rat King | Unchanged, checked |

- **Great-soul counter** (DATA, m10_04): the shop flag needs one of Lost Sinner, Old Iron King, the Rotten or Freja beaten; Looking Glass Knight alone also sets it. This explains the WEB report that McDuff sells no Large Shards.
- **Lenigrast's Key** is sold by Melentia (1,000), **Chloanne (500)** and Shalquoir (2,000).
- **Selling:** Gavlan is still the usual buyer. I found no change in who buys: the talk scripts that open the menu are the same.
- **Spending gifts:** Maughlin 1,000 then **5,000** (was 15,000). The rest unchanged, checked: Melentia 10,000, Gavlan 15,000, Chloanne 20,000, Lenigrast 8,000, McDuff 14,000, Magerold 10,000.
- Talk needs (Intelligence, Faith) at Carhillion, Straid, Licia, Felkin, Cromwell: unchanged, checked.
- **Raising the dead** is cheaper: Melentia 1,000, Lenigrast 500, McDuff 1,500, Carhillion 2,500, Straid, Ornifex and Licia 4,000, Rosabeth and Gren 2,000, Magerold 2,500, Gilligan and Cromwell 3,000, Targray 2,000. Graves also appear sooner.

### Boss-soul trades

- Unchanged, checked, apart from the lines below. The first Ornifex trade is still free.
- **Old souls:** the eight trades have no condition any more. Pairs: Old Witch, Chaos Blade or Flame Weapon. Old King, Dragonslayer Greatbow or Blinding Bolt. Old Dead One, Crypt Blacksword or Numbness. Old Paledrake, Moonlight Greatsword or Crystal Soul Spear.
- **Straid also trades** Moonlight Greatsword (10,000) and Dragonslayer Spear (1,500).
- **Curved Dragon Greatsword** now needs the Ancient Dragon beaten.
- **Vendrick's three weapons** still wait for flag 100904. The only thing that sets it is looting both the chest [20115070] and the corpse [20115500] in the Amana room. In NG+ the condition falls away.

### Dyna and Tillo (weights inside one roll, DATA)

| You drop | Best results |
|---|---|
| **Small Smooth & Silky Stone** | Blacksteel Katana, Twinblade+3, Bat Staff+3, Sea Bow+3, Old Mirrah Greatsword (3 each), Pharros' Lockstone 4, Slab 1.5, **White Ring 1.4 (only here)** |
| **Smooth & Silky Stone** | Manslayer, Demon's Great Hammer, Old Whip, Channeler's Trident, Lizard Staff, Old Mirrah Greatsword (4 each), Scythe of the Forlorn 3, Slab 1.5 |
| **Petrified Something** | Channeler's Trident and Manslayer 5, Possessed Armor Sword, Santier's Spear, Old Mirrah Greatsword 4, Ice Rapier, Sanctum Crossbow, Greatsword and Scythe of the Forlorn, infusion stones, Divine Blessing (3 each). **No Slab** |

## 3. Quests and characters

**Unchanged, checked:** all conditions, talk counts, summon counts and failures in Base. Method: 53 scripts compared byte for byte. Three differ, none a talk script. The Bastille one adds a warp, the Vammar one is a rebuild with no change found, the Brume Tower one is below.

**Memory of the Old Iron King:** needs the Old Iron King beaten and the Heavy Iron Key. The Fume Knight and Ashen Mist Heart are no longer needed. DATA.

### Lucatiel

| Place | Mod |
|---|---|
| Wharf, Bastille, Black Gulch, Aldia's Keep | Same spots |
| **Earthen Peak** | **Moved 101 m: next to The Mines bonfire** (5), by the Altar of Sunlight. WEB agrees |

| Fight that counts | Sign (DATA position) |
|---|---|
| Flexile Sentry | Same spot, Wharf |
| Lost Sinner | **Moved 110 m**, near The Saltfort (70) |
| Smelter Demon | Same spot |
| The Rotten | Same spot, beside Hidden Chamber (2) |
| Burnt Ivory King | Same spot, inside the fight area near Grand Cathedral (16) |

- Three wins, alive, as before. Talk needs per sign are the same.
- **Second place now gives the Ring of Steel Protection** (Human Effigy). **Third place gives a Divine Blessing** (Steel Protection+1, now Wellager's). Final gift the same.

### Benhart

| Fight | Counts | Sign |
|---|---|---|
| Congregation | Yes | **Moved 25 m, now 6 from Royal Army Campsite** |
| Looking Glass Knight, Giant Lord, Nashandra, Elana | Yes | Same spots |
| **Burnt Ivory King** (new) | **No** | Near Grand Cathedral (45), no conditions found |

- DATA: only the five fights above call his win counter [102436]. The Eleum script calls only Lucatiel's.
- Places, talks and reward unchanged. Moonlight Greatsword achievement unaffected.

### Others

| Who | Conditions | Reward or place in the mod (was) |
|---|---|---|
| **Pate, Creighton** | Unchanged, checked | Same, including the Den Key. Last Giant sign same spot |
| **Vengarl** | Same | Helm same. His Burnt Ivory King figure moved to Expulsion Chamber |
| **Licia** | Same | Faith 30 also gives **Bountiful Sunlight**. Invasion gives Soothing Sunlight, same. If killed as herself she drops Bountiful Sunlight |
| **Navlaan** | Same four requests, same order | Same gifts. **Killing him drops Unleash Magic**, and Forbidden Sun has another source, so his quest is no longer the only way |
| **Gilligan** | Same | Same; stays at Earthen Peak too |
| **Cale** | Same | Same |
| **Rosabeth** | Same | Petrified Something (Prism Stone); shop above |
| **Magerold, Felkin, Cromwell, Agdayne, Grandahl, Gavlan, Lenigrast, Chloanne, Carhillion** | Same | Same gifts |
| **McDuff** | Same | Same gift, a Slab. If killed: Blacksmith's Hammer and a Chunk, no Slab |
| **Straid** | Same | Four trades: Black set and **Staff of Wisdom** |
| **Ornifex** | Same | Needs the **Fang Key, now on the corpse** near Shaded Ruins |
| **Melentia** | Same | 10,000: **a Brightbug** (Covetous Silver Serpent Ring+1) |
| **Maughlin** | 1,000, then **5,000**, then talk with 0 souls | Tseldora set and **Covetous Silver Serpent Ring+1** (Aurous set) |
| **Saulden** | Same | 100 deaths: 20 Human Effigies (Steel Protection). Nine of eleven residents: **Second Dragon Ring** (Soul Vessel) |
| **Drummond** | Same | Drangleic Helm and **Third Dragon Ring** |
| **Tark** | Same | After Najka: **Slumbering Dragoncrest Ring**, Steel armour. After Freja: Black Scorpion Stinger, Steel Helm |
| **Milibeth** | Same; trigger still not traced | Handmaid's Ladle and Aurous set |
| **Emerald Herald, Aldia, Vendrick, Captive Milfanito, Strowen, Alsanna** | Same | Same. Vendrick's soul: see above |

- **Gathering of Exiles:** the eleven checks are unchanged, checked. First-place copies don't matter, since the script reads flags only (INFERRED).
- Most named people have 1,000 to 2,000 more health.

### Other phantoms and invaders

| Place | Mod (was) |
|---|---|
| Tseldora, Doors of Pharros, Grave of Saints | Relic Collector (Guthry; Rhoy) |
| Huntsman's Copse | Sharron (Roenna) |
| Iron Keep | Dennis and Sharron moved about 100 m, to Ironhearth Hall |
| Black Gulch | Victor and Gully removed |
| Heide | Luet and Bradley (Glencour, Scarlett) |
| Earthen Peak | Bradley, and Luet lower down (Scarlett, Ray) |
| Aldia's Keep | Four Monastery phantoms (Forlorn) |
| Dragon Shrine | Aflis, Feeva and a **second Villard** (Ray, Melinda, Sharron) |
| Amana | Melinda, Ray (Felicia, Schmidt); Kindalur moved |
| Drangleic Castle | Drummond by King's Gate (Ray) |
| Shulva | Agdayne and Aflis near Sanctum Nadir (Edde, Feeva); Maldron (Baldyr) |
| Brume | Sharron (Rachel) |

- Unlisted ones: same place, checked. Which are summons and which invade is INFERRED from drops, not proven.
- **Champions blocks every summon**, still. A WEB player lost Lucatiel's sign that way.

## 4. Covenants

How to join: unchanged, checked. Rewards and numbers are DATA (VowParam and lots).

| Covenant | Ranks (was) | Joining gift, if new | Rewards 1 / 2 / 3 |
|---|---|---|---|
| Way of Blue | **1 / 3 / 5** (1/5/10) | | **Hidden Weapon / Wrath of the Gods / Spirit Tree Shield** |
| Heirs of the Sun | **1 / 3 / 5** (10/20/30) | | Sunlight Parma / Sun Sword / Sunlight Spear (same) |
| Blue Sentinels | **1 / 2 / 3** (50/150/500) | | Spirit Tree Shield / Wrath of the Gods / Bountiful Sunlight (same) |
| Brotherhood of Blood | **1 / 2 / 3** (50/150/500) | **Crescent Sickle** | Curved Twinblade / **Affinity** / Great Chaos Fireball |
| Bell Keepers | **1 / 3 / 5** (10/30/100) | | **Hidden Weapon / Illusory Ring of a Conqueror** / Bell Keeper set |
| Rat King | **1 / 3 / 5** (10/20/35) | | 10 Small Smooth & Silky / 10 Smooth & Silky and **Bracing Knuckle+1** / **Illusory Ring of the Exalted** |
| Dragon Remnants | **1 / 2 / 3** (10/20/30) | | Dragon Head Stone / Torso Stone / Black Dragon Greatsword (same) |
| Company of Champions | **3 / 6 / 9** (10/25/50) | **Great Magic Weapon** | **Slumbering Dragoncrest / Vanquisher's Seal / four Titanite Slabs** |
| Pilgrims of Dark | 1 / 2 / 3 (same) | | Same, with Climax |

### Tribute offline

| Tribute | Fixed | Farm (DATA) |
|---|---|---|
| **Rat Tail** | One from each rat boss | **10%** (was 1%): 18 rats in Grave of Saints, 8 in Doors of Pharros |
| **Dragon Scale** | Aldia's Keep corpse [10156150]; one with the Aldia Key lot [60050000] | Both Villards 10%, Shulva enemy 6830 3%, Shrine knights 1% |
| **Sunlight Medal** | None | **1%, same as unmodded**: seven Falconers in Tseldora, five in Shaded Woods, four hollows in Harvest Valley; four more in Betwixt at intensity 2 |
| **Awestone** | None | 12.5% lot exists but no placement calls it; from invaders and Champions play (WEB, as in Base) |
| **Token of Fidelity** | Heide's Dragonrider; Copse [10236150] | Three Heide phantoms at intensity 2 |
| **Token of Spite** | Copse [10236000]; Grave of Saints chest [10345010] | **8 to 9%** from enemy 1570, 34 placed in Huntsman's Copse, most near Undead Lockaway; one Heide phantom at intensity 2 |

- **Selfless Giver, easiest:** Rat King (two fixed tails, three farmed) or Way of Blue with five invaders. Pilgrims stays the safest without luck.
- **Must-do ranks for unique things:** Rat King 3, Bell Keepers 2 and 3, Champions 2, Dragon Remnants 3, Heirs 2.
- **Bell Keepers offline:** Mad Warrior at Belfry Sol, placement unchanged. Five wins.
- **Blue Sentinels and Brotherhood offline:** still no way found. The join scripts are unchanged, so tokens only let you join or duel (INFERRED). **Every rank reward has another source**: Affinity and Curved Twinblade are found, the rest listed above.

## 5. Coverage walk

Every one of the 368 collectibles in the unmodded `coverage.json` was checked.

| Group | Count | Result |
|---|---|---|
| Sorceries, miracles, pyromancies, hexes | 106 | All obtainable. 82 unchanged, 24 with new, lost or extra sources (below) |
| Boss weapons | 56 | All obtainable. Same souls; changes under Boss-soul trades |
| Rings | 122 | All obtainable. The four the base list marks as special are now normal rewards |
| Covenant gear | 6 | Three unchanged; Curved Twinblade, Crescent Sickle, Spirit Tree Shield easier |
| Gestures | 20 | Unchanged: talk scripts identical |
| Estus shards | 12 | **Replace the list**: drop Betwixt, Majula mansion, Forest corpse, Heide, Amana; add Forest chest, Shaded Ruins lion, Shulva, Brume, Eleum |
| Sublime Bone Dust | 5 | Unchanged |
| Bosses | 41 | Same bosses, same places |
| Achievements | 38 | Same. Easier: Selfless Giver and the four spell ones |

**Spells whose source moved**

| Spell | Now |
|---|---|
| Soul Arrow | Majula corpse; Carhillion; Magerold |
| Heal | Heide corpse; two other sources as before |
| Crystal Magic Weapon | Eleum Loyce |
| Splintering Lightning Spear | Shulva |
| Great Magic Weapon | Joining Champions; Gutter and Navlaan as before |
| Hidden Weapon | Shaded Woods corpse; Way of Blue 1; Bell Keepers 1 |
| Hush | Lost Bastille only |
| Unleash Magic | Navlaan, quest or kill |
| Forbidden Sun | Aldia's Keep petrified hollow; Navlaan |
| Climax | Navlaan's shop; Pilgrims 3 |
| Sunlight Spear | Brume Tower chest; Heirs 3 |
| Wrath of the Gods | Way of Blue 2; Wellager; Sentinels 2 |
| Bountiful Sunlight | Wellager at once; Dragon Shrine chest; Licia |
| Great Chaos Fireball | Eleum Loyce chest; Wellager |
| Combustion, Guidance, Flash Sweat | Extra pickups |
| Immolation, Warmth | Rosabeth |
| Flame Weapon, Blinding Bolt, Numbness, Crystal Soul Spear | Straid, from the first Old soul |

**Rings whose source moved**

| Ring | Now |
|---|---|
| Life Ring | Heide chest |
| Chloranthy, +1, +2 | Shaded Woods chest; Chariot at intensity 2; Shulva chest |
| Royal Soldier's+1 | Drangleic Castle corpse |
| First, Second, Third Dragon Ring | Forest chest; Saulden; Drummond |
| Steel Protection, +1 | Lucatiel's second place; Wellager |
| Flame Quartz+1 | Iron Keep chest |
| Bracing Knuckle+1, +2 | Rat King 2; Amana corpse |
| Stone, Red Tearstone | Copse corpse; Iron Keep chest |
| Bloodbite, Blue Tearstone | Covenant source gone; their other source stays |
| Covetous Silver Serpent+1 | Maughlin |
| Restoration, Binding | Heide chest; Things Betwixt |
| Silvercat, Agape | Shalquoir 6,000; Majula corpse |
| Slumbering Dragoncrest | Tark; Champions 1 |
| Vanquisher's Seal | Champions **2** (was 3) |
| Hawk | Eleum Loyce chest |
| Gower's | Castle Drakekeeper |
| Lingering Dragoncrest+2, Thorns+2 | Graverobber trio, intensity 2 |
| Illusory Conqueror, Exalted | Bell Keepers 2; Rat King 3 |

**New collectibles to add:** the seven reskins; eight "black armor" pieces (Black Flamestone, Yellow Quartz, Bound and Homunculus pairs); and new targets Lingering Dragoncrest+2, Thorns+2 and both Illusory rings. **Exclude** both Transgressor's pieces.

## 6. Missable and deadlines

| What | Deadline | Against Base |
|---|---|---|
| Lucatiel's gear | Third talk at Aldia's Keep with under three wins | Same |
| Steel Protection ring | Finish her Bastille talk | **New** |
| Pate's kit | Last Giant (an Ascetic repeat likely) | Same |
| Tseldora Den Key; Creighton's set | Both chains; side with him | Same |
| Aldia | Three talks and Vendrick before Nashandra | Same |
| Navlaan's quest | Before pulling the lever | Same, but **no spell is lost** |
| Licia's stock, Faith gift, Exiles | Before invading her | Same |
| **Soothing Sunlight** | Invade before NG+ | Same, still the only source |
| Agdayne's gift | Before killing him | Same |
| Gathering of Exiles | Any resident's death | Same |
| Third Dragon Ring | Drummond alive, reward talk after the Giant Lord | **New** |
| Slumbering Dragoncrest | Tark alive after Najka; Champions 1 is the spare | **New** |
| Second Dragon Ring | Saulden alive, nine residents settled | **New** |
| Covetous Silver Serpent+1 | Maughlin alive, 5,000 spent, 0 souls | **New** |
| Dull Ember, Ladder Miniature, Crushed Eye Orb | Before NG+ | Same |
| Way of Blue ranks | Finite invaders, but five are enough | Easier |
| Vendrick's weapons | Loot the Amana room before trading | **New order** |

- Everything here returns next cycle. The three-playthrough plan can be dropped.
- **Two playthroughs, or one with Ascetics, cover every item found here** (INFERRED from the sources).
- Choices that exclude each other: unchanged, except that Old souls come one per kill from the start.

## Conflicts

| Point | Sources | Used |
|---|---|---|
| Sunlight Medal rate | Changelog 1.0.2 says more from Falconers; DATA 1.5.1 has the unmodded 1% lots and 12 Falconers | DATA. Take Sunlight Spear from Brume |
| McDuff's Large Shards | WEB says none for sale; DATA waits for a great-soul boss | DATA |
| Lucatiel "missing" at Earthen Peak | WEB; DATA and other players have her at The Mines | DATA |
| Fang Key | WEB users can't find it; DATA has the corpse, and the old lion now gives a shard | DATA |
| Endless shards from the lion | WEB, Oct 2024 version | Not planned on: a bug if still there |

## Unknown

- **DLC keys on an old save.** WEB: the corpse may need an Ascetic at The Far Fire. A new game avoids it.
- **More than 11 shards.** The table lists 15 charges for one more and 99 after that. Whether the Herald accepts them wasn't found. Read: table and shard sources; not the engine cap.
- **Lion's exact count.** Two lots hold a shard (its own drop and the unpetrify award [60009000]). One or two can't be told from the files.
- **Offline ranks** for Blue Sentinels and Brotherhood. Checked: covenant table, tokens, unchanged talk scripts. No source for a win against an NPC.
- **Awestones offline.** No enemy placement points at the 12.5% lot; Base relies on wikis here too.
- **Who is a summon or an invader** among the swapped phantoms; not every sign was traced.
- **Exact spots** of moved chests and corpses. Only coordinates and nearest bonfire are known; needs video.
- **Basement Key door:** what is behind it, and whether it opens another way. Only the key check was read.
- **NpcEventParam** differs by one flag bit for five people (7540, 7610, 7620, 7770). Meaning not known.
- **Milibeth's trigger**, Mad Warrior's spawn chance and the despawn count: still open from Base.
