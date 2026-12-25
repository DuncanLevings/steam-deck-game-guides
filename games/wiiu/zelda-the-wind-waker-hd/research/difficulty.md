# Difficulty: The Wind Waker HD (Hero Mode)

Original summary, Stage 2, 2026-12-24 (systems agent). Claim IDs are permanent. Sources as in `source-notes/manifest-systems.md`. **data** = main session to check against the decoded dump.

## What Hero Mode is

- **DF-001** Hero Mode is offered when a new file is started; no unlock needed (**HD**; Skyward Sword and later games need a clear). It can also be switched on or off from the file screen each time a save is loaded (selecting a Quest Log shows NORMAL MODE / HERO MODE). [S052 Game File Management > Game Modes; S205 e-manual §6; S050 Hero Mode, TWWHD page; S051 What's New > Hero Mode] The guide keeps it on for the whole file (owner intake); `00-setup` should say to pick it at creation and confirm it at every load.
- **DF-002** Effects: enemies deal **double damage**; **no recovery hearts** appear from grass, pots or defeated enemies. [S050 Hero Mode, Life Gauge; S051; S052; S053] Healing left: potions, fairies, Elixir Soup, Heart Containers and Pieces of Heart (the container refills the life gauge), Great Fairies, Beedle's Complimentary ID and Fill-Up Coupon. [S051 Hero Mode; S053 Quest; S052 Dungeon Items > Heart Container; SY-091..094]
- **DF-003** Not changed by Hero Mode (no source lists any other effect): magic jars, Rupees, ammo drops, fairies in pots and fountains, enemy health, puzzles. Pots and grass still give non-heart items. Whether any scripted heart drops survive (as in Twilight Princess HD): unsourced, **data**.
- **DF-004** Pick-up hearts still in pots or the Savage Labyrinth rest-floor small vases (normal mode: a heart, or a green Rupee at full health): their Hero Mode contents are unsourced. Plan as if they give nothing. [S050 Savage Labyrinth]

## Damage that shapes the route

- **DF-010** Life: 3 hearts at the start, 20 maximum (6 boss Heart Containers + 44 Pieces of Heart). [S050 Heart Container, Piece of Heart; S051 Bosses; S052 Special Items]
- **DF-011** Darknut hits are 2 hearts in normal mode, so 4 in Hero Mode; their palm strike and kick hit when disarmed. Mighty Darknuts in Hyrule Castle and Ganon's Tower. [S050 Darknut; doubling from DF-002] Other enemy damage values: not collected from a source; **data** (actor damage table) if the guide needs per-enemy numbers.
- **DF-012** Running out of air while swimming costs a quarter heart and returns Link to where he entered (S052 Controlling Link > Swimming); half a heart in Hero Mode if doubled (inference, **data**). Big Octo whirlpools and Seahats hurt at sea; Link stays in the boat when hit except by big blasts (SY-023).
- **DF-013** Jalhalla's landing reverses your controls for a while; Gohma can pin Link between its pincers and breathe fire; Helmaroc's wing gusts push toward spiked walls; Phantom Ganon's copies surround you. [S051 Bosses] All take double damage in Hero Mode, and boss-room pots give no hearts (S051 Bosses intro).
- **DF-014** Hardest sustained Hero Mode stretch: the **Savage Labyrinth** (50 enemy floors). Enemies there drop nothing (any mode); rest rooms every ten floors; exits on rest floors. Mirror Shield needed for the deep floors; the Hero's Charm is at the bottom in HD. [S050 Savage Labyrinth; S052 Quest Items > Hero's Charm] Run it with four full bottles and the Elixir Soup buff (DF-021).

## Resource plan (Hero Mode)

- **DF-020** **Bottles first:** all four bottles are fixed and early-to-mid game (SY-090). Get Mila's bottle (Windfall, night) and the Bomb Island submarine bottle as soon as each is reachable; the Rock Spire bottle once the first wallet upgrade is in (SY-062). [S051 Bottles: four bottles are the Hero Mode lifeline]
- **DF-021** **Elixir Soup is the best item for Hero Mode:** two servings per bottle, full life and magic each, plus double sword damage until hit; free, refilled by Grandma whenever you have none (SY-093). Recommended stock from the moment Grandma is cured: one bottle of soup always; drink it just before a boss for the damage buff (recommendation, single source for the buff).
- **DF-022** **Fairies as insurance:** a bottled fairy is the only automatic revive. Recommended: at least one bottle holds a fairy entering every boss and the Savage Labyrinth. Refill at any upgraded Great Fairy fountain (renewable), Mother Isle, or the fairy pots outside most boss doors (SY-092). Recommendation.
- **DF-023** **Blue Potions** (60 at Doc Bandam after 15 Blue Chu Jelly, or free from Hollo for 4 Boko Baba Seeds) cover life and magic; Red Potions (20) cover life only. Keep Blue Chu Jelly for the unlock; farm Boko Baba seeds in Forest Haven/Forbidden Woods for free Blues (S052 Boko Baba tip). Recommended standard loadout before a boss from mid-game: soup, fairy, fairy or Blue, Blue (recommendation).
- **DF-024** **Magic Armor** makes Link immune while on, paid in Rupees per hit in HD (SY-064). With a full 5,000 wallet it is a valid emergency layer for Darknut rooms, Mighty Darknuts and Ganondorf. Cost per hit unknown (**data**); budget in rates.md.
- **DF-025** **Hero's Charm** (Savage Labyrinth bottom) helps read Darknut and boss health; it arrives late because the labyrinth's deep floors need the Mirror Shield.
- **DF-026** **Parry** is the damage-avoidance tool for Darknuts, Moblins and Ganondorf (SY-011); the shorter HD invincibility window (SY-012) speeds kills.

## Mandatory prep before each boss (route skeleton input)

| ID | Fight | Hero Mode prep (recommendation from DF-020..026) |
| --- | --- | --- |
| DF-030 | Helmaroc first meeting / Forsaken Fortress 1 | No bottles yet. Stealth section; avoid fights. Save before entering |
| DF-031 | Gohma (Dragon Roost Cavern) | Medli's bottle comes at the cavern entrance: fill it with a fairy (cavern pots) or Red Potion |
| DF-032 | Kalle Demos (Forbidden Woods) | 1-2 bottles: fairy plus Red/Blue. Boomerang won't hit the core on the return in HD (SY-016) |
| DF-033 | Gohdan (Tower of the Gods) | Arrows and bombs full (he blows refills out if you run dry); soup from here on if Grandma is cured |
| DF-034 | Helmaroc King (Forsaken Fortress 2) | Skull Hammer; soup plus fairy |
| DF-035 | Jalhalla (Earth Temple) | Mirror Shield; spin attacks on the small Poes; fairy plus soup; no fairy pot outside this boss door (SY-092) |
| DF-036 | Molgera (Wind Temple) | Hookshot only on the tongue when it's in the sand (HD); fairy plus soup |
| DF-037 | Puppet Ganon, Ganondorf, Ganon's Tower rematches | Light Arrows and full magic (Blue/soup), all four bottles full, Magic Armor with a full wallet as a backstop |

## Open

- DF-003/DF-004: scripted or rest-room hearts in Hero Mode, and per-enemy damage: **data** or confirm while playing.
- DF-012 swimming damage in Hero Mode: inference.
- Elixir Soup buff in HD: single source (S050 TWW text).
