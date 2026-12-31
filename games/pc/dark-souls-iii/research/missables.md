# Quests, covenants, endings and missables

> **Corrections 2026-12-31 (event data):** Ledo, the Seeker and the Moaning Knight stop once Halflight is dead and Midir is dead or still on his bridge.  The Titanite Slab credited to the painter comes from the Corvian settler after Friede. The Spears of the Church insignia drops from Midir, not Halflight. Alva's invasion closes with Yhorm. Creighton's graveyard invasion closes with Aldrich, not Pontiff. "My thanks!" comes from being near Tsorig when he invades, no summon needed. The Spotted Whip appears at Cornyx's cage only if Cuculus was summoned for the Old Demon King and survived.

PC, both DLCs, unmodded, played offline with one autosave. Written 2026-12-31. Nothing here has been checked in play.

- **DATA**: the game's own talk scripts, event scripts, item lots and shop rows, read with `source-notes/tools/find.mjs` and `quest-scripts.mjs`. Numbers in brackets are event flags or lot ids. Where an NPC stands is often named by the nearest bonfire (the flags don't name rooms).
- **WEB (WD)**: darksouls3.wikidot.com. **WEB (FX)**: darksouls3.wiki.fextralife.com. **WEB (SN)**: segmentnext.com. Many pages predate the DLCs.
- **INFERRED**: my reading, not stated by a source.
- "Load the area" means rest, die or travel so the map loads again. Most quest moves happen only then.

## Summary for the route

