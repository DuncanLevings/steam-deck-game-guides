# Daughters of Ash (PTDE): quests, covenants, missables

Offline solo. Not checked in play.

**Citations.** `name:line` is a script in `source-notes/src/`: common, depths (m10_00), burg (m10_01), fire (m10_02 Firelink), paint (m11_00), dark (m12_00 Darkroot), ool (m12_01), cata (m13_00), tomb (m13_01), ash (m13_02), blight (m14_00), iza (m14_01), sens (m15_00), al (m15_01), nl (m16_00), arch (m17_00), kiln (m18_00), asy (m18_01). W"Page" is a mod wiki page.

**Trust limits**
- Scripts are the 2020-02-02 repo state, older than PTDE 1.5.3. Where the wiki reports newer behaviour, the wiki may be right (`source-manifest.md`, W"Patch Notes 1.5.0").
- Dialogue scripts were not available. Steps triggered by talking rest on the wiki alone.
- The wiki mostly describes Remastered.
- **DISAGREE** marks a script/wiki conflict.

## 1. NPC questlines

### 1a. New or rebuilt quests

| Quest | Start | Steps | Deadline / what ends it | Reward | Conflicts |
|---|---|---|---|---|---|
| **Velka's pact** | Ride the crow out of the Cloister of Exiles (paint:300-320), then pray to the crow at Firelink with Priscilla, the Fair Lady and Ciaran not dead (fire:592-626) | Punish three sinners **after** the pact. **Seath**: make him depart, see Havel. **Nito**: kill him after giving Ciaran the Soul of Artorias (common:804-816). **Jeremiah**: he must die (common:819-835). Then kill Gwyn, Lord of Cinder and use the crow by the Kiln stairs (kiln:232-267) | Ends if Priscilla, Fair Lady or Ciaran dies (common:766-784). Sinners killed before the pact never count: their watchers run once and skip the credit (common:787-835; W"Velka's Pact Quest" agrees). Finish before using Gwyn's bonfire | Ring of Condemnation, Velka's Rapier at Oswald while active (burg:1927-1937), Profane Ember, the Gwyn, Lord of Sunlight fight and soul | Killing Priscilla, Ciaran or Fair Lady; Havel must live long enough to matter; Hallowed Ember |
| **Alternate (early) Oolacile** | Kill Moonlight Butterfly and Walking Bastion to free Dusk (dark:497-510). Kill Gravestalkers for the Silver Pendant; Snuggly swaps it for the Broken Pendant (asy:147) | Settle Dusk's talk, then use the portal carrying the Broken Pendant (dark:538-574, 577-612). Fight Manus, then leave through the Chasm to New Londo (ool:898-933). Then fight Sif, Artorias and the Abyss in Darkroot (dark:809-841, 989-1015) | First portal use decides the version for the playthrough (dark:577-612). **DISAGREE**: script and W"Patch Notes 1.3.0" allow it after the Lordvessel if Oolacile was never entered; W"Alternate Oolacile Quest" says go before the Lordvessel. Safe: go before | Cleansing Greatshield (ool:1072,1090), Souls of Manus, Sif and Artorias, Dark Remnant (stands in for one Lord Soul, kiln:438-474), Artorias's set at Domhnall (dark:1011-1015), the Wolf Knight at the Dark Lord ending (kiln:352-380) | Excludes the Knight Artorias boss and standard Oolacile |
| **Ciaran** | Early route: once Sif/Artorias is done, hold the Soul of Artorias and visit the Sanctuary (ool:1571-1585) | Give her the soul (ool:1588-1602) | Refusing twice loses her (ool:574-575). Impossible after she dies with Nito (tomb:884-897), or after the soul is spent. W"Ciaran's Quest" says stealing Nito's Death Soul early also breaks it; scripts show no such block | Dark Silver Tracer, Gold Tracer; Nito can then be killed alone (tomb:861) | Her Lord's Blade Set needs her death, which breaks Velka's pact |
| **Death Soul theft** | While Nito sleeps, before the second bell (tomb:542-566) | Take the soul, survive the chase, climb the long ladder to Pinwheel (tomb:591-747). Dying to her costs souls, then the Death Soul (tomb:777-812) | Second bell wakes Nito (burg:1200) | Early Lord Soul | Can lose Patches (tomb:1049-1071); see Ciaran. No chase if she already has Artorias's soul (tomb:601,644) |
| **Havel** | He is in the Archive prison after you lose to Seath in the tower. Key on the gears (W"Lost Cell Key") | Open his cell, open the Archive entrance door, let him climb out (arch:597-668). Then make Seath depart. Return to Ash Lake: he is gone, reload for the loot (ash:230-254) | Turns hostile if freed while you hold 3 Lord Souls, or 2 plus the Dark Remnant (arch:623-643). Finish the escape in one visit: a reload mid-way kills him (arch:658-663) | Havel's set and Ring of the Rock; **or** kill him for Dragon Tooth and Havel's Greatshield. Not both (W"Havel's Quest", W"Havel the Rock") | He kills the Stone Dragon (ash:209-224): ends Path of the Dragon and its tail weapon |
| **Seath's departure** (used above) | Crystal Cave fight | Script: merely carrying the Crossbred Dagger, Lifehunt Scythe or Soul of Priscilla is enough (arch:404-460). **DISAGREE**: W"Patch Notes 1.5.0" says the weapon must be used, and the soul does nothing. Strike him with the dagger or scythe | Killing him normally ends the Velka credit on the wiki | Leaves his Lord Soul shard and Moonlight Greatsword, no boss soul | The dagger is in a Sen's Forge chest (sens:662-683), so Priscilla can live |
| **Jeremiah** | Fiery Cascades ambush without the Spark (iza:1236-1276, once), or Sanctum of Chaos with it (iza:1279-1314, once) | Returns during Bed of Chaos until one of you dies (iza:1639-1672). Giving Vamos the Spark: he kills Vamos and fights in Bone Chimney (cata:996-1032) | Turns impatient at 3 Lord Souls, or 2 plus the Dark Remnant (iza:701-714). Dying to him with the Spark loses it to him (iza:736-752) | Xanthous Crown, his set at Domhnall; crown swaps for Malevolence at Snuggly (asy:148) | If he escapes and the Daughter of Chaos is not in the Nursery, the **Fair Lady and Eingyi die** (iza:798-889): ends Chaos Servant and Velka's pact |
| **Daughter of Chaos** | Joins the Ceaseless Discharge fight if Centipede still lives (iza:1178-1205) | Keep her alive, never hit her. She fights Centipede (iza:1341-1386) and hides in the lava (iza:635-654). After Centipede dies, walk up to her (iza:657-680): she moves to the Nursery | Turns hostile if you hit her or leave Ceaseless hanging on the ledge (iza:1208-1233). Dead there means every later scene is lost (W"Daughter of Chaos (Fiery Cascades)") | Protects the Fair Lady from Jeremiah (iza:798-819) | Kill Ceaseless **before** Centipede |
| **Capricious Thrall / Chthonic Spark** | Lower Burg (burg:963-1048) | Then Sen's (sens:725-838), Anor Londo (al:1095-1165), Archive prison (arch:481-545) | First three fights are timed; the last has no way out for it, so the Spark is not missable. One Spark per playthrough (W"Chthonic Spark") | Chthonic Spark | Spark choice: keep it, or give it to Vamos |
| **Siege (Dark Anor Londo)** | Kill Gwyndolin, open Gwynevere's door with his key (al:793-858). W"Bosses" adds: also by intruding in Gwyn's tomb | Kill Abyssal Prince Jareel. Darkened bosses appear elsewhere, red Ornstein and Smough after Jareel | Starts at the door; no undo | Jareel's soul, Eyes of Death, dark boss drops | Ends Princess's Guard and Darkmoon. Siegmeyer dies if still stuck at the archers (al:587-597). No warping in Anor Londo, no painting (al:772-785), no Giant Blacksmith shop until Jareel dies (al:1020-1046) |
| **Ashen Ring** | Carry the ring | Kill four hidden Black Knights: Asylum (asy:545-564), Parish watchtower (burg:1205-1224), Darkroot (W"Ashen Ring Quest"), Sen's (sens:640-659). Then kill Gwyn, Lord of Cinder (kiln:318-323) | All four **before Gwyn dies** | Gwynevere's Ring, kept into NG+; the Ashen Ring is not (W"Ashen Ring") | Gwynevere's Ring swaps to Snuggly for Tranquil Walk of Peace (asy:150): one or the other |
| **Four Statues** | Hold the Pale Eye Orb | Lithic: be petrified by a basilisk (common:2050-2063). Empyrean: Crystal Cave butterfly (arch:920-932). Serous: Hydra's leap at Ash Lake (ash:318-327). Beyond: Soul of Manus or Ruinous Hand blast (common:2066-2076), statue in the Cloister | Do them **before returning the orb**. Empyrean and Serous need the butterfly and Hydra alive | Four Bonds | Returning the orb opens Sen's to Anor Londo (sens:853-880) but starts Lautrec's murder of Anastacia (fire:642-659) |
| **Tishana** | Human: Blighttown (blight:629-646) | Kill again in Sen's (sens:1023-1040); both dead gives boots in Darkroot (dark:1161-1171) | W"Tishana's Boots": second invasion seems never to happen | Tishana's Boots | Likely unobtainable |
| **Delys** | Human: Cloister labyrinth (paint:476-492) | Kill the invader | None found | Bonewheel Shield | None |

