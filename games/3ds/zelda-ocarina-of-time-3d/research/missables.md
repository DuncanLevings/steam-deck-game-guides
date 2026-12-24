# Missables, deadlines and points of no return — Ocarina of Time 3D (3DS, USA)

Original summary, Stage 2, 2026-12-24, coverage agent. Covers both files: the main-path normal-quest clear and the 100% Master Quest file. Claim IDs `MI-nnn` are permanent. Sources as in `stages.md` and `stages-mq.md` (S001 IGN, S002 Thonky, S003 Link's Hideaway, S004 Zelda Xtreme, S050 Wikibooks MQ, S051 Zelda Central MQ, S052 Zelda Collection MQ, S053 Zelda Wiki), D01 randomizer tables, the decoded cartridge (`data.md`) and S200 (N64 decomp save loader, `source-notes/manifest-cov.md`).

Grades: **data** (game files), **2 sources** (independent authors agree), **1 source**, **lead** (inference or a different version's code), **conflict**.

Policy context: in-game saves only, zero-loss (soft reset on any death), max difficulty (MQ double damage).

## Summary

No tracked collectible in `coverage.json` was found to be permanently missable on either file. Child-only content stays reachable by returning to child after the first adult temple; every MQ dungeon can be re-entered at the right age; failed timed trade legs restart from the previous giver. The real risks are: (1) not watching the whole ending on the normal-quest file (MQ stays locked), (2) ordering constraints inside MQ dungeons that force return visits, (3) a few strandings inside rooms, and (4) the end-of-game sequence, which must be entered with everything done.

## Between the two files

| ID | Point | Detail | Sources | Grade |
|---|---|---|---|---|
| MI-001 | Separate files | Master Quest has its own save slots and starts from nothing; no item, song, heart or token carries over in either direction | MQ-001 (S053, S050, S052); S002 ganons-castle > ending | 2 sources |
| MI-002 | Unlocking MQ | Only by watching the **whole** ending of the normal quest, past "The End" to the extra credits; MQ then appears on the title screen. Skipping or resetting during the credits is the one way to lose the unlock for that run | ST-193; S002 ganons-castle > ending; S001 3DS_Version_Differences > Ending Credits | 2 sources that the full ending unlocks it; what happens on an early reset is unsourced (Q-M1) |
| MI-003 | What the normal file needs | Main path only (ST-001 to ST-003), including Magic and Din's Fire for the Shadow Temple torches. Nothing optional on it is lost, because none of it counts for the 100% | ST-003; coverage.md CV-050 | 2 sources |

## Points of no return and the ending (both files)

| ID | Event | What happens | Sources | Grade |
|---|---|---|---|---|
| MI-030 | Ganondorf, collapse, Ganon | Played straight through; save before entering the tower. A save made in Ganon's Castle, the tower, the collapse or either Ganon fight reloads at the Ganon's Tower entrance on N64 (S200 `Sram_OpenSave`: collapse scenes and both Ganon boss scenes map to `ENTR_GANONS_TOWER_0`). Assume the same on 3DS until checked | ST-254; S200; S002 ganons-castle > Ganon (save prompt during the Ganon fight) | lead (N64 code), 1 source for the save |
| MI-031 | After the credits | The credits end the run; no source says the game saves after them. On N64 the file keeps its last save, so a reload goes back to Ganon's Tower entrance with Ganon unbeaten (S200). So on the MQ file everything optional must be done before the final save in Ganon's Castle, or done after reloading from a pre-tower save | S200; G-05 in stages.md | lead |
| MI-032 | Double Defense | The pillar by Ganon's Castle bridge needs the Golden Gauntlets (MQ: from the Spirit trial; normal quest: from the trial named in ST-191) and stays reachable afterwards; do it before the tower | MQ-228; ST-191 | 2 sources |
| MI-033 | Unclaimed Heart Container | Stepping into the blue warp without taking a boss's Heart Container does not lose it; it can be collected by revisiting | MQ section 13 (S052) | 1 source (MG-06) |
| MI-034 | Reload in a dungeon or boss room | A save made inside a dungeon or boss room reloads at that dungeon's entrance; elsewhere child reloads at Link's House and adult at the Temple of Time | S200 | lead (N64 code) |

## Age and time windows

| ID | Content | Window | What happens if missed | Sources | Grade |
|---|---|---|---|---|---|
| MI-005 | Child-only items and sales (bottles from Talon and Anju, Silver Scale, frogs, masks, Deku Theater, Treasure Chest Game, Bombchu Bowling, child fishing, Skull Kid, Dampé's tour, Spooky Mask by day) | child | Return to child with the Master Sword after the first adult temple | ST-091, ST-092, ST-252 | 2 sources for "recoverable"; first return after the first adult temple is S002 only (G-02) |
| MI-006 | Magic beans | buy and plant as child; ride as adult | Same: return to child. Plant all ten before the adult rides (six collectibles depend on them) | ST-220, ST-252 | 2 sources |
| MI-007 | Scarecrow's Song | teach Bonooru eight notes as child, play to Pierre as adult | Recoverable by time travel; must be set before MQ Fire key 5, Ice GS3 and Water key 2/GS5 | ST-076, ST-252; MQ-243, MQ-244 | 2 sources |
| MI-008 | Epona | Epona's Song as child (Malon), Ingo's races as adult | Recoverable by time travel; Ingo needs 10 to ride, 50 per race (C-12) | ST-103; S001, S002 Epona pages | 2 sources |
| MI-009 | Night-only tokens and the dog | child night or adult night (coverage.md CV-011) | Wait or use the Sun's Song | ST-196; data setups | data |

## Trading sequences

| ID | Point | Detail | Sources | Grade |
|---|---|---|---|---|
| MI-010 | Timed legs | Odd Mushroom to Granny (about 2 minutes, S001 only), Eyeball Frog to the scientist (3 minutes), Eyedrops to Biggoron (4 minutes). Warping resets the leg; the Sun's Song does not stop the timer. A failed leg is redone from the previous giver: nothing is lost | ST-201; S001 trade guide; S002 biggoron-sword | 2 sources (mushroom time 1 source) |
| MI-011 | Prerequisites | Adult, a way across Gerudo Valley (Epona or Longshot), Hookshot or Bow, King Zora thawed (Blue Fire) before the Prescription leg | ST-202; C-07 | 2 sources (C-07 on whether the bean is required) |
| MI-012 | Claim Check | Biggoron needs three in-game days to finish the sword | ST-200 | 2 sources |
| MI-013 | Pocket Cucco | Wake Talon in his Kakariko house with the Cucco, then give it to Anju for Cojiro. S002 does this with Epona already won, so winning Epona first does not lock it | S002 biggoron-sword > first stop; S001 trade guide > part 2 | 2 sources |
| MI-014 | Deku Nut upgrade vs Poacher's Saw | The old loss of the first nut upgrade after taking the Saw is N64/VC only; take it before the Saw anyway as a zero-cost precaution | ST-251 (S002, S004) | 2 sources |
| MI-015 | Child sequence | Masks are sold in order (Keaton, Skull, Spooky, Bunny); the Mask of Truth follows. Each sale needs the buyer's window (Spooky by day; Bunny Hood after the running man appears, S002: after Jabu-Jabu) | ST-204 | 2 sources |

## Shops, prices and replaceable gear

| ID | Point | Detail | Sources | Grade |
|---|---|---|---|---|
| MI-020 | Shields and tunics | Like Likes eat, fire burns the Deku Shield; buy again. Hylian Shield also from the night grave | ST-255; ST-041 | 2 sources |
| MI-021 | Bombchu Shop | Market stock does not restock; other Bombchu sources remain (bowling, 40 tokens, Wasteland merchant, MQ chests). Bombchus are mandatory in MQ (Deku GS, Jabu, Spirit child half, Ganon's Spirit trial): keep a stock | ST-253; MQ-248; MQ-225 | 1 source for no-restock |
| MI-022 | Bombchu prices | Data: 10 for 100 in the shop table; D01 says 99/60. Not a missable; confirm price while playing | DATA-007 | data vs D01 |
| MI-023 | Giant's Knife | Breaks; not needed for coverage (Biggoron's Sword replaces it) | ST-203; C-08 | 2 sources |
| MI-024 | Gerudo Training Ground | 10 rupees per entry; Membership Card first | MQ section 11 | 2 sources |

## Master Quest ordering constraints and strandings

None of these loses an item; each forces a return visit or a set order.

| ID | Constraint | Sources | Grade |
|---|---|---|---|
| MI-040 | Deku Tree MQ: only the lobby token on the first visit; the other three need a child return with Bombchus or the Song of Time and the Boomerang | MQ-032, MQ-240 | 2 sources |
| MI-041 | Dodongo's Cavern MQ: Song of Time token and the Boomerang tokens are a return visit (Hookshot also works for one as adult) | MQ-241 | 2 sources |
| MI-042 | Jabu-Jabu MQ (child only): Song of Time token is a return; the hidden-Keese token needs fire (Din's Fire) | MQ-242 | 2 sources |
| MI-043 | Fire Temple MQ: Din's Fire (with magic) is mandatory from the entrance; Scarecrow's Song is mandatory for key 5 | MQ-100, MQ-243 | 2 sources |
| MI-044 | Ice Cavern MQ: Scarecrow's Song for the third token; bring bottles for Blue Fire | MQ-244 | 2 sources |
| MI-045 | Water Temple MQ: the triple-torch token needs Fire Arrows, which on 3DS come after Morpha; planned return. Key 2 is only for the token route | MQ-140, MQ-142, MQ-245 | 1 source for the 3DS Fire Arrow timing (S052) |
| MI-046 | Fire Arrows are mandatory for Shadow (entry torches, eye) and Spirit (three torches) in MQ | MQ-246 | 2 sources (3) |
| MI-047 | Bottom of the Well MQ: the Lens of Truth chest is on the bottom floor behind ReDeads (Sun's Song); beating Dead Hand alone does not give it, and Shadow MQ needs the Lens. Both small keys needed for 100% | MQ-154, MQ-156, MQ-247 | 2 sources |
| MI-048 | Shadow Temple MQ: push the brown block fully into its slot before climbing to the ship, or there is no way back | MQ-170, MQ-251 | 2 sources |
| MI-049 | Spirit Temple MQ: child half needs Bombchus and Din's Fire; the adult must hammer a rusted switch before the child can open the key chest it drops; several age swaps | MQ-196, MQ-248 | 2 sources |
| MI-050 | Gerudo Training Ground MQ (Ice Arrows): needs the Silver Gauntlets, so after the Spirit child half | MQ-249 | 2 sources |
| MI-051 | Ganon's Castle MQ: trials in the order Forest, Water, Shadow, Spirit, Fire, Light (keys and Golden Gauntlets gate the later ones); Double Defense before the tower | MQ-221, MQ-250 | 1 source for the full order (S051), S050 agrees in part |
| MI-052 | A new MQ file repeats every overworld requirement (songs, magic, Great Fairies, bottles, Epona, beans) | MQ-252 | 2 sources |
| MI-053 | Water Temple key quirk that could strand a key on GameCube is fixed on 3DS | MQ-144 | 1 source |
| MI-054 | Sequence breaks such as the Dodongo MQ jump-slash to the Bomb Bag are excluded by the exploit rule | MQ-055 | policy |

## Open questions

- **Q-M1** What happens to the MQ unlock if the console is reset during the extended credits (MI-002)? Route answer: never reset until the title screen returns.
- **Q-M2** Where a 3DS reload after the credits puts Link, and whether the file is saved at all after Ganon (MI-030, MI-031): N64 code says the Ganon's Tower entrance with no save; confirm on the normal-quest clear, which is the first chance.
- **Q-M3** Is any Boss Challenge entry or the Gauntlet lost after the credits reload? Unlikely (it runs from Link's bed), unsourced.
