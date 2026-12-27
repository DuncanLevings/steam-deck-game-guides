# Quests, covenants, shops and missables

Scholar of the First Sin (64-bit PC), offline solo, no mods. Written 2026-12-26. Nothing here has been checked in play.

- **DATA**: the vanilla game files (event and talk scripts, item lots, shop rows, NPC and covenant tables). Numbers in brackets are event flags or lot ids.
- **WEB (WD)**: darksouls2.wikidot.com. **WEB (FX)**: darksouls2.wiki.fextralife.com. Both cover the original game and note Scholar changes unevenly, so places are Scholar places only where said.
- **INFERRED**: my reading, not stated by a source.
- Script code was read with `source-notes/tools/esd.mjs`; extra scripts came from `source-notes/tools/more-esd.mjs`. Map names behind codes are inferred except those in the text files.

## Summary for the route

1. **Kill no friendly NPC.** Gathering of Exiles needs eleven named people alive and settled in Majula at the same time (below).
2. **Play human when talking and before boss fogs.** Summon signs need it. Only Navlaan's quest and one Amana door want hollow.
3. **Company of Champions blocks every summon**, NPCs too. Finish Lucatiel, Benhart and Pate before joining, or leave first.
4. **Three wins each for Lucatiel and Benhart**, both alive when the boss dies. Repeats of the same boss count, so a Bonfire Ascetic can rescue a short count.
5. **Lucatiel's third talk at Aldia's Keep is the hard deadline.** With fewer than three wins she leaves for good that cycle.
6. **Three covenant spells need a third playthrough offline**: Wrath of the Gods, Bountiful Sunlight, Great Chaos Fireball (Wellager, NG++).
7. **Hidden Weapon has one source in the data**, Bell Keepers rank 2 (30 kills). The offline way is Mad Warrior in Belfry Sol.
8. **Sunlight Spear also has one source**, Heirs of the Sun rank 3 (30 Sunlight Medals at about 1% a drop). Start collecting early.
9. **Three spells hang on two quests.** Forbidden Sun and Unleash Magic come only from Navlaan's requests; Soothing Sunlight only from invading Licia. DATA: no other lot or shop row holds them.

## Questlines

Common rules:

- An NPC turns hostile at the third hit; earlier hits only draw a warning. DATA talk scripts. Hostility can be cleared by absolution, see Cromwell.
- A dead NPC leaves a grave after a delay and trades as a ghost for souls each time. DATA NpcInfoParam; prices in "Ghost prices". Ghosts sell and serve but don't continue quests or give the personal gift in most scripts.
- Bonfire Ascetics don't bring NPCs back (WEB FX). The next cycle does.

### Lucatiel of Mirrah

1. No-man's Wharf: building on the left after the first stairs. Finish her talk. WEB (WD) for places.
2. Lost Bastille: tower upward from McDuff's side, near The Tower Apart. The second place gives a Human Effigy. DATA [1752010].
3. Earthen Peak: lower route by the poison, before Covetous Demon. The third place gives Ring of Steel Protection+1. DATA [1752020].
4. Black Gulch: hidden ledge near the first bonfire; bring a torch.
5. Aldia's Keep, Foregarden bonfire. She appears only if the talk was **finished at all four** earlier places. DATA [102490-102494].
6. Three talks there. On the third, with three wins, she gives Mirrah Greatsword and her whole outfit (achievement). DATA [1752000].

| Fight that counts (DATA) | Needs finished talk at | Sign (WEB WD) |
|---|---|---|
| Flexile Sentry | Wharf | Dock by the ship |
| Lost Sinner | Bastille | Bottom of the lift |
| Smelter Demon | Earthen Peak | At the fog |
| The Rotten | Black Gulch | By the hidden second bonfire |
| Burnt Ivory King | Wharf | Not located |

- **Three wins, she must be alive at the boss's death.** Repeats count. DATA: the count runs only while her phantom exists.
- Old Iron King doesn't count. DATA.
- A talk started but not finished in one place hides her in the others until it's finished. DATA.
- Fails: third talk at Aldia's Keep with fewer than three wins (DATA [102489]); killing her.
- If killed: drops the mask; Melentia then sells the greatsword and outfit. DATA shop rows. The achievement is lost for the cycle (INFERRED).
- Deadline: count three before talking to her at Aldia's Keep.
- **Conflict:** FX lists four fights. DATA has five, with Burnt Ivory King. DATA wins.

### Benhart of Jugo

1. Free Rosabeth first: his talk doesn't progress otherwise. DATA [102640].
2. Shaded Woods entrance path, behind Rosabeth. Finish the talk.
3. Drangleic Castle, by Central Castle Drangleic bonfire. Finish two to three talks.
4. Forest of Fallen Giants, past the Pursuer arena.
5. Memory of Orro, by the first stairs. He stays here.

