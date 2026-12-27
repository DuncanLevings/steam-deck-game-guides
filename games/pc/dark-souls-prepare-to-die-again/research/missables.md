# Questlines, covenants and missables (PTDA 9.4.2)

Written 2026-12-26. Nothing here has been checked in play.

**Labels.** DATA = the mod's own event scripts, dialogue scripts, item lots and shop rows. WIKI = `source-notes/wiki/`. VANILLA = the base pack's `missables.md` / `systems.md`. INFERRED = my reading of data that does not state it outright. Numbers in [brackets] are event ids, flags or lots, for re-checking.

**How "unchanged" was tested.** Dialogue scripts were decoded for both versions and compared by command and flag; event scripts were compared instruction by instruction. Classic questlines below are the vanilla logic unless marked **MOD**. Because the same scripts are now decoded, several open conflicts in the base pack are settled here (see section 8).

**Cycle names.** NG = first run, NG+ = second or later [11812000], NG++ = third or later [11812040].

## 0. What changes the route

1. **Gwyn's death no longer starts the next cycle.** You return to Firelink with the Ticking Trinket [2720]; using it starts the next cycle. All clean-up can wait until after Gwyn, except what a boss death or choice has closed. DATA
2. **Killing Gwyndolin turns Anor Londo dark** [11510900 sets 11510400], so Gwynevere and Princess's Guard close with him. Join Princess's Guard and finish Blade of the Darkmoon first. DATA
3. **The Four Kings quest needs Gwyndolin dead while the Kings still live.** It fixes the order: Gwynevere and Gwyndolin covenants, Kings visit, Gwyndolin, Kings visit, Kings fight. DATA
4. **Quelana needs the Eye of Chaos** (Ceaseless Discharge), not a +10 flame, and still needs Bed of Chaos alive. DATA
5. **Never use or sell a Soul of a Scorched Knight.** All eight go to the Parish altar. DATA + WIKI
6. **Every covenant rank can be reached offline.** Oswald sells the Medals, Eyes and Souvenirs without limit. Forest Hunter's gifts are the exception. DATA
7. **Eleven boss drops, a set of upgraded rings and three spells or shop rows exist only from NG+**, and some only later (section 5). Three playthroughs cover the drops and pickups; Oswald's +3 rings need a fourth (INFERRED, section 5). DATA

## 1. Questlines

### 1.1 Oscar (restored) MOD

| Step | Where | Trigger and result | Source |
| --- | --- | --- | --- |
| 1 | Undead Asylum | Estus Flask and F2 East Key, then he dies, as in vanilla. A bandit takes his place on the return visit and drops the Rusted Iron Ring [7020]. The Crest Shield is now a separate pickup in the Asylum [1810350] | DATA |
| 2 | Darkroot cliffside bonfire (213.8, -3, 32.2) | Talk until he offers to join forces and then rests. The **first** full conversation is the one that counts [11202050] | DATA |
| 3 | Sif | With step 2 done, he joins when Sif falls to 80% health [11202100] | DATA |
| 4 | Same arena, after Sif | He sits down. Talk: Divine Blessing in NG, **Life Ring+1 in NG+** [11202110] | DATA |
| 5 | Kiln, straight after Gwyn | He fights you. Lines differ by side taken (830). You cannot die here: at 1% health or on his death the ending continues either way [11800001] | DATA |

