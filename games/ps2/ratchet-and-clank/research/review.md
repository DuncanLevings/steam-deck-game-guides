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

## Final pass (2026-12-22)

Fresh read of phases 00-26 and handbook 01-07 as the player would see them, plus the rule changes since 2026-12-20 (`git log --since=2026-12-20 -- docs/agents AGENTS.md`). Pack validator: 0 errors, 0 warnings before and after (222 steps, 27 phases, 7 topics). Full `npm run validate` (12 GB heap): 0 errors overall. Coverage re-synced (no change, 299/299); data audit re-run (audit.md).

### Rule changes since 2026-12-20

| Change | Applies here? |
|---|---|
| Dual-screen layout step and swap button (DS, 3DS, Wii U), 2026-12-22 | No: PS2, one screen |
| Paste files are always created by the agent, 2026-12-22 | Nothing pending: both RetroAchievements pastes (R-A01, R-A02) and the S00x pastes are filled; no `AWAITING PASTE` file |
| Build loot watch, play blocks, keep list, gear check, passes-only rule (2026-12-21/22) | No: not a build-driven game, no `characters` |

### Found and fixed

- `phases/04-eudora-nebula-g34.md`: summary named the Alien Queen before her step (now "the station's boss"); lumberjack hit count reworded (it read as one, one and three hits).
- `phases/05-rilgar-umbris.md`: summary named the Snagglebeast before its step (now "its boss").
- `phases/08-pokitaru-orxon.md` and `handbook/04-gadgets.md`: the hover was "Thruster-Pack only" in the handbook but a Heli-Pack move in phase 02. S002 (controls, "with flight") and S004 list R1 twice = hover for any flight pack and neither ties it to the Thruster-Pack, so the handbook now lists it as a shared move and the Thruster-Pack step names only the Power Slam as new.
- `phases/10-revisits-persuader.md`: Novalis gold bolt 3 pointed at "the broken bridge"; after Abridged Novalis the bridge was never bombed. Now "the broken old house on the riverbank" (phase-notes/10: "bridge/broken house").
- `phases/11-gemlik-oltanis.md`: gold weapon room's Done when said "flown to Oltanis", but the next step (Tang) lands on Gemlik Base again; now "seen the room".
- `phases/13-dreks-fleet.md`: summary said "sentry" (body says guard robot and robot dog); Sneaky got a safety-copy retry (hand save to a second slot before the teleporter; quit to title and load it if the Veldin infobot comes without the skill point).
- `phases/01-veldin-novalis.md`: Abridged Novalis got the same safety-copy retry (quit to title, load the second slot) for the one way it can fail, the bombing cutscene. Both follow handbook 02's saving rules (autosaves go to the slot last saved or loaded, so the step saves the main slot again).
- `phases/14-cleanup-and-bolts.md`: RYNO Done when punctuation.
- `phases/15-veldin-final.md`: S.M.D. described Drek's mines and forms in its visible text before the boss step (a boss-layer leak); the method is now in `:::plan` and `at=` no longer names the forms. The Giant Clank duel's Done when said to tick The Tighten Titan "too", though the step's only achievement is The Tighten Titan; now it's done only without a death since the ship, else **Later** and the end-screen retry. S.M.D.'s `ifSkipped` pointed at "the next step" (the Drek fight); now "last step of this phase".
- `phases/20-challenge-umbris-to-gaspar.md`: the late RYNO count was said to join the gold counts "on Kerwan"; phase 21 runs them on Batalia (Kerwan's spawner is gone after the train station).
- `phases/21-challenge-gold-weapons.md`: "Gemlik in the next phase" (Gemlik is phase 24) now "later on Gemlik Base".
- `phases/23-challenge-batalia-hoven.md`: the Tang retry sat before the Gemlik route step it depends on ("play the base normally first in the next step"). Moved after it (play order), with a note to set the arena up again if it refilled; TNT reminder moved into the route step. The Gemlik area ended "you leave Gemlik Base", which doesn't happen in this phase (phase 24 continues there); now ends "the arena is ready for the kill counts".
- `phases/26-challenge-dreks-fleet.md`: Sneaky Done when punctuation.
- `phases/02-kerwan.md`, `11`, `12`, `25`: missing blank line between consecutive steps.
- `handbook/02-basics.md`: "Those [RYNO and gold weapons] wait for Challenge Mode" contradicted the optional story RYNO farm; reworded.
- `handbook/04-gadgets.md`: Sonic Summoner "two skill points need it"; only Eat Lead is a skill point (Protective Little Guy is an achievement; Girl Trouble doesn't need it, skill-points-decomp.md).
- `handbook/05-gold-bolts-skill-points.md`: Eat Lead "second Batalia visit"; the route does it on the third, after the Sonic Summoner. Now names where the Summoner comes from.
- `handbook/06-hoverboard-and-vehicles.md`: "two story ship fights" left out the Drek's Fleet flagship turrets, fought from your ship (phase 13, S002 L3108-3110); Drek's Fleet removed from the climb-in turret list.
- `game.json` `difficulty.notes`: said Challenge Mode has "tougher enemies" and its changes were "to be researched"; C-CM-3 settled that it doesn't. `status` unchanged.
- `research/data.md`: two stale lines (Shattered Glass "to confirm"; Eat Lead "route still advises all four").

### Checked and fine

- Numbers against data.md and weapons.json: every weapon price, Persuader price, gold price, ammo price, PDA price and max ammo quoted in phases and handbook; Nanotech 4,001/30,001; gold bolt per-planet table; 60,001 for Ultra Nanotech then the Tesla Claw.
- No save-state, load-state, rewind or save-editor advice; 00-setup locks them out and every retry is a death, a fly-off-and-back, a race restart or (new) a quit to the title and load.
- Every boss step (04 Queen, 05 Snagglebeast, 10 Queen retry, 11 Qwark, 12 Giant Clank, 15 duel, 15 Drek) has prep / threats / plan with no prep leak.
- Every optional and recommended grind has `est`, `grants`, `ifSkipped` and `Done when`; skippable steps with downstream effects have `affects`.
- Missables: Abridged Novalis, lumberjacks, Box Breakquist, Sneaky all carry `missable=` before their deadline.
- Links: validator resolves every `step:`, `hb:` and `db:` link.
- The 48 kill achievements: 24 per half, matching steps 17, 19, 21, 22 and 24 (13 plain + 10 gold + Taunter each half).
- No wording found that tracks a source closely.

### To-confirm

No open item could be settled from local evidence. The six open entries need the Deck or play: four device checks (install, Steam entry, R4 switching with a native Linux game, PCSX2 black screen) and the exact Abridged Novalis climb spot (01, 16), which needs level collision that isn't decoded.
