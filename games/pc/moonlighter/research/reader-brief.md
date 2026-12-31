# Reader brief — Moonlighter

Shared rules for research readers. All paths are relative to `games/pc/moonlighter/research/source-notes/` (private, git-ignored).

- Build: owner's Steam install, Steam build 16760112. Reading only: never run or change the game, and never write in its folder.
- `data/il/`: the game's code as pseudo-code, one file per class. Global classes start with a dot (`data/il/.BankerPanel.txt`), so list with `ls -A`. `if (!x) goto L1` style; follow the labels.
- `data/text/*.txt`: JSON-like tables (comments and trailing commas: load with `tools/lib.cjs` `J('items')`, `J('dlc_items')`). `constants.txt` holds the tuning values, `rooms.txt` the room layouts.
- `data/en.json`: English text by key (`GUI/`, `ITEMS/`, `BESTIARY/`, `WANDERER_DLC/`, `CITIZENS/` ...). Use it for the names a player sees. Internal names often differ: always give the player-facing name.
- `data/achievements.json`: the 67 Steam achievements.
- `raw/`: saved Steam guides (`sg-<id>.txt`).
- Scripts go in `tools/`, prefixed with your report name. Node only (no Python on PATH). Keep each run under a minute. Print filtered output, never whole files.
- Never invent. Mark each finding **decoded** (give file and method), **written** (give URL and section) or **unclear** (say what you tried).
- Third-party text and in-game text are for research only: write findings in your own words.
- A site that refuses you (403, 429, CAPTCHA, login) is blocked: note it and move on. Never work around it.
- Write one report, `readers/<name>.md`, with a heading per question. Reply with at most 25 lines: the findings that change the route, contradictions with written guides, and gaps.
