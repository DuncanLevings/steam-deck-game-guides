# Phase note: 10-ironmadman-1 (Stage 4, 2026-12-26)

## Route change (within this phase)
- The skeleton said Proteus VII laps; written as **Korgon replay** laps. Evidence: Korgon replay from cp_default sends no timed waves, waves come only from pod captures, and after the key node no timed follow-ups (`data/lv/ACID_REFINERY_PRE/flow.txt` §4). Proteus has ambient invasions every 5-8 min from 3-5 min, constant ambient wrecking drones that hit generators, and tank 1 on the first key node (`PLASMA_HARVESTER_PRE/flow.txt` §4). Step id `10-ironmadman-1-boost-laps-korgon` kept as planned; its text is about Korgon.

## Evidence per step
- time-5-minute-boost: no distance stat in the text bank (all `TOTAL ...` stat labels are kills, bolts, deaths, time; `text_all.tsv`), so tiers are the readouts. Pause screen shows current time and goal time (`hud_pause.swf` HUD_PAUSE_CURRENT_TIME / GOAL_TIME; 00-setup writer confirms). Skill Points list in the lobby (`frontend.swf` LOBBY_TITLE_SKILL_POINTS). Speeds `hero.csv` CampaignHoverbootSpeed 25/32/38, CampaignRunSpeed 9.2 (`ffa_tables.txt` 1181-1184). Master = Super Fast Hoverboot (W-H F030; `hud_pause` GEN_PERK_SUPER_FAST_HOVERBOOT).
- boost-laps: Beats Walking v2 = 80,467 m (skillpoints.tsv). Key node turning autosaves and stops ambient waves (ACID flow §1 C9). BW v1 placed in 04 by the skeleton, so v2 normally pops here.
- keep-going: v3 = 160,934 m. 50-mile gap ÷ 4 ≈ 12 miles (0.24). Fallback 10 min: 19,312 m at 38 = 508 s. PDC/assault summary from ACID flow §1 C10-14.

## To-confirm
- **Distance counters and saving** (`10-ironmadman-1-time-5-minute-boost`): whether distance is written continuously or only at autosaves. Tried: level and global Lua (no distance code; engine), text bank. Untried: executable trace of the distance counter writes. Plan mitigates by ending stretches on an autosave.

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- Setup step: verify removed. Distance is added every frame to the in-memory profile; Beats Walking / Dash / Hang Time / Iron Mad Man are checked right after movement (0x31e1e0), so pops come mid-level (hoverboot 180,247 m, run 42,164 m, glide 3,862 m) (§7). The disk write wasn't traced, so ending stretches on an autosave stays as a precaution in prose.
