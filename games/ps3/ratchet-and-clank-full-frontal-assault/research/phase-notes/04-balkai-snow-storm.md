# Phase note: 04-balkai-snow-storm (Stage 4, 2026-12-26)

Evidence: `source-notes/data/lv/JUNGLE_RUINS_POST/flow.txt` (§1 flow, §2 generators and pads, §3 nodes, §4 waves, §5 crates 178, §8 checkpoints); Fandom F028 (walkthrough), F017 (Snow Storm gold bolts); `data.md` §3, §4 (9 nodes at Hero), §15 (01.05 prices: Transmorpher 500; ambient squads first after 600 s); `confirm-code.md` §1 (medals); `missables.md` M2; `data/defences.json`; core text bank (beacon messages, defence names, Unlockables names); Fandom F016 (Unlockables points table).

## Steps
- `-weather-beacons-gold-bolts` (moved first in play order; stub listed the buy step first): beacons have map icons and a HUD counter (flow §1d); no key nodes (flow §1f); 9 nodes at Hero (flow §3); gold bolt routes F017 in original words; elite enemies and grungoths F028, flow (yeti_4/5/6); ambient invasion 220 s after landing (flow §1c).
- `-dance-grungoth-dance-elite`: F015 trophy guide says elites are included; code not settled (confirm-code §10 item 12) → verify. Grungoid turrets added: elite turrets are Snow Storm/Lair only (F055).
- `-buy-cryo-turret-transmorpher` (placed before the base button): all 11 campaign defences enabled in this level (flow §2); prices from defences.json / data.md §15; base barrier pads removed after the MA (flow §1h), hence dismantle the Electro Barrier first. Smorgasbord done with all four standing at once (safe reading of "one of each in a level").
- `-6-wave-major-assault`: MA table flow §4 (6 waves, bombers from wave 3, 2 tanks wave 6); generators switched off after the MA (flow §2). Retry wording follows the 00-setup save facts (autosave after each wave; Restart Level is the only way back to the medal).
- `-escort-reformatting-device-defend`: flow §1i-j (stops, shield generators after wave 3 or 120 s, tank trigger, 120 s countdown, fail on device loss or leaving the PDC, reload into the countdown with +20 health capped 90%); PDC pads 11 turret, 9 mine (flow §2); ~20,000 bank F028.
- `-take-off-medals-savior`, `-check-hoverboot-stat`, `-thresholds-reached`: totals from skeleton.md (55 skill points, 20 gold bolts after this phase); Unlockables 50 Enemy Health Bar, 55 Polaris Wonderland (names in the text bank, point values F016).

## Gaps
- Mission-select label "Chaos" for the Snow Storm is an inference from the hub text (global_flow.txt); the step words it as "may be labelled".
- Beacon locations are not in any source; the step relies on the in-game map icons.

## To-confirm
- Elite marauders as separate Dance Party types. Tried: confirm-code §10, F015 (says included). Untried: native award site for skill point 8.

## Final pass (2026-12-27)

Source: `research/source-notes/final-pass.md` (decrypted 01.05 EBOOT and level data).

- Dance step (id unchanged, still `...-dance-grungoth-dance-elite`): elites don't count separately (§3), so the step now asks only for a grungoth plus any of the five Harvester types still missing. Verify removed; nine-type list replaces the old twelve.
