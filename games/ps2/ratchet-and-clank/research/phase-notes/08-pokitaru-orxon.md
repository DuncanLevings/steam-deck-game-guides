# Phase notes — 08-pokitaru-orxon

Research pass 2026-12-21. Library: stages.md §11-12, extract-S002 §14-15 (raw L2036-2242), S003 raw L1113-1212 and extract §12, extract-S004 §11b-12, S001 GB 22-24 and SP 17-20, S007 F01/F02/F04, decomp idx 16-19, data.md T3.

## Settled: where the Visibomb and Decoy Glove are first sold
Game data (`level_item_ids`, US 0x1C3E98 in every level overlay; `add_level_item_to_stock` on each level load): Orxon adds the **Visibomb Gun**, Pokitaru the **Decoy Glove**, Hoven the **Drone Device**. Orxon's first (Clank) visit already adds the Visibomb, so the **first vendor that sells both is Pokitaru's, on the first visit** (S002 L2041 saw the Visibomb there; S007 F04's "first sold at Orxon" is the unlock level). Clank can't use vendors.

## Route decisions
- **Visibomb bought after the Persuader (phase 10), not here.** 15,000 now vs 10,000 later (T1); systems.md already advises the Persuader before expensive weapons. Its uses before phase 10 are only GB-ORX-2 and Alien Invasion, both moved to phase 10 (Orxon added to the revisit loop; Pokitaru is the loop's first stop anyway). Decoy Glove likewise deferred (7,500 → 5,000).
- **Squash the Squish moved to phase 10**: level 11 placements show every Amoeboid (large class 572 with its medium 865 and small 866 split children) at z 137-151, below the resort (landing z 230): they are only in the sewers, which this guide enters in phase 10. Two crowds of 5-6 large ones (groups 2 and 4).
- Premium Nanotech here (4,001 on hand, T3). Ultra 30,001 stays in phase 14.
- Taunter: no skeleton phase buys it; Hey, Over Here! needs it, so the Pokitaru prep step buys it if missing (2,500). Lead to decide where its collects mapping lives.
- Pokitaru order: vendor, escort, Thruster-Pack, jet fight, then the gold bolt (O2 Mask makes the dive easy; teleporter returns you near the ship).
- Orxon order (S003): second vendor → left path (Sniper, Nanotech, opens Clank areas) → GB-ORX-1 near landing → right path (infobot chase, Hey Over Here) → infobot.

## Evidence
- Thruster-Pack 2,000 from Bob; slam the lock; jet fight: destroy the segmented ships, small ships drop missiles/health; O2 Mask [2,3,4].
- GB-POK-1: past the first fish area, dive, hole in the left rock, surface, slam the red button for the bridge, Swingshot, platforms, high jump [1,2,7] (S001 L558-567; S002 L2111-2117).
- Sniper: after the second vendor, left path, building at the end entered by its right door, force field off, floating platforms, crab platform, pipe in the wall on the right, sleeping Screamer beyond (S001 L1111-1122). Code: killing hit while standing in a level box, any weapon (decomp idx 16).
- Nanotech machine up an elevator on the left path [2,3,4]; T3 4,001.
- GB-ORX-1: from the ship, cave on the right, newly opened left corridor before the three big pillars, wall jump in the alcove [1,2,7].
- Hey, Over Here!: in the pit after the magnetic shaft on the infobot chase, Taunter lures enemies into the force field (S003 L1178-1194; S007 F01). Void bug when leaving the shaft by its right side (S003 L1187-1191).

## Verify items (to-confirm.md)
- 08-pokitaru-orxon-sniper: whether a Screamer that flies off comes back on a later visit.

## Update (coordinator, same day)
Phases 01-05 buy no Glove of Doom, Taunter or Mine Glove. The Taunter is bought here at full price (2,500; Hey, Over Here! is on this visit and the 1,250 saving isn't worth risking the forcefield enemies on a revisit); this step carries weapon-taunter / ra-neener-neener. Steps in 07-09 no longer rely on the Mine Glove or Glove of Doom (Bomb Glove, Blaster, Pyrocitor instead). Vendor stock is one global list (`vendor_stock`, appended per level visited), so any vendor sells every unlocked weapon.
