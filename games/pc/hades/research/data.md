# Game data — Hades

Decoded 2026-12-30 [D1]. Private tools and output: `source-notes/tools/` and `source-notes/data/` (not committed).

## Build

- Owner's Steam install, Windows, build 10929685. No DLC exists.
- SHA-256 `Content/Scripts/RoomData.lua`: 2998e4109ee5275dcfade2e928d33e8ba386d13cefc196e7d96a9e0ee52ebec6
- SHA-256 `Content/Scripts/QuestData.lua`: b4701d8f307aa1885978742a86f00279b1d5afb28223102c9240c055ba5d086e
- The Deck runs this same Windows build through Proton.

## Readable

| What | Tool | Result |
|---|---|---|
| Rules and tables (`Content/Scripts/*.lua`, plain and commented) | `load.lua` runs them and dumps every global table | all data tables loaded; only `Random.lua` fails, and it holds no data |
| English text (`Content/Game/Text/en/*.sjson`) | `text.mjs` | 4,391 entries |
| Dialogue conditions | `lines.mjs`, `chain.mjs` | 4,358 line sets with their requirements. Sets nested in event arguments (ending, bedroom scenes) are not indexed: search the Lua |
| Weapon, projectile and unit numbers (`Content/Game/*/*.sjson`) | plain text | read where needed |

Views: `view1` prophecies, `view2` Mirror and Pact, `view3` contractor, `view4` aspects and gifts, `view5` Broker, fish, badges, Codex, `view6` gates, `stages` enemies and rooms, `totals` resources, `ach` achievements.

## Checks

- D-01: 49 achievements in the data, 49 on Steam's public page [S1], with the same 49 internal names.
- D-02: fact totals agree with the written guides [S2, S3, S4]: 25 + 50 encounters per keepsake, ending on the 10th escape, office at 26 finished attempts, six bonded gods for the epilogue, 10,000 kills for Ares.
- D-03: text entries match the count of IDs in the localisation files.

## Settled by the data where players disagree

| Question | Answer |
|---|---|
| Epilogue: five or six gods | Six of nine, plus ten attempts since the ending. Heat plays no part |
| Benefits Package perks: does the attempt have to be won | No. Each kill is counted as it happens. The prophecy only appears after a win with some Heat |
| Rare fish odds | A perfect catch is 1 in 2 the region's rarest fish, a normal catch 1 in 2 the middle one. The table lists a weight of 0.05, but the script reads it from the wrong table, so both fish weigh the same |
| Quitting mid-attempt | Saved on entering a chamber and again once its reward is taken. Taking damage voids that save until the next one. Give Up returns to the House as it was before the attempt and keeps nothing |
| Tenth escape | The last boss doesn't fight until the Queen has returned |
| 9 Well purchases | One counter for the whole attempt; no region limits in the condition |

## Not decoded

- Exact enemy attack timings. The combat guides cover them.
- What the engine does on Give Up is not in the scripts; the entry above rests on S5, the page of the Mod Config Menu mod [S7], and the absence of any script that records it.