### 1b. Returning characters

| Character | Path in this mod | Lost when | Reward | Conflicts |
|---|---|---|---|---|
| **Oscar** | Dies in the Asylum; hollow on the return. Gives the Big Pilgrim's Key if you beat the Asylum Demon at once (asy:733-754) | None found | Astora's Sword (hollow) | Wiki mentions a Cloister appearance; scripts only show his Twilight phantom (ool:1145). **DISAGREE** |
| **Solaire** | Burg, Anor Londo, Sunlight Altar, then Izalith once its door opens (iza:2035-2046) | Bed of Chaos dies before the red-eyed Chaos Bug: he goes hollow (iza:2049-2065). Killing the bug first saves him (iza:2068-2084) | White Sign Soapstone, Sunlight Maggot (iza:892-901), summon for Gwyn (kiln:200-204) | Bug is in one of six random spots (iza:923-936). **DISAGREE**: wiki puts it by the Avelyn in Fiery Cascades |
| **Siegmeyer** | Sluiceworks door, Sen's boulder (sens:373-400), Anor Londo archers (al:573-584), Firelink, swamp moss, Izalith pit, Ash Lake | Opening the Sluiceworks door skips Sen's (blight:357-368). Siege with him stuck. Killing the chaos eaters without waking him (iza:1790-1810), or he ends below 10% health (iza:1834-1851) | Dragon Scale, Elizabeth's Mushroom, Bond to Beyond, Pierce Shield (W"Siegmeyer of Catarina") | Siege |
| **Sieglinde** | Golden Golem in the Archives, only while his quest is active and he is alive and friendly (arch:871-899) | His death or hostility | Titanite Slab, Catarina set (W"Sieglinde of Catarina") | None |
| **Reah, Vince, Nico** | Arrive after the Profane Image dies (fire:705-719). Reah leaves for the Undercrypt on talking to Petrus or Pinwheel's death; kill hollow Vince and Nico, talk; then Parish shop | Petrus kills her at the Parish if he lives (burg:531-532; W"Reah of Thorolund"). Hitting any one of the four at Firelink angers all (fire:1044-1103). Bought out: hollow in the Archives | 2 Sunlight Elixirs, her miracles, Ivory Talisman or Pendant | Petrus |
| **Petrus** | Way of White, basic miracles | Killing him, once the others have left Firelink, saves Reah | Elite Cleric set then at Patches (fire:1010-1028) | His death also ends the Apostate invasions (cata:897-905; burg:1493-1501): do those first |
| **Logan** | Sen's cage (sens:329-333), Firelink (15 Intelligence), Archive prison after the Lordvessel, library | Frees himself once you hold Seath's shard (arch:957-984). Hollow when sold out with the shard held (arch:987-1021) | Library-only sorceries; Big Hat, Tin Crystal Catalyst, White Dragon Breath | Do not kill him early |
| **Griggs** | Burg, then Firelink (fire:1106-1118) | Hollow in Sen's once Logan has left and all ten spells are bought (common:2285-2309; sens:1099-1111) | Hush and his set when hollow | None |
| **Laurentius** | Urn in the Fetid Slagmire (blight:537-560), then Firelink | Telling him about Quelana sends him hollow | Pyromancy Flame, Iron Flesh, Flash Sweat | Keep answering no until bought out |
| **Quelana** | Needs a +10 Pyromancy Flame or Quelana's Flame | Never met before Bed of Chaos dies: gone (W"Quelana of Izalith") | Her pyromancies, Fire Tempest after Bed of Chaos, Quelana's Flame | Killing her changes Jeremiah's ending: see open questions |
| **Lautrec** | New Londo cell. Talk before using the gate (nl:571-581). Free with Sinners' Key or Master Key, else he escapes after Quelaag, Sen's Golem or Gravestalkers (nl:584-607) | **Dies in the cell if New Londo is drained first** (nl:610-618) | Sunlight Medal; invasion in Anor Londo (al:600-660): Ring of the Embraced, 3 Souvenirs, Bloody Greatsword (W"Knight Lautrec") | Anastacia |
| **Anastacia** | Alive at Firelink | Lautrec at Firelink kills her once the Orb is returned, the Depths-Burg door opens, or both the Parish altar Humanity and Blighttown Fire Keeper Soul are taken (fire:642-659, 768-787; common:436-440) | Her soul | Killing Lautrec first saves her (fire:647-648) but forfeits the invasion |
| **Shiva** | Join Forest Hunter; he and his bodyguard sell in the Slagmire | Leaving the covenant hides him (blight:320-345) | Weapons and both Wood Grain Rings | Shop ends if killed |
| **Patches** | Bone Chimney bridge (cata:465-490), Undercrypt pit, then Firelink after Nito dies or his soul is stolen (fire:790-807) | **Stealing the Death Soul before he has kicked you removes him** (tomb:1049-1071) | Pale Eye Orb: talk before crossing, answer yes after; killing him drops it too (cata:965-984) | Death Soul theft |
| **Domhnall** | Sluiceworks, then Firelink. **DISAGREE**: script moves him when the Thrall breaks out of Capra (fire:754-765), W"Main Progression" says both bells | Killed | Boss sets | None |
| **Andre** | Sen's Forge | Killed (drops Blacksmith Hammer) | Embers, basic arms | See known issues |
| **Dusk** | Freed after Butterfly and Bastion | Taken when you have the Broken Pendant or Lordvessel and her talk is settled (dark:538-554). Elizabeth has the same stock | Antiquated set later (dark:1233-1246) | None |
| **Chester** | Invades you while human in Oolacile, then sells (ool:1477-1529) | Killed | Scarlet Blossom; his set on death | None |
| **Gough** | Crest Key; script loads him only once Artorias is resolved (ool:606) | Killed | Sen's Ember (30,000), Great Arrows | Kalameet help |
| **Ingward** | New Londo, then Firelink after draining (nl:337-344) | Killed | Key to the Seal, Resist Curse | None |
| **Crestfallen Warrior** | Hollow in New Londo once Frampt wakes (fire:461-462) | - | - | None |
| **Frampt** | Appears after either bell (fire:827-841) | Attacked, Gwyn dead (kiln:294), you side with Kaathe (fire:544-545), or fed Malevolence, which kills him (fire:856-891). **DISAGREE**: wiki knows no use for Malevolence | Buys boss souls | Kaathe |
| **Kaathe** | Four Kings dead **before the Lordvessel is placed** (nl:372-381) | Placing it with Frampt first | Darkwraith; Ruinous Hand for Jareel's soul (nl:937-948) | Frampt |
| **Oswald, Rickert** | Oswald appears around the bell (burg:1236) | Killed | See section 3 | None |
| **Vamos** | Undercrypt/Bone Chimney smith | Dies if given the Spark (cata:996-1032) | He drops the Spark if killed (cata:987-993) | Jeremiah |
| **Beatrice, Tarkus** | Beatrice: Moonlight Grove, then Four Kings; corpse in the Valley afterwards (nl:708-709). Tarkus: only before visiting Anor Londo with the Golem alive (sens:1114-1132) | As stated | Beatrice's gear | None |
| **Kirk, Leeroy, Mildred, Apostate** | Invade only while human. Kirk three times; Leeroy in the Undercrypt; Mildred then signs for Quelaag while she lives | Apostate ends with Petrus | Kirk: Barbed Longsword or Spiked Shield by chance. Leeroy: Grant, Sanctus | Leeroy still invades after Nito is dead, but not once Ciaran hunts you for the Death Soul (W"Paladin Leeroy") |

