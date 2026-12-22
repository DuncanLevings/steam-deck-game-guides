# Phase notes: handbook 10 to 23 (2026-12-22)

## Evidence
- 10 to 17: systems.md with systems-crosscheck.md, codex-walkthrough.md, endgame.md, missables.md, achievement-methods.md, rates.md, items.json (recipes, sources).
- 18 minibalance.md; 19 smartloot.md; 20 apostles.md; 21 prehistoric-pack.md; 22 pet-tree.md; 23 mods.md, mod-data.md, game.json summaries.
- 22, branch table for all 19 pets: read from the installed mod's `PetKinds*.cs` (branch names and purpose labels) and `TreeEn.cs`. Internal ids: frog = Hoppet, meleecat = Cattiva, tardigrade = Snugglygrade, warlock = Earie. Backup steps: `TreeBackup.cs`.

## Decisions
- Pet Tree leaves the nine rolled talents in place, so topic 11 keeps them for everyone and only adds the tree in a variant.
- Point orders are given for Earie, Owlux and Arcane Symbiote only. The other pets get the 14 and 8 rule and the branch table.
- Topic 23 is gated on corelib only, so every other mod sits in its own variant.
- Topic 20 gives 6 of the 15 songs. The full list is in apostles.md.
- Topic 18 lists the changes that affect choices. Every other number switches by itself in the gear and food databases.

## Gaps
- Keys and controller shortcuts of the helper mods are not in the research. Topic 23 tells the player where to look.
- Which of the two Blue Hole eggs hatches Momo and which Dave is not in the decode, so they share a row.

## To confirm
- 15-seasons: do cherry trees planted far apart count for the achievement? Tried: achievement code notes, guides.
- 18-balance-changes: do gained or lost bonuses also show on upgraded copies? Tried: mod script. Check: upgrade a Jailor's Ring once.
- 21-prehistoric: does Scale wing flight work in play? Tried: mod script; its own log text asks for a check.
- 22-pet-trees: does the P key work from a back button in controller mode? Tried: mod script (keyboard and mouse maps only).
- 22-pet-trees: are four colours of a new pet enough for "I want 'em all!"? Tried: achievement code, which counts the species' own colours.
