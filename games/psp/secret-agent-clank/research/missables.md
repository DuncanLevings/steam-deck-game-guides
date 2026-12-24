# Missables — Secret Agent Clank (PSP)

Short answer: **nothing in scope is shown to be permanently missable**, because every level can be replayed from Case Files. S005 agrees: no inventory item can be missed (S005 L2265-2267). The risks are: Challenge Mode overwriting the active save, Challenge-Mode-only content, a threshold that rises in Challenge Mode, run-long skill point conditions, and two traps reported by RA players. Tags as in `stages.md`.

## Can missions be replayed? (decides whether in-mission feats are missable)

**Yes, with medium-high confidence.** Evidence:

| Evidence | Source |
|---|---|
| Case Files menu lists every level by hero (Ratchet 5 arenas, Clank 10, Qwark 5, Gadgebots 3, Special Missions 7 + the Treehouse), with "Case solved" records | TX 5601-5636, TX 548-549 (D01) |
| A help topic "Case Files Usage" exists | TX 2182 |
| S003 advises finishing the lab once and replaying it to have the Blowtorch from the start | K451-453 |
| S004 reaches the Treehouse through Case Files → Special Missions | C296-297 |
| Arena and Gadgebot challenges can be continued or left for later ("continue the story or fight more rounds"; "try more Gadgebot missions or just move on") | L180-182, L202 |
| An RA player replays already-beaten arena challenges in Challenge Mode | R-A01 comment |
| An RA player "refights" the final boss from a save | R-A01 comment |
| Arena challenges "can be replayed at any time" | W02 L104 |