## 2. Covenants

PTDE online: co-op is mostly broken and every online item except the White and Orange Soapstones is disabled (W"Prepare to die Edition"). Offline ranking means offerings only.

| Covenant | Join | Rewards | Ends / conflicts | Offline |
|---|---|---|---|---|
| Way of White | Petrus or Reah | No ranks | Loss of both | Yes |
| Princess's Guard | Talk to Gwynevere | Ring of the Sun Princess | Her door opened for the siege (al:830-834) | Joining works |
| Warrior of Sunlight | Altar, 25 Faith | Lightning Spear; 10 medals: Great Lightning Spear; Gwyn, Lord of Cinder's soul: Sunlight Spear (W"Sunlight Spear", marked unconfirmed) | None found | Yes. Medals: chests, Chaos Bugs 3%, Ransacker's Rune |
| Darkwraith | Kaathe | Dark Hand; 10 Humanity: Red Eye Orb; 30: Darksword, Dark set | Placing the Lordvessel with Frampt first | Yes, by Humanity |
| Path of the Dragon | Everlasting Dragon, Ash Lake | Dragon Eye, Head Stone; 30 scales: Torso Stone | **Lost if Havel reaches Ash Lake** (ash:209-224) | Yes, by scales |
| Gravelord Servant | Nito, holding an Eye of Death | Gravelord Sword and Sword Dance; 10 Eyes: Greatsword Dance (W marks unconfirmed) | Nito dead | Yes, but Eyes come mainly from siege bosses, so **keep Nito alive through the siege**: 1+1+1+1+2+3 plus one pickup = 10 (W"Eye of Death"). You must not spend any elsewhere |
| Forest Hunter | Alvina, two yeses | Cat Covenant Ring; invasion wins: Green Blossom, 3 Scarlet Blossoms | Leaving hides Shiva | Join and Shiva only; ranks need PvP |
| Blade of the Dark Moon | Gwyndolin, with Darkmoon Seance Ring (drained New Londo) | Blue Eye Orb, ring; 10 Souvenirs: Darkmoon Blade, Darkmoon Talisman | Gwyndolin's death, which the siege requires | Yes: Crow Demons 6%, Lautrec x3, library, Ransacker's Rune (W"Souvenir of Reprisal") |
| Chaos Servant | Eingyi, then the Fair Lady | Great Combustion; 30 Humanity: Chaos Storm. Great Chaos Fireball trigger unconfirmed | Fair Lady's death; hurting her is betrayal (blight:396-404) | Yes, by Humanity. No longer opens the Izalith shortcut: that needs the Spark or a Quelana's Flame (W"Chaos Servant") |

