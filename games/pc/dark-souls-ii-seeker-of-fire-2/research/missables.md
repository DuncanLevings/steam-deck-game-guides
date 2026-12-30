# Quests, covenants, shops and missables

Seeker of Fire 2, 2.1.5 + 2.1.6, main build, offline solo. Written 2026-12-27. Nothing here has been checked in play.

- **DATA**: the mod's decoded files, compared with the unmodded game's. Numbers in brackets are event flags or lot ids.
- **WEB**: `web-research.md`; most of it is about older versions. **INFERRED**: my reading.
- **Base** = [the unmodded game's missables.md](../../dark-souls-ii-scholar-of-the-first-sin/research/missables.md). "Unchanged, checked" means the talk and event scripts were decompiled for both games and have the same logic. Base steps that come from wikis (exact spots) were not re-proved.
- The Cheat Room is never counted as a source.

## Summary for the route

1. **Get the Aged Feather before talking to the Ancient Dragon.** The dragon's first talk removes the Emerald Herald from Dragon Aerie [206600]. Navlaan needs the feather, and two spells hang on him.
2. **The Ancient Dragon is now compulsory.** Its flag [100972] took over from the Giant Lord's. The throne, Nashandra and Aldia check it. Talking is enough and gives the Kindling Rite.
3. **Curious Map cannot be earned.** The eighth flame waits for flags that nothing in the mod sets.
4. **Gathering of Exiles is still possible.** All eleven residents can still meet its checks.
5. **No spell needs a third playthrough any more.** The three Wellager spells of the base game have earlier sources.
6. **Selfless Giver is easy:** eight Sunlight Medals lie in two fixed places, enough for the top rank of the Heirs of the Sun.
7. **One-source spells:** Unleash Magic and Forbidden Sun (Navlaan), Hidden Weapon (Bell Keepers rank 2), Climax (Pilgrims rank 3).
8. **Licia never has to be invaded.** Soothing Sunlight now comes from Straid for Velstadt's soul.
9. **Kill no friendly NPC**, and finish summon quests before joining the Company of Champions. As in the base game.

## Flags that moved (why some quests behave differently)

| Flag | Unmodded | Mod | Effect (DATA) |
|---|---|---|---|
| 100972 | Giant Lord | **Ancient Dragon**, talked to or killed | Throne, Nashandra, Aldia, and the Ascetic at Fallen Fortress Ruins now wait for the dragon |
| 100969 | not used so | **Giant Lord** | Drummond's reward |
| 100977 | Ancient Dragon | tied to no boss | Curious Map's eighth flame is dead |
| 103140 | set by the dragon's talk | never set | Same |
| 100962 | Ruin Sentinels, Bastille | Covetous Demon | Same place in the logic |
| 100964 | Smelter Demon, Iron Keep | Old Prince of Alken | Lucatiel's Iron Keep fight |
| 100974 | Throne guards | Smelter Demon | Benhart's throne sign |
| 100959 | Dragonrider, Heide | Moonlight Princess | None on quests |

## Characters and quests

Hostility at the third hit, graves, ghosts and absolution: unchanged, checked. Ghost prices look lower for five people (NpcInfoParam 7000, 7260, 7410, 7640, 7643), or their grave delay is shorter; the field's meaning is INFERRED.

### Quests with summon counts

| Who | Where (DATA) | Count and conditions | Reward | What ends it |
|---|---|---|---|---|
| **Lucatiel** | Wharf by Moonlight Pub; Lost Bastille; Earthen Peak; **the Gutter by Central Gutter** (was Black Gulch); then Aldia's Keep | Talk finished at all four, then three talks at Aldia's Keep. **Three wins, she survives.** Signs: Flexile Sentry (Wharf talk), Lost Sinner (Bastille), Iron Keep boss, now **Old Prince of Alken** (Earthen Peak), the Rotten (Gutter), Burnt Ivory King (Wharf) | On the way: Lloyd's Talisman, Divine Blessing. End: Mirrah Greatsword and outfit | Third talk at Aldia's Keep with under three wins; her death |
| **Benhart** | Shaded Woods, Drangleic Castle, Forest of Fallen Giants, Memory of Orro | Rosabeth freed first. **Three wins, he survives.** Signs: Tseldora's warlock fight, Looking Glass Knight, Giant Lord, Nashandra, Elana | Bluemoon Greatsword, Parma, set | His death or hostility |
| **Pate** | Forest of Fallen Giants, then Earthen Peak, Tseldora | One Fallen Giant win with him alive | White Sign Soapstone; then Pate's Spear, Shield, **Ring of Thorns+1, no armour** | Dead before that win |
| **Creighton** | Huntsman's Copse cell, Shaded Ruins, Tseldora | Three talks at each of the first two places | Tseldora Den Key **and a Titanite Slab** from the winner; his set if you side with him | Either chain unfinished: no duel |
| **Vengarl** | Shaded Ruins | Five talks, then three more | Vengarl's Helm | Killing the head. The head (friendly) drops one Awestone at 100%, which we never use |

- Repeated wins over the same boss count, so an Ascetic repairs a short count. Unchanged, checked.
- Lucatiel's Iron Keep sign sits by Ironhearth Hall. That a win over Old Prince of Alken counts is INFERRED: the script is unchanged and only the boss in that arena differs.
- Benhart's Nashandra sign needs the Ancient Dragon dealt with once the throne room's Smelter Demon is beaten. DATA.
- Benhart and Drummond still exclude each other at the Giant Lord. Unchanged, checked.

### Everyone else

| Who | Where | Condition | Reward in the mod (was) |
|---|---|---|---|
| **Cale** | Forest of Fallen Giants; Majula by the bonfire (was the mansion cellar) | First talk | House Key **and Cale's Helm at once** (helm came last). His final armour can't be reached: see Curious Map |
| **Rosabeth** | Shaded Woods road, then Majula | Fragrant Branch, any clothing | Petrified Something (Prism Stone); shop |
| **Drummond** | Memory of Vammar | Five talks, **Giant Lord** beaten | **Ring of Favor** (Drangleic Helm). His script doesn't check the dragon |
| **McDuff** | Bastille workshop | Dull Ember, 14,000 on services | Petrified Dragon Bone (Titanite Slab) |
| **Lenigrast** | Majula | His key, 8,000 on services | Blacksmith's Hammer (same) |
| **Melentia** | Cardinal Tower, then Majula | Four talks, Fallen Giant; 10,000 spent | **Cursebite Ring** (Covetous Silver Serpent Ring+1) |
| **Gavlan** | Wharf, Harvest Valley, Doors of Pharros near Ordeal's End | 15,000 spent | Gyrm Greataxe (same) |
| **Ornifex** | Shaded Ruins, then Tseldora | Fang Key, talk | First boss-soul trade free (same) |
| **Straid** | Lost Bastille | Fragrant Branch; four trades | His set (same) |
| **Chloanne** | Harvest Valley, then Majula | Four talks; 20,000 spent | Twinkling Titanite (same) |
| **Carhillion** | Wharf near Moonlight Pub, then Majula | Int 8 talk and Flexile Sentry; Int 30 | **Soul Greatsword** (Northern Ritual Band+1) |
| **Licia** | Heide by Lookout Tower, then Majula | Four talks; Faith 30 | Idol's Chime, Saint's set, **Rotunda Lockstone, Ring of Blossoming** |
| **Felkin** | Huntsman's Copse | Int and Faith 20 | Sunset Staff, set (same) |
| **Navlaan** | Aldia's Keep, talk while hollow, never pull the lever | See below | See below |
| **Gilligan** | Earthen Peak, then Majula | Mytha beaten; buy the 5,000 ladder | Melu Scimitar and set (same) |
| **Magerold** | Iron Keep | 10,000 spent | Petrified Dragon Bone (Covetous Gold Serpent Ring+1) |
| **Cromwell** | Tseldora, moved spot | Faith 35 | **Judgment set** (Ring of Resistance) |
| **Maughlin** | Majula | 1,000 and 15,000 spent, then talk with 0 souls | Aurous set (same) |
| **Saulden** | Majula | 100 deaths; nine of eleven residents | **Soul Vessel; Bonfire Ascetic** (Ring of Steel Protection; Soul Vessel) |
| **Agdayne** | Undead Crypt, no light near him | King's Ring | **Numbness** and robe set (Darkdrift) |
| **Tark** | Shaded Ruins, Ring of Whispers | After Najka; after Freja | Fragrant Branch; Black Scorpion Stinger and Petrified Something (no Second Dragon Ring) |
| **Captive Milfanito** | Drangleic Castle | Key to the Embedded, **now dropped by the Song Demon** | **Titanite Slab** (Ring of the Dead). Talk before she leaves |
| **Grandahl** | Gutter, Shaded Ruins, Castle | All three talks; Darklurker | Pilgrims of Dark; Dragon Chime (same) |
| **Wellager** | Drangleic Castle | **Fallen Giant** (was Giant Lord), so it's ready at the first visit | Twinkling Titanite, Petrified Dragon Bone, Bonfire Ascetic (Llewellyn gear, blades) |
| **Milibeth** | Things Betwixt | Talk stage, trigger not traced | Handmaid's Ladle, now its own weapon |
| **Strowen** | Things Betwixt | King's Ring | Six Human Effigies |
| **Aldia** | Great-soul bonfires, Undead Crypt, Dragon Shrine | Three talks in order, Vendrick beaten, **Ancient Dragon dealt with**, all before Nashandra | Final boss; drops a Bonfire Ascetic |
| **Emerald Herald** | Majula, Castle, Crypt, Dragon Aerie | Aerie talk | Aged Feather (same) |
| **Shalquoir** | Majula, moved nearer the bonfire | None | Boots for sale at once, no rat bosses needed |
| **Alsanna** | Eleum Loyce | Stages | Unchanged, checked |

**Navlaan's requests** (he checks the item and keeps nothing; order unchanged):

| Show | Gives |
|---|---|
| Ladder Miniature (Gilligan, 7,999) | Dispelling Ring |
| Cale's Helm (comes with the House Key) | **Unleash Magic** |
| Sunset Staff (Felkin) | **Forbidden Sun** |
| Aged Feather (Herald) | Titanite Slab |
| Talk again | Chaos set |

- Both spells come before the feather, so losing it costs only the Slab and the Chaos set.
- **Other feathers:** the still Emerald Herald copies placed around the world drop one with a Titanite Slab if killed (DATA). Whether that counts as sin or as killing the real Herald is unknown. Don't plan on it.

**Fees changed:** Licia's rotunda **500** (2,000). Gilligan's Earthen Peak service 1,000 (2,000). His pit ladders **250 / 1,500 / 5,000** (500 / 3,500 / 12,000).

### Curious Map: broken, confirmed

- DATA: flame seven of the script's count [event 11060] needs 103140 or 100977. No reachable script and no boss sets either. The counter stops at 7 and Cale asks for 8.
- Lost with it: the achievement and Cale's last gift. Nothing else depends on it.
- Checked again independently, 2026-12-27: the mod moved the dragon's talk flag to 100972 and his kill flag with it. The only script left that sets 103140 (talk_m50_38, state 21) has no way into that state, in either version.
- The only idea is to earn it on an unmodded save (INFERRED, untested).

## Gathering of Exiles

This is the achievement for filling Majula. DATA event 120101, same checks as the unmodded game. It reads flags only: alive, not hostile, and the last talk or boss below.

| Resident | Needs | Still possible |
|---|---|---|
| Emerald Herald, Saulden, Maughlin, Lenigrast | Alive | Yes |
| Cale | House Key talk | Yes, see note |
| Melentia | Four talks, Fallen Giant | Yes |
| Gilligan | Mytha beaten | Yes |
| Chloanne | Four talks in Harvest Valley | Yes |
| Rosabeth | Freed, given clothes, left and returned | Yes |
| Carhillion | Int 8 talk, Flexile Sentry | Yes |
| Licia | Four talks in Heide | Yes |

- **Cale may not be seen in Majula.** He walks in after the cellar's undead are dead [104000107], and the mod removed those enemies. Whether the game treats a missing enemy as dead can't be read from files. He leaves the Forest after the Fallen Giant. This may be the reported "Cale is missing".
- The achievement check doesn't read that event, only that he's alive, not hostile and has given the House Key. So he should count either way (INFERRED from the script). The base file lists the cellar as a need; the script shows it isn't.
- Many Majula figures are decoration: a Milfanito, Siegbert the Brave, Bradley of Astora. They count for nothing.

## Covenants

How to join is unchanged, checked, for all nine. Rank numbers are DATA (VowParam).

| Covenant | Join | Ranks (was) | On joining | Rewards 1 / 2 / 3 |
|---|---|---|---|---|
| Way of Blue | Saulden | **1 / 3 / 5** invaders (1/5/10) | Blue Seal | Brightbug / Divine Blessing / Soul of a Hero |
| Heirs of the Sun | Altar, Harvest Valley | **3 / 5 / 8** Sunlight Medals (10/20/30) | Sun Seal | Soul of a Great Hero / Great Lightning Spear / Sunlight Spear |
| Blue Sentinels | Targray, after Ornstein, Token of Fidelity | **1 / 2 / 3** (50/150/500) | Guardian's Seal, Blue Knight's Halberd | Spirit Tree Shield / Wrath of the Gods / Bountiful Sunlight, set |
| Brotherhood of Blood | Gren, after the Chariot, Token of Spite | **1 / 2 / 3** (50/150/500) | Crest of Blood, Crescent Sickle | Curved Twinblade / Possessed Armor Greatbow / Ring of Thorns+1, set |
| Bell Keepers | Marionette, either belfry | **3 / 5 / 8** (10/30/100) | Seal | Two Spices, five each / **Hidden Weapon** / set+5 |
| Rat King | Rat King, after a rat arena boss | **3 / 5 / 8** Rat Tails (10/20/35) | Crest of the Rat | Titanite Shard x10 / Twinkling Titanite x3 / Petrified Something x5 |
| Dragon Remnants | Petrified Egg to Magerold | **1 / 3 / 5** Dragon Scales (10/20/30) | Dragon Eye, seal | Dragon Head Stone / Torso Stone / Black Dragon Greatsword |
| Company of Champions | Victor's Stone, Majula | **3 / 5 / 10** Awestones (10/25/50) | Tablet | Darknight Stone / Vanquisher's Seal / Titanite Slab |
| Pilgrims of Dark | Grandahl, three places | 1 / 2 / 3 (same) | Abyss Seal, Dark Mask | Dark Sword, Armor, Ring of Humanity / Dark Javelin, Gauntlets, Leggings / **Climax**, ten Human Effigies |

### Ranking offline

| Covenant | Offline way (DATA) | Verdict |
|---|---|---|
| Heirs of the Sun | Five medals in a Majula metal chest [10045030], three on a Heide corpse [10316110, returns with an Ascetic at The Blue Cathedral]. Falconers 5%: ten in Tseldora, four in Shaded Woods | **Top rank from eight fixed medals** |
| Dragon Remnants | Aldia's Keep 1 [60050000], Shulva corpse 3 [50356540], Ancient Dragon 1 if killed. NG+: Guardian Drake, Sinh | Rank 2 from four fixed scales; rank 3 by killing the dragon or in NG+ |
| Rat King | Crypt Apostle 1 per win, rats 2% (15 in Grave of Saints) | Rank 1 to 3 by Ascetics or a short farm |
| Pilgrims | Three Dark Chasm stages, Darklurker | Fully offline |
| Way of Blue | Five NPC invaders. **Join early**: they are finite per cycle | Easy |
| Bell Keepers | Mad Warrior in Belfry Sol, members only. Five for Hidden Weapon, eight for the set | Short farm |
| Champions | Awestones: Vengarl's friendly head 1 (never used); two Heide enemies and four Dragon Aerie Drakekeepers at 1%. Invaders may give more (WEB) | Slow |
| Blue Sentinels, Brotherhood | **None found.** The scripts only credit online duels and invasions | Join only |

- No spell needs the last two covenants, and all but one of their items lie elsewhere: Spirit Tree Shield (Heide metal chest), Curved Twinblade (Bastille metal chest), Possessed Armor Greatbow (Brume Tower corpse), Targray's and Gren's sets (kill drops or shops).
- Vanquisher's Seal has one source: Champions rank 2, five Awestones.
- Fixed tokens. Fidelity: Moonlight Princess, a Copse corpse [10236150], three Heide phantoms. Spite: Executioner's Chariot.
- Champions still blocks every summon.

### Where the special spells are

| Spell | Source (DATA) |
|---|---|
| Unleash Magic, Forbidden Sun | Navlaan only |
| Hidden Weapon | Bell Keepers rank 2 only |
| Climax | Pilgrims rank 3 only |
| Soothing Sunlight | Straid, Soul of Velstadt and 18,000 |
| Wrath of the Gods | Gutter corpse [10256390]; Cromwell 8,200 |
| Bountiful Sunlight | Straid, Lord of Light's soul and 11,000 |
| Great Chaos Fireball, Chaos Storm | Straid, Izalith's soul and 8,400 or 7,200 |
| Sunlight Spear | Majula metal chest [10045030]; Undead Crypt chest; Straid after Velstadt; Heirs rank 3 |
| Hush | Memory corpse [20106030] |
| Great Magic Weapon | Gutter corpse, Navlaan, Targray |
| Resonant Soul; Great Resonant Soul | Bastille corpse, Grandahl, Felkin; Brume corpse, Felkin |

- The Old souls (Izalith, Lord of Light, Gravelord, Scaleless) still need NG+ **or an Ascetic** at the great boss. Izalith's soul is needed twice, for two spells.
- Other spells sold only for a boss soul are in the Straid row below. Each needs its own soul.

## Shops

Boss-soul trades at Ornifex and Straid **no longer need the boss beaten this cycle**. Only the changes that matter to a route are listed; prices in souls.

| Merchant | Stock and unlocks in the mod (DATA) |
|---|---|
| **Melentia** | Lifegem 25, **unlimited after Velstadt**. Radiant Lifegem after Lost Sinner. Fragrant Branch 7,500, one. Dragonslayer set after Ornstein. Starter spells of each school |
| **Lenigrast** | Titanite Shard unlimited after the Fallen Giant |
| **Chloanne** | Shard and Large Shard unlimited at once. Twinkling Titanite and Petrified Dragon Bone unlimited after Looking Glass Knight. **Chunk unlimited after the Shrine of Winter.** One Slab, 10,000. Elemental stones after Old Iron King; Darknight, Raw, Magic, Old Mundane and Palestone after the castle Dragonriders |
| **McDuff** | Shard ten, unlimited after Lost Sinner with ten Large. Weapons unlimited |
| **Gavlan** | Extra gear once settled in Pharros; Flexile set after Flexile Sentry; five Chunks at Pharros. No Ring of Giants |
| **Maughlin** | More sets by souls spent. Smelter set after **Aged** Smelter Demon, Sol Prince set after Old Prince of Alken. **Moon Butterfly set not sold** |
| **Carhillion, Licia** | One each, unlimited after the Shrine of Winter. Soul Beam after Lost Sinner. Lightning Sword 7,000 |
| **Rosabeth** | Great Fireball, Great Combustion, Flash Sweat, Warmth; Fire Whip and Firestorm after the Shrine |
| **Straid** | Soul trades: Heavy Homing Soul Arrow, Soul Shower, Dark Burst, Lifedrain Patch, Floating Chaos, Blinding Bolt, White Crystal Breath, Outcry, Yearning Echoes, Frigid Storm, Bursting Fireball, Darkdrift. For souls: Seething Flame 10,000, Soul Vessel 6,000; Guiding Moonlight after Looking Glass Knight; Sunlight Blade after Velstadt; one Ascetic after the Shrine |
| **Navlaan** | Crystal Soul Spear 15,000, Darkstorm, Dark Clutch Ring, Soul Vessel. **One Ascetic** (was ten) |
| **Magerold** | Pursuer set after the Pursuer; both Dragonrider sets after the castle pair, no Ascetic needed; Raime's after Fume Knight; Alonne's after Sir Alonne |
| **Felkin, Grandahl** | Hexes. Grandahl's Human Effigies unlimited after Darklurker |
| **Cromwell** | Wrath of the Gods, Magic Barrier; three Great Lightning Spears at intensity 2 |
| **Targray, Gren** | Cracked Eye Orbs from the start. Scythe of Nahr Alma after Skeleton Lords |
| **Wellager** | Estus Flask Shard 5,000; Silverblack gear after Velstadt; Ruin set after Shulva's Ruin Sentinels. **No NG++ stock** |
| **Ornifex** | Tower Shield after the Tseldora warlocks; Petrified Something x5. King's Shield, Moonlight Greatsword and some others are no longer trades |
| **Shalquoir** | Silvercat Ring 6,700, Flying Feline Boots, Fragrant Branch 7,500. **No Ring of Whispers**: it's on a Shaded Woods corpse [10326060] |

- A killed merchant's own goods still go to Melentia, but Benhart, Cale, Pate and Tark lines are gone.

## Phantoms and invaders

Names were changed in the text files and many figures were swapped, so base-game invader lists don't apply. "Summon" and "invader" follow the script type (INFERRED). Unlisted drops: none worth having.

| Name (was) | Where (nearest bonfire) | Kind | Drops |
|---|---|---|---|
| **Siegbert the Brave** (Masterless Glencour) | Cardinal Tower; Servants' Quarters; Heide x2; Drangleic Castle x2; Eleum Loyce; a still copy in Majula | Summon | None |
| **Darkwraith** (Forlorn) | Undead Hunting Grounds; Central Gutter; Shaded Ruins; Castle; Undead Ditch | Invader, random | Castle and Crypt ones: Dragon Charm 25%. Each win still unlocks a piece of Forlorn gear at Straid |
| **Flameheart Ray** (Stewart the Explorer) | Undead Hunting Grounds; probably the figure in Dragon Shrine | Summon; invader | Dragon Shrine one: Puzzling Stone Sword 0.1% |
| **Honorable Patches** (Maldron, Lorrie) | Belfry Sol; Shulva, Priestess' Chamber; Brume Foyer | Invader | None |
| Same name | Tseldora; Iron Passage; Eleum, Outskirt Ruins | Summon | None |
| Raven Knight Raime (Schmidt) | Undead Ditch; Alonne's Quarters | Summon | None |
| Biorr of the Twin Fangs (Baldyr) | Dragon Shrine; Brume Tower x3 | Summon | None |
| Zullie the Witch (Bellclaire) | Servants' Quarters; Iron Keep; Amana | Summon | None |
| Alva the Wayfarer (Aidel) | Bastille; Iron Keep; Gutter; Amana; Shulva | Summon | None |
| Abbess the Punisher (Feeva), Yuria the Witch | Tseldora, Shulva x2; Castle, Eleum x2 | Summon | None |
| Bradley of Astora (Bradley) | Wharf; Earthen Peak; Shaded Ruins; throne; Eleum | Summon | None |
| Velstadt the Royal Aegis (Dan) | Shulva; Eleum | Summon; enemy | Eleum: Twin Dragon Greatshield 3% |
| Vorgel the Executioner | Upper Ramparts | Invader | None |
| Guthry the Assassin | Tseldora; Castle at intensity 2 | Invader | Avelyn 5% |
| Man of the Great Swamp (Kindalur) | Shrine of Amana | Invader | Pyromancies, 3 to 10% |
| Rhoy the Explorer | Hidden Chamber; Grave of Saints | Invader | Aurous gear 3% |
| The False Xanthous King, Black Veiled Seducer | Hidden Chamber; Central Gutter, Eleum | Invader | Seducer in the Gutter: Black Witch clothes |
| Sadistic Sharron, Warmage Dennis | Iron Keep, together | Invader | Tiara 5%; Clear Bluestone Ring+1 1% |
| Atomare Faust | Dragon Aerie | Invader | None |
| **Dragonfang Villard** | Dragon Shrine | Invader | **Black Dragon Greatsword 100%** |
| Same name | Heide, The Blue Cathedral | Enemy, one place | Petrified Dragon Bone, Watchdragon Parma |
| Monastery phantoms | Heide x8 | Enemy | Monastery gear 20% a piece |
| Removed | Luet, O'Harrah (except Eleum), Oliver, Victor and Gully; the NG+ kit phantoms in the Forest; the old Dark Chasm phantoms | | |

- Aslatiel (Aldia's Keep), Roenna (Copse), Melinda, Unholy Cleric (Castle, Crypt), Wandering Jester (Shulva) and Quicksword Rachel (Brume) still invade.
- Enough named invaders exist for Way of Blue's five in one cycle.

## Bonfire Ascetics

- Still permanent per bonfire. Metal chests stay empty. Unchanged, checked for placement data.
- **Supply is steady in the Dark Chasm:** its new enemies drop one at 20%, and 50% from intensity 2. Fixed ones: Aldia's Keep, Iron Keep, Gutter, Dragon Aerie, Amana, Castle, Shulva, Brume x2, Eleum. More from Wellager, Saulden, Straid, Navlaan and Aldia.
- **Fallen Fortress Ruins (Giant Lord):** the script lets it be used only after the Ancient Dragon [100972].
- An Ascetic at The Far Fire has no gain for quests. Avoid it.

## Start: Things Betwixt, classes, gifts

- **Things Betwixt** (bonfire Dwelling Limbo). DATA pickups: Pyromancy Flame with Combustion, full Faraam set, Ring of Binding, Dagger, five Human Effigies in a wooden chest, a Fragrant Branch of Yore, Petrified Something. One big enemy drops a Soul Vessel at 100%. **Nothing here is missable**: Majula has a way back.
- Open the wooden chest by hand; don't hit it. A coffin leads to the Shrine of Amana. The way to the Cheat Room is marked by fireflies: don't take it.

| Class (was) | Level | VIG END VIT ATN STR DEX ADP INT FTH | Start gear |
|---|---|---|---|
| Warrior | 6 | 8 9 7 6 15 5 2 5 3 | Battle Axe, Faraam set |
| Knight | 7 | 10 10 10 2 11 6 2 3 6 | Broadsword, Silver Eagle Kite Shield, Vagabond Knight set |
| **Thief** (Bandit) | 3 | 4 8 11 2 5 12 4 6 4 | Rapier, Parrying Dagger, Pharros' Lockstone |
| Cleric | 5 | 8 5 5 10 10 7 2 2 10 | Morning Star, Sacred Chime, Heal, Ring of Prayer |
| Sorcerer | 8 | 5 7 4 15 5 8 3 12 2 | Staff, Dagger, Soul Dart, Clear Bluestone Ring |
| **Hunter** (Explorer) | 6 | 5 7 6 6 12 12 4 4 3 | Short Bow, Bandit's Knife, Whip |
| Swordsman | 5 | 6 10 5 5 10 12 4 3 3 | Uchigatana |
| Deprived | 1 | all 6 | Club, Ring of Binding |

- Classes start at a lower level than in the unmodded game, with five Lifegems where it gave 10 to 20. DATA.
- Gifts: Pharros' Lockstone, five Black Firebombs, Healing Wares, Southern Ritual Band, **Silvercat Ring**, Bonfire Ascetic, Everlasting Torch. One more slot reads Human Effigy in the names but its contents weren't found.
- None is the only source of its item. Silvercat Ring is also 6,700 at Shalquoir.

## Missable, with deadlines in route order

| When | Do before it | Lost otherwise |
|---|---|---|
| First visits to Majula | Join Way of Blue | Invaders for its ranks are finite per cycle |
| Fallen Giant | Pate's talks; summon him and keep him alive | Pate's Spear, Shield, Ring of Thorns+1 (an Ascetic repeat should work, INFERRED) |
| Fallen Giant | Cale's talk | House Key and Cale's Helm: he leaves the Forest. **Cale's Helm also decides Unleash Magic** |
| Flexile Sentry | Lucatiel's Wharf talk | One of her five wins |
| Lost Sinner, Iron Keep boss, the Rotten | Lucatiel's talk in Bastille, Earthen Peak, Gutter | The matching win |
| Tseldora warlocks | Benhart's Shaded Woods talk | One of his five wins |
| Tseldora duel | Both chains done; hit the loser | Den Key, Titanite Slab |
| Captive Milfanito leaves | Talk until she gives the gift | Titanite Slab |
| Lucatiel's third talk, Aldia's Keep | Three wins | Mirrah Greatsword, outfit, achievement |
| Navlaan's lever | All four requests | **Unleash Magic, Forbidden Sun** |
| **Ancient Dragon's first talk** | **Herald's Aged Feather, Dragon Aerie** | Feather, Navlaan's last two gifts |
| Killing Agdayne | King's Ring talk | Numbness, his set |
| Nashandra | Aldia's three talks, Vendrick, the dragon | Aldia and both later endings, this cycle |
| Any resident's death or hostility | Gathering of Exiles | The achievement, this cycle |
| Joining Champions | Lucatiel, Benhart, Pate | Leave the covenant to summon again |
| New Game Plus | Infusions with Dull Ember, Ladder Miniature shown to Navlaan | Redo next cycle |

- Everything here returns in the next cycle except Curious Map, which never works. Nothing is lost for the whole character.
- Wooden chests break when hit and can ruin the item. Same as the base game.

## Choices that exclude each other

- **Boss souls:** one item each. More weapons and spells hang on souls now, so expect more repeat kills. List them with `source-notes/tools/find.mjs`.
- **Pate or Creighton** at Tseldora; **Benhart or Drummond** at the Giant Lord. Same as before.
- **Ancient Dragon:** talk or kill. Both give the Kindling Rite; only killing gives a Dragon Scale. Talking first and killing later should give both (INFERRED).
- Licia alive or invaded is **no longer** a real choice: her invasion holds nothing unique.

## New Game Plus

- What carries over and what resets comes from wikis for the unmodded game (base file). Nothing in the mod's scripts changes it: quest progress, keys, branches and shortcuts reset; level, gear, spells, rings, souls, covenant ranks stay.
- **Kindling Rite, Eye of the Priestess and other moved key items:** whether each resets wasn't settled. Assume yes.
- Reasons for another cycle: missed quests, Old souls (or use Ascetics), +1 and +2 rings, NG+ boss drops. **Two full cycles look enough** for quests and spells (INFERRED); `endgame.md` decides the total.

## Web claims against the scripts

| Claim | Verdict |
|---|---|
| Curious Map is broken, seven of eight flames | **Confirmed**, cause found |
| Blue Sentinels and Brotherhood can't rank up | **Confirmed as far as data goes**: no offline credit exists. The statue objects are still placed, so "disabled" itself isn't shown |
| Their rewards were put in the world | **Confirmed** for the three weapons and all spells |
| Feather lost once the dragon is dealt with | **Confirmed for talking.** Killing it without a talk sets a different flag, so the script wouldn't remove her. Get the feather first anyway |
| Feather lost once the Giant Lord is dead (old) | **Contradicted** for this version |
| Drummond gives the Ring of Favor after the Giant Lord | **Confirmed**. That the dragon talk is also needed: **contradicted** |
| Kindling Rite by talking or killing | **Confirmed** |
| Attack the dragon first and get stuck | **No sign of it now**: the kill drops the Rite |
| Cale gives the helm with the key | **Confirmed** |
| Cale missing | **Plausible**: his move waits for enemies that were removed |
| Ascetic in Majula makes Cale vanish | **Can't show.** The old cause is gone with those enemies |
| Giant Lord Ascetic bug, talk to the dragon first | **Confirmed**: the bonfire checks the dragon's flag |
| Aldia fails to appear | **Can't show a bug.** He needs 100747, 100978 and 100972. A missed dragon or third talk explains it. Freja's soul isn't checked in the final step |
| Order of castle Dragonriders matters for Aldia | **Not in the scripts** |
| Licia asks 2,000 | **Contradicted**: 500 |
| Shalquoir sells Lenigrast's Key | **Contradicted**: not in her stock. It's on a Majula corpse [10046080] |
| Chunks after Old Iron King | **Contradicted**: after the Shrine of Winter |
| Wellager sells extra spells in NG+ | **Contradicted** |
| Hidden Weapon at Bell Keepers 2; ten Awestones | **Confirmed** |
| Crypt Apostle gives a Rat Tail | **Confirmed** |
| Decorative Heralds and Majula figures | **Confirmed** |
| Skeleton Lords' wheel skeletons don't appear | **Can't show.** The three lords are placed as before |
| Heide enemies return without end | **Not in the data**: no placement there is set to unlimited |
| Pilgrims' inventory-full bug | **Can't show** |

## Conflicts

| Point | Sources | Used |
|---|---|---|
| Cale and Gathering of Exiles | Base file: cellar needed. Script: not read by the check | Script |
| Lenigrast's Key | WEB: barrel near Copse or Shalquoir. DATA: Majula corpse | DATA |
| Lucatiel's fourth place | Base Black Gulch. DATA and WEB: the Gutter | Gutter |
| Navlaan's order of gifts | Base: Unleash Magic last. DATA: second | DATA |
| Several invader names | Name table and the enemy's own name field disagree (Dragon Shrine, Eleum) | Name field where it's set |

## Unknown

- **Does Cale walk to Majula?** Compared both games' scripts and enemy lists. The unmodded game never asks about a missing enemy, so there's nothing to compare with. Needs play.
- **Can all achievements still fire?** Scripts show only a few triggers. No script change was found that breaks any except Curious Map.
- **Does killing a decorative Herald** count as sin or as killing her? Drops read; the sin rule isn't in the scripts.
- **Does a win over Old Prince of Alken** count for Lucatiel? Script unchanged; the arena link is inferred.
- **Mad Warrior's appearance rate**, and whether invaders drop Awestones: neither found in the lots read.
- **Milibeth's trigger** for the ladle: flag 102281 is read, its setter not found. Same gap in the base file.
- **First dragon kill without a talk:** the feather effect is read from flags, not seen.
- **Whether the Kindling Rite and other moved key items reset in NG+:** the item flags for this weren't decoded.
- Not re-proved: wiki-only spots carried over from the base file, and despawn count (12 by default).
