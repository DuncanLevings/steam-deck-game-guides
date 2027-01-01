# Fact-check of phases 41 to 55

142 steps checked against the decoded files. "Walk" = route through the decoded collision meshes (the tool behind verify-retry.md, run again for this block). Positions are mod data.

| Step | What was wrong | Evidence | Fix |
|---|---|---|---|
| 41-dancer-emma, -basin | Emma may die by herself | Flag 711 set only by common event 710; unmodded common event 0 starts it, the mod's doesn't (confirmed in both event files) | Strike her; verify removed. missables.md 113 and phase note 41 corrected |
| 41-dancer-mimic, -glaive | Vague way in | Walks, verify-retry | Exact way, verify removed |
| 41-dancer-dagger | Locked door, key needed | Door lowered from y 18.3 to 13, below its floor | No key needed; title, way; verify removed |
| 42-garden-boss | Fire "loses a fifth" | bossres: fire 0, lightning 0, dark 40, magic and physical 20, bleed limit 100 | Corrected |
| 42-garden-trade | Hold the Londor tome back | The tome only sets flag 70000303, which opens six spells at Vyasa | Hand it in now |
| 42-garden-orbeck | Ring for 5 crystals only | shops: 9,000 souls + 5 Arcane Crystals | Price added |
| 43-castle-1-gate, -bloom | "Light the second Lothric Castle bonfire" | 3011950 lowered from y 6.3 to 0.4, respawn point left at 6.1; can't be reached | Bonfire taken out |
| 43-castle-1-staff, -straight | Vague or wrong way | verify-retry walks | Exact ways, verify removed |
| 43-castle-1-barracks | 2 Sunlight Medals not named | Pickup (16,27,127) | Added |
| 43-castle-1-under | "Chunks for spell tools" | Lots 21504000 and 21504010: Metallic or Etched | Reworded |
| 44-castle-2-priest | Sword "right beside" the mimic | 9 m apart | "A few steps" |
| 44-castle-2-shield | 750 souls missing, materials unnamed | shops | 750 souls; medal = 1,000 souls + 3 Sacred Idols |
| 45-untended-blade | Left of the bonfire, near crow people | Bonfire moved from (-10,-62,520) to (105,-50,507); blade (1,-59,559); walk 165 m | Across the square, by the way in |
| 45-untended-chaos | One greataxe | Four black knights: two greataxe, two greatsword | Corrected |
| 45-untended-roof | Greatsword and knight on one roof | Sword at y -41 on the ledge above the doors, knight at y -23; walks in verify-retry | Two ways given, verify removed |
| 46-archdragon-1-hornet | Ring "to the right", two lots of dust | Ring beside the arrival point; one pile of 2 | Corrected |
| 46-archdragon-1-steel | Ring "near the gate, lower" | (-96,20,116), 6 m from the unmodded bonfire, before the first building | Corrected, verify kept |
| 46-archdragon-1-yard | Band "past the axe", 1 blossom | Lies between fists and axe; 2 blossoms | Corrected |
| 46-archdragon-1-trade | Ashes "grow her titanite" | They open the Dragonscale Ring, no titanite | Corrected |
| 46-archdragon-1-ashes, 47-drakeblood, -fragment | Light or travel to Dragon-Kin Mausoleum | 3201953 lowered from y 60.9 to 55.2, respawn point left at 61 | Bonfire taken out |
| 47-archdragon-2-belfry, -havel | "Second dragon"; Havel up the ladder | One dragon placed; Havel (128,64,300), walk 35 m straight on from the spear's altar, on the way to the belfry | Rewritten |
| 47-archdragon-2-gesture, -path | "May be" possible | No source of the gesture in 2.2.1 | Says it can't be had, skip |
| 47-archdragon-2-boss | Pull the bell's lever | Lever lowered 3 m, flags set on load | No bell needed, verify removed |
| 48-archives-1-wax, 49-archives-2-sage | Sage at the back of the ground floor | (-236,78,172): far side of the first basin's floor (77) | Corrected |
| 48-archives-1-alchemist | A little above the ground floor | (-231,85,210), walk: first basin's floor, far end, one flight up | Corrected, verify removed |
| 48-archives-1-badge | Upper shelves | Walk 14 m from the top of the lift, same floor, before the stairs | Corrected, verify removed |
| 48-archives-1-bone, -estus | Flame on the roofs | 10 m from the top lever of the lift past the yard, same level | Corrected, verify removed |
| 50-princes-shield | Above the bonfire; light Twin Princes | Same room, far corner; 3411950 lowered 7.5 m, respawn point unmoved | Corrected, verify removed |
| 51-shrine-4-books, -ten | No "if you still have it"; ashes for the stones unnamed | shops | Added |
| 51 orbeck, karla, volaris, irina, vyasa | Wrong or missing books | shop flags: Orbeck also Sage's; Karla also Manus; Volaris only Tempest; Irina not Righteous; Vampiric Grasp needs the Deep tome | Corrected |
| 52-moonlight-claws | Spot unknown | Walk 112 m, kitchen corner | Corrected, verify removed |
| 54-ariandel-1-axe | Several shards | One placed | Corrected |

## Verify left

42-orbeck (shared reward), 44-champion (ground connects, description of the court not seen), 45-shield, 46-steel (walk doesn't connect), 47-spear (which side stair; no floor found at the staff), 50-grave, 52-sun-ring, 52-chamber.

## Outside the block

- 81-r2-castle-gate, 82-r2-archives-gate and -roof, the last step of 82 (Twin Princes), 90-r3-castle: use bonfires that can't be lit.
- 35-capital key step: the key opens nothing that is shut.
- builds/blood-guard note 42-garden-trade says the step lets the book wait; it no longer does.
- Ticks: Dragonslayer Swordspear and Lightning Storm should be excluded and both steps dropped; Elementalist Flame belongs to 48-estus.
- gates.md still lists the sunk bonfires; stages.md says the Consumed King gates the Archives, gates.md says he doesn't; data.md says 12 bone shards, 11 can be had.

## Later correction

Royal Treasure Room is unusable too (sunk 9.5 m). 43-castle-1-gate, 43-castle-1-cellar and 44-castle-2-twins were corrected. Full list: bonfires.md.