Rank rewards are from each covenant's wiki page; scripts do not state them all.

## 3. Missable and either/or items

### Either/or in one playthrough

| Choose | How it is decided | Evidence |
|---|---|---|
| Reaper's Rune / Ransacker's Rune | Gargoyle order. Wiki: kill the **tailless** one last for Reaper's, the **tailed** one last for Ransacker's. Script: "Gargoyle Two" last gives Reaper's, the first gives Ransacker's | burg:1940-1960; cata:957-962; W"Reaper's Rune" |
| Havel's set and Ring of the Rock / Dragon Tooth and Greatshield | Let him vanish, or kill him | W"Havel the Rock" |
| Havel's escape / Path of the Dragon, Dragon Greatsword | Collect the dragon rewards first, then free Havel | ash:209-224 |
| Profane Ember / Hallowed Ember | Pact active, or no pact / pact broken, when picked up | paint:819-836; W"Hallowed Ember" |
| Early / standard Oolacile | First portal entry. Early: Cleansing Greatshield, Dark Remnant, Wolf Knight. Standard: Knight Artorias boss | dark:577-612; ool:1029-1059 |
| Archhammer and Stray Demon / Asylum Tyrant, Tyrant's Key, Omphalic Rune, Rubbish | Beat the Asylum Demon on the first visit, or let it fall through the floor | asy:757-772; W"Archhammer", W"Rubbish" |
| Soul of Ornstein, Leo Ring / Soul of Smough | Who dies last | W"Soul of Ornstein", W"Soul of Smough" |
| Ring of Ephemera / nothing | Only if Ornstein dies last in the red rematch | W"Forsaken Knight Ornstein and Desecrator Smough" |
| Tracers / Lord's Blade Set | Give Ciaran the soul, or kill her. Killing her after the trade is possible in Oolacile but breaks the pact | W"Lord's Blade Set"; common:775 |
| Gwynevere's Ring / Tranquil Walk of Peace | Snuggly | asy:150 |
| Xanthous Crown / Malevolence | Snuggly | asy:148 |
| Peculiar Doll / Mark of Stone memory | Giving the doll away ends painting and Bane entry; warp still works | paint:386-448; W"Peculiar Doll" |
| Ruinous Hand / 20 Humanity | Jareel's soul | nl:937-948; W"Soul of Jareel" |
| Every boss soul | Consume, feed, forge or trade: one use | W"Boss Souls" |

