# Relay requests — A Link to the Past

Sources the agent couldn't read. Each request is a ready-made prompt for ChatGPT; see docs/research/relay-request-template.md. Save each reply as `R##-<topic>.response.md` next to its prompt.

| ID | Topic | Prompt file | Unblocks | Status |
|---|---|---|---|---|
| R05 | Redux optional patches and version, Deck reports | R05-device.prompt.md | device-compat.md: Redux optional-patch list, version of the repo patch, Deck reports for Snes9x/bsnes and zelda3 | done (2026-12-21): optional patch list read; no version beside the .bps; no Deck, RetroArch or zelda3 reports found (Reddit blocked) |
| R06 | Redux on romhacking.net | R06-redux.prompt.md | mods.md: listed version, known issues, player reports of softlocks or changed items | done (2026-12-21): v10.2.3 listed, no item/price/difficulty changes stated; two player bug reports checked against the decoded patch (mods.md MD-080 to MD-083) |
| R07 | RetroAchievements with Redux | R07-ra-redux.prompt.md | 00-setup-achievements and every achievement pop-up: whether the set unlocks on the Redux copy (retroachievements.org is behind a bot check) | dropped (2026-12-21): the owner ticks achievements by hand and doesn't need RetroAchievements to recognise the Redux copy |

## Owner tasks (files ChatGPT can't open, e.g. a readme inside a download)

| # | File | Why | Status |
|---|---|---|---|
| 1 | Your USA 1.0 ROM (expected SHA-1 6D4F10A8B10E10DBE624CB23CF03B88BB8252973): tell the agent where it is; it is never copied into the repo | data.md: entrance table, in-game names, chest swaps, and a patched-vs-clean diff for Redux's layout changes | done (2026-12-21): supplied, SHA-1 matches; kept in source-notes/rom/ (git-ignored) |
