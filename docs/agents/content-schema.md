# Content schema

The single source of truth for what a game content pack looks like. The app's build step compiles packs into JSON; the validator enforces everything marked **MUST**.

## Pack layout

```
games/<platform>/<slug>/
  game.json          MUST  manifest (incl. mods, difficulty, permadeath, theme)
  intake.md          MUST  owner's answers from the intake interview
  sources.md         MUST  research sources + notes on conflicts
  coverage.json      MUST  achievement/collectible checklist → step mapping
  handbook/          MUST  "how to play" mechanics primer, one Markdown file per topic
    01-basics.md
    ...
  phases/            MUST  ordered walkthrough, one Markdown file per phase
    00-setup.md
    01-<name>.md
    ...
  builds/            OPT   build files, one Markdown file per build (games with `characters` only; see "Characters, passes and builds")
  tracks/            OPT   goals beside the story path, one Markdown file per goal, plus the power order and "What now?" (see "Tracks")
  keep.json          OPT   items worth keeping for future builds (games with `characters` only; see "Keep list")
  data/              OPT   reference databases (JSON), generated from the game's data where it can be read
    <db-id>.json
  media/             OPT   images (sparingly — see "Media")
  research/          OPT   agent working notes; NOT shipped in the build
  ids.lock.json      AUTO  published step IDs (and build plan and keep IDs), written by `npm run content`. Commit it; never edit by hand
```

The validator fails if a step ID listed in `ids.lock.json` disappears. That's how ID permanence is enforced.

## `game.json`

```jsonc
{
  "schemaVersion": 1,
  "id": "disgaea-5-complete",          // = folder slug, MUST be unique across all platforms
  "title": "Disgaea 5 Complete",
  "series": "disgaea",                  // stable series slug for platform-local library grouping
  "platform": "pc",
  "edition": "Steam, includes all DLC", // exact version the guide targets
  "status": "draft",                    // draft | in-progress | complete
  "writtenThrough": "05-chapter-4",     // last phase that is fully written
  "goal": "full-100",                   // full-100 | completionist-lite | main-story
  "demo": false,                        // optional; true only for the test-fixture pack (hideable in Settings)

  "device": {                           // how the game runs on the target device, the Steam Deck
    "runsVia": "Windows layer (GameHub / Winlator)",
    "compat": "unknown",                // unknown | great | good | playable | poor | broken
    "notes": "Community reports + recommended settings; details in 00-setup",
    "verified": false                   // true only once the owner confirms on device
  },
  "odin": { … }, "thor": { … },       // DEPRECATED: earlier research for the AYN Odin 3 Portal / Ayn Thor.
                                        // Validated, never shipped or shown. Keep as a record; don't add new ones.

  "difficulty": {
    "setting": "Hardest available",     // what "max difficulty" means for THIS game
    "notes": "No difficulty menu; use X/Y in-game levers. See handbook 'difficulty'."
  },

  "permadeath": {                       // omit entirely if the game has none
    "enabled": false,
    "policy": "zero-loss",              // zero-loss (soft reset to last in-game save on any death) | accept-losses
    "rewind": "Name of a game-native rewind mechanic, if any (never an emulator feature)"
  },

  "theme": {
    "family": "disgaea",                // MUST exist in app/src/themes/families/
    "accent": "#c2185b"                 // OPTIONAL per-game tweak; validator checks contrast
  },

  "variant": {                          // OPTIONAL: only when this pack is one version of a game with several guides
    "of": "fe8-sacred-stones",          // group id shared by every version (kebab-case)
    "ofTitle": "Fire Emblem: The Sacred Stones", // the shared library tile's title, identical in every version
    "label": "Vanilla",                 // this version's name in the picker, unique in the group
    "summary": "The original game.",    // optional one-liner shown in the picker
    "order": 0                          // optional picker order (lower first), then by label
  },

  "cover": "media/cover.webp",          // OPTIONAL library card art: the game's primary cover, owner-supplied (see "Media")

  "mods": [                             // omit or [] if the game has no mods worth supporting
    {
      "id": "overlord-v3",              // kebab-case, permanent
      "name": "Overlord Edition",
      "aliases": ["Overlord V3"],      // other names the text uses; validator-enforced
      "version": "3.x",
      "url": "https://…",
      "summary": "One-line description of what it changes.",
      "changes": ["rebalance", "new-content"],   // rebalance | new-content | removes-content | qol | difficulty | visual
      "conflictsWith": ["classic-enhanced"],
      "defaultOn": true,                // optional: ticked in advance when the app first asks for the mod set (owner's choice per game)
      "requires": [],
      "deviceCompat": "unknown",        // Steam Deck, same scale as device.compat (odinCompat/thorCompat are deprecated)
      "achievements": "Still unlock"    // effect on achievements, if known
    }
  ],

  "characters": { … },                 // OPTIONAL: passes, per-character options, choices and builds. See "Characters, passes and builds"

  "phases": [ "00-setup", "01-prologue", "02-chapter-1" ],  // MUST match files in phases/
  "handbook": [ "01-basics", "02-combat", "03-item-world" ], // MUST match files in handbook/

  "databases": [
    {
      "id": "evilities",
      "title": "Evilities",
      "file": "data/evilities.json",
      "summaryFields": ["type", "effect"],   // shown on list cards (max 2)
      "searchFields": ["name", "effect"],
      "fields": [
        { "key": "type",      "label": "Type",       "kind": "enum" },
        { "key": "effect",    "label": "Effect",     "kind": "text" },
        { "key": "cost",      "label": "Cost",       "kind": "number" },
        { "key": "learnedBy", "label": "Learned by", "kind": "ref", "ref": "classes" }
      ]
    }
  ],
  "glossary": { "HL": "Hell — the money currency" }
}
```

`"checklist": true` on a database gives every entry a check circle, a done count and **Hide done**: for lists the player works through, such as quests or an item record. Ticks are per game and keyed on the entry id, which is why entry ids are permanent. Coverage still maps to steps: link the list from the step that finishes it.

