# Passacalcio — guida per chi lavora sul progetto

Passacalcio è un quiz di calcio ispirato a *Passaparola*: 26 lettere in cerchio, una definizione per lettera,
150 secondi. È **un solo file**, `index.html`: nessuna dipendenza, nessuna build, pubblicato con GitHub Pages dal
ramo `main`. Il gioco è pensato per **veri appassionati di calcio**: niente che sia alla portata di tutti.

Questa guida dice come si scrivono, si controllano e si integrano le domande. Vale per le persone e per gli agenti.

## Regole del repository

- Tutto il gioco resta in `index.html`. Non aggiungere librerie, bundler o dipendenze (gli strumenti in `tools/`
  usano solo Node, senza `npm install`).
- Le domande stanno nell'array `QUESTIONS` (`<script id="domande">`). Quel blocco è generato da
  `tools/merge-questions.js`: non modificarlo a mano su larga scala, ma passare dai lotti (vedi sotto).
- **Non toccare** la tolleranza ai refusi (`matchAnswer`, `NEAR_MIN_LEN`, "Quasi!") né la logica di `buildDeck()`.
- Non unire nulla in `main` senza una Pull Request: `main` è il sito pubblico.
- Rispondi e scrivi i testi del gioco in italiano.

## Formato di una domanda

```js
{ letter: "H", type: "inizia", level: "difficile", definition: "…", answer: "Hamburger SV", variants: ["Hamburger", "Hamburg", "Amburgo", "HSV"] },
```

| campo | regola |
|---|---|
| `letter` | maiuscola, A–Z |
| `type` | **sempre** `"inizia"`. Il tipo `"contiene"` non esiste più e non va reintrodotto |
| `level` | `"media"`, `"difficile"` o `"molto-difficile"`. Non esiste più "facile". "Mista" non è un livello delle domande: le usa tutte |
| `definition` | il testo mostrato al giocatore (vedi regole di qualità) |
| `answer` | risposta esatta; `norm(answer)` deve **iniziare con la lettera** (`norm` toglie maiuscole, accenti, spazi e simboli) |
| `variants` | altre risposte accettate (può essere `[]`) |

- **Persone**: `answer` = cognome, `variants` = nome e cognome (e altre grafie diffuse). Se il cognome non inizia con la
  lettera si usa il nome che inizia con la lettera: `answer: "Xabi Alonso", variants: ["Alonso"]`.
- **Club e nazionali**: `answer` = il nome come si dice in Italia («Siviglia», «Lione», «Werder Brema», «Germania Ovest»);
  `variants` = nome originale, abbreviazioni, sigle («Sevilla», «OL», «SV Werder Bremen»).
- Accenti, maiuscole, spazi e punteggiatura non contano: non servono varianti che differiscono solo per quello.
  Servono invece le grafie diverse (translitterazioni: «Luzniki» / «Luzhniki», «Dynamo Kyiv» / «Dinamo Kiev»).
- **Le risposte sono uniche in tutto il gioco**, non solo nel livello: l'id di una domanda già vista è `lettera + risposta`.
  Un nome noto compare una volta sola, nel livello in cui lo si vuole.
- Se la definizione contiene un nome che è anche variante di un'altra risposta, l'ambiguità va risolta nella definizione.

## I tre livelli

La domanda tipica non è «Squadra sarda dalla maglia rossoblù» (troppo diretta), ma un indizio indiretto che richiede di
**sapere** qualcosa. Sapere = ricordare, non indovinare.

### Medio — lo sa chi segue il calcio con regolarità

Grandi nomi e grandi eventi, ma descritti con un tratto distintivo (soprannome, gesto, record, finale, club di una carriera).

- **Hierro** — *Difensore e capitano spagnolo, bandiera del Real Madrid tra gli anni '90 e 2000.*
- **Cantona** — *Attaccante francese del Manchester United, noto per il colletto alzato e per un celebre calcio a un tifoso.*
- **Luzniki** — *Lo stadio di Mosca che ha ospitato la finale dei Mondiali 2018.*
- **Hampden** — *Storico impianto nazionale scozzese.*

### Difficile — richiede memoria di carriera, club di seconda fascia, un dettaglio sfuggente

