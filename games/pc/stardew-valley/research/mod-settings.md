# Mod settings and farm layouts: evidence

Read 2026-12-30 from the owner's zips (source-notes/data/z, modil, modconfig.md). Nothing was run in the game.

- **MSET-01** (code, Yet Another Fishing Mod `ModConfig::.ctor`) Skip Minigame, its pop-up skip, perfect chance 1 and treasure chance 1 are on by default. The owner excluded skipping the minigame, so the guide turns it off. The 0.75 difficulty and 1.25 bar values are the guide's own choice.
- **MSET-02** (code) Left stick click by default: Ars Venefici (spell toggle alone, plus eight combinations), Star Control Instant Actions, Convenient Inventory quick stack, Zoom Level decrease. Chests Anywhere uses it in a combination for its search.
- **MSET-03** (code) Unresolved: Ars Venefici casts with left stick click + right trigger, and Star Control opens its mod wheel with the right trigger. Whether both fire is unknown. Stardew Druid also acts on X and Y.
- **MSET-04** (code) Keyboard overlaps: B (Chests Anywhere, TimeSpeed reload, UI Info calendar, Deluxe Grabber), H (UI Info, Horse Flute, Ferngill), J (UI Info, Better Junimos), K (Convenient Inventory, Druid journal), numpad + and - (Questable Tractor, Automatic Gates).
- **MSET-05** (data, Better Junimos `assets/unlock_costs.json`; code `HutSettings`) Unlock costs, radius 8, three helpers.
- **LAY-01** (map `Farm`, tools/farmgrid) 3,463 open tillable tiles. No mod in the set edits this map's ground; Expanded's Farm patch needs a farm map the owner doesn't have.
- **LAY-02** (tools/layoutcheck.py, layoutsvg.py) Seven 15 x 15 blocks, 0-based top-left tiles: (44,19) (44,34) (59,34) (23,19) (23,34) (7,19) (7,34). All tiles tillable, no overlap; 192 crops each with 24 quality or 8 iridium sprinklers; hut at +6,+6 reaches the whole block.
- **LAY-03** (maps `Greenhouse`, `Shed`, `Shed2`, `Island_W`) 120 soil tiles; 99 and 204 floor tiles; largest 5-tile grid on the island is 25 x 20 at (74,45).
- **LAY-04** (code, Automate `MachineGroupFactory`) Machines link through all eight surrounding tiles; no connector is set by default. A forum player reports the same 203 machines and one chest in a big shed.
- **LAY-05** (code, Questable Tractor) Wreck: two tiles above the most western full-grown tree. Parts: most southern log and boulder.
- Not checked: whether the fields' trees, stumps and boulders at the start delay a block; whether two barns and a coop leave the hut and tractor room to turn.