Field kinds: `text` (Markdown allowed), `number`, `enum`, `bool`, `ref` (id or array of ids in another database), `list` (array of strings).

## Versions vs mods

Reuse the same `series` slug across all games and versions in a franchise, including games on other platforms. Use the matching theme family for its display name and styling. The library automatically adds a series tile on platforms with multiple distinct games in that series. Versions under one `variant.of` count as one game. Adding a pack to an existing series requires no navigation code.

Use a **mod** when the change keeps the same chapters, maps and cast, so a step can carry a variant line (quality-of-life patches, small rebalances). Use a **separate pack with `variant`** when the version replaces the content: a ROM hack or overhaul that changes the chapter list, cast or maps, or any version that is its own ROM and can't be combined with the others. Each version pack has its own ID, step IDs, progress and 100% scope; the app groups packs with the same `variant.of` into one library tile that opens a version picker. The validator checks that versions in a group share `ofTitle` and platform and have distinct labels. Version packs may reuse step-ID names from each other, since IDs only need to be unique within a pack. Research is shared, not repeated: see `research-and-sourcing.md` → Version groups.

## Mods & conditional content

The owner selects **active mods per game** in the app (stored with their progress). Content declares which mod setups it applies to with a `when` expression.

### `when` expressions

| Expression | True when |
|---|---|
| `vanilla` | no mods active |
| `mod:overlord-v3` | that mod is active |
| `!mod:overlord-v3` | that mod is not active |
| `a \| b` | either is true |
| `a & b` | both are true |
| `pass:elite` · `build:x` · `opt:x` · `pick:x` | Games with `characters` only. See "Characters, passes and builds" → Conditions |

No `when` = always shown. `when` is allowed on: phase frontmatter, handbook frontmatter, steps, `:::variant` blocks, database entries, coverage items, build brackets.

### Rules

- **Same outcome → same step ID.** If a mod only changes *how* you do something, keep one step and put the differences in `:::variant` blocks, so progress carries over when mods are toggled.
- **Different outcome → separate step** with its own ID and a `when`.
- Mod-only phases are allowed (`when` in frontmatter); they still appear in `game.json` `phases` in route order.
- Database entries can override fields per mod (see Databases). Entries a mod removes get `when="!mod:x"`.
- Coverage items a mod changes or removes get `when` too; the coverage % is computed for the active setup.
- **A mod is never named where it can show without that mod** (owner rule, all games). Any text that names a specific mod, or describes what it changes, sits inside a `when` that requires that mod: a mod-only phase, step or handbook topic, a `:::variant{when="mod:x"}`, or `verifyWhen` for a `verify`. This covers titles, summaries, step attributes and shorthand such as "vanilla/X" or "outside X". Shared text describes the shared behaviour without naming mods; a `!mod:x` variant must not name x or any other mod either. List each mod's other names (abbreviations) in its `aliases`; the validator fails any name or alias found outside its mod's scope. It can't catch a mod named by a common game word, so check those by hand. The app follows the same rule: variant boxes and Mod badges are labelled only with mods that are on (a `!mod:x` box shows the current setup, e.g. "Vanilla").
- If a mod is a **total overhaul** (different story/route), raise it at the route checkpoint. It may deserve its own pack (`<slug>--<mod-id>`) rather than heavy conditionals.

## Characters, passes and builds

For replayable build-driven games (action RPGs such as Grim Dawn): several characters per game, each following a **build** that adjusts one shared route. Approved by the owner 2026-12-17; evidence in [the Grim Dawn build survey](../research/grim-dawn-build-survey.md). Every part is opt-in through `game.json` `characters`; packs without it work exactly as before.

> **Status: built (all 6 parts, 2026-12-21).** Characters, passes, options, choices and choice steps, complete build files (order, picks, skip, inserted steps, stages, brackets, loot blocks, play blocks, goals, gear), the keep list and account-scope coverage all work (`app-architecture.md` → Characters and builds rollout).

| Concept | What it is |
|---|---|
| **Character** | One playthrough: name, build, options and its own progress. A game without `characters` has one hidden character. |
| **Pass** | One run of the campaign at one difficulty (e.g. Normal, Elite, Ultimate). A phase can repeat once per pass. |
| **Build** | A file in `builds/`: masteries, sources, stages, how to play, brackets, loot watch, gear plan, goals, choices, inserted steps and a phase order. |
| **Stage** | A part of a build with its own plan (levelling, transition, budget endgame, final). Starts at a level, or once a goal is done. |
| **Bracket** | A level band of a stage (e.g. 30–40): skill points, devotion or talents, attributes, gear check. Checkable; the player ticks it, and the app never asks for the player's level. |
| **Note** | What the build says about one shared step, shown inside that step. Not checkable. |
| **Checkpoint** | A bracket's row on the route, at the point its top level should be reached. Same tick as on the Build tab. |
| **Goal** | Something that builds up while the route goes on: a reputation tier, a currency count, an item. Has a target and a "by" point. Checkable. |
| **Loot block** | What to look for, equip and swap over one stretch of the build's route (phase to phase). Not checkable. |
| **Play block** | How to play the build: skill bar and bindings, the fight loop, positioning and defences, bosses. For every stage, or for one stage. Not checkable. |
| **Keep list** | `keep.json`: items worth stashing for future builds, with where on the route they come from. Any build; ticked once per game. |
| **Choice** | An exclusive decision, per pass or per character. Picked by the build or by the player at the choice step. Hides the other branch's steps. |

### `game.json` → `characters`

```jsonc
"characters": {
  "passes": [                            // campaign difficulty runs, in order
    { "id": "normal",   "label": "Normal" },
    { "id": "elite",    "label": "Elite" },
    { "id": "ultimate", "label": "Ultimate" }
  ],
  "options": [                           // per-character toggles, usable as `opt:` in `when`
    { "id": "fast", "label": "Fast route (bosses and main quests only)" }
  ],
  "choices": [
    { "id": "witch-gods", "label": "Kymon's Chosen or the Order of Death's Vigil",
      "per": "pass",                     // pass | character
      "options": [ { "id": "kymon", "label": "Kymon's Chosen" },
                   { "id": "order", "label": "Order of Death's Vigil" } ] }
  ],
  "builds": [ "bleed-reaver" ]           // MUST match files in builds/ (may be empty)
}
```

