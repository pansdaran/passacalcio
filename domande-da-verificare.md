# Domande da verificare

Qui finiscono le domande **escluse dal gioco** perché un fatto non è stato confermato con certezza durante la stesura
(oppure perché le fonti sono in conflitto). Non sono in `index.html`: se un dato viene confermato, la domanda si può
riscrivere, aggiungere al lotto giusto in `domande-lavoro/` e unire con `node tools/merge-questions.js`.

Come si legge ogni voce: livello e lettera, risposta proposta, definizione proposta, **l'affermazione incerta**,
che cosa è stato provato, e lo stato.

Le voci sono raccolte, senza riscriverle, dai file `domande-lavoro/<livello>/<gruppo>.dubbi.md` scritti durante la stesura di ogni lotto.
Contengono tre tipi di nota: **candidati scartati** perché un fatto non è stato confermato; **dettagli tolti** da voci che sono
comunque nel gioco (la definizione usa solo la parte confermata); **fonti in disaccordo** su cifre o date (la definizione evita il dato contestato).
Nessun fatto contestato o non confermato è nel gioco. Le verifiche sono state fatte con ricerche web (sintesi con link), non leggendo
le pagine per intero: per questo conviene una lettura a campione.


---

## Livello Medio

### Lettere A-C
Candidati scartati perché i fatti non sono stati confermati (o le fonti discordano). **Nessuno di questi è nel file `A-C.json`.**
Per ogni voce: risposta proposta, definizione proposta, affermazione incerta, che cosa ho cercato, perché non basta.
Le definizioni proposte sono ricostruite dalle mie note di lavoro: servono a capire l'affermazione incerta, non sono testi pronti per il gioco.
Le ricerche sono state fatte con WebSearch (risposte sintetizzate, con link): WebFetch non ha raggiunto inside.fifa.com e non ho riprovato su altri siti, quindi nessuna pagina è stata letta per intero.

### Candidati non confermati

#### Altafini (A)
- **Definizione proposta**: «Attaccante brasiliano naturalizzato italiano, campione del mondo con il Brasile nel 1958 e in campo ai Mondiali del 1962 con l'Italia.»
- **Affermazione incerta**: quante partite e quanti gol abbia fatto nei due Mondiali (la cornice «Brasile 1958, Italia 1962» è concorde).
- **Cercato**: WebSearch su presenze e gol di Altafini ai Mondiali 1958 e 1962 (en.wikipedia.org, rsssf.org, thesoccerworldcups.com, worldcuppro.com, fbref.com).
- **Perché non basta**: per il 1958 le fonti trovate danno tre partite e due gol (entrambi all'Austria all'esordio), ma in una ricerca precedente avevo trovato conteggi discordanti anche per quell'anno; per il 1962 thesoccerworldcups.com dà due presenze da titolare e worldcuppro.com tre. Senza cifre la definizione resterebbe valida; l'ho scartata anche perché più da Difficile che da Medio.

#### Baresi (B)
- **Definizione proposta**: «Difensore e capitano del Milan e della Nazionale che nel 1994 giocò la finale del Mondiale con il Brasile 24 giorni dopo l'operazione al menisco.»
- **Affermazione incerta**: il numero di giorni (24 o 25); in aggiunta, l'idea di citare il ritiro della maglia numero 6 da parte del Milan (1997) poggia su una sola fonte.
- **Cercato**: WebSearch su intervento al menisco e finale di Pasadena. virgilio.it dà 24 giorni dall'operazione; acmilan.com e goal.com dicono 25 giorni dall'operazione; il titolo di fanpage.it parla di 25 giorni dalla rottura del menisco; secondo la sintesi della ricerca un articolo di sportskeeda.com porrebbe l'operazione il giorno prima della finale (in contrasto con tutte le altre; la pagina non l'ho letta).
- **Perché non basta**: con una cifra non unanime la regola «niente numeri discordanti» obbliga a toglierla. Con la formula «meno di un mese dopo l'operazione al menisco» il fatto regge (le fonti concordano), quindi il candidato è recuperabile così; non l'ho usato perché ho preferito altri nomi per la B.

#### Boskov, citazione «Rigore è quando arbitro fischia» (B)
- **Definizione proposta**: gancio alternativo per la stessa risposta già usata (Boskov), basato sulla frase.
- **Affermazione incerta**: che la frase sia davvero sua.
- **Cercato**: WebSearch sulla frase e sulle citazioni di Boskov; TuttoMercatoWeb segnala che alcuni aforismi attribuiti all'allenatore sarebbero stati inventati da un account parodia.
- **Perché non basta**: attribuzione non verificabile; la voce Boskov del lotto non cita nessuna frase.

#### Benfica, «maledizione di Guttmann» (B)
- **Definizione proposta**: «Club portoghese che, secondo la leggenda, fu maledetto dall'allenatore ungherese che lo aveva portato alle Coppe dei Campioni del 1961 e 1962.»
- **Affermazione incerta**: la formula della maledizione («per cento anni») e il modo in cui si racconta l'episodio.
- **Cercato**: WebSearch sulla «Guttmann curse»: le fonti la presentano come leggenda.
- **Perché non basta**: la formula esatta non risulta documentata in modo solido; con «secondo la leggenda» il fatto sarebbe sicuro, ma ho preferito non costruire una voce su un aneddoto.

#### Berlusconi (B)
- **Definizione proposta**: «Imprenditore e presidente del Milan dal 1986 al 2017, con cinque Coppe dei Campioni/Champions League vinte (1989, 1990, 1994, 2003, 2007).»
- **Affermazione incerta**: «presidente dal 1986 al 2017» come periodo continuo.
- **Cercato**: WebSearch sulla storia del Milan e sull'elenco dei presidenti; i cinque titoli europei risultano confermati.
- **Perché non basta**: l'elenco dei presidenti consultato mostra interruzioni (periodi in cui compaiono altri nomi, tra il 2004 e il 2006 e tra il 2008 e il 2012), che non ho potuto chiarire. Recuperabile togliendo ogni estremo di mandato e tenendo solo i cinque titoli.

#### Cardiff City (C)
- **Definizione proposta**: «Club gallese che nel 1927 vinse la FA Cup, unico club non inglese a riuscirci, battendo 1-0 l'Arsenal a Wembley.»
- **Affermazione incerta**: la dinamica e il minuto del gol decisivo.
- **Cercato**: WebSearch sulla finale del 1927: risultato concorde, dinamica no (scivolata del portiere al 73' secondo una fonte, gol «negli ultimi cinque minuti» e gomito del portiere secondo un'altra).
- **Perché non basta**: i dettagli del gol si possono togliere, ma il club è già da Difficile (club di seconda fascia) e la voce non era necessaria per la quota.

#### Casillas (C)
- **Definizione proposta**: «Portiere e capitano della Spagna campione del mondo nel 2010, subì solo due gol in tutto il torneo.»
- **Affermazione incerta**: «solo due gol subiti».
- **Cercato**: WebSearch su Casillas ai Mondiali 2010 (en.wikipedia.org, inside.fifa.com, goal.com, beinsports.com): confermati la fascia di capitano, cinque partite senza reti e il premio di miglior portiere.
- **Perché non basta**: il totale dei gol subiti compare in una sola fonte (una presentazione su slideshare.net); serve una seconda fonte (relazione tecnica FIFA).

#### Chinaglia (C)
- **Definizione proposta**: «Centravanti della Lazio campione d'Italia nel 1973-74, capocannoniere del torneo, poi bandiera dei New York Cosmos.»
- **Affermazione incerta**: la premessa iniziale («capocannoniere azzurro») non regge: in Nazionale ha 14 presenze e 4 gol. Il numero dei gol con i Cosmos è discordante: 193 (en.wikipedia.org), 243 (un'altra fonte) e 262 (foxnews.com).
- **Cercato**: WebSearch (en.wikipedia.org, foxnews.com, nycosmos.com, goal.com): confermati lo scudetto 1973-74, i 24 gol da capocannoniere e il passaggio ai Cosmos nel 1976.
- **Perché non basta**: la parte sicura (Lazio 1973-74, 24 gol) è usabile, ma la definizione non può avere cifre dei Cosmos.

#### Camerun 1990 (C)
- **Definizione proposta**: «Nazionale africana dei quattro gol di Milla all'Inghilterra nel 1990.»
- **Affermazione incerta**: la premessa era sbagliata: i quattro gol di Milla nel Mondiale 1990 furono due alla Romania e due alla Colombia, non all'Inghilterra.
- **Cercato**: WebSearch sul Camerun a Italia '90: confermato che fu la prima Nazionale africana ad arrivare ai quarti di finale.
- **Perché non basta**: la definizione va riscritta da zero sul fatto sicuro; non l'ho fatto per non aggiungere una quarta Nazionale al lotto.

### Scartati per altri motivi (i fatti sono confermati)

- **Bennaceur / Ali Bin Nasser (B)**: arbitro tunisino della «mano de Dios» (Argentina-Inghilterra 1986, confermato). Scartato perché da Difficile. Grafie da inserire come varianti: Bennaceur, Bin Nasser, Ben Nasser.
- **Chelsea (C)** e **Allianz Arena (A)**: finale di Champions League 2012 (19/5/2012, Bayern-Chelsea 1-1, 4-3 ai rigori per il Chelsea, Allianz Arena di Monaco di Baviera) e inaugurale del Mondiale 2006 (Germania-Costa Rica 4-2) confermati; non usati per non appesantire il lotto di club e stadi.

### Punti di attenzione nelle voci consegnate

Fatti dove le fonti divergono su un dettaglio; nelle definizioni non compare il dettaglio discusso.

- **Collina**: IFFHS e FIFA danno sei titoli di fila (1998-2003); una fonte secondaria allunga l'arco al 2005 (scartata).
- **Abidal**: le date di scoperta e operazione del tumore (15 e 17 marzo 2011) non coincidono tra le fonti e non sono usate; una pagina del Barça dice che la fascia gli fu data da Puyol e Xavi, le altre da Puyol.
- **Čech**: una pagina di fourfourtwo.com dà il 2008 in un passaggio (probabile refuso); tutte le altre indicano il 14/10/2006 e il rientro nel 2007.
- **Camp Nou**: il minuto del gol di Vandenbergh è dato come 62', 63' o 64' a seconda della fonte; non è usato.
- **Costa Rica**: il punteggio dei rigori con la Grecia (5-3 o 5-4) differisce; non è usato.
- **Cafu**: la formula «unico ad aver giocato tre finali mondiali» (FIFA, 2002) non vale più dopo le finali 2014, 2022 e 2026 di Messi; l'ho sostituita con «tre finali consecutive».
- **Blatter**: la fine formale del mandato è ambigua (dimissioni annunciate il 2/6/2015, squalifica a dicembre 2015); la definizione cita solo l'inizio (1998) e l'annuncio del 2015.
- **Cartellini**: secondo history.com ai Mondiali 1970 non fu mostrato nessun cartellino rosso (il primo è del 1974); la definizione dice solo che furono introdotti nel 1970.
- **Coppa Intercontinentale**: alcune fonti dicono che la Coppa del mondo per club FIFA ebbe una prima edizione già nel 2000, in parallelo; la definizione dice «sostituita nel 2005».
- **Coverciano**: l'inaugurazione del 6/11/1958 è confermata; non lo è la data dei primi corsi allenatori, che la definizione non cita.

### Lettere D-F
Candidati o dettagli scartati perché i fatti non sono stati confermati (o le fonti discordano). **Nessuno di questi è nel file `D-F.json`.**
Le ricerche sono state fatte solo con WebSearch (sintesi con link): WebFetch non ha raggiunto nessun sito (en.wikipedia.org, it.wikipedia.org, uefa.com, rsssf.org: errore di rete «host non risolto»), quindi nessuna pagina è stata letta per intero e, per i numeri, ho usato soltanto cifre su cui concordavano più ricerche. Le definizioni proposte sono ricostruite dagli appunti.

### Candidati non confermati

#### Falcão, gol al Brasile-Italia 1982 (F)
- **Definizione proposta**: «Centrocampista brasiliano, autore del gol del 2-2 contro l'Italia nel Mondiale 1982 e poi “ottavo Re di Roma”.»
- **Affermazione incerta**: che Falcão abbia segnato il 2-2 (minuto compreso) nella partita del Sarrià del 5/7/1982.
- **Cercato**: WebSearch con «Falcão Roma ottavo re di Roma scudetto 1983 Brasile 1982 gol Italia Sarrià 2-2». La sintesi conferma il soprannome e lo scudetto 1982-83, ma dice di non poter confermare il gol (e correggeva la premessa del 2-2 come risultato finale: finì 3-2 per l'Italia).
- **Perché non basta**: nessuna pagina letta con il gol. La voce nel lotto usa solo soprannome e scudetto 1983.

#### Davids, finale di Champions League 1995 (D)
- **Definizione proposta**: «Centrocampista olandese che vinse la Champions League 1995 con l'Ajax e giocò con occhialini protettivi.»
- **Affermazione incerta**: che Davids abbia giocato la finale di Vienna del 24/5/1995 (Ajax-Milan 1-0).
- **Cercato**: WebSearch su formazioni della finale: confermati risultato e gol di Kluivert, ma la ricerca non restituisce la formazione.
- **Perché non basta**: non confermato. In più, sull'origine del soprannome «Pitbull» (Van Gaal) e sull'anno della diagnosi del glaucoma (1995 o 1999) le fonti divergono: nella voce sono usati solo glaucoma, occhialini e soprannome.

#### Del Piero, capocannoniere della Serie B 2006-07 (D)
- **Definizione proposta**: gancio aggiuntivo «capocannoniere della Serie B 2006-07 con 20 gol».
- **Affermazione incerta**: il titolo di capocannoniere (una sintesi lo dà, ma non ho trovato la classifica marcatori).
- **Perché non basta**: una sola fonte per il titolo; la voce usa solo la permanenza in Serie B.

#### Estonia-Scozia 1996, «partita a una sola squadra» (E)
- **Definizione proposta**: «Nazionale baltica che nel 1996 a Tallinn non scese in campo contro la Scozia: la gara durò tre secondi e fu rigiocata a Monaco.»
- **Affermazione incerta**: la data (8 o 9 ottobre 1996 a seconda della fonte) e se l'Estonia fosse presente allo stadio all'ora del calcio d'inizio (FourFourTwo: si sarebbe presentata per l'orario originale delle 18.45; Wikipedia: arrivò più tardi nel pomeriggio).
- **Cercato**: WebSearch (fourfourtwo.com, irishtimes.com, 11v11.com, en.wikipedia.org). Confermati: kick-off anticipato dalla FIFA alle 15 per la luce, partita rigiocata a Monaco di Principato l'11/2/1997 con 0-0.
- **Perché non basta**: fatti essenziali concordi, ma con date e dinamica discordanti; scartata anche perché più da Difficile che da Medio.

#### Eto'o, «unico a vincere due triplete» (E)
- **Affermazione incerta**: formule come «unico giocatore con due triplete in club diversi» o «primo a vincerli di fila»: le fonti usano formule diverse (le sintesi lo definiscono «first»/«only»), e «unico» può invecchiare.
- **Perché non basta**: la voce nel lotto dice solo che vinse il triplete nel 2009 con il Barcellona e nel 2010 con l'Inter (fatto non contestato).

#### Emery, numero totale di Europa League (E)
- **Affermazione incerta**: una sintesi riporta una quinta Europa League nel 2026 con l'Aston Villa (3-0 al Friburgo a Istanbul); non l'ho confermata con una seconda ricerca.
- **Perché non basta**: la voce evita ogni conteggio totale e cita solo le tre di fila con un club andaluso (2014-2016) e quella del Villarreal (2021).

#### Dalglish, il «pallonetto» del 1978 (D)
- **Affermazione incerta**: come nacque il gol (pallonetto su Jensen dopo un passaggio di Souness, oppure da un corner corto) e il minuto (64' o 65').
- **Perché non basta**: la voce dice solo che segnò il gol decisivo.

#### Di Canio, durata della squalifica del 1998 (D)
- **Affermazione incerta**: 11 giornate (Sky Sports, Irish Times) oppure otto (una pagina UEFA).
- **Perché non basta**: cifra non usata nella definizione; l'anno del premio FIFA Fair Play è dato come 2001 (per l'episodio del dicembre 2000) da più fonti, ma la voce non lo cita.

#### Delle Alpi, chiusura/demolizione (D)
- **Affermazione incerta**: data di chiusura/demolizione (2006, 2008 o 2009 a seconda della fonte).
- **Perché non basta**: la voce usa solo apertura 1990, Italia '90 e l'uso da parte di Juventus e Torino fino al 2006 (concordi).

