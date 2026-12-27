# Phase note: 11-thram-vault-and-yerek-ramp (Stage 4, 2026-12-27)

Evidence: Lua `zone_sw_gp_02.lua` (all-horns mission given after 5 keys; at total >= 100 the Smuggler gives key 6 even without the mission, 758-790; vault with 6 keys: 20,000 bolts, Vault Cracker, Plumber revealed; parrot reward 5,000); `skillpoint.csv` (Ramping up XAmount 41; level has 43 hoverboot_jump_clue triggers); W053, W006, W001, W014 (Ramping up, Keep on Moving move list); W026 and W035 (orphanage gold bolt); Lua goldbolt_NGPlus_3 (needs 01.01); P01-P03.

## Steps
- `-raise-remaining-satellites-their`: W053/P02 locations (south satellite: crank on west-cliff ledge, bot on a tall root in the central area; far-west island satellite); Lua timers 30-45 s, 4,000 bolts.
- `-find-smugglers-parrot`: W053, P02 (west passage, balcony with broken railing, fossil at the end of the crevice).
- `-trade-100-horns-last`: Lua rule above.
- `-open-vault-free-plumber`: Lua vault scene; W001.
- `-use-hoverboot-ramp-thram`: skillpoint.csv; verify (progress display).
- `-use-eight-moves-including`: W014 move list.
- `-fly-yerek-take-orphanage`: W026, P02; Lua NGPlus bolt. verify (return path).

## Changes from the skeleton
- None.

## To-confirm
- **Ramping up progress display.** Tried: skillpoint.csv, W014, P02, P03. Untried: play.
- **Yerek return landing and path to the orphanage.** Tried: W035, W026, P01, P02. Untried: play (also confirms the bolt shows on 01.01).
