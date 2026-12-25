# Relay requests

Sources the agent couldn't read. Each request is a ready-made prompt for ChatGPT; see docs/research/relay-request-template.md.

| ID | Topic | Prompt file | Unblocks | Status |
|---|---|---|---|---|
| R01 | Definitive Edition release page and player reports | R01-definitive-edition.prompt.md | mods.md MOD-030, MOD-050, MOD-056 | open |

## Owner tasks (files ChatGPT can't open, e.g. a readme inside a download)

| # | File | Why | Status |
|---|---|---|---|
| 1 | `MinishCapDefinitiveEdition_1.4_IPS.7z` from https://www.romhacking.net/hacks/9976/ (USA `.ips` and readme) | Definitive Edition toggle | done 2026-12-25: owner downloaded; patch applied and hash-checked (mods.md MOD-080, MOD-081) |
| 2 | Patcher64+ Tool from https://github.com/Admentus64/Patcher64Plus-Tool, or the Reborn ROM it makes from the USA dump | Reborn toggle | done 2026-12-25: patch files downloaded with approval and applied (mods.md MOD-070) |

R01 superseded 2026-12-25 and closed: the owner pasted the two threads into research/source-notes/raw/S220-de-release-thread-p01.md and S221-de-player-report-p01.md instead.