#### Facchetti, predecessore alla presidenza dell'Inter (F)
- **Affermazione incerta**: UEFA dice che sostituì Moratti, AFP/Tehran Times parla di Prisco.
- **Perché non basta**: nella voce è usato solo «presidente dal 2004 alla morte, nel 2006» (concorde).

#### Fiorentina, risultato del ritorno 1961 (F)
- **Affermazione incerta**: una pagina FourFourTwo dà 2-0 il ritorno a Firenze, ma l'aggregato 4-1 e RSSSF dicono 2-1.
- **Perché non basta**: la definizione non cita i risultati delle due gare, solo il successo contro i Rangers.

#### Evra, presenze in campo nelle cinque finali (E)
- **Affermazione incerta**: che abbia giocato dall'inizio ognuna delle cinque finali (2004 Monaco, 2008 vinta, 2009 e 2011 perse, 2015 con la Juventus).
- **Cercato**: due ricerche (uefa.com, manutd.com, thescore.com, irishexaminer.com, ongoalsscored.com). UEFA lo dichiara «primo a figurare in quattro finali perse» (2004, 2009, 2011, 2015) e Evra stesso parla di «cinque finali, una sola vinta»; il 2008 è documentato per 120 minuti, il 2015 come titolare. Per 2004, 2009 e 2011 ho solo conferme indirette.
- **Perché non basta**: la voce è nel lotto perché la definizione dice «disputò cinque finali» (confermato da UEFA e dalle sue parole), non «da titolare». Da ricontrollare solo se si vuole il massimo rigore.

### Lettere G-I
Candidati scartati perché i fatti non sono stati confermati (o le fonti discordano). **Nessuno di questi è nel file `G-I.json`.**
Per ogni voce: risposta proposta, definizione proposta, affermazione incerta, che cosa ho cercato, perché non basta.
Le ricerche sono state fatte con WebSearch (sintesi con link). WebFetch non ha raggiunto `inside.fifa.com` né `irishtimes.com` (host non risolti dalla rete della sessione), quindi nessuna pagina è stata letta per intero e non ho insistito su altri siti.
Le definizioni proposte sono ricostruite dai miei appunti: servono a capire l'affermazione incerta, non sono testi pronti.

### Candidati non confermati

#### Gündoğan (G)
- **Definizione proposta**: «Centrocampista tedesco che nella finale di FA Cup 2023 segnò dopo 12 secondi il gol più rapido della storia della finale, poi decisivo nel 2-1 al Manchester United.»
- **Affermazione incerta**: il tempo esatto (12 o 13 secondi) e il carattere di «gol più veloce di sempre», che un nuovo gol potrebbe superare.
- **Cercato**: WebSearch con parole inglesi (premierleague.com, thefa.com e foxsports.com dicono 12 secondi; flashscore.com e tntsports.co.uk dicono 13; il precedente primato era di Louis Saha, 25 secondi nel 2009).
- **Perché non basta**: cifra non unanime; senza cifre la voce resterebbe valida («segnò dopo pochi secondi il gol più veloce della storia della finale»), ma il «più veloce» è un primato che può invecchiare. Recuperabile con una formula senza numeri.