Snuggly shares one trade between: Cracked Red Eye Orb, Sunlight Medal, Souvenir; Green Moss, Pendant; Prism Stone, Dung Pie; Humanity in either form; Sack, Rubbish (asy:122-151).

### Closes permanently

| Item | Closed by | Evidence |
|---|---|---|
| Rubbish | Killing the Asylum Tyrant before picking it up | W"Rubbish" |
| Etched Ring | Leaving the starting corridor without a pact; removing it after a pact (also curses) | asy:567-575; W"Etched Ring" |
| Soul of Ariamis (memory) and its tail cut | One visit; straying over 45 m ends it | paint:349-448 |
| Ring of the Embraced | Breaks when removed, and takes all held souls | common:1921-1928 |
| Soul of Manus (early route) | Skipping the Darkroot Sif fight | W"Manus, Father of the Abyss" |
| Dragon tail weapons | The dragon's death (Seath: also his departure) | ash:209-224 |
| Princess's Guard ring, Darkmoon rewards | Siege start / Gwyndolin's death | al:830-834 |

A chest at Firelink returns most lost key items, embers, Lord Souls, the Orb and the Doll (fire:240-326). The Master Key is **used up by the first door it opens** (W"Known Issues" → Not bugs), so choose that door carefully.

### Merchants that can be lost, and stock only they sell