Giocatori e allenatori di secondo piano ma con una carriera riconoscibile, club con una pagina europea, stadi minori,
nazionali con un solo exploit, dirigenti, trasferimenti, edizioni di competizioni.

- **Ivanovic** — *Difensore serbo del Chelsea, vincitore della Champions League 2012.*
- **Estudiantes** — *Club argentino vincitore della Copa Libertadores 2009, di cui Juan Sebastián Verón è stato presidente a partire dal 2014.*
- **Honduras** — *La nazionalità del centrocampista Julio César de León, detto «Rambo», ex Reggina e Genoa.*
- **Hamburger SV** — *Club tedesco che nel 1983 vinse la Coppa dei Campioni battendo 1-0 la Juventus ad Atene.*

### Molto difficile — enciclopedico

Record e statistiche precise, club e nazionali minori, carriere particolari, figure storiche (arbitri, presidenti,
selezionatori), dettagli che sa solo chi ha studiato.

- **Jairzinho** — *Ala brasiliana che segnò in tutte le partite del Mondiale 1970.*
- **Amoruso** — *Ex attaccante che ha segnato in Serie A con 12 squadre diverse, primato poi eguagliato da Borriello.*
- **Inter Turku** — *Club finlandese della città natale di Paavo Nurmi, presente ai turni preliminari della Conference League.*
- **Xabier Azkargorta** — *Allenatore spagnolo detto «il Bigotón», che portò la Bolivia ai Mondiali del 1994 e poi guidò anche il Cile.*

Come si distingue un livello dall'altro: pensa a quanti appassionati *forti* risponderebbero giusto senza aiuti.
Medio ≈ più della metà; Difficile ≈ una minoranza (un quarto o un terzo); Molto difficile ≈ pochissimi. Se una domanda
potrebbe stare in due livelli, mettila in quello più basso solo se la risposta è un nome molto noto.
L'ordine di lavoro è: prima i nomi più noti (Medio), poi si scende verso il meno noto.

## Regole di qualità (valgono per ogni domanda)

