---
id: 05-rhythm
title: "Rhythm sections"
summary: "How the moving cursor works, the Rhythm Bonus, the Gem Wing, the Tango and the poker game, and input lag on the Deck."
---

## Timing on the cursor

Three story missions are played as button-timing sections instead of normal levels: the laser walk through Boltaire's **Gem Wing**, the **Tango** at the Countess's villa on Glaciara, and the **poker game** in the casino's High Stakes Room. Clank moves by himself; your only input is pressing buttons on cue.

- Button symbols (Cross, Circle, Square, Triangle) travel across the screen towards a **cursor on the right-hand side**. Press each button as its symbol reaches that point.
- **Time your presses off the cursor, not the music.** The cursor's pulse is the beat the game checks; timing to the music leads to misses.
- Some cues are **long notes**; the game's help explains them the first time one appears.
- A late, early or wrong press is a **missed cue**. In the laser walk a miss means Clank walks into a laser and loses health; run out of health and you restart the section.
- The button symbols use the PSP's shapes. On the Deck the face buttons are in the same places (Triangle top, Cross bottom, Square left, Circle right), so learn them by position, not by the Deck's letters.

All three sections can be replayed from Case Files → **Special Missions**, which makes them the place to practise.

## The Rhythm Bonus

Hitting cues in a row builds a **Rhythm Bonus** shown on screen, which multiplies your score; a missed cue ends the streak. In the Gem Wing and the Tango the score doesn't matter, only whether you miss. In the poker game the score is the whole point of one skill point, and there the Rhythm Bonus is the thing to watch: it makes your score climb faster the longer your streak runs.

## Gem Wing

Boltaire, mission "The Night Fox": Clank walks through the museum's laser halls on cue. Two skill points, which **can't share a run**:

- **Triple Platinum Record:** finish the whole section **without missing a single cue**.
- **Pyrrhic Victory:** take damage **only in the very last segment**. Play every earlier segment cleanly, then in the last segment stop pressing and let Clank walk into the final laser.

Play it once for one, then replay it from Case Files for the other. Triple Platinum Record is the hard one; it's also the best test of whether your setup has input lag ([below](#input-lag-on-the-deck)).

## The Tango

Glaciara, mission "Tango of 100 Sorrows": a ballroom dance with the same cue system. One skill point, **Perfect Tango**: don't miss a single cue. Replay from Case Files until it lands.

## High Stakes poker and Lucky Sevens

The casino's High Stakes Room, mission "High Risk vs. High Stakes": a poker game played as a rhythm section, interrupted twice by a **Gadgebot fight** against henchmen. Beat the henchmen quickly in each fight: they can set off traps that hurt Clank. The poker scoring ends when the **second Gadgebot fight** starts.

**Lucky Sevens** asks for a score of **exactly 77,700**. The game checks the score once, a few seconds after the poker ends; 77,800 or more fails it for that run.

How the score works (from the game's code):

- Every hit adds **100 × the Rhythm Bonus**. The bonus starts at ×1 and goes up by one for every four hits in a row, to a cap of ×20 (2,000 a hit). A clean streak adds 100, 100, 100, then 200 four times, then 300 four times, and so on.
- A missed cue resets the bonus to ×1 and **takes no points away**. The score only ever goes up, in steps of 100.

How to steer it:

1. Watch the score, not only the cues. Aim to be **a little over half** (about 39,000) when the first Gadgebot fight starts.
2. After it, play normally until you are about 1,000 short.
3. Then **miss one cue on purpose** to drop back to ×1. The next three hits add 100 each, the fourth 200. Before each press, check the gap: if the next hit would take you past 77,700, miss that cue instead.
4. When you reach **77,700**, stop scoring: let every remaining cue go. Each miss costs health, so arrive at 77,700 with enough health to survive until the second Gadgebot fight.
5. If you overshoot, or the score is short when the fight starts, reset and load your save, or finish the mission and replay it from Case Files.

**A Gadgebot Stands Alone** (never use the revive command in either Gadgebot fight) fits in the same run: attack yourself and order the others to attack, but never pick Repair ([Gadgebots](hb:11-gadgebots#commands)).

## Input lag on the Deck

Nobody has reported this game on a Steam Deck. On PC, one player found PPSSPP sometimes ignored or delayed presses in these sections. Setup has you test the Gem Wing first; if presses land late:

1. In PPSSPP's graphics settings, lower **Buffer graphics commands**.
2. Turn on **Low latency display** (Vulkan). Turn it off again if the game starts to stutter.
3. Replay the Gem Wing from Case Files to check.

If presses still land late, try pressing a touch early and watch whether the cues register.