Built from the wiki "Wares" tables. "Only" means no other merchant; some items may also drop or lie in the world.

| Merchant | Lost by (besides killing) | Only they sell |
|---|---|---|
| Reah | Petrus alive at the Parish; Firelink fight | Great Heal, Wrath of the Gods, Magic Barrier |
| Logan | Hollow after buying out | Great Magic Weapon, Homing Crystal Soulmass, Crystal Soul Spear, Crystal Magic Weapon |
| Griggs | Hollow after buying out | Aural Decoy, Fall Control |
| Laurentius | Telling him of Quelana | Iron Flesh, Flash Sweat |
| Quelana | Bed of Chaos before meeting | Great Fireball, Firestorm, Fire Whip, Great Combustion, Undead Rapport |
| Eingyi | Jeremiah's escape | Servant Roster, Egg Vermifuge, Poison Mist, Toxic Mist |
| Oswald | - | Velka's Rapier (pact only), Velka's Talisman, Cursebite Ring, Ring of Sacrifice, Book of the Guilty, Indictment |
| Patches | Early Death Soul theft | Crescent Axe, Mace, Canvas Talisman, three family masks, Cleric and Elite Cleric sets, Twin Humanities |
| Shiva | Leaving Forest Hunter | Uchigatana, Washing Pole, Flamberge, Stone Greatsword, Shotel, Claw, Demon's Spear, Demon's Greataxe, both Wood Grain Rings |
| Ingward | - | Resist Curse |
| Kaathe | Siding with Frampt | Red Sign Soapstone, Cracked Red Eye Orb |
| Domhnall | - | Crystal weapons, all boss sets |
| Giant Blacksmith | Siege Darkwraith | Giant set, Giant's Halberd, Giant Greatshield, Dragonslayer Arrows |
| Gough | - | Sen's Ember, Great Arrows, carvings |
| Dusk | Taken; Elizabeth replaces her | Nothing unique |

