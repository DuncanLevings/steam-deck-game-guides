---
id: "11-figurines-and-shells"
title: "Figurines and Mysterious Shells"
summary: "Where shells come from, how Carlov's machine really decides a draw, why the guide waits until the end to draw, and the rewards for a full set."
firstSeen: "02-deepwood-shrine"
---

## Mysterious Shells

**Mysterious Shells** are a second currency, spent only at Carlov's figurine machine in Hyrule Town.

- **Where they come from:** chests (several dungeon chests hold 20 to 100), grass, rocks, pots and enemies, four fusion chests of **200** each, the first wins at Anju's Cucco game, and Stockwell's shop (**30 shells for 200 Rupees**).
- **They only start dropping once you own the Earth Element**, from the first dungeon. Chests that hold shells are fine before then.
- **You can hold 999.** Shells picked up beyond that are lost. That doesn't matter here: the route's supply from fixed sources (about 1,400) is far more than the roughly 520 the whole collection costs, so nothing needs to be spent early to make room.
- Shell drops and sales **stop for good once you own the Carlov Medal** (every figurine).

:::variant{when="mod:reborn"}
**Shells cap at 9,999** with the enhancement on, and Stockwell's shell sale follows the new cap.
:::

:::variant{when="mod:definitive-edition"}
**Shells cap at 9,999**, every loose shell you pick up counts **5×**, and Stockwell sells **300** for 200 Rupees.
:::

## Carlov's machine

Carlov runs the figurine shop in Hyrule Town, reachable once the Cave of Flames is done. His machine is a lottery:

1. Talk to Carlov and choose how many shells to put in. **One is the minimum**; each extra shell adds 1 percentage point to the chance shown. Hold R to change the amount in steps of 10.
2. The machine drops an egg. A **new figurine** goes into your collection; a **duplicate** is worthless and gives back 5 Rupees.
3. The shells are spent either way.

There are **136 figurines**: people, enemies, bosses and places. Each one only joins the machine's pool once a condition is met: most open as the story moves on (after each dungeon, for example), and **11 need something optional** first, such as a fusion, a golden enemy or finishing a side quest. The route meets all 11 before the ending. **130** can be won before the credits; the last **6** only enter the pool after the ending, on a file saved after the credits.

Every figurine with the condition that adds it to the pool: [Figurines](db:figurines). The list fills in when you reach the figurine phases after the credits.

**Never draw when Carlov says he has nothing new.** The shown chance is then 0%, but the hidden minimum (below) still applies, and a "win" with nothing left to win marks a random figurine as owned without adding it to your count. The count then stays one short of 136 and the Carlov Medal can never be earned. Nothing is written until you save, so if it happens, soft reset (A + B + Select + Start) without saving and load. On the route he only says it if a figurine's unlock was missed: check the gallery for the gap instead.

## The real odds

The machine shows a chance before each draw, but the real rule (from the game's code) is a bit kinder:

- **Shown chance** = 100 × (figurines in the pool you don't own) ÷ (figurines in the pool), rounded down, never below 1%, plus 1 point per extra shell, up to 100%.
- **Hidden minimum:** at the moment of the draw, the game raises the chance to at least **15%** while you own under 50 figurines, **12%** under 80, **9%** under 110, and **6%** after that. The screen never shows this.

What that means:

- **One shell per try is always cheapest.** Each extra shell adds a point of chance but costs a full try's worth of shells. Below the hidden minimum, extra shells buy nothing at all: if the shown chance is 3% and the minimum is 6%, putting in 4 shells still gives 6%.
- Extra shells only save **time**: fewer egg animations for the same number of figurines. Use them only if shells are plentiful and you're short of patience.
- The chance falls as your collection fills, so the last dozen figurines cost the most.

:::variant{when="mod:reborn"}
**The hidden minimum is tripled**: 45% under 50 owned, 36% under 80, 27% under 110, 18% after that.
:::

:::variant{when="mod:definitive-edition"}
**Each draw is rolled three times and the best result kept**, so a 15% chance works out to about 39%. Misses still happen.
:::

## When to draw

**The guide draws every figurine after the credits, with all 136 in the pool.** The shown chance is based on how much of the pool you're missing, so a bigger pool means better odds for the same collection size.

- Drawing all 136 at one shell per try with the full pool costs about **520 shells** on average.
- Drawing 130 before the ending and the last 6 after costs about **600**; drawing in batches along the route costs **700 to 900**.
- Figurines give nothing in play, so there's no reason to start early.

The route banks shells until then. The draw phases after the credits budget 45 to 60 minutes each.

:::variant{when="mod:reborn"}
With the tripled minimum, the full set drawn the same way costs about **360 shells**.
:::

:::variant{when="mod:definitive-edition"}
With best-of-three draws, the full set costs about **240 shells**, and shells are worth five times as much.
:::

## Herb's Music House

**Herb**, standing outside Mama's Cafe in Hyrule Town, wants to see a complete collection. Show him enough figurines and he opens the house with the robot on its roof:

- He checks figurines **1 to 130** only, before or after the credits. (Some written guides say all 136 after the credits; the game's own code counts only the first 130.)

Inside: a **Piece of Heart**, three chests of **200 Rupees**, and a **phonograph** that plays the game's music: 28 tracks before the ending, **52** after.

## The Carlov Medal

Owning all **136** figurines earns the **Carlov Medal**, the completion mark for figurines. After it, shells stop dropping and Stockwell stops selling them. With the Medal and the Music House done, figurines are finished.

Skipping the figurines entirely costs the Medal and the Music House Piece of Heart, which leaves you on 19¾ hearts instead of 20.
