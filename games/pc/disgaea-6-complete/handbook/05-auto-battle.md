---
id: 05-auto-battle
title: "Auto-battle and Demonic Intelligence"
summary: "Let the game fight for you, repeat stages, and write exact orders for each job in your team."
---

## What it is

- **Auto-Battle** plays your units for you.
- **Auto-Repeat** starts the same stage again after a win. In the Item World it moves on to the next floor.
- **Demonic Intelligence (D.I.)** is the list of orders each unit follows on auto.

## Why it matters

Most of the levels in this game are earned while you do something else. A team with good orders wins in one turn, never runs out of SP and never stops. The default orders do neither: every unit walks in and attacks.

## How it works

- Auto uses the first ten units on your list, or the group you mark as its default. You can save **ten groups**. Keep one for levels, one for the Item World and one for bosses.
- A unit reads its D.I. from the top and does the first thing that's possible.
- You can use Auto-Repeat only on a stage you've already cleared.
- Editing D.I. opens with the bill **I Wanna Use Demonic Intelligence!** by Episode 3 (100 Mana).
- Higher speeds are bills too: 4×, 8×, 16×, 32× and Skip All. Turn each one on in **Settings** after it passes.

## Writing an order

Open **Characters**, pick a unit, then **Demonic Intelligence**. Choose a slot and **Edit**. Every line has three boxes:

1. **When?** A condition, such as "If an ally's HP is below 50%". Leave it out and the line always applies.
2. **To Whom?** A side first (**Enemy Forces**, **Ally Forces**, **Myself**), then a filter such as **Nearest unit**.
3. **Do What?** An action. **Every line must end in one**, or the game won't accept it.

Save, then choose **Set as Active D.I.** Copy and paste work between units, so write each job once.

**Advanced Settings** has three switches:

- **Attack Ally**: on Yes, the unit fires even with allies in the area. Use it with [Three Laws](db:evilities/evility-150), which protects them.
- **Enter Ally's Attack Area**: on No, units keep out of each other's way.
- **Order of Action**: the lowest number acts first. Give buffers low numbers and your best attacker the highest.

## Bills that add commands

Pass them in this order. All five cost **1,500 Mana** together.

| Bill | Commands worth having |
|---|---|
| The first bill | HP conditions, nearest or weakest enemy, attack and healing Specials, Defend, wait for the others |
| Enhance D.I.! (100) | SP conditions, support and ailment Specials, highest or lowest stat, farthest range |
| Enhance D.I. More! (200) | Resistances, number of enemies left, Specials of one element, Lift and Throw |
| Enhance D.I. Even More! (300) | Turn number, distance, avoid invincible or reflecting targets |
| Enhance D.I. Extra More! (400) | Boss present, item level, use an item, go to the Base Panel |
| Enhance D.I. to Its Limits! (500) | One Special **by name**, one class, position, random target |

The last one matters most. Until you have it, **lock** the Specials you don't want in **Characters → Status → Specials**, so that "use an attack Special" leaves only the right one.

## Three useful order sets

These three cover the story and most farming.

**Attacker**

1. Enemy, nearest: move until in range of an attack Special, then use it.
2. Enemy, nearest: normal attack.
3. Move toward the target.

**Mage for repeating a stage**

1. Enemy, nearest: move to the farthest range that still reaches.
2. Use your widest Special.

**Everyone else on that repeat**

1. Defend.

## Orders for each of your ten

Each list goes from the top line down. Where a Special is named, use **Use (Special)** once you have the last bill. Before that, lock the others.

### Witch

1. Enemy Forces, Nearest unit: **Move to the farthest valid attack range**, then use her best attack Special.
2. Enemy Forces, Nearest unit: normal attack.
3. Enemy Forces, Nearest unit: Move toward target.

From level 6,000 the Special in line 1 is **Elemental Burst**. It hits five panels in a line. Give her the **last** action number, so buffs land first.

### Mecha Girl

1. If I can move into attack Special range: Enemy Forces, Nearest unit, use **Full Strike**.
2. Enemy Forces, Nearest unit: normal attack.
3. Move toward target.

Turn **Attack Ally** to Yes and equip Three Laws. Full Strike ignores height and walls, so she clears maps where others get stuck.

### Zed and Valvatorez

1. If my HP is below 30%: Myself, Defend.
2. If I can move into attack Special range: Enemy Forces, Unit with the lowest remaining HP%, use an attack Special.
3. Enemy Forces, Nearest unit: normal attack.
4. Move toward target.