So every in-mission skill point and RA mission feat (RA#90-154) is **replayable**. What is not confirmed: whether a Case Files replay of a Clank level keeps gear picked up later (S003 implies yes) and whether replays count for skill points the same way as the story run (no source says otherwise). `verify` on the first replay (`to-confirm.md` M-replay).

## Gated by playthrough (cannot be got in the story)

| Item | Needs | Evidence |
|---|---|---|
| Therm-Optic Shades and all 27 alien codes (RA#45, RA#165-173) | Challenge Mode: drop box on Boltaire's slope before the first stealth section | C44-46; L768-769; D§9; S005 L833-835 |
| HIG Treehouse (RA#174) | all 27 codes | C50-53, C294-297 |
| Dallas Chalice (RA#89) | the three keycards plus the Treehouse (so Challenge Mode and all 27 codes) | S005 L1029-1046; Q01 L22 |
| Molten Bolt, Xeno's Capacitor, Thundercloud (RA#74-75) | Challenge Mode, Agency PDA at the replay start | S005 L257-263, L574-588, L638-644 |
| RYNO 2,000,000 (RA#58, RA#73) | Challenge Mode (replay count ≥ 1) | D§5, D§13 (CM-3 corrected) |
| Hot Foot 2.1 Beta 200,000 (RA#51) | Hot Foot owned, and Challenge Mode | D§5, D§13 |
| Titan / Proto upgrades (RA#59-72) | Challenge Mode | D§4; C68-70 |
| Robo-Ratchet and Klunk skins (RA#177, RA#182) | listed only in Challenge Mode | D§9, D§13 |
| Bolt multiplier (RA#88) | Challenge Mode | D§7 CM-4, D§13 |
| Health above 60 | Challenge Mode caps 90 / 85 | D§6 |

S005 lists all of these as Challenge Mode gains (L2201-2211). The confirm pass settled it from code: the "beaten or replay" test `0x20818` needs replay count ≥ 1 (and var 0x4A clear), so the post-credits **Warp** file gets none of them (D§13).

## Easier in the story than in Challenge Mode

| Item | Why | Evidence |
|---|---|---|
| Min Maxing (RA#139) | 1,075 points in the story, **1,550 in Challenge Mode** | D§8; K647-648 |
| All "no damage / no hit" skill points | Challenge Mode enemies hit harder and take more damage | C67-69 |

## Time-conditioned or unsourced (`verify`)

| ID | Item | What is known | Uncertain | Deadline |
|---|---|---|---|---|
| M2 | Treehouse **concept art** credits skill points | One RA player: viewing the concept art counted unearned skill points, without the RA unlock. **Confirm pass:** no skill point writes in the Treehouse module; the skill list reads only the earned bits (D§13). Probably RA-side | Resolved as far as the game goes | Precaution kept: concept art only after all 65 |
| M3 | Final boss softlock | One RA player: closing the emulator during the Klunk fight left the save unable to refight him | One source; cause unknown | Never close PPSSPP during All The Marbles; keep a separate in-game save slot from before the fight. To be confirmed while playing |
| M5 | Lucky Sevens exact score | **Resolved (D§13):** score must equal 77,700, checked once at the end; hits +100 × multiplier, misses reset the multiplier and keep the score | — | One attempt per poker run; replay the level if missed (stages §F1) |

## Settled since the first draft (S005, Q01)

| ID | Item | Answer | Evidence |
|---|---|---|---|
| M1 | Dallas Chalice | **Not time-limited.** Keycards: red in Asyanica (Number Woo works for…?), blue in Vaultbreakers, yellow in Saint Qwark, all on story missions that Challenge Mode replays. The Chalice is in the Treehouse, reachable only in Challenge Mode after all 27 codes; the code then heals once per planet visit. The old "before the final boss" deadline came from reading var 0x4A as "game beaten"; the Challenge Mode chalice shows the code works after the credits | S005 L961-1071; Q01 L22-34; D§9 |
| M4 | Starting Challenge Mode | **Replay overwrites the active save immediately**, with no slot choice. Save by hand to a second slot (Start → Options → Save) before the final sequence | S005 L243-248 |
| M6 | Keycards across playthroughs | Keycards never show in the inventory; Challenge Mode keeps the inventory and the Special menu but clears Case Files. Whether story-run keycards carry is not stated, so the route picks them up on both runs (the same mandatory missions); the Treehouse wall shows the result | S005 L952-953, L1042, L2201-2218 |

## Run-long conditions (break them and the level must be replayed)

All are replayable from Case Files; listed so the route plans one clean run each and pairs compatible ones.

| Level | Skill point | Condition | Pairs |
|---|---|---|---|
| Boltaire | Furious Fists Of Fury | melee only (stealth kills count) | with Silent Night (K123-124) |
| Boltaire | Silent Night | every takeable guard by stealth; dying and restarting from the checkpoint is allowed | with Furious Fists (K136-138) |
| Gem Wing | Pyrrhic Victory / Triple Platinum Record | damage only on the last laser / no missed press | exclusive (inference) |
| Asyanica | Robot Finds Ninja / Black Tie Affair | all 9 stealth kills / Tie-A-Rang only on every enemy | exclusive (K218-219) |
| Asyanica | Like The Wind | no hits in the level | — |
| Asyanica Qwark | Blaster Overload; Inverse Ninja Law | no regular blaster; 99 ninjas | compatible (K235-243) |
| Glaciara | Black Diamond | no obstacle hit in Villa Escape | — |
| Azcotal Alley | Master of Disguise / Deadly Hands + Trash Talk | 8 disguises with the last henchman alive / all guards before the fourth cart | Trash Talk + Deadly Hands together (K326-327); Master of Disguise separately (inference) |
| Rionosis Qwark | 52 Card Pickup; Dress For Success | cards and punches only; 3 hat hits | compatible (inference) |
| Casino | Beat The House | 20 stealth kills; respawns don't count | — (K361-384) |
| High Stakes | Lucky Sevens; A Gadgebot Stands Alone | 77,700; no revive | compatible (inference) |
| Lab | All Slime Must Burn | amoeboids by Blowtorch (and melee per D; RA says Blowtorch only) | replay with the Blowtorch from the start (K451-453) |
| Canals | Deep Six; Wake Of Destruction | no seeking-mine hit; destroy everything in Great Escape | compatible (inference) |
| Opera | Magnum Opus; Sold Out | no hit; 150,000 | compatible (K518, K527) |
| Showers | Ruba-Dub Club; Modesty | wrench on the King; never lose the towel in the Mega | different challenges |
| Graveyard | Revenant | salvage yard cleared unseen | — |
| Saint Qwark | Punchy; Sour Victory | punches only on pirates; lemons only on the boss | compatible (K635-636) |
| Prison arenas | Stainless Steel, Antaeus, The Law Can't Touch Me, Hanging Judge | Mega / main challenge conditions | one per challenge |
| Dam | Perfect Mirror | no leak over 20 rounds | with He Cleans Pools (K729-777 plan saves mowers for later rounds) |
| Underwater | l33t h4XX0r, Rust Proof, I'm Not There | no failed lock; no water; never seen | all three in one run possible (K817) |
| Klunk | Turn The Tables; A Pretty Good Likeness | 4 takedowns in a row, never taken down; never hit Robo-Ratchet | compatible (inference) |

## Order traps

| Trap | Why | Fix |
|---|---|---|
| Boltaire titanium bolts | both need the Jet Boots from the end of the level | backtrack in the same mission or replay Lv1 (W40-42) |
| Azcotal bolts and codes | hard during the chase | finish the chase, backtrack before entering the tunnel (L564-569; W50; C147-149) |
| Whip It Good | needs the Plasma Whip (vendor from Lv16) before the Breakout | buy it before Lv25 (D§5) |
| Case Files in Challenge Mode | cleared at the replay start; levels reopen only as the Challenge Mode story reaches them | collect each level's alien codes as the replay passes it; story leftovers from the second save slot (S005 L2216-2218) |
| Ratchet weapon XP | a won arena challenge pays a quarter of its XP and drop bolts (D§13); Challenge Mode clears all wins | level Ratchet's weapons in challenges not yet won in that playthrough |
| Hardcore Mode cheat | starts a no-save game (TX 489); out of scope | never select it |

## Not missable (checked)

- Titanium bolts: all 18 non-arena bolts are on the main path or a short side path of a replayable level (S001 + W01), the other 5 are arena Mega prizes (D§9).
- Arena, Gadgebot and vehicle challenges: stay open after the story mission (L180-182, L202, L330-331).
- Skins: Towel (first Showers challenge won), Clank Cowboy (clip 05D, High Stakes Room) and Qwark Cowboy (clip 09E, Qwark Dam chapter) are listed before the credits, and listed again in Challenge Mode regardless (D§13), so they can't be locked out.
- Cheats: unlock by skill point count (D§9).
- Weapons and mods sold by the vendor: the stock is cumulative, so nothing leaves the shop (D§5).
