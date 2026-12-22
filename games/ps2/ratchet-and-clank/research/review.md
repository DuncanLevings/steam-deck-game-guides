# Stage 5 review — Ratchet & Clank (2002, PS2)

Review pass 2026-12-21 over phases 00-26 and handbook 01-07, against `guide-authoring.md` → Stage 5, `writing-style.md` and `content-schema.md`. Pack validator: 0 errors, 0 warnings before and after (221 steps, 27 phases).

## Checklist

| Item | Result |
|---|---|
| Gate passed, every phase has a phase-notes pass | pass (gate.md passed 2026-12-21; phase-notes 00-15, 16 covers 16-26) |
| No open relay request a written step depends on | **open**: R01 (RetroAchievements challenge methods) is open and feeds verify items in phases 01, 02, 04, 05, 11, 14 |
| Every coverage item mapped or excluded | pass (validator; coverage.json not touched) |
| Every grind has est, grants, Done when | pass |
| Boss help ladder, no prep leaks | pass (all 7 boss steps have threats + plan; prep says only what to bring) |
| Exact solutions hidden in :::plan | pass with note: 13 Sneaky and 15 Going Commando give their tactic in the visible body; judged task descriptions, left as is |
| Skippable steps that affect others have ifSkipped + affects | fixed (14 farm got `affects`; 11 Tang got `affects`; 18 first-gold got `ifSkipped`) |
| Missables have missable= before their deadline | fixed (11 Tang was missing it) |
| Areas: ends=, at= on every step, no early area end | fixed (19 Rilgar area ended "you leave Rilgar" though phase 20 starts on Rilgar; now ends when the race is won) |
| Build-driven / permadeath items | n/a |
| Every mechanic has a handbook topic or database entry | pass |
| Data audit re-run, counts in research/audit.md | **open**: no audit.md exists; weapons.json is the only database |
| Version/overhaul differences topic | n/a |
| verify flags: investigation noted, in to-confirm.md, not time/readiness | fixed (16-challenge-start-abridged and 19-challenge-nebula-rilgar-morpheus had no to-confirm entry; added, plus entries for the 3 new steps) |
| Media within budget, video text strategy | pass (cover only, no videos) |
| No spoiler text outside :spoiler[] in unreached content | pass (Giant Clank treated as a mechanic, as the handbook does) |
| No save states / load states / rewind; retries use in-game means | pass (00-setup mentions save states only to lock them out; retries are death-to-checkpoint, fly off and back, or quit and restart) |
| Lockdown and clean-exit steps in 00-setup | pass (00-setup-lockdown, 00-setup-reset-and-exit; both verify) |
| Previewed at deck / deck-browser presets | **open**: not done in this pass |
| Phase intros ≤ 3 sentences / 80 words | pass |
| Step titles verb-first | fixed (8 titles) |
| No step tables wider than 2 columns | pass |

## Phase estimates

All phases are at or under 100m. At the limit: 21 (100m) and 24 (100m). 14 is 90m without its optional 3h RYNO farm. 23 rose from 55m to 75m and 25 from 75m to 80m with the added retry steps.

## What changed

