# Kaltfront

Frühe Entwicklungsversion (Prototyp 0.14.1-dev, keine Release-Version) eines isometrischen Echtzeitstrategiespiels.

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

## Neu in 0.14.1-dev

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
