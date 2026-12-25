# Systems — The Minish Cap (USA)

"Data" = zeldaret/tmc decompilation (S057); treat numbers as USA-code readings pending the ROM check.

## Movement between sizes
- SY-001 Minish portals (stumps, rocks, pots, dungeon pedestals) shrink and restore Link; he stays small until he uses a portal again. Some pots must be flipped with the Cane of Pacci (S052 Minish Portal).
- SY-002 Jabber Nut lets Link understand Minish (S052, S050). Small-size only: Minish paths, small houses, some fusers (e.g. Fifi).

## Kinstones
- SY-010 Bag from the Hurdy-Gurdy Man on the first town visit after Deepwood Shrine (S050, S051). Press L beside someone showing a thought bubble, pick the matching half (S050).
- SY-011 Colours/shapes: green 3, blue 2, red 3, gold 9 pieces (story only) (S052; data drop tables list the same 3/2/3).
- SY-012 Sources: grass, enemies, digging (green, some blue), chests, Goron Merchant (50/200/300 rupees), Scrubs; red from grass only with White Picolyte (S052). Data does list red in a few drop tables, so treat "never" as "rarely".
- SY-013 Offers: each fuser has a queue of fixed fusions and/or "random" slots drawn from the 18 shared ones; a fickle fuser has a percentage chance of showing no offer (data `GetFusionToOffer`). **Decoded (reconcile.md R09b):** the chance a fuser shows its offer is 100% for most, 60% (Mutoh), 50% (Talon, Malon, the six town Minish and Forest Minish with random slots, some townsfolk) or 30% (Anju, Tina, carpenters, town children and others). The roll happens when the character is created, so leaving the room and coming back rerolls it. The Crenel Hermit is reliable and can give up to five shared fusions (S055). Tina is the one fickle fuser with no shared fusion (S055).
- SY-014 An offer completed with someone else is replaced by that fuser's next one (data). Six story stages gate offers (S051; CV gate column).
- SY-015 Map screen marks where each fusion's result appeared (S051).
- SY-016 After 100 fusions, kinstones stop dropping (S052; data).

