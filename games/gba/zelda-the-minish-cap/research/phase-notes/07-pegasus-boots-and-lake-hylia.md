# Phase notes — 07-pegasus-boots-and-lake-hylia

Research pass 2026-12-25 (batch 07–13), library only, no web.

- Route: S001 3.2 (zd/txt/fortress-of-winds.txt), S002 getting-the-pegasus-boots (trim), ST-070 to ST-074; R06 (Castor Wilds entry sets DASHBOOTS).
- PoH f61 (Minish Woods 408,692) = S001 #10 / S002 "island pond"; f186 = ranch dash-tree Minish path (S001 3.3, S002).
- Great Fairy answers: agree twice (R11). Mushroom 60 (data price table). Ranch cave chest 50 Rupees (data `Caves_LonLonRanch`).
- **Decision: Lake Hylia Wind Crest moved to phase 10.** Decomp `src/object/bird.c` sets `gSave.windcrests |= 0x10000000` (bit 28 = `WINDCREST_LAKE_HYLIA`) when the Ocarina is picked up; Thonky/S001 4.1 say it is auto-registered. Mapped to `10-fortress-of-winds-ocarina`.
- **Decision: Goron (051), Eenie (041), Meenie (098) moved from 08 to 07**: they sit on the S001 route between Lake Hylia and the Great Fairy. Reborn MI-007 variant moved with Eenie.
- Rock Breaker assumed learned in 06; Big Wallet bought in 03 (Boomerang in 08 depends on it).
- Not taken: Veil Falls PoH f171 is reachable now with the Cane only (S001 3.2 #11); route plan keeps it in 18. Main session may move it.
- Est unchanged (step sum 60m).

## Coverage mapping
item-pegasus-boots -> 07-pegasus-boots-and-lake-hylia-pegasus-boots
skill-dash-attack -> 07-pegasus-boots-and-lake-hylia-dash-attack
cap-wallet-great-fairy -> 07-pegasus-boots-and-lake-hylia-great-fairy
great-fairy-minish-woods -> 07-pegasus-boots-and-lake-hylia-great-fairy
poh-minish-paths-lon-lon-ranch-f186 -> 07-pegasus-boots-and-lake-hylia-lon-lon-heart-piece
poh-minish-woods-main-f61 -> 07-pegasus-boots-and-lake-hylia-minish-woods-heart-piece
fusion-051 -> 07-pegasus-boots-and-lake-hylia-goron
fusion-041 -> 07-pegasus-boots-and-lake-hylia-eenie-and-meenie
fusion-098 -> 07-pegasus-boots-and-lake-hylia-eenie-and-meenie

## To confirm
None.
