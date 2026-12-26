# 🚀 Giochi educativi di Livia e Pietro

Piccola raccolta di giochi educativi in **HTML, CSS e JavaScript puro**: nessun framework, nessuna dipendenza, nessun server. Pubblicata con **GitHub Pages**.

## 👉 Provalo online

**[Accademia Informatica Bimbi - Pietro & Livia](https://riccrossi-art.github.io/informatica-bimbi/index.html)**

- 🚒 [Il Mondo di Pietro](https://riccrossi-art.github.io/informatica-bimbi/pietro.html) (3 anni e mezzo)
- 🚀 [Il Lab di Livia](https://riccrossi-art.github.io/informatica-bimbi/livia.html) (7 anni)

Funziona direttamente nel browser, senza installare nulla, anche su iPad.

## 🎮 Contenuti

Ogni pagina si apre con un **menù di aree**: si sceglie l'area (carte grandi) e poi uno dei giochi dell'area. Il pulsante **🏠 Menu** riporta alla scelta delle aree.

| Pagina | Area | Giochi |
|---|---|---|
| [`index.html`](https://riccrossi-art.github.io/informatica-bimbi/index.html) | Home | Collegamenti a Pietro e Livia, nota per i genitori |
| [`pietro.html`](https://riccrossi-art.github.io/informatica-bimbi/pietro.html) | 🚒 Pompieri e Treni | Spegni il Fuoco, Il Treno di Pietro |
| | 🧮 Numeri e Logica | Conta e Completa |
| | 🚀 Spazio | Sistema solare (con razzo), Quiz dello spazio |
| | 🔤 Inglese | Inglese con Pietro |
| | ⌨️ Lettere | Tastiera Pompieri & Treni |
| [`livia.html`](https://riccrossi-art.github.io/informatica-bimbi/livia.html) | 💻 Coding | Lab Coding (17 livelli), Diagrammi di flusso, Trova l'errore |
| | 🧮 Logica e Matematica | Calcoli e tabelline, Moltiplicazioni, Tabelline fino al 10, Numeri, Orologio ed Euro, Figure e Misure, Logica |
| | 🔤 Inglese | Parole, Frasi |
| | ✍️ Storie | Le mie storie (con l'assistente Gufetto) |
| | 📚 Italiano | Ortografia, Grammatica, Parole e Lettura |

## 🗂️ Struttura del progetto

Ogni gioco ha il suo file JavaScript; le pagine HTML contengono solo la struttura e collegano i file che servono.

```
index.html              home (collegamenti ai giochi)
pietro.html             pagina di Pietro
livia.html              pagina di Livia
css/
  common.css            stili comuni (reset, pulsanti, iPad)
  menu.css              menù delle aree
  compact.css           schermi bassi (iPad in orizzontale)
  break.css             finestra della pausa
  quiz.css              stili dei quiz a livelli
  pietro/               base, fuoco, treno, spazio, tastiera
  livia/                base, coding, inglese, diagrammi, storie (binario.css non collegato)
js/
  common.js             voce, schede, menù delle aree, funzioni condivise
  quiz.js               motore dei quiz a livelli (stelle, livelli, riavvio)
  break.js              pausa ogni 15 minuti
  pietro/               fuoco, treno, matematica, inglese, spazio, tastiera
  livia/                robot, coding, debug, matematica, numeri, orologio,
                        geometria, logica, moltiplicazioni, tabelline, diagrammi, storie, inglese-parole, inglese-frasi, italiano
                        (binario.js e password.js: nascosti, non collegati)
```

**Aggiungere un quiz**: crea `js/livia/nuovo.js` con `Quiz.mount({ el, key, tab, levels })` (vedi un file esistente), aggiungi la sezione e il pulsante (con `data-area`) nella pagina HTML e collega lo script. **Aggiungere un'area**: aggiungi una carta `.area-card` con `data-area` nel menù e usa lo stesso `data-area` sui pulsanti dei giochi.

> I nomi dei file devono coincidere con i link nella home. GitHub Pages distingue maiuscole e minuscole.

## ✨ Funzionalità principali

- **Coding a blocchi**: 17 livelli in 4 mondi (🌳 Bosco, 🏝️ Isola, 🏙️ Città, 🚀 Spazio). Bosco e Isola hanno solo sequenze di comandi, **senza cicli**; l'Isola ha più stelle da raccogliere in un solo percorso. Il blocco **🔁 Ripeti** compare solo dal mondo Città in poi, e il limite di blocchi obbliga a usarlo (per toglierlo del tutto, in `js/livia/robot.js` imposta `repeat: false` anche a Città e Spazio). Da 1 a 3 stelle in base ai blocchi usati (3 stelle = il minimo), i livelli si sbloccano uno dopo l'altro e i progressi restano salvati sul dispositivo.
- **Diagrammi di flusso** (Livia): 5 livelli per imparare a leggere i diagrammi: i simboli (ovale, rettangolo, rombo, freccia), mettere in ordine i passi, il passo mancante, seguire un diagramma con la scelta Sì/No e trovare la domanda del rombo. Usa azioni di tutti i giorni (lavarsi i denti, attraversare la strada, ecc.).
- **Trova l'errore**: 7 programmi di Byte sbagliati da correggere (cambiando o togliendo un blocco, oppure il numero di ripetizioni).
- **Spegni il Fuoco**: si parte da 3 casette e 30 secondi. Se le spegni tutte in tempo passi al livello successivo (4 casette, poi 5 e così via, fino a 12).
- **English Words a livelli**: 5 livelli che salgono dopo 5 risposte giuste al primo tentativo. Si parte da 3 scelte con disegno (Beginner), poi 4 scelte (Explorer), senza disegno (Reader), ascoltando la parola (Listener) e infine scrivendola con le lettere (Spelling Star). Il livello raggiunto resta salvato sul dispositivo. Il vocabolario ha oltre 120 parole in 3 fasce di difficoltà: le parole escono a caso, mai quelle appena viste, e il gioco ricorda quelle già incontrate (anche nelle partite successive) per variare sempre. Tra un livello e l'altro compare una schermata che spiega la novità, e un pulsante **🔄 Dal livello 1** (con doppio tocco di conferma) permette di ricominciare.
- **Logica e Matematica (Livia)**, pensata per la seconda elementare, in 5 giochi a 5 livelli ciascuno (stelle e livello salvati sul dispositivo):
  - *Calcoli e tabelline*: addizioni e sottrazioni, serie, tabelline, segni mancanti, problemi.
  - *Numeri*: valore delle cifre, prima e dopo, confronti fino a 999, pari/dispari, doppio e metà, composizione.
  - *Orologio ed Euro*: leggere l'ora su un orologio disegnato (ore, mezze, quarti, minuti), somma di monete e resto.
  - *Figure e Misure*: lati delle figure, riconoscere le figure, metri/centimetri, chili/grammi/litri, perimetro.
  - *Logica*: serie di figure, gruppi che crescono, indovinelli numerici, chi è il più veloce, ordini.
- **Inglese (Livia)**: *Parole* a 5 livelli con 128 parole, e *Frasi* (saluti, completa la frase, domande e risposte, traduzioni, ascolto di frasi intere).
- **Italiano (Livia)**, per la seconda elementare: *Ortografia* (gn/gl/sc, parole scritte bene, è/e, ho/hai/ha/hanno, punteggiatura; **quando si risponde bene la voce legge la parola o la frase corretta**), *Grammatica* (plurali, articoli, nomi/aggettivi/verbi, tempi dei verbi, accordo), *Parole e Lettura* (contrari, sinonimi, intruso, sillabe, comprensione del testo).
- **Spazio (Pietro)**: *Sistema solare*: il Sole e gli 8 pianeti disegnati, da toccare per sentirne il nome; il pulsante **🚀 Lancia il razzo** fa il conto alla rovescia a voce e porta il razzo sul pianeta scelto (o sul successivo). *Quiz dello spazio*: Sole/Luna/Terra, pianeti colorati, contare le stelle, razzi e astronauti, indovina il pianeta. Senza lettura, con la voce.
- **Tabelline fino al 10 (Livia)**: si sceglie con un tocco la tabellina da allenare (2, 3, 4… fino al 10) oppure 🎯 *Tutte*. Domande di tipo 7 × 8 = ❓, 7 × ❓ = 56 e 56 ÷ 7 = ❓, con risposte vicine (per esempio 49 e 63 vicino a 56). Dopo 5 risposte giuste al primo tentativo la tabellina si segna ✅ (e resta segnata). C'è anche un promemoria *📖 Guarda le tabelline* con tutte le tabelline scritte.
- **Moltiplicazioni (Livia)**: gruppi uguali, somma ripetuta, tabelline del 2, 5, 10 e poi 3 e 4, righe e colonne, problemi e il contrario (la divisione).
- **Le mie storie (Livia)**: il gufo **Gufetto** guida a scrivere una storia in 4 passi (inizio, problema, avventura, fine): dadi delle idee, frasi per cominciare, parole magiche, consigli e domande in base a quello che si scrive, lettura a voce alta, titolo e copertina. Le storie si salvano **sul dispositivo** (la bozza anche mentre si scrive) e c'è una **copia di sicurezza** da copiare e ripristinare. Niente viene inviato a nessuno.
- **Conta e Completa (Pietro)**: contare i mezzi dei pompieri e dei treni, completare serie di disegni e capire dove ce n'è di più o di meno. Nessuna lettura richiesta, con la voce.
- **Inglese con Pietro**: si ascolta una parola in inglese e si tocca l'immagine giusta: colori, animali, pompieri e treni, numeri.
- **Il Treno di Pietro**: il capostazione chiede un treno con vagoni in un certo ordine (8 missioni); in alternativa si costruisce liberamente. Alla partenza il treno viaggia per circa 5 secondi tra alberi e case, sbuffa e arriva in stazione con una pioggia di stelle.
- **Tastiera di Pietro**: ogni lettera A-Z e ogni numero ha un'immagine a tema pompieri e treni, anche con tasti sullo schermo per tablet.
- **Pulsante 🔊/🔇** per silenziare la voce nel gioco di Pietro.

## 💡 L'assistente delle storie e l'intelligenza artificiale (LLM)

Gufetto **non usa un LLM**: i consigli sono regole scritte a mano in `coach()` (`js/livia/storie.js`). È una scelta voluta:

- **Il sito è statico** (GitHub Pages): per chiamare un LLM serve un server intermedio, perché la chiave non può stare nel codice della pagina (chiunque la leggerebbe). Vuol dire un servizio da gestire, con costi e limiti d'uso.
- **Privacy**: quello che scrive una bambina di 7 anni andrebbe a un servizio esterno. Oggi niente lascia il dispositivo, e la nota per i genitori nella home lo dice.
- **Sicurezza dei contenuti**: con un LLM servono filtri, un'impostazione molto rigida e controlli; con le regole le risposte sono sempre adatte all'età.
- **Obiettivo educativo**: la storia deve scriverla lei. Domande e consigli la guidano senza scrivere al suo posto.
- **Funziona senza internet** ed è gratuito.

Se in futuro vorrai un LLM (solo con un genitore vicino), basta sostituire la funzione `coach()` con una che chiama un piccolo server tuo; il resto dell'app non cambia.

## ⏰ Pausa ogni 15 minuti

Dopo 15 minuti di gioco compare una finestra: **🌿 Faccio una pausa**, **Fai giocare Pietro/Livia** (porta all'altra pagina e riparte il conteggio) oppure *Ancora 5 minuti*.

- Conta solo il tempo con la pagina aperta e visibile, e ricorda il tempo anche cambiando pagina. Se il tablet resta fermo più di 30 minuti, si riparte da zero.
- **La pausa dura 5 minuti** con un conto alla rovescia; se si ricarica la pagina durante la pausa, la pausa continua.
- Se è in corso un gioco a tempo o un'animazione (fuoco, treno, esecuzione del robot), la domanda aspetta che finisca.
- **Per cambiare i tempi**: in `js/break.js` modifica `LIMIT` (secondi di gioco), `PAUSE` (durata della pausa) e `ALLOW_SNOOZE` (`false` toglie "Ancora 5 minuti").
- **Per provare subito**: aggiungi all'indirizzo `?break=10&pause=5` (secondi), per esempio `livia.html?break=10&pause=5`.

## 📱 Compatibilità: Safari su iPad 11 pollici

Le pagine sono pensate per i bambini e girano soprattutto su **iPad da 11" con Safari**, quindi ogni modifica deve rispettare queste regole:

- **Tocco, non mouse**: nessuna funzione solo con `hover` o con la tastiera fisica. Ogni azione deve essere possibile toccando.
- **Bersagli grandi**: pulsanti e aree toccabili di almeno 44 × 44 px.
- **Scala di base al 90%**: `css/common.css` imposta la dimensione di base in `rem`, così non serve ridurre lo zoom del browser; tutte le misure importanti sono in `rem`. Con la barra di Safari l'iPad in orizzontale vede solo circa 725 px di altezza: `css/compact.css` compatta intestazioni e spazi in quel caso, così le schermate entrano senza scorrere.
- **Layout fluido**: provare in verticale (circa 834 px di larghezza) e in orizzontale (circa 1194 px), senza scroll orizzontale della pagina.
- **Voce**: su Safari iOS la sintesi vocale parte solo dopo un tocco dell'utente, quindi mai in automatico al caricamento.
- **Altezza schermo**: usare `100dvh` (con `100vh` come ripiego), perché la barra di Safari cambia l'altezza visibile.
- **Niente doppio tocco accidentale**: aggiungere `touch-action: manipulation` ai pulsanti, per evitare lo zoom al doppio tap e il ritardo nei giochi veloci.
- **Emoji**: usare solo emoji disponibili da iOS 15 in poi, per evitare quadratini vuoti sui dispositivi meno recenti.
- **Nessun `localStorage` indispensabile**: in navigazione privata Safari può bloccarlo.
- **Nessuna libreria esterna** né font scaricati: funziona anche offline una volta caricata la pagina.

## 🛠️ Sviluppo in locale

Non serve installare nulla. Apri `index.html` con il browser, oppure avvia un server locale:

```bash
python3 -m http.server 8000
```

poi vai su `http://localhost:8000`.

## 🌐 Deploy su GitHub Pages

1. Fai il push dei file sul ramo principale (`main`).
2. In **Settings → Pages** scegli *Deploy from a branch*, ramo `main`, cartella `/ (root)`.
3. Dopo 1-2 minuti la pagina è online su `https://<tuo-utente>.github.io/<nome-repository>/`.
4. Se vedi ancora la versione vecchia, forza il ricaricamento: Ctrl+Shift+R su computer. Su iPad, tieni premuto il pulsante di ricarica in Safari e scegli "Ricarica senza contenuti bloccati", oppure svuota la cache dalle impostazioni.

## 🔧 Se qualcosa non funziona

- **Un gioco è vuoto o compare "Questo gioco non si è caricato"**: l'avviso indica il file che manca o è vecchio. Controlla che nel repository ci siano **tutte** le cartelle `css/` e `js/` (comprese le sottocartelle `pietro` e `livia`) e, per verificarlo, apri l'indirizzo del file, per esempio `https://riccrossi-art.github.io/informatica-bimbi/js/livia/diagrammi.js`: se dà "404", il file non è stato caricato.
- **Si vede ancora la versione vecchia**: i file `css`/`js` hanno un numero di versione (`?v=...`) nelle pagine HTML, che cambia a ogni aggiornamento, così Safari scarica quelli nuovi. Se non basta, su iPad tieni premuto il tasto di ricarica e scegli di ricaricare senza cache.
- **Non si sente la voce**: alza il volume, controlla che l'iPad non sia in silenzioso (interruttore laterale, se impostato su "Silenzioso") e che in *Impostazioni → Accessibilità → Contenuto letto → Voci* sia scaricata una voce italiana. La voce parte solo dopo un tocco. In Ortografia, dopo una risposta giusta compare il pulsante **🔊 Ascolta** per riascoltare la parola.

## ✅ Prima di ogni push

- [ ] I link tra le pagine funzionano (inclusi "🏠 Torna alla Home")
- [ ] Le cartelle `css/` e `js/` sono incluse nel commit
- [ ] Nomi dei file in minuscolo e senza spazi
- [ ] Provato in verticale e in orizzontale su iPad (o con la simulazione iPad di Safari)
- [ ] Voce e suoni partono solo dopo un tocco
- [ ] Nessun errore nella console del browser