## Shells and figurines
- SY-030 Mysterious Shells: chests, grass, rocks, enemies, fusion chests, Cucco game; Stockwell later sells 30 for 200 rupees (S050, S052; data price 200). Cap 999 (S052; data). They drop only after the Earth Element (data). Spent only at Carlov.
- SY-040 Figurine odds (data `figurineDevice.c`, supported by S052's formula): shown chance = floor(100 × (pool − owned) / pool), at least 1%; each extra shell adds 1 point, max 100. **At the draw, the game silently raises the chance to a floor of 15% (under 50 owned), 12% (under 80), 9% (under 110), else 6%.** So one-shell tries near the end are far better than displayed, and paying extra shells below the floor buys nothing. One shell per try is cheapest (S052 agrees). No written source mentions the floor. Code-level fact: the decomp builds byte-identical to the owner's ROM (DATA-001), so it holds for this dump (reconcile.md R12).
- SY-041 Draw at the largest pool you can: a bigger pool means a higher chance.

## Money
- SY-050 Wallet 100/300/500/999 (data, S050). Rupees over capacity are lost.
- SY-051 Spending: boomerang 300, wallet 80, bomb bag 600, quiver 600, shells 200, Picolyte 200, mushroom 60, bottle 20, stones 50–300, minigames.

## Swords, Elements, clones
- SY-060 Smith's Sword → White Sword (Melari reforges the Picori Blade) → infused at the Elemental Sanctuary → Four Sword (S050).
- SY-061 Elements: Earth (Deepwood), Fire (Cave of Flames), Water (Temple of Droplets), Wind (Palace of Winds). Charging on marked floor tiles makes clones: 2 with two Elements, then 3, then 4 with the Four Sword (S050 walkthrough pages). Splitblade shortens the charge. No dedicated source read for the split rules.

## Items
- SY-070 Gust Jar (dust, webs, some enemies, air puff propulsion), Cane of Pacci (flip pots/enemies, launch from holes), Pegasus Boots (dash, cross swamp, knock trees), Mole Mitts (dig walls and ground), Roc's Cape (jump/glide, down thrust, air vortices), Lantern (light, burn, melt), Ocarina (warp to visited Wind Crests), Flippers, Grip Ring, Power Bracelets (S050 items page).

## Combat and damage
- SY-080 Health is stored as 8 units per heart; 3 hearts at start, 20 maximum (data, S050). Fairies and heart drops heal; there is no death penalty beyond reload.
- SY-081 Charms (from the two Oracles housed in town; carried in a bottle; timed): Nayru damage taken ÷4, Farore damage taken ÷2 and damage dealt ×1.5, Din damage dealt ×2 (data `collision.c`; S052 confirms the directions, says Farore is weaker than the other two in each). Minimum damage taken 1 unit. Timer 3600 frames, counted down only while Link is under player control with no text box open: about 60 s of play (reconcile.md R11; decomp `src/interrupts.c` `HandlePlayerLife`, `playerItemBottle.c`). Only two of the three can be housed per file (S052); the code has one rented-house and one new-house slot per oracle set, which fits.
- SY-082 Shield blocks from the front; Mirror Shield turns blocked projectiles into a returning beam (S052).
- SY-083 Sword beams: full health (Sword Beam) or about one heart (Peril Beam) (S050, S052).

## Healing
- SY-090 Bottled fairy: auto-revives on death with 4 hearts, also 4 when used by hand (data `player.c`, `playerItemBottle.c`). Milk 5 hearts (two uses), blue potion 10, red potion or butter 20 (data: 40, 80 and 160 health units at 8 per heart; the fairy restores 32 = 4 hearts; reading confirmed in `playerItemBottle.c`, reconcile.md R12). Fairy fountains in several caves refill (S050).
- SY-091 Game over puts you back with 3 hearts (data `gameOverTask.c`: health 24). Under zero-loss policy, soft reset instead.
- SY-092 Heart drop weight rises when health is at or below 1 heart; bombs/arrows weight rises when empty (data `CreateRandomItemDrop`).

## Picolyte
- SY-100 Bought from Beedle after Gust-Jarring his stall; blue (items), white (kinstones), red (hearts), green (shells), yellow (rupees), orange (fairies); 200 rupees, needs a bottle, one of each colour (S052). Blue/yellow/orange need errands for the Minish grower (S052). Duration: **15 s of play, from data** (900 frames, same countdown as the charms: paused during text and menus). S052's 30 s is wrong (reconcile.md R05).

## Cuccos, digging, world
- SY-110 Cucco game: carry or throw the birds into Anju's pen before the timer; thrown birds can fly in; golden birds pay 50 rupees, white 10 (data `cuccoMinigame.c`; S054). Attacked Cuccos retaliate (data: aggressive cucco enemy). No dedicated source for that.
- SY-111 Mole Mitts: soft walls in caves and dig spots; some ground holds items (S050). No dedicated source.
- SY-112 No day/night clock or weather system was found in any source or code skimmed; rain appears only as area scenery. Unconfirmed negative.

## Saving and reset
- SY-120 Save from the pause menu. **Resolved from data (reconcile.md R04):** the stored spawn record is rewritten only when Link crosses into a new named location (the area whose name banner would show), and holds the point where he entered it. So a reload in a dungeon starts at the dungeon entrance, and outdoors at the edge where he entered the current region. After the ending flag the record no longer updates (decomp `src/gameUtils.c` `UpdatePlayerRoomStatus`, `sub_08053144`).
- SY-121 Soft reset: A + B + Select + Start held together (data `main.c`). Keep emulator hotkeys off that combo.
- SY-122 After the credits, save; the cleared file unlocks six figures, extra phonograph tracks and Biggoron's trade (S050, S052).

## Exploits to exclude
- SY-130 Cucco-game reward storage and shell duplication (S056) are glitches: never route them. RNG manipulation of figurine draws or stone drops (mentioned in S055) is likewise out.
