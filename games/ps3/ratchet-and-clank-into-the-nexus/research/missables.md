# Missables — Ratchet & Clank: Into the Nexus (PS3, USA BCUS99245, update 01.01)

Updated 2026-12-27 (Stage 2). Tags as in `stages.md` and `systems.md`.

**Short answer: nothing in the 100% scope is shown to be permanently missable.** Three things make that so:
- **Challenge Mode replays the whole story** while keeping weapons, items and progression (TX#2741; W007:153). Every one-shot moment comes back, and W says Nightmare Box progress carries into CM (W015:118).
- **The arena repeats the story bosses.** The Blazebot is the Voltanoid class, the rabid gargathon the Winged Demon (gargathon) class, and the Prog Bot the Neftin class (EN variants). The bosses that matter for Your Worst Nightmare and For Cronk and Zephyr are therefore repeatable.
- **After the credits** the story save goes back to just before the final mission (W067:47). Planets stay open from the ship (S001 and W send the player back to Yerek and Thram for gadget-gated items).

S001 labels nothing as missable (FW §2). What remains are **one-shot conditions** that are cheaper on the first pass, **deadlines that cost a CM replay**, and **traps**. Confidence: **high** = data or two sources agree; **medium** = one source plus a consistent reading of the data; **low** = one source, not checked.

## M. Deadlines, traps and near-missables

| ID | Item | Deadline / trap | Confidence | Evidence |
|---|---|---|---|---|
| M1 | **Droppin' Dropships** (destroy a dropship) | W: dropships do not come back on revisits, so take one on the **first Yerek visit**: the outpost turret near the Infobot path. CM is a second chance. S001 says Yerek has more dropships than other planets, which implies a few elsewhere | medium | W014:186; NS:934-936; `skillpoint.csv` row 129 (engine-side check) |
| M2 | **Vandal** (every breakable Silox window, 41) | The counter is in `haunted_city/global.lua:407-410`. W: windows in areas that close after Neftin no longer count. **Finish before the Neftin fight**; CM is the fallback | medium | D§9; W014:190-198 |
| M3 | **The Legend and the other difficulty trophies** | The lowest difficulty played decides (`get_lowest_difficulty()`). **Set Legend at the new game and never change it until the credits.** A lowered run cannot earn The Legend again except by a new game: the stored lowest value only falls, and CM inherits it (`confirm-code.md` §1) P02:25 and P03:126 claim the difficulty is locked after a new game (superseded: data shows a pause-menu change; keep data) | high | D§8; Lua mr_eye:360-375; TX#809 |
| M4 | **Single autosave** | No manual slots; the game overwrites one save, and a cloud download overwrites the local save (W024:93). A mistake that autosaves cannot be undone by loading an older file. Don't use cloud save (out of scope anyway). Save states are locked out (`device-compat.md`) | medium (W only; to see in play) | W024:93; D§13 (cloud strings added by 01.01) |
| M5 | **Disc 01.00 Yerek gold bolt** (`goldbolt_NGPlus_3`) | On the disc version the orphanage-path script could hide it; 01.01 removes it from that group. **Install update 01.01 before Yerek** (the owner's plan, `00-setup`). Gold Rush depends on it | medium (data diff; effect not observed) | D§13; C-ST22 |
| M6 | **Silox after Neftin** | Parts of Silox close after Neftin, but an air taxi still reaches the jetpack area, the first gold bolt and the pipeline, and no collectible is lost (W026:50). The pipeline needs the pumps re-powered (W075:24). S001 says take holo-plan 2 before leaving (NS:646). **Take all three gold bolts and both plans on the first pass** | medium | W026:50; W075:24; NS:646 (C-ST19) |
| M7 | **Gold bolts before Omegas** | Each Omega spends 1 gold bolt. Gold Rush counts gold bolts **collected**, not held (`confirm-code.md` §5), so buying an Omega first does not block it. Collecting all 12 in the story stays the plan; all 12 are reachable before CM | low (settled; not missable) | D§4, D§10; `TROP.SFM` 017 |
| M8 | **Starting Challenge Mode** | CM starts a new campaign and **removes gadgets and planet coordinates** (TX#2741). Whether it writes a new save or replaces the single autosave is not shown (M4). **Do the story-save clean-up first** (Yerek ramp gold bolt, Thram chain, Gold Cup, skill points) so nothing needs the Jetpack or Hoverboots twice. Nothing is lost if forgotten: CM re-earns the gadgets Vault keys and gadgets do not carry; after the CM clear use Continue, not a new game (P03:43, P03:55, P03:150) | medium | TX#2741; W025:29; W067:47 |
| M9 | **For Cronk and Zephyr** (no damage against Neftin or the Prog Bot) | Neftin is a one-time story fight; the Prog Bot (The Bigger They Are) can be replayed. Not missable: attempt on Neftin, finish on the Prog Bot | high | W014:168; AR (Gold boss repeat prize) |
| M10 | **Your Worst Nightmare** | Scare each type when first met. The one-per-run fight is **Mr. Eye** (scare him during the finale); the Voltanoid, Neftin and gargathon have arena variants of the same class. Elite netherbeasts and armoured Netherbrutes appear on Igliak's story path (W015:118-120). Fallback: CM (progress carries, W015:118). **12 counted types** (`confirm-code.md` §5, `systems.md` SY19); Thug Fighter, Crawler Egg, wasp and Rift Swarmer do not count Scare a gargathon before the 20 are used up (inference). P02:379-403 flags Netherbrute and Neftin as missable only because arena substitution is unclear. Mr. Eye destroys the box quickly (P03:138). P02's 18-entry list is a play checklist, not the requirement (SY19) | medium | SY19; W015:112-122; EN |
| M11 | **Dead like Disco** (Groovitron room under 45 s) and **Don't Try This at Home** (no car hits on the freeway) | Both sit in one-way Igliak segments (museum, Rendezvous with Neftin). Whether the post-credits return reaches them is not stated (the return is "just before the final mission", which is after the freeway). **Do both on the first pass**; CM is the fallback | medium | Lua zone_gp_p1_gameplay_6.lua:273; W014:217-223; W067:47 |
| M12 | **Eye for an Eye** (Mr. Eye with only Netherbeast and Nether Blades) | The final fight can be retried (continue after a death, W023:2100-2104) and replayed after the credits (W067:47) or in CM. Own the Netherbeast by then | high | W014:226; W067:47 |
| M13 | **Running on Empty** (Silox sewer escape without refuelling) | One-way escape on the first pass; whether re-entry re-arms it is unknown (the pipeline needs the pumps re-powered, W075:24). **Do it on the first pass**; CM is the fallback | low | NS:958-960; W014:204-206 |
| M14 | **Party Crasher, Assassin of Leisure, Drop Zone** (Yerek) | Party Crasher needs every table, chair and pot set in the first area before Meero City Center (CSV 47); the other two use the serathoid-nest road. **Final pass (2026-12-27):** the nests and the Grenadier are in `pod_s3_minor_enemies_all`, revealed only on a return visit after the orphanage (`vh_minor_segment`, set in `fixup_cp_return`), so Assassin of Leisure and Drop Zone moved to part 11's Yerek return. Party Crasher stays first-visit; CM is the fallback | low | W014:162-165, W014:183; NS:930-948 |
| M15 | **Netherverse skill points** (18) | Segments replay from the CM galactic map (W014:239; `CLANK_PUZZLES` level in D§3). Story-save replay is not shown. Attempt them on the first pass where cheap; finish them in CM | medium | W014:239; D§3 |
| M16 | **Exterminator** (Pest Control, Omniwrench only) | Arena challenges repeat; not missable. On Legend the limit is 30 s (AR) | high | AR; W015:57-59 |
| M17 | **Greed, Precious Metal** | Lifetime totals (collected), so spending never hurts | high (text "over the course of the game") | `TROP.SFM` 018, 020; NS:1138-1142 |
| M18 | **RYNO VII before Mr. Eye** | Optional for the story. Needs the vault and all 9 plans, including the Gold Cup's. The Rendezvous with Neftin is the last shop before Mr. Eye, and a swingshot path before the Igliak taxi leads back to the ship (NS:764). Missing it costs only firepower, and the post-credits return allows it later A teleporter beside Pollyx at the last checkpoint before Mr. Eye also goes to the ship (P02:168) | high | W066:30-32; W008:26; NS:764, NS:775 |
| M19 | **Changing difficulty reloads the checkpoint** | Any difficulty change reloads the last checkpoint (TX#1243). Never needed on this route (M3) | high | TX#1243 |

## Not missable, checked

- **Nebulox holo-plan:** on the main path (W075:16); CM replays Nebulox.
- **Gold Cup prizes** (gold bolt, holo-plan, Treasure Mapper) and the Silver gold bolt are first-clear prizes of replayable challenges (AR).
- **Vendor stock** stays on sale once opened (D§4 sale tier).
- **Thram chain:** horns, satellites, keys, parrot and the vault have no deadline; Thram stays open (W053; W064).
- **Into the Nether Region:** story-mandatory (Lua clankpuzzles:623).
- **Treasure Mapper:** a Gold Cup prize, before or after the Thram key hunt.

## Open

- Whether CM writes a new save (M4, M8). See at the credits.
- Whether dropships appear anywhere after Yerek (M1), and whether Silox windows in closed areas really stop counting (M2). Fallback in both cases is CM.
- Whether the post-credits return reaches the museum and freeway segments (M11).