He's at the next place only after the last one is finished, and never goes back. DATA.

| Fight that counts (DATA) | Sign unlocked by | Sign (WEB WD) |
|---|---|---|
| Prowling Magus and Congregation | Shaded Woods talk | Tent at Royal Army Campsite |
| Looking Glass Knight | Castle talk | At the fog |
| Giant Lord | Orro talk | Bottom of the stairs, Memory of Jeigh |
| Nashandra | Alive and not hostile only | Throne fog |
| Elana, the Squalid Queen | Shaded Woods talk | Dragon's Rest |

- **Three wins, alive at the boss's death.** Repeats count. DATA.
- Throne Watcher and Defender, and Aldia, **don't count**. DATA, and FX agrees on the first pair. After Watcher and Defender, leave and come back so he can be summoned fresh for Nashandra (WEB WD).
- Reward: Bluemoon Greatsword, Benhart's Parma, full set, from talking to him wherever he stands. DATA [1743000]. This is the Moonlight Greatsword achievement (WEB FX).
- Fails: he dies as an NPC or turns hostile. A phantom death only loses that fight.
- Summoning Drummond for Giant Lord blocks Benhart there, and the other way round. DATA agrees with WD.
- Easy order: Congregation, Looking Glass Knight, Giant Lord. Nashandra is the spare.

### Mild-mannered Pate and Creighton the Wanderer

1. **Pate**, Forest of Fallen Giants, by the trap gate. Talk, go through the gate and clear it, talk again: White Sign Soapstone. DATA [1744020, 102443].
2. This opens his sign for the Last Giant and lets him go to Earthen Peak. DATA [102442, 102450].
3. **Win the Last Giant fight once with him alive.** His next talk, at Earthen Peak (a Forest talk may work but is unproven), gives Pate's Spear, Shield, full set and Ring of Thorns. DATA [1744010, 102452].
4. **Creighton**, Huntsman's Copse, in a cell. Free him and finish three talks. DATA [102405].
5. Creighton appears in the Shaded Ruins only after step 4. Finish three talks. DATA [102406].
6. Pate at Earthen Peak: open the shortcut door by him, then finish two talks. DATA [102451].
7. Brightstone Cove Tseldora: the two fight, but **only if both 102406 and 102451 are set** and neither is hostile or dead. DATA.
8. Help one. You must land hits on the loser, about two (INFERRED), or the survivor gives nothing. DATA.

| Side with | You get (DATA) |
|---|---|
| Creighton | Tseldora Den Key, then his full set and mask on the next talk |
| Pate | Tseldora Den Key. His kit comes only from the Last Giant win |

- **Best of both:** get Pate's kit through step 3, then side with Creighton.
- Den: 10 Rusted Coins in a trapped chest and Engraved Gauntlets (WEB WD).
- If Pate died earlier and Creighton's line is done, Creighton waits alone and asks for the Ring of Thorns. Showing it gives the key; the ring isn't taken (WEB WD). Refusing makes him hostile.
- Fails: Pate dead before the Last Giant win; either chain left unfinished (no fight, no key).
- Deadline for the kit: before beating the Last Giant. The sign flag stays set, so an Ascetic repeat should work (INFERRED).

### Cartographer Cale

1. Forest of Fallen Giants. Finish the talk: House Key. DATA [1751000, 102460].
2. Beat the Last Giant. He can then move to the Majula mansion basement.
3. He moves only when the basement skeletons for **that bonfire's intensity** are dead: 1 at intensity 1, 2 at 2, up to 8 at 8. DATA event 111266. This explains reports of him vanishing in NG+ or after an Ascetic at The Far Fire.
4. Light **all eight flames** on the basement map, then talk (achievement), then talk again for Cale's Helm, armour and shoes. DATA [105528, 1751010].

- Eight events (WEB): Last Giant, Lost Sinner, Old Iron King, Rotten, Freja, King's Ring, Ashen Mist Heart, Throne Watcher and Defender.
- Cale's Helm feeds Navlaan's second request.
- He's needed alive in Majula for Gathering of Exiles.

### Rosabeth of Melfia

1. Petrified at the Shaded Woods road. Use a Fragrant Branch of Yore. She blocks the switch, so this is compulsory in practice.
2. Finish the talk; she moves to Majula.
3. Give her **any clothing** when asked (achievement). DATA counters 240-243 cover four armour slots, and any one is enough [102652].
4. Leave and return: she settles [102650] and sells pyromancies and upgrades the flame.

- She gives a Prism Stone on the road. DATA [1763000].
- Fails: killing her. No time limit found.
- Donated clothes are gone for good (INFERRED); give a spare.

### Head of Vengarl

