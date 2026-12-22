# Phase notes — 01-mabe-village

Research pass 2026-12-22, from the library.

- Shield and sword: ST-003 (S001 1.1, S002 beginning, D01 tarin/washed-up). Sea Urchins pushed with the raised shield; R raises the shield (S002). Teaching of save, reset and Hero Mode limits folded into the first two steps (learn links to 02-basics and 04-health-and-hero-mode) rather than a new step.
- Hero Mode healing: DF-002 plus R01 F2.2/F2.3 (S121): shop hearts and Trendy Game hearts still heal. The shop's heart pack is stocked once the shield is owned (D02 `ShopItem` slot 1, `ShopHeartCondition` = ShieldGet); price not in any source, so the step gives none. Shop on the east side of the village (S001 key-cavern 3.1/3.3).
- Well: ST-004 (S001, S002, D01). Bush shell: ST-010 (S001 "north of the Trendy Game", S002 "right of Marin's house").
- Crane game: ST-008, SY-050, CV-030. Red rupee prize = 20 (D02 `CranePrize` RupeeRed → UFORupee20). Exact crane buttons left to the on-screen prompts (S003's A/B description is the Game Boy version).
- Order change: `01-mabe-village-early-trades` now comes **before** `01-mabe-village-trendy-shell-and-figure`. S001 restocks the seashell and CiaoCiao figure after the doll and first piece; R01 F6.2 (S121) says the figure appears after the doll is given to Mamasha; D02 gates it on flag `HintYosshi`. Trading the doll first satisfies all three. Ids unchanged.
- Trades: ST-011 (S001, S002, S003, D01); Ribbon not "Bow" (C-09). Figure stand: Madam MeowMeow's table (S001, R01 F6.2).
- Fishing: ST-012, SY-051, C-08 via R01 F7.1/F7.2/F7.7. Pieces for the first fish and first lunker; lure with the first lunker (S001, S003). Sizes not stated in the step (R01's 30 in vs D02 lunker 50–90 cm conflict, C-08); "lunker" is the term the game and S003 use. Bottle: S001 + R01 F7.7; clearing nearby fish first (RT-032). Pond refills each visit (S003). Fish pay rupees back (S003, RT-011).
- Rupees: none at the start; the step asks for about 60 from grass before the crane, matching RT-030/RT-032 budgets (3 plays a prize, 2 sessions each).
- Hearts after the phase: 3 + 4 pieces = 4 hearts.
- Sword button: not named. S002 says the spin attack is on A, the common Switch layout puts the sword on B; the step points to the on-screen prompt and `hb:02-basics#controls`.

## To confirm
- Sword button and spin-attack button on the Switch remake (S002 says hold A; not otherwise in the library). The step avoids naming it. To be confirmed while playing.
- Town Tool Shop heart-pack price (unsourced; not stated in steps). To be confirmed while playing.
