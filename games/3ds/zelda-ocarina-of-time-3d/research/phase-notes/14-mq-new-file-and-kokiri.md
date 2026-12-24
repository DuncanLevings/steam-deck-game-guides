# Phase notes — 14-mq-new-file-and-kokiri

Research pass 2026-12-24 (batch mq1), from the library.

- Sources: MQ-001..005, DF-001..006, DF-012, DF-032..034, MQ-283 (3DS fairy full refill), SY-140 (save/reload), DC (A+B+X+Y erase warning via brief), MOD-050 (first MQ load check). Kokiri Forest route: S002 `reach-the-deku-tree` (sword, rupee spots, shop, Mido, Deku Babas), S056 Kokiri Forest section (Mido's house rupees, stepping stones); directions mirrored per DF-003.
- Shop: KF Shop stock from `decoded/shop-stock.json` + `shop-items.json`: Deku Nuts 5 for 15, 10 for 30; Deku Stick 10; Deku Shield 40 (DATA-007, ST-010).
- Decisions:
  - Planned step "Kokiri Forest Gold Skulltulas" dropped: none of the three is reachable now. Know-It-All house is child night and time doesn't pass in Kokiri Forest (S056 Hyrule Castle section), so it needs the Sun's Song; the bean patch needs a bottle; the Twins' house is adult. See the hand-offs below.
  - Deku Nuts mapped in phase 15 (lobby Deku Babas, S056) with the shop as an optional buy here.
  - Heart drops (MC-01) put on the first step as a `verify` for the owner to settle on the first kills.
  - ReFramed first-MQ-load check (MOD-050) written as a mod variant note, not a separate verify (one verify per step).
  - est 45m → 25m (sum of steps).
- Hand-offs: `gs-kf-know-it-all-house` (child night, Sun's Song) and `gs-kf-bean-patch` (bugs) left for phase 22, which visits Kokiri Forest to plant its bean.
- Verify:
  - `14-mq-new-file-and-kokiri-start-file`: whether enemies drop recovery hearts in Master Quest (MC-01, DF-033).
  - Owner check (mod only, no flag): ReFramed HUD, map and camera on the first MQ load (MOD-050).