1. Misty part of Shaded Woods. Finish five talks. DATA.
2. Kill his body, in the Shaded Ruins [102010]. The shop gains Red Rust Sword, Scimitar and Shield. DATA.
3. Keep talking until he gives Vengarl's Helm (achievement). DATA [1307000]. The helm needs the third talk of the second set, **not** the body kill.

- With the body beaten he can be summoned for the Throne, Ancient Dragon and Frigid Outskirts (WEB WD).
- No deadline found. Fails: killing the head.

### Captain Drummond

1. Memory of Vammar, needs Ashen Mist Heart. Finish five talks (about two visits because of the time limit, INFERRED).
2. Beat Giant Lord in Memory of Jeigh. He may be summoned (excludes Benhart there).
3. Return to Vammar and talk: Drangleic Helm (achievement). DATA [1724000], which checks Giant Lord [100972], the five talks and that he's alive.

### Steady Hand McDuff

1. Lost Bastille, McDuff's Workshop. Reach him with the Bastille Key or by blasting the wall with a barrel (WEB WD).
2. Give him the **Dull Ember**. In Scholar it's a Lost Bastille pickup, by The Tower Apart bonfire. DATA: the only lot is 10165260, in the Bastille's map range; WD agrees.
3. Light the brazier in his room; he moves to the anvil. DATA [102690].
4. Spend **14,000 souls on his services** (reinforce, repair, infuse), not on shop items. Then talk: Titanite Slab and Smith for Life. DATA threshold and lot 1764300.

- **Conflicts:** FX says Iron Keep and 12,000 souls. Both are wrong for Scholar by DATA.
- His weapon stock is one each. It becomes unlimited when his bonfire reaches intensity 2. DATA [102682].
- Dull Ember is lost in NG+ and must be found again (WEB FX). Finish infusions before crossing.

### Blacksmith Lenigrast

1. Majula. Buy his key from Melentia, 1,000 souls.
2. Spend **8,000 souls on services**, talk: Blacksmith's Hammer. DATA [1764000].

- No deadline found. Needed alive for Gathering of Exiles.

### Merchant Hag Melentia

1. Cardinal Tower bonfire. Finish four talks **and** beat the Last Giant: she moves to Majula. DATA [102521 and 100971].
2. Spend **10,000 souls**: Covetous Silver Serpent Ring+1. DATA [1754000]. It works in either place.

### Lonesome Gavlan

1. No-man's Wharf, room by the movable portcullis (Scholar place, WD). Talk or trade.
2. Harvest Valley, small room by Poison Pool bonfire. Appears after step 1. Visit him here too.
3. Doors of Pharros, above Gyrm's Respite. He stays here and his stock becomes unlimited. DATA [102340, 102343, 102349].
4. Spend **15,000 souls** in all: Gyrm Greataxe. DATA [1726000].

- **Conflict:** the wikis say 16,000. DATA says 15,000.
- Ring of Giants: one at each place, at 100%, 120% and 140% of base price. DATA.

### Weaponsmith Ornifex

1. Shaded Ruins. Take the Fang Key from the petrified lion warrior near Shaded Ruins bonfire (needs a branch).
2. Open her cell and finish the talk [102841]. She moves to Lower Brightstone Cove. DATA.
3. **Her first boss-soul trade is free.** DATA shop rows at price 0. Use it on the dearest weapon.

- Each boss trade also needs that boss beaten this cycle, or NG+. DATA.
- After Nashandra she sells unlimited Green Blossom and Twilight Herb. DATA.

### Straid of Olaphis

1. Lost Bastille tower near Sinners' Rise. Use a Fragrant Branch. DATA [102742].
2. Trade boss souls. After **four trades**: Black Hood, Robes, Gloves and Boots. DATA [1768000], counter 223.

- Int 3 to talk. DATA.
- Trades have the same boss-beaten rule as Ornifex. Great Lightning Spear and Sunlight Blade after Velstadt; Forlorn gear by Forlorn invader kills [102750-102755]. DATA.

### Stone Trader Chloanne

1. Harvest Valley, by Poison Pool bonfire. Finish four talks; she moves to Majula. DATA [102625].
2. Spend **20,000 souls**: Twinkling Titanite. DATA [1762000].

### Carhillion of the Fold

1. No-man's Wharf, middle dock. Needs **Int 8** to be served. DATA. Base stat per WD.
2. Finish the qualifying talk [204800] and beat Flexile Sentry. He moves to Majula. DATA [102721, 102722].
3. Int 30 and talk: Northern Ritual Band+1. DATA [1766000].

- A strength build must still reach Int 8 for Gathering of Exiles. Soul Vessels allow a temporary respec.
- WD lists a summon for Fume Knight; DATA agrees that it needs him settled in Majula and alive.