Against one boss, change line 2 to **Powerful foes** (fourth extra bill).

### :spoiler[Majolene]

Copy the Witch's list. When she shares the map with a stronger mage, put one line on top: **On Turn 1**, Myself, use **Magnificent Splendor**, which raises all stats for three turns.

### :spoiler[Melodia]

1. If I can move into support Special range: Ally Forces, Unit with the highest **INT**, use **Passionate Approach**. From level 1,200 it lets that ally act again. Choose **ATK** instead if a sword does your damage.
2. Enemy Forces, Nearest unit: use an attack Special.
3. Defend.

She must act **after** the unit she helps, so her action number is higher.

Before level 1,200, use **Floral Shower** in line 1. It raises everyone's ATK for the turn, so then she goes **first**.

### Clergy

1. If an ally's HP is below 60%: Ally Forces, Unit with the lowest remaining HP%, use a healing Special.
2. If an ally is afflicted by any ailment: Ally Forces, use **Espoir**.
3. If I can move into support Special range: Ally Forces, Unit with the highest ATK, use **Heroism** (level 1,200). It raises damage.
4. Defend.

Put the healing line first even in easy fights. It feeds the [Hospital](hb:08-hospital-quests) totals.

### Pleinair

1. Myself: Defend.

Her bonus works from anywhere on the map. She only has to stay alive, so leave her **beside** the Base Panel. A unit that goes back inside is off the map, and the bonus with it.

### Thief

1. Myself: Defend, on farming stages.
2. In the Item World: Innocents or objects first; then Enemy Forces, Nearest unit, normal attack.

Never let auto do the stealing you care about. It ignores direction and ailments. Steal by hand.

### Armor Knight

1. Enemy Forces, Nearest unit: Move toward target.
2. Defend.

With [Swift Stance](db:evilities/evility-128) she counters while she defends, so she does damage this way too. On a boss map, add **Aggro Aura** as line 1 to pull attacks onto her.

## Orders for special jobs

**Raise an item in the Item World.** Attacker orders on everyone, because each floor must be **cleared** to add a level. Turn on **Skip Innocent Towns** in the [Cheat Shop](hb:06-cheat-shop). Add one line on top for one unit: "If the item's level is above" your target, use a **Mr. Gency Exit**. Watch it work once before you leave it alone, and stock several.

**One big attack per run.** One mage attacks and nine Defend. It's the fastest set for boss stages such as 14-5, and nobody walks into the area.

**Ailment first, damage second.** A Mecha Girl with ailment Innocents acts first with Full Strike. Give the others **Wait until other units have acted**, then an attack Special.

## Using it effectively

- [Mana Charge](db:evilities/evility-153) or [Magic Collection](db:evilities/evility-98) keeps SP up on long runs.
- [D.I. Overclock](db:evilities/evility-556) adds 50% attack, only on auto.
- [Teleport](db:evilities/evility-147) stops units getting stuck on cliffs.
- [Three Laws](db:evilities/evility-150) stops wide attacks hitting your own team.
- [Zombie Revival](db:evilities/evility-7) brings a fallen unit back, so one bad turn doesn't end a run.
- Watch the first three runs. If they all look the same, leave it alone.
- To change a set in the middle of a run, turn auto off when a stage ends and edit on the deployment screen.
- Plug the Deck in for long runs.

## When it goes wrong

| What you see | Fix |
|---|---|
| A unit walks in circles | It can't reach its target. Give it Teleport, or a line with a normal attack |
| The Special never fires | Not enough SP, or allies in the way: Three Laws and Attack Ally |
| Runs slow down after a while | SP is running out. Lower the Special's level or add Mana Charge |
| Auto-Battle switches itself off | The game found no way forward. Finish that map by hand |
| The mage stands and defends | Remove Defend from her list |

## Common mistakes

- **Auto on a hazard map.** Fight 3-4, 4-4, 5-1, 7-4 and 12-2 by hand. The 7-4 replay is safe: its damage panels are gone.
- Expecting progress while the guide is up in Gaming Mode. The game is paused then, so leave it on screen to farm.
- Letting the store fill up. You can hold **2,000** items; use [Auto-Sell](hb:06-cheat-shop#auto-sell).
- Editing a list and forgetting **Set as Active D.I.**
