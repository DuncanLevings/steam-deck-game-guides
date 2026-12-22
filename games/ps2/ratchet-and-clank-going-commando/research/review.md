# Review — Ratchet & Clank: Going Commando (PS2)

Earlier Stage 5 passes (2026-12-22) are summarised in `state.md` and `audit.md`.

## Final pass (2026-12-22)

Read every phase (00–32) and handbook topic (01–08) end to end, after the fact-check pass that changed prices and prizes and moved the two minigame steps to phases 17 and 22.

**Numbers checked against data.md §5 (P2-1 to P2-6), `data/weapons.json` and the handbook:** story prices and prizes (Barlow and Joba races, Maktar and Joba arenas, Feltzin, Hrugis and Gorn, Help Matron 37,000, Thermanator, transmissions, Levitator, Qwark figure, Hypnomatic); mod costs (39 + RYNO II 1 = 40) and story Mod Shops; Ship Shack (290 raritanium); the run-2 Mega list (7,600,000 + 289,000 = 7,889,000) and big buys (14,639,000); Challenge Mode prizes (Maktar 15,000–90,000, Joba 50,000–125,000 and 2,000,000, space ×10, races ×10); crystals (90 × 10,000 = 900,000); moonstones (101 − 9 − 16 = 76 × 30,000 = 2,280,000); Ultra XP targets; the multiplier table; NG++ per-run scaling, prizes, seller fees, crystal and moonstone totals, tier, armour (19,950,000) and ship (1,760) prices. All agree, except the items fixed below.

**Fixed:**
- 18-cm-endako-barlow-mods: the step asked for all 13 weapons' mods, but the Hoverbomb Gun may not be owned yet if it was skipped on Todano. Added: buy it at the Endako vendor first, or keep its 4 platinum bolts for Boldan. 21-cm-hrugis-boldan-catch-up and 19-cm-feltzin-tabora-ryno-mod's done condition follow.
- 19-cm-feltzin-tabora-ryno-mod: the Mod Shop was placed "in the lower right of the desert", against phase 06 and handbook 03 (north of the town, east side). Aligned.
- 17-cm-start-mega-plan: "crystals, Joba's arena and moonstones pay about half" of 14.6 million; they pay about 6,000,000 (41%). Now says so.
- 26-ngpp-aranos-endako-maktar-arena: prize order had Timed Avoidance above the Ultimate Challenge; by the table the Ultimate (70,000 base) pays more than Timed Avoidance and Tag Team (60,000). Reordered.
- 27-ngpp-barlow-tabora-crystals: done condition said the mystic "bought 100"; he takes 10 for the ship and buys 90.
- Handbook 05: moonstones said the 9 for the rock also give the Hypnomatic part; the part takes 16 more (next line). Removed the contradiction.
- Handbook 07: "sources, biggest first" listed moonstones above the arenas, which pay about 3,300,000 together. Dropped "biggest first" and gave the arena total.
- Handbook 08: run 8's damage cell gave only the per-run increase; now gives x3.25 first.
- 26-ngpp-aranos-endako-run-rules: run 8 alone mentioned the final boss's extra half, implying the earlier runs lack it; handbook 08 and phase 32 apply it every run. Removed from phase 26 (phase 32 gives each run's figure).
- Handbook 04 and 07-dobbo-tetrafiber: the story-mode Oozla armour vendor is disputed between sources (phase-notes/10); the handbook stated Challenge Mode only and the Tetrafiber fallback stated it as certain. Both hedged, as phase 10 already was.
- Missing `ifSkipped`: 19-cm-feltzin-tabora-feltzin-prizes (optional grind), 10-revisits-box-breaker-ultimate, 22-cm-aranos-smolg-wrench-expert-retry.

**Checked and fine:** spoilers (boss names and Angela in `:spoiler[]` until the story reveals them; phase summaries show only once a phase is open); boss prep lines don't describe the fight; Electrolyzer and Infiltrator answers and race lines inside `:::plan`; retries say quit to the title screen and load the slot; no save-state, rewind or save-editor advice (PCSX2 step only locks them out); mod names only inside `when` variants, mod-only phases or handbook 08; `affects` targets exist; no permanent missables per `missables.md`, so no `missable=`; area bands on every played phase; the two minigame steps in their new places read correctly (Space-ish Wars on Oozla in phase 17, Sheep Blasters after the Zodiac in phase 22). Rule changes since 2026-12-20 (loot and play blocks, keep list, dual-screen setup, paste files, passes-only games hide the Build tab) don't apply to this pack beyond the app change already made. Validator: 0 errors, 0 warnings for this pack.

**Left for the owner:**
- The Infiltrator answers in 13-aranos-todano-gorn-escape (W, SW, W, SE, …) and 14-snivelak-smolg-facility (W, NW, W, SE, …) differ by one move and may be one walkthrough answer copied twice. Both say "if your board differs, solve it by sight"; no local evidence settles it.
- Open `verify` items: 19 steps, each listed in `to-confirm.md`; every one needs play on the Deck (local evidence and the decoded data were already searched for each).