### Licia of Lindeldt

1. Heide's Tower, past Dragonrider. Finish the four talks [102765]. She moves to the Majula rotunda. DATA.
2. Pay 2,000 souls: she turns the rotunda to Huntsman's Copse. Required for the route.
3. Faith 30 and talk: Idol's Chime and full Saint's set. DATA [1769000].
4. Invasion, **needed for the miracle achievement**: a Crushed Eye Orb lets you invade her. DATA sets the state once **three of the four** great-soul bosses (Lost Sinner, Old Iron King, Rotten, Freja) are dead [102761]. WD says all four.
5. Winning it gives **Soothing Sunlight, found nowhere else**, and the Rotunda Lockstone. DATA [60006000]. It counts as sin (WEB WD) and kills her.

- **Order:** finish Gathering of Exiles, buy every miracle and take the Faith 30 gift first. Then invade.
- Fails: making her hostile in Heide's Tower and dying before she does can remove her and shut the Copse path for the cycle (WEB WD).
- The Crushed Eye Orb disappears on entering NG+.
- **Conflict:** WD also says beating Flexile Sentry alone moves her. DATA only shows the finished talk.

### Felkin the Outcast

- Huntsman's Copse, before Undead Refuge bonfire. Needs **Int 8 and Faith 8**, base stats. DATA; base per WD.
- **Int 20 and Faith 20** and talk: Sunset Staff and Hexer's set. DATA [1770000].
- Sells Resonant Soul and Great Resonant Soul, so only Climax needs the Pilgrims. DATA.
- The Sunset Staff feeds Navlaan's third request. A Soul Vessel respec is enough, and trade access stays afterwards (WEB WD).

### Royal Sorcerer Navlaan

Aldia's Keep, in the cell. Talk **while hollow**; the human talk leads to refusal. **Don't pull the lever.** He only checks that you hold the item and takes nothing (WEB WD). DATA:

| Request | Item checked | Gives |
|---|---|---|
| 1 | Ladder Miniature (Gilligan) | Dispelling Ring |
| 2 | Cale's Helm | Simpleton's Spice |
| 3 | Sunset Staff | Forbidden Sun |
| 4 | Aged Feather | Unleash Magic |
| After 4 | Talk again | Chaos set |

- **No killing is needed.** Some guides treat these as murder requests.
- Ladder Miniature costs 7,999. Gilligan sells it 20% off while still at Earthen Peak. DATA. It's lost on entering NG+.
- **Forbidden Sun and Unleash Magic have no other source** in any lot or shop row (DATA), so this quest is needed for the pyromancy and sorcery achievements.
- Fails: the lever [102810]. He then invades in several areas and the requests end.
- Sells Great Magic Weapon and 10 Bonfire Ascetics. DATA.

### Laddersmith Gilligan

1. Earthen Peak balcony. Beating Mytha moves him to Majula; no talk needed. DATA.
2. In Majula buy the ladder for the pit: 500, 3,500 or 12,000 souls.
3. Buy the **12,000 ladder** and talk again: Melu Scimitar and Garrulous Miser. DATA [102174, 1704000].

- Buy the Miniature before Mytha if you want the discount.

### Magerold of Lanafir

- Iron Keep, by Threshold Bridge. **Spend 10,000 souls**: Covetous Gold Serpent Ring+1. DATA [1772000].
- Show the Petrified Egg to join the Dragon Remnants.
- Dragonrider set for sale after the Twin Dragonriders are beaten **and** Threshold Bridge is at intensity 2. DATA [102822]. Raime's set after Fume Knight, Alonne's after Sir Alonne.

### Cromwell the Pardoner

- Brightstone Cove Tseldora chapel attic.
- **Faith 35** and talk: Ring of Resistance. DATA [1784000].
- Absolves sin and calms hostile NPCs, at 1,000 souls times your level (WEB WD).
- Spell stock is unlimited once Royal Army Campsite is at intensity 2. DATA [102404].

### Maughlin the Armourer

1. Majula. Spend **1,000 souls**: he opens Royal Soldier and Elite Knight gear. **15,000**: Alva set. DATA.
2. After the last stage, talk while holding **exactly 0 souls**: Aurous set. DATA [1761000]. Spend or bank souls first.

- Boss armour joins his stock after Smelter Demon, Looking Glass Knight, Lost Sinner, Velstadt, the Throne pair and the Ivory King. DATA.
- Moon Butterfly set by The Far Fire intensity: wings, cuffs and skirt at 2, hat at 3. DATA. An Ascetic there works, but raises Cale's skeleton count.

### Crestfallen Saulden