Choice option IDs are unique across all choices in the pack, so `pick:` terms are unambiguous. An optional Hardcore/permadeath character mode is not supported for this owner (owner decision 2026-12-17): don't add a Hardcore option or Hardcore variant text; exclude Hardcore-only achievements in `coverage.json` with that reason.

### Passes

- `repeat: [normal, elite, ultimate]` in phase frontmatter compiles the phase once per listed pass. The compiler suffixes the phase ID and every step ID in it: `02-act-1@elite`, `02-act-1-krieg@elite`. Authors write bare IDs; progress and `ids.lock.json` use the suffixed ones. Phases without `repeat` aren't suffixed.
- Links and anchors inside a repeated phase (`step:`, `requires`, `affects`, `opensAfter`) resolve within the same pass when written bare. Write the suffix to point at another pass.
- Text that differs by pass goes in `:::variant{when="pass:elite"}`. A step that exists on one pass only gets `when="pass:ultimate"`.
- `game.json` `phases` is the **default order** within one pass. Passes run in order unless a build says otherwise.
- `opensAfter: <step-id>` says which step must be done before the phase can start. It is what makes a reorder legal (an expansion that opens after the first act's boss, not after the base game ends). Phases without it open after the previous phase in default order. The step must be in an earlier phase; in a repeated phase a bare ID resolves within the same pass.
- **Order of copies:** consecutive repeated phases form one block, played in full once per pass (Act 1–3 Normal, then Act 1–3 Elite). A phase without `repeat` ends the block.
- **Passes only:** a game whose `characters` holds passes and nothing else (no builds, options or choices) keeps a single character, and the app hides the Build tab, character chip and character list for it.
- **Titles:** each copy's title and spoiler title get ` · <pass label>` appended, and the route list groups copies under a heading per pass.
- **Pass-only content:** a variant or step whose `when` depends only on the pass is resolved at build time: it becomes plain text in the passes it applies to and is dropped from the rest. `pass:` terms are only allowed inside repeated phases. `affects`/`requires` pointing at a copy that a pass leaves out are dropped for that pass; links and coverage must name a copy that exists.
- **Other references:** `coverage.json` steps, `step:` links from outside the phase and `firstSeen` take a suffixed ID (`02-act-1-krieg@elite`, `02-act-1@elite`). A bare phase ID in `firstSeen` means its first copy. `writtenThrough` takes the phase file ID and publishes every copy of it.

### Conditions

| Term | True when |
|---|---|
| `pass:elite` | the step's copy is in that pass |
| `build:bleed-reaver` | the character follows that build |
| `opt:fast` | the character has that option on |
| `pick:kymon` | that option is picked (in this pass, for a per-pass choice) |

They combine with mod terms (`opt:fast & mod:x`). Like mods (hard rule 15), **a build is never named where it can show without that build**: build-specific text lives in a build file or inside `build:x`.

### Choice steps

```markdown
:::step{#03-act-3-witch-gods kind=choice choice=witch-gods priority=required}
### Side with one of the witch gods
What each side offers, and what you lose.
:::
```

The app shows one button per option. Picking one marks the step done and records the pick for the character (and pass). Until the player picks, the build's pick applies; its button is marked with the build's name and comes first. Steps of the unpicked branch carry `when="pick:<other>"` and are hidden.

- In a repeated phase, a bare `pick:<option>` of a per-pass choice means this pass's pick. Elsewhere it needs the pass: `pick:kymon@elite`. A per-character choice's option never takes `@pass`.
- A per-pass choice's step must be in a repeated phase. `kind=choice` and `choice=` go together.

### Build files (`builds/<id>.md`)

Frontmatter holds the structured parts; the body holds play blocks, brackets, loot blocks, notes and inserted steps.

```markdown
---
id: bleed-reaver
title: "Bleed Reaver"
summary: "Bleed melee with a werewolf form. Strong from the start; peaks with a crafted set."
masteries: [berserker, nightblade]         # entries in the pack's masteries (or classes) database
sources:
  - { title: "Bleed4me Bleeding Reaver", url: "https://forums.crateentertainment.com/t/…/158017", patch: "1.3.0.5" }
online: "Level 50, with the Scarab Shell and Blade Spirit"
order:                                     # phase order override; unlisted phases follow in default order
  - 01-act-1@normal
  - 10-fg-act-1@normal                     # the expansion straight after the first boss
  - 11-fg-act-2@normal
  - 02-act-2@normal
picks: { witch-gods: { normal: kymon, elite: kymon, ultimate: order } }
skip:                                      # shared steps this build doesn't need; shown as suggested skips
  - { step: 05-act-5-crafting-intro, why: "No crafted gear before level 90" }
stages:
  - { id: levelling, title: "Levelling",      from: "level 1" }
  - { id: budget,    title: "Budget endgame", from: "level 90" }
  - { id: final,     title: "Bloodmane set",  from: "goal:bleed-reaver-bloodmane" }
goals:
  - id: bleed-reaver-legion-respected
    kind: rep                              # rep | item | currency | other
    target: "Black Legion: Respected"
    by: "02-act-4@normal"                  # phase or step ID; the app warns once the route passes it
    unlocks: "[Legion Cuirass](db:items/legion-cuirass)"
  - id: bleed-reaver-bloodmane
    kind: item
    target: "[Bloodmane set](db:sets/bloodmane), upgraded"
    steps: [bleed-reaver-bloodmane-blueprint, bleed-reaver-bloodmane-craft]
gear:
  - slot: shield
    tiers:
      - { stage: levelling, item: "db:items/scarab-shell", via: "step:bleed-reaver-scarab-shell", fallback: "Any shield with bleed damage" }
      - { stage: final,     item: "db:items/…", via: "…" }
---

::::play{#bleed-reaver-play-levelling stage=levelling}
- **Skill bar:** Blade Arc, Bloodthirster, Werewolf form; Rend bound to Blade Arc.
- **In a fight:** …
- **Positioning and defence:** …
- **Bosses:** …
- **Watch out for:** …
::::

::::bracket{#bleed-reaver-l-01-10 stage=levelling levels="1–10" after=01-act-1@normal}
- **Skills:** …
- **Devotion:** …
- **Attributes:** …
- **Gear check:** …
::::

::::loot{#bleed-reaver-loot-act-1 from=01-act-1@normal to=02-act-2@normal}
- **Look for:** physical and bleed damage on weapons; +Health and armour on everything else.
- **Equip if found:** [Scarab Shell](db:items/scarab-shell) (Act 1 bosses), any two-handed axe with bleed.
- **Swap when:** a weapon has more bleed damage, even at a lower item level.
::::

::::note{#bleed-reaver-note-krieg for=01-act-1-krieg@normal}
- **Weapon:** your bleed axe. He resists acid, so leave the acid skill off the bar.
- **Afterwards:** keep his blueprint for the crafted set.
::::

:::step{#bleed-reaver-scarab-shell kind=grind priority=recommended est=30m after=01-act-1-krieg@normal before=11-fg-act-2@normal grants="Scarab Shell, needed for Blade Spirit"}
### Farm the Scarab Shell
…
Done when: the Scarab Shell drops, or you switch to the fallback shield.
:::
```

Rules:
- Every ID in a build (steps, brackets, loot blocks, play blocks, notes, goals) starts with `<build-id>-` and is **permanent**, like any step ID (all go into `ids.lock.json`). Build steps don't repeat per pass; give the pass in their anchors.
- Inserted steps MUST have `after=` and/or `before=`, each a full step or phase ID (with pass suffix where it has one). The step goes right after `after`; with only `before`, right before it. Several steps on one anchor keep file order. Build steps follow every step rule (kinds, `grants`, `Done when`, help ladder).
- A grind for a random drop MUST accept the fallback in its `Done when`, so a bad drop never blocks the route.
- `order` moves the listed phases as one run, in the listed order, starting where the first of them sits by default; every other phase keeps its default place. It MUST be legal: each moved phase comes after the phase holding its `opensAfter` step, or, without `opensAfter`, after the phase before it in default order.
- `picks`: `{ <choice>: <option> }` for a per-character choice, `{ <choice>: { <pass>: <option> } }` for a per-pass one.
- `sources` is required (at least one, with an https `url`). The body holds only `::::play`, `::::bracket`, `::::loot`, `::::note` and `:::step` blocks.
- A build never hides a shared step. It lists ones it doesn't need under `skip` with a reason; skip propagation (`affects`, `ifSkipped`) works as usual once the player skips them.
- Readiness checks before a new pass (resistances, gear) are ordinary inserted `prep` steps with `before=` the pass's first phase.
- Brackets: one per level band per stage, in order (the validator checks they follow the order of `stages`). `stage=` names a stage and `levels=` is required. Write sections as list items (plain lines run together into one paragraph); keep each line short. **Every bracket needs a Gear check**; the other sections are optional.
- **Checkpoints** (owner rule, `guide-authoring.md` → Build tie-ins): `after=` on a bracket is the shared step or phase (with pass suffix where it has one) where the player should have reached the band's top level. A phase means its end. Take it from the game's level pace, not from a guess. The route shows a collapsed "Build check" row there. The validator warns about brackets without `after=` and rejects checkpoints that run backwards on the build's route.
- **Notes** (owner rule, `guide-authoring.md` → Build tie-ins): `::::note{#id for=<shared-step-id>}`, at most one per step and build. The app shows it in the step's "For your build" box, above the step's own text. One to three short lines, in Markdown; `:spoiler[]`, links and `:::variant` work. What to wield, buy, upgrade, infuse or save goes in the open; **how to win the fight goes in a `:::plan` inside the note**, so the help ladder still holds. Never on the build's own inserted steps: write it in the step.
- **Item lines** need no writing. The compiler takes them from `step:` links in gear `via` and in a loot block's **Equip if found**, when they name a shared step. In "Equip if found", make the link text the item's name. Introduce a link to a place or quest with "from", "in" or "at" (or put it in brackets after the item), and it's left out.
- **Quiet stretches:** the validator warns when more than five phases in a row hold nothing of the build (no note, checkpoint, item line, goal, inserted step or suggested skip).
- **Loot blocks** (owner rule, `guide-authoring.md` → Loot and build games): one per stretch of the route, so every part of the route has one; never only a levelling and a final tier. `from=` and `to=` are phase IDs (with pass suffix where they have one) bounding the stretch, inclusive; a block can cover one phase (`from` = `to`). The validator checks they exist, that `from` isn't after `to` in this build's route (its `order` applied), and that blocks follow the route in file order **without overlapping**. **Every loot block needs all three sections**, as list items: **Look for** (stats and affixes that matter here), **Equip if found** (named items and where they drop on the route ahead, linked to databases), **Swap when**. If a stretch has nothing new, say so in the section instead of leaving it out. Split a block when what to look for changes along its stretch. Spoiler-only names use `:spoiler[]`. Not checkable. The app shows the block covering the phase of the player's next step.
- **Play blocks** (owner rule, `guide-authoring.md` → Loot and build games): how to play the build, per stage where play changes. Without `stage=` a block covers every stage; there's at most one, and it comes first. With `stage=` (a stage id), at most one per stage, in the order of `stages`. The validator checks all of this. Sections are list items, like brackets: **Skill bar** or **Hotbar** (what goes on it, what's bound to what, toggles to switch on), **In a fight** (the loop), **Positioning and defence**, **Bosses**, **Watch out for**. **Every stage needs Skill bar (or Hotbar), In a fight and Bosses**, from its own block or the every-stage one. Where play changes inside a stage (a respec), say so in the block ("From the respec at 50: …"). Markdown, `:spoiler[]`, `step:`/`hb:`/`db:` links and `:::variant` work as in brackets. Only what the sources or the game's data say; anything else is left out or marked "To be confirmed while playing". Not checkable. The app opens the current stage's block; the every-stage block shows as one row above it (open when no stage block is current).
- **Required sections** (owner, 2026-12-22): the validator warns when a bracket, loot block or stage lacks one named above. It reads the bold label that starts a list item, so use these exact names, and keep them outside `:::variant`, whose text disappears without the mod. A label isn't enough: read each block and check that it answers its question for that stretch.
- Stage ids are short and unprefixed (`levelling`, `final`); `from` is free text or `goal:<goal-id>`. A stage that starts at a goal stays closed until the goal is ticked.
- Goals: `kind` is `rep`, `item`, `currency` or `other`; `target` and `unlocks` are Markdown; `by` is a step or phase ID; `steps` lists this build's steps that work towards it.
- Gear `item`, `via` and `fallback` are Markdown, or a bare `db:`, `step:` or `hb:` reference that becomes a link named after its target.
- Copyright: builds hold facts (allocations, items, places) in original words, with every source in `sources`. Items, skills and masteries link to databases generated from the game's data.
- Builds are written when the owner brings a build guide or planner link; don't invent builds.

