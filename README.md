# Kaltfront

Frühe Entwicklungsversion (Prototyp 0.13) eines isometrischen Echtzeitstrategiespiels.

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

## Neu in 0.13

Mehrspieler-Lobby für bis zu 8 Plätze (offen, geschlossen, Mensch, KI mit Schwierigkeit), freie Fraktion (auch Zufall), eindeutige Spielerfarbe, Teams wie in AoE, Bereit-Knopf und Lobby-Chat. In der Discord-Activity landen alle in derselben Runde automatisch im selben Raum.
