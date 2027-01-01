# Acquisition of every Mastery item

Research notes, 2026-12-31 (Update 45). Full per-item data: `source-notes/data/tables/acquisition.json` (name, category, source sentence, MR, credits, build hours, recipe, evidence page). Rebuild with `node tools/acquisition.mjs` from `source-notes`. Source ids are in `source-notes/sources-I.md`.

## Method and checks

- Item list: wiki checklist (I01) plus Plexus and the three Founder items: 828 items, matching the Total Mastery table (I02) count of 828 (1,534 minus star chart, Steel Path and intrinsics). Equipment Mastery sums to 3,068,000, equal to the table.
- Categories come from the drop tables (I03) for Primes, the item's wiki page Acquisition section (I04) otherwise, plus hand overrides in the script. 0 unclassified.
- 20 pseudo-random rows were compared with their evidence sentence: no category errors found (one duplicate draw). This checks the category against the saved page, not against the game.
- Automatic categories give the main source only; items with a second route (market blueprint plus boss parts, Circuit, Simaris re-buy) keep it in the source sentence.

## Category summary

| Category | Items | Note |
|---|---:|---|
| Market blueprint (credits) | 142 | Buy the blueprint in the Market; some have parts from bosses or missions |
| Market, built, for credits | 18 | Buy the finished weapon |
| Clan dojo research | 107 | Replicate from the lab (or Dagath's Hollow / Bash Lab) |
| Hub vendor (standing or special currency) | 48 | Little Duck, Father, Holdfasts, Cavia, Hex, Chipper, Acrithis, Teshin, Necraloid, Business, Legs, Roky, Simaris |
| Quest reward | 46 |  |
| Boss / assassination | 23 |  |
| Specific mission or bounty drop | 50 |  |
| Enemy drop (Stalker, Zanuka, Grustrag, Ghouls, Eximus, etc.) | 19 |  |
| Faction syndicate offering | 18 | Max rank standing; tradeable unranked |
| Kuva Lich / Sister / Coda | 51 |  |
| Prime, relics dropping now | 61 |  |
| Prime, current Prime Resurgence | 6 |  |
| Prime, vaulted | 95 | Trade, or wait for Resurgence |
| Baro Ki'Teer rotation | 32 |  |
| Nightwave Cred Offerings | 11 |  |
| Invasion rewards | 7 | Appear at random |
| Recurring event or yearly | 11 |  |
| Daily Tribute (login) milestones | 4 |  |
| Modular parts (vendor, gild) | 34 |  |
| Pets (incubator / revivification) | 15 |  |
| Comes with another item | 26 |  |
| No current source | 4 |  |
| **Total** | **828** | |

## Warframes (121)

Non-Prime (I04). "MP" = main blueprint from the Market.

| Warframe | Source |
|---|---|
| Ash | MP; parts: Venus (Systems), Neptune (Neuroptics), Pluto (Chassis) Proxima Survival/Defense/Exterminate/Volatile |
| Atlas | Main: The Jordas Precept; parts: Jordas Golem, Eris |
| Banshee | Tenno Lab (all blueprints) |
| Baruuk | Little Duck: main Rank 2, parts Rank 3, 5,000 standing each; also Circuit |
| Brysko | Main: Tau quest; parts: Fornax bounties (Lastbloom Lounge Neuroptics, Manifold 90-BF Systems, Elder Rustgarden Chassis) or Takkatamma (Fornax Alliance standing) |
| Caliban | MP; parts: Narmer bounties after The New War |
| Chroma | Main: The New Strange; parts: Uranus, Neptune, Pluto Junctions |
| Citrine | Mirror Defense, Tyana Pass (Mars), Rotation C, after Heart of Deimos; or Otak (crystal fragments) |
| Cyte-09 | Main: The Hex quest; parts: Höllvania Central Mall bounties, or Amir standing |
| Dagath | Dagath's Hollow dojo room (no research); Vainthorns from Abyssal Zone, Ceres |
| Dante | Disruption Armatus (Deimos), Rotation C; or Loid for Vessel Capillaries |
| Ember | MP; parts: General Sargas Ruk, Tethys (Saturn) |
| Equinox | Tyl Regor, Titania (Uranus): Day and Night aspect parts |
| Excalibur | Starter option; MP, parts: Lech Kril, War (Mars) |
| Excalibur Umbra | The Sacrifice (one blueprint, no parts) |
| Follie | Follie's Hunt (Venus), after Chains of Harrow; or Aspirant Zorba for Atramentum |
| Frost | MP; parts: Vor and Lech Kril, Exta (Ceres) |
| Gara | Main: Saya's Vigil; parts: Cetus bounties |
| Garuda | Main: Vox Solaris; parts: Orb Vallis bounties |
| Gauss | MP; parts: Disruption Kappa (Sedna), Tier C (7.84% each) |
| Grendel | MP; parts: Europa locator missions, locators cost 25 Vitus Essence each (Arbitration honors) |
| Gyre | Holdfasts bounties (Chrysalith), all blueprints |
| Harrow | Main: Chains of Harrow; Chassis from Void Fissure enemies, Neuroptics Pago Spy (Kuva Fortress) A, Systems Defection B/C |
| Hildryn | Main: Little Duck Rank 2 (5,000); parts: Exploiter Orb |
| Hydroid | MP; parts: Vay Hek, Oro (Earth), MR 5 |
| Inaros | Sands of Inaros quest (quest blueprint from Baro 100 ducats + 25,000, or trade); also Circuit |
| Ivara | MP; parts: Spy missions, Rotation C |
| Jade | Main: Jade Shadows; parts: Ascension, Brutus (Uranus), or Ordis for Vestigial Motes |
| Khora | MP; parts: Sanctuary Onslaught (normal) |
| Koumei | Shrine Defense, Saya's Visions (Earth), after Saya's Vigil and Once Awake |
| Kullervo | Acrithis for Kullervo's Banes (15 main, 9 per part) |
| Lavos | Father: main Entrati Rank 2, parts Rank 3 |
| Limbo | MP; parts: The Limbo Theorem quest (Europa Junction) |
| Loki | MP; parts: Hyena Pack, Psamathe (Neptune) |
| Mag | Starter option; MP, parts: The Sergeant, Iliad (Phobos) |
| Mesa | MP; parts: Mutalist Alad V key (Eris; Patient Zero quest) |
| Mirage | MP; parts: Hidden Messages quest; also Circuit |
| Narin | Zariman mission rewards, or Cephalon Melica for Entropic Kuva (400 + 3x130) |
| Nekros | MP; parts: Lephantis, Magnacidium (Deimos) |
| Nezha | Tenno Lab (all) |
| Nidus | Main: The Glast Gambit; parts: Infested Salvage, Oestrus (Eris) |
| Nokko | Deepmines bounties after The New War, or Nightcap for Fergolyte |
| Nova | MP; parts: The Raptors, Naamah (Europa) |
| Nyx | MP; parts: Phorid (Infested Invasion assassination) |
| Oberon | MP; parts: Earth Proxima (Neuroptics, Systems), Saturn Proxima (Chassis) points of interest |
| Octavia | Octavia's Anthem (main); Chassis Lua music puzzle, Neuroptics Terrorem C, Systems Plato cache A |
| Oraxia | Isleweaver (Duviri) after The Hex, or Acrithis for Scuttler Husks |
| Protea | Main: The Deadlock Protocol; parts: Granum Void |
| Qorvex | Main: Whispers in the Walls; parts: Sanctum Anatomica bounties |
| Revenant | Main: Mask of the Revenant (Quills Rank 2); parts: Cetus bounties |
| Rhino | MP; parts: Jackal, Fossa (Venus) |
| Saryn | MP; parts: Kela De Thaym, Merrow (Sedna) |
| Sevagoth | Main: Call of the Tempestarii; parts: Void Storm bonus (Neptune/Pluto/Veil, 10%) |
| Sirius & Orion | Main: Jade Shadows: Constellations; parts: Kuva Wytch / Scoria's Angel (Uranus Proxima), or Hunhow |
| Styanax | Chipper (Stock from Break Narmer), after Veilbreaker; up to Kahl Rank 5 |
| Temple | Stage Defense, Solstice Square (The Hex quest, Hex Rank 4), or Flare |
| Titania | The Silver Grove quest (MR 7); also Circuit |
| Trinity | MP; parts: Ambulas, Hades (Pluto) |
| Uriel | Main: The Old Peace; parts: Roathe's Oblivion (Descendia floor 21), or Roathe for Maphica |
| Valkyr | MP; parts: Alad V, Themisto (Jupiter) |
| Vauban | MP; parts: Nightwave Cred 25 each; also Circuit |
| Volt | Starter option; Tenno Lab; or Teshin 60,000 Conclave standing at Typhoon |
| Voruna | Conjunction Survival, Lua (Yuvarium/Circulus) C, after The War Within |
| Wisp | Ropalolyst, Jupiter |
| Wukong | Tenno Lab (all) |
| Xaku | Main: Heart of Deimos; parts: Cambion Drift bounties |
| Yareli | Main: The Waverider; parts: Ventkids Bash Lab |
| Zephyr | Tenno Lab (all) |

Prime Warframes (I03, I05, I06):
- Relics dropping now (18): Ash, Caliban, Citrine, Ember, Frost, Gyre, Kullervo, Loki, Mag, Mesa, Nova, Nyx, Rhino, Styanax, Valkyr, Volt, Voruna, Yareli. Ash, Ember, Frost, Loki, Mag, Mesa, Nova, Nyx, Rhino and Volt are Prime Legends: permanent from Perita relics since Update 45 (I06).
- Prime Resurgence at capture (2): Hydroid, Sevagoth.
- Vaulted (32): Atlas, Banshee, Baruuk, Chroma, Equinox, Gara, Garuda, Gauss, Grendel, Harrow, Hildryn, Inaros, Ivara, Khora, Lavos, Limbo, Mirage, Nekros, Nezha, Nidus, Oberon, Octavia, Protea, Revenant, Saryn, Titania, Trinity, Vauban, Wisp, Wukong, Xaku, Zephyr.
- Excalibur Prime: Founders only.

## Currently unobtainable or rotating

### No current source

- Excalibur Prime, Lato Prime, Skana Prime: Founders Pack, never offered again, untradeable (I02). Guide: exclude.
- Haalvu: TennoCon 2026 Twitch drop (11 July 2026), later sold in Operation: Taubound for Moonflesh; its page lists no current source (I04). Whether it is tradeable is Open.

### Rotating, with the way back

**Prime, vaulted** (95). Vaulted Primes: parts, sets and owned relics stay tradeable; relics return on the Resurgence rotation (Varzia, Aya; 28 days per rotation) (I05, I07).
Atlas Prime, Banshee Prime, Baruuk Prime, Chroma Prime, Equinox Prime, Gara Prime, Garuda Prime, Gauss Prime, Grendel Prime, Harrow Prime, Hildryn Prime, Inaros Prime, Ivara Prime, Khora Prime, Lavos Prime, Limbo Prime, Mirage Prime, Nekros Prime, Nezha Prime, Nidus Prime, Oberon Prime, Octavia Prime, Protea Prime, Revenant Prime, Saryn Prime, Titania Prime, Trinity Prime, Vauban Prime, Wisp Prime, Wukong Prime, Xaku Prime, Zephyr Prime, Acceltra Prime, Astilla Prime, Baza Prime, Cedo Prime, Corinth Prime, Fulmin Prime, Nagantaka Prime, Panthera Prime, Phantasma Prime, Rubico Prime, Scourge Prime, Stradavar Prime, Strun Prime, Sybaris Prime, Tenora Prime, Tiberon Prime, Tigris Prime, Trumna Prime, Zhuge Prime, Afuris Prime, Akarius Prime, Akbolto Prime, Aksomati Prime, Akstiletto Prime, Euphona Prime, Hystrix Prime, Knell Prime, Magnus Prime, Pandero Prime, Pyrana Prime, Spira Prime, Velox Prime, Zakti Prime, Zylok Prime, Cobra & Crane Prime, Destreza Prime, Dual Kamas Prime, Dual Keres Prime, Dual Zoren Prime, Fragor Prime, Galatine Prime, Gram Prime, Guandao Prime, Gunsen Prime, Karyst Prime, Kogake Prime, Kronen Prime, Masseter Prime, Nikana Prime, Ninkondi Prime, Okina Prime, Pangolin Prime, Quassus Prime, Silva & Aegis Prime, Tatsu Prime, Tekko Prime, Tipedo Prime, Volnus Prime, Dethcube Prime, Helios Prime, Shade Prime, Corvas Prime, Larkspur Prime.

**Prime, current Prime Resurgence** (6). In Resurgence at capture (rotation listed as started 26 Nov 2026; a 28-day cycle would have ended about 24 Dec, so confirm in game).
Hydroid Prime, Sevagoth Prime, Ballistica Prime, Epitaph Prime, Nami Skyla Prime, Nautilus Prime.

**Baro Ki'Teer rotation** (32). Baro Ki'Teer: visits every two weeks with a changing stock (I02, I04, I23). Aklex/Akmagnus/Akvasto Prime come from relics only he sells. Tradeable unranked; the fastest route if he does not bring it.
Glaxion Vandal, Gotva Prime, Opticor Vandal, Prisma Gorgon, Prisma Grakata, Prisma Grinlok, Prisma Lenz, Prisma Tetra, Quanta Vandal, Supra Vandal, Vulkar Wraith, Aklex Prime, Akmagnus Prime, Akvasto Prime, Mara Detron, Prisma Angstrum, Prisma Twin Gremlins, Viper Wraith, Zylok, Halikar Wraith, Machete Wraith, Prisma Dual Cleavers, Prisma Machete, Prisma Obex, Prisma Ohma, Prisma Skana, Prova Vandal, Vastilok, Vericres, Prisma Shade, Prisma Dual Decurions, Prisma Veritux.

**Invasion rewards** (7). Invasion rewards: appear at random, tradeable parts.
Dera Vandal, Karak Wraith, Latron Wraith, Snipetron Vandal, Strun Wraith, Twin Vipers Wraith, Sheev.

**Daily Tribute (login) milestones** (4). Login milestones 100, 300, 500, 700, then every 200 days (Sigma & Octantis from day 300). Cannot be rushed: these gate full Mastery by up to 700 login days.
Zenith, Azima, Sigma & Octantis, Zenistar.

**Nightwave Cred Offerings** (11). Nightwave Cred Offerings: rotates weekly while a series is running.
Vauban, Ceramic Dagger, Dark Dagger, Dark Sword, Glaive, Heat Dagger, Jaw Sword, Pangolin Sword, Plasma Sword, Vitrica, Wolf Sledge.

**Events and yearly** (11).

| Item | Returns via |
|---|---|
| Basmu | Limited operations; also sold every October by Daughter in Nights of Naberus (125 Mother Tokens); tradeable |
| Dex Sybaris | Anniversary alerts, March |
| Gorgon Wraith | Razorback Armada event (construction); tradeable |
| Snipetron | Nakak during Operation: Plague Star, or Ticker during Star Days |
| Dex Furis | Anniversary alerts, March |
| Ceti Lacera | Limited operations; also sold in October Nights of Naberus (125 Mother Tokens); tradeable |
| Dex Dakra | Anniversary alerts, March |
| Dex Nikana | Anniversary alerts, March |
| Plague Keewar | Operation: Plague Star (Nakak); not tradeable |
| Plague Kripath | Operation: Plague Star (Nakak); not tradeable |
| Imperator Vandal | Balor Fomorian event (construction); tradeable |

**Other timed sources** filed under their normal category:
- Ghoul Purge (event bounty, recurs): Quartakk, Stubba, Tak & Lug, Tonkkatt (I04). Quartakk can also be bought built from the Market (platinum).
- Operation: Plague Star: Snipetron, both Plague Zaw strikes.
- Vauban parts and Wolf Sledge/Vitrica depend on Nightwave offerings.
- Coda weapons: Eleanor's stock rotates. Kuva/Tenet: progenitor element depends on your frame.
- Athodai was a TennoCon 2020 drop; now from Venus Proxima derelict caches (I04). Lato Vandal and Braton Vandal: Elite Sanctuary Onslaught.

## Lists by category (non-Prime weapons and companions)

**Market blueprint (credits)** (136): Astilla, Boltor, Burston, Cernos, Corinth, Drakgoon, Exergis, Fulmin, Grakata, Harpak, Hek, Hind, Karak, Kohm, Latron, Mutalist Cernos, Nagantaka, Panthera, Paris, Penta, Phantasma, Proboscis Cernos, Rubico, Sobek, Soma, Stradavar, Tetra, Tiberon, Tigris, Tonkor, Vectis, Vulkar, Zarr, Zhuge, Afuris, Akbolto, Akbronco, Akjagara, Aklex, Akmagnus, Aksomati, Akvasto, Akzani, Angstrum, Atomos, Ballistica, Bolto, Bronco, Furis, Fusilai, Gammacor, Hikou, Hystrix, Knell, Kraken, Kulstar, Kunai, Magnus, Pandero, Plinx, Quatz, Sonicor, Spira, Stug, Twin Grakatas, Twin Rogga, Twin Vipers, Tysis, Vasto, Velox, Viper, Amphis, Ankyros, Arca Titron, Atterax, Bo, Boltace, Cobra & Crane, Destreza, Dragon Nikana, Dual Cleavers, Dual Ether, Dual Heat Swords, Dual Kamas, Dual Keres, Dual Skana, Dual Zoren, Ether Reaper, Ether Sword, Fang, Fragor, Furax, Galatine, Galvacord, Gram, Halikar, Hirudo, Kama, Karyst, Kestrel, Kogake, Krohkur, Kronen, Lecta, Lesion, Magistar, Mire, Nami Solo, Ninkondi, Obex, Ohma, Orthos, Pulmonars, Redeemer, Ripkas, Sarpa, Scindo, Sibear, Tatsu, Tekko, Twin Basolk, Volnus, Carrier, Dethcube, Diriga, Shade, Wyrm, Corvas, Cyngas, Dual Decurion, Phaedra, Agkuza, Centaur, Kaszas, Onorix, Rathbone.

**Market, built, for credits** (18): Braton, Mk1-Braton, Mk1-Paris, Mk1-Strun, Quartakk, Strun, Aklato, Cestra, Lato, Lex, Mk1-Furis, Mk1-Kunai, Sicarus, Cadus, Mk1-Bo, Mk1-Furax, Skana, Tipedo.

**Clan dojo research** (100): Amprex, Arca Plasmor, Argonak, Attica, Battacor, Baza, Bubonico, Buzlok, Convectrix, Daikyu, Dera, Ferrox, Flux Rifle, Glaxion, Grinlok, Hema, Ignis, Javlok, Komorex, Lanka, Lenz, Mutalist Quanta, Ogris, Opticor, Paracyst, Phage, Quanta, Scourge, Supra, Sybaris, Synapse, Tenora, Torid, Veldt, Acrid, Akstiletto, Arca Scisco, Castanas, Catabolyst, Cyanex, Cycron, Dual Cestra, Dual Toxocyst, Embolist, Kohmak, Marelok, Nukor, Ocucor, Pox, Pyrana, Spectra, Staticor, Talons, Zakti, Ack & Brunt, Anku, Cassowar, Caustacyst, Cerata, Dark Split-Sword, Dorrclave, Dual Ichor, Dual Raza, Endura, Falcor, Gazal Machete, Ghoulsaw, Guandao, Gunsen, Jat Kittag, Jat Kusar, Kesheg, Kreska, Lacera, Masseter, Mios, Nami Skyla, Nikana, Okina, Prova, Pupacyst, Scoliac, Serro, Shaku, Silva & Aegis, Sydon, Tonbo, Twin Krohkur, Venato, Venka, Djinn, Helios, Amesha, Elytron, Itzal, Fluctus, Grattler, Larkspur, Velocitus, Knux.

**Hub vendor (standing or special currency)** (42): Afentis, AX-52, Cedo, EFV-5 Jupiter, Felarx, Nunchasa, Phenmor, Purgator 1, Simulor, Sporothrix, Trumna, Aegrit, Aksondol, EFV-8 Mars, Kompressa, Laetum, Sepulcrum, Zymos, Argo & Vel, Arum Spinosa, Azothane, Dual Viciss, Edun, Ekhein, Heliocor, Innodem, Keratinos, Machete, Praedos, Sampotes, Slaytra, Syam, Thalys, Oxylus, Cryotra, Helstrum, Tazicor, Vulcax, Cortege, Morgha, Bonewidow, Voidrig.

**Quest reward** (24): Nataruk, Shedu, Thornbak, Vinquibus, Grimoire, Broken Scepter, Broken War, Ether Daggers, Heat Sword, Korumm, Nepheri, Orvius, Paracesis, Rumblejack, Skiajati, Sun & Moon, Verdilac, War Prime, Xoris, Mote Amp, Sirocco, Taxon, Odonata, Plexus.

**Boss / assassination** (7): Stahlta, Vondar, Seer, Twin Gremlins, Twin Kohmak, Cronus, Stropha.

**Specific mission or bounty drop** (40): Acceltra, Aeolak, Alternox, Braton Vandal, Carmine Penta, Cinta, Enkaus, Evensong, Higasa, Ignis Wraith, Miter, Rauta, Reconifex, Steflos, Akarius, Athodai, Cantare, Epitaph, Lato Vandal, Riot-848, Sagek Prime, Scyotid, Spectra Vandal, Vesper 77, Amanata, Corufell, Dabormu, Furax Wraith, Galariak Prime, Harmony, Hespar, Pathocyst, Pride, Quassus, Rain & Shine, Spinnerex, Wrath, Nautilus, Arbucep, Mandonel.

**Enemy drop (Stalker, Zanuka, Grustrag, Ghouls, Eximus, etc.)** (19): Ambassador, Boar, Dread, Gorgon, Perigale, Quellor, Brakk, Despair, Detron, Onos, Stubba, Hate, Korrudo, Pennant, Ruvox, Sarofang, Tak & Lug, Tonkkatt, War.

**Faction syndicate offering** (18): Rakta Cernos, Sancti Tigris, Secura Penta, Synoid Simulor, Telos Boltor, Vaykor Hek, Rakta Ballistica, Sancti Castanas, Secura Dual Cestra, Synoid Gammacor, Telos Akbolto, Vaykor Marelok, Rakta Dark Dagger, Sancti Magistar, Secura Lecta, Synoid Heliocor, Telos Boltace, Vaykor Sydon.

**Kuva Lich / Sister / Coda** (51): Coda Bassocyst, Coda Bubonico, Coda Hema, Coda Sporothrix, Coda Synapse, Kuva Bramma, Kuva Chakkhurr, Kuva Drakgoon, Kuva Hek, Kuva Hind, Kuva Karak, Kuva Kohm, Kuva Ogris, Kuva Quartakk, Kuva Sobek, Kuva Tonkor, Kuva Zarr, Tenet Arca Plasmor, Tenet Envoy, Tenet Ferrox, Tenet Flux Rifle, Tenet Glaxion, Tenet Quanta, Tenet Tetra, Coda Catabolyst, Coda Pox, Coda Tysis, Dual Coda Torxica, Kuva Brakk, Kuva Kraken, Kuva Nukor, Kuva Seer, Kuva Twin Stubbas, Tenet Cycron, Tenet Detron, Tenet Diplos, Tenet Plinx, Tenet Spirex, Coda Caustacyst, Coda Hirudo, Coda Mire, Coda Motovore, Coda Pathocyst, Kuva Ghoulsaw, Kuva Shildeg, Tenet Agendus, Tenet Exec, Tenet Grigori, Tenet Livia, Kuva Ayanga, Kuva Grattler.

**Modular parts (vendor, gild)** (34): Catchmoon, Gaze, Rattleguts, Sporelacer, Tombfinger, Vermisplicer, Balla, Cyath, Dehtat, Dokrahm, Kronsh, Mewan, Ooltha, Rabvee, Sepfahn, Cantic Prism, Granmu Prism, Klamora Prism, Lega Prism, Rahn Prism, Raplak Prism, Shwaak Prism, Lambeo Moa, Nychus Moa, Oloro Moa, Para Moa, Bhaira Hound, Dorma Hound, Hec Hound, Bad Baby, Feverspine, Flatbelly, Needlenose, Runway.

**Pets (incubator / revivification)** (15): Adarza Kavat, Chesa Kubrow, Crescent Vulpaphyla, Helminth Charger, Huras Kubrow, Medjay Predasite, Panzer Vulpaphyla, Pharaoh Predasite, Raksa Kubrow, Sahasa Kubrow, Sly Vulpaphyla, Smeeta Kavat, Sunika Kubrow, Vasca Kavat, Vizier Predasite.

**Comes with another item** (26): Laika, Venari, Venari Prime, Akaten, Artax, Batoten, Burst Laser, Burst Laser Prime, Deconstructor, Deconstructor Prime, Deth Machine Rifle, Deth Machine Rifle Prime, Lacerten, Laser Rifle, Multron, Prime Laser Rifle, Prisma Burst Laser, Stinger, Sweeper, Sweeper Prime, Verglas, Verglas Prime, Vulklok, Imperator, Mausolon, Veritux.

Modular notes (I08): Kitgun parts from Rude Zuud or Father; Zaw at Hok (Cetus); Amp from Onkko or Little Duck; MOA from Legs; Hound models from Sisters of Parvos (Hec gives Akaten, Dorma Batoten, Bhaira Lacerten); Predasite/Vulpaphyla mutagens from Son. Kitguns, Zaws, Amps, MOAs, Predasites and Vulpaphylas must be gilded and levelled again to count (I02). Hound and K-Drive sourcing is only lightly checked.

## Ingredient chains: build the second before selling the first (I09)

The ingredient is consumed. Level it to 30 first, and build or buy a second copy if you want to keep it.

| Ingredient | Needed for (copies) |
|---|---|
| Akbolto | Akjagara |
| Akstiletto | Aksomati, Sarpa |
| Amphis | Sydon |
| Ankyros | Ripkas, Tekko |
| Atomos | Twin Basolk |
| Bo | Cadus, Tipedo |
| Bolto | Akbolto x2, Hystrix |
| Boltor | Boltace |
| Broken War | War |
| Bronco Prime | Akbronco Prime x2 |
| Bronco | Akbronco x2 |
| Cernos | Mutalist Cernos |
| Cestra | Dual Cestra x2 |
| Drakgoon | Zarr |
| Dual Cleavers | Ripkas |
| Dual Kamas | Dual Raza |
| Dual Skana | Akjagara, Dark Split-Sword, Redeemer |
| Dual Zoren | Twin Basolk |
| Furax | Knux |
| Furis | Afuris x2 |
| Galatine | Paracesis |
| Gammacor | Heliocor |
| Grakata | Twin Grakatas x2 |
| Hikou | Panthera |
| Kama | Dual Kamas x2 |
| Kogake | Hirudo |
| Kohmak | Twin Kohmak x2 |
| Kraken | Kulstar |
| Krohkur | Twin Krohkur x2 |
| Kronen | Boltace |
| Kunai | Tipedo |
| Lato | Bolto |
| Latron | Tiberon |
| Lex Prime | Aklex Prime x2 |
| Lex | Aklex x2 |
| Magistar | Sibear |
| Magnus Prime | Akmagnus Prime x2 |
| Magnus | Akmagnus x2 |
| Miter | Panthera |
| Mutalist Cernos | Proboscis Cernos |
| Ninkondi | Shaku |
| Tipedo | Lesion |
| Vasto Prime | Akvasto Prime x2 |
| Vasto | Akvasto x2, Redeemer |
| Viper | Hystrix, Twin Vipers x2 |

Long chains: Lato > Bolto > Akbolto > Akjagara; Cernos > Mutalist Cernos > Proboscis Cernos; Kunai and Bo > Tipedo > Lesion; Kama > Dual Kamas > Dual Raza.

## Clan research

107 Mastery items depend on the dojo. An active clan that has finished research means you only replicate blueprints and pay the build cost.

| Lab or room | Mastery items |
|---|---:|
| Tenno Lab | 41 |
| Dagath's Hollow | 2 |
| Bash Lab | 2 |
| Energy Lab | 26 |
| Chem Lab | 17 |
| Bio Lab | 19 |

Total to research **everything** (all labs, decorations-independent projects) in a Ghost-tier clan, as listed by the Research page (I10). The page itself warns the figures need recalculation; larger tiers multiply them. This is a clan's bill, not the player's.

Credits 2,144,200; Nano Spores 331,500; Ferrite 303,383; Salvage 293,871; Alloy Plate 190,165; Polymer Bundle 176,086; Rubedo 92,854; Plastids 72,175; Circuits 42,104; Cryotic 41,600; Oxium 20,135; Titanium 7,000; Carbides 7,350; Mutagen Sample 6,190; Detonite Ampule 6,145; Fieldron Sample 4,416; Cubic Diodes 3,500; Antiserum Injector Fragment 600; Kuva 400; Isos 300; Asterite 200; Gallos Rods 200; Neurodes 155; Gallium 95; Morphics 80; Control Module 68; Tellurium 40 (other rare items under 20 each).

## Open

- No item page was checked against the in-game Market; "Market blueprint" rests on the wiki.
- Hound and K-Drive acquisition details; Haalvu tradeability.
- The current Prime Resurgence set and Baro stock must be read in game.
- Whether Market-blueprint weapons with other weapons as ingredients are all still sold as listed.

## Checked by the main session

- `acquisition.json` holds two lists: `items` (828, all categorised) and `chains` (53 ingredient links). Read `items` only when counting.
- Ten items have a category but no source sentence in the JSON: the seven invasion rewards, Zylok, Vastilok and Vericres. Their route is in the category lists above.
- Highest rank: all 3,262,138 Mastery minus the Founder items (12,000) leaves 3,250,138 before Haalvu. Legendary Rank 6 needs 3,135,000, so it is reachable only with most rotating items. Without the limited items the total is 2,836,138, just under Legendary Rank 4 (2,840,000).
- The Resurgence list is dated 26 November 2026. Steam news announces a New Year event from 22 December, so read the current list before publishing.
