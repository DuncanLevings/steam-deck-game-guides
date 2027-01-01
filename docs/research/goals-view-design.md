# Goals view: design draft

Status: **approved and built, 2027-01-01.** The rules in force are in `docs/agents/` (`content-schema.md` → Tracks). One refinement: a goal step in a phase that also has story steps waits until the story reaches that phase. First user: Warframe ([track list](../../games/pc/warframe/research/goal-tracks.md)).

## Problem

The route is one ordered list. That fits games that run from start to finish. In a game such as Warframe the story is ordered, but the player then moves between many long farms. "Next" always points at the first unfinished step, so pausing a farm means saving its steps for later one by one.

## Only for games that ask for it

- A pack opts in with a `tracks` block in `game.json`. **Without it nothing changes**: same route, same Next, same compiled files.
- No game is named in the code. Warframe is the first pack to use it, and similar games can add the block later.
- **Proof before it lands:** compile every pack with the old and new code and compare the output. Only Warframe's may differ. The demo pack gets a small example afterwards, for testing.

## What the player sees

The nav already has its maximum of six items, so Goals lives **inside Route**, as a switch at the top: **Story · Goals · What now?** The app reopens the one used last.

**Story:** the phase list, without the steps that belong to a goal. Where a phase opens a goal, one line says so: "Opens a goal: Archon Shards".

**Goals:** one row per goal, in four groups.

```
NEXT UPGRADE
  Four Galvanized mods                      Better mods   >
  Why: the main step up before Steel Path

ACTIVE
  Better mods          2 of 8    Next: Earn 80 Vitus Essence
  Focus schools        1 of 5    Next: Farm 705,000 Focus
OPEN
  Rivens               0 of 2    Better later: finish a weapon first
NOT OPEN YET
  Steel Path star chart          Opens when the Steel Path opens
```

- **Next upgrade** is the first unfinished line of the pack's power order that is already open. "Show the whole order" opens the full list. It advises and never locks anything.
- **Start** and **Pause** are buttons on the goal's page. Several goals can be active. Pausing changes no ticks.
- A goal's page shows what it gives, when to stop, its steps as normal step cards, and handbook links.
- A goal finished to its **stopping point** says "Good enough for now" and leaves the rest for later.
- Goals that aren't open show their spoiler-safe name.

**What now?:** three choices, 20 minutes, an hour or a long session. Each shows up to three suggestions that are open and unfinished.

**Next button:** it continues where the player last was, in that goal or in the story. When a goal reaches its stopping point, it offers the next upgrade or the story.

**Name clash:** build files already have "goals" (a target that builds up beside the route), with a chip in the top bar. All nine Warframe builds use them. In games with tracks those become **Build targets** on screen. In the code and files the new thing is always a **track**.

## Content format

```json
"tracks": { "order": ["mods", "steel-path", "focus"], "power": "power-order", "now": "what-now" }
```

One file per track, `tracks/<id>.md`:

```yaml
id: mods
title: "Better mods"
spoilerTitle: "Better mods"
opensAfter: 24-eris-arbitration
enoughAt: 52-galvanized-buy-four     # the good stopping point
steps: [24-eris-vaults, 24-eris-retriever, "52-galvanized/*"]
```

- The text below the header is the goal's short introduction.
- `steps` **points at existing steps**. They stay in their phase files, so IDs, ticks, build notes and coverage are untouched. `phase/*` takes a whole phase.
- `tracks/power-order.md` lists the upgrades: title, why, done when, the step that ticks it and the track it belongs to. A build file may move or drop lines.
- `tracks/what-now.md` lists suggestions by session length, each with the step that opens it and the one that ends it.

**The validator checks:** every ID exists, a step has one track at most, the opening step is on the story path or in the same track, a track's own order respects `requires`, spoiler names are set, and every power line can be ticked.

## The risky part: spoilers and Next

Today the app remembers the **furthest phase reached** and opens everything before it. If a Warframe player ticked a Focus step in phase 54, every story phase up to Tau would be revealed.

- In games with tracks, only **story steps** count as story progress. Ticking a goal step never opens a story phase, handbook page, search result or Progress row.
- A goal step is visible once its goal is open, wherever its phase sits.
- `nextStep` takes a scope: the story or one track. Games without tracks use the scope "everything", which is today's behaviour.
- A phase whose steps all belong to goals disappears from Story.

These rules live in `app/src/lib/content.ts` (`maxReachedIndex`, `phaseOpen`, `gateOpen`, `nextStep`, `phaseStats`) and need tests first.

## Saved progress

- Ticks stay keyed by step ID, so no progress is lost in either direction.
- One new field per character: `tracks: { "<id>": { status: "active" | "paused", at } }`, merged by the newest change like steps. Backup files and sync carry it.
- **To settle while building:** an older app version that syncs the same save must not drop the field. If it would, raise the save version, as was done for characters.

## Build order

1. Format, compiler, validator, and the proof that other packs are unchanged.
2. Spoiler and Next rules, with tests.
3. Goals list, goal page, start and pause.
4. Power order and What now?
5. In-app help, demo example, and a check at 1280 × 712 with the largest text.
6. Warframe's track files, then the Primes additions.

Until part 6 the Warframe guide keeps working as it is.

## Left out on purpose

- **Weekly tick boxes that reset themselves.** They would suit Warframe, but need reset times, time zones and sync rules. They can be added later without changing this design.
- Automatic suggestions from play time or inventory. The app can't see the game.
- Dragging goals into a personal order.