- **100 deaths** and talk: Ring of Steel Protection. DATA [1741000], WEB (FX).
- **Soul Vessel** once **nine of the eleven** Majula residents are in place. DATA [1741010], counter 58. FX says four new arrivals; nine includes the ones there from the start.
- FX: he may not offer it while you're in Way of Blue. Leave, talk, rejoin.

### Grave Warden Agdayne

- Undead Crypt. **Put out every light** near him: torch or Cast Light turns the crypt hostile. DATA watches for light around him [103510].
- With the **King's Ring** in hand, talk: Darkdrift and his robe set. DATA [1506000].
- Fails: killing him before the ring. Melentia then sells Darkdrift. DATA.

### Vendrick and the Memory of the King

- Vendrick doesn't attack until struck. Souls of a Giant carried cut his defence: about 32 times normal with none, halved by each, normal at five (WEB WD).
- Reward is his soul only. DATA defeat flag 100978.
- Memory of the King needs Ashen Mist Heart and the Crown of the Sunken King (WEB WD). The blessing needs the crowns; see `stages.md`.

### Aldia, Scholar of the First Sin

1. First talk at one of the four great-soul bonfires. Finish it. DATA [100740].
2. Undead Crypt. DATA [100745, needs step 1].
3. Dragon Shrine. DATA [100747, needs step 2].
4. **Beat Vendrick** [100978].
5. Beat Nashandra: Aldia follows only if both 100747 and 100978 are set. DATA.

- **Deadline: all of this before Nashandra.** Missing any step skips him for the cycle.
- WD: he comes at the last great-soul bonfire you light, or Black Gulch if all are already lit. If he doesn't show, revisit all four.
- Two endings after him, chosen at the throne.

### Emerald Herald

1. Majula: levelling and the Estus Flask. DATA [1700000]. Finish her talk at the start.
2. She also appears at Drangleic Castle, Undead Crypt and Dragon Aerie. DATA [102086, 102087, 102088].
3. Dragon Aerie: talk for the **Aged Feather**. DATA [1701000]. Don't pass her; Navlaan needs it too.

- If killed, levelling costs 2,500 souls at her grave each time and Gathering of Exiles is lost.

### Manscorpion Tark

Needs the Ring of Whispers (Shalquoir). Shaded Ruins, pit past the lion warriors.

1. Finish seven talks: he can be summoned against Najka (WEB WD for the sign). DATA [102980].
2. After Najka: Fragrant Branch of Yore. DATA [1502000].
3. After Freja, but only if step 2 was taken: Black Scorpion Stinger and Second Dragon Ring. DATA [1502010].

- If dead, Melentia sells the Stinger. DATA.

### Milfanito

- First singer, Shrine of Amana: finish five talks for Smooth & Silky Stone. After Demon of Song: Divine Blessing. After the captive is freed: another Divine Blessing. DATA.
- Altar singer: Petrified Something after her talks; Divine Blessing after the Demon; Fire Seed after the captive. DATA. WD lists a Smooth & Silky Stone; DATA wins.
- Captive, Drangleic Castle tower: Key to the Embedded. **Talk until she gives the Ring of the Dead before she leaves.** DATA [1760200].

### Darkdiver Grandahl

- Three places, any order: Black Gulch (Forgotten Key), Shaded Ruins floor hole, Under Castle Drangleic. He's at the later talks only after the earlier are done. DATA.
- The third talk opens the Pilgrims of Dark. After Darklurker: Dragon Chime. DATA [1725000].
- Killing him ends the covenant for the cycle. Climax would then be lost for that cycle.

### Small ones

| NPC | What | Source |
|---|---|---|
| Milibeth, Things Betwixt | Handmaid's Ladle after her talk stage [102281]; trigger not traced | DATA |
| Strowen (Fire Keepers) | Six Human Effigies once you hold the King's Ring | DATA |
| Chancellor Wellager | Royal Dirk, Espada Ropera, Llewellyn armour, gloves, shoes after **Giant Lord** | DATA. FX's Throne pair condition is older |
| Titchy Gren | Scythe of Nahr Alma, Hood, Robes at Brotherhood rank 3 | DATA |
| Targray | His set at Blue Sentinels rank 3 | DATA |
| Ancient Dragon | Ashen Mist Heart from talking. Don't attack first | DATA [1787000] |
| Alsanna | Loyce armour in stages; Soul of Alsanna and Silent Oracle at the end | DATA |
| Sweet Shalquoir | Never killable. Flying Feline Boots after **both** rat bosses | DATA |
| Dyna and Tillo | Trade smooth stones, no quest | WEB |

### Ghost prices (DATA)