### How the app builds a character's route

1. Start from the default phase order, repeated for each pass.
2. Apply the build's `order`; unlisted phases follow in default order.
3. Drop steps whose `when` is false for this character (mods, pass, build, options, picks).
4. Insert the build's steps at their anchors.
5. Mark the build's `skip` list as suggested skips.

Play blocks, loot blocks and the gear plan show on the Build tab only (`ui-guidelines.md` → Characters and builds). Notes, item lines and goals due at a step show inside that step, goals due by a phase above its steps, and brackets with `after=` as checkpoint rows. None of them count towards route progress. The current bracket is the first unchecked bracket of the current stage. A goal shows a warning once the route passes its `by` point unchecked. With no build, the route is the default order with no inserts.

### Keep list (`keep.json`)

Items worth stashing for **future builds**, whatever the current build (owner rule, `guide-authoring.md` → Loot and build games): set pieces, rare legendaries, blueprints, monster-only drops, crafting materials that gate endgame recipes. Games with `characters` only; optional.

```jsonc
{
  "items": [
    {
      "id": "keep-bloodmane-blueprint",              // "keep-<kebab-slug>", permanent (ids.lock.json)
      "item": "[Bloodmane blueprint](db:items/bloodmane-blueprint)", // Markdown inline
      "why": "Crafts the set two bleed builds finish in; it only drops in Act 5.",   // Markdown inline
      "where": "05-act-5-crypt@normal",               // step or phase ID: the first place on the route it can be had
      "source": "Rare drop from the crypt's chests",  // optional, Markdown inline: how it's had there
      "group": "Blueprints",                          // optional, shown beside the item
      "when": "!mod:x"                                // optional; mod, build, option and pick terms as elsewhere
    }
  ]
}
```

