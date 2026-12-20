# Passacalcio: linee guida per Claude Code

Passacalcio è un gioco da browser ispirato al Passaparola, con sole domande di calcio. Il pubblico è fatto di veri appassionati ("nerd del calcio"): le domande devono essere raffinate e mai banali, a ogni livello.

## Struttura del progetto

- Gioco a file unico, `index.html`, senza build né dipendenze. Deploy su GitHub Pages da `main`.
- Le domande sono nell'array `QUESTIONS` (`<script id="domande">`), con voci del tipo:
  `{ letter, type: "inizia", difficulty, definition, answer, variants }`
- La verifica delle risposte ignora maiuscole, accenti, spazi e punteggiatura (`norm()`), e tollera un refuso sulle risposte di almeno 7 lettere (`matchAnswer`, `NEAR_MIN_LEN`). Non modificare questa logica se non richiesto.
- Il browser (F12) segnala in console le lettere senza domande e le risposte che non iniziano con la lettera.

## Regole sul formato delle domande

- `type` è sempre `"inizia"`. Non introdurre mai il tipo "Contiene la…".
- La `answer`, normalizzata, deve iniziare con `letter`.
- Per le persone `answer` è il cognome e `variants` contiene il nome completo. Se il cognome non inizia con la lettera, si usa il nome che inizia (es. answer "Xabi Alonso", variants ["Alonso"]).
- `variants` va compilato bene: cognome, nome completo, scritture comuni, sigle. Accenti e punteggiatura non contano.
- La definizione non contiene la risposta né parti di essa.
- Una sola risposta possibile: la definizione deve contenere un dettaglio che esclude le alternative.
- Niente formule che invecchiano ("attuale", "in carica", "quest'anno"): si usano anni precisi.
- Varietà: giocatori, allenatori, club, stadi, nazionali, competizioni, dirigenti, arbitri, record e curiosità. Non solo Serie A, non solo epoche recenti (dagli anni '50 a oggi).

## Scala di difficoltà

Ogni domanda ha un `difficulty` intero da 1 a 10. Il livello deriva dal punteggio.

| Punteggio | Livello (chiave) | La risposta è nota a… | Tempo |
|---|---|---|---|
| 1-3 | Facile (`facile`) | circa 90% | 120 s |
| 4-5 | Medio (`media`) | circa 65% | 150 s |
| 6-8 | Difficile (`difficile`) | 25-33% | 180 s |
| 9-10 | Molto difficile (`molto-difficile`) | circa 15% | 200 s |

- Le percentuali sono **per singola domanda** e riferite all'**appassionato regolare**, cioè chi guarda le partite ogni settimana.
- La modalità "Mista" usa tutte le domande e dura 150 secondi.
- Se una domanda può stare in due livelli, si sceglie quello più alto, a meno che la risposta sia un nome molto noto.
- Il tasso di risposta è una stima: se esistono statistiche di gioco, hanno la precedenza sul giudizio e vanno usate per correggere i punteggi.

## Come si assegna il punteggio

**Passo 1: fama della risposta (punteggio di partenza)**

- Icone globali (Messi, Juventus, San Siro): 1-2
- Grandi nomi noti a ogni tifoso adulto: 3-4
- Big di seconda fila, club con storia europea, stadi noti: 5-6
- Secondi piani con carriera riconoscibile, club minori con una pagina europea: 7-8
- Figure marginali, club e nazionali minori, record: 9-10

**Passo 2: modifiche in base alla definizione**

- Due o più indizi forti insieme (squadra, epoca, ruolo, gesto): da -1 a -2
- Un solo tratto distintivo: 0
- Indizio laterale che richiede un passaggio mentale ("nome letterario", "città natale di Nurmi"): +1
- Serve un anno, un numero o un record preciso: da +1 a +2
- Relazione a due passaggi (presidente del club in cui giocava il tale): +1
- Epoca lontana per una figura non leggendaria: +1

Il punteggio finale è limitato tra 1 e 10.

## Test di equità: difficile non significa impossibile

Una domanda è valida solo se supera tutte e tre le verifiche. Se ne fallisce una, si scarta, qualunque sia il punteggio.

1. **Unicità:** esiste una sola risposta plausibile.
2. **Valore:** saper rispondere dà soddisfazione a un vero appassionato; non è una curiosità arbitraria.
3. **Gancio:** chi non conosce la risposta può comunque arrivarci, o riconoscerla, grazie a uno di questi due tipi di gancio:
   - **Catena di deduzione:** si arriva alla risposta ragionando (città natale di Nurmi → Turku → club finlandese).
   - **Presenza in Serie A:** chi ha giocato in Serie A è un soggetto lecito anche se marginale (es. il fratello di Bruno Zuculini, il terzino Cacace dell'Empoli), purché la definizione lo identifichi in modo unico (ruolo, squadra, parentela). Queste domande valgono **9-10** e mai meno. Segnale con `seriea: true` nella voce. Non più di un terzo di una partita (8 domande su 26) può essere di questo tipo.

Una domanda il cui tasso di risposta stimato è sotto l'8% e che non ha un gancio è scartata.

## Cosa è ammesso a ogni livello

| Livello | Soggetti | Tipo di indizio |
|---|---|---|
| Facile | Grandi club e nazionali, campioni universali, stadi iconici. Risposte brevi da digitare (indicativamente fino a 10 caratteri), perché il tempo per lettera è di circa 4,6 secondi | Diretto: anno + evento, soprannome (es. "Squadra che ha vinto il suo unico Scudetto nel 1970") |
| Medio | Grandi nomi della top-5 europea, dei Mondiali, grandi stadi, descritti con un tratto distintivo (soprannome, gesto, record, finale, club di una carriera) | Un tratto distintivo |
| Difficile | Giocatori e allenatori di secondo piano con carriera riconoscibile, club con una pagina europea, stadi minori, nazionali con un solo exploit, dirigenti, trasferimenti, edizioni di competizioni | Laterale o più specifico |
| Molto difficile | Record e statistiche precise su club, campionati e nazionali di prima e seconda fascia; Serie A in profondità; figure storiche (arbitri, presidenti, selezionatori). Club e nazionali minori solo con un gancio. Mai enciclopedico | Preciso, spesso numerico |

Prima fascia: top-5 campionati europei, Portogallo, Olanda. Seconda fascia: Belgio, Turchia, Scozia, Russia, Svizzera, Argentina, Brasile e simili. Le altre sono "minori".

## Esempi di riferimento (guide di difficoltà, non fonti)

| Risposta | Definizione | Punteggio |
|---|---|---|
| Cagliari | Squadra che ha vinto il suo unico Scudetto nel 1970 | 2 |
| Hierro | Difensore e capitano spagnolo, bandiera del Real Madrid tra gli anni '90 e 2000 | 4 |
| Cantona | Attaccante francese del Manchester United, noto per il colletto alzato e per un celebre calcio a un tifoso | 4 |
| Luzniki | Lo stadio di Mosca che ha ospitato la finale dei Mondiali 2018 | 5 |
| Ivanovic | Difensore serbo del Chelsea, vincitore della Champions League 2012 | 6 |
| Hampden | Storico impianto nazionale scozzese | 7 |
| Estudiantes | Club argentino vincitore della Copa Libertadores 2009, di cui Juan Sebastián Verón è stato presidente a partire dal 2014 | 7 |
| Jairzinho | Ala brasiliana che segnò in tutte le partite del Mondiale 1970 | 9 |
| Amoruso | Ex attaccante che ha segnato in Serie A con 12 squadre diverse | 9 |
| Honduras | La nazionalità del centrocampista Julio César de León, detto «Rambo», ex Reggina e Genoa | 9 |
| Franco | Così si chiama il fratello di Bruno Zuculini (`seriea`) | 9-10 |
| Cacace | Liberato, ex terzino neozelandese dell'Empoli (`seriea`) | 9-10 |

Gli esempi servono a tarare la difficoltà. I fatti che contengono vanno comunque verificati come ogni altro.

## Qualità e verifica dei fatti

- Ogni domanda deve basarsi su fatti che si possono confermare (ricerca web). Se un dato non è sicuro, la domanda non entra nel gioco: va in `domande-da-verificare.md` con l'affermazione dubbia. Mai inventare nomi, date o record.
- Distribuzione dei punteggi dentro ogni livello, approssimativa: facile 1-3 in parti uguali; medio 4 e 5 in parti uguali; difficile 6, 7 e 8 in parti uguali; molto difficile 9 e 10 in rapporto circa 2 a 1.
- Per ogni livello almeno 6 domande per lettera (3 nel facile), anche per le lettere difficili (J, K, Q, W, X, Y, Z).
- Chi genera una domanda annota il punteggio con una motivazione di una riga (file di lavoro, non in `index.html`). Una seconda valutazione indipendente ricalcola il punteggio: se la differenza è di 2 o più punti, si rivede la domanda.

## Modo di lavorare

- Per cambiamenti grandi usa la plan mode: mostra il piano e procedi dopo il mio ok.
- Lavora su un branch dedicato, mai direttamente su `main`, con commit separati per fase.
- Apri una pull request e non fare merge: lo decido io.
- Prima di consegnare, verifica la pagina in un browser headless (o jsdom): nessun warning in console, partita completa provata per ogni livello, pulsanti e testi leggibili su schermo da 360 px e su desktop.