- **Fails:** striking him in Darkroot makes him hostile [11202040]. Dying to him makes him leave [11202070]; killing Sif while he is hostile does too. Killing him [11202080] also removes the Kiln fight.
- **Closed by:** Sif's death before step 2.
- **NG+ Izalith invader version** (section 7): appears if you attacked him in Darkroot, or if flag 830 is off (INFERRED: Kaathe's side not taken). Once he has invaded, the Darkroot Oscar is gone [11412091]. Do Darkroot and Sif before Izalith in NG+.
- WIKI bug: using a Homeward Bone after beating him in the Kiln spawns two hostile copies.

### 1.2 Black Knights: Soul of a Scorched Knight MOD

- Eight knights drop one soul each, guaranteed. DATA maps: Burg and Parish 3, Asylum return 2, Darkroot 1, Catacombs 1, Tomb of the Giants 1.
- WIKI places: Parish, by the Claymore; two in Lower Burg (near the female merchant, and behind Griggs's house); two in the Asylum on the return trip; Catacombs bonewheel area; Tomb, by the Effigy Shield; Darkroot, behind the sealed door on the cliff above the Hydra.
- Offer them one at a time at the Parish altar where Rhea stands in vanilla. All eight: **Ember of Valor** (reusable return to the last bonfire) and a **Titanite Slab** [11012070].
- **Fails for the cycle:** using, feeding or selling one. WIKI
- The souls offered also decide which Kiln knights stand there [11802030]; the flags clear when the reward is given. DATA

### 1.3 Four Kings and the New Londo Reaver MOD

1. Get the Key to the Seal: Ingward gives it after you hold the Lordvessel; killing him also gives it, earlier.
2. Enter the Abyss wearing the mod's Abyss protection (WIKI: Onyx Abyss Ring or Dark Mask, plus the Abysswalker effect from the Covenant of Artorias or the Abysswalker Greatsword). Walk within 15 m of a King **without hitting any**: they tell you to kill Gwyndolin [11600240].
3. Kill Gwyndolin.
4. Return the same way: **New Londo Reaver** [1600550] and the stronger Onyx Abyss Ring [11600260].
- **Fails:** a King damaged, or the Kings killed, before step 4. A later cycle fixes it. DATA
- The Onyx Abyss Ring is a New Londo pickup [1600310].

**Voracious Executioner Smough.** If Anor Londo is dark before Ornstein and Smough are fought, this boss replaces them. The Lordvessel then comes from a stand-in. It gives the Soul of Smough but not Ornstein's. This is an alternative within a run, not an addition to the normal fight. DATA

### 1.4 Solaire (vanilla logic, now decoded)

| Step | Condition in the scripts |
| --- | --- |
| 1 Undead Burg | Talk past the Hellkite bridge and accept: White Sign Soapstone [1000] |
| 2 Anor Londo bonfire | Appears after step 1. **Talk to him** [11510594], or he never moves on |
| 3 Sunlight Altar | Appears after step 2 |
| 4 Izalith | Moves on when Demon Firesage dies [11410901]. In NG+ that means both Salaman and Carmina. MOD |
| 5 The decision | Decided when **you** enter the shortcut area in front of him. Red-eyed bug already dead: he is saved [1003]. Alive: he turns hostile [1002] |
| 6 After saving him | Talk [11410595]: his sign appears for Gwyn |

- Kill the red-eyed bug (drops the Sunlight Maggot) before walking to him.
- The door from the Demon Ruins side opens with Chaos Servant rank 2 (30 Humanity) **or** the Key to Izalith from Eingyi, 50,000 souls [11410340]. MOD

### 1.5 Siegmeyer and Sieglinde

| # | Place | Needed | Reward |
| --- | --- | --- | --- |
| 1 | Sen's gate, then the ledge inside | Talk. Turn the boulder lever at least once after talking [11500850] | none |
| 2 | Anor Londo, room with three Silver Knights | Kill all three, talk | Life Ring [1010] (Tiny Being's Ring slot) |
| 3 | Firelink | Talk | **Emit Force** [1060] on "yes"; "no" gives nothing. The Speckled Stoneplate Ring comes only when he dies or the pit fails: run 3, optional step in Sen's |
| 4 | Blighttown swamp | Give moss | Pierce Shield [1040] |
| 5 | Archives garden | **The golden golem holding Sieglinde only appears once Siegmeyer has reached Blighttown** [11700538] | Free her, talk |
| 6 | Firelink | Talk to Sieglinde | none |
| 7 | Izalith pit | Talk, let him jump, help kill all four Chaos Eaters with him at 50% health or more | alive |
| 8 | Firelink, then Ash Lake | Talk to Sieglinde again, then at Ash Lake | **Titanite Slab and full Catarina set** [1250] MOD (vanilla: slab only) |

- **Fails:** he ends the pit under 50% health; all four Eaters die before he jumps; you attack him. Dead or done, he leaves the Speckled Stoneplate Ring. DATA
- **NG+ variant** MOD: with the Ash Lake meeting ready, a hostile Siegmeyer waits there and drops the slab and set, with Sieglinde present [1320219, 1320221]. DATA

### 1.6 Emit Force has two sources MOD

- On the Taurus bridge a hollow knight stands in your way; hurting him brings Taurus. When he is at 70% health or less and Taurus at 90% or less, he turns on Taurus. **If he is alive when Taurus dies you get Emit Force** [1010530]. DATA + WIKI
- Siegmeyer's Firelink talk gives it as before.

### 1.7 Logan and Griggs

1. Free Griggs in Lower Burg (Residence Key, now a Burg pickup, not sold). He moves to Firelink.
2. Free Logan in Sen's Fortress (Cage Key). He moves to Firelink.
3. Logan leaves Firelink after a certain talk there, or when you enter his Archives prison area [11700530].
4. Free him in the Archives, or **kill Seath while he is caged: the script then puts him in the library too** [11700532]. His shop is not lost.
5. After Seath is dead, his stock is bought out and you have talked to him again, he goes hollow by the first Seath arena [11700533]. Drops **White Dragon Breath** and the Tin Crystallization Catalyst.
6. Griggs goes hollow in Sen's once Logan has left Firelink and Griggs's stock is bought out.
- **Closed by:** killing Logan before buying his stock.

### 1.8 Rhea, Vince, Nico, Petrus

1. Capra Demon dies: the group arrives at Firelink [11020559].
2. They leave when Petrus tells you so in talk, or **when you walk into Pinwheel's room** [11300005].
3. Tomb of the Giants: kill hollow Vince and Nico, talk to Rhea: **Replenishment** [1210].
4. She moves to the Parish and sells miracles [shop 4200s].
5. Bought out, she later appears hollow in the Archives [724].
- **Death rule** [690, 11010537]: counting starts when she reaches the Parish. **Two or more main bosses** killed after that, with Petrus alive, and she dies. The list is every numbered boss, including Pinwheel, Four Kings, Seath and Gwyn. Bosses already dead do not count.
- **Killing Petrus stops it.** So does buying her out at once. DATA
- She drops the Pendant and Ivory Talisman. A second Pendant lies in the Kiln [1800052].
- The Black Knight altar is beside her; both can be used (INFERRED).

### 1.9 Laurentius, Eingyi, Quelana, Quelaag's Sister

- **Laurentius:** free him in the Depths (roll into the barrel). Firelink: Pyromancy Flame, shop. He leaves for Blighttown and goes hollow once you hold **any** Quelana or Chaos pyromancy **and** tell him the source [720 + 11020103]. Buy first; answer no.
- **Eingyi:** as vanilla (Poison Mist 10,000, Toxic Mist 25,000), plus Key to Izalith 50,000. MOD
- **Quelana** MOD: appears when you hold the Eye of Chaos [261], a guaranteed drop from Ceaseless Discharge.
  - **Bed of Chaos dead before you have talked to her: gone for the cycle** [11400539].
  - After Bed of Chaos: Fire Tempest [1300], then she leaves for good after your last talk. Buy everything first.
  - Endless Fireball (10,000) is locked until NG+.
- **Quelaag's Sister:** killing her gives a Fire Keeper Soul and closes the covenant.

### 1.10 Lautrec and Anastacia

1. Free him in the Parish (Mystery Key). If you don't, he frees himself once the Gargoyles are dead.
2. Firelink: Sunlight Medal [1150].
3. He kills Anastacia when **either** both Fire Keeper Souls (Parish and Blighttown) have been picked up, **or Sen's Fortress has opened** [11020410].
   - **NG+ change:** Sen's opens at the **first** bell, so this comes earlier. MOD
4. Take the Black Eye Orb in her cell [2034].
5. Use it in Anor Londo: kill him for her soul, 5 Humanity and the Ring of Favor and Protection. The invasion script has no condition on Ornstein, Smough or darkness.
6. Return the soul to revive her.
- **Closed by:** killing him earlier. That keeps Anastacia alive but gives up the invasion. The ring is still his drop.

### 1.11 Ingward, Crestfallen, Patches, Domhnall, Shiva

| Who | Logic | Closed by |
| --- | --- | --- |
| Ingward | Key to the Seal once you hold the Lordvessel. After the Four Kings and a talk, he moves to Firelink. Sells **Ring of the Cursed**, 8,000 MOD | Death. If you lack the key, a stand-in drops it [11602170] MOD |
| Crestfallen | Leaves Firelink after his last talk, hollow in New Londo | nothing found |
| Patches | Catacombs bridge, then the Tomb pit, then Firelink **after Nito dies** | Killing him |
| Domhnall | Depths, then Firelink after **both** bells. Sells the Master Key, 5,000 MOD. Artorias's armour is no longer sold MOD | Killing him |
| Shiva | Forest Hunter member, talk in Darkroot; then Blighttown shop. Drops Murakumo and Iron Round Shield; his guard drops the Dark Wood Grain Ring | Betraying Forest Hunter. Murakumo and the ring's owner are otherwise still there to fight |

### 1.12 Dusk, Elizabeth and entering the DLC MOD

- **The Hydra is no longer required.** The golden golem [1200200] stands still until hit. Killing it frees Dusk [11200800].
- Its death also creates an object close by. **Going within 2 m of it is what lights the portal** [11200007]; in vanilla the pendant pickup did that.
- **Broken Pendant:** Darkroot, about (228.7, -7.7, -18.8), or the Archives golem. Same item flag, so one per cycle. DATA; WIKI agrees on the chest near the Stone Guardians.
- **Conflict:** WIKI asks for the Hydra first. DATA wins.
- Holding the pendant with Dusk freed starts her capture. **Buy her sorceries before taking it.** Elizabeth sells the same kind of stock.
- WIKI: quit and reload if the portal does not show.
- The Broken Pendant is removed when the next cycle starts.
- Dusk's sign works again after Manus.

### 1.13 DLC characters (vanilla logic)

| Who | Logic |
| --- | --- |
| Ciaran | Appears after Artorias, **only if you still hold the Soul of Artorias**. Trade it, or kill her, for Dark Silver and Gold Tracers |
| Gough | Needs the Crest Key. Asks about Kalameet, grounds him; afterwards gives his Greatbow. Killing him first loses the help |
| Chester | Invades in the Township while Manus lives; also a shop |
| Young Sif | Free him in the Chasm: changes the later Darkroot intro if done first [11210330], and he can help against Manus |
| Elizabeth | 3 Elizabeth's Mushrooms after Manus [1520] |

### 1.14 Kaathe and Frampt

- **Frampt** appears after both bells. **Kaathe** appears only when the Four Kings are dead **and the Lordvessel has not been placed** [11600537].
- With the vessel in the bag, the first "yes" to Kaathe carries you to the altar. Place it, then he carries you back to the Abyss, and only then can you join. "No" sends him away for the run.
- Placing the vessel with one removes the other for the cycle.
- MOD: Kaathe sells the **Vial of Pygmy Blood**, 5,000. Using it lets you put bonfires out for good in exchange for Humanity. Optional.
- **Caution (INFERRED):** the Vial and Ingward's Ring of the Cursed share one stock flag [11607010]. Buying one may sell out the other. Buy the Ring first.

### 1.15 The mod's other people

| Name | What they are |
| --- | --- |
| Quelea, Daughter of Chaos | Joins Quelaag at 50% health; both must die |
| Salaman and Carmina | NG+ only: replace Demon Firesage |
| Taron, Amber, Rae, Esilda, Grisial of Zena | Invaders, section 7. No dialogue or quest found |
| Kirk (alive) | NG+ only: after all three invasions are beaten he waits near Quelaag's Sister and drops the Thorns set [1400370] |
| Twins (Painted World) | Use the **Twin-Eye Orb** (pickup there) within about 4 m of the marked spot, where it quivers (WIKI: the turning statue) [11100930]. The orb is taken when the fight is won. No condition on Priscilla was found. Kill both for the Elder and Junior Twin Rings. WIKI calls them "Shiva (Twins)" |
| Tarkus | In Anor Londo; drops his set |
| Hollow Havel | In Ash Lake; Havel's set, Greatshield, Dragon Tooth |
| Ferrymen | Each takes a Deformed Bronze Coin once to open a one-way trip |

## 2. Covenants

The prompt to join carries the achievement call [c53], so the achievement comes at the prompt; joining is only needed for rewards (INFERRED, agrees with VANILLA). One covenant at a time; joining another leaves the first.

| Covenant | Join | Ranks: rewards | Closes | Offline? |
| --- | --- | --- | --- | --- |
| Way of White | Petrus or Rhea | none | both dead | yes |
| Princess's Guard | Gwynevere | join: Ring of the Sun Princess | Gwynevere killed **or Gwyndolin killed** MOD | yes |
| Blade of the Darkmoon | Gwyndolin's hall | join: Blue Eye Orb, covenant ring. 10 Souvenirs: **Darkmoon Blade**, talisman. 30, 80: rank only | Gwyndolin killed | yes |
| Warrior of Sunlight | Sunlight Altar. **MOD: the Faith test is 0 instead of 25**, so anyone can join | join: Lightning Spear. 10 Medals: Great Lightning Spear. 30, 80: rank only. Soul of Gwyn: Sunlight Spear | not found | yes |
| Forest Hunter | Alvina | join: covenant ring. 1 online kill: Divine Blessing. 3: Ring of Fog | betraying it | **gifts no**; the Ring of Fog is now also a Darkroot pickup MOD |
| Darkwraith | Kaathe | join: Dark Hand. 10 Humanity: Red Eye Orb. 30: Darksword, Dark set. 80: rank only | Lordvessel placed first | yes |
| Path of the Dragon | Ash Lake dragon | join: Dragon Eye, Head Stone, **Soul of an Ancient Dragon**. MOD ranks at **2 / 4 / 6 Ancient Blood**; 4 gives the Torso Stone | not found | yes, see below |
| Gravelord Servant | Nito's coffin, holding an Eye of Death | join: Gravelord Sword and Sword Dance. 10 Eyes: Greatsword Dance. 30, 80: rank only | Nito killed | yes |
| Chaos Servant | Quelaag's Sister | join: Great Chaos Fireball. 30 Humanity: **Chaos Storm**, Izalith door. 10, 80: rank only | she is killed | yes |

Soul of an Ancient Dragon is given on leaving the prayer pose, if you do not hold one [11320580].

### Offering supply

- **Oswald, 4,000 each, unlimited, no unlock condition** [4409-4411]: Sunlight Medal, Eye of Death, Souvenir of Reprisal. MOD
  - 10 of one = 40,000 souls. All three required ranks = 120,000. Full 80 of one = 320,000.
- Drop rates also rose: Medal 15% from Chaos Bugs, Souvenir 18% from crow demons.
- Fixed pickups: 3 Medals in Anor Londo, 1 from Lautrec, 5 Eyes in the Catacombs, 3 Eyes in Patches's shop (at Firelink, only after Nito dies).
- **Ancient Blood: exactly six per cycle.** Hellkite, the Painted World dragon, Priscilla, the Valley undead dragon, Gaping Dragon, Kalameet. Reaching rank 3 in one cycle needs all six, and none wasted. Offerings carry over (VANILLA), so NG+ also finishes it.
- The Gaping Dragon fight itself needs the Soul of an Ancient Dragon, so visit Ash Lake before the Depths boss. In NG+ the Depths enemies are already the changed set.

### Penalties
- Leaving normally: Oswald's menu; betrayal adds sin, which Oswald clears for souls. Scripts unchanged. How offerings are cut on leaving is VANILLA, not re-checked.
- Killing the covenant leader closes it for the cycle.

## 3. Mutually exclusive choices (per cycle)

| Choice | A | B |
| --- | --- | --- |
| Ending | Link the fire | Dark lord. Both endings are achievements; two cycles |
| Ornstein and Smough | Normal pair, one full boss soul | Voracious Smough, if the city is dark first |
| Ornstein or Smough last | Ornstein's soul and Leo Ring | Smough's soul |
| Gwyndolin | Alive: both sun covenants | Dead: Four Kings quest, his soul, dream boss |
| Soul of Artorias | Ciaran's trade | Weapon. Killing Ciaran gives both |
| Lautrec | Anor Londo invasion | Early kill, Anastacia never dies |
| Fire Keepers | Keep bonfires and services | Kill Anor Londo keeper and Quelaag's Sister for souls |
| Any boss soul | Weapon A | Weapon B, or souls |

Darkwraith and Gravelord, Sunlight and so on do not exclude each other across a run; you only wear one at a time.

## 4. Missables

All of these return in the next cycle. Nothing found is lost for the whole character.

| Item or quest | Closed by | Matters for |
| --- | --- | --- |
| Oscar in Darkroot, gift, his Sif help | Sif's death, or attacking him | quest; Life Ring+1 in NG+ |
| Ember of Valor | using or selling a Scorched Knight soul | unique item |
| New Londo Reaver, stronger Onyx Abyss Ring | killing the Four Kings early, or killing Gwyndolin before the first message (a hit alone only starts the fight; a reload resets it) | unique items |
| Princess's Guard | Gwynevere or **Gwyndolin** dead | achievement |
| Blade of the Darkmoon, Darkmoon Blade | Gwyndolin dead | achievement, miracle collection |
| Darkwraith | Lordvessel placed first | achievement, Dark Hand |
| Gravelord Servant and miracles, sword | Nito dead | achievement, collections |
| Chaos Servant | Quelaag's Sister killed | achievement, pyromancies |
| Quelana and all her stock, Fire Tempest | Bed of Chaos dead before talking to her | pyromancy collection |
| Laurentius's stock | telling him your source | pyromancy collection |
| Logan's stock, White Dragon Breath | killing him early | sorcery collection |
| Rhea's stock, Replenishment | two bosses after her rescue, Petrus alive | miracle collection |
| Emit Force (first source) | the knight dying before Taurus | miracle collection; Siegmeyer is the fallback |
| Siegmeyer's Slab and Catarina set | pit rule; attacking him | set |
| Solaire | meeting him in Izalith with the bug alive | Gwyn summon |
| Anastacia's soul | killing Lautrec early | Estus upgrade |
| Dusk's stock | taking the Broken Pendant | Elizabeth covers it |
| Gough's help and bow | killing him | Kalameet, bow |
| Leeroy's Grant and Sanctus | Nito dead | weapon collection |
| Butcher Knife (Mildred) | Quelaag dead | weapon |
| Notched Whip (Jeremiah) | Priscilla dead | whip |
| Grisial's Crystalline set | Seath dead | set |
| Kirk's sword and shield | area boss dead; 33% each | weapon, shield; also needed for living Kirk |
| Tail weapons | the owner's death (VANILLA) | weapon collection |
| Rare one-time boss drops | none | one per cycle |
| Everything left over | using the Ticking Trinket | next cycle |

## 5. NG+ and later

**Boss drops that need NG+** (DATA, cycle check in the boss's death event):

| Boss | Item |
| --- | --- |
| Bell Gargoyles | Bloodbite Ring+1 |
| Priscilla | Fairy Dust |
| Moonlight Butterfly | Moonlight Cascade |
| Pinwheel | Gravelord's Flame |
| Ceaseless Discharge | Chaos Combustion |
| Ornstein and Smough | Homing Bolt |
| Gwyndolin | Moonlight Soulmass |
| Four Kings | King's Wrath |
| Seath | Crystalline Outburst |
| Manus | Dark Hail |
| Kalameet | Black Dragon's Tempest |

**Quelaag's Fury does not need NG+.** WIKI lists it as NG+, but her death event awards it with no cycle check [11400001, 1400580].

**Pickups that need NG+**

| Area | Item |
| --- | --- |
| Depths | Covetous Silver Serpent Ring+1; the giant rat gives Cursebite Ring+1 instead of the Blighttown Key |
| Firelink | Master Key (free) |
| Painted World | Life Ring+1 |
| Catacombs | White Seance Ring+1 |
| Ash Lake | Endless Lightning Spear |
| Blighttown | Poisonbite Ring+1 |
| Sen's Fortress | Ring of Steel Protection+1; Endless Arrow |
| Tomb of the Giants | Chloranthy Ring+1 (Taron) |

**Pickups that need NG++:** Ring of Steel Protection+2 (Burg), Life Ring+2 (Painted World), Covetous Silver Serpent Ring+2 (DLC), White Seance Ring+2 (Archives).

**Oswald's +3 rings**, 100,000 each: Covetous Silver Serpent, Life, Chloranthy, Steel Protection, White Seance. Locked until the **fourth playthrough**: the unlock [11812050] tests for more than two completed cycles (INFERRED from the operand encoding, which reads the NG+ and NG++ tests correctly). Life Ring+3 shares a stock flag with his Purging Stone [11607110], so don't buy the Stone first.

**Quests and fights that change:** first bell opens Sen's; Salaman and Carmina; hostile Siegmeyer at Ash Lake; living Kirk; five invaders; Quelana's Endless Fireball; Taurus, Capra, Gargoyles and Four Kings behave differently; Stray Demon follows the Asylum Demon (WIKI).

**Moved in NG+:** the Chaos Flame Ember is no longer a pickup; an enemy standing on the same spot drops it, guaranteed [1410806].

## 6. Summons

You must be human with the boss alive. All signs and conditions match vanilla except Mildred's.

| Boss | Phantom | Extra condition |
| --- | --- | --- |
| Bell Gargoyles | Solaire | not hostile, dead or lost. WIKI/Nexus: one report of a crash on this summon |
| Bell Gargoyles | Lautrec | freed, and spoken to at Firelink |
| Gaping Dragon | Solaire; Lautrec | as above |
| Moonlight Butterfly | Beatrice | none |
| Pinwheel | Leeroy | none |
| Quelaag | Mildred | beat her invasion, **and** have started the fight or heard Quelaag speak once MOD. INFERRED: hear the speech, walk back to the sign, then go in |
| Iron Golem | Tarkus | none |
| Ornstein and Smough | Solaire | as above |
| Four Kings | Beatrice | must have been summoned for the Butterfly in this cycle |
| Centipede Demon and Izalith | Solaire | at step 4, Bed of Chaos alive |
| Gwyn | Solaire | saved, and talked to |
| Sif | Oscar | not a sign: section 1.1 MOD |
| Manus | Sif | young Sif rescued (VANILLA) |

None found for Taurus, Capra, Sif by sign, Priscilla, Nito, Ceaseless Discharge, Firesage, Gwyndolin, Seath, Bed of Chaos or the dream bosses. Two extra Leeroy copies stand in the Catacombs with no sign script; purpose unknown.

## 7. Invaders

You must be human, with the area boss alive.

| Invader | Area | Cycle | Drop |
| --- | --- | --- | --- |
| Kirk | Depths; Izalith twice | any | 33% Barbed Straight Sword, 33% Spiked Shield, each time |
| Mildred | Blighttown | any | Butcher Knife, 3 Humanity |
| Leeroy | Tomb of the Giants | any | Grant, Sanctus, 2 Humanity |
| Jeremiah | Painted World | any | Notched Whip |
| **Grisial of Zena**, four times | Archives | any | Crystalline Gauntlets, Leggings, Helm, Armor: one per invasion |
| **Taron** | Tomb of the Giants | NG+ | Chloranthy Ring+1 |
| **Esilda** | Painted World | NG+ | none found |
| **Rae** | Blighttown | NG+ | none found |
| **Amber** | Anor Londo | NG+ | none found |
| **Knight Oscar** | Izalith | NG+ | none found; conditions in 1.1 |
| Chester | Oolacile Township | any | as vanilla |

- You invade: Lautrec (Black Eye Orb, Anor Londo), the Twins (Twin-Eye Orb, Painted World).
- The first Izalith Kirk normally needs Centipede Demon alive; in NG+ that limit is lifted. MOD
- Reload after failing to trigger one; the scripts wait for you in a fixed zone.

## 8. Corrections

**To the wiki**
- Quelaag's Fury drops in the first cycle.
- The Hydra is not needed for Dusk or the DLC.
- Crest Shield is a pickup, not Oscar's drop.
- Path of the Dragon ranks count Ancient Blood, 2 / 4 / 6.

**To the base game's notes** (same scripts in both games)
- Rhea: all numbered bosses count, Four Kings, Seath and Pinwheel included. Killing Petrus does stop her death.
- Logan: killing Seath with him caged does not lose his shop.
- Lautrec: he acts on both Fire Keeper Souls **or** Sen's opening. The invasion does not close when Ornstein and Smough die.
- Quelana: "Bed of Chaos first" is final for the cycle, also if she had appeared but you had not talked to her.
- Sieglinde: her golem waits for Siegmeyer to reach Blighttown. No script makes her a deadline for the Izalith pit.

## 9. Unknown

| Question | Tried | Still open |
| --- | --- | --- |
| Cycle for Oswald's +3 rings | the unlock event | fourth playthrough by the encoding; check his shop in the third |
| Shared stock flags (Ring of the Cursed / Vial; Life Ring+3 / Purging Stone) | shop rows | buy one, check the other |
| Flag 830 and Oscar's NG+ invasion | events, ending scenes | which serpent choice blocks it |
| Drops of Esilda, Rae, Amber, Knight Oscar | item lots, death events | may be souls only |
| Ending order for Princess's Guard after dark by Gwyndolin | events | whether the Anor Londo Fire Keeper turns hostile too |
| Offerings lost on leaving a covenant | dialogue scripts | engine rule, not in the scripts |
| Sunlight test of 0 with Faith below 10 | dialogue script | should always pass |
| Consuming one Scorched Knight soul | WIKI only | no script forbids rebuying; no second source found |
| Fan reports of an older version | WIKI is about v9.0 | details may have moved by 9.4.2 |

Tools written for this: `source-notes/tools/talkdec.mjs` (dialogue to text), `shops.mjs`, `lot.mjs`, `humans.mjs`.