| Souls | NPC |
|---|---|
| 500-1,500 | Saulden 500; Griant, Morrel, Milibeth 1,000; Drummond 1,500 |
| 2,000-2,500 | Pate, Lenigrast 2,000; Tark, Creighton, Chloanne, Emerald Herald 2,500 |
| 3,000-4,500 | Vengarl, Agdayne, Benhart 3,000; Gavlan, Cale, Lucatiel, Maughlin, McDuff, Carhillion 3,500; Melentia, Rosabeth 4,000; Bell Keeper 4,500 |
| 5,500-9,000 | Grandahl 5,500; Gren, Targray 6,000; Licia, Cromwell 7,000; Felkin 7,500; Magerold 8,500; Navlaan 9,000 |
| 11,000+ | Ornifex 11,000; Gilligan 13,000; Straid 14,000; Strowen 15,000 |

## Gathering of Exiles

DATA event 120101 checks all of these together: **alive, not hostile where marked, and settled**.

| Resident | Needs |
|---|---|
| Emerald Herald, Saulden, Maughlin, Lenigrast | Alive |
| Cale | House Key talk, Last Giant, basement skeletons |
| Melentia | Four talks, Last Giant |
| Gilligan | Mytha beaten |
| Chloanne | Four talks in Harvest Valley |
| Rosabeth | Freed, given clothes, left and returned |
| Carhillion | Int 8 talk, Flexile Sentry |
| Licia | Four talks in Heide's Tower |

- One dead or hostile resident blocks it for the cycle. Absolution should fix hostile ones (INFERRED).
- Be in Majula when the last one arrives. FX's list of seven is the movers only.

## Covenants

**Nine join achievements** (WEB FX), plus Selfless Giver for maximum rank in any one. Joining all nine is possible in one cycle.

- Leaving: at Shalquoir. Ranks are kept and it isn't a sin (WEB WD). Joining a new one replaces the old.
- Rank thresholds and rewards below are DATA (VowParam and lots) and match the wikis.

| Covenant | Join | Ranks | Rewards 1 / 2 / 3 |
|---|---|---|---|
| Way of Blue | Saulden, Majula | 1 / 5 / 10 invaders | Bloodbite Ring / Hush / Blue Tearstone Ring |
| Heirs of the Sun | Altar, Harvest Valley | 10 / 20 / 30 Sunlight Medals | Sunlight Parma / Sun Sword / Sunlight Spear |
| Blue Sentinels | Targray after Old Dragonslayer, Token of Fidelity | 50 / 150 / 500 | Spirit Tree Shield / Wrath of the Gods / Bountiful Sunlight and set |
| Brotherhood of Blood | Gren after Executioner's Chariot, Token of Spite | 50 / 150 / 500 | Curved Twinblade / Crescent Sickle / Great Chaos Fireball and set |
| Bell Keepers | Marionette in Belfry Luna or Sol | 10 / 30 / 100, and ring both bells for rank 3 (FX) | Titanite Slab / Hidden Weapon / Bell Keeper set |
| Rat King | Rat King after Vanguard or Authority | 10 / 20 / 35 Rat Tails | 10 Small Smooth & Silky Stones / 10 Smooth & Silky Stones / Slumbering Dragoncrest Ring |
| Dragon Remnants | Petrified Egg to Magerold | 10 / 20 / 30 Dragon Scales | Dragon Head Stone / Dragon Torso Stone / Black Dragon Greatsword |
| Company of Champions | Victor's Stone, Majula | 10 / 25 / 50 Awestones | Great Magic Weapon / First Dragon Ring / Vanquisher's Seal |
| Pilgrims of Dark | Grandahl, all three places | 1 / 2 / 3 stages | Resonant Soul / Great Resonant Soul / Climax and Xanthous set |

Fixed offline tokens (DATA):

- Token of Fidelity: Huntsman's Copse [10236150]. Token of Spite: Grave of Saints [10345010]. Each is enough to join; Gren doesn't take his (WEB FX).
- Dragon Scale: Aldia's Keep [10156150]. The two rat bosses drop one Rat Tail each.

### Offline ranking

| Covenant | Offline way | Verdict |
|---|---|---|
| Way of Blue | Ten NPC invaders that show an invasion notice (WEB FX) | Easy. **Join first and stay in early**; invaders are limited per cycle |
| Pilgrims | Three Dark Chasm stages, then Darklurker. First entry free, then a Human Effigy each | Fully offline. Safest Selfless Giver |
| Heirs of the Sun | Medals from Falconers and Banedigger-type hollows, about 1% each (DATA lots) | Slow, but needed for Sunlight Spear |
| Bell Keepers | Mad Warrior, Belfry Sol: member only, about 20% spawn (WEB FX) | Slow. 30 kills for Hidden Weapon, 100 for the set |
| Rat King | Rats in Grave of Saints and Doors of Pharros drop tails at about 1% (DATA). Those rats respawn without limit | Slow, no achievement need |
| Dragon Remnants | Dragon Shrine knights about 1%; Villard 10%. DATA. Also some Shulva enemies | Slow, limited by despawning |
| Company of Champions | Awestones from Roaming Souls in Shaded Woods, Doors of Pharros enemies, invaders (WEB) | Reasonable |
| Blue Sentinels, Brotherhood | **No offline way found.** Ranks come from duels and invasions with players | Skip the ranks |

