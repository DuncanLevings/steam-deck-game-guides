# Rebalanced Awakening v4.21

Everything here is decoded from the mod's own files (DAT-02) and compared with the original. The author's release thread (S005) gives the intent. The owner pasted the first page of the version thread (S012). It covers versions 1.0 to 3.31, up to May 2021, and its fold-out change lists were closed when copied. For v4.21 the files decide.

| ID | Area | Change |
|---|---|---|
| MOD-01 | Install | Game files only. In Azahar it goes in the game's mod folder. Untested on the Deck |
| MOD-02 | Goals | Chapters 1, 2, 4 to 9, 11, 12, 15, 24 and Paralogues 17, 19, 21 and 23 change from rout to **defeat the commander**, and so does the second half of Chapter 23. Paralogues 1 to 16 keep theirs. Drops on those maps become missable |
| MOD-03 | Reinforcements | Nearly all now come at the start of the player's turn, so they can't act first |
| MOD-04 | Stats | Growths, class bases and stat caps are lower for everyone, though most units start with a little more HP and Luck. Pair Up bonuses are cut |
| MOD-05 | Classes | Many movement, weapon and promotion changes. Great Lord uses swords and bows with 7 movement. A new class, Dance Fighter, is Olivia's promotion |
| MOD-06 | Class change options | New sets for Robin, Donnel, Panne, Nowi, Cherche, Basilio, Flavia and others |
| MOD-07 | Characters | Late joiners and children start stronger. Henry joins promoted |
| MOD-08 | Weapons | Bows gain 3 Mt. Many old special weapons are renamed and reworked. Legendary weapons change |
| MOD-09 | Shops | Nosferatu is gone from the shops (merchants at Chapter 9 and Paralogue 3 can still stock it), and Physic is sold from Chapter 13. Bullion is worth half. The Rescue staff costs 3,840 instead of 1,280 |
| MOD-10 | Renown | All 33 rewards are replaced and each needs only **1 renown**: stat boosters, seals, Boots, Rescue, killer and brave weapons, large bullion. In effect a starting gift, open once Renown opens after Chapter 3 (inferred) |
| MOD-11 | Skills | Effects unchanged, but some classes teach other skills: Dark Flier teaches Shadowgift, not Galeforce. Only Dance Fighter teaches Galeforce (corrected 2026-12-24 from the class tables) |
| MOD-12 | Supports | Pairs and speeds are unchanged. The support log's own list is rebuilt, and its effect in play is unknown (`to-confirm.md` C-04) |
| MOD-13 | Paralogues 18 to 23 | They are marked as ordinary paralogues (type 1) instead of the SpotPass type, with unlock value 27, after Chapter 25. The author's changelog says the same: unlocked in one update, maps and reward characters tuned in a later one (S019). They add six recruits: Gangrel, Walhart, Emmeryn, Yen'fay, Aversa and Priam. **Part of the mod's 100% since 2026-12-25**, phases `60a` and `60b`. Paralogues 19, 21 and 23 change from rout to **defeat the commander**; Paralogue 19's new enemies come at the start of the player's turns 4, 5 and 6. Not yet seen in play (`to-confirm.md` C-09) |
| MOD-14 | Steve | A new Swordmaster enemy with a Rapier, first met in the Prologue. **He kills Frederick in one round.** Chapter 4's Marth carries a Rapier too |
| MOD-15 | Chapter 5 | No reinforcements. The waiting Wyverns come on turns 2 and 3 |
| MOD-16 | Chapter 6 | Four Assassins with Pass replace the Thieves, so blocking doorways fails |
| MOD-17 | Long-range mages | Mire, Meteor and Bolting users from Chapter 8 on. The worst are named in the stage files. The author gave the Chapter 15, 17 and 20 bosses such tomes on purpose; v4.21 gives them to other enemies too |
| MOD-18 | Chapter 22 | All twelve Deadlords drop a legendary weapon and charge on turn 5. The Recover staff is gone. The author gave out all twelve on purpose |
| MOD-19 | Paralogue 14 | The event that opens the later villages is gone, so their Speedwing, Bullion (L) and staff look unobtainable (C-10) |
| MOD-20 | Weapons | Wind, Elwind, Arcwind, Rexcalibur and Forseti are no longer effective against fliers. Ricken starts with Grafcalibur, which is |
| MOD-21 | Robin | Hit Rate +10 replaces Veteran, so pairing gives no extra EXP |
| MOD-22 | Install check | One player's Robin still had Veteran and Ricken's tome was a plain Excalibur: signs the files were not all copied. The author says to start a fresh save. **Check that Robin has Hit Rate +10 before playing on** |
| MOD-23 | Old crashes | Version 3.1 crashed on Paralogue 3 on a real console and in the renown list. The thread says emulator players did not see the first, and the author believed the second fixed. Unknown for v4.21 on Azahar |
| MOD-24 | DLC maps | The mod does not contain any DLC map files. The maps keep their placements and scripts but use the mod's class tables, so enemies are weaker. A player in S012 mentions known "DLC bugs" in version 3 without saying what they are (`to-confirm.md` C-16). **Known fault risk:** the mod renamed three weapons inside its data (Tyrfing, Mystletainn, Gáe Bolg), but Lost Bloodlines 3 and Rogues & Redeemers 1 to 3 still ask for the old names. Those maps may crash, or some enemies may have no weapon |
| MOD-25 | Dread Scroll | The DLC class Dread Fighter is replaced by Dance Fighter, so the scroll probably gives that class (inf.). Bride keeps its original high caps |

The per-map changes are in the stage files. Full lists are private in `source-notes/mod/diff/`.
