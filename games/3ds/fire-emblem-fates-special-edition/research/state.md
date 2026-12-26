# Research state

Updated 2026-12-25. Stage 2, research. **The research gate has not been presented and no route is approved.**

## Done

- Intake answered: `intake.md`. The DLC file is in and readable.
- Game data decoded and checked: `data.md`. Digests for every map, original, mod and DLC, are in `source-notes/digest-*`.
- `device-compat.md`, `mods.md` and `source-manifest.md` are first versions.
- `source-notes/treasure-raw.json` (`tools/treasure14.cjs`): first treasure lists. Not cleaned. They still hold test map Z000, double-counted script branches (Conquest 26, DLC 5) and untranslated placeholders.

## Interrupted by the usage limit

Nine background readers were started with `source-notes/brief-stages.md` and paused. Check `source-notes/stages/` first: restart only the files that are missing or have no "Coverage check" at the end.

| File in `source-notes/stages/` | Maps |
|---|---|
| a1 | A000 to A005, P006, A006 to A013 |
| a2, a3 | A014 to A021; A022 to A028 and AY01 to AY03 |
| b1 | B006 to B016 |
| b2, b3 | B017 to B022; B023 to B028 and BY01 to BY03 |
| c1, c2 | C006 to C017; C018 to C028 and CY01 to CY03 |
| x1, x2 | X001 to X011; X012 to X023 and M001 to M004 |
| e1, e2 | E001 to E008, E031, E032, E041, E042; E035 to E040 |
| `../systems.md`, `rates.md`, `difficulty.md` | game systems |

## Next

1. Finish the map notes and systems files, then `stages.md`, `recruits.md`, `missables.md`, `endgame.md`.
2. Search for a second Lunatic source per campaign, and for Fates on a Steam Deck (three searches failed on the usage limit).
3. Clean the treasure list and build `coverage.json`.
4. Log blocked sources and new sites in the shared source registry.
5. Write `gate.md` and present the research gate.

## Update 2026-12-25, evening (overrides anything above that disagrees)

- **All research files are written.** Map notes: `stages.md` and `stages-1.md` to `stages-12.md`, `stages-blocking.md`. Also `systems.md`, `rates.md`, `difficulty.md`, `recruits.md`, `missables.md`, `endgame.md`, `gate.md`.
- `coverage.json` is built by `source-notes/tools/treasure-build14.cjs`, then `coverage14.cjs` (run both from `source-notes`). No item has a step yet, so the validator reports each one until the guide is written.
- **Waiting for the owner:** the seven decisions in `gate.md`. Decisions 4 and 5 are already assumed in `coverage.json` where they matter (Shura counted, Boots of Conquest 16 left out).
- Next after approval: route outline with teams and couples, then its approval, then writing.

## Update 2026-12-25, night (overrides anything above that disagrees)

- **Research gate approved** by the owner ("Approve all"). The owner also pasted P01 and P02; P03 and P04 are still empty. Read them again with the stage files when Birthright 6 to 10 and Revelation 6 to 17 are written.
- Route outline drafted: `route-plan.md`, `skeleton-coverage.md`, stubs in `phases/` and `handbook/`. **Waiting for the owner's approval of the outline.**

## 2026-12-25, writing started

- Outline approved by the owner ("Approve outline"). Writing runs straight through; questions are batched at the end.
- Written: `phases/00-setup`, `001-opening-1`, `002-opening-2` (the model), handbook 01, 02, 04 to 09, 11 to 15.
- In progress: databases (`data/`), team plans (`team-birthright.md`, `team-conquest.md`, `team-revelation.md`). Then handbook 03, 10, 16 to 19 and the campaign phases.
- Validate with `source-notes/tools/check.sh`. The shared `node_modules` has lost about 200 packages (seen 2026-12-25), so it uses a private copy of the tools in the session's scratch folder. `npm install` in the repo repairs the shared one; not done here because other sessions use it.
- Double-counted treasures fixed: talks written once per Corrin body (Chapter 4 Concoction, mod Birthright 26 Dracoshield, mod Conquest 9 lance). Totals: 853 items, 721 original, 661 with the mod.
- Team plans done. Writer groups (one helper each, brief = `source-notes/writer-brief.md`): B1 003 004 009 012 013 014 017; B2 019 026 027 028 034 035 036; B3 037 043 046 047 048 052; B4 053 056 058 059 061 063; D1 015 016 018 020 021 029 038 039; D2 054 060 065 082 084 086 088 090 092 094 096; B5 064 078 079 080 081 083; B6 085 087 089 091; B7 093 095 097 117; B8 116 118 119 126; R1 007 008 010 011 025 033; R2 040 041 042 044 045; R3 049 050 051 107 108 109; R4 110 111 112 113; R5 114 115 123 124 125; C1 005 006 022 023 024 030; C2 031 032 057 062 067; C3 070 073 074 098 099 100; C4 101 102 103 104; C5 105 106 120 121 122; S1 055 066 068 069 071; S2 072 075 076 077. A phase file with "Planned steps" in it is not written yet.
- Notes for the review: Kaden, Silas and Azama hand down nothing new (children know their base skills). Revelation P6 leaves Charlotte home, so Charlotte + Leo need another map (P22) before P16: check the later phases do it. `items` steps of 026, 034, 036, 056 exist with the mod only: check the coverage map. Hidden Truths 2: the leader must be beaten to reach the exit.
- F-05 settled 2026-12-25 (path bonus menu). Still to apply after their writers finish: phases 003 (`-bonus` step has a `verify`) and 005 (`-castle` step says only "list of bonuses"). 012 must not repeat the two paid battles of 025.
- `items` steps of 043 and 052-type maps (Paralogues 8 and 11) are mod-only too.
- Handover notes: Conquest Ch 12 has 13 places (maps.json says 11: fix the generator). Birthright supplies 3 buys a Hexing Rod (original) or Silver Yumi (mod) for later. Felicia joins second around Ch 16. Conquest Ch 14 prep buys Benny's Beast Killer; Corrin promotes by Ch 16.
- Review questions: 049 states that shots pass over flames (inferred from range rules). 051's fifth pair is Ryoma + Xander, the plan says Odin + Nyx: check against the support ledger. 080 must have Revelation seals for Kagero, Effie, Keaton. Flora (mod, Revelation) joins after 17.
- Does the game let you save after the credits, into which slot? 119 hedges. Tonics on the Endgame's preparation screen: hedged. Check systems.md / LP for both in the final open-item pass.

## 2026-12-25, late evening (overrides anything above that disagrees)

- **All 127 phases, the handbook and the databases are written.** Checklist: 848 items linked (`source-notes/tools/map-coverage.cjs`). First review done for every phase, play-order review done for Birthright and Revelation. Running: play-order review of Conquest, handbook review, open questions in the program code.
- Corrections go through `source-notes/tools/apply-edits.cjs edits/<name>.json`. Screen check: `build-one.ts` and `screens.mjs` against a private copy of the app (folder in `TC`, port 5199), because the shared `node_modules` is broken.
- Left: apply the last corrections, repeat the screen check, cover image from the owner, `status` to `complete`, `ids.lock.json`.

## 2026-12-25, night: content finished (overrides anything above that disagrees)

- All reviews and the open-question pass are applied (`audit.md`, `to-confirm.md`). Open: F-01 to F-04 need the Deck, F-10 isn't needed.
- Cover supplied by the owner and added; `status` is `complete`. `ids.lock.json` appears with the first normal content build. Nothing committed: the owner decides.
