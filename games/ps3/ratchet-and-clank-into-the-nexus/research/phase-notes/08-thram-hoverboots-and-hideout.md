# Phase note: 08-thram-hoverboots-and-hideout (Stage 4, 2026-12-27)

Evidence: `stages.md` ST-06/07; NS:671-707; P01:626-671; P02:147-155; W062, W063, W064, W090; Lua `swamp_wasteland/scripts/zone_sw_gp_02.lua` (horn thresholds 619-625; Smuggler talk logic 858-900; satellite table 2150-2240; `SetupVaultKeys` 1235-1270; Neftin scene 1840-1850); text bank ("A good scare will blow up a Bursting Blekko"; hoverboot prompt R2).

## Key finding: the story satellite gives no key
`satTable` entry 4 (`fuseSat4`, `boltcrank_fusebot_bridge`, 45 s) runs `ActivateSat4`, which opens the solar-panel bridge only. Satellites 1-3 (`opt sat`, 45/30/45 s) reveal `vault_key_2/3/4` and pay `SW_REWARD_PER_SATELLITE` (4,000); sat 1 also spawns 2 raritanium. `vault_key_1` and `vault_key_5` are plain pickups. So P02:155's "first key from the story satellite" is wrong; the skeleton's open question is settled against it. `vault-key-1` (a generic coverage slot) is placed on the open on-foot key (W064:27) in the ramps step.

## Steps
- `-meet-smuggler` (new, story): W063 (vendor, vault scene), W064 intro, W063:34 (no fuel regen on Thram).
- `-scare-bursting-blekko-sinister`: P01:640, W090, text bank; Sinister Sapper class (`confirm-code.md` §5), pairing to the blekko by name and behaviour (inference, `systems.md` SY19).
- `-collect-10-horns-trade`: Lua thresholds; P01:637-648 (14-16 horns on foot; gargathon attacks); W063.
- `-ride-hoverboot-ramps-battery`: W062, NS:706, P01:655-671; key location W064:27. verify on reach.
- `-reach-neftins-hideout`: W062, Lua 1847 (Shaky Truce), NS:707 (Gold Cup invitation).

## Changes from the skeleton
- New first step `-meet-smuggler`. Blekko step placed before the horn step (the blekko appears on the way into the horn area).

## To-confirm
- **Open vault key without the jetpack.** W064 says the first key is reachable on foot; whether "on foot" means before the Hoverboots, or before the fuel station, is not stated. Tried: W064, P02, NS, Lua (pickup only; no position names in `instances.lua`). Untried: play. Fallback in the step: take it in part 10 with the Treasure Mapper.