- Falconers are in Shaded Woods and Tseldora in the first cycle, and in Things Betwixt at intensity 2 or NG+.
- For any long drop farm, Champions keeps enemies respawning. Farm there, then switch covenant and hand in. INFERRED: medals drop outside the covenant; check early.

### Which covenants the spell achievements need

| Spell | Offline source |
|---|---|
| Hush | Lost Bastille pickup [10165210]. No covenant needed |
| Great Magic Weapon | Gutter pickup [10255130] or Navlaan's shop |
| Resonant Soul, Great Resonant Soul | Felkin's shop |
| Wrath of the Gods, Bountiful Sunlight, Great Chaos Fireball | **Wellager in NG++** [flag 100110] |
| Climax | **Pilgrims rank 3 only** |
| Forbidden Sun, Unleash Magic | No covenant. **Navlaan only** |
| Soothing Sunlight | No covenant. **Licia's invasion only** |
| Hidden Weapon | **Bell Keepers rank 2 only** |
| Sunlight Spear | **Heirs of the Sun rank 3 only** |

"Only" means no other item lot or shop row holds it in DATA.

### Company of Champions as a hard mode

- You deal 20% less damage. WEB agrees. Enemy damage: **conflict**, +33% (WD) or +50% (FX). Not found in DATA.
- Enemy health is unchanged (WEB WD).
- No summons of any kind, NPCs included. This stops Lucatiel, Benhart and Pate progress.
- Enemies respawn without limit and those kills don't use up the despawn count. Leaving restores the earlier state (WEB).
- NPC invaders still come.

## Shops that change

| Shop | Change (DATA) |
|---|---|
| Carhillion, Licia | One of each, then unlimited after the Shrine of Winter opens |
| Shalquoir | Consumables unlimited after the Shrine of Winter |
| Chloanne | Titanite Shard 10, unlimited after Old Iron King. Large 10 after Old Iron King, unlimited after Looking Glass Knight. Chunk 10 after Velstadt, unlimited after Nashandra. One Slab |
| McDuff | Large Titanite Shard unlimited. Weapons one each until his bonfire is at intensity 2 |
| Melentia | Lifegem unlimited after moving. Radiant Lifegem after Lost Sinner. One Fragrant Branch, one Pharros' Lockstone |
| Gren | Bone King set after Skeleton Lords. Executioner set after the Shrine of Winter |
| Wellager | More stock after Looking Glass Knight. Covenant rewards in NG++ |
| Targray | Cracked Blue Eye Orbs in NG+ |
| Rosabeth, Grandahl | Fire Seed 3; Bonfire Ascetic 10 and Human Effigy 3 |

- Wellager's NG++ goods: Curved Twinblade, Crescent Sickle, Spirit Tree Shield, Wrath of the Gods, Bountiful Sunlight, Great Chaos Fireball. DATA uses a second flag, separate from the NG+ one. FX says a real NG++ is needed, not Ascetics.
- Money-spent gifts: Lenigrast 8,000; Melentia 10,000; Magerold 10,000; McDuff 14,000; Gavlan 15,000; Maughlin 15,000; Chloanne 20,000.
- No shop closes on story progress alone. They close by death, or for Navlaan by the lever.

## Missable in a playthrough

| What | Deadline |
|---|---|
| Lucatiel's gear | Third talk at Aldia's Keep |
| Pate's kit | Last Giant's death (Ascetic repeat likely) |
| Tseldora Den Key | Both chains finished before the fight; hit the loser |
| Creighton's set | Siding with him |
| Aldia | All three talks and Vendrick before Nashandra |
| Navlaan's gifts (two spells found nowhere else) | Before pulling the lever |
| Licia's stock, Faith gift, Gathering of Exiles | Before invading her |
| Soothing Sunlight | Invade her before NG+; the orb is lost there |
| Agdayne's gift, Darkdrift | Before killing him |
| Gathering of Exiles | Any resident's death |
| Dull Ember infusions, Ladder Miniature, Crushed Eye Orb | Before NG+ |
| Way of Blue ranks | Invaders are finite per cycle; Ascetics bring them back (WEB WD) |

Everything here returns in the next cycle. Nothing found is lost for the whole character.

## Choices that exclude each other