- `phases/00-setup.md`: PCSX2 fallback title made verb-first.
- `phases/02-kerwan.md`, `phases/04-eudora-nebula-g34.md`, `phases/08-pokitaru-orxon.md`: "boost jump" renamed "high jump" to match the handbook (two titles included).
- `phases/06-batalia.md`, `phases/07-gaspar-orxon-clank.md`: "long jump" renamed "stretch jump", with the handbook's inputs (one title).
- `phases/03-aridia.md`, `phases/04-eudora-nebula-g34.md`, `phases/05-rilgar-umbris.md`: Swing It, Any Ten, Tricky, Speedy titles made verb-first.
- `phases/04-eudora-nebula-g34.md`: Taunter note no longer says to wait for the Persuader (phase 08 buys it at full price).
- `phases/09-batalia-hoven.md`: start the Metal Detector tally when the detector is won (phase 14 asked for a tally "since you got it" with no earlier prompt).
- `phases/10-revisits-persuader.md`: Eat Lead fallback links to the new Challenge Mode retry.
- `phases/11-gemlik-oltanis.md`: summary no longer lists the Tesla Claw (bought in 14); internal source code "S007" removed from step text and a verify; Tang got `missable=` and `affects=`, and its Done when links the retry.
- `phases/12-quartu-kalebo.md`: Kaboomy Vacuumy Done when links the retry.
- `phases/13-dreks-fleet.md`: Sneaky no longer suggests the Tesla Claw, which isn't bought until phase 14.
- `phases/14-cleanup-and-bolts.md`: farm got `affects` and an `ifSkipped` that matches the required purchase steps; "S007" removed from a verify.
- `phases/15-veldin-final.md`: the Challenge Mode choice now lists what is actually kept (weapons, Nanotech, PDA, Map-o-Matic, Bolt Grabber, Persuader); S.M.D. fallback points to the end screen's Cross option, since the route's Challenge Mode run stops at Drek's Fleet.
- `phases/16-challenge-start.md`: Done when no longer assumes all 15 weapons (the RYNO may come in 20); Goodies step allows for a skill point still missing; "mechanic" renamed "plumber"; retry title verb-first.
- `phases/17-challenge-kerwan-kills.md`: RYNO purchase pointed to phase 20 (was "next phase").
- `phases/18-challenge-aridia-eudora.md`: gold/plain check pointed to phase 24 (was 18); `ifSkipped` added; "three giant axe robots" corrected to the lumberjacks.
- `phases/19-challenge-nebula-rilgar.md`: wrong "next step" link fixed; Rilgar area end; retry title verb-first.
- `phases/20-challenge-umbris-to-gaspar.md`: RYNO count pointed to the next phase; Batalia step keeps tank wrecks for the Eat Lead retry and retries the bolt thieves.
- `phases/23-challenge-batalia-hoven.md`: new steps `23-challenge-batalia-hoven-eat-lead` and `23-challenge-batalia-hoven-tang` (both recommended, verify), est 75m.
- `phases/25-challenge-oltanis-to-kalebo.md`: new step `25-challenge-oltanis-to-kalebo-kaboomy` (recommended, verify), est 80m.
- `phases/26-challenge-dreks-fleet.md`: retry title verb-first; "Sentry-bot" renamed "guard robot" to match phase 13.
- `handbook/07-challenge-mode-and-bolts.md`: keep/lose list rewritten from the decoded list (phase-notes/16-challenge-start.md); a session ends on death or quit (was "until you quit", which contradicted the reset rule).
- `handbook/04-gadgets.md`: Sonic Summoner no longer called optional (two skill points need it); Challenge Mode gadget loss noted.
- `handbook/03-weapons.md`: RYNO paragraph matches the route (optional story farm, else Challenge Mode).
- `research/to-confirm.md`: 5 entries added.

## Bolt budget

Required story spending up to phase 11 is about 74,000 (including the phase 10 Persuader buys: 20,000 required, 15,000 recommended), then 60,001 on hand for Ultra Nanotech and the Tesla Claw in 14. No source gives income per planet (rates.md), so whether the player arrives at phase 10 with 35,000 is unknown. Every purchase step has a fallback (farm Kerwan first, buy the recommended three later, or leave Ultra/Tesla for Challenge Mode), so the route can't dead-end. Confirm while playing.

## Open issues for the owner

1. ~~**Girl Trouble has no Challenge Mode retry.**~~ Settled 2026-12-21 by game code (tc-logic.md): the Queen is back on every Nebula G34 load once you own the Grind Boots, so a missed Girl Trouble is retried in the story (new step 10-revisits-persuader-girl-trouble) and Damn Morpheus is done on the phase 14 revisit; phase 19 is a backup. Original note: if it fails and the Queen doesn't return (verify on 04-eudora-nebula-g34-queen), the skill point, its achievement and the 30-point Epilogue wait for a CM Queen fight, where phase 19 also wants her untouched for Damn Morpheus. Decide whether to add a retry and which comes first.
2. **The Tighten Titan and S.M.D.** can only be retried through the end screen's Cross option before the Challenge Mode save; the route's CM run ends at Drek's Fleet.
3. ~~**Relay R01 is open**~~: folded in 2026-12-21 (Abridged Novalis climb).
4. **Data audit** (`research/audit.md`) and the **deck/deck-browser preview** weren't done.
5. **Full `npm run validate`** runs out of memory at the default Node heap (passes with `NODE_OPTIONS=--max-old-space-size=12288`); it then reports 80 errors in other packs (advance-wars-days-of-ruin, advance-wars-dual-strike, zelda-a-link-to-the-past), none in this one.

Owner decisions 2026-12-21: RetroAchievements are tracked by hand on OpenRAC; the Challenge Mode Queen fight goes to Damn Morpheus, and a missed Girl Trouble is retried only by going back after the ending (settles open issue 1). Superseded the same day by the game-code finding that she returns on every visit once you own the Grind Boots: Girl Trouble is retried in the revisit loop (phase 10), Damn Morpheus is done in phase 14, and the Challenge Mode fight stays Damn Morpheus's backup.