## 4. Known bugs and soft-locks (PTDE)

All from W"Known Issues" unless cited. Many reports there come from Remastered 1.5.2 and may not apply to PTDE. "Suggested" marks our own untested precaution, not a reported fix. No exploit or save-copy workaround is listed.

| Issue | Affects | In-game avoidance |
|---|---|---|
| Gravestalkers sometimes never drop down | Early Oolacile (Silver Pendant) | None confirmed. Suggested: quit and reload |
| Silver Pendant can vanish in the crow's nest | Early Oolacile | None confirmed. Suggested: collect the trade at once |
| Walking Bastion missing | Dusk, all Oolacile | Kill the Hydra first (unverified report) |
| Thrall stands idle | Spark chain | Quit and reload before fighting it |
| Havel sticks on the ladder | Havel, Velka | Suggested: wait for him to reach the top; he counts as escaped there (arch:658-668) |
| Freed Havel dies on reload | Havel, Velka | Do cell, door and ladder in one visit (arch:658-663) |
| Tishana absent in Sen's | Tishana's Boots | None |
| Andre will not talk (1.5.3) | Smithing | None confirmed. Suggested: use Vamos or the Giant Blacksmith |
| Giant Blacksmith death repeats in the siege | His shop | Suggested: buy and forge before the siege |
| Anastacia reported killed with Lautrec still jailed | Anastacia | Unexplained; script needs him at Firelink |
| Second Asylum cell door overlaps the first (player had the Master Key gift) | Asylum | None confirmed. Suggested: open cells with the Asylum Cell Key |
| First Asylum Demon escape gate stays shut | Asylum start | None listed |
| Bonfire warp goes to the wrong bonfire | Travel | None listed |
| Empyrean Bond does not quiet you; Rhythm Rune gives no poise | Rewards | None; do not rely on them |
| Windows 11: PTDE does not start | Everything | No fix listed; not a Deck report |
| No boss music, missing names in other languages | Cosmetic | Play in English |

## 5. Deadline table

