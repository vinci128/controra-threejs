# Controra (versione Three.js, archiviata)

> Questo progetto è concluso. Controra continua, rifatto in Godot, in [vinci128/controra](https://github.com/vinci128/controra).
> Qui restano il codice della versione Three.js e le app dalla 1.0.0 alla 1.1.2. La 1.3.0 è nel codice ma non è mai uscita come app.

Gioco d'azione 3D in stile soulslike ambientato in una Puglia oscura, sotto un sole eclissato: un viaggio dal Gargano al Salento, da Peschici e il suo castello a Vieste e al Pizzomunno, agli uliveti secchi, ai trulli, a una cattedrale senza tetto, fino a Otranto e a Leuca, dove finisce la terra.

Il combattimento ruota attorno alla parata perfetta: recupero della vita in guardia, barra di stordimento, colpi fatali, Arti dell'arma e filo della lama da affilare.

Le app sono nella pagina delle [release](https://github.com/vinci128/controra-threejs/releases/latest).

## App per Linux

L'app è un AppImage: funziona offline, a schermo intero, con mouse e tastiera o gamepad.

```sh
chmod +x Controra-1.3.0-x86_64.AppImage
./Controra-1.3.0-x86_64.AppImage
```

`F11` o `Alt+Invio` passa da schermo intero a finestra, `--finestra` la apre già in finestra.

## App per Windows

`Controra-1.3.0-windows-x64.exe` è portabile: si avvia con un doppio clic, senza installazione. Non è firmato, quindi al primo avvio SmartScreen può avvisare: scegli "Ulteriori informazioni" e poi "Esegui comunque".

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
| Usa oggetto | C | Giù |
| Cambia oggetto | X | Croce sinistra |
| Mira | Q | R3 |
| Cambia bersaglio | Rotella, scatto del mouse o Tab | Levetta destra o croce destra |
| Interagisci | E | A |
| Zaino e taccuino | T o I | View |
| Pausa | Esc | Start |

Tasti e pulsanti si cambiano in Comandi. Con un pad PlayStation i nomi si adattano da soli.

## File

- `index.html`: pagina, interfaccia e stili
- `opzioni.js`: opzioni salvate e tasti predefiniti
- `world.js`: cielo, mare, livello, collisioni
- `peschici.js`: Peschici, con rilievo, percorso, case, castello e trabucco
- `segrete.js`: segrete del castello, galleria della cavalcata e cripta
- `salento.js`: Otranto, la cattedrale col mosaico, la costa e Leuca
- `vieste.js`: Vieste, dal porto alla spiaggia del Pizzomunno
- `actors.js`: modelli, pose, attacchi, armi, nemici
- `mosse.js`: mosse dei nemici, scelta delle mosse, cerchi e anelli a terra
- `dettagli.js`: superfici, erba, lanterne, bucato, rondini, ombre
- `post.js`: occlusione ambientale, raggi, alone, colore, antialias
- `menu.js`: opzioni, cambio tasti, navigazione con gamepad
- `doppioni.js`: scarta i comandi doppi quando il controller arriva anche come tastiera o mouse
- `reliquie.js`: oggetti chiave, con storia ed effetti
- `taccuino.js`: pagine sui luoghi e sulle leggende
- `intro.js`: la trama raccontata all'inizio
- `gente.js`: personaggi e dialoghi, oggetti d'uso, scene tra i luoghi, viaggio tra le focare
- `game.js`: regole di combattimento, IA, audio, comandi, salvataggi
- `desktop/`: finestra dell'app e icona
- `prove/avvio.mjs`: prova d'avvio dell'app, usata da GitHub Actions
- `vendor/`: Three.js r188 (si rigenera con `node strumenti/three.mjs`) e font

I progressi sono salvati nel `localStorage`; nelle app stanno in `~/.config/Controra` (Linux) o `%APPDATA%\Controra` (Windows).

## Luoghi

Peschici è ricomposta per il gioco a partire da fotografie, usate solo come riferimento. Distanze e posizioni sono accorciate, l'ordine dei luoghi segue la mappa di © OpenStreetMap: dal porto si sale per le scalette di Via Marina, poi chiesa del Purgatorio, Largo Chiesa Madre e Torre del Ponte da una parte, Via Castello e Recinto Baronale dall'altra. Dove sbucano le scalette è semplificato.

- **Sant'Elia**: facciata grezza con due rosoni e campanile rimasto incompiuto ([peschici.com](https://www.peschici.com/peschici-centro-storico/peschici-storia-e-monumenti-chiese/)). La leggenda delle cavallette è raccontata da [turismopeschici.it](https://www.turismopeschici.it/peschici-3/) e [StatoQuotidiano](https://www.statoquotidiano.it/18/07/2010/le-origini-arcaiche-del-culto-di-santelia-a-peschici/31917/).
- **Castello**: palazzo sullo sperone, Rocca Imperiale, Recinto Baronale con l'epigrafe del 1735, resto di torre semicircolare e granaio ipogeo ([Puglia Planet](https://www.pugliaplanet.com/2025/05/22/fortezza-di-puglia-il-castello-di-peschici/)). Granaio, cannoniere e prigioni nei sotterranei sono ricordati da [turismopeschici.it](https://www.turismopeschici.it/peschici-3/). La disposizione del cortile e delle segrete è immaginata.
- **Kàlena**: Federico Barbarossa, in cammino verso la Grotta dell'Angelo, avrebbe sepolto nella cripta la figlia prediletta con un vitello d'oro per cuscino; da un'acquasantiera si sentirebbe la risacca (Teresa Maria Rauzino su [Meraviglia Italiana](https://www.meravigliaitaliana.it/meraviglie/abbazia-di-kalena/)). Nel passaggio verso il mare galopperebbe una cavalcata di demoni ([peschicidoc.it](https://www.peschicidoc.it/chiese/)). Altre versioni parlano dell'ammiraglio ottomano Barbarossa.

- **Vieste**: cattedrale romanica, castello svevo sopra la spiaggia, punta San Francesco, faro sull'isolotto di Santa Eufemia, e la Chianca Amara, che ricorda gli abitanti uccisi nel 1554 ([Wikivoyage](https://it.wikivoyage.org/wiki/Vieste), [italia.it](https://www.italia.it/it/puglia/vieste), [Telepass](https://moveo.telepass.com/cosa-vedere-vieste/)). Le distanze sono accorciate.
- **Pizzomunno**: monolite alto circa 25 metri. La leggenda racconta di un pescatore impietrito dal dolore dopo che le sirene, gelose, gli portarono via Cristalda ([italia.it](https://www.italia.it/it/puglia/vieste/pizzomunno), [SiViaggia](https://siviaggia.it/notizie/scoglio-vieste-leggenda-cristalda-e-pizzomunno/198589/)). Il ritorno ogni cento anni viene da [e-borghi](https://www.e-borghi.com/en/?p=231048).

- **Trulli**: costruiti a secco, secondo la tradizione per poterli smontare in fretta e non pagare il tributo al Regno di Napoli ([italia.it](https://www.italia.it/it/puglia/cosa-fare/trulli-di-alberobello), [visititaly.eu](https://www.visititaly.eu/it/unesco/la-puglia-dei-trulli-alberobello-patrimonio-unesco-dal-1996)).
- **Trabucchi**: piattaforme di legno ancorate alla roccia e manovrate da almeno quattro pescatori ([Wikipedia](https://en.wikipedia.org/wiki/Trabucco)).
- **Cartapesta**: paglia, stracci, colla, gesso e ferro rovente; tra i primi maestri leccesi c'erano barbieri ([Google Arts & Culture](https://artsandculture.google.com/story/NAVhgJOARBgA8A?hl=it)).
- **Tarantismo**: musica, tamburello e nastri colorati nella cura delle tarantate ([italia.it](https://www.italia.it/it/puglia/lecce/galatina/cosa-fare/luoghi-taranta-galatina)).

- **Otranto**: il mosaico dell'albero della vita, retto da due elefanti e composto tra il 1163 e il 1165 dal monaco Pantaleone, con re Artù su un caprone; nella cattedrale riposano le ossa di circa ottocento otrantini uccisi nel 1480 ([Wikipedia](https://en.wikipedia.org/wiki/Otranto_Cathedral), [FAI](https://fondoambiente.it/luoghi/cattedrale-otranto), [Panorama](https://www.panorama.it/lifestyle/il-codice-da-vinci-della-puglia-lenigma-del-mosaico-medievale-dove-re-artu-incontra-mostri-e-miti-pagani)).
- **Leuca**: il santuario *de finibus terrae*, il tempio di Minerva, lo sbarco di san Pietro secondo la tradizione, e la leggenda di Leucasia, Melisso e Aristula, che ha varianti diverse ([italia.it](https://www.italia.it/it/puglia/cosa-fare/santa-maria-di-leuca), [Wikipedia](https://en.wikipedia.org/wiki/Santa_Maria_di_Leuca)).
- **Scherma di Torrepaduli**: duello danzato nella notte di San Rocco, un tempo coi coltelli ([eventiesagre.it](https://www.eventiesagre.it/Eventi_Feste/1929_Danza+Delle+Spade+E+San+Rocco.html)).

Sono invenzioni del gioco: Pizzomunno come avversario, i marinai di pietra e le sirene in armi, Cristalda come sirena che si è liberata, Mena, Donato, il campanaro e Rocco; la trama della campana e del batacchio, Leucasia che ferma il sole, le figure che scendono dal mosaico, gli oggetti chiave, l'uscita sul fondo della cattedrale di Otranto e la vicinanza tra Otranto e Leuca; tutto ciò che nel taccuino riguarda il sole nero, i morti che tornano, i gradini che cambiano numero e il tetto scomparso, la figlia come avversaria, le sue parole, la galleria che parte dalle segrete, passa sotto la cripta di Kàlena e arriva all'uliveto, l'acquasantiera nell'uliveto.

## Combattimento

Le mosse dei nemici seguono indicazioni di game design pubblicate: cariche leggibili, pose simili con tempi diversi, una finestra per rispondere dopo ogni serie, attacchi di gruppo distanziati, scelta secondo distanza e comportamento di chi gioca ([Anatomy of an enemy attack in Dark Souls 3](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3), [Enemy design and enemy AI for melee combat systems](https://gamedeveloper.com/design/enemy-design-and-enemy-ai-for-melee-combat-systems), [The impact of Dark Souls on boss design](https://gamedeveloper.com/design/the-impact-of-dark-souls-on-boss-design)).

## Musica

I temi rielaborano musiche del tarantismo pugliese stampate da Athanasius Kircher in *Magnes sive De arte magnetica* (Roma, 1641), di pubblico dominio: l'*Antidotum Tarantulae* e la tarantella *Primus modus*. Le note sono state lette dalle [intavolature di Arto Wikla](https://cs.helsinki.fi/u/wikla/mus/Tarantella). Terzine e "botta" del tamburello e il tremolo acuto seguono la descrizione delle pizziche salentine in Maurizio Agamennone, [*Musiche tradizionali del Salento*](https://flore.unifi.it/bitstream/2158/692726/1/Aga%2c%20Musiche%20tradizionali%20del%20Salento.pdf). Arrangiamento e suoni sono generati dal gioco, senza registrazioni.

## Licenza

Copyright (C) 2026 Vincenzo Afferrante

Controra è software libero, distribuito secondo i termini della [GNU General Public License versione 3](LICENSE) (GPL-3.0). È fornito senza alcuna garanzia.

In `vendor/` ci sono Three.js (MIT) e i font Alegreya Sans e Grenze Gotisch (SIL OFL 1.1), con le rispettive licenze.
