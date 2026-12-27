# Phase note: 17-insomniac-zurgo (Stage 4, 2026-12-26)

- Insomniac Zurgo 506 s (8:26). The level timer starts in cp_default (landing) and stops at Zurgo's death (`JUNGLE_RUINS_BOSS/flow.txt` §8); the skill point text says "final Zurgo fight". The step plans on the whole level (the stricter reading); if only the fight counts it is easier. Not a verify: either way the plan works.
- Fight facts from the boss flow §5 (HP 3,500; shield, 4.5-5 s stagger; shield back 30 s after breaks; bombs from 20 s after first break; arm order; guard waves by HP 65%/45%; shared countdown 90/80/70, restart on defuse; final 25%: floor collapse, 120 s; blaster 20-22 s then overheat; stomp within 7; Groovitron blocked during shield raise and rockets; arena full ammo once, no refill on respawn) and F029 (fuse on his back; 5-minute detonator; first pod Buzz Blades; Groovitron later; platforms ablaze). Fire-bomb damage 5→12 in 01.04 (confirm-code §9).
- The Bully window: start_skillpoint at set_up_arena (arena control) to Zurgo's death; set_up_arena_checkpoint_2 does not restart it (flow §6), hence "retry the whole fight". Retry = RPCS3 Restart (L4) and resume from the arena-start autosave (00-setup retry routine).
- Over the Top on the third Insomniac time (Korgon, Balkai in 16).

## To-confirm
- None added. Engine-side: whether a knock-out voids The Bully (plan retries on any hit, so it doesn't matter).
