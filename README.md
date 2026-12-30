# Controra

Gioco d'azione 3D in stile soulslike ambientato in una Puglia oscura: uliveti secchi, trulli, una cattedrale romanica senza tetto e una scogliera col trabucco, sotto un sole eclissato.

Il combattimento ruota attorno alla parata perfetta: recupero della vita in guardia, barra di stordimento, colpi fatali, Arti dell'arma e filo della lama da affilare.

## Avvio

Non c'è nulla da compilare. Apri `index.html` nel browser, oppure servi la cartella:

```sh
python3 -m http.server 8000
```

e vai su <http://localhost:8000>. Serve una connessione: Three.js r128 e i font arrivano da CDN.

## Comandi

| Azione | Tastiera e mouse | Gamepad |
| --- | --- | --- |
| Muoviti | WASD | Levetta sinistra |
| Colpo | Clic sinistro | RB |
| Forte (tieni per caricare) | Clic destro | RT |
| Guardia / parata perfetta | Maiusc | LB |
| Schiva (tieni per correre) | Spazio | B |
| Arte | F | Y |
| Olio (cura) | R | X |
| Affila | G | Su |
| Mira | Q | R3 |
| Interagisci | E | A |
| Pausa | Esc | Start |

Su telefono compaiono levetta e pulsanti touch.

## File

- `index.html`: pagina, interfaccia e stili
- `world.js`: cielo, mare, livello, collisioni
- `actors.js`: modelli, pose, attacchi, armi, nemici
- `game.js`: regole di combattimento, IA, audio, comandi, salvataggi

I progressi sono salvati nel `localStorage` del browser.

## Licenza

Copyright (C) 2026 Vincenzo Afferrante

Controra è software libero, distribuito secondo i termini della [GNU General Public License versione 3](LICENSE) (GPL-3.0). È fornito senza alcuna garanzia.

Three.js, caricato da CDN, ha licenza MIT.
