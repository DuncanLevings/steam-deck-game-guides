# To confirm: Valheim

Facts research couldn't settle. Points without a step ID get one when their step is written.

## Open: needs the running game or the Deck

Every other avenue is used up: the code, settings files, mod pages and player reports were read (loadout.md, device-compat.md), and nobody reports this exact list on a Deck. **Untried: none.**

| Step | What only play can show |
|---|---|
| 00-setup-mod-start | All 21 mods start together on 1.0.32 and read the prepared settings |
| 00-setup-graphics | 40 frames per second on the Performance preset with the mods |
| 00-setup-controls | R4 to the guide and back |
| 00-setup-achievement-test | The first achievement is earned with the mods on, and the vanilla-only lists work beside Warfare's own weapon setting |

## Resolved

- Hildir's three keys open no door: only three other keys are used by any door (phase-notes/39-50.md), 2026-12-31.
- The Carpenter: 394 pieces, 7 of them seasonal (data.md D15), 2026-12-31. An earlier count of 391 came from duplicate rows.
- Cart against the ward: works because impacts have no attacker (D17), 2026-12-31. Left out of the route.
- Plains comfort: 19 with a red jute curtain, 2026-12-31.

### Final pass, 2027-01-01

| Point | Outcome |
|---|---|
| 54-sap-and-eitr-extractor | Settled. WearNTear and MonsterAI code blame players only; the wiki text quoted on Steam says non-player damage is safe; players report luring soldiers. Possibly older versions, but the 1.0.32 code agrees |
| 72 and 101, own summons | Settled by code. `Attack.DoMeleeAttack` lets a player hit anything with PvP on, and `m_tamedOnly` weapons hit tame creatures without it. `Character.OnDeath` credits the local attacker with no tame check. Kill guides list own summons |
| 73, catapult | Settled. A player got it by being crushed by the leg while placing it; ammunition doesn't count (Steam thread, 2026-09-09) |
| 73, drawbridge | Settled as a cause by a player group; the exact spot is not described, so the step gives both sides |
| Frost Blob | No wild source in spawns, locations, raids, rooms; two databases name none |
| Forge of Potential and magic effects | EpicLoot copies custom data to the item re-added in `DoCrafting`, which the forge also uses (`Inventory_AddItemByName_Patch`) |
| Magic loot in added locations | EpicLoot matches chest names; only one vanilla chest name occurs in the mod's files. So hardly any |
| Hildir's prices | Barber Kit 600, Iron Pit 75, Straw Hat 300, natural dress 250 match published lists. Fireworks 50 from data only |
| Tree deaths by half logs | The step asks for the whole trunk, so nothing depends on it |
| Mistlands or Mountain for the 432 m tower | Terrain simulated; the step has a fallback with stronger wood |
| Mod tables against a second source | The decoded files are the source; authors' pages list features, not numbers |
| Warfare hides gem and essence recipes | Setting turned On in the prepared folder, and tree tiers Off |