Rules:
- List items in route order. `where` is a step or phase ID (with pass suffix where it has one).
- `item`, `why` and `source` follow the copyright and mod-name rules of any text; hide later names with `:spoiler[]`. Entries whose `when` is false for the active mods are hidden.
- The app shows entries whose `where` is at or after the player's place on the route (the phase of the next step), with **Show all** for the rest. The player ticks "kept" once per game; every character shares the tick.

## Handbook (`handbook/NN-topic.md`)

The "how to play this game well" primer: every mechanic and attribute the player needs to understand to play effectively, ordered from basics to advanced. Steps link into it instead of re-explaining mechanics.

```markdown
---
id: item-world
title: "Item World"
summary: "How item levels, floors and innocents work, and why it's the core power loop."
firstSeen: 03-chapter-2     # spoiler gating: hidden until this phase is reached. Omit = visible from the start
when: vanilla | mod:overlord-v3
---

## What it is
## Why it matters
## How it works (numbers, formulas, caps)
## Using it effectively
## Common mistakes
```

- Topics are self-contained and short enough to read in 2–5 minutes. Split big systems into several topics.
- `## ` headings become anchors: link with `[text](hb:item-world#how-it-works)`.
- The first topic (`01-basics`) must cover controls, UI and core loop, plus how difficulty works in this game.
- Mod differences go in `:::variant` blocks, as in steps.
- **Version differences topic (owner rule, 2026-12-09).** Every pack whose `variant.of` names another pack (ROM hacks, overhauls, other editions) has a topic `02-<label>-changes` right after `01-basics`, titled "What <label> changes". So does every overhaul **mod** that changes systems, units, maps or balance (not a pure quality-of-life patch): a mod-only topic with `when: mod:<id>`. It covers, in detail, everything the version or mod adds, changes or removes compared with the base game, grouped by area (difficulty and options, combat rules, skills, weapons and items, units and classes, supports, chapters and story, world map and side content, post-game, quality-of-life, removed features), with numbers. Build it from `research/delta.md` (or `mods.md`), and link each area to the topic that teaches it in full. Content the player hasn't reached (new recruits and where they join, secret events, late chapters, post-game) goes inside `:spoiler[]`.
- Every `## ` section has content before the pack ships. Stage 3 stubs are headings only; the validator warns about each empty section, and a warning here means the player sees a blank part of the handbook.

## Phase files (`phases/NN-name.md`)

A phase = a chunk of play with one clear goal (a chapter, a post-game arc, a grind block). Aim for **20–90 minutes** of play so a commute can finish one.

