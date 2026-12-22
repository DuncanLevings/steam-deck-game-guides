# To confirm

Settled on 2026-12-21: scoring and thresholds (TC-01), Trial Map unlocks (TC-02), CO unlocks (TC-03), CO ids (TC-06), reset and saves (TC-07).

| Id | Question | Tried so far |
|---|---|---|
| TC-04 | The 8 large medals and their conditions | S001 and S004 list the same eight. The text and icons were not found in the ROM |
| TC-05 | What the medal counters include: units of both armies when you play both, repeat ranks on one map, units placed on a design map before the start | Not stated in S001, S004 or S009. Tip pages are blocked; their search extracts imply that repeats and both-sides play work. Quick to test in the game before starting the grind |
| TC-08 | Waylon's air defence bonus: +30% or +40% | S003 and S004 disagree, the game text has no number |
| `00-setup-app-switching` | R4 switching with RetroArch running, including sound and buttons after returning | Checked on the Deck with another game only |
| TC-12 | `00-setup-screens`, `00-setup-buttons`: the hybrid 2:1 layout, its option names in the Steam DLC version, and L2 as the swap button | Read from the core's current source. The DLC's core version is unknown. Both steps end with a check, and Left/Right is the fallback |
| TC-09 | `m04-meteors-field`: does the Design Room offer meteors, and do they count | Only a search extract (S010) mentions it. Fallback in the step: replay T28 |
| TC-10 | `t26-bounty-river-2-middle`: how the enemy defends the top sea on Trial Map 26 after day 9 | S003 stops at day 9, S004 and S005 give outlines only. The sea road and its distances are from the ROM map. The step has a fallback |
| TC-11 | `t31-comb-map-1-middle`: do the funds cover a War Tank on day 2 of Trial Map 31 | S003 builds it (17,250 needed), our count of the income gives 15,000. Starting funds are not decoded. The step names a Medium Tank as the affordable choice |