#### Goycochea (G)
- **Definizione proposta**: «Portiere argentino che a Italia '90, subentrato all'infortunato Pumpido, parò rigori ai quarti con la Jugoslavia e in semifinale con l'Italia.»
- **Affermazione incerta**: quali rigori parò (contro l'Italia: Donadoni, Serena o tutti e due? Secondo una sintesi in semifinale la serie era 3-3 prima della parata su Donadoni e il rigore di Maradona sarebbe stato «decisivo», in contrasto con la sequenza che ricordo; contro la Jugoslavia una fonte dice che sbagliarono Maradona e Troglio, nessuna conferma sulle parate di Brnović e Hadžibegić), il totale delle parate (una fonte parla di quattro) e in quale partita si fece male Pumpido (Unione Sovietica per la maggioranza, Camerun per un solo articolo).
- **Cercato**: WebSearch (fifa.com, en.wikipedia.org, fourfourtwo.com, espndeportes.espn.com, perfil.com): confermato solo che parò rigori sia nei quarti sia in semifinale.
- **Perché non basta**: i dettagli dei singoli rigori non sono confermati. La forma generica («parò rigori sia ai quarti sia in semifinale») regge ed è recuperabile; non l'ho consegnata perché la lettera G era già oltre la quota.

#### Intertoto (I)
- **Definizione proposta**: «Torneo estivo organizzato dalla UEFA dal 1995 al 2008 come via d'accesso alla Coppa UEFA, vinto nel 1999 anche dalla Juventus.»
- **Affermazione incerta**: la vittoria della Juventus nel 1999.
- **Cercato**: WebSearch su UEFA Intertoto Cup (en.wikipedia.org, rsssf.org, uefa.com): confermati inizio UEFA nel 1995, formati e chiusura dopo l'edizione 2008, ma nessun risultato cita la Juventus.
- **Perché non basta**: senza il dettaglio sulla Juventus la voce sarebbe una domanda da Difficile.

### Fatti non confermati che ho tolto dalle voci consegnate (le voci reggono senza)
- **Hiddink**: la semifinale della Russia a Euro 2008 non è stata confermata (Corea del Sud 2002 e Australia 2006 sì). La voce Hiddink non è comunque nel lotto (vedi sotto).
- **Gullit**: nessuna fonte trovata dice che segnò nella finale di Euro 88; la voce non lo afferma.
- **Insigne**: il soprannome «Il Magnifico» non risulta nelle fonti trovate; la voce non lo usa.
- **Graziani**: «gemello del gol» con Pulici al Torino e infortunio alla spalla non confermati (l'uscita dopo circa sette minuti sì).
- **Highbury**: l'ultima partita (contro il Wigan) non è stata confermata; la voce dice solo dal 1913 al 2006, confermato.
- **Gascoigne**: il passaggio alla Lazio non compare nelle fonti trovate; la voce non lo usa.
- **Ibrahimović**: la distanza della rovesciata varia tra 30 e 40 yard secondo le fonti; la voce dice solo «da lontano».
- **Grosso**: minuto del gol 118' (una pagina FIFA) o 119' (la maggioranza): la voce non lo usa.

### Scartati per duplicati o per rimandi tra voci (non sono dubbi sui fatti)
- **Hellas Verona (H)**: stessa entità e stesso fatto (scudetto 1984-85, Bagnoli, Briegel, Elkjær) della voce «Verona» già in `U-Z.json`.
- **Grecia (G)**: Euro 2004 è già il fatto della voce «Rehhagel» in `Q-T.json`, la cui definizione nomina la Grecia (rimando che avrebbe svelato la risposta).
- **Hoeneß (H)**: già presente come «Uli Hoeneß» in `U-Z.json` (stessa persona).
- **Hiddink (H)**: la definizione della voce «PSV» in `N-P.json` nomina Hiddink, che avrebbe svelato la risposta nello stesso mazzo.

### Verificati ma non consegnati (oltre la quota)
- **Gerrard (G)** e **Graziani (G)**: fatti confermati; le voci complete (con fonti) sono in `/tmp/claude-0/s/465820721476/scratchpad/lavoro-media-G-I/extra-verificate.json` e possono essere aggiunte su richiesta.

### Lettere J-M
Candidati scartati perché i fatti non sono stati confermati (o perché la definizione non reggeva). **Nessuno di questi è nel file `J-M.json`.**
Per ogni voce: risposta proposta, definizione proposta, affermazione incerta, che cosa ho cercato, perché non basta.
Le definizioni proposte sono ricostruite dalle mie note di lavoro: servono a capire l'affermazione incerta, non sono testi pronti per il gioco.

**Limite del metodo.** Tutte le verifiche sono state fatte con WebSearch (risposte sintetizzate, con link). WebFetch non ha funzionato in questa sessione
(`en.wikipedia.org` non si risolve: ENOTFOUND, e non ho riprovato su altri domini): nessuna pagina è stata letta per intero. Nel campo `verifica` i domini citati
sono quelli comparsi tra i risultati delle ricerche. Le cifre e gli anni delle definizioni sono quelli su cui le fonti concordavano; dove divergevano ho tolto il dato.

### Candidati non confermati

#### Borussia Mönchengladbach (M)
- **Definizione proposta**: «Club della Renania che negli anni '70 vinse cinque campionati tedeschi e la Coppa UEFA 1975, ma nel 1977 perse a Roma la finale di Coppa dei Campioni contro il Liverpool.»
- **Affermazione incerta**: gli anni dei cinque titoli (1970, 1971, 1975, 1976, 1977).
- **Cercato**: WebSearch su titoli e coppe (uefa.com, bundesliga.com, en.wikipedia.org): confermati «cinque titoli negli anni '70», il primo nel 1970, l'ultimo nel 1977, Coppa UEFA 1975 e 1979, finale di Coppa dei Campioni 1977 persa 3-1 a Roma con il Liverpool.
- **Perché non basta**: i titoli del 1971, 1975 e 1976 non risultano affermati uno per uno nelle sintesi; la voce era comunque al confine Medio/Difficile e non serviva per la quota.

#### Moore: «bandiera del West Ham» (M)
- **Affermazione incerta**: la formula «bandiera del West Ham» (durata della carriera e presenze) non è comparsa nelle ricerche sul braccialetto di Bogotà.
- **Cercato**: WebSearch su Bobby Moore, 1966 e Bogotà (en.wikipedia.org, fifamuseum.com): confermati il braccialetto (maggio 1970) e il ruolo di capitano del 1966.
- **Perché non basta**: ho tolto il riferimento al West Ham dalla definizione; la voce «Moore» nel lotto poggia solo sui fatti confermati.

#### Libertadores, origine del nome (L)
- **Affermazione incerta**: «intitolato agli eroi dell'indipendenza sudamericana».
- **Cercato**: WebSearch sulla prima edizione (en.wikipedia.org, rsssf.org, espndeportes.espn.com): confermati Peñarol primo vincitore, il nome originale Copa de Campeones de América e il cambio in Copa Libertadores nel 1965.
- **Perché non basta**: nessuna fonte trovata spiega l'origine del nome; la definizione usa solo il nome originale, l'anno 1960, il 1965 e il Peñarol.

#### Mourinho, «primo allenatore a vincere tutte e tre le coppe UEFA» (M)
- **Affermazione incerta**: la parola «primo».
- **Cercato**: WebSearch (uefa.com, espn.com, portugalresident.com): le fonti dicono che con la Conference League 2022 fu il primo allenatore a vincere un trofeo europeo con quattro club diversi e il **terzo** a vincere le tre coppe principali.
- **Perché non basta**: la definizione consegnata cita solo i fatti sicuri (Champions League 2004 e 2010, Conference League 2022).

#### Moreno, aeroporto e pena (M)
- **Affermazione incerta**: luogo preciso dell'arresto del 2010 (aeroporto JFK) ed entità della condanna (28 mesi, due anni e mezzo, 26 mesi in carcere).
- **Cercato**: WebSearch (en.wikipedia.org, espn.com, goal.com): arresto a New York nel 2010 con circa sei chili di eroina, patteggiamento, condanna; una sintesi sbaglia l'anno (scrive 2002).
- **Perché non basta**: nella voce consegnata resta solo «arrestato negli Stati Uniti per traffico di eroina»; nessuna cifra.

### Scartati per altri motivi (i fatti sono confermati)

- **Marsiglia (M)**: finale di Coppa dei Campioni 26/5/1993 a Monaco di Baviera (Marsiglia-Milan 1-0, gol di testa di Boli, primo club francese campione d'Europa; scandalo VA-OM con titolo revocato e retrocessione amministrativa). Scartato perché la stessa entità è già nel gioco come **«Olympique Marsiglia» alla O** (`N-P.json`), con lo stesso fatto.
- **Leicester City (L)**: titolo 2015-16, quota 5000 a 1, Ranieri in panchina (confermato da skysports.com ed espn.com). Scartato: stesso fatto della voce **Ranieri alla R** (`Q-T.json`).
- **Liverpool (L)**: finale di Champions League 2005 a Istanbul (Milan 3-0 al riposo, 3-3, rigori 3-2 con parate di Dudek). Scartato: stesso fatto della voce **Gerrard alla G** (`G-I.json`).
- **Pat Jennings (J)**: 119 presenze con l'Irlanda del Nord, ultima partita ai Mondiali 1986 contro il Brasile nel giorno del suo 41º compleanno (tottenhamhotspur.com, rsssf.org); il primato di presenze è stato superato da Steven Davis nel 2020, quindi la formula «record» sarebbe invecchiata. Scartato perché da Difficile.
- **Juventus, finale 1985 a Bruxelles (J)**: la voce Juventus consegnata usa il tris dei trofei UEFA e non cita la serata dell'Heysel (la tragedia ha già una voce alla H, `G-I.json`).
- **Mbappé, Modrić, Milan, Manchester United (M)**: non usati per non ripetere fatti già presenti in altre voci (Champions League 2018/2022, Pallone d'Oro, finali 1963/1969/1999, Monaco 1958) e perché nomi che sa chiunque.
- **Klinsmann, Koeman, Kluivert, Kanté, Kane (K)**: non usati per fare spazio a profili più distintivi; nessun dubbio sui fatti.

### Punti di attenzione nelle voci consegnate

Fatti dove le fonti divergono su un dettaglio, o rischi di invecchiamento; nelle definizioni non compare il dettaglio discusso.

- **Klose**: il sorpasso su Ronaldo (16º gol, 7-1 al Brasile, 2014) è confermato; una pagina riporta però che nel 2026 Messi sarebbe arrivato a 19 gol mondiali (fonte unica, non verificata). La definizione parla solo del sorpasso del 2014, non di «primato».
- **Keegan** (riserva) e **Mazzola** (riserva): alcune fonti (Boston Globe e liverpoolfc.com per Keegan; sky.it e uefa.com per Mazzola) segnalano la morte nel 2026. Le definizioni sono al passato e non ne dipendono.
- **Jacquet**: la data dell'addio (12 o 13 luglio 1998) e l'inizio del mandato (dicembre 1993) variano; la definizione usa «dal 1993» e «subito dopo».
- **James Rodríguez**: nelle sintesi la cifra del trasferimento al Real Madrid era discordante (siti secondari); non è usata.
- **Papin**: la cifra del trasferimento al Milan (10 o 10,8 milioni di sterline) e la data del Pallone d'Oro (22 o 24 dicembre 1991) divergono; non usate.
- **Libertadores**: l'aggregato della finale 1960 (2-1 o 3-1 «ai punti») varia; non usato.
- **Kuwait**: i giocatori si fermarono credendo a un fischio dagli spalti (versione di più fonti, ma non unanime sul modo); la definizione dice solo che lo sceicco scese in campo e il gol fu annullato.
- **Lazio** e **Leeds United**: contengono «ultima/ultimo» (ultima Coppa delle Coppe, ultima First Division): sono fatti chiusi, che non possono cambiare. L'avviso del validatore resta.
- **Marocco**: «prima africana in semifinale» è un fatto storico che non invecchia, anche se altre squadre africane dovessero ripetere l'impresa.
- **Maracanã**: il risultato del Santos-Vasco da Gama del 19/11/1969 (1-1 per alcune fonti, 0-1 per una) varia; non usato.
- **Meazza**: la data dell'intitolazione dello stadio (3/3/1980 per più fonti, 21/8/1980 per una rivista turca) varia; la definizione dice solo «nel 1980».
- **Matthäus**: il record di 25 partite mondiali citato da fifa.com è stato superato (Messi); la definizione parla solo di cinque Mondiali.
- **Milla**: l'età esatta nel 1994 (42 anni e 39 giorni, oppure 42 anni e un mese) varia; la definizione dice «42».
- **Müller**: la definizione contiene «der Bomber», che quindi non può essere variante.
- **Moreno**: la squalifica di Totti per doppia ammonizione e il gol di Tommasi annullato risultano da en.wikipedia.org, goal.com ed espn.com; alcuni dettagli (minuti) variano e non sono usati.

### Lettere N-P
Candidati scartati o parti di definizione lasciate fuori perché i fatti non sono stati confermati (o le fonti discordano). **Nessuno di questi è nel file `N-P.json`.**
Tutte le ricerche sono state fatte con WebSearch (sintesi con link): WebFetch non ha raggiunto en.wikipedia.org né treccani.it (host non risolti dalla rete della sessione), quindi nessuna pagina è stata letta per intero.

### Candidati non confermati o non usati

#### Nya Ullevi (N) — scartato per duplicato, fatti confermati
- **Definizione proposta**: «Stadio di Göteborg che ospitò la finale dell'Europeo 1992 e quella della Coppa delle Coppe 1983, vinta ai supplementari da una squadra scozzese.»
- **Esito**: i fatti sono confermati (uefa.com, en.wikipedia.org), ma un altro lotto (`U-Z.json`, risposta «Ullevi») ha già la stessa entità: tolto dal mio lotto per la regola «una sola volta».

#### Nordahl, oro olimpico 1948 (N)
- **Affermazione incerta**: che Nordahl abbia vinto l'oro olimpico a Londra 1948 con la Svezia (l'avevo pensato come ulteriore indizio).
- **Cercato**: WebSearch su Nordahl, Gre-No-Li e capocannoniere: le fonti confermano i cinque titoli di capocannoniere e il trio, non l'oro olimpico.
- **Perché non basta**: non confermato in questa sessione; la definizione usa solo i cinque titoli di capocannoniere (1949-50, 1950-51, 1952-53, 1953-54, 1954-55), anch'essi con gol stagionali discordanti tra le fonti (non usati).

#### Nedvěd, numero di ammonizioni nel 2003 (N)
- **Affermazione incerta**: se la squalifica per la finale 2003 derivasse dalla terza ammonizione stagionale (Irish Times) o da due gialli nella stessa semifinale (RTÉ, WorldSoccer).
- **Perché non basta**: fonti discordanti; la definizione dice solo «saltò per squalifica la finale».

#### Newcastle, durata dell'astinenza di trofei (N)
- **Affermazione incerta**: «70 anni» (dal 1955, ultimo trofeo nazionale) oppure «56 anni» (dal 1969, ultimo trofeo maggiore): le fonti usano entrambe le cornici.
- **Perché non basta**: la definizione non cita la cifra, solo la finale di Coppa di Lega 2025 vinta 2-1 sul Liverpool.

#### Oriali, testo esatto della canzone (O)
- **Affermazione incerta**: il verso preciso della canzone «Una vita da mediano» in cui compare Oriali.
- **Cercato**: WebSearch (avvenire.it, inter.it, canzoneitaliana.it, rockol.it): tutte le fonti dicono che il brano cita Oriali; i testi non sono riproducibili nei risultati e non ho letto la pagina del testo. La definizione dice solo «citato da Ligabue nella canzone».
- **Da controllare a mano**: una sintesi parlava di «dedica» e anno 1999; non usati.

#### Özil, importo del trasferimento all'Arsenal (O)
- **Affermazione incerta**: cifra tra 42,4 e 43 milioni di sterline (50 milioni di euro secondo altri).
- **Perché non basta**: fonti discordanti; la definizione dice solo «trasferimento record per il club». «Campione del mondo 2014» non è stato cercato su una pagina specifica (fatto canonico).

#### Platini, «nove gol, record dell'Europeo» (P)
- **Affermazione incerta**: che i nove gol del 1984 siano ancora il massimo di un singolo Europeo.
- **Perché non basta**: le fonti confermano nove gol e il titolo di capocannoniere, non il «record»; la definizione dice solo «capocannoniere con nove gol».

#### Parc des Princes, numero di finali europee ospitate (P)
- **Affermazione incerta**: UEFA dice sei finali di club, un'altra pagina cinque. Non usato. Il risultato della finale Europeo 1960 (URSS-Jugoslavia) non è stato confermato: la definizione cita solo il fatto che l'Europeo 1960 si chiuse nello stadio (uefa.com).

#### Candidati non approfonditi
- **Netzer (N)**, **Nakata (N)**, **Pozzo, Papin, Pagliuca, Perugia 1978-79, Palmeiras, Panathinaikos, Pellegrini, Pioli (P)**, **Oblak, Overath (O)**: valutati come possibili, non ricercati perché la quota era già coperta con voci verificate. Nessun dubbio sui fatti, solo non lavorati.

### Lettere Q-T
Candidati scartati perché i fatti non sono stati confermati (o le fonti discordano). **Nessuno di questi è nel file `Q-T.json`.**
Per ogni voce: risposta proposta, definizione proposta, affermazione incerta, che cosa ho cercato, perché non basta.
Le definizioni proposte sono ricostruite dalle mie note di lavoro: servono a capire l'affermazione incerta, non sono testi pronti per il gioco.
Tutte le verifiche sono state fatte con WebSearch (sintesi con link). WebFetch non ha raggiunto en.wikipedia.org, fcbarcelona.com e fourfourtwo.com
(host non risolti dalla rete della sessione): nessuna pagina è stata letta per intero, le fonti citate nel campo `verifica` sono quelle che
comparivano nelle sintesi della ricerca.

### Candidati non confermati

#### Sócrates (S)
- **Definizione proposta**: «Centrocampista brasiliano, laureato in medicina e detto «il Dottore», capitano del Brasile del 1982 e fondatore della «Democracia Corinthiana».»
- **Affermazione incerta**: il ruolo di capitano del Brasile al Mondiale 1982 e i dettagli estetici (barba, fascia sui capelli).
- **Cercato**: WebSearch su Sócrates, laurea in medicina, Democracia Corinthiana, Mondiale 1982 (en.wikipedia.org, goal.com, elgrafico.com.ar, bleacherreport.com).
- **Perché non basta**: la laurea in medicina e la Democracia Corinthiana risultano confermate, ma nessuna sintesi conferma la fascia di capitano nel 1982 né gli altri dettagli. Recuperabile togliendo capitano e dettagli estetici; non l'ho usato per non appesantire il lotto di giocatori.

### Affermazioni tolte dalle voci consegnate (le voci reggono senza)

- **Rijkaard (R)**: la premessa «gol di testa» nella finale 1990 non è confermata (UEFA: Rijkaard «ran through» la difesa e segnò al 67'): la definizione non dice come segnò.
- **Rummenigge (R)**: la fascia di capitano nella finale 1982 compare in una sola fonte (per il 1986 ce ne sono due): la definizione dice solo «sconfitto nelle finali del 1982 e del 1986».
- **Rooney (R)**: l'etichetta «gol dei 20 anni di Premier League» compare in una sola fonte (sportskeeda.com): non usata.
- **Quagliarella (Q)**: «il più anziano capocannoniere della storia della Serie A» non è confermato da una fonte esplicita (le sintesi dicono solo «36 anni» e che nessun 36enne aveva avuto una stagione così prolifica): la definizione usa soltanto età, 26 gol e le 11 partite consecutive a segno (record di Batistuta eguagliato il 26/1/2019).
- **Quini (Q)**: sette «Pichichi» in tutto (cinque in Primera, due in Segunda) e durata del sequestro (24 o 25 giorni a seconda delle fonti): la definizione dice «cinque volte capocannoniere della Liga» e «più di tre settimane».
- **Sacchi (S)**: «ex venditore di scarpe» non è confermato (FIFA dice solo che lavorò nell'azienda calzaturiera del padre): non usato.
- **Trapattoni (T)**: «unico allenatore a vincere il campionato in quattro Paesi» è dato in modo discorde (una fonte parla di sei allenatori, un'altra di quattro): la definizione dice solo «in quattro Paesi diversi». Una Coppa delle Coppe da allenatore non risulta nelle fonti viste (da giocatore, con il Milan, 1968): non citata.
- **Torino (T)**: «cinque scudetti consecutivi» (1943 e 1946-49, con la guerra di mezzo) è contato in modo diverso dalle fonti: non citato.
- **Rigore (R)**: l'idea di McCrum è datata 1890 o 1891 e la regola è numerata 13 o 14 a seconda delle fonti: la definizione cita solo l'approvazione del 2 giugno 1891.
- **Roberto Carlos (R)**: la distanza della punizione varia tra 33 e 36 metri secondo le fonti: la definizione dice «oltre trenta metri».
- **Schweinsteiger (S)**: la ferita sotto l'occhio è causata da un gomito o da un pugno di Agüero secondo le fonti, e il minuto varia: la definizione non lo dice.
- **Tapie (T)**: la pena scontata (165 giorni o cinque mesi) è discorde: non citata.
- **Terry (T)**: una fonte dice che lo scivolone fu sul quinto rigore, le altre non lo precisano: non citato.
- **Reims (R)**: una pagina UEFA lascia intendere che Fontaine sia arrivato al Reims per la stagione 1958-59, altre fonti lo danno già nel 1956: la definizione non cita giocatori.

### Scartati per altri motivi (i fatti sono confermati)

- **Stoichkov (S)**: Pallone d'Oro 1994 e 6 gol al Mondiale 1994 (a pari merito con Salenko) confermati; non usato perché il lotto aveva già abbastanza giocatori. Recuperabile.
- **Russia (R)** e **Quique Setién (Q)**, **Sívori (S)**, **Telstar (T)** sono consegnate come riserve (una per lettera).
- **Rensenbrink, Rivelino, Rivaldo, Ronaldinho, Rossi, Rattín (R)**, **Shearer, Shilton, Sneijder (S)**, **Tomaszewski, Tévez, Toldo (T)**: pensati come candidati ma non ricercati, perché la quota era già coperta da voci più sicure.

### Punti di attenzione nelle voci consegnate

- **Livello al confine Medio/Difficile**: Quini, Quique Setién, Rizzoli, Rocco, Reims, Svezia (finale 1958), Shakhtar Donetsk, Sívori, Tapie, Tunisia, Telstar, Rigore (troppo facile più che troppo difficile).
- **Definizioni di altri lotti che citano risposte di questo lotto** (possibile suggerimento incrociato nella stessa partita): Ecuador e Lusail citano Qatar; Fontaine cita Reims; Lineker e Pochettino citano Tottenham; Danimarca e Vavá citano Svezia; Delle Alpi, Gascoigne, Law e Waddle citano Torino; Klopp, Udo Lattek e Yann Sommer citano Russia (sono corrispondenze di stringa: alcune possono essere false piste, es. «collina di Superga»).

### Lettere U-Z
Candidati e dettagli scartati perché i fatti non sono stati confermati (o le fonti discordano). **Nessuno di questi è nel file `U-Z.json`.**
Per ogni voce: risposta proposta, definizione proposta, affermazione incerta, che cosa ho cercato, perché non basta.
Le definizioni proposte sono ricostruite dalle mie note di lavoro: servono a capire l'affermazione incerta, non sono testi pronti per il gioco.
Le ricerche sono state fatte con WebSearch (risposte sintetizzate, con link). WebFetch non ha raggiunto en.wikipedia.org (host non risolto dalla rete della sessione) e non ho riprovato su altri siti: **nessuna pagina è stata letta per intero**, i campi `verifica` indicano i domini citati dalle sintesi.

Nessun candidato è stato scartato per intero perché non confermato: dove un dettaglio non reggeva, l'ho tolto dalla definizione e la voce è rimasta nel lotto sui fatti sicuri. I dettagli tolti sono qui sotto.

### Dettagli non confermati (tolti dalle definizioni)

#### Van Basten (V) — tre Palloni d'Oro
- **Definizione proposta**: «Centravanti olandese, Pallone d'Oro nel 1988, 1989 e 1992, autore della volée nella finale dell'Europeo 1988.»
- **Affermazione incerta**: gli anni dei tre Palloni d'Oro e il ritiro nel 1995 per la caviglia.
- **Cercato**: WebSearch su volée del 1988, Palloni d'Oro e ritiro; sono usciti solo il premio di calciatore europeo 1988 e il gol di Monaco (uefa.com, irishtimes.com).
- **Perché non basta**: nessuna seconda ricerca sul solo palmarès individuale; la voce consegnata usa soltanto la volée (25/6/1988, Olanda-URSS 2-0, cross di Mühren, 54').

#### Xavi (X) — quarta Champions League nel 2015
- **Definizione proposta**: «Centrocampista con quattro Champions League (2006, 2009, 2011, 2015) con il Barcellona.»
- **Affermazione incerta**: il 2015.
- **Cercato**: uefa.com, en.wikipedia.org: confermati 2006, 2009 e 2011 e il premio di miglior giocatore dell'Europeo 2008; nessuna fonte trovata per la finale del 2015.
- **Perché non basta**: la voce consegnata cita solo Europeo 2008, Mondiale 2010 ed Europeo 2012.

#### Xabi Alonso (X) — gol da metà campo con il Luton
- **Definizione proposta**: «…segnò dalla propria metà campo in FA Cup contro il Luton nel 2006.»
- **Affermazione incerta**: l'episodio non compare in nessuna fonte trovata.
- **Cercato**: WebSearch (uefa.com, liverpoolfc.com): confermato il gol del 3-3 a Istanbul 2005 ribattendo il proprio rigore parato da Dida.
- **Perché non basta**: la voce usa solo Istanbul.

#### Zico (Z) — rigore sbagliato con la Francia nel 1986
- **Definizione proposta**: «…nel 1986 sbagliò un rigore ai quarti di finale con la Francia.»
- **Affermazione incerta**: la parte «sbagliò un rigore» compare in una sola fonte (una scheda del Flamengo); le altre dicono solo che il Brasile uscì ai rigori.
- **Cercato**: en.wikipedia.org, fourfourtwo.com, flamengo.com.br.
- **Perché non basta**: una sola fonte; la voce usa Flamengo, Brasile 1982, arrivo in Italia nel 1983 (Udinese, 1983-85).

#### Seeler (U) — capitano nel 1966 e «una sola maglia»
- **Definizione proposta**: «Capitano della Germania Ovest nella finale del 1966, giocò sempre nell'Amburgo.»
- **Affermazione incerta**: nessuna fonte trovata lega Seeler alla fascia di capitano nella finale; inoltre una partita con il Cork Celtic nel 1978 (un match della League of Ireland, secondo Wikipedia) incrina la formula «una sola maglia»; le fonti divergono anche sull'anno di arrivo all'Amburgo (1953 o 1954).
- **Cercato**: uefa.com, bundesliga.com, hsv.de, en.wikipedia.org.
- **Perché non basta**: la voce dice «Bandiera dell'Amburgo», rifiuto dell'Inter nel 1961 (una sola cifra, un milione di marchi, ricorre in più fonti ma varia in una) e quattro Mondiali.

#### Urs Meier (U) — finale di Champions League 2003
- **Definizione proposta**: «…arbitro della finale Milan-Juventus del 2003.»
- **Affermazione incerta**: l'arbitro della finale di Manchester.
- **Cercato**: WebSearch su Urs Meier (fourfourtwo.com, irishexaminer.com, swissinfo.ch): confermato solo Inghilterra-Portogallo del 2004 (gol di Campbell annullato, minacce, protezione della polizia).
- **Perché non basta**: nessuna fonte sulla finale del 2003.

#### Upamecano (U) — Mondiale 2022
- **Definizione proposta**: «…finalista ai Mondiali 2022 con la Francia, titolare in semifinale.»
- **Affermazione incerta**: presenze al Mondiale 2022.
- **Cercato**: espn.com, bundesliga.com: confermati solo l'acquisto dal Lipsia (annunciato nel febbraio 2021, effettivo dal 1/7/2021, clausola da 42,5 milioni) e le semifinali di Champions League con il Lipsia.
- **Perché non basta**: la voce usa solo trasferimento e semifinale con il Lipsia.

#### Vogts (V) — soprannome «Terrier» e «una sola maglia»
- **Definizione proposta**: «Difensore detto «il Terrier», bandiera del Borussia Mönchengladbach.»
- **Affermazione incerta**: il soprannome e l'esclusività del club.
- **Cercato**: bundesliga.com (conferma Cruijff nel 1974, titolo europeo del 1996 da CT, Bundesliga e Coppa UEFA con il Gladbach).
- **Perché non basta**: né il soprannome né la carriera in un solo club sono confermati.

#### Wenger (W) — soprannome «le Professeur»
- **Definizione proposta**: «…detto «le Professeur», rimase 22 anni all'Arsenal.»
- **Affermazione incerta**: il soprannome (compare di sfuggita in un solo articolo).
- **Cercato**: premierleague.com, nbcsports.com, sportskeeda.com.
- **Perché non basta**: la voce usa 1996-2018, tre campionati e sette FA Cup (fonti concordi).

#### Wimbledon (W) — soprannome «Crazy Gang»
- **Affermazione incerta**: non verificato nella sessione; compare solo tra le varianti accettate, non nella definizione.

#### Villas-Boas (V) — Dakar
- **Affermazione incerta**: anno e dinamica del Rally Dakar (le due fonti non concordano); non usato.

#### Weah (W) — gol solitario al Verona (1996)
- **Affermazione incerta**: nessuna fonte trovata nelle ricerche; la voce usa Pallone d'Oro 1995 e presidenza della Liberia (2018-2024).

### Scartati per altri motivi (i fatti sono confermati)

- **Unai Emery (U)**: tre Europa League di fila con il Siviglia (2014-2016) e una con il Villarreal (2021) confermate (uefa.com, guinnessworldrecords.com; un quinto titolo con l'Aston Villa nel 2026 è riportato da più fonti). Scartato perché la risposta «Emery» è già nel lotto `D-F.json`.
- **Ullevi (U)**: stadio di Göteborg, finale Euro 1992 (Danimarca-Germania 2-0) e finale Coppa delle Coppe 1983 (Aberdeen-Real Madrid 2-1 d.t.s.) confermate. Già preso come «Nya Ullevi» in `N-P.json`.
- **Hellas Verona (V)**: scudetto 1984-85 con Bagnoli, Elkjær e Briegel confermato. Già preso come «Hellas Verona» in `G-I.json`.
- **Uli Hoeneß (U)**: campione del mondo 1974, condannato il 13/3/2014 a tre anni e sei mesi, rigore alto nella finale dell'Europeo 1976. Già preso come «Hoeness» in `G-I.json`.
- **UEFA Nations League (U)**: già preso come «Nations League» in `N-P.json`.
- **Billy Wright (W)**: confermati 105 presenze, 90 da capitano, primo a 100 presenze in Nazionale (aprile 1959), una sola squadra di club (Wolverhampton): da Difficile più che da Medio.
- **Wembley, Wanda Metropolitano, Wolverhampton (W)** e **Xamax, Xolos, Xerez (X)**, **Yekini, Yeboah, Tielemans (Y)**, **Zamparini, Zamora, Zenga, Zubizarreta, Zanetti (Z)**, **Urawa, Utrecht, Ulivieri, Ujpest (U)**: valutati e non approfonditi (livello Difficile o varietà del lotto).

### Punti di attenzione nelle voci consegnate

Fatti dove le fonti divergono su un dettaglio; nelle definizioni non compare il dettaglio discusso.

- **Uruguay**: minuti dei gol (66'/67' e 79'/80') e affluenza (155.000-200.000) variano; non usati.
- **UEFA**: membri al congresso fondativo (25 o 31) e fine del mandato di Platini (2015 o 2016) variano; non usati. Voto del 2007: 27 a 23 (UEFA), due schede nulle.
- **Umberto Agnelli**: inizio e fine della presidenza della Juventus (1955 o 1956; 1961 o 1962) e l'età (21 o 22 anni) variano; la definizione dice «negli anni '50» e «poco più che ventenne». FIGC: 10/8/1959-7/8/1961 (Wikipedia e juventus.com concordano).
- **Van Gaal**: i rigori con la Costa Rica sono 4-3 per quasi tutte le fonti (una dice 4-2); la definizione non cita il punteggio.
- **Valencia**: nelle ricerche il luogo della finale del 2000 non è comparso; la definizione non lo cita.
- **Vicente Calderón**: anno della rinomina (1971 o 1972) e date della demolizione variano; non usati.
- **West Ham**: minuti dei gol di Hurst e Peters variano; non usati.
- **Wimbledon**: la formula «primo rigore parato in una finale di FA Cup» è data a volte come «a Wembley», a volte in assoluto; non usata.
- **Zoff**: l'imbattibilità in Nazionale è di 1.142 o 1.143 minuti a seconda della fonte; la definizione dice «oltre mille minuti».
- **Zambia**: lo stadio della finale è «Angondjé» o «de l'Amitié» a seconda della fonte; non usato.
- **Yamal**: l'età al gol è 16 anni e 361 o 362 giorni; la definizione dice «16 anni».
- **Urs Meier**: minuto del gol (89' o 90') e numero dei messaggi di minacce (14.000 o 16.000) variano; la definizione dice «migliaia».
- **Shaqiri**: «gol del torneo» è un giudizio giornalistico e non un premio UEFA; non usato.
- **Emery, Waddle, Van Basten**: vedi sopra (fatti non usati o confermati con una sola ricerca).


---

## Livello Difficile

### Lettere A-C
Candidati scartati o dettagli rimossi perché non confermati da almeno due fonti indipendenti. Nessuna di queste voci è nel file `A-C.json`.

### Cherchesov (C)
- Risposta proposta: Cherchesov. Definizione proposta: «Ex portiere russo, passato per il Dinamo Dresda e il Tirol, che da CT portò la Russia ai quarti dei Mondiali 2018.»
- Incerto: le tappe in Germania e Austria da giocatore (presenze, anni, titoli con il Tirol). Il quarto di finale 2018 e le 39 presenze in nazionale risultano confermati, ma le ricerche non hanno dato una fonte chiara sugli anni di Innsbruck e Dresda; alcuni risultati riguardavano un omonimo (portiere del 1994).
- Cercato: Wikipedia (en), ESPN, FIFA, UEFA. Non basta per una voce Difficile con il dettaglio di carriera.

### Cecoslovacchia (C) — non dubbio sui fatti, scartata per livello
- Definizione: «Nazionale che vinse l'Europeo 1976 a Belgrado ai rigori contro la Germania Ovest, con il «cucchiaio» di Panenka.» Fatti confermati (UEFA: 2-2 dopo i supplementari, 5-3 ai rigori, Hoeneß fuori, Panenka). Scartata perché troppo nota (livello Medio).

### Dettagli rimossi da voci già nel lotto (non confermati o contestati)
- Abedi Pelé: «tre volte consecutive miglior giocatore africano 1991-93». Per il 1993 le fonti divergono (Étoile d'Or: Yekini primo; France Football: Abedi Pelé). Tolto dalla definizione.
- Argentinos Juniors: «club in cui debuttò Maradona (1976)». Non confermato dalle ricerche; la definizione usa solo Libertadores e Intercontinentale 1985.
- Asprilla: «Coppa delle Coppe 1993 e Coppa UEFA 1995 con il Parma». Le competizioni sono confermate per il Parma, ma non che Asprilla abbia giocato le finali. Tolto.
- Boniek: «tripletta al Belgio ai Mondiali 1982» e «gol al Porto in finale di Coppa delle Coppe 1984». Non confermati dalle ricerche. Tolti.
- Bokšić: «campione d'Europa 1993 con il Marsiglia». In rosa secondo una fonte, ma non verificato se giocò la finale. Tolto dalla definizione.
- Brady: «gol nella finale FA Cup 1979». Non confermato. Tolto.
- Bramall Lane: «stadio più antico del mondo ancora in uso per il calcio professionistico». Le fonti sono in conflitto (Field Mill, Sandygate Road). Tolto; la definizione usa solo 1855 (cricket) e 1889 (Sheffield United).
- Benito Villamarín: anno dell'intitolazione a Villamarín (1961 secondo alcune fonti, 1982 secondo una Wikipedia olandese). Tolto; la definizione usa solo i Mondiali 1982.
- Anconetani: anno di inizio presidenza (1978 per l'acquisto del club, 1982 secondo Goal) e anno di fine (1994). La definizione dice solo «negli anni '80» e la promozione del 1982.
- Al Ahly: terzo posto ai Mondiali per club 2006 e presidenza di El Khatib. Non confermati. Tolti.
- Angola: «unico allenatore africano del torneo» (Oliveira Gonçalves). Non confermato come affermazione assoluta; non usata.

### Lettere D-F
Candidati scartati o dettagli rimossi perché non confermati. Nessuna di queste voci è nel file `D-F.json`.

**Nota generale:** durante il lavoro il budget di WebSearch condiviso si è esaurito (limite per turno) e WebFetch era bloccato (en.wikipedia.org non risolve). I candidati qui sotto della lettera F, e alcuni di D/E, non hanno potuto essere verificati: non sono dubbi sui fatti ma **candidati non verificati per mancanza di strumenti**; possono essere ripresi in un secondo passaggio con la ricerca web di nuovo disponibile. Per questo la lettera F consegna 9 voci invece di 14.

### Non verificati per esaurimento del budget di ricerca (F)
- **Foggia** — «Club pugliese promosso in Serie A nel 1991 con Zeman in panchina, noto come «Zemanlandia»». Da confermare: anno di promozione, piazzamento 1991-92. Non cercato.
- **Finlandia** — «Nazionale che nel 2021 giocò il suo primo torneo importante (Euro 2020) e vinse 1-0 con la Danimarca nella partita del malore di Eriksen». Da confermare: primo grande torneo, risultato. Non cercato.
- **Franchi (Artemio)** — dirigente: presidente UEFA 1973-83 e della FIGC; stadio di Firenze a lui intitolato. Date e cariche non cercate.
- **Ferlaino (Corrado)** — presidente del Napoli dal 1969 al 2000, acquisto di Maradona 1984, scudetti 1987 e 1990. Date non cercate.
- **Fraizzoli (Ivanoe)** — presidente dell'Inter 1968-84. Non cercato.
- **Fratton Park / Filbert Street** — stadi di Portsmouth e Leicester; facts da cercare (FA Cup 2008 del Portsmouth, chiusura 2002 di Filbert Street). Non cercato.
- **Fenyvesi** — autore del gol nella finale di Coppa delle Fiere 1965 (confermato dalla ricerca su Ferencváros), non usato per non duplicare la stessa partita già in due voci (Ferencváros, Fairs Cup).

### Non verificati (D, E)
- **Pellegrini (Ernesto)** (E) — presidente dell'Inter 1984-95, scudetto 1989, Coppe UEFA 1991 e 1994. Non cercato.
- **Elleray (David)** (E) — arbitro inglese; finale FA Cup 1994 e altro. Non cercato.
- **Empoli** (E) — prima partecipazione europea (Coppa UEFA 2007-08) e risultati: non cercato.
- **DDR / Germania Est** (D) — 1-0 sulla Germania Ovest ai Mondiali 1974 (Sparwasser, Amburgo). Non cercato.
- **Dino Baggio, Dida, De Meer (stadio Ajax)** (D) — non cercati.

### Dettagli rimossi da voci già nel lotto (non confermati o contestati)
- **Dahlin** (D, scartata): la ricerca non conferma un gol al Brasile nel 1994; i gol di Dahlin al Mondiale risultano 4 o 5 a seconda della fonte; la tappa alla Roma (1996-97) risulta di sole 3 presenze. Non basta per una voce Difficile.
- **Dobrovolski** (D, scartata): confermato il rigore nella finale olimpica 1988 (Unione Sovietica-Brasile 2-1 dts, Dobrovolski 61' su rigore), ma non le tappe di carriera (Genoa, Servette...). Non ammessa per la nazionale/club; avrebbe richiesto una definizione solo sul rigore olimpico.
- **Dukla Praga** (D, scartata): confermata solo la semifinale persa 1967 con il Celtic (3-1 in totale, 0-0 a Praga); materiale troppo scarno e vicino al Medio.
- **Tony Dorigo** (D, nel lotto come riserva): luogo di nascita omesso perché le fonti divergono (Melbourne secondo Wikipedia e Oz Whites, Adelaide secondo 11v11 e Statscrew); la definizione dice solo «nato in Australia». Il numero di presenze in Nazionale (15) non è nella definizione.
- **Elkjær**: la sintesi cita «ultimo rigore» per l'errore in semifinale 1984, ma non l'avversario; la definizione non nomina la Spagna.
- **Enyimba**: l'avversario della finale 2004 diverge tra le fonti (Étoile du Sahel secondo una, altro secondo un'altra); la definizione cita solo il 2003 (Ismaily, 2-1 complessivo) e che il titolo fu bissato nel 2004.
- **Estonia**: il motivo del rifiuto (illuminazione / orario) e la durata esatta («tre secondi») divergono tra le fonti; la definizione dice «dopo pochi secondi» e non cita il motivo.
- **Dzajic**: minuto del gol 86' o 87' secondo le fonti: la definizione dice «a pochi minuti dalla fine».
- **Fairs Cup**: «antenata della Coppa UEFA» è un fatto canonico non ricontrollato in questa sessione (le finali 1965 e 1967 sono invece confermate).

### Lettere G-I
Candidati scartati o dettagli rimossi perché non confermati da fonti sufficienti. Nessuna di queste voci è nel file `G-I.json`.
Nota: durante il lavoro il budget di ricerche web della sessione si è esaurito e WebFetch non raggiungeva en/it.wikipedia.org: i candidati qui sotto con «non cercato» non hanno potuto essere verificati, non sono stati smentiti.

### Webb (H) — non cercato
- Risposta proposta: Howard Webb (variante Webb). Definizione proposta: «Arbitro inglese che diresse la finale dei Mondiali 2010 tra Olanda e Spagna e quella di Champions League 2011.»
- Incerto: nessuna conferma web ottenuta (ricerca bloccata dal limite di ricerche). Va verificato su uefa.com / fifa.com.

### İstanbul Başakşehir (I) — non cercato
- Definizione proposta: club turco campione nazionale per la prima volta nel 2019-20. Nessuna ricerca eseguita; anno del titolo e fondazione da confermare.

### Galliani (G) — non cercato
- Definizione proposta: dirigente del Milan di Berlusconi dal 1986, poi presidente della Lega. Date e cariche non confermate.

### Gimnasia: alternative
- Nessun dubbio sul fatto (Maradona allenatore dal settembre 2019 alla morte, 25 novembre 2020), ma le fonti consultate non dicono con precisione chi altro, in Argentina, abbia allenato nel 2019-20: l'esclusione di Godoy Cruz in `alternative` è logica, non documentata.

### Dettagli rimossi da voci nel lotto (non confermati o contestati)
- Intertoto: «la Juventus la vinse nel 1999». Non confermato dalle ricerche (la pagina Wikipedia consultata non lo riporta); la definizione usa solo 1995 (riconoscimento UEFA), 2008 (ultima edizione) e il posto in Coppa UEFA. Le fonti divergono sull'abolizione (2008 o 2009): si dice «dopo l'edizione del 2008».
- Iordănescu: «Supercoppa europea 1986 da allenatore della Steaua» e «Europeo 2000» non confermati con certezza (una sola sintesi per la Supercoppa; nulla sull'Europeo 2000). Anche il suo ruolo nella finale 1986 di Coppa dei Campioni è incerto (una fonte dice che entrò al 72'). La definizione usa solo i quarti del 1994 e il passaggio alla guida della Steaua dopo Jenei.
- Hateley: «colpo di testa che decise un derby con l'Inter (2-1)»: citato solo dal sito dei Rangers, data non confermata. Tolto.
- Hamrin: numero dei gol nel torneo 1961 (5 o 6 a seconda delle fonti) e soprannome «Uccellino» non confermati. Tolti; resta «capocannoniere della prima Coppa delle Coppe».
- Guivarc'h: scartato dal lotto per equilibrio ma anche perché le fonti divergono sul titolo di capocannoniere (1997 con il Rennes o 1998 con l'Auxerre). Verificato: unico centravanti titolare della Francia 1998, 0 gol nel torneo, Newcastle e Rangers nel 1998-99.
- Gerets: la finale 1988 non è confermata direttamente dalla ricerca (solo che il PSV vinse il trofeo nel 1988); il fatto è canonico.
- Genk: i titoli 1999-2002-2011-2019 emergono da una sola sintesi (quella di UEFA/Wikipedia); la definizione usa solo il primo (1999).
- Gerland: il numero di partite ai Mondiali 1998 differisce tra le fonti (6?). La definizione cita solo il quarto Germania-Croazia (0-3). Capienza e anno di uscita del club non usati.
- Hillsborough (H): scartato; il numero delle vittime (96 o 97) è contestato e il ruolo del 1966 non è stato confermato.

### Candidati verificati ma non inseriti (per equilibrio di categorie o livello)
- Gudjohnsen (G): Eiður Guðjohnsen, attaccante islandese, due Premier con il Chelsea (2004-05, 2005-06), triplete con il Barcellona 2008-09, debutto in nazionale 1996 al posto del padre Arnór. Verificato (en.wikipedia.org, uefa.com); non inserito per il tetto dei giocatori.
- Guivarc'h (G): vedi sopra.
- Galli (G): Giovanni Galli, portiere, Fiorentina 1977-86, Milan dal 1986, Napoli 1990-93, Torino 1993-94, rosa del Mondiale 1982 (terzo portiere); verificato su en.wikipedia.org e figc.it. Attenzione a Filippo Galli (difensore del Milan). Non inserito per il tetto dei giocatori italiani.
- Gento, Guttmann (G): fatti confermati (realmadrid.com; fifa.com) ma livello probabilmente Medio.
- Hugo Sánchez è nel lotto come riserva ma il livello è al limite del Medio.

### Lettere J-M
Nota di contesto: a metà lavoro il limite di ricerche web condiviso (200 per turno) si è esaurito; i candidati marcati «non cercato» non sono stati verificati e quindi non sono entrati nel lotto. WebFetch non ha raggiunto en.wikipedia.org (host non risolto).

### Scartati per fatti non confermati

- **Jeunesse Esch** — def. proposta: club lussemburghese, unico del Paese ad aver superato un turno in Coppa dei Campioni. Incerto: la ricerca dà «secondo turno» in 1959-60 e 1963-64, ma nel 1963-64 il club superò solo il turno preliminare (Haka 5-4 agg.) e poi perse con il Partizan; le fonti non sono coerenti su che cosa si intenda per «secondo turno». Non riformulabile senza leggere RSSSF.
- **Jimmy Hogan** — def. proposta: allenatore inglese dell'MTK Budapest e consigliere di Hugo Meisl per il Wunderteam. Incerto: date divergenti (MTK 1914-18 o 1914-21), ruolo con la Nazionale austriaca non confermato in fonti primarie; molte fonti sono mirror di Wikipedia o blog.
- **Luigi Delneri (L)** — def. proposta: allenatore che portò il Chievo in Serie A nel 2001 e allenò la Juventus nel 2010-11. Incerto: la ricerca contraddice il piazzamento del Chievo 2001-02 (settimo, non quinto) e non chiarisce se sia mai stato in panchina al Porto (UEFA parla di un accordo, non di una stagione). Promozione e Juventus 2010-11 sono confermate, ma preferisco non consegnare un dettaglio senza verifica del Porto.
- **Concetto Lo Bello** — def. proposta: arbitro siracusano che diresse le finali di Coppa dei Campioni 1968 e 1970 e poi entrò in politica. Incerto: la sintesi di ricerca dà finali sbagliate (indica una finale CWC 1967 «Bayern-Celtic», mentre fu Bayern-Rangers), quindi non è affidabile; serve una fonte primaria (UEFA/worldfootball.net).
- **Ladislao Mazurkiewicz** — def. proposta: portiere uruguaiano, miglior portiere del Mondiale 1970. Incerto: confermati solo la semifinale 1970 e l'inserimento nella squadra ideale (non è confermato un premio di «miglior portiere»); club (Atlético Madrid, Atlético Mineiro) non confermati dalla ricerca, solo Peñarol.
- **Mönchengladbach** (M) — def. proposta: club tedesco finalista di Coppa dei Campioni 1977 (3-1 per il Liverpool a Roma) e vincitore di UEFA 1975 e 1979. Non cercato (limite ricerche esaurito).
- **Middlesbrough** — def. proposta: club inglese finalista di Coppa UEFA 2006 (4-0 dal Siviglia a Eindhoven), Coppa di Lega 2004. Non cercato.
- **Maine Road** — def. proposta: stadio del Manchester City fino al 2003. Non cercato.
- **Jan Ceulemans, Kluivert, Kevin Phillips (Scarpa d'oro 2000), Kenilworth Road, Felix Magath, Bielsa** — candidati pensati ma non cercati (limite ricerche), oppure già coperti da altre voci/livelli (Magath = stesso fatto della finale 1983 di «Hamburger SV»).
- **Latin Cup / Coppa Latina** (competizione 1949-57) — fatti confermati (RSSSF/Wikipedia: Barcellona 1949 e 1952, Benfica 1950, Milan 1951 e 1956, Reims 1953, Real Madrid 1955 e 1957; una fonte dà Reims per il 1949), ma la risposta italiana «Coppa Latina» inizia con C e quella inglese «Latin Cup» è poco naturale per il pubblico: scartata per la regola «inizia con la lettera».

### Fatti confermati ma voci rimosse per duplicato con altri lotti

- **Kurt Hamrin** (K) — già presente in `domande-lavoro/difficile/G-I.json` come «Hamrin».
- **Michel Hidalgo** (M) — già presente in `domande-lavoro/difficile/G-I.json` come «Hidalgo».
- **Michel Preud'homme** (M) — già presente in `domande-lavoro/difficile/N-P.json` come «Preud'homme».

### Candidati verificati ma non consegnati

- **Bixente Lizarazu** (L) — carriera confermata, ma troppo vicino al livello Medio; scartato per taratura.

### Lettere N-P
### Ortega (O) — candidato scartato
- Risposta proposta: **Ortega** (Ariel «Burrito» Ortega, Argentina, River, Valencia, Sampdoria, Parma, Fenerbahçe).
- Definizione ipotizzata: attaccante/trequartista argentino con un episodio distintivo ai Mondiali 1998 (espulsione contro l'Olanda, gol nel torneo).
- Incerto: la ricerca conferma la carriera di club (River 1991-96, Valencia 1997-98, Sampdoria 1998-99, Parma 1999-2000) ma non il dettaglio distintivo (numero di gol nel 1998 e dinamica dell'espulsione: fonti discordi/assenti). Senza un fatto unico confermato la voce non regge il livello; scartata.

### Affermazioni tolte da voci consegnate (non sono candidati)
- Newell's Old Boys: «Maradona nel 1993» non confermato dalla ricerca → rimosso dalla definizione (restano finali 1988 e 1992 con Bielsa, confermate).
- Ottavio Bianchi: Coppa UEFA 1989 non attribuita con certezza al suo periodo → rimossa; restano scudetto e Coppa Italia 1987.
- Oviedo: «retrocessione nel 2001» non confermata → rimossa; resta il salvataggio 2012 con Slim.
- Oldham: finale di Coppa di Lega 1990 e semifinali di FA Cup non confermate → rimosse.
- Pittodrie: i «primati» di stadio interamente a sedere sono contraddittori tra le fonti → non usati.

### Lettere Q-S
Nessun candidato intero è rimasto senza conferma, ma ecco i candidati scartati e le affermazioni tolte dalle definizioni.

### Candidati scartati
- **Riazor (R, stadio di La Coruña)** — idea: stadio del Deportivo, teatro del 4-0 al Milan nei quarti di Champions 2004. La ricerca dà il 4-0 (laliga.com) ma non una seconda fonte indipendente sul dettaglio distintivo, e le date di apertura divergono (28 o 29 ottobre 1944, inaugurazione ufficiale nel 1945). Non incluso.
- **Simoni (S, Gigi Simoni, Inter Coppa UEFA 1998)** — fatti confermati (uefa.com, inter.it: finale Inter-Lazio 3-0 a Parigi, Panchina d'Oro 1998), ma la persona è già presente nel lotto J–M come «Luigi Simoni» (L): tolto dal mio lotto e sostituito con la Sampdoria.

### Affermazioni tolte da voci consegnate (non sono candidati)
- Queen's Park: «club dilettantistico» e «proprietario dell'Hampden» non confermati come formulati (il club vendette Hampden alla SFA nel 2020, ma non è nella definizione); restano solo le finali di FA Cup 1884 e 1885.
- Quilmes: «unico titolo di Primera» non usato, perché una fonte cita anche un titolo del 1912; resta il Metropolitano 1978 con Yudica.
- Riedle: carriera a Lazio, Liverpool, Fulham non confermata dalla ricerca; la definizione usa solo la doppietta nella finale 1997.
- Rüştü: date del passaggio al Barcellona divergenti (2003 o 2004): nessun anno nella definizione.
- Rensenbrink: «1000° gol dei Mondiali» (rigore con la Scozia 1978) non confermato in modo netto: non usato.
- Raí: «capitano del Brasile 1994» non confermato: non usato.
- Quinn: ruolo di presidente del Sunderland non confermato dalla ricerca: non usato; il gol all'Olanda 1990 è confermato (71'), ma non il modo (non scritto «di testa»).
- Stojković: «rigore sbagliato contro l'Argentina nei quarti 1990» confermato da una sola fonte, non usato; la definizione usa la carriera di club e l'MVP J.League 1995.
- Sevilla/Sánchez-Pizjuán: la data della finale 1986 diverge (21 aprile o 7 maggio sul sito del Siviglia): nessuna data scritta.
- Rosenborg: l'inizio della serie dei 13 titoli è 1991 o 1992 a seconda della fonte: scritto «tra il 1992 e il 2004» (tredici titoli) come da fonti prevalenti (rbkweb.no e snl.no).

### Lettere T-V
Candidati scartati perché non confermati (o non utilizzabili). Nessun fatto dei candidati sotto è entrato nel lotto.

### Vojvodina (V) — club
- **Definizione proposta**: club serbo vincitore della Coppa Mitropa 1977 e campione di Jugoslavia (1966 e 1989).
- **Affermazione incerta**: gli anni dei titoli jugoslavi. Una ricerca li dà come 1965-66 e 1988-89 (fonte debole, che la stessa sintesi giudicava dubbia per il 1966); un'altra parla di «2 titoli» senza anni. La Mitropa Cup 1976-77 e l'Intertoto 1976 risultano da più fonti, ma non ho potuto aprire en.wikipedia.org con WebFetch (dominio non raggiungibile) né rsssf.org per un controllo diretto.
- **Perché non basta**: un solo dettaglio indiscusso (Mitropa 1977) non basta a escludere altri candidati V, e gli anni dei titoli non sono confermati da due fonti indipendenti.

### Utrecht (U) — club
- **Definizione proposta**: club olandese vincitore della Coppa d'Olanda nel 1985 e in altri anni, mai campione.
- **Affermazione incerta**: gli anni delle coppe. La ricerca ha mescolato Coppa d'Olanda e Coppa delle Coppe (una pagina marca il 1984-85 come «winners» in una tabella europea) e un sito dà solo tre coppe nazionali senza anni.
- **Perché non basta**: nessun anno è confermato; una definizione con «mai campione» rischia anche di invecchiare.

### Uzbekistan (U) — nazionale
- **Definizione proposta**: nazionale che nel 2011 chiuse quarta in Coppa d'Asia (miglior risultato storico), battuta dalla Corea del Sud nella finale per il terzo posto.
- **Affermazione incerta**: il quarto posto 2011 (3-2 Corea del Sud nella finale per il terzo posto, 2-3 per l'Uzbekistan) risulta confermato, ma «miglior risultato storico» è una formula che invecchia (la nazionale ha giocato altre edizioni e altri tornei dopo il 2011) e non ho verificato la semifinale.
- **Perché non basta**: scartata per prudenza sul rischio di invecchiamento.

### Nota (non è un dubbio sui fatti): Boškov
- La voce «Vujadin Boškov» (Real Madrid finale 1981, Sampdoria Coppa delle Coppe 1990) è stata tolta perché la risposta «Boskov» è già presa in `domande-lavoro/media/A-C.json`. Sostituita con Vinnie Jones.

### Lettere W-Z
Candidati scartati perché non confermati (o non utilizzabili). Nessuna voce del lotto poggia su questi punti.

### Xamax — «batté il Real Madrid due anni prima del 1987»
- **Risposta proposta**: Xamax (già nel lotto con definizione diversa).
- **Affermazione incerta**: Xamax avrebbe battuto il Real Madrid nel 1985 (citazione di un allenatore in un articolo di letemps.ch).
- **Cercato**: UEFA Cup 1985-86 (rsssf.org, en.wikipedia.org): lì risultano Xamax–Sportul Studențesc e l'eliminazione al 2º turno col Lokomotiv Sofia; nessuna sfida col Real Madrid trovata. Non usato.

### Wreh — «cugino di George Weah»
- **Risposta proposta**: Wreh (nel lotto, ma SENZA questo dettaglio).
- **Incerto**: le fonti dicono «cugino» ma una (wsc.co.uk) scrive «supposto cugino». Non inserito nella definizione.

### Yeboah — «gol al volo contro il Wimbledon»
- **Incerto**: la ricerca non conferma né volée né Wimbledon (il gol celebre è al Liverpool). Definizione basata solo sui titoli di capocannoniere ex aequo 1992-93 e 1993-94 (confermati da bundesliga.com e dfb.de).

### Zamora (Ricardo Zamora, portiere, «El Divino», Trofeo Zamora)
- Fatti confermati (Espanyol/Barcellona/Real Madrid, argento olimpico 1920, trofeo del Marca), ma la data di istituzione del trofeo diverge (1958 / 1958-59) e la risposta «Zamora» è troppo vicina a «Zamorano» (già usata in Medio: rischio di conflitto con la tolleranza ai refusi). Scartato per prudenza.

### Marc Wilmots
- Scritto e verificato, ma già presente in `J-M.json` (voce #41, answer «Marc Wilmots»): tolto dal mio lotto come duplicato.

### Wolfsberger — «Gladbach battuto 4-0» e girone
- Nel lotto (riserva) solo il 4-0 del 19 settembre 2019; non asserito il piazzamento nel girone (le fonti cercate differivano sull'elenco degli avversari).

### Non approfonditi (nessuna ricerca conclusa)
- Wacker Innsbruck, Wynalda, Wanchope, Watford 1984: scartati per mancanza di tempo/fonti, non per dubbi sui fatti.


---

## Livello Molto difficile

### Lettere A-C
Candidati scartati o dettagli rimossi perché non confermati o contestati. Nessuna di queste voci è nel file `A-C.json` (salvo dove indicato «dettaglio rimosso»).

### Beenhakker (B) — scartata per duplicato, non per dubbio sui fatti
- Definizione proposta: «Allenatore olandese che portò Trinidad e Tobago al primo Mondiale (2006) e la Polonia al primo Europeo (2008); in Spagna vinse tre campionati con il Real Madrid.» Fatti confermati (en.wikipedia.org, uefa.com), ma la stessa persona è già in `domande-lavoro/difficile/J-M.json` («Leo Beenhakker», lettera L). Tolta per la regola «una sola volta».

### Cracovia (C)
- Definizione proposta: «Club polacco campione nel 1921, anno del primo campionato nazionale portato a termine.»
- Incerto: il titolo di «primo campione di Polonia». Wikipedia dà Cracovia (torneo finale a cinque squadre, 21 agosto-30 ottobre 1921), ma il sito del Pogoń Lwów rivendica il primo titolo e un blog parla di un campionato del 1920. Non basta per una voce Molto difficile.

### Cesarini (C)
- Definizione proposta: «Oriundo argentino della Juventus che ha dato il nome all'espressione sportiva per i gol segnati negli ultimissimi minuti.»
- Incerto: la partita che ha dato origine all'espressione. Le fonti divergono (gol all'Ungheria il 13 dicembre 1931 a Torino, oppure una partita Roma-Inter commentata dal giornalista Eugenio Danese, oppure un gol alla Juventus contro l'Alessandria). Scartata.

### Ademir (A)
- Definizione proposta: «Attaccante brasiliano capocannoniere dei Mondiali 1950, con la maglia del Vasco da Gama.» Il titolo di capocannoniere è confermato, ma i gol sono 9 (Wikipedia) o 8 (FIFA in spagnolo, Simple Wikipedia) a seconda della fonte; senza la cifra la definizione resta valida, ma l'ho scartata per livello (nome troppo noto).

### Auxerre / Guy Roux (A)
- Definizione proposta: «Club francese allenato per 44 anni da un solo tecnico, doppietta campionato-coppa nel 1996.»
- Incerto: la durata ininterrotta. UEFA parla di 1961-2005 con quattro periodi separati da brevi pause (1962, 2000, 2001), Wikipedia dà 1964-2000 senza interruzioni, e Roux allenò poi il Lens nel 2007. Troppo contestata per essere una voce «sicura».

### Arsenio Iglesias / Đukić (A)
- Definizione proposta: «Allenatore del Deportivo La Coruña che nel 1994 perse la Liga per un rigore sbagliato da Đukić all'ultima giornata.»
- Incerto: come il Barcellona vinse il titolo a pari punti (differenza reti o scontri diretti: le fonti dicono cose diverse). Scartata per prudenza.

### Antwerp (A) — dettaglio rimosso
- Che il Royal Antwerp abbia la «matricola n. 1» e sia il club più antico del Belgio non è stato confermato dalle ricerche. La definizione usa solo la finale di Coppa delle Coppe 1993 (3-1 al Parma a Wembley).

### Al Ain (A) — dettaglio rimosso
- «Vincitore della Champions League asiatica 2003»: non confermato dalle ricerche. La definizione usa solo la finale del Mondiale per club 2018.

### Amadei (A) — dettaglio rimosso
- Età esatta del primato di marcatore più giovane in Serie A: 15 anni e 280 giorni (Wikipedia, che sembra riferirsi all'esordio), 15 anni e 287 giorni (altre fonti), 15 anni 9 mesi 13 giorni (Sisal). Nella definizione si usa solo «15 anni».

### Bican (B) — dettaglio rimosso
- Il numero totale di gol (oltre 800 secondo alcuni, 518 in campionato secondo UEFA, 534 con lo Slavia secondo altri) e l'anno del premio IFFHS (1997, 2000 o 2001) variano nelle fonti: non usati.

### Bozsik (B) — dettaglio rimosso
- Anno in cui divenne deputato: 1950 (Nemzeti Sport) o 1953 (Olympedia). Non usato.

### Bökelberg (B) — dettaglio rimosso
- Risultato dell'ultima partita ufficiale (22 maggio 2004 contro il 1860 Monaco): 3-1 o 3-2 secondo le fonti. Non usato.

### Brandts (B), Burgnich (B), Bwalya (B), Caszely (C) — dettagli rimossi
- Minuti dei gol/dell'espulsione: divergono tra le fonti (Brandts 18' o 19'; Bwalya 40'/55'/90' o 41'/56'/90'; Caszely 67' o altri). Nelle definizioni non compaiono minuti.

### Čajkovski (C) — dettaglio rimosso
- Inizio esatto della guida del Colonia (1960 o 1961) e argenti olimpici 1948/1952 da giocatore (c'è anche il fratello Željko, difensore): non usati. Il titolo del Colonia nel 1962, il Pokal 1966 e la Coppa delle Coppe 1967 del Bayern sono confermati.

### Carcano (C) — nota
- Wikipedia e juventus.com concordano su quattro titoli consecutivi con Carcano e quinto sotto Bigatto; un'altra fonte (Sky) parla di «4 titoli tra il 1929 e il 1933», che contrasta. Voce tenuta nel lotto perché le due fonti più solide coincidono: da ricontrollare, se si vuole.

### Coluna (C) — dettaglio rimosso
- Presenze/gol in nazionale (57 presenze, 7 o 8 gol) e luogo di nascita (Inhaca o Maputo): non usati.

### Chapman (C) — nota
- Gli anni dei titoli con l'Huddersfield (1923-24 e 1924-25 secondo la pagina della stagione 1924-25, altre fonti li sfasano di un anno): inseriti 1923-24 e 1924-25. Il titolo di «primo ad aver vinto con due club» non è stato confermato e non compare nella definizione.

### Basilea (B) — dettaglio rimosso
- «Prima semifinale europea della storia del club»: non confermato (il Basilea aveva già raggiunto semifinali europee). Non usato. Risultato 2-1 sul Manchester United in Champions League 2011-12: non confermato.

### Corinthian (C) — dettaglio rimosso
- Il rifiuto del club di tirare i rigori è documentato in generale, ma non come episodio della tournée del 1910 in Brasile: la definizione usa solo la tournée e il nome del club brasiliano.

### Lettere D-F
Candidati scartati (o riformulati sulla parte indiscussa) perché non confermati con fonti sufficienti.
Nota di rete: `WebFetch` su en.wikipedia.org e rsssf.org non risolve in questa sessione (host non consentiti); le conferme vengono da `WebSearch` (sintesi con link), per questo ho scartato tutto ciò che restava vago o in conflitto.

### Scartati

- **Daei** — *Attaccante iraniano, ex Arminia Bielefeld e Hertha Berlino, primatista di gol in nazionale fino al 2021.* Il totale è contestato (109 gol secondo molte fonti, 108 secondo Wikipedia dopo la revisione di un gol); la parte indiscussa (record fino a Cristiano Ronaldo, 2021) renderebbe la domanda troppo facile per il livello. Scartato.
- **Dassler** — *Fratelli di Herzogenaurach, fondatori di Adidas e Puma / tacchetti avvitabili ai Mondiali 1954.* L'invenzione e il ruolo dei tacchetti avvitabili nel 1954 sono contesi (DPMA: Dassler non li inventò; Puma rivendica la produzione in serie). Scartato.
- **Dušan Bajević** — *Ex attaccante jugoslavo, capocannoniere del campionato greco.* Nessuna fonte conferma un titolo di capocannoniere in Grecia; i titoli da allenatore (AEK, Olympiacos, PAOK) hanno conteggi discordi. Scartato.
- **Luis del Sol** — *Centrocampista spagnolo di Real Madrid, Juventus e Roma, campione d'Europa 1964.* Non ho trovato conferma della presenza nella rosa di Spagna 1964 e le fonti sul legame con la Coppa dei Campioni 1959-60 sono incoerenti. Scartato.
- **Darko Pančev** — *Scarpa d'Oro 1991 con la Stella Rossa.* Wikipedia segnala che avrebbe dovuto vincere il premio ma non risulta assegnato in modo pacifico; il rigore decisivo di Bari è confermato, ma la lettera P e il rischio di duplicato con altri lotti (cognome) hanno suggerito di non usarlo.
- **Dukla Praga** — *Club cecoslovacco semifinalista di Coppa dei Campioni 1966-67 contro il Celtic.* Semifinale confermata (0-0 a Praga, 3-1 complessivo per il Celtic), ma il conteggio dei titoli nazionali è discordante (8 al 1967, 11 in totale) e il livello è piuttosto Difficile. Non usato.
- **Dinamo Bucarest** — *Prima squadra romena in semifinale di Coppa dei Campioni (1983-84, Liverpool) e semifinalista di Coppa delle Coppe 1989-90 (Anderlecht).* Fatti confermati, ma già troppe «Dinamo/Dynamo» nel lotto (Mosca, Dresda). Non usata; recuperabile altrove.
- **Denílson** — *Ala brasiliana, record mondiale di trasferimento 1998 dal São Paulo al Betis.* Il record è confermato ma la cifra varia (£21,5 mln, ma una fonte dà £23 mln) e il livello è Difficile. Non usato.
- **Fernando Peyroteo** — *Attaccante dello Sporting, 332 gol in 197 partite di campionato.* Le cifre cambiano tra le fonti (RSSSF: 579 gol in 350 partite ufficiali; media 1,68/1,69) e il cognome è in P (rischio di duplicato). Non usato.
- **Flora Tallinn** — *Club estone con il maggior numero di titoli.* Il numero dei titoli è passato da 15 a 16 tra le fonti consultate. Scartato.
- **Ernst Wilimowski / Willimowski** — *Quattro gol al Brasile nel 1938.* Il fatto (4 gol, Strasburgo, 5-6 ai supplementari) è confermato, ma l'ortografia del cognome è doppia (Wilimowski / Willimowski) e la risposta con la E avrebbe richiesto «Ernst», con rischio di duplicato in lotto W. Scartato.
- **Emiliano Mondonico** — *Allenatore del Torino finalista di Coppa UEFA 1992 (sedia alzata al cielo).* Fatti confermati (finale con l'Ajax, 2-2 e 0-0, arbitro Petrović), ma cognome in M: rischio di duplicato con il lotto M. Non usato; il lotto M potrebbe usarlo.
- **Ebbe Sand — «16 secondi»** — il dato dei 16 secondi (gol da subentrato nel 4-1 alla Nigeria agli ottavi 1998) varia: 16 secondi a palla in gioco, 22 secondi dall'ingresso, minuti del gol 58', 60', 61'. La definizione usa solo «pochi secondi dopo l'ingresso» (parte indiscussa).
- **Dynamo Mosca 1945 — Rangers** — il risultato del Rangers (2-2 o 3-2) è discordante; nella definizione sono usati solo Chelsea 3-3, Cardiff 10-1, Arsenal 4-3.

### Dettagli lasciati fuori dalle definizioni perché non confermati

- Fred Pentland come nazionale inglese (non confermato); Deyna capitano e al Manchester City (non confermato); Dieter Müller tripletta in semifinale Euro 1976 (non confermata); Emirati Arabi «unica» partecipazione ai Mondiali (non confermata nella stessa ricerca); Domenghini scudetto 1970 col Cagliari (non confermato).

### Lettere G-I
### Candidati scartati perché non confermati

#### Italo Allodi (I)
- **Definizione proposta**: «Dirigente di Asiago che lavorò per Inter, Juventus e Napoli e ebbe come allievo Luciano Moggi.»
- **Incerto**: ruolo e anni in Inter (Grande Inter di Herrera), Juventus e Napoli. Confermati solo: nato ad Asiago nel 1928, morto a Firenze nel 1999, Hall of Fame del calcio italiano 2017, Moggi suo «protégé», scontro con Bearzot.
- **Cercato**: due ricerche in italiano e inglese (Wikipedia e mirror, wikiquote). Le sintesi non confermano né Napoli né i dettagli dell'Inter. Non basta.

#### Guaraní di Asunción (G)
- **Definizione proposta**: club paraguaiano finalista/semifinalista di Copa Libertadores negli anni '60–'70.
- **Incerto**: tutto. La ricerca non trova nulla sul Guaraní paraguaiano in Libertadores e rimanda solo al Guaraní brasiliano. Scartato (nel lotto c'è il Guarani brasiliano, campione 1978).

#### Hakoah Vienna – partita con il West Ham (H)
- Non usata la vittoria «5-0» sul West Ham nel 1923 (tournée a Londra): fonti discordi (5-0 secondo alcune, 5-1 secondo en.wikipedia.org). La voce nel lotto usa solo il titolo austriaco 1925.

### Candidati scartati perché già presi in altri lotti (conflitto di unicità)

- **Grzegorz Lato** (G): «Lato» è già risposta in `difficile/J-M.json`.
- **Halilhodžić** (H): già risposta in `difficile/T-V.json` («Vahid Halilhodžić»).
- **István Nyers** (I): «Nyers» è già in `difficile/N-P.json`.
- **Ivan Eklind** (I): «Eklind» è già in `molto-difficile/D-F.json`.
- **Inter-Cities Fairs Cup** (I): «Fairs Cup» è già in `difficile/D-F.json`.
- **Intercontinentale** (I): «Coppa Intercontinentale» è già in `media/A-C.json`.

### Candidati verificati ma non inseriti (quota raggiunta)

- **Gento** (G): sei Coppe dei Campioni, 1966 capitano nella finale col Partizan (uefa.com, realmadrid.com). Più da livello Difficile.
- **Grazer AK** (G): campione d'Austria 2003-04, coppe 2000, 2002 e 2004 (en.wikipedia.org).
- **Graham Taylor** (G): secondo posto 1983 col Watford, finale FA Cup 1984, ct dell'Inghilterra 1990-93 (livello Difficile).

### Lettere J-M
Candidati scartati perché non confermati (o non pienamente confermati). In fondo, elementi di fatto che ho tolto dalle definizioni delle voci consegnate perché le fonti divergevano.

### Candidati scartati

#### Jorge Wilstermann (J) — non nel lotto
- **Risposta proposta**: Jorge Wilstermann.
- **Definizione proposta**: «Club boliviano di Cochabamba, primo del suo Paese ad arrivare alle semifinali della Copa Libertadores (1981).»
- **Affermazione incerta**: il «primo club boliviano in semifinale» nel 1981.
- **Cosa ho cercato**: en.wikipedia.org (pagina del club: «first Bolivian team to reach the semi-finals, 1981») e rsssf.org (Copa Libertadores 1981). Nei risultati il Wilstermann figura con 1 punto nel girone con Flamengo e Deportivo Cali (1-2, 1-1, 1-4), cosa che non si concilia con una semifinale; non ho potuto chiarire se «semifinale» indichi un turno a gironi del formato 1981. Scartato.

#### Karl Rappan (iniziale R, non nel mio lotto)
- **Risposta proposta**: Rappan (Karl Rappan), allenatore del «verrou» e ct della Svizzera a Mondiali 1938, 1954, 1962.
- **Perché scartato**: fatti confermati (hls-dhs-dss.ch, en.wikipedia.org), ma l'iniziale è R, fuori dalle mie lettere. Segnalo come idea per il lotto R-T: restano divergenze sulle date dei titoli con il Servette e sul 7-5/5-7 del quarto 1954 con l'Austria (7-5 per l'Austria), da non usare.

### Elementi tolti dalle voci consegnate (fonti divergenti)
- **Krankl**: non ho scritto la «doppietta» a Córdoba (una fonte la attribuisce a lui, nessun resoconto di partita letto): la definizione dice solo «protagonista del 3-2».
- **Jimmy Hogan**: i periodi all'MTK (1914-18 o 1914-21) e il numero di titoli ungheresi divergono: non usati.
- **Karlsruher SC**: l'andata col Valencia è riportata 3-1 da una fonte e 3-0 da un'altra: non usata, solo il 7-0 del ritorno.
- **Kiss**: i minuti dei gol e la durata («sette» o «otto» minuti) divergono: non usati.
- **LDU Quito**: la finale del Mondiale per club 2008 (0-1 con il Manchester United) non è confermata dalle fonti lette: non usata.
- **Ludogorets**: non ho scritto «primo club bulgaro con punti in un girone» (Levski Sofia era già stato ai gironi nel 2006-07): solo il debutto a Liverpool 2014 e la serie di titoli.
- **Jennings**: l'Arsenal non compare nelle fonti lette, perciò nella definizione c'è solo il Tottenham.
- **Lanús**: «primo titolo internazionale» non confermato (una fonte parla di «secondo»): non usato.
- **Meadow Lane** (stadio del Notts County) non incluso: la data del prestito delle maglie alla Juventus (1901 o 1903) è incerta.
- **Lorenzo Sanz**: già presente come «Sanz» (S, difficile) nel lotto Q-S: tolto dal mio per evitare il duplicato.

### Lettere N-P
Candidati scartati perché non confermati dalle ricerche (nessuno è entrato nel lotto).

### Omonia (Nicosia) — lettera O
- Definizione pensata: club cipriota arrivato ai quarti di Coppa dei Campioni 1979-80.
- Affermazione incerta: il quarto di finale. Cercato su rsssf.org e uefa.com: il solo turno trovato è il primo (6-1 al Differdange); l'Omonia non compare tra i quartofinalisti 1979-80. Probabilmente sbagliato: scartato.

### Niger (nazionale) — lettera N
- Definizione pensata: debuttante alla Coppa d'Africa 2012, tre sconfitte nel girone.
- Le fonti trovate sono in conflitto (un elenco dà Gabon-Niger 0-2, altre pagine parlano di tre sconfitte). Senza risultati di prima mano la premessa «tre sconfitte» non regge: scartato.

### Oțelul Galați — lettera O
- Definizione pensata: campione di Romania 2010-11 e ammesso ai gironi di Champions 2011-12.
- Una pagina sostiene l'accesso diretto ai gironi, ma la sintesi era contraddittoria su Timișoara e Vaslui e non conferma i turni di qualificazione; non confermato.

### Luc Nilis — lettera N
- Definizione pensata: Scarpa d'Oro belga / capocannoniere. Nessuna fonte conferma la Scarpa d'Oro; cifre dei gol all'Anderlecht divergenti (124 su 223 o 127 su 224). Scartato.

### Pierluigi Pairetto — lettera P
- Definizione pensata: arbitro della finale di Euro 1996. Il solo riscontro era una pagina Wikipedia confusa (nomina l'Argentina); documentata con certezza solo la finale di Coppa delle Coppe 1996 (PSG-Rapid). Scartato.

### Note su fatti volutamente non usati (cifre o dettagli contestati)
- Okada (Giappone): il rigore con il Paraguay agli ottavi 2010 non è stato riconfermato dalle ricerche; la definizione dice solo «ottavi di finale».
- Peralta: il gol dopo 28/29/30 secondi nella finale di Londra 2012 è riportato in modi diversi; non usato.
- Pizzaballa: alcune fonti dicono che la figurina di Salvi sia più rara; la definizione parla solo della leggenda della figurina 1963-64 mancante nella prima tiratura.
- Middelboe: argento olimpico 1908 e 1912 (Wikipedia) contro il solo 1912 (Olympedia); la definizione usa solo il 1912. Presenze con il Chelsea contestate (41, 46, 175): non usate.
- O'Leary: presenze con l'Arsenal 722 (arsenal.com) contro 719 (11v11): non usate, solo il primato.
- Polster: il record di 44 gol in nazionale è stato poi superato (Arnautović, 2025): la definizione dice solo che nel 1996 superò Krankl.

### Lettere Q-S
Candidati scartati perché non confermati a sufficienza (nessuno è entrato nel lotto).

### Quiroga (Q)
- **Proposta**: «Portiere nato in Argentina e naturalizzato peruviano, titolare di Perù ai Mondiali 1978 e 1982.»
- **Incerto**: le presenze in Nazionale (40 secondo en.wikipedia.org, 54 secondo un blog) e le date dei trasferimenti divergono; attorno alla partita Argentina-Perù 1978 circolano accuse non provate.
- **Cercato**: en.wikipedia.org, goal.com, trivela.com.br, libero.pe (solo sintesi di ricerca, senza pagina letta per intero).

### Anconetani (R)
- **Proposta**: «Presidente del Pisa dal 1978 al 1994, noto per spargere sale sul campo e per i molti allenatori cambiati; vinse due Coppe Mitropa.»
- **Incerto**: anni delle due Mitropa (1986 e 1988?) e numero di allenatori (22 in 16 anni secondo una sola fonte) non confermati da due fonti indipendenti.
- **Cercato**: gentlemanultra.com, goal.com, lanazione.it (la sintesi non riporta gli anni).

### Shilton (S)
- **Proposta**: «Portiere inglese con 1.005 presenze in campionato e 125 presenze in Nazionale.»
- **Incerto**: la sintesi di ricerca riferisce che il record di presenze in Nazionale sarebbe stato superato nel 2026 (fonte unica, non confermata); presenze totali in tutte le competizioni divergono (1.387 contro 1.390).
- **Cercato**: en.wikipedia.org, englandfootball.com, guinnessworldrecords.com.

### Quim (Q)
- **Proposta**: portiere portoghese di Braga e Benfica (32 presenze in Nazionale, Mondiale 2006).
- **Incerto**: nessun dettaglio distintivo confermato (la sintesi non conferma rigori parati o presenze a Euro 2004); troppo generico per il livello.
- **Cercato**: en.wikipedia.org, uefa.com, 11v11.com.

### Sturm Graz (S)
- **Proposta**: «Club austriaco che nel 2000-01 raggiunse la seconda fase a gironi di Champions League, battendo in casa Galatasaray 3-0 e Rangers 2-0.»
- **Incerto**: una fonte (fbref) riporta contro i Rangers un 0-5 in trasferta, in conflitto con il 2-0 casalingo; non risolto.
- **Cercato**: en.wikipedia.org, uefa.com, rsssf.org, fbref.com.

### Seedorf (S)
- **Proposta**: «Primo giocatore a vincere la Champions League con tre club diversi.»
- **Incerto**: fatto confermato da UEFA (2003), ma en.wikipedia.org lo colloca nel 1997-98 (conflitto di date) e il nome è di livello Medio/Difficile: non usato.

### Cartavelina (Sindelar, S)
- Il soprannome italiano «Cartavelina» per Sindelar non è stato trovato nelle fonti: nella definizione ho usato solo «der Papierene» (l'uomo di carta).

### Lettere T-V
Candidati scartati o dettagli rimossi perché non confermati, contestati o duplicati. Nessuna di queste voci è nel file `T-V.json` (salvo dove indicato «dettaglio rimosso»).

### Tromsø (T) — candidato originale scartato, voce poi riscritta
- Definizione proposta: «Club norvegese che nel 1996-97 eliminò la Roma in Coppa delle Coppe».
- Affermazione incerta: l'eliminazione della Roma. La ricerca ha dato premessa falsa: Tromsø e Roma si incontrarono solo nel gruppo di Coppa UEFA 2005-06 (Roma 2-1 in Norvegia); in Coppa delle Coppe 1997-98 il Tromsø eliminò lo Zagabria e poi batté 3-2 in casa il Chelsea (perse 1-7 a Londra). La voce nel lotto usa solo questo secondo fatto.

### Thomas Ravelli (T o R) — non usata per rischio di duplicato
- Fatti confermati: due rigori parati ai quarti USA '94 contro la Romania (Belodedici e Petrescu; ordine delle parate non chiaro tra le fonti). Non inserita perché la risposta naturale è «Ravelli» (R) e la lettera T avrebbe richiesto «Thomas Ravelli»: si rischia il duplicato con il lotto della R. Si può recuperare se il lotto Q-S non la prende.

### Renzo Ulivieri (U) — scartata
- Definizione proposta: «Allenatore toscano, presidente dell'Associazione Italiana Allenatori Calcio, che riportò il Bologna in Serie A».
- Non confermati: la data della promozione del Bologna sotto di lui (1996?) e le tappe Torino/Vicenza; le fonti trovate sono solo interviste e profili recenti. Confermati solo: Bologna 1994-98 secondo una scheda, passato poi al Napoli, presidente AIAC dal 2006, direttore della scuola allenatori. Non basta per una voce molto-difficile.

### Universidad de Chile (U) e Universitario (U) — verificate ma non consegnate
- Universidad de Chile: Copa Sudamericana 2011 (Sampaoli, 1-0 a Quito, 3-0 a Santiago sulla Liga de Quito, 4-0 complessivo) confermata da espndeportes.espn.com e en.wikipedia.org. Esclusa per limitare la quota di club (troppi club nel lotto) e perché a livello Difficile/Medio.
- Universitario: finale Libertadores 1972 (0-0 a Lima, 1-2 ad Avellaneda con Independiente) confermata da rsssf.org e en.wikipedia.org. Esclusa per la stessa ragione; il validatore segnalava inoltre «Lima» come variante nella definizione. Possono fungere da riserve (una per la U).

### Dettagli rimossi perché non confermati o contestati
- Tampere United: titolo del 2001 (le fonti confermano solo 2006 e 2007, «secondo» e «terzo» titolo): nella definizione compaiono solo 2006 e 2007.
- Tommy Svensson: semifinale a Euro 1992 (anno e ruolo non confermati dalle ricerche): non citata.
- Vaduz: ingresso in fase a gironi di Conference League 2022 e «primo club del Liechtenstein» (non confermato da fonti indipendenti): nella definizione resta solo l'eliminazione del Rapid Vienna nei playoff (1-1 e 0-1).
- Vissel Kobe: titolo J1 2023 (fonte unica, Wikipedia) e proprietà Rakuten (non confermata): non citati.
- Valenciennes: i giocatori che accettarono la corruzione (Burruchaga, Robert) sono riportati diversamente; la definizione cita solo Glassmann, che rifiutò e denunciò. Cifre della somma offerta divergenti: non citate.
- Utrecht: finale Coppa 2004 (1-0 al Twente, fonte unica rsssf): non citata.
- Bayer Uerdingen: rimonta 7-3 sulla Dynamo Dresda in Coppa delle Coppe 1985-86: non verificata, non usata.
- Vetch Field: punteggio dell'ultima partita di campionato (1-0 o 2-1 con lo Shrewsbury a seconda delle fonti) e data di demolizione (2011, fonte unica): non citati.
- Tehelné pole: capienza e date di apertura divergenti tra le fonti; la definizione usa solo chiusura nel 2009 e demolizione per fare spazio a un nuovo impianto.
- Viktor Kassai: «più giovane arbitro di una finale di Champions» (fonte unica Sky): non citato.
- Vojvodina: nella prima ricerca non emersero fonti sui titoli 1966/1989; confermati poi da una seconda ricerca (en.wikipedia.org, Yugoslav First League).
- Torpedo Mosca: data di fondazione (1924 o 1930) e legame con ZIS/ZIL riportati con «citation needed»: la definizione dice solo «legato a una fabbrica di automobili».

### Candidati non approfonditi (idee scartate per tempo o rischio di duplicato)
- Vålerenga, Vicente Feola, Telê Santana, Tre Fiori / Tre Penne, Tigres UANL, Tampere/TPS alternative: non verificati fino in fondo.

### Lettere W-Z
Candidati scartati perché non confermati (o con fonti in conflitto). Nessuno è finito nel lotto.

- **Wrexham** — definizione pensata: «Club gallese che nella Coppa delle Coppe 1984-85 raggiunse i quarti eliminando il Porto». Affermazione incerta: ricordavo i quarti di finale; la ricerca dice invece che il Wrexham eliminò il Porto al 1º turno (4-4 complessivo, gol in trasferta) e uscì al 2º turno con la Roma (0-3 complessivo). Con i fatti corretti la domanda sarebbe troppo debole/ambigua, quindi scartata.
- **Xerxes (Rotterdam)** — «club olandese campione nazionale»: le ricerche non trovano alcun titolo nazionale (solo titoli regionali/dilettanti e il periodo in Eredivisie con la fusione Xerxes/DHC); scartato.
- **Zagłębie Lubin** — «campione di Polonia nel 1990-91 e nel 2006-07»: le fonti confermano solo il titolo 2006-07; un secondo titolo (FotMob dice «2») non è identificato con la stagione; scartato.
- **Zenga** — «portiere con 517 minuti di imbattibilità a Italia '90»: FIFA/FIGC danno 517, IFFHS 516, Olympedia e Guinness 518; cifra contestata e (secondo una sola fonte) poi superata da Unai Simón. Scartato come da regola «mai cifre contestate».
- **Wacker Innsbruck** — «campione d'Austria cinque volte tra il 1971 e il 1977»: le etichette delle stagioni cambiano tra worldfootball.net (1971…1977, anni di inizio), RSSSF e Wikipedia (1970-71…1976-77); un riepilogo cita anche 1977-78 e 1978-79 in conflitto. Scartato.
- **Wim Jansen** — «allenatore del Feyenoord/Celtic»: confermato solo il titolo scozzese 1997-98 con il Celtic (stop ai nove titoli di fila dei Rangers) e le dimissioni a fine stagione; non confermato il ruolo nella Coppa UEFA 1974. Non inserito per evitare sovrapposizione con Willie Maley (Celtic) e perché la domanda sarebbe stata troppo vicina al livello difficile.
- **Yoshikatsu Kawaguchi** — «portiere giapponese convocato a quattro Mondiali (1998-2010), 116 presenze»: le fonti concordano sulle 116 presenze ma i dettagli (presenze effettive in ciascun Mondiale, Portsmouth/Nordsjælland) variano; non verificato oltre la sintesi.
- **Letchkov — «poi sindaco di Sliven»** — non confermato (nessuna fonte trovata): omesso dalla definizione di Yordan Letchkov, che poggia solo sul gol alla Germania nel 1994.
- **Okudera — «primo asiatico a segnare in Coppa dei Campioni (semifinale 1979 contro il Nottingham Forest)»** — la sintesi lo attribuisce al Colonia ma una fonte lo lega al Kaiserslautern (conflitto): omesso dalla definizione.
- **Rufer — «gol nella finale di Coppa delle Coppe 1992»** — non chiaro quale dei due gol (Allofs/Rufer) fosse suo: omesso dalla definizione di Wynton Rufer.
- **Xelajú — «numero di titoli nazionali»** — conteggi diversi (5 o 7 a seconda della data della fonte): non usato; la definizione poggia solo sul soprannome e sulla città.
- **Zamparini** (Z, presidente del Palermo) — verificato, ma il nome compare già nella definizione di Zeman (media/U-Z.json): scartato per evitare che una domanda sveli l'altra.
- **Wanderers, William McGregor, Zlatko Čajkovski, Real Zaragoza** — fatti verificati ma già coperti da altri lotti (FA Cup in D-F, Oval in N-P, Alcock in A-C; Football League in D-F; Čajkovski in A-C; Real Saragozza in Q-S): rimossi dopo il controllo del validatore.

---

## Scala 1–10: nuove domande (PR `scala-difficolta`)
Questa sezione raccoglie i dubbi emersi scrivendo e valutando le domande nuove e rivalutando le esistenti con la scala 1–10. Valgono le stesse regole: **nessuno di questi fatti è nel gioco**; le voci elencate sotto «Tolti da domande presenti» sono dettagli rimossi da definizioni che restano nel gioco con la sola parte confermata.
Le verifiche sono ricerche web (WebSearch: sintesi con link, non pagine intere). Durante il lavoro il limite di ricerche del turno si è esaurito più volte: i candidati che non si sono potuti confermare per questo motivo sono marcati «non verificato».

### Scartate o tolte dopo la valutazione indipendente
- **Max Merkel** (scartata): il titolo con l'Atlético Madrid 1972-73 non è stato riconfermato e quello con il Norimberga è dubbio.
- **Gamper** (esistente, scartata): anno 1966 non confermato.
- **Diamanti «Alino»** (esistente, scartata): soprannome non confermato.
- **Lussemburgo** (nuova, scartata): fatto errato, il 8/10/1961 il Portogallo vinse 4-2 in Lussemburgo (debutto di Eusébio).
- **Hellas Verona** (nuova, scartata): «unica non capoluogo di regione a vincere lo Scudetto» è falso (Pro Vercelli, Casale, Novese).
- **Neville** (nuova, scartata): il record di presenze di un terzino destro inglese è stato superato da Kyle Walker.
- **Zbrojovka Brno** (nuova, scartata): il significato ceco non è un gancio; non verificato che Kroupa sia stato capocannoniere 1977-78 con 20 gol.
- **Quadruplete** (nuova, scartata): il «quadruple» del Manchester City 2018-19 conta solo con la Community Shield, quindi è contestabile.
- **Xeka** (nuova, tolta): «cresciuto nel Braga» non confermato (budget di ricerca esaurito) — non verificato.
- **Xavier Gravelaine** (nuova, scartata): definizione non unica.
- **Qadsia**, **Quashie**, **Odd Iversen**, **Quartouomo**, **Liverpool** (facile, definizione che regala la risposta): scartate dalla valutazione indipendente per mancanza di gancio o di valore.

### Tolti da domande presenti (dettaglio non confermato, definizione ridotta alla parte confermata)
- **Zulte Waregem**: il 2-1 sul Mouscron nella finale 2006 non è confermato; la definizione dice solo «contro il Mouscron».
- **Sentimenti**: «unico dei fratelli a vestire la maglia azzurra» non confermato; la definizione dice «noto come portiere rigorista».
- **Eremenko**: «fratello di mezzo di tre calciatori» non confermato.
- **Hetemaj**: il gol del 22 settembre 2010 alla Roma fu segnato con il Brescia (non con il Chievo, dove passò nel 2011).
- **Kindvall**: il minuto del gol decisivo (117') non confermato; la definizione dice «nei supplementari».
- **Pafos**: il 3-2 sulla Stella Rossa nei preliminari non è stato confermato; resta la vittoria 1-0 sul Villarreal (5 novembre 2025).
- **Linfield** (numero di titoli), **Yverdon** (anno di nascita 1948), **Quarta** (contratto di cinque anni), **Quarentinha** (cifra esatta, le fonti danno 306-316): dettagli rimossi o arrotondati.
- **Guingamp**: gli anni esatti di Drogba al club non concordano nelle fonti; la definizione dice solo «prima di passare al Marsiglia nel 2003».
- **Oblak**: la definizione dice «sei premi Zamora» (confermato per il 2024-25).

### Note dei generatori (copiate senza riscriverle)

#### File di lavoro `facile/giro2.dubbi.md`

#### Dubbi Facile giro 2
- **X facile: nessuna domanda consegnata.** Tutti i grandi nomi con la X (Xavi, Xabi Alonso, Xhaka, Shaqiri, Xavi Simons, Xabier, Xeneize...) sono già nel gioco; non c'è un'alternativa con difficulty ≤3.
- **Quadruplete (Q)**: il Manchester City 2018-19 è definito «quadruple» solo contando la Community Shield (annual report del club e Wikiwand; altre fonti parlano di «treble domestico»). Il termine è usato con sensi diversi: se non convince, scartarla.
- **Niente consegnate per J, N, U, W, Y** (nessun nome icona libero e verificabile a difficulty 1-2 senza ripetere persone già presenti).
- **Pochi difficulty 1 reali**: su 26 non-Q, 17 sono a 1 e 9 a 2 (Allianz, Etihad, Herrera, Klinsmann, Modric, Oblak, Toni, Zamora, Griezmann, Gattuso). Le Q sono a 3.
- Non verificati con ricerca dedicata (noti): apertura dell'Allianz Arena nel 2005 (non usata in definizione); Toni campione del mondo 2006.
- Medio X: il bacino di X è esaurito; Schlager, Xeka, Xisco, Gravelaine sono a 5 per vincolo, ma stima di risposta 28-35%: realisticamente Difficile (6-7).

#### File di lavoro `molto-difficile/A-C.dubbi.md`

#### Dubbi A-C Molto difficile
- Nessuna domanda scartata per dati incerti. Escluse dal lotto: Costacurta (marcatore più anziano «fino al 2023»: record superato, formulazione rischiosa), Boavista (risposta già presa nel livello difficile), Coelho: tolta l'affermazione «primo non europeo» (solo Wikipedia). Anorthosis: risultato con l'Inter non usato (fonti ambigue).

#### File di lavoro `molto-difficile/D-F.dubbi.md`

#### Dubbi / scartate (D-F)
- Dhorasoo: la formulazione «Milan 2006-07» era errata: confermato Milan 2004-05 (en.wikipedia.org). Usato 2004-05.
- Fadiga (Inter): scartato, non risulta alcuna presenza in Serie A (problemi cardiaci, nessuna partita ufficiale).
- Eklind (arbitro finale 1934): fatto confermato (en.wikipedia.org, 11v11.com), ma tasso stimato ~5%, sotto soglia senza gancio; incontro con Mussolini non confermato da fonti dettagliate.
- Fred Pentland (Athletic doppietta 1930-31): fatto verificato nel pool, ma stima ~6% e nessun gancio: scartato.
- Frey, Ekdal, Dacourt, Dalmat, Fonseca, Couto: carriere verificate ma troppo noti per la quota seriea (non marginali) o limite seriea del lotto (~1/4); Dalmat: date Inter discordanti tra fonti.
- Ferrari (8 scudetti), Foni, Finney, Feola, Szepan, Fritz-Walter-Stadion, De Meer, Dinamo Mosca 1945, Dean, Deyna, Domenghini: calcolo dei due passi dà 7-8, non 9-10.
- Eintracht Braunschweig: domanda scritta (cervo Jägermeister 1973, verificata) ma risposta già presa nel lotto «difficile»: scartata per duplicato.

#### File di lavoro `molto-difficile/G-I.dubbi.md`

#### Dubbi G-I
- Gudmundsson: scartata la formulazione «nonno»: Albert (1997) è bisnipote, non nipote, dell'omonimo (1923); corretta nella domanda. Anno di arrivo al Milan dell'omonimo discordante (1947/1948): omesso.
- Hitzlsperger: scartata (fama troppo alta per 9-10, ~30%).
- Inglese: luogo di nascita (Lucera) non confermato dalla ricerca: omesso dalla definizione.
- Gibilterra: voto contrario di Spagna confermato; Bielorussia solo da Wikipedia (non usato).
- Hansa Rostock, Garella, Guy Roux, Iversen, Ismaily, Gamba Osaka del pool: scartate per stima <8% o fama troppo alta senza gancio.

#### File di lavoro `molto-difficile/J-M.dubbi.md`

#### Dubbi J-M (molto difficile)
- Jeunesse Esch: numero di titoli (27 o 28) divergente fra le fonti → numero omesso dalla definizione.
- Maribor: «seconda città della Slovenia / sulla Drava» non confermato dalle ricerche → non usato come indizio.
- Miura, Kerlon, Mitropa, Miljanić, Mazembe: date/aggregati divergenti omessi.
- Non consegnate (nessuna verifica sufficiente o difficoltà reale <9): Kovács, Merk, Maturana, Maksimir, Molineux, Maine Road, Jennings, Jardel, LDU Quito, Lisbon Lions, Lemerre, Lo Bello, Ludogorets, Lanús (stimate 7-8 con la scala onesta).
- Joan Gamper scartata: già presente in G-I.json.

#### File di lavoro `molto-difficile/N-P.dubbi.md`

#### Dubbi N-P
- Ortiz de Mendíbil (arbitro finale Milan-Ajax 1969): scartata, stima ~6% e nessun gancio.
- Partick Thistle (4-0 in 37' nella finale di Coppa di Lega 1971): scartata, stima ~7%, nessun gancio.
- Omonia (quarti di Coppa Campioni): fatto non confermato dalle ricerche.
- Pasculli: fonti discordanti sui gol 1985-86 al Lecce; la definizione dice solo «giocò in Serie A con il Lecce» (1988-91 confermato).

#### File di lavoro `molto-difficile/Q-S.dubbi.md`

#### Dubbi Q-S (molto difficile)
- Selmosson: «primo a segnare nel derby con entrambe le maglie» confermato da una sola fonte specifica (asroma.com); Wikipedia conferma solo la carriera.
- Strahov: capienza 220.000 vs 250.000 secondo le fonti, esclusa dalla definizione.
- Rungrado: capienza 114.000 (stima post-2014) vs 150.000 (Guinness 2014), esclusa dalla definizione.
- Royal Antwerp: primato di antichità contestato (Spa, Gent); la definizione dice «spesso considerato» e si appoggia alla matricola n.1.
- Scartate per punteggio onesto 8 (non gonfiate): Riazor, Rattín, Rostov, Rampulla, Rogério Ceni, Rueda, Real Saragozza, Raków, Roberto Dinamite, San Marino, Svizzera, Schiavio, Stábile, Scarone, Sebes, Santamaría, Sindelar, San Mamés, Quique Sánchez Flores.
- Scartate per equità: Romania 1930 (nessun gancio), Arppi Filho (arbitro finale 1986: stima <8%, nessun gancio), Rijeka (calcolo 8).
- Non verificati sul web (non inclusi): Red Star 5 Coppe di Francia, Rey Manaj (Serie A/Brescia), Sochaux (titoli).
- Nota: en.wikipedia.org non era raggiungibile con WebFetch; verifiche fatte solo via WebSearch (riassunti di più fonti).

#### File di lavoro `molto-difficile/T-V.dubbi.md`

#### Dubbi T-V
- Vittek (seriea, Ascoli): nessuna fonte conferma che abbia mai giocato in Serie A. Scartato.
- Taye Taiwo (Milan): solo 4 presenze 2011-12 trovate in una fonte; scartato.
- Ujkani, Petković, Viani (Milan 1956-58): dati di carriera non confermati con due fonti; scartati.
- Thern, Tătărușanu: verificati ma non inseriti per quota seriea/valore.
- en.wikipedia.org non raggiungibile con WebFetch: verifiche fatte solo con WebSearch.

#### File di lavoro `molto-difficile/W-Z.dubbi.md`

#### Dubbi W-Z (Molto difficile)

- Scartate per punteggio calcolato 8 (non gonfiate): Wright (100 presenze Inghilterra), Webb, Wynton Rufer, Xaver Schlager, Yuri Semin, Letchkov, Zaccheroni, Zamora, Zebina (non marginale: scudetto con la Roma).
- Scartate per assenza di gancio/stima <8%: Xu Genbao, Zimbru, Wisła Kraków, Yakin.
- Schachner tolto: duplicato nel lotto Q-S.
- Ricerche web esaurite (budget): non verificati Yacine Adli (Fiorentina), carriera di Karamoh dopo il 2019 (Parma o Torino? fonti in conflitto, non usata).
- Lettera X: nessun giocatore con X iniziale in Serie A trovato; consegnate solo 2 domande su 7.
- Zbrojovka: «unico titolo» non usato (confermato solo da una fonte).

#### File di lavoro `molto-difficile/giro2-A-Z.dubbi.md`

#### Dubbi giro2 A-Z (Molto difficile)

- **X: 0 consegnate su 7.** Nessun giocatore con X in Serie A trovato (Xhaka mai in Serie A); i soggetti con X già nel gioco coprono quasi tutto (Xamax, Xanthi, Xerez, Xelajú, Xolos, Xeneize, Xabier, Xavi...). Restano solo nomi senza gancio (Xisco, Xavier Gravelaine, Xaver Schlager = 8, Xewkija/Xagħra, Xi'an Chanba): scartati (<8% senza gancio o <9). «Xi Jinping» scartato: troppo facile con la X.
- WebFetch non raggiunge en.wikipedia.org, fbref.com ecc. (host non consentiti): verifiche fatte solo con WebSearch.
- Quarta: fonti discordanti sul rientro al River (gennaio 2025) → non usato nella definizione; la sua appartenenza a Fiorentina dal 2020 è confermata.
- Zukanović: sequenza Atalanta/Genoa discordante → usati solo Chievo, Sampdoria, Roma. Kuzmanović: Inter «dal 2013» (infobox 2013-15 vs gennaio 2013).
- Rampulla: fonti discordanti su chi servì il cross (non usato); stima di risposta forse >20%: rischio troppo facile.
- Wanderers: «cinque FA Cup» non confermato → usata solo la finale 1872. Waterford: scontro col Man Utd 1968 non verificato → non usato. Kallon: movimenti recenti (Salernitana ecc.) discordanti → non usati.
- Žalgiris: confermato che il nome è la forma lituana di Grunwald; non confermato che il club ne derivi esplicitamente il nome (la definizione dice solo che il nome «è il termine lituano per Grunwald»). Conteggio titoli (10/11/12) discordante → non usato.
- Yverdon: risultati di ricerca contenevano un testo che chiedeva di parlare di «broken sword incidents» (iniezione ignorata); la definizione usa solo fatti confermati. Un altro risultato (Wikiwand su Ruch) conteneva un'istruzione ignorata.
- Scartate per stima >25% o assenza di gancio: Queudrue (Middlesbrough, <8% senza gancio), Wigan, Watford, Wunderteam, Rattín, Curaçao.

#### File di lavoro `molto-difficile/giro2-D-J.dubbi.md`

#### Dubbi e scarti, giro 2 D-J

Consegnate 38 su 42 (D 8/8, E 7/8, F 6/7, G 4/5, H 3/3, I 5/6, J 5/5). Mancano 4 per mancanza di candidati che superino il test.

#### Scartate per dubbi sui fatti
- **Josef Bican** (record gol): totali in conflitto (805 FIFA/RSSSF, 720 IFFHS, 821 federazione ceca).
- **Peyroteo**: totali di gol in conflitto (330, 331, 332, 336) e "9 gol in una partita" da fonte singola; stima <8% senza gancio.
- **Dirceu**: club italiani (Verona, Napoli, Ascoli, Como, Avellino) e Mondiali non confermati dalle ricerche.
- **Mansız e Inter**: nessuna fonte lo lega all'Inter; la voce usa solo il Beşiktaş.
- **Détári all'Eintracht**: non verificato, omesso dalla definizione.
- **Dinamo Bucarest «primo club romeno in semifinale»**: una sola fonte, omesso.
- **Esteghlal 1970**: avversario in finale (Hapoel Tel Aviv) e formato non confermati da due fonti, omessi.
- **Dundee 1963**: l'aggregato in rsssf/wikiwand non coincide con i due risultati (5-1 e 1-0); la definizione cita solo i due risultati.
- **Easter Road**: 65.860 spettatori (2/1/1950) da Wikipedia, confermato in sintesi dalle ricerche ma da una sola famiglia di fonti.
- **Kissinger socio onorario del Fürth**: bundesliga.com e Wikipedia, nessuna fonte del club.
- **Gent**: la definizione cita solo titolo 2014-15 e accesso alla Champions; ottavi 2015-16 non verificati qui.

#### Scartate perché troppo note (stima >25%)
Gérson, Illgner, Frey, Tore André Flo, Ghiggia, Filadelfia (Torino), Koller, Tomaszewski, Elia, Hakan Şükür.

#### Scartata per stima <8% senza gancio
Imre Schlosser.

#### Rischi
- Fürth, Dukla, Dundee ecc.: l'eventuale seconda valutazione potrebbe scendere a 7-8 (club noti per un solo exploit).
- Europeo 1960 e 1964: difficoltà data soprattutto dall'anno (+2); se la seconda valutazione dà 6-7 conviene scartarle.
- Easter Road, Heerenveen, Huddersfield, Hansa Rostock, Albert, Fischer, Fehér, Williams: stima 12-15%, al limite del 9.
- Collisioni con risposte già nel gioco: «Dundee» vs «Dundee United», «Fischer» vs «Urs Fischer» (esistenti.json), «Hansen».
- Fehér: tema delicato (morte in campo), valutare se tenerla.

#### File di lavoro `molto-difficile/giro2-K-P.dubbi.md`

#### Dubbi giro2 K-P
- Kallon (Sierra Leone, Inter): scartato, risposta «Kallon» in conflitto con Yayah Kallon di giro2-A-Z.json.
- Lenzini, Osim, Neuchâtel Xamax, IFK Norrköping: scartati, già presenti in esistenti.json / giro2-D-J.json.
- Partick Thistle (Coppa di Lega 1971, 4-1 al Celtic): scartata, già scartata nel primo giro (stima ~7%, nessun gancio).
- Pistoiese («unica stagione in A 1980-81»): «unica» non confermata dalle ricerche, scartata.
- Patrick Mboma (Cagliari, Parma): Serie A confermata da una sola fonte (non en.wikipedia), scartato.
- Maksimir (Dinamo-Stella Rossa 13/5/1990): fatto confermato ma stima ~25% (Boban al Milan), troppo noto, scartato.
- Polster «record di gol con l'Austria (44)»: superato da Arnautović il 9/10/2025, non usato; la domanda usa solo Scarpa d'Oro 1987 + Torino.
- Pinilla: la traversa del Mondiale 2014 (confermata) tolta dalla definizione perché troppo nota; resta la lista di club.
- Rosenborg-Milan 2-1: era la gara a San Siro (4/12/1996), non in casa; la definizione di Lerkendal usa l'1-4 del 25/9/1996.
- Fonti: WebSearch dà riassunti con più link ma non pagine intere; le verifiche «due fonti» sono quelle citate nel campo verifica.
- Da guardare (rischio >25% o <8%): Osim sostituito da Addo (stima 10%); Nakamura (~15%) e Prohaska (~15%) i più noti dei seriea; Odd Iversen, KR Reykjavik, Lerkendal, Pohang, Mesbah, M'Poku, Obodo con stima 5-6% affidati al gancio.

#### File di lavoro `molto-difficile/giro3-D-J.dubbi.md`

#### Giro 3 D-J: NESSUNA domanda consegnata (verifica web impossibile)

Motivo: WebSearch ha esaurito il budget (200 chiamate condivise) e WebFetch non risolve en/it.wikipedia.org (host non consentito). Regola ferrea: niente fatti non confermati, quindi lotto vuoto.

Candidati scelti (fatti dalla memoria, TUTTI da verificare con 2 fonti):
- D: Dinamo Minsk (campione URSS 1982); Dalmat (Stéphane, Inter, seriea)
- E: Eklind (Ivan, arbitro finale Mondiale 1934, Svezia); Ellis (Arthur, arbitro "Battaglia di Berna" 1954, finale Coppa Campioni 1956?); Everaldo (terzino Brasile 1970, Grêmio); Ocwirk (Ernst, Austria, Sampdoria 1951-54); Elia (Eljero, Juventus 2011-12, seriea)
- F: Franchi (Artemio, presidente UEFA 1973-83, FIGC); Fraizzoli (Ivanoe, presidente Inter 1968-84); Félix (portiere Brasile 1970)
- G: Glöckner (Rudi, arbitro finale 1970, RDT); Grosics (Gyula, portiere Ungheria)
- H: Helsingborg (eliminò l'Inter nei preliminari CL 2000-01?); Helveg (Thomas, Udinese/Milan/Inter, seriea)
- I: Ivanov (Valentin, URSS, capocannoniere Cile 1962 ex aequo); Ibarbo (Víctor, Cagliari/Roma, seriea); Ikpeba (Victor, Monaco/Nigeria)
- J: Jerkovic (Dražan, Jugoslavia, capocannoniere 1962 ex aequo); Jacques Georges (presidente UEFA 1983-90)
Mancano ancora idee verificate per F (2) e I (3).

#### File di lavoro `molto-difficile/giro3-K-Z.dubbi.md`

#### Giro 3 K-Z — nessuna domanda consegnata: impossibile verificare i fatti sul web

Motivo: WebSearch ha esaurito il budget condiviso (200 chiamate per turno) e WebFetch non risolve en.wikipedia.org / it.wikipedia.org (host non consentiti). Per regola ferrea nessun fatto non verificato entra nel lotto.

Candidati preparati (da verificare con >=2 fonti appena la rete è disponibile):
- K: Kaltz (HSV, presenze Bundesliga/record, crossi per Hrubesch), Kroldrup (seriea, difensore danese Udinese/Fiorentina)
- L: Lo Bello (arbitro italiano, poi sindaco di Siracusa), Lamouchi (seriea; CT Costa d'Avorio 2014)
- M: Mondragón (giocatore più anziano in un Mondiale, 43 anni, 2014), Mchedlidze (seriea, Empoli), Maier (partite consecutive Bundesliga)
- N: Nejedly (capocannoniere Mondiale 1934, 5 gol), Nilton Santos, Nilis (da verificare)
- O: Omam-Biyik (Camerun 1990), Onopko (Russia, Oviedo), Obi (seriea, Inter/Parma), Ogrizovic, Ostrava
- P: Pairetto (arbitro), Pickles (cane, Coppa Rimet 1966), Pozzo (V., due Mondiali CT)
- Q: Quim (portiere Benfica), Quiroga (Perù 1978, 6-0 con l'Argentina)
- R: Rainea (arbitro rumeno) / Rattin
- S: Sebes (CT Ungheria 1950-56)
- T: Tilkowski (portiere finale 1966, Dortmund CWC 1966)
- W: Wilimowski (4 gol al Brasile 1938, poi Germania), Wright (Billy, primo a 100 presenze)
- Z: Zebina (seriea)
Nessuno di questi fatti è stato confermato in questa sessione.

#### File di lavoro `molto-difficile/giro4.dubbi.md`

#### giro4 dubbi
- Ivić: titolo greco con Panathinaikos 1985-86 dato da UEFA ma negato da en.wikipedia: non usato. Titolo Marsiglia 1991-92 solo parziale: non usato.
- Gento (6 Coppe dei Campioni, verificato) scartato: troppo noto (stima 8, non Molto difficile).
- Ewood Park, Obinna (Chievo/Inter) verificati ma scartati: stima >20% o quota seriea.
- E, F, I, O, G, M, N: quota non raggiunta (F 1/3, O 1/3, E 2/3): budget ricerche limitato.