```markdown
---
id: 02-chapter-1
title: "Chapter 1"
spoilerTitle: "Chapter 1"          # shown while the phase is unreached
summary: "Clear chapter 1, unlock the Item World, set up your first grind loop."   # route list one-liner; the phase page shows it only when there is no intro
est: 60m
recommendedLevel: "15–20"          # calibrated for MAX difficulty
deathRisk: high                    # permadeath games only: low | medium | high
when: vanilla                      # optional mod condition
repeat: [normal, elite, ultimate]   # games with `characters` only: one copy per listed pass
opensAfter: 02-act-1-krieg          # games with `characters` only: step that must be done before this phase can start
---

Short intro (MUST be 1–3 sentences, no lists): what this phase achieves and why it's ordered here.
Map layout, threats and objective details go in steps (writing-style.md → Play order and areas).

:::step{#02-chapter-1-buy-gear kind=prep priority=required est=5m learn="hb:basics#equipment"}
### Buy starter weapons for everyone
1. Talk to the **Weapon Shop** in the Pocket Netherworld.
2. Buy a bow for any archer-type unit and staves for healers.

Done when: every deployable unit has a weapon equipped.
:::
```

### Step directive

Container directive `:::step{...}` … `:::` (remark-directive syntax). Body = Markdown, starting with a `###` title. **If a step contains nested containers (`:::variant`), open the step with four colons `::::step` and close with `::::`.**

| Attribute | Req | Meaning |
|---|---|---|
| `#id` | MUST | Unique within the pack. Format: `<phase-id>-<kebab-slug>`. **Permanent.** |
| `kind` | MUST | `story` · `prep` · `grind` · `collect` · `boss` · `recruit` · `unlock` · `achievement` · `info` · `choice` (games with `characters` only) |
| `priority` | MUST | `required` · `recommended` · `optional` |
| `est` | SHOULD | Time estimate: `5m`, `1h30m`. Required for `grind`. |
| `missable` | — | `missable="Lost after you clear chapter 3"`. MUST on anything permanently missable. The app shows it as a "Missable:" box at the top of the step, so put the whole deadline here and don't repeat it in a `::callout{type=missable}` (the validator rejects that). |
| `grants` | — | What you get. MUST on every `optional`/`recommended` grind. |
| `ifSkipped` | — | Consequence of skipping. MUST on every skippable step that `affects` anything. |
| `affects` | — | Comma-separated step IDs that show a skip warning if this step is skipped. |
| `requires` | — | Comma-separated step IDs that must be done first (non-linear content). |
| `learn` | — | Comma-separated `hb:` links shown as "Read first" links. |
| `achievement` | — | Comma-separated achievement IDs from `coverage.json`. |
| `collects` | — | Comma-separated collectible IDs from `coverage.json`. |
| `verify` | — | `verify="Unsure if it's 3 or 5 clears"`. Shows an "unverified" badge and an "Unverified:" note at the top of the step. Never for time estimates or readiness alone. |
| `verifyWhen` | — | `verifyWhen="mod:x"`: show the `verify` flag only under this condition (`when` syntax). Use it when the doubt is about one mod setup but the step is shared, so other setups don't see it. |
| `when` | — | Mod condition (see above). |
| `risk` | — | Permadeath games: `risk="Unit X is targeted by the ambush on turn 3"`. Shows a danger badge and a "Risk:" box at the top of the step, so don't repeat it in a `danger` callout. |
| `at` | — | When in the area's play the step happens: `at="Turns 1–5"`, `at="Turns 6–8, alongside the seize"`, `at="On arrival"`. Shown under the title. Use it on every step inside an area that isn't the whole area. The app flags an area's last step itself, so don't start `at` with "Last" (the app drops a leading "Last" there; a bare `at="Last"` shows no time line). |
| `choice` | — | On `kind=choice` steps: the choice ID from `game.json` `characters.choices`. |
| `after` · `before` | — | Build files only: where an inserted step goes. See "Characters, passes and builds". |
| `deprecated` | — | See "Deprecating a step". |

Rules:
- Grinds MUST end with a `Done when:` line giving a **concrete, checkable** condition.
- `required` steps can still be skipped by the owner, but the UI warns. Only mark `required` what 100% truly needs.
- All numbers (recommended levels, grind targets, boss advice) assume **max difficulty** as defined in `game.json` `difficulty`.

### Areas

`::area[On the map: Chapter 7]{ends="Eirika seizes"}` on its own line between steps starts an **area**: one map, town, dungeon or stop where the player stays for a while. Every step after it, up to the next `::area`, belongs to it. The app draws the area as a band with a rail down its side, a "N of M done" count and a **"Before <ends>:"** list built from the area's unfinished missable, optional and recommended steps (nothing extra to write). Finished and upcoming areas fold to one line; the current one is open. A phase with two or more areas also gets a progress strip.

- Every phase written from now on SHOULD put all its steps in areas; a single-map phase still gets one area, because the "Before" list is the point. **Exception:** when a phase's steps have no logical place in the game to group them by (device or emulator setup, menu-only planning, a checklist that spans the whole game), leave the areas out; the steps still go in play order, and `at=` is optional there. Steps before the first `::area` (a phase-wide prep step) render as normal steps above the bands.
- `ends` is what ends play in the area, worded to follow "Before": `ends="Ephraim seizes"`, `ends="you leave Serafew"`. Without it the list reads "Before you leave".
- One level only: areas don't nest, and `::area` is only allowed in phase files, outside steps.
- The title is plain text (no spoilers, no Markdown) and unique within the phase. An area needs at least one step. Never name a mod in a title; an area whose steps are all hidden by the mod setup disappears.
- Order the steps by **when they're played** (see `writing-style.md` → Play order), and give each an `at=`.

### Other directives

