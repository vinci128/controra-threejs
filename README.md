# Controra

Gioco d'azione 3D in stile soulslike ambientato in una Puglia oscura: Peschici con la baia, le scalinate e il castello sulla rupe, uliveti secchi, trulli, una cattedrale romanica senza tetto e una scogliera col trabucco, sotto un sole eclissato.

Il combattimento ruota attorno alla parata perfetta: recupero della vita in guardia, barra di stordimento, colpi fatali, Arti dell'arma e filo della lama da affilare.

Le app sono nella pagina delle [release](https://github.com/vinci128/controra/releases/latest).

## App per Linux

L'app è un AppImage: funziona offline, a schermo intero, con mouse e tastiera o gamepad.

```sh
chmod +x Controra-1.1.0-x86_64.AppImage
./Controra-1.1.0-x86_64.AppImage
```

`F11` o `Alt+Invio` passa da schermo intero a finestra, `--finestra` la apre già in finestra.

## App per Windows

`Controra-1.1.0-windows-x64.exe` è portabile: si avvia con un doppio clic, senza installazione. Non è firmato, quindi al primo avvio SmartScreen può avvisare: scegli "Ulteriori informazioni" e poi "Esegui comunque".

## Compilare le app

Serve Node.js:

```sh
npm install
npm start        # prova senza creare il pacchetto
npm run build    # crea in dist/ l'AppImage e l'exe per Windows
                 # oppure solo uno: build:linux, build:win
```

## Nel browser

Apri `index.html`, oppure servi la cartella con `python3 -m http.server 8000` e vai su <http://localhost:8000>. Non serve una connessione. Su telefono compaiono i comandi touch e la grafica è più leggera.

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

Tasti e pulsanti si cambiano in Comandi. Con un pad PlayStation i nomi si adattano da soli.

## File

- `index.html`: pagina, interfaccia e stili
- `opzioni.js`: opzioni salvate e tasti predefiniti
- `world.js`: cielo, mare, livello, collisioni
- `peschici.js`: Peschici, con rilievo, percorso, case, castello e trabucco
- `actors.js`: modelli, pose, attacchi, armi, nemici
- `dettagli.js`: superfici, erba, lanterne, bucato, rondini, ombre
- `post.js`: occlusione ambientale, raggi, alone, colore, antialias
- `menu.js`: opzioni, cambio tasti, navigazione con gamepad
- `game.js`: regole di combattimento, IA, audio, comandi, salvataggi
- `desktop/`: finestra dell'app e icona
- `prove/avvio.mjs`: prova d'avvio dell'app, usata da GitHub Actions
- `vendor/`: Three.js r188 (si rigenera con `node strumenti/three.mjs`) e font

I progressi sono salvati nel `localStorage`; nelle app stanno in `~/.config/Controra` (Linux) o `%APPDATA%\Controra` (Windows).

## Luoghi

Peschici è ricomposta per il gioco a partire da foto di Wikimedia Commons, usate solo come riferimento. Distanze e posizioni sono accorciate. Il cunicolo riprende le voci su un passaggio segreto dell'[abbazia di Kàlena](https://www.italyformovies.com/location/detail/17467/abbey-of-calena) e sulla figlia del Barbarossa sepolta con un tesoro; la Dama e il collegamento con l'uliveto sono invenzioni.

## Musica

I temi rielaborano musiche del tarantismo pugliese stampate da Athanasius Kircher in *Magnes sive De arte magnetica* (Roma, 1641), di pubblico dominio: l'*Antidotum Tarantulae* e la tarantella *Primus modus*. Le note sono state lette dalle [intavolature di Arto Wikla](https://cs.helsinki.fi/u/wikla/mus/Tarantella). Terzine e "botta" del tamburello e il tremolo acuto seguono la descrizione delle pizziche salentine in Maurizio Agamennone, [*Musiche tradizionali del Salento*](https://flore.unifi.it/bitstream/2158/692726/1/Aga%2c%20Musiche%20tradizionali%20del%20Salento.pdf). Arrangiamento e suoni sono generati dal gioco, senza registrazioni.

## Licenza

Copyright (C) 2026 Vincenzo Afferrante

Controra è software libero, distribuito secondo i termini della [GNU General Public License versione 3](LICENSE) (GPL-3.0). È fornito senza alcuna garanzia.

In `vendor/` ci sono Three.js (MIT) e i font Alegreya Sans e Grenze Gotisch (SIL OFL 1.1), con le rispettive licenze.