- **Boss souls:** each soul buys one item. Offers per soul (DATA): Dragonrider 4; Flexile Sentry, King and Nashandra 3; Pursuer, Freja, Looking Glass Knight, Guardian Dragon, Fume Knight and each Throne guard 2. The four Old souls and Velstadt choose between a weapon and a spell. All weapons need repeat kills by Ascetic or NG+.
- **Pate or Creighton** at Tseldora.
- **Benhart or Drummond** as the Giant Lord summon.
- **Licia alive or invaded.** Both are needed, so do everything else with her first.
- **Company of Champions or any summon.**

## Despawning enemies

- Ordinary enemies stop returning after a set number of kills. Usual figure 12; WD's Ascetic page gives both 12 and 15. DATA has a respawn field per placement: mostly 0 (default), with some explicit 12, 1 and 255. INFERRED: 12 is the default, 1 means once, 255 means no limit.
- **No limit** (DATA value 255): most rats in Grave of Saints and Doors of Pharros, and many placements in the Undead Crypt, Drangleic Castle and Dark Chasm (enemy types not named here).
- **Once only:** about 40 placements in Huntsman's Copse and Undead Purgatory, 24 in Tseldora, 15 in Aldia's Keep.
- Dragon Shrine knights are set to 12 each, which caps Dragon Scale farming without Champions or an Ascetic.
- Effect for a new player: repeated tries thin an area out, which helps. Soul income per area is finite outside Champions.

## Bonfire Ascetics

- Raise that bonfire's area by one intensity **for good**, and the rise carries into later cycles (WEB).
- **Bring back:** enemies and their kill count, bosses, NPC invaders, corpse and ground items, wooden chests. Loot moves to the higher tier.
- **Don't bring back:** metal chests, NPCs, opened shortcuts, Estus Flask Shards, one-off encounters. Some Fire Seeds don't return.
- The boss of that bonfire must be beaten first (WEB FX).
- Intensity 2 counts as NG+ for loot, but **not** for Wellager's NG++ stock.
- Repeatable supply: the petrified hollow in Aldia's Keep, Foregarden (WEB FX).
- Use for the route: a missed Lucatiel or Benhart win, second boss souls, +1 and +2 rings.
- Enemy scaling stops at NG+7; intensity counts to 99 (WEB).

## New Game Plus

| Kept (WEB) | Lost (WEB) |
|---|---|
| Level, souls, Soul Memory | Every key, incl. King's Ring and Ladder Miniature |
| Weapons, armour, rings, consumables, spells | Fragrant Branches of Yore |
| Estus charges and strength | Dull Ember, Crushed Eye Orb, Smelter Wedges |
| Covenant and ranks, sins | Shortcuts and Pharros' contraptions |
| Souls of a Giant, Aged Feather, DLC crowns | NPC progress (all quests restart) |
| Intensity added by Ascetics | Lit bonfires (INFERRED) |

- Boss souls can be traded in NG+ without beating the boss again. DATA.
- The Shrine of Winter needs 1,000,000 more Soul Memory per cycle unless the four great souls are taken (WEB FX).
- **Plan on three playthroughs** for the three spells above.
- Use branches and infusions before the last boss of each cycle.

## Conflicts

| Point | Sources | Used |
|---|---|---|
| Gavlan's gift | Wikis 16,000; DATA 15,000 | DATA |
| McDuff's gift | FX 12,000; WD and DATA 14,000 | 14,000 |
| Dull Ember | FX Iron Keep; WD and DATA Lost Bastille | Lost Bastille |
| Lucatiel's fights | FX four; DATA five | DATA |
| Licia's invasion | WD four great bosses; DATA three | DATA, check in play |
| Saulden's Soul Vessel | FX four arrivals; DATA nine residents | DATA |
| Llewellyn set | FX Throne pair or Giant Lord; DATA Giant Lord | DATA |
| Champions, damage taken | WD +33%; FX +50% | Open |
| Despawn count | 12 or 15 | 12, open |

## Unknown

- **Exact despawn count.** Looked at the respawn field in every map and both wikis; two pages tried gave no figure or a 404. The engine default for "0" wasn't found.
- **Champions damage taken.** Two sites disagree; the damage tables weren't searched.
- **Mad Warrior's spawn rule.** FX gives 20%. The Belfry Sol script was only skimmed; no chance value found.
- **Offline duels** for Blue Sentinels and Brotherhood. Four pages read; none describes NPC opponents.
- **Hits needed on the loser** in the Pate and Creighton fight.
- **Lucatiel's sign** for Burnt Ivory King.
- **Milibeth's trigger** for the ladle [102281]: read by the talk script, setter not found.
- **NPC invader list** per area for Way of Blue: not compiled; see `stages.md`, section 8.
- Pages that returned 404: FX NPC Quests, Achievements, Aldia, Gathering of Exiles; WD Crestfallen Saulden and enemies:respawn.