| Syntax | Use |
|---|---|
| `:spoiler[text]` | Inline blurred span; tap to reveal. Boss names, recruits, plot. Revealed automatically once the step becomes the current one, so only use it for things that would spoil while the step is still ahead. |
| `::skipnote[text]{of=<step-id>}` | Shown only if `<step-id>` was skipped. |
| `::callout[text]{type=tip\|warn\|missable\|danger}` | Highlighted box. `danger` is for permadeath and other irreversible risks. Use sparingly. In a step, `missable`/`danger` callouts are for things the step's own `missable=`/`risk=` doesn't already say (mostly handbook and phase-intro text). |
| `:::variant{when="mod:x"}` … `:::` | Mod-specific text inside a step or handbook topic. Needs a 4-colon parent. |
| `:::threats` … `:::` / `:::plan` … `:::` | Help-ladder tiers in a step. See "Help ladder". |
| `::video{url="https://youtu.be/ID?t=95" title="…" creator="…" length="6m"}` | Video link (online only). See "Video". |
| `::matchup{id="types"}` | Interactive "what beats what" lookup from `game.json` `matchups`. See "Matchup lookups". |
| `![alt](media/file.webp "caption")` | Image. See "Media". |
| `[label](db:<db-id>/<entry-id>)` or `(db:<db-id>)` | Link to a database entry, or to a whole database. |
| `[label](step:<step-id>)` | Link to another step. |
| `[label](hb:<topic-id>#<anchor>)` | Link to a handbook section. |

### Help ladder (boss and tough-fight steps)

The owner chooses how much fight strategy to see (app setting **Boss help**: Prep only (default) / Prep + threats / Everything), and can open more from the step. So a boss step splits its strategy into three layers:

```markdown
::::step{#03-chapter-2-boss kind=boss priority=required est=20m}
### Defeat :spoiler[the Warden]
**Prep:** everyone level 25+, two healers, 5 Elixirs. Save in a separate slot first.

:::threats
- Targets the lowest-HP unit.
- Turn 4 and every 3rd turn after: a full-map attack for ~60.
:::

:::plan
1. Turn 1: …
:::

Done when: the Warden is defeated with no losses.
::::
```

Rules (validated):
- **Body = prep.** Always visible. Text before, between or after the tiers is all prep-level (keep `Done when:` and `::skipnote`s outside the tiers).
- At most one `:::threats` then one `:::plan`, in that order, directly in the step body (not inside a `:::variant`; put variants inside the tier instead). The step needs the 4-colon `::::step` fence.
- **`kind=boss` steps MUST have both.** Any other step that spells out an exact solution to its condition or challenge puts that solution in `:::plan` (and dangers in `:::threats`); important notes stay in the body (`writing-style.md` → Boss & encounter steps).
- `missable=`, `risk=` and `verify=` stay attributes. They're always shown, whatever the help level.
- Tier text is left out of search, so hidden help never leaks into results.

### Permadeath games

When `permadeath.enabled` is true:
- Every phase sets `deathRisk`. The phase header shows it.
- Steps that put a specific unit at real risk carry `risk=` with the threat and the counter (positioning, bait, what to kill first).
- Recruitment chains that need a specific unit alive MUST list that in the recruit step (e.g. "X must be alive and deployed"), plus an `affects` link from the earlier step where that unit is at risk.
- With policy `zero-loss`, boss/map steps say when to make a manual in-game save (and in which slot) and how to reset if someone dies: the soft-reset combo or emulator Restart, then which save to load (or Restart Chapter). Mention a game-native rewind only if the owner opted in at intake.
- The handbook MUST have a permadeath topic: how death works, how to reset (see `guide-authoring.md` → Save discipline), any game-native rewind, and which characters' deaths lock out content.
- Never mention emulator save states or rewind (AGENTS.md rule 12).

### Media

Images only where words genuinely fail: a map position, a puzzle layout, a menu that's hard to describe, a reference chart (e.g. a type chart generated from the game's own data, with the same facts also written out as text). Budget-conscious, because everything ships to GitHub Pages and the device cache.

- Prefer **hand-made SVG diagrams** (tiny, crisp at any size), then **WebP** screenshots.
- Raster images: max **1000 px** wide, target **≤ 120 KB**, hard cap **250 KB**.
- Pack budget: warn at **3 MB** total media, fail at **5 MB**.
- **Originality**: only diagrams made for this project or screenshots taken by the owner. Never copy images from other sites.
- Alt text MUST describe the image well enough to be useful without it.

**Cover art** (`game.json` → `cover`): the game's primary cover, shown beside the title on its library tile, version picker and Continue card. It's decoration with no alt text, and it's the one image that isn't original: the owner supplies it, and agents never fetch it. Use WebP, about **300 px tall**, **≤ 40 KB** (the validator warns above that); it counts toward the pack budget. A version without its own cover uses the cover of the first version in picker order that has one (normally vanilla), so ROM hacks need none unless they have their own art.

### Matchup lookups

For games with a type or element system (Pokémon types, elemental weaknesses), give the player a tap-to-look-up block instead of making them read a grid. Define the chart once in `game.json` and place it with `::matchup{id="…"}` in any handbook topic or step.

```jsonc
"matchups": [{
  "id": "types",
  "title": "Type matchups",
  "maxDefenders": 2,                       // a defender can have up to 2 types; multipliers combine
  "types": [{ "id": "fire", "name": "Fire", "color": "#e0702a" }, …],
  "chart": { "fire": { "grass": 2, "water": 0.5 }, … }  // attacker → defender → multiplier; leave ×1 pairs out
}]
```

The block has two modes: **My move's type** (pick one attacking type: super effective, not very effective, no effect) and **Their types** (pick up to `maxDefenders` types: 4×, 2×, ½, ¼, immune). Generate the chart from the game's files or a decomp where possible, cite the source in the pack's research notes, and cross-check it against any written list. The validator checks ids, colours and that every multiplier names a listed type.

### Video

For content where text is inherently vague: real-time bosses, precise timing or platforming, movement-heavy encounters.

- **Text advice first.** The step must still contain the essential strategy in text; the video supplements it.
- Link to a timestamp in a video made on the **same version/difficulty** where possible. Record it in `sources.md`.
- Videos are opened in the YouTube app/browser, never embedded. The UI marks them as needing internet.
- At most one or two per step; prefer short or timestamped clips over full playthroughs.

### Deprecating a step

Never delete a published step. Keep it with `deprecated="reason; see <new-id>"`. The app hides it but keeps its progress. Unpublished steps (beyond `writtenThrough`) may be changed freely.

## Databases (`data/<db-id>.json`)

