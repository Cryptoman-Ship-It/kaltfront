# Kaltfront

Frühe Entwicklungsversion (Prototyp 0.16.0-dev10, keine Release-Version) / Early development build (prototype 0.16.0-dev10, not a release) eines isometrischen Echtzeitstrategiespiels.

Das Spiel befindet sich noch in der frühen Entwicklung. Feedback und Ideen sind willkommen: [x.com/sneklover23](https://x.com/sneklover23)

Diese Seite hostet den aktuellen Prototyp über GitHub Pages und kann als kostenlose Discord-Activity eingebunden werden.

## Mehrspieler in der Discord-Activity

Discord erlaubt in Activities keine Direktverbindungen (WebRTC). Kaltfront nutzt dort einen öffentlichen Relais-Server über WebSocket. Dafür braucht die App im Discord Developer Portal (Activities → URL Mappings) diese Einträge:

| PREFIX | TARGET |
| --- | --- |
| `/` | `cryptoman-ship-it.github.io/kaltfront` (schon vorhanden) |
| `/mqtt-tbmq` | `demo.tbmq.io` |
| `/mqtt-eclipse` | `mqtt.eclipseprojects.io` |
| `/peerjs` | `0.peerjs.com` |

## New in 0.16.0-dev32
- Base look detail pass: panel seams, bevels, vents, pistons, small greebles and subtle ambient occlusion on Resistance infantry, vehicles, turrets and buildings, and on Machines units.
- Clearer Resistance infantry silhouettes: Builder with tool backpack, EMP Grenadier with a thick launcher and grenade belt, Hacker with antenna and hood.
- Calmer Plasma Trooper: less cyan neon shimmer, cleaner glow on the new detail.
- Dark look, Spider Walker, Long-Range Platform and Construction Yard art unchanged. Render-only, network version stays 20.

## New in 0.16.0-dev31
- Battle effects: muzzle flash at the exact Blender muzzle points (multi-barrel units), multi-stage explosions scaled by size, hit flash and impact sparks, bigger sparks and debris on heavy hits, damage smoke, dust and track marks, tracers.
- Subtle neon glow on projectiles, beams, explosions and neon lights.
- New option Effects: Low / Medium / High (default Medium). Render-only, network version stays 20.
- Still pending: Machines early-game balance.

## New in 0.16.0-dev30
- Start-slot fix: Resistance Scrap Depots now dock on the side closest to the crystallite, so both start positions earn the same.
- Machines economy: Drill Extractor 33 crystallite per second, 48 with Deep Drill Heads.
- Balance: Spider Walker cost 1000 and 25 % less laser damage against vehicles; Enslaved Human HP 125; IFV cost 1100; Resistance Fighter HP 130; Hunter plasma damage 40; Combat Pickup cost 420. The Resistance AI builds a more mixed army.
- Known issue: the Machines are weaker in the early game and on some maps (follow-up in dev31). Network version 20.

## New in 0.16.0-dev29
- Far less gore: dismemberment only on heavy kills by explosives or big guns, and only rarely. Instead, infantry deaths now match the weapon: bullet (kneel, topple), blast (thrown through the air), burning, crushed (only by a Moloch or a Bulwark), robot (short circuit, scrap explosion) and acid (dissolves into a puddle).
- New Machines research Acid Blades in the Robot Hall: Reaper hits add acid damage over time.
- Hacker remote bomb: taken-over endoskeletons and vehicles can Detonate (key B). Instant, strong, damage and radius grow with the unit size.
- Network version 19. No existing unit values changed.

## New in 0.16.0-dev28
- Half fog of war like StarCraft 2: the whole map is visible from the start, and everything outside the sight of your units and buildings is dimmed. Enemy units only show inside your sight.
- Enemy buildings you have seen stay as a grey "last known" picture until you look there again. The minimap follows the same rules.
- The computer opponent now plays by the same rules: it only knows what it sees plus buildings it has seen before, and its attack waves search for you when it knows no target.
- No unit stats, costs or balance values changed.

## New in 0.16.0-dev27
- Gore (owner decision: "very hard"): humans bleed. Hits spray blood, kills leave blood pools, splatters and flying body parts that land and stay on the ground. Corpses stay about 90-120 seconds, blood about 110-150 seconds.
- Robots and Machines do not bleed: hits throw sparks, kills leave sparks, dark oil with a rainbow sheen, oil pools and metal parts. The Chameleon leaves both blood and oil. Vehicles and buildings throw some scrap.
- New option "Gore (blood & dismemberment)" in the main-menu options and the in-game Esc menu, on by default. Off shows only the old mild effects.
- Drawing only: the game state, saves and network play are unchanged. No unit stats, costs or balance values changed.

## New in 0.16.0-dev26
- Phase 4, systems part 2 (no stats, costs, build times or balance values changed): veteran rank badges now also show in the multi-selection panel, with the rank name in your language.
- Fog of war is a skirmish / lobby option and is on by default. Hidden enemies are not drawn, and the game state stays the same for every player.
- New "Load Game" entry in the main menu for skirmish saves. The game menu is now also translated into Italian and French.
- Performance checked with about 200 units fighting.

## New in 0.16.0-dev25
- New selection portraits for the Fighter (Resistance) and the Hunter (Machines), rendered from the current 3D models.
- Phase 4, AI part 1: the skirmish AI scouts early, sends small raid squads against harvesters and expansions, garrisons neutral buildings, and every play style builds walls and defences. Only behaviour changed; no stats, costs, build times or balance changed.
- New "Extreme" checkbox next to the AI play style in the lobby: it exaggerates the chosen play style (Balanced stays Balanced, no bonus).
- Fix: three HUD messages (finished building, installed tank upgrade, finished deploy) had a hard-coded German ending and now follow the game language.

## New in 0.16.0-dev24
- Hand-built maps: Ash Field, River, Ruins, Crater, Passes, Forest and River Cross each have their own hand-made layout for 2, 4, 6 and 8 players (3, 5 and 7 use the next larger layout). Only map layouts changed; no stats, costs, build times, footprints or rules changed.
- City maps: City Crossing gains 4/6/8-player layouts, City Districts and City Quarters gain 6/8.
- Zufallskarte stays procedural and uses the CRYST20 crystallite layout (verified for 2-8 players).
- All layouts are symmetric, every start has one main and one natural field, and all starts and fields are reachable on the ground.

## New in 0.16.0-dev23
- Fixes batch; no stats, costs, build times or footprints changed.
- Resistance Construction Titan now has a walk cycle (Base and Dark style).
- Build-bar icons regenerated for Machines buildings and the Hideout (Base style showed old models); Resistance Dark icons restored.
- 8-player lobbies: start ring exactly point symmetric, crystallite layout verified for 5-8 players on all maps; River Cross 3-player reachability verified.

## New in 0.16.0-dev22
- Visual only (3D art mode, Base and Dark style); no stats, costs, build times or footprints changed.
- Machines: Geo Siphon is a slowly pulsing heart on a taproot; Drill Extractor has root claws gripping the crystallite; Spider Tank has 8 legs and a walk cycle; Long-Range Platform has a walk cycle.
- Resistance: construction sites show a scaffold and the builder crew works in place with welding sparks; the building fills in with progress.
- New main menu background art.

## New in 0.16.0-dev21
- Machines design pass: no base plates any more; large buildings stand on root feet, small towers and walls in a flush ground collar (thin team-colour seams). Machine Works and Colossus Forge rebuilt, most Machines buildings reworked, three units touched up.
- Conversion Hall and Hideout are 3x3 now (models +50 %, stats unchanged).
- Crystallite grows out of the ground as 3D crystal clusters (no flat patch); rich crystallite is amber with glowing tips and occasional spires; crystals shrink as a field is mined. Field layout and economy unchanged.

## New in 0.16.0-dev20
- Neutral buildings (Housing Block, Abandoned Factory, Supply Depot, Repair Workshop, Comms Tower, plus Factory Hall and Water Tower) can be garrisoned. A garrison only holds a building and blocks its capture; the Construction Titan / Assimilator converts it by type (Housing Block to barracks, Abandoned Factory to vehicle factory, Supply Depot, Comms Tower and Repair Workshop keep their roles) and the converted building keeps a garrison with half of the slots (units that do not fit step out).
- Crystallite is spread over the maps: per start one main field and one natural expansion, everything else is contested (procedural maps and City Quarters). Same field count. River Cross bridges fixed.

## New in 0.16.0-dev19
- Clear building classes: special buildings are only the Secret Technology Lab and the Crystallite Refinery (Chameleon / Hacker); neutral buildings (Repair Workshop, Housing Block, Abandoned Factory, Supply Depot, Comms Tower) go to the Assimilator / Construction Titan. All tooltips name the class.
- Procedural maps: special buildings scale with the player count (2 players 1 lab + 2 refineries, 4 players 2 labs + 4 refineries) and there are more neutral buildings. Crystallite layout unchanged.

## New in 0.16.0-dev18
- New map type City with three hand-built, exactly symmetric maps: City Crossing (1v1), City Districts (2v2) and City Quarters (4 players, free-for-all or 2v2). Road networks, ruined blocks of all sizes, a main field and a natural expansion per start, richer contested crystallite toward the middle, and a few special buildings at contested spots. Existing maps unchanged.

## New in 0.16.0-dev17
- Look pass (3D art mode, purely visual): ash-map ground darker and colder, forest trees and rocks slightly brighter; Machines conduits glow only while their owner has power (unpowered conduits stay, dark) and also run over long distances (up to 24 tiles) to join separate building clusters.

## New in 0.16.0-dev16
- Phase 3 batch 4 (3D art mode, purely visual): death effects per type (infantry blood droplets and a fading pool; robots spark, smoke and a small explosion; vehicles extra sparks and a scorch crater), building damage stages (smoke and sparks at 50 % health or lower, fire at 25 % or lower), scorch craters under destroyed vehicles and buildings, fading track marks behind tracked vehicles.

## New in 0.16.0-dev15
- Phase 3 batch 3: dark 3D ground (ash / forest textures, crater and rubble decals, asphalt roads with dashed centre line, dark water with shore, continued ground and softer rings outside the map); Resistance building life (roof fans while producing, amber warning lamp at the vehicle exit while the door is open, generator smoke while powered); flat root-like Machines ground conduits between Machines buildings (purely visual).

## New in 0.16.0-dev14
- True-3D neutral buildings of the ruined city (15 types + 7 capturable special buildings) with standing, damaged and rubble states; destroyed ruins leave their rubble.
- Captured special buildings show the owner colour; Fortified Barracks and Assimilation Nodes have 3D variants for every convertible building; garrisoned ruins light their windows.
- Generic map wreck in 3D, burn glow and smoke on fresh wrecks. Depot and Factory Hall now have their own model.

## New in 0.16.0-dev13
- Phase 3 batch 1: true-3D map props (street lamps, car/bus wrecks, rail wagons, fire barrels, rubble, trees, rocks), also at the map edge.
- Cross-play fix: itch.io players can join Pages/Discord lobbies again.

## New in 0.16.0-dev12
- Dark, scalable in-game UI (Phase 2 step 3): info panels, tooltips, in-game menu, options and lobby screens in the dark style; scaling for 1280×720 up to 2560×1440; sharper minimap on HiDPI screens. Base/Dark stays selectable in Options.

## New in 0.16.0-dev11.1
- Third free public MQTT relay (HiveMQ public broker) for the public lobby list and relayed game traffic (Discord keeps its two proxied relays).
- Restart in the in-game menu asks for confirmation.

## New in 0.16.0-dev11
- **Multiplayer menu:** Create Lobby (Private or Public) or Browse Lobbies – public lobbies are listed for everyone (Pages, Discord and itch builds share one list) and joined with one click.
- **In-game menu (ESC):** Resume, Options (volume, scroll speed, language, UI style, fullscreen), Save/Load (3 slots, single player), Restart, Surrender (multiplayer), Controls, Help, Quit to Main Menu.
- Network version 18 (multiplayer needs everyone on this build).

## New in 0.16.0-dev10
- Resistance units and Bulwark remodelled (3D look), Mobile Construction Yard colours and crane fixed.
- Research "Salvaged Machine Weapons" (was Captured Laser Cannons, cost 4000) also fits every Bulwark with the Gauss cannon; Moloch wrecks no longer drop a Gauss part.
- Network version 17 (not compatible with earlier builds). The 3D sprite sheets live in `assets/3d/`.

## New in 0.15.4
- Armed Construction Yard only keeps the +50 % speed (0.55 → 0.825). The unarmed Mobile Construction Yard is back at speed 1.0 (cost 2250 and radius 16.25 stay).
- Wall + Camera removed. Wall upgrades are flamer (F) and laser (L). Vision / stealth detection: Sensor Mast (7 tiles; already in 0.15), plus PRIMUS, the flamer wall, and Mara's True Sight research.
- Network version 13 (not compatible with 0.15.3).

## New in 0.15.3
- True Sight: PRIMUS (7 tiles, innate) and the Machines' flamer wall (6 tiles) reveal cloaked and disguised units; Mara gains it via the new "True Sight" research (Radar, 1000).
- Enslaved Humans are now real anti-air: 6.6 damage per shot against air (was 3.6).
- Moloch speed 1.0 → 1.15; both mobile construction yards −750 cost and +25 % build radius; armed yard +50 % speed; Machine core 3000 → 2500.
- Network version 12 (not compatible with 0.15.2).

## New in 0.15.2
- Bulwark Anchor Fire: direct damage 220 → 176 (−20%), area damage 220 → 110 (−50%), same 1.4-tile radius.
- Crystallite fields grow back ~30% faster (regrowth pass every 46 steps instead of 60).

## New in 0.15.1
- "Produced at" line in unit tooltips, collector hints on Scrap Depot / Smelting Core / Drill Extractor.
- AI builds Geo Siphons / Trading Posts, buys Grenade Launchers and uses the new research when it pays off; AI drills sit centred in crystal fields.
- Neutral buildings (incl. Supply Depot) always find a spot on every map and player count.
- Rebalanced weapon/explosion sound levels, louder warning sounds.
- Italian and French translations for all 0.15 texts.

## New in 0.15
- Concept-art portraits for every building in the build bar; symbol buttons for the sidebar tabs and commands.
- New crystal layout with mixed rainbow crystal fields, fair start positions, maps that grow with player count.
- Capturable neutral buildings in several sizes (Housing Block, Abandoned Factory, Supply Depot, Comms Tower); special buildings are captured by Chameleon/Hacker.
- Passive economy building per faction (Geo Siphon / Trading Post), new research, Grenade Launcher upgrade, watchtower stealth detection, credit/unit transfer to allies.
- Balance: Machine Artillery and Bulwark nerfed, cheaper Scavenger and Drill Extractor. Shift+A waypoint fix, amber warning colour.

## Neu in 0.14.2-dev
- In-game unit models restyled to match the production-bar portraits (palette, silhouette, key details). Gameplay, hitboxes, and data are unchanged.
- Production-bar unit portraits from 0.14.1-dev are included.

- Komplett überarbeitete KI: vier Persönlichkeiten (Verteidiger, Aggressor, Expander, Ausgewogen; Zufall als Standard, in der Lobby wählbar), deutlich verschiedene Schwierigkeiten, Basisplanung, Expansionen, Verteidigung mit Heimgruppe, große Angriffswellen mit Rückzug, Tech- und Superwaffen-Einsatz – ohne Cheats.
- Neutrale, einnehmbare Gebäude (Techlabor, Raffinerie, Werkstatt).
- Mauern und Tore, Bunker und Wachturm, neu gestalteter Minigun-Turm.
- Eine Lufteinheit je Fraktion plus Flugabwehr.
- Neue 4–8-Spieler-Karte „Flusskreuz“ mit zerstörbaren und wiederaufbaubaren Brücken, Zufallskarten per Seed.
- Umschalt+Klick gibt 5 Einheiten in Auftrag, Schraubenschlüssel über reparierenden Gebäuden.
- Neue Cursor, senkrechte Energieleisten, Warnmeldungen (Leertaste springt hin), Minimap-Pings (Alt+Klick), neues Soundpaket, Endstatistik mit Zeitverlaufsgrafik.
- Plasmaschütze kostet jetzt 450.
- Minigun-Turm trifft jetzt auch Flieger (45 % des Flak-Werts); die Flak-Stellung bleibt der Spezialist (mehr Schaden, mehr Reichweite, halber Preis). Die KI rechnet Miniguns als Flugabwehr mit.
- Produktionsgebäude haben echte Tore im Modell (Rolltor, Schiebetor, Hangarklappe, Rampe, Iris, Rippentor, Kiefer je Gebäude und Fraktion): Das Tor öffnet sich bei jeder Fertigstellung, die Einheit fährt aus dem Innenraum heraus, danach schließt es.
- Alle Gebäude überarbeitet: Fenster, Rohre, Lichter, Rauch, Abnutzung, drehende Lüfter, Antennen und Schüsseln (auf kleiner Zoomstufe ausgeblendet).
- Freiere Bewegung innerhalb der Felder: weniger Einrasten auf Feldmitten, engere Durchfahrt durch Lücken, glattere Wege (weiterhin deterministisch für Mehrspieler).

## Neu in 0.13

Mehrspieler-Lobby für bis zu 8 Plätze (offen, geschlossen, Mensch, KI mit Schwierigkeit), freie Fraktion (auch Zufall), eindeutige Spielerfarbe, Teams wie in AoE, Bereit-Knopf und Lobby-Chat. In der Discord-Activity landen alle in derselben Runde automatisch im selben Raum.