1. **Una sola risposta possibile.** Ricorda che il giocatore vede la lettera: la definizione, con quella iniziale, deve
   lasciare un solo candidato. Ogni definizione contiene almeno un dettaglio che esclude le alternative.
   Esempio: «Club finlandese che ha partecipato alla Conference League» non basta (anche l'Ilves inizia con I): si
   riscrive con un dato che vale solo per la risposta.
2. **La definizione non contiene la risposta né parti di essa** (nome, cognome, città, variante). Il validatore lo controlla,
   comprese le varianti: se la definizione cita «Zuculini», una variante «Franco Zuculini» non è ammessa. Una definizione
   *può* citare club o persone che sono la risposta di un'altra domanda (Juventus, Real Madrid…): la regola «una sola volta»
   riguarda le risposte. Se non serve, preferisci comunque una descrizione indiretta.
3. **Varietà.** Giocatori, allenatori, club, stadi, nazionali, competizioni, dirigenti, arbitri, record, curiosità.
   Non solo Serie A (al massimo ~35% di voci italiane in un lotto), non solo epoca recente (almeno ~25% con il fatto
   principale **prima del 1990**: dagli anni '50 a oggi). Evita che un lotto sia fatto per più della metà di giocatori.
4. **Niente formule che invecchiano**: «attuale», «in carica», «quest'anno», «oggi», «finora», «anni fa», «scorso». Usa
   anni precisi («dal 2014», «nel 2012»). Usa il passato per le persone («ex attaccante», «ha segnato»), mai il presente
   per ciò che può cambiare.
5. **Fatti non contestati.** Se due fonti danno cifre diverse (es. i gol di Jairzinho nel 1970: 6 o 7?) non usare la cifra:
   riformula sulla parte indiscussa (in quel caso «segnò in tutte le partite») oppure scarta la domanda.
6. **Stile**: una o due frasi, di solito 60–200 caratteri; punto finale; soprannomi e titoli tra «caporali»; nessun
   «inizia con…» (lo scrive già il gioco); nessuna virgoletta doppia diritta.
7. **Varianti complete**: cognome, nome completo, grafie diffuse, abbreviazioni, nome originale e nome italiano. Pensa a come
   risponderebbe davvero un giocatore.
8. **Distribuzione per lettera**: obiettivo di 14 domande per lettera per livello per le 19 lettere comuni, 8 per J K W Z,
   7 per Y, 6 per Q e X (317 per livello). Il minimo accettato è **300 per livello e almeno 6 per lettera**; solo per le
   lettere rare, se non si trovano 6 domande verificate, si scende a 5 e si dichiara l'eccezione (`EXCEPTIONS` in
   `tools/validate-questions.js` e nella PR). Niente riempitivi dubbi per arrivare al numero.

## Verifica dei fatti (obbligatoria)

**Ogni domanda poggia su fatti che sono stati confermati.** Mai inventare nomi, date, record, club o numeri.

- **Medio**: «noto» è ammesso solo per fatti canonici e non controversi (finali, vincitori, Palloni d'Oro, sede degli
  stadi, nazionalità e club principali). Qualunque cifra, anno, record o dettaglio di carriera va cercato.
- **Difficile e Molto difficile**: il dettaglio che rende la domanda unica (e ogni numero o anno) ha **sempre almeno una
  verifica web**, con la fonte scritta nel campo `verifica`. «noto» non basta.
- Preferisci pagine ufficiali (UEFA, FIFA, club, federazioni, leghe, IFFHS, RSSSF) o enciclopediche; per cifre e record almeno due fonti.
  WebSearch restituisce una *sintesi* con dei link: non è una garanzia, spesso corregge la premessa e può dare minuti e cifre diversi
  tra fonti. Per cifre, date e record fai più ricerche con parole diverse (anche in inglese) e, quando resta un dubbio, leggi la pagina
  con WebFetch (en.wikipedia.org, uefa.com, rsssf.org, iffhs.com e i siti dei club; alcuni domini possono essere bloccati dalla rete).
  «Due fonti» sono due pagine indipendenti, non due link della stessa sintesi. Se una fonte segnala conflitti, trattalo come un dubbio.
- Se non riesci a confermare: **non metterla nel lotto**. Scrivi la voce nel file dei dubbi del lotto
  (`<gruppo>.dubbi.md`) con l'affermazione incerta e che cosa hai provato. A fine lavoro le raccolgo in
  `domande-da-verificare.md` (radice del repository).
- Una domanda è anche *unica*: nel campo `alternative` annota le altre risposte con la stessa iniziale che la
  definizione potrebbe far pensare e perché sono escluse.

## Dove stanno le cose

```
index.html                         il gioco (e QUESTIONS, generato dai lotti)
CLAUDE.md                          questa guida
README.md                          presentazione e uso
domande-da-verificare.md           dubbi sui fatti, da controllare a mano
tools/validate-questions.js        validatore (soglie, duplicati, regole di formato)
tools/merge-questions.js           unisce i lotti in index.html
domande-lavoro/esistenti.json      le 81 domande sopravvissute alla revisione, in formato lotto
domande-lavoro/esistenti-triage.md decisione, voce per voce, sulle domande precedenti
domande-lavoro/<livello>/<gruppo>.json        lotti nuovi (livello = media | difficile | molto-difficile)
domande-lavoro/<livello>/<gruppo>.dubbi.md    dubbi emersi nella stesura del lotto
```

Dopo l'unione, la fonte delle domande resta `index.html`; `domande-lavoro/` è l'archivio dei lotti con le fonti
(utile per controllare o correggere a posteriori).

### Formato di una voce di lotto

È la voce di gioco più cinque campi di lavoro, che l'unione toglie:

```json
{
  "letter": "H", "type": "inizia", "level": "difficile",
  "definition": "Club tedesco che nel 1983 vinse la Coppa dei Campioni battendo 1-0 la Juventus ad Atene.",
  "answer": "Hamburger SV",
  "variants": ["Hamburger", "Hamburg", "Amburgo", "HSV"],
  "cat": "club",
  "epoca": 1980,
  "ita": false,
  "verifica": "web: uefa.com e datencenter.dfb.de (finale 1983 ad Atene, Amburgo-Juventus 1-0, gol di Magath)",
  "alternative": ["Hertha Berlino: mai vinta la Coppa dei Campioni"]
}
```

- `cat`: `giocatore`, `allenatore`, `club`, `stadio`, `nazionale`, `competizione`, `dirigente`, `arbitro`, `record`, `curiosita`.
- `epoca`: decennio del fatto principale della definizione (1950, 1960 … 2020); `null` se il fatto copre più decenni o non ha un'epoca (es. uno stadio storico).
- `ita`: `true` se la risposta è italiana (giocatore, allenatore, arbitro, club, stadio, istituzione) oppure se la definizione richiede di
  conoscere il calcio italiano (scudetti, Serie A, Nazionale azzurra). Per figure straniere che hanno giocato in Italia: `false`, a meno che la
  domanda ruoti proprio sull'Italia (es. il record di gol in Serie A).
- `verifica`: `"noto"` (solo Medio, fatti canonici) oppure `"web: sito1 e sito2 (che cosa hai confermato)"`.
- `alternative`: array di stringhe (può essere `[]`).

Un lotto è un file JSON che contiene un array di queste voci.

## Strumenti

```bash
node tools/validate-questions.js                        # controlla index.html con le soglie finali (300 per livello, 6 per lettera)
node tools/validate-questions.js domande-lavoro/media/A-C.json   # controlla un lotto (duplicati contro tutto domande-lavoro/)
node tools/validate-questions.js --used D-F             # risposte già prese per quelle lettere (da evitare)
node tools/merge-questions.js --dry-run                 # anteprima dell'unione di esistenti.json + lotti
node tools/merge-questions.js                           # riscrive il blocco QUESTIONS di index.html
node tools/merge-questions.js --check                   # esce con 1 se index.html non coincide con i lotti
```

Il validatore dà **errore** (exit 1) se: mancano campi; `type` non è `"inizia"`; il livello non è valido; la risposta non
inizia con la lettera; la risposta è duplicata (stesso livello o altri livelli); la definizione contiene la risposta o
parti distintive di risposta/varianti; compaiono formule che invecchiano; sui lotti di Difficile/Molto difficile la `verifica`
non è `web:`; non si raggiungono le soglie (solo su `index.html` e con `--final`). Gli **avvisi** non bloccano ma vanno
letti: parole simili alla risposta, formule da rileggere («ultimo», «giovane»), varietà del lotto, nomi in comune tra due domande.

## Come si prepara un lotto

1. Leggi questa guida e `node tools/validate-questions.js --used <lettere>` per sapere cosa è già preso.
2. Per ogni lettera del gruppo, elenca più candidati di quelli richiesti (un 25–30% in più): non tutti passeranno la verifica.
3. Per ogni candidato: scrivi la definizione, cerca e conferma i fatti, scrivi `verifica` e `alternative`.
4. Salva il lotto man mano in `domande-lavoro/<livello>/<gruppo>.json` e lancia il validatore sul file.
5. Correggi gli errori; rileggi gli avvisi; verifica a mente la regola «una sola risposta».
6. Ciò che non hai potuto confermare va in `<gruppo>.dubbi.md`, non nel lotto.
7. Se consegni riserve (al massimo una per lettera oltre la quota), mettile in fondo al gruppo della lettera ed elencale per nome nel rapporto.

Prima di consegnare un lotto controlla che: nessun errore del validatore; ogni voce ha la fonte; nessuna definizione
contiene la risposta; nessuna formula che invecchia; il mix di categorie e di epoche rispetta le regole; il numero di voci
per lettera è quello richiesto.

## Livelli nel codice

- `LEVELS` (`mista`, `media`, `difficile`, `molto-difficile`) e i pulsanti `.lv` con `data-level`; la scelta è salvata in
  `localStorage` con la chiave `passacalcio-level`. Un valore salvato non valido (anche il vecchio `"facile"`) riporta a `mista`.
- `buildDeck()` sceglie una domanda per lettera filtrando per livello e preferendo quelle mai viste (`passacalcio-seen`);
  se per una lettera il livello non ha domande, ripiega su tutte le domande di quella lettera. Con le domande complete il
  ripiego **non deve mai scattare**: è una rete di sicurezza, non un modo di lavorare.
- Il computer avversario legge `q.level` in `Q_LEVEL_ADJ` e `Q_LEVEL_THINK`: se si aggiunge un livello vanno aggiornate anche
  queste due tabelle.
- Il livello più lungo, «Molto difficile», deve stare nei pulsanti senza andare a capo o troncarsi a 360 px di larghezza,
  anche con il testo grande: controllalo se cambi i pulsanti.