| Before | Do |
|---|---|
| Leaving the first Asylum corridor | Choose an Etched Ring pact or lose the ring |
| Killing the first Asylum Demon | Decide: Archhammer and Stray Demon, or Asylum Tyrant and Omphalic Rune |
| Crossing Patches' bridge | Talk to him, then answer yes afterwards for the Orb |
| Returning the Pale Eye Orb | Finish the four Bonds; deal with Lautrec if Anastacia should live |
| Killing the last Bell Gargoyle | Pick the rune through kill order |
| Ringing the second bell | Steal the Death Soul, if wanted, and only after Patches has kicked you |
| Draining New Londo | Free Lautrec |
| Taking the Broken Pendant or Lordvessel | Buy from Dusk (or later from Elizabeth) |
| First entering Oolacile | Have the Broken Pendant for the early route; safest before the Lordvessel |
| Killing Seath, Nito or Jeremiah | Make Velka's pact |
| Killing Nito | Give Ciaran the Soul of Artorias; finish Gravelord Servant |
| Holding 3 Lord Souls (or 2 plus Dark Remnant) | Free Havel; settle Jeremiah |
| Freeing Havel | Finish Path of the Dragon and cut the Stone Dragon's tail |
| Killing Petrus | Both Apostate invasions; wait until his companions leave Firelink |
| Buying out Reah | Kill Petrus first |
| Killing Centipede Demon | Fight Ceaseless with the Daughter of Chaos alive |
| Killing Bed of Chaos | Meet Quelana, kill the red-eyed bug, help Siegmeyer, settle Jeremiah |
| Placing the Lordvessel with Frampt | Kill Four Kings and meet Kaathe, for Darkwraith |
| Killing Gwyndolin / opening Gwynevere's door | Darkmoon ranks, Princess's Guard, Siegmeyer's archers, Lautrec invasion (untested after), blacksmith shopping |
| Killing Gwyn, Lord of Cinder | Four hidden Black Knights, all Frampt business |
| Using Gwyn's bonfire | Crow to Gwyn, Lord of Sunlight; everything else |

**One order that fits most of it:** pact, early Oolacile, Sif/Artorias, Ciaran; Path of the Dragon, Havel, Seath departs; Ceaseless and Centipede with the Daughter, Jeremiah; Darkmoon, siege, Eyes of Death, Gravelord; Nito last; Gwyn. This is inferred from the conditions above, not from a source. Its weak point: Havel and Jeremiah must be settled below the Lord Soul limits.

## 6. Open questions

| Question | Checked |
|---|---|
| Seath: carrying a crossbreed weapon, or hitting him? | The February 2020 script only tests possession (arch:428-437, 448-457). Patch 1.5.0 changed this to showing him the weapon, so the script is out of date here. Plan for equipping and hitting him; the 1.6.0 files would settle it |
| Does killing Quelana alone doom the Fair Lady and Eingyi? | The script needs only Quelana dead, no Lost Daughter with the Fair Lady, and you outside Izalith (iza:755-777). Never kill Quelana |
| Does stealing the Death Soul block Ciaran in Oolacile? | Wiki yes; ool:560-585, 1571-1602 and tomb:591-812 show no block |
| Early Oolacile after the Lordvessel? | **Settled from the script**: the first portal use checks the Broken Pendant first, so carrying it gives the early version even with the Lordvessel (dark:577-612). Still go before the Lordvessel, since the quest page disagrees |
| Which gargoyle has the tail in script terms? | burg:1940-1960 uses IDs only; wiki is player reports |
| Red-eyed bug location | Six Izalith spots in script; wiki says Fiery Cascades |
| Can Tishana's second invasion happen? | sens:1023-1040 exists; wiki says it does not trigger |
| What does Frampt's death by Malevolence give? | fire:856-891 awards an item lot; contents not decoded |
| Great Chaos Fireball trigger | Covenant and spell wiki pages, both unconfirmed |
| Oscar in the Cloister | No event in the paint script |
| Domhnall's move | fire:754-765 (Thrall) against wiki (bells) |
| Does the Lautrec invasion survive the siege? | al:600-660 read; no test in play |
| Can offline play reach 10 Eyes of Death with Nito alive? | Count from W"Eye of Death" is exactly 10; joining may or may not use one |
| Dialogue flags for Siegmeyer, Ingward, Reah, Solaire | Dialogue scripts not in the captured sources |
| What starts Petrus's murder of Reah at the Parish? | burg:531-534 calls event 11010537 and resets a "danger index", but the event bodies are not in the script. In vanilla it is two listed boss kills after her rescue (vanilla `missables.md`); assume the same until played |