```jsonc
{
  "id": "evilities",
  "entries": [
    {
      "id": "example-evility",        // kebab-case, permanent
      "name": "Example Evility",
      "firstSeen": "02-chapter-1",    // hidden until that phase is reached. Omit = always visible
      "when": "!mod:some-mod",        // optional mod condition
      "tags": ["unique"],
      "type": "Unique",
      "effect": "Original paraphrased description…",
      "notes": "Optional guide commentary (Markdown).",
      "variants": {                   // optional per-mod field overrides
        "mod:overlord-v3": { "effect": "Rebalanced: …", "firstSeen": "05-chapter-4" }
      }
    }
  ]
}
```

- **Where the game's data was decoded, generate the databases from it by script** (`research-and-sourcing.md` → Game data first); don't type them. Build the ones the player looks things up in mid-play: the roster (species, units or classes: stats, abilities, how each is obtained), moves or skills, enemy and boss teams, items and equipment. Each must be reachable from steps or the handbook: a boss step links its team card, a catch or recruit step links the roster entry, an entry links back to the step that obtains it.
- **Without game data**, only build databases the walkthrough or handbook actually links to, from written sources.
- Entry ids are permanent and come from the game's own stable ids (`move-287`, `team-358`), never from list order.
- Set `firstSeen` on every entry that would spoil, and keep it in step with the phase where the thing first appears. When a mod changes the route so the thing first appears in another phase, set `firstSeen` in that mod's `variants` too; it gates the card, the entry page and search. A variant that only moves `firstSeen` doesn't mark the card as adjusted.
- Field text is short, original and readable on a card. Cross-link related entries with `db:` links instead of repeating their details. Facts only: no in-game description text.
- Entries render as **cards**, never wide tables.

## `coverage.json`

The 100% checklist. Every item MUST map to at least one step or be excluded with a reason.

```jsonc
{
  "achievements": [
    { "id": "first-blood", "name": "Display name", "desc": "Short paraphrase", "steps": ["02-chapter-1-boss"] },
    { "id": "online-thing", "name": "…", "excluded": "Requires online servers that are shut down" }
  ],
  "collectibles": [
    { "id": "char-x", "group": "Recruitable characters", "name": "…", "steps": ["…"], "when": "vanilla" }
  ]
}
```

In games with `characters`, each item may set `"scope": "account"` (achievements, account-wide unlocks such as blueprints): it is tracked once per game and done when any character has done **any one** of its linked steps, on whatever route that character took. Removing a character keeps its completions for this. The default, `"character"`, is tracked per character and needs all its visible linked steps done, as in games without characters. The dashboard shows both totals. `scope` in a game without `characters` is an error.

The validator fails if an item has neither `steps` nor `excluded`, or if a step references an unknown coverage ID.

## Tracks (`tracks/<id>.md`)

Opt-in, for games where the player moves between long farms in any order (live-service looters such as Warframe). Without the `tracks` block the route is one ordered list and nothing changes. Code and files say **track**; the player sees **Goals**. In these games a build's own `goals:` show as **Build targets**.

```json
"tracks": { "order": ["mods", "focus"], "power": "power-order", "now": "what-now" }
```

`power` and `now` are optional. Every step that no track lists belongs to the **story path**.

```yaml
# tracks/mods.md; the body is the goal's short intro
id: mods
title: "Better mods"
spoilerTitle: "Better mods"
opensAfter: 24-eris-arbitration        # MUST be a story step
opens: "the Arbitrations on Eris"      # shown before the goal opens: "Opens with …". Spoiler-safe
enoughAt: 52-galvanized-buy-four       # OPT: the step that makes it good enough for now
enough: "Four Galvanized mods."        # OPT: the stopping point in words
steps: [24-eris-vaults, "52-galvanized/*"]   # existing step IDs; "phase/*" takes a whole phase
```

- Steps **stay in their phase files**; a track only points at them. IDs, ticks, build notes and coverage don't change. A step has one track at most.
- **Order:** phases in the order the track first lists them, steps in route order inside each. A step's `requires` must not point to a later step of the same track.
- **When a goal step shows:** its goal is open, every **story** step in its `requires` is settled, and the story has reached its phase if that phase also has story steps. In a phase made only of goal steps, set the phase's `opensAfter` or the step's `requires` when it needs later story.
- Steps a build inserts join the track of the step they're anchored to. Anchor brackets (`after=`) to a step, not to a phase split between goals.

```yaml
# tracks/power-order.md; the body is the intro
id: power-order
stages:
  - title: "Before Steel Path"
    lines:
      - id: galvanized
        title: "Four Galvanized mods"
        why: "The main step up before Steel Path."
        until: "The four for the guns you use"   # shown as "Good enough: …"
        steps: [52-galvanized-buy-four]          # all done = the line is done
```

```yaml
# tracks/what-now.md; the body shows below the suggestions
id: what-now
sessions:
  - title: "20 minutes"
    lines:
      - use: power        # the next upgrade; or "story" for the next story step
      - title: "Steel Path Incursions"
        text: "They pay every day."
        opens: 33-steel-open-start      # shown once this step is done
        until: 66-shards-others         # OPT: hidden once this one is done
        step: 33-steel-open-incursions  # OPT: link
```

A build file can adjust the order: `power: { drop: [riven], before: { incarnon: arcane-slots } }` leaves a line out, or moves it before another.

The validator checks that every ID exists, no step is in two tracks, `opensAfter` is on the story path, track order respects `requires`, and every power line can be ticked.

## Progress data (app-owned, for reference)

Stored per game, keyed by step ID: `{ status: "done" | "skipped" | "later", at }`, plus active mods, reached phases, last route, pinned items, notes, revealed spoilers and opened help tiers, and an optional per-game boss-help level. In games with `characters`, step status, picks, brackets, goals, reached phases and last route are stored per character; mods, revealed spoilers, pinned items, notes and account-scope coverage stay per game. Export format is versioned. Content authors don't touch this. It's why IDs are permanent.
