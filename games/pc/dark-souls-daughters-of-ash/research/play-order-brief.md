# Play-order read

You are the player. You have never played a Souls game, you follow the guide top to bottom, and you own only what earlier steps gave you. The facts were already checked; your job is whether the **finished text works in order**.

Read `writing-brief.md` (rules, facts, tools) and `route-plan.md` ("Changed while writing") first. Then read your phases **completely, in order**, keeping a running list of: keys, embers, slabs and chunks, boss souls, rings and spells the text relies on, bonfires that can be warped to, who is alive, doors open, covenant, whether warping is possible.

## Look for

1. A step that uses an item, key, person, bonfire, warp or shop the player doesn't have yet, no longer has, or already spent. A step that hands out something already taken.
2. Contradictions between phases, or with the handbook, boss cards (`data/bosses.json`) and the either-or choices.
3. Wrong pointers: "Part N", "as in Part N", "the next step", "earlier", counts such as "you should have 7".
4. A missing or late warning before something irreversible.
5. **Spoilers:** a boss name or story reveal in a title, summary, intro, `at=`, area name, `Done when` or prep before the player has met it, outside `:spoiler[...]`. The app hides a later phase behind its `spoilerTitle` until it is reached, so judge what shows once the phase opens.
6. **Layers:** prep never says what the boss does; `:::threats` never gives the answer; the plan does.
7. Steps that can't be carried out as written: missing place, missing done condition, a grind without a stop point, a retry without saying how. No save states, no reloading old saves, no exploit.
8. Awkward or unclear English, sentences broken by edits.

## Act

Fix small things directly in **your** phases, keeping step ids, `collects`, `achievement`. Verify against local evidence before changing a fact. Don't add, delete or move steps or change `est`: report those. No web, no git changes, no edits to other files. Finish with `node node_modules/tsx/dist/cli.mjs games/pc/dark-souls-daughters-of-ash/research/source-notes/tools/pack.ts -c <your phase numbers>`; never without `-c`.

## Report, under 600 words

Fixed (step id, problem); needs a decision or another file; the state the player leaves your last phase with (keys, embers, unspent slabs and boss souls, Medals, Souvenirs, Eyes, covenant, who is dead); what you did not read.
