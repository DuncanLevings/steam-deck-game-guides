# Phase note: 13-zanifar (Stage 4, 2026-12-26)

Research pass: `stages.md` ST-14, C-ST5, C-ST9; `data.md` §4 (CryoMine 41,000, sale opens Tombli), §10; CT `collectibles.txt` LEVEL_TOMBLI (segment 01 GB+Z, segment 02 Z+mod+plan; `unlock_trophy(TI_BRONZE_BEAT_TOMBLI)` gameplay_tombli_09.lua:271); Lua SPACE_SECTOR_3/functions.lua:756-770 (barrier needs the Tether, 12 Z); S002 L1564-1677, L2479, L2631-2635, L3135-3139, L3387, L3487; IGN 079-086; skill table `acit_tables.txt` (YOUR_FIRED X 30, CHILL_OUT X 4); text bank (mission titles, "Constructo Shotgun Lance Chamber acquired.", Polarity Plating message).

## Steps
- `13-zanifar-arrive` (new): Tether pull per Lua gate and S002 L1592; IGN 079 describes the □ latch.
- `13-zanifar-vendor` (new): IGN 080, S002 L1572-1576. CryoMine price: data 41,000 over IGN 45,000 (C-ST5).
- `13-zanifar-cryomine`: buy per data; Subzero Hero condition from text bank ("Freeze 4 enemies simultaneously"); attempt in the grid battle's opening wave is a route choice (crowd of small droids, S002 L1580, IGN 081). Fallback Welcoming Party per S002 L2649.
- `13-zanifar-past`: grid battle IGN 081 (saucer, two heavy walkers, ~3 Negotiator shots each), S002 L1580; Zoni 1 IGN 081 (flees, wrench throw) and S002 L3135 (near the tentacle vines) agree on area.
- `13-zanifar-vine`: hydroplants/Tetramites/vine/kick pads IGN 081, S002 L1582-1586; GB IGN 081 + S002 L2479 (glide right/behind to the rig, ledge to the right); Zoni 2 by the tower doors IGN 081, S002 L3139; holo-plan IGN 081, S002 L3487 (right along walkway, long Hoverboot glide); card scanner and terminal IGN 081.
- `13-zanifar-seeds` (new): IGN 082-084, S002 L1590-1610. The two walkthroughs assign the two Fongoids' dialogue differently; the step names both.
- `13-zanifar-outpost`: IGN 085-086, S002 L1612-1676. Mod: IGN 085 (behind the column on the ledge right of the crank) and S002 L3387 (bolt trail behind the crane tower) describe the same spot. You're Fired method S002 L2635 (oil pool + Hyper-strike, 30 s = data X 30). Paradox Hero at the lift cutscene (CT, IGN 086). Polarity Plating at 24 Z: by the skeleton's counts (23 Z on arrival) it actually lands on the first Zanifar Zoni, in `13-zanifar-past`; kept in this step's collects as planned, with a check line.

## Route notes for the coordinator
- `sp-youre-fired` moved from `13-zanifar-vine` to `13-zanifar-outpost`: oil only exists after the return to the present (oil dispenser past the vines), so it cannot be done in the vine stretch. Within-phase move only.
- Three steps added: `13-zanifar-arrive`, `13-zanifar-vendor`, `13-zanifar-seeds`.

## Gaps
- None blocking. Subzero Hero success in the grid battle is a judgement call; fallback written.

## To-confirm
- None.