1. **Three endings are achievements and one cycle pays only one**, so three cycles. DATA: an ending sets one of [9920-9923] and both ending events stop when any is set. The usual shortcut, a copied save, is outside our rules.
2. **Take all five sigils from Yoel before entering the Catacombs.** Visiting the Catacombs kills him, recruited or not. Fewer than five means no Yuria and no Usurpation that cycle.
3. **Don't offer Rosaria a Pale Tongue until Sirris is finished** (Twin Princes dead, then load Firelink). Respec, looks and wearing the covenant are safe. Her early gesture is also the only peaceful way into Blade of the Darkmoon.
4. **But do offer one in the end.** Leonhard's last steps need it, and his Soul of Rosaria is the only source of the miracle Bountiful Sunlight. DATA.
5. **Greirat's second trip kills him unless Siegward or Patches is ready.** Refuse the third trip, it's always fatal.
6. **Give light tomes to Irina and dark ones to Karla.** Karla sells the same five dark spells. One character then gets every miracle and keeps Irina whole.
7. **Give Orbeck a scroll at once.** He leaves after six boss kills without one. Buy his 24th spell last: it makes him leave.
8. **Siegward needs every talk**, each toast included, or he misses Yhorm.
9. **Anri: choose per cycle.** The wedding (Usurpation) and the Aldrich victory (Anri's sword from Ludleth) exclude each other.
10. **Opening the Kiln ends Ludleth.** Do every transposition first.
11. **Two bosses close quest signs**: Pontiff (Creighton's graveyard invasion, Anri) and Aldrich (Anri's summon). See the deadline table.
12. **Offline covenant ranks are slow**: about 15 to 25 hours for everything, worked out below. Fixed tokens count, and token progress carries into the next cycle.

## Questlines

Common rules:

- **Kill no friendly NPC.** A few hits make one hostile. Dead NPCs stay dead until the next cycle. DATA: hostility from hits clears only through absolution (Velka's statue, Undead Settlement); quest hostility doesn't.
- Many NPCs leave **ashes** when they die, even by quest. The Shrine Handmaid then sells their stock, so shops are seldom lost. Lost for good in that cycle are gifts, gestures and summons.
- Summon signs need Ember form and a living area boss (WEB FX).
- "One boss kill" in the scripts means any boss, DLC bosses included. DATA.

### Yoel, Yuria and the Lord of Hollows ending

1. **Undead Settlement**, among the pilgrims by the first bridge: accept Yoel. Beckon gesture. [73100152]
2. **Firelink**: draw out true strength, five times. Each draw is a free level and a Dark Sigil. The next draw opens after more deaths. Dying is the fast way; the exact count is a conflict, below.
3. After the fifth he dies. Load Firelink again: **Yuria** stands where he was. [five sigils, not cured]
4. Talk to her until she repeats herself. Dignified Bow gesture.
5. Talk to Anri all along the route (below). Tell Anri **nothing** about Horace, or make sure Horace is dead first.
6. Don't kill the pilgrim disguised in the Church of Yorshka. Finish Anri's talk there, then kill **Pontiff Sulyvahn**.
7. Yuria announces the spouse [74000604, 74000605]. Go to the Darkmoon Chamber in Anor Londo, take the Sword of Avowal from the pilgrim, and complete the rite. **Three more sigils, eight in all.** [50006193]
8. After Soul of Cinder, **touch the bonfire**. Don't summon the Fire Keeper.

- **Deadline: the first visit to the Catacombs of Carthus** [138] kills Yoel. Yuria comes only with five sigils.
- **Yuria leaves** when the Fire Keeper cures the sigils [74000124]; when Yoel is dead with too few sigils; when Anri dies before the rite; or when the pilgrim is killed after she appears. DATA.
- Yuria asks for Orbeck's death while he's recruited. Reward: Morion Blade for **Orbeck's Ashes**, however he died. DATA: she checks the ashes only. He leaves ashes after his own quest ending in the Grand Archives, so nothing has to be lost.
- Her shop: Dark Hand, Untrue White and Dark Rings, Londor Braille Divine Tome (50 souls), Yoel's sorceries. Two of the five spells came from his stock. The Handmaid takes it over with Yuria's Ashes.
- **Her set and Darkdrift**: killing her drops Darkdrift and ashes, and the Handmaid then sells the Black set. On the Londor path they lie in Firelink once the Soul of Cinder fight has set her last stage [74000640, lot 60410]. DATA; the moment itself is INFERRED.
- While she's angry, dead or gone, **Londor Pale Shade** invades twice (see Invaders). DATA condition, WEB (FX) places.

### Anri of Astora and Horace

1. **Halfway Fortress**, Road of Sacrifices: talk to both, twice each. Horace gives **Blue Sentinels**. [73300151]
2. Kill **Deacons of the Deep**. Both move to Firelink. Talk. [74000700]
3. **Catacombs of Carthus**, first meeting: talk; Anri has lost Horace. Ring of the Evil Eye. [73800100]
4. Second meeting further down [73800101]. If you've met Horace at Smouldering Lake you may tell Anri where he is [73800102].
5. Kill **Wolnir**, then load another area. The result depends on step 4:

| Told Anri? | Horace | Anri after Wolnir (DATA) |
|---|---|---|
| Yes | alive | **Dead**. Quest over |
| Yes | dead | Alive, in the Church of Yorshka; finds the grave |
| No | either | Alive, in the Church of Yorshka |

6. **Church of Yorshka**: talk. Quiet Resolve gesture. [73700150]
7. Kill **Pontiff**, with one of these standing:

| Disguised pilgrim | Yuria | Result (DATA) |
|---|---|---|
| Killed | - | Anri fights Aldrich: **sword route** |
| Alive | present | Wedding: **Londor route** |
| Alive | absent | **Anri dies**; the pilgrim's corpse holds Chameleon |

8. Sword route: Anri's sign for **Aldrich** shows only if **Horace is dead** too. It closes for good when Aldrich dies. DATA.
9. Then ask Ludleth: he gives Anri's Straight Sword. [74000180, lot 60300]
10. Afterwards Anri turns up hollow and hostile, at the Cathedral if never told, at Smouldering Lake if told. DATA.

- Horace at Smouldering Lake is hostile. Kill him there: Llewellyn Shield, and the Handmaid sells the Executioner set.
- The pilgrim is a statue-like figure among the Church's statues. Killing them gives Chameleon.
- **Best for Londor**: say nothing about Horace. **Best for the sword**: kill Horace, kill the pilgrim, summon Anri.
- Attacking Horace next to Anri turns Anri hostile. Anri's sword also drops from a killed Anri.

### Greirat

1. **High Wall of Lothric**: open his cell with the Cell Key, accept the ring for Loretta. Blue Tearstone Ring. [73000132]
2. **Undead Settlement**: Loretta's Bone is on a hanging corpse. Show it: Curl Up gesture, and you keep the ring.
3. **Trip 1**, Undead Settlement. Agree [74000303]. He's back after **any one boss kill**, with new stock. Safe.
4. **Trip 2**, Irithyll. Offered when Irithyll has been reached. Agree **only when one row below is true**, then kill one boss and load Firelink or Irithyll:

| Rescuer | Must be true at that load (DATA) |
|---|---|
| Siegward | He has his armour back and hasn't yet moved to the Dungeon |
| Patches | He's the merchant in Firelink, Greirat has left, and you told Patches where he went [74000920] |

5. **Trip 3**, Lothric Castle. **Always fatal**. Refuse. His last stock is in the Handmaid's shop with his ashes anyway.

- If he dies: ashes in the Irithyll sewers (trip 2) or Grand Archives (trip 3). The Handmaid gets his stock.
- Easy order: free Siegward's armour, reach Irithyll, send Greirat **before the kitchen talk**, kill one boss, load Firelink, and only then use the kitchen.
- Pontiff may be that boss. FX says not to; the script accepts any boss.
- Killing Greirat makes Patches hostile. DATA.

### Siegward of Catarina

| # | Place | Do | Gives |
|---|---|---|---|
| 1 | Undead Settlement, tower lift | Ride it and step off half way up; talk | |
| 2 | Below, fire demon | Fight it with him; exhaust the talk, toast, second gesture | Siegbräu, Toast, Sleep |
| 3 | Cathedral of the Deep | Open the Cathedral's first shortcut door [63500201] | Moves him to the well |
| 4 | Firelink, Patches | Buy the Catarina set from Patches, or take it from his corpse | Four armour pieces |
| 5 | Well by Cleansing Chapel | Talk, give **all four** pieces, talk again for thanks | Rejoice |
| 6 | Irithyll kitchen, near Distant Manor | Talk, soup and toast | Siegbräu, Emit Force |
| 7 | Irithyll Dungeon cell | Open with the Old Cell Key; talk | Titanite Slab |
| 8 | Profaned Capital | Enter Yhorm's fog. He joins | - |
| 9 | After Yhorm | Last toast, then load the area | Catarina set, Storm Ruler, Pierce Shield |

- **He joins only if** the fire demon toast talk, armour thanks, kitchen talk and cell release are all done. DATA [73100364, 73500105, 73700203, 73900152].
- The kitchen talk then loading the Dungeon moves him to the cell. The Old Cell Key is in Irithyll Dungeon.
- **Yhorm before the cell**: with him freed but not joined, only his gear remains [lot 62140]. Not freed: he stays in the cell.
- The lift talk isn't required by the script. Any one Settlement talk counts.
- Wait for him in Yhorm's room: he must live for the last toast.

### Patches

1. Open the Cathedral's first shortcut door after talking to Siegward in the Settlement. He poses as Siegward. He'll drop the bridge under you by the giants: Patches scene [13500783]. Skipping it is harmless.
2. Meet him near Rosaria. **Forgive** him: Rusted Coin, Prostration.
3. **Firelink tower** (Tower Key, 20,000 from the Handmaid): enter once he's done step 2 or Deacons are dead and the Catacombs visited. He locks you in; there's a way down inside (WEB).
4. He's then a merchant in Firelink. Patches Squat gesture. Rusted Gold Coin or Rusted Coin by your answer.
5. Tell him where Greirat went on trip 2. He saves him and comes back.

- Told about trip 3, he leaves for one boss kill and comes back with Hidden Blessing for sale. DATA. Greirat dies either way.
- Killed: Horsehoof Ring (also in the Handmaid's stock from his ashes).
- He reappears as **Lapp** in the DLC, whatever happened here. DATA: separate flags.

### Sirris of the Sunless Realms

1. Visit Road of Sacrifices, talk in Firelink. [74000750]
2. Dreamchaser's Ashes (Farron) to the Handmaid, talk again: **Darkmoon Loyalty** gesture, needed to join Yorshka. [74000253, 74000751]
3. Answer her sign on the **bridge of Irithyll** and beat **Creighton**. [8200] Talk in Firelink: Silvercat Ring and Blessed Mail Breaker. [74000752]
4. Creighton invades by the graveyard near Church of Yorshka. Do it **before Pontiff** (WEB FX): Dragonslayer's Axe. His mask and Mirrah Chain set lie in Irithyll.
5. Kill Curse-rotted Greatwood **and** Aldrich. Her sign is in the Undead Settlement by Greatwood's arena. Beat **Hodrick**. [8220] Mound-makers insignia, Sunset set, and Sunset Shield later in Firelink.
6. Talk in Firelink and **accept her vow**. [74000755]
7. Her signs: Dragonslayer Armour, Twin Princes (WEB). Kill **Twin Princes**, load Firelink: she's dead. The Handmaid sells the Sunless set; Sunless Talisman drops from her.

- **Offering a Pale Tongue to Rosaria** [73500150] ends the quest at any stage before the last. Before you've met her, she never comes.
- Refusing the vow plus one boss kill makes her hostile in the Settlement pit.
- Creighton can be skipped, but **Hodrick first closes Creighton**, and with him the Silvercat Ring. DATA.
- **Order**: Creighton, ring talk, Pontiff, Aldrich, Hodrick, vow, Twin Princes.

### Ringfinger Leonhard and Rosaria

1. High Wall opened, or Vordt dead: talk in Firelink. Five Cracked Red Eye Orbs. [74000850]
2. **Hold a Pale Tongue** (one lies in the Undead Settlement) and light Cliff Underside or kill Greatwood. Talk: Lift Chamber Key. [74000851]
3. High Wall lift: kill the **Darkwraith** at the bottom. [13000380] Red Eye Orb. Talk. [74000853]
4. **Offer Rosaria at least one tongue.** He moves to her Bed Chamber. Talk. [73500200]
5. Reach the **Profaned Capital bonfire or kill Yhorm**. Load the Cathedral: Rosaria is dead, and the **Black Eye Orb** lies there. [lot 60920]
6. Use it in **Anor Londo**, in the great hall before Aldrich: Soul of Rosaria, Crescent Moon Sword, Silver Mask. The Handmaid sells his set.

- Soul of Rosaria makes **Bountiful Sunlight**. DATA: no other source. Turning it in ends its other use.
- **No quest conflict if ordered**: step 4 can wait until Sirris is finished, because Twin Princes and Yhorm being dead doesn't close it. DATA; not tested in play.
- Rosaria's death stops respec and offerings. Do **all tongue ranks and every respec before step 5's load**. INFERRED: her script accepts an item while she's dead, so her soul probably revives her, at the cost of the miracle.
- Applause gesture from him. If killed early he drops the key and mask.

### Irina and Eygon of Carim

1. **Undead Settlement**, past the sewer. Buy the **Grave Key** (Mortician's Ashes, 1,500). Talk to Eygon outside, then Irina: accept and touch her. Prayer gesture. [73100130]
2. Firelink: give her the light tomes (Carim, Lothric). **Buy only light spells.**
3. All **ten** light spells bought and no dark one: she becomes the tower's Fire Keeper. [stage 6]
   Heal, Replenishment, Caressing Tears, Homeward, Med Heal, Tears of Denial, Force, Bountiful Light, Magic Barrier, Blessed Weapon.
4. Eygon: Abyss Watchers dead, talk in Firelink. Sign at Dragonslayer Armour (WEB). After that boss he's dead and the Handmaid sells Morne's set. [3 and 9308]

- **One dark spell bought from her** starts the other path; then her begging talk [74000351]: she and Eygon move to Iudex Gundyr's arena. He's hostile: Morne's Great Hammer, Moaning Shield. She comes back afterwards.
- Handing her a dark tome without buying is safe. It lies beside her in the tower afterwards.
- **Morne's Great Hammer and Moaning Shield** drop only from Eygon himself. On the light path his corpse in Irina's cell holds both once the Dragonslayer Armour is dead (corrected 2026-12-31, factcheck-83-100.md).
- If Irina dies, Eygon turns hostile.

### Orbeck of Vinheim

1. **Road of Sacrifices**, ruin by Crucifixion Woods. Needs **10 Intelligence**, rings count. Promise scrolls.
2. **Any scroll within six boss kills** or he leaves. One is enough for the whole game. DATA.
3. Scrolls: Sage's and Golden (Farron), Logan's (hostile mage near the Profaned Capital), Crystal (Grand Archives).
4. Buy Aural Decoy, Farron Flashsword, Spook, Pestilent Mist: Slumbering Dragoncrest Ring and Silent Ally.
5. Young Dragon Ring after enough spells and one scroll. [74000582]
6. All 24 spells: he says goodbye and leaves. With Twin Princes dead his body lies in the Grand Archives. Clandestine Coat at the Handmaid.

### Cornyx of the Great Swamp

- **Undead Settlement**, caged below the settlement, near Cliff Underside. Accept him. Pyromancy Flame, Welcome gesture.
- Tomes: Great Swamp (Farron), Carthus (Catacombs), Izalith (Smouldering Lake). He never leaves by script.
- WEB: summon **Great Swamp Cuculus** for Old Demon King. Then his set and Spotted Whip appear at his old cage.

### Karla

- **Irithyll Dungeon**. Cell opens with the **Jailer's Key Ring**, found lower down in the Dungeon area (DATA; WEB: reached from the Profaned Capital side).
- Takes Quelana and Grave Warden tomes, and the Deep and Londor tomes for the five dark miracles.
- Never leaves by script. Her set is sold through Prisoner Chief's Ashes, so **don't kill her for it**.

### Hawkwood the Deserter

1. Talk in Firelink from the start. Collapse gesture.
2. After Greatwood **or** Crystal Sage: Heavy Gem.
3. After **Abyss Watchers**: Farron Ring. Talk to the end [74000808]; he leaves. His shield lies at the graves, and Andre has Hawkwood's Swordgrass.
4. Take the Twinkling Dragon Torso Stone on Archdragon Peak and keep it. DATA: the quest needs the talk of step 3 done and that stone held. Load Firelink, talk to Andre.
5. Duel at Abyss Watchers' arena: **Twinkling Dragon Head Stone**.

- WEB: losing the duel costs you the stones; beat him again to get them back. Fight it only when ready.
- Skipping his gifts before Abyss Watchers loses the Heavy Gem talk only. DATA: the prize lies there if not picked up at once.

### Fire Keeper and Ludleth

- **Eyes of a Fire Keeper**: Untended Graves, behind the illusory wall in the dark Firelink. Hand them to the Fire Keeper for the End of Fire ending.
- Killing her while she holds them returns the eyes; she comes back. DATA [14005602].
- **Fire Keeper Soul**: Firelink tower (Tower Key). Given to her, she can remove Dark Sigils for souls. **Never do that on the Londor route**: one cure sends Yuria away.
- **Ludleth**: bring the Transposing Kiln (Curse-rotted Greatwood). He's killable but revives. He drops the Skull Ring. WEB: after all lords are seated he can also be found dead with it.
- **DATA: after the Kiln of the First Flame is opened [14000110] he is dead.** Transpose first. Boss souls carry into the next cycle, transposition returns there.

### Emma, Dancer and Yorshka

- **Emma**, High Wall: talk before Vordt for the Lothric banner, and again for **Way of Blue**. She dies when both Aldrich and Yhorm are dead, and drops it if you missed it. [711]
- **Killing Emma early** opens the Dancer fight at any level. It also skips Emma's last talk. Not needed for anything.
- **Yorshka**, tower off Anor Londo, reached by an invisible path: swear for **Blade of the Darkmoon**. **You must know the Darkmoon Loyalty gesture**: DATA, her join prompt is only offered with it [6081], and Sirris's step 2 is its only source found. Killed, she drops her chime and the insignia, and ends Darkmoon ranks for the cycle.

### Ashes of Ariandel characters

| Who | Where | What matters |
|---|---|---|
| Slave Knight Gael | Cathedral, Cleansing Chapel | Accept to enter Ariandel. If killed he returns. **Gone from there once the Dreg Heap is visited**; the painting stays open (DATA, FX) |
| Sir Vilhelm | Chapel door, later Corvian Settlement library | Must be killed: Contraption Key, Onyx Blade. His set is in the fly basement |
| Sister Friede | Ariandel Chapel | **Talk before moving the statue: Chillbite Ring.** Her fight removes her |
| The Painter | Locked in the settlement library, later the chapel attic | Freed with the Contraption Key. Then show flame: beat Friede |
| Corvian settler | Ariandel | Agree to burn the world; talk only |
| Livid Pyromancer Dunnel | Bottom of the root path, only when embered | Floating Chaos |

- Gael's sign for Friede: left of the altar gate, phase two (WEB FX). Closed once Demon Prince is dead.
- After Gael's fight bring **Blood of the Dark Soul** to the Painter: Titanite Slab and the end of the DLC story. DATA [lot 65400].
- Friede and Vilhelm greet a Lord of Hollows differently. No reward hangs on it.

### Ringed City characters

**Amnesiac Lapp** (Patches). Rewards: Siegbräu, Titanite Slab, Lapp's set, Champion's Bones, Patches Squat.

1. Dreg Heap, first bonfire side: talk twice. [75000101]
2. Earthen Peak Ruins: talk until he mentions treasure. [75000103] It's one Titanite Slab in the swamp. Fetch it and talk, or leave it and he brings it. **One slab either way.** DATA.
3. Toast with him [75000104], then beat **Demon Prince**.
4. Ringed Inner Wall: talk and toast. [75100201]
5. Above Ringed City Streets: tell him where the **Purging Monument** is. [75100206] It's down in the swamp.
6. Go to the Shared Grave and look over the edge. He kicks you down. Go back: his set and bones lie there. [lot 66230]

- **Deadline: tell him before you start Gael's fight.** After it, if you've spoken twice without telling him, he's hollow and hostile. [15110801]
- Champion's Bones: use not checked here.

**Shira, Knight of Filianore**. Rewards: Sacred Chime of Filianore, Titanite Slab, Crucifix of the Mad King, set.

1. Locked room off Ringed City Streets: name a god, accept her request. Chime. [75100155]
2. Knock Midir off his bridge, talk to her, go down behind the statue. Her sign is near his door.
3. After **Midir** return: Titanite Slab.
4. **Touch Filianore's egg only after that.** It ends the quest: she's hostile afterwards by Filianore's Rest. [15100500]
5. Kill her there: Crucifix. If steps 1 or 3 were missed she also drops the chime and slab. Her set is in her old room. **Nothing is lost for good.** DATA.

**Stone-humped Hag**, Dreg Heap: sells until you touch the egg, then she's gone. Her ashes (Old Woman's Ashes) go to the Handmaid; killing her gives them at any time.

**Halflight**: offline the Church of Filianore has the NPC version (INFERRED). Beating it gives Spears of the Church.

**Argo, the locust preachers, the Pygmy**: talk only; no item lot found in their scripts.

## Endings

| Ending | Achievement | How | Conditions |
|---|---|---|---|
| To Link the First Flame | Yes | Touch the bonfire after Soul of Cinder | Not the Lord of Hollows |
| The Usurpation of Fire | Yes | Same bonfire | Rite done with Anri, eight sigils |
| The End of Fire | Yes | Use the **Fire Keeper's sign** in the arena, wait | Eyes given to her |
| Unnamed variant | **No** | Attack her during that scene | As above |

DATA: event 14100101 holds the first two, 14100100 the last two. The variant sets [9923] with no achievement call.

**Fewest playthroughs: three.** Each ending needs its own Soul of Cinder kill in its own cycle. After an ending you may stay in the cycle and start the next one from Firelink (general knowledge, not checked here), so the DLCs can wait until then.

Suggested order, INFERRED:

| Cycle | Ending | Quests to carry | Why |
|---|---|---|---|
| 1 | Usurpation | Yoel, Yuria, wedding; Siegward, Sirris, Leonhard, Greirat, Orbeck, light Irina | Needs the most attention; early draws give five free levels |
| 2 (NG+) | End of Fire | Anri with Aldrich; Eygon's hammer and shield | Anri's sword from Ludleth |
| 3 (NG++) | Link the Fire | Anything missed, second transpositions | Shortest story path |

A player who finds the Londor chain too much at first can swap cycles 1 and 2. Nothing locks the order.

## Covenants

Join by equipping the insignia. Changing covenant costs nothing and loses no progress, so join each for its achievement and switch. DATA: the join items are plain rings of the covenant type.

| Covenant | Insignia | Can it be lost? | Token | Turn in at |
|---|---|---|---|---|
| Way of Blue | Emma, High Wall | No, she drops it | - | - |
| Blue Sentinels | Horace, by talk or drop | Only by never meeting him | Proof of a Concord Kept | Yorshka |
| Blade of the Darkmoon | Yorshka, needs Darkmoon Loyalty | No, she drops it, but killing her ends the ranks | Proof of a Concord Kept | Yorshka |
| Warrior of Sunlight | Undead Settlement, world pickup (spot not traced) | No | Sunlight Medal | Altar of Sunlight, Lothric Castle |
| Mound-makers | Hodrick in the pit, or the Sirris fight | **Yes** | Vertebra Shackle | Sacrificial Altar, the pit |
| Rosaria's Fingers | Rosaria | Only if she's dead | Pale Tongue | Rosaria |
| Watchdogs of Farron | Old Wolf, Farron Keep | No | Wolf's Blood Swordgrass | Old Wolf |
| Aldrich Faithful | Archdeacon McDonnell, hidden room, Water Reserve | Kill him and ranks go | Human Dregs | McDonnell |
| Spears of the Church | After Halflight | No | Filianore's Spear Ornament | Divine Spear Monument |

**Mound-makers.** Before Greatwood's floor breaks: in the Undead Settlement find the **friendly** hollow with a cage on its back, past the rooftops, and examine the cage. Hodrick is below. DATA: the broken floor removes him [13100820]. After that only Sirris's Hodrick fight gives it. Do the cage first; it's one short trip.

### Ranks

| Covenant | 10 tokens | 30 tokens |
|---|---|---|
| Warrior of Sunlight | Sacred Oath | Great Lightning Spear |
| Blue Sentinels, Darkmoon (shared) | Darkmoon Ring | Darkmoon Blade |
| Mound-makers | Bloodlust | Warmth |
| Rosaria's Fingers | Obscuring Ring | Man-grub's Staff |
| Watchdogs of Farron | Old Wolf Curved Sword | Wolf Ring, Wolf Knight's Greatshield |
| Aldrich Faithful | Great Deep Soul | Archdeacon's Great Staff |
| Spears of the Church | Young Grass Dew | Divine Spear Fragment |

Counts are WEB (WD). DATA confirms each reward and that these are its only source. Yorshka also gives the Darkmoon Ring if you show her Gwyndolin's finger. [2136, 73700106] No lot, drop or shop holds that item, so it looks cut. DATA.

### Offline sources and time

Chances are the base values in the item lots (DATA). Item discovery multiplies them: Crystal Sage's Rapier, Covetous Gold Serpent Ring, Symbol of Avarice and a Rusted Coin together reach roughly three to four times the base. **Hours are INFERRED** from about four times base and a fast character. Luck varies a lot: allow double.

| Token | Fixed per cycle (DATA) | Drops from (base chance) | For 10 | For 30 |
|---|---|---|---|---|
| Sunlight Medal | 1, Dragon Barracks | Lothric Knights in Lothric Castle, 2% | 1 h | 2-3 h |
| Proof of a Concord Kept | 2, Church of Yorshka and Anor Londo | Silver Knights in Anor Londo, 1% | 1-2 h | 4-6 h |
| Vertebra Shackle | none found, 1 from Hodrick's invasion (WEB) | Carthus skeletons, 1% | 1-2 h | 3-5 h |
| Pale Tongue | 3: Settlement, Cathedral, Rosaria's side | Darkwraiths, **5%**: three at Farron, one below the High Wall | 1 h | 2-3 h |
| Wolf's Blood Swordgrass | 1, near the Old Wolf | Farron ghrus, 1-2% | 1 h | 2-3 h |
| Human Dregs | 1, Water Reserve | Deacons near Aldrich's side, 1-2%, about 17 together | under 1 h | 1-2 h |
| Filianore's Spear Ornament | 1, Ringed Inner Wall, plus the boss event | Ringed Knights, 1% | 2-3 h | 5-8 h |

- WEB player reports for Proofs run from two in three hours to thirty in three to four hours.
- Fixed tokens return each cycle and turned-in progress carries over (WEB WD). Three cycles hold six Proofs and nine Tongues.
- Killing Aldrich doesn't remove the deacons or knights by any script seen. INFERRED.
- **Priority**: ranks that give spells or rings (Sacred Oath, Great Lightning Spear, Darkmoon Ring and Blade, Warmth, Great Deep Soul, Obscuring Ring, Wolf Ring). Bloodlust comes on the way. Man-grub's Staff, Archdeacon's Great Staff and Spears are only for complete weapons.
- Nothing needs online play.

## NPC invaders

Embered, with the area's boss alive, unless said otherwise (WEB FX). Items DATA, places WEB unless marked.

| Invader | Area | Closes when | Gives |
|---|---|---|---|
| Holy Knight Hodrick | Undead Settlement, bridge near Dilapidated Bridge | Greatwood dead | Vertebra Shackle |
| Yellowfinger Heysel | Crucifixion Woods by the crabs; again at Farron Keep | Area bosses dead | Heysel Pick, Xanthous Crown |
| Longfinger Kirk | Cathedral, ground floor between the giants | Deacons dead | Barbed Straight Sword, Spiked Shield. Thorns set then in Rosaria's room |
| Knight Slayer Tsorig | Catacombs, dead end with rats | Wolnir dead | Knight Slayer's Ring. Also stands at Smouldering Lake: Fume Ultra Greatsword, Black Iron Greatshield |
| Creighton | Irithyll, graveyard | Pontiff dead | Dragonslayer's Axe |
| Alva | Irithyll, on the path to the Dungeon | Unknown | Murakumo. Set by Karla's cell |
| Londor Pale Shade | Farron Keep, then Irithyll | Abyss Watchers; Pontiff | Manikin Claws. Set in Firelink after both |
| Daughter of Crystal Kriemhild | Untended Graves | Champion Gundyr dead (INFERRED) | Souls |
| Livid Pyromancer Dunnel | Ariandel, below the fly room | Unknown | Floating Chaos |
| Silver Knight Ledo | Ringed City, swamp tower | Any form, ember not needed | Ledo's Great Hammer |
| Moaning Knight | Ringed City, tunnels by the Streets | Same | Blindfold Mask |
| Seeker of the Spurned (Alva) | Ringed City, by Shira's bridge | Same | Wolf Ring +3 |

- Fighting embered before each boss is therefore a checklist item for Kirk, Tsorig, Creighton and Hodrick.
- **Pale Shade needs Yuria lost**: use a cycle after the Usurpation one, take five sigils, then let the Fire Keeper cure them. That must happen **before Abyss Watchers** for the first fight, and Yoel's early draws allow it. INFERRED order; he sells no spell or ring, so skip it if only achievements matter.

## Ashes, tomes and scrolls

### Umbral ashes for the Shrine Handmaid

| Ashes | Where (DATA, nearest bonfire) | Unlocks |
|---|---|---|
| Mortician's | Undead Settlement, Cliff Underside | Grave Key, Ember 3, Alluring Skull |
| Dreamchaser's | Farron Keep, Old Wolf | Life Ring, Titanite Shard. Sirris step |
| Paladin's | Cathedral, first bonfire | Lloyd's Shield Ring |
| Grave Warden's | Catacombs | Carthus Rouge, Ember 3 |
| Excrement-covered | Irithyll sewer | Small stock |
| Easterner's | Anor Londo side | Eastern set, Washing Pole, Wood Grain Ring, **endless Large Titanite Shards** |
| Prisoner Chief's | Irithyll Dungeon | Karla's set |
| Xanthous | Irithyll Dungeon | Xanthous set |
| Hollow's | Firelink, outside | Ring of Sacrifice 3 |
| Dragon Chaser's | Archdragon Peak, Great Belfry | Ember 6, Titanite Scale, **endless Twinkling Titanite** |
| Captain's | Ariandel, Rope Bridge Cave | Millwood set |
| Old Woman's | Stone-humped Hag, Dreg Heap | Splitleaf Greatsword, blessings |
| Greirat's, Cornyx's, Irina's, Orbeck's, Patches', Karla's, Yuria's | Left on death | That NPC's stock |

Placed ashes can't be missed.

### Tomes and scrolls

| Item | Where (DATA) | Give to |
|---|---|---|
| Braille Tome of Carim | Road of Sacrifices, Halfway Fortress | Irina |
| Braille Tome of Lothric | Lothric Castle, Dragon Barracks | Irina |
| Deep Braille Divine Tome | Mimic near Rosaria's Bed Chamber | **Karla** |
| Londor Braille Divine Tome | Yuria, 50 souls; Handmaid with her ashes | **Karla** |
| Great Swamp, Carthus, Izalith Pyromancy Tomes | Farron Keep; Catacombs; Smouldering Lake | Cornyx |
| Quelana, Grave Warden Pyromancy Tomes | Smouldering Lake; also near Wolnir | Karla |
| Golden, Sage's, Logan's, Crystal Scrolls | Farron twice; near the Profaned Capital; Grand Archives | Orbeck |

- **Without Yuria there's no Londor tome** in that cycle. Buy it even if you then leave her path.
- If the tome keeper dies, their ashes carry the stock over.

### Sets the Handmaid sells after a death or boss

Bosses: Dancer, Ancient Wyvern (Dragonscale), Crystal Sage (hat), Abyss Watchers (Undead Legion, Wolf Knight), Twin Princes (Lorian), Aldrich (Smough), Wolnir (crown), Champion Gundyr, Soul of Cinder (Firelink), Friede (Ordained).
NPCs: Yuria, Sirris, Leonhard, Orbeck, Eygon, Anri (Elite Knight), Horace (Executioner), Lapp, Tsorig (Black Iron), and two hostile phantoms at the Grand Archives (Faraam, Black Hand). All four cinders placed: one Titanite Slab. DATA.

## Deadlines by area

| Area | Before | Do | Or lose (this cycle) |
|---|---|---|---|
| High Wall | - | Free Greirat; Emma's Way of Blue | Nothing at once |
| Undead Settlement | Greatwood's floor breaks | Cage to Hodrick; Hodrick invasion | Mound-makers until Sirris; Vertebra Shackle |
| Undead Settlement | Leaving | Siegward and fire demon toast; Yoel; Cornyx; Irina and Eygon talks | Siegward at Yhorm; Usurpation |
| Road of Sacrifices | Crystal Sage, Deacons | Anri and Horace talks; recruit Orbeck | Blue Sentinels talk; Anri chain |
| Anywhere | 6th boss after recruiting Orbeck | One scroll | Orbeck, two rings, a gesture |
| Farron Keep | Abyss Watchers | Hawkwood's gem; Heysel; Pale Shade if wanted | Those fights |
| **Catacombs** | **First step inside** | **Five draws from Yoel** | **Yuria, Usurpation, Londor tome** |
| Cathedral | Deacons | Kirk invasion | Barbed Straight Sword, Spiked Shield, Thorns |
| Cathedral | Any tongue offering | Sirris's whole quest | Sirris, Silvercat Ring |
| Catacombs | Wolnir | Both Anri talks; Tsorig invasion | Anri; Knight Slayer's Ring |
| Irithyll | Kitchen talk | Greirat out and back | Greirat's rescue by Siegward |
| Irithyll | Pontiff | Creighton twice; Anri in the Church; pilgrim choice | Dragonslayer's Axe; Anri route |
| Anor Londo | Aldrich | Summon Anri; Creighton done before Hodrick | Anri's sword from Ludleth |
| Profaned Capital | Yhorm | Siegward out of his cell, all talks | Last toast |
| Profaned Capital | Its bonfire, or Yhorm, once a tongue is offered | Respecs and tongue ranks | Rosaria's services |
| Lothric Castle | Dragonslayer Armour | Eygon's Firelink talk | His sign |
| Lothric | Twin Princes | Sirris's vow | Her last summon, Sunless set |
| Firelink | Opening the Kiln | All transpositions, Anri's sword | Ludleth |
| Kiln | Touching the bonfire | Decide the ending | The other endings |
| Ariandel | Friede's fight | Chillbite Ring | The ring's plain source |
| Ringed City | Filianore's egg | Shira's slab, Hag's shop | A calm hand-in only |
| Ringed City | Gael | Tell Lapp about the monument | Lapp's set, Bones, gesture |

## Choices that exclude each other

| One | Other | Way out |
|---|---|---|
| Wedding | Anri beats Aldrich | Separate cycles |
| Any tongue offered early | Sirris | Finish Sirris first |
| Curing sigils | Yuria | Separate cycles |
| Dark spells from Irina | Tower Fire Keeper Irina | Karla for the dark five |
| Eygon's hammer and shield | Light Irina with Eygon alive | Later cycle |
| Soul of Rosaria as miracle | Reviving Rosaria | Miracle; she's back next cycle |
| Yuria content | Pale Shade | Separate cycles |
| Each boss soul's two or more results | Each other | One per cycle |

## New Game Plus

- Reset: every NPC, quest, boss, shop stock and world item. DATA: the ending flags reset with the cycle (INFERRED from the achievements being collectable in sequence).
- Kept: gestures, spells, gear, covenant progress, insignias (WEB).
- Tomes, scrolls and ashes: handed in again each cycle (INFERRED).

## Conflicts

| Topic | Says | Verdict |
|---|---|---|
| Orbeck's patience | FX 6 bosses, WD 4 | DATA: 6 |
| Sirris and Rosaria | WD quest page: equipping the covenant ends it. WD Sirris, FX: offering | DATA: offering |
| Leonhard's last trigger | WD page: Yhorm. WD quest page: Profaned Capital bonfire and Aldrich | DATA: that bonfire **or** Yhorm |
| Greirat's second trip | FX: don't use Pontiff as the boss | DATA: any boss; the rescuer's stage decides |
| Patches saving Greirat | FX: armour must not have been bought | DATA: only being told counts |
| Creighton in Sirris's quest | Wikis: required | DATA: skippable, but lost after Hodrick |
| Telling Anri about Horace | Wikis vary | DATA table above |
| Sigil draws | WD: hollowing 0, 2, 6, 12, 15. FX: every two deaths | DATA: 0, 2, 6, 12, then when the character counts as hollow (15 by WEB) |
| Hodrick's sign | WD: three Lords dead | DATA: Greatwood and Aldrich dead |
| Shackle from Hodrick | FX, SN list it | DATA: event 13105173, on his death, lot 4530 |

## Unknown

| Item | Tried | Left |
|---|---|---|
| Young Dragon Ring's spell count | Orbeck's talk script | The threshold variable |
| When Yuria's gear appears in Firelink | Event flags | Seen as tied to the Soul of Cinder fight; check in play |
| Whether Anor Londo's Leonhard fight works long after Aldrich | Events show no block | In play |
| Alva's and Kriemhild's closing boss | FX, SN | In play; do them on first pass |
| Eygon's gear on the light path | Lots show drops only | In play |
| Token hours | Data chances plus my lap estimates | In play |
| Where Chillbite Ring goes if you miss Friede's talk | A fallback lot exists [65500] | Its condition |
| Pages that failed | FX quest index, Leonhard, Mound-makers, Invaders; WD endings, invaders | 404, not blocked |

## Corrections from the late reread (2026-12-31)
- Patches' bridge scene in the Cathedral needs, in the same playthrough, the front doors open **and** one Siegward talk in the Undead Settlement (event script). Without it the bridge stays down and the way on is through the flooded hall. Not harmless to skip. Phases 72, 74, 92 and 93 cover it.
