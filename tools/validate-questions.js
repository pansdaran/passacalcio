#!/usr/bin/env node
/* ============================================================================
   Passacalcio — validatore delle domande (Node, nessuna dipendenza)

   Uso
     node tools/validate-questions.js                 controlla index.html con le soglie finali
     node tools/validate-questions.js lotto.json …    controlla uno o più lotti (file o cartelle)
     node tools/validate-questions.js --used A-C      elenca le risposte già prese per quelle lettere

   Opzioni
     --min-level N     minimo di domande per livello   (index.html: facile 150, altri 200; lotti: 0)
     --min-letter N    minimo di domande per lettera   (index.html: facile 3, altri 6; lotti: 0)
     --final           applica le soglie finali (con le eccezioni dichiarate qui sotto)
     --ctx PERCORSO    domande già accettate altrove (file o cartella JSON): servono solo per
                       controllare i duplicati; si può ripetere. Sui lotti, se non ne dai,
                       vale tutta la cartella lavoro/lotti/ (esclusi i file in esame).
     --no-ctx          nessun contesto
     --quiet           stampa solo errori e riepilogo
     --max-warn N      stampa al massimo N avvisi (default 60; 0 = tutti)

   Esce con codice 1 se c'è almeno un ERRORE. Gli avvisi non fanno fallire.
   ============================================================================ */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const INDEX_HTML = path.join(ROOT, "index.html");
const WORK_DIR = path.join(ROOT, "lavoro", "lotti");

const LEVELS = ["facile", "media", "difficile", "molto-difficile"];
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const GAME_FIELDS = ["letter", "type", "difficulty", "definition", "answer", "variants"];
const OPTIONAL_GAME_FIELDS = ["seriea"];               // true: gancio da Serie A (solo difficulty 9-10)
const WORK_FIELDS = ["cat", "epoca", "ita", "verifica", "alternative",
                     "p1", "mod", "passo2", "motivo", "stima_pct", "diff2", "gancio", "nota", "rivista"];

/* livello derivato da difficulty (stessa regola di index.html) */
const levelOf = d => d <= 3 ? "facile" : d <= 5 ? "media" : d <= 8 ? "difficile" : "molto-difficile";
const lvl = q => (q && Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 10) ? levelOf(q.difficulty) : null;
/* quota teorica dei punteggi dentro ogni livello (CLAUDE.md: facile 1-3 pari parti; medio 4/5 pari parti;
   difficile 6/7/8 pari parti; molto difficile 9:10 = 2:1) */
const SCORE_SHARE = { 1: 1/3, 2: 1/3, 3: 1/3, 4: 1/2, 5: 1/2, 6: 1/3, 7: 1/3, 8: 1/3, 9: 2/3, 10: 1/3 };
const MIN_SHARE_RATIO = 0.5;      // un punteggio deve avere almeno il 50% della sua quota teorica
const MAX_SERIEA_SHARE = 1 / 3;   // domande seriea: al massimo un terzo di «molto difficile»
const CATEGORIES = ["giocatore", "allenatore", "club", "stadio", "nazionale", "competizione",
                    "dirigente", "arbitro", "record", "curiosita"];

const FINAL_MIN_LEVEL  = { "facile": 150, "media": 200, "difficile": 200, "molto-difficile": 200 };
const FINAL_MIN_LETTER = { "facile": 3,   "media": 6,   "difficile": 6,   "molto-difficile": 6 };

/* Eccezioni accettate alla soglia per lettera sull'index.html finale.
   Si compilano solo dopo averle concordate (e vanno dichiarate nella PR):
   { level: "media", letter: "X", min: 5, reason: "…" } */
const EXCEPTIONS = [
  { level: "facile", letter: "Q", min: 0, reason: "Nessuna domanda Facile verificata per la Q: il gioco ripiega sulle più vicine per difficoltà e avvisa in console." },
  { level: "facile", letter: "X", min: 2, reason: "Solo Xavi e Xabi Alonso sono abbastanza noti; Xhaka e Shaqiri sono Medio." },
  { level: "media", letter: "X", min: 3, reason: "Esauriti i nomi con la X noti a un appassionato regolare; gli altri sono già Facile o Difficile." },
  { level: "molto-difficile", letter: "F", min: 5, reason: "Candidati con fatti non confermabili (limite di ricerche web esaurito)." },
  { level: "molto-difficile", letter: "O", min: 5, reason: "Candidati con fatti non confermabili (limite di ricerche web esaurito)." },
  { level: "molto-difficile", letter: "X", min: 3, reason: "Nessun giocatore con la X in Serie A e nessun club/stadio con la X abbastanza noto: la X resta a 3." }
];
/* Eccezioni sul livello intero: { level, total: minimo accettato } oppure { level, score, min: minimo accettato per quel punteggio } */
const LEVEL_EXCEPTIONS = [
  { level: "molto-difficile", total: 178, reason: "178 invece di 200: le domande verificate e valutate in modo indipendente sono finite con il limite di ricerche web del turno." },
  { level: "facile", score: 1, min: 26, reason: "Le valutazioni indipendenti hanno dato 2 a molte icone troppo ovvie: restano 26 domande a punteggio 1 invece di 38." }
];

/* Stessa funzione di index.html: confronto senza maiuscole, accenti e simboli. */
function norm(s) {
  return String(s).toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "");
}

/* Parole normalizzate (senza accenti, minuscole), per cercare la risposta nella definizione. */
function words(s) {
  return String(s).toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/).filter(Boolean);
}

/* Parole troppo generiche per contare come "parte della risposta" (articoli, sigle, termini formali). */
const STOP = new Set(("fc ac as ss sc us cf cd ud sv fk bk if afc ssc ssd asd calcio football club stadio stadium " +
  "park arena de di del della dei degli delle la le il lo gli i un una the of and el los las van von da dos das " +
  "san santo santa sao st l d dall dell all nell sull c coppa trofeo cup torneo campionato squadra societa").split(" "));
/* Parole di nomi di club molto diffuse: se compaiono nella definizione è solo un avviso. */
const SOFT = new Set(("real city united town athletic atletico sporting borussia dynamo dinamo olympique inter " +
  "rovers wanderers rangers olympiakos racing deportivo sporting union").split(" "));

/* Formule che invecchiano: errori … */
const AGEING_ERR = [
  [/\battual\w*/i, "«attuale/attualmente»"],
  [/\bin carica\b/i, "«in carica»"],
  [/\bquest['’]\s*anno\b/i, "«quest'anno»"],
  [/\boggi\b/i, "«oggi»"],
  [/\btuttora\b/i, "«tuttora»"],
  [/\bancora oggi\b/i, "«ancora oggi»"],
  [/\bfinora\b/i, "«finora»"],
  [/\bal momento\b/i, "«al momento»"],
  [/\bgiorni nostri\b/i, "«ai giorni nostri»"],
  [/\banni fa\b/i, "«anni fa»"],
  [/\bscors[oa]\b/i, "«scorso/scorsa»"],
];
/* … e formule da rileggere: avvisi. */
const AGEING_WARN = [
  [/\bultim[oaie]\b/i, "«ultimo/ultima»"],
  [/\brecente\w*/i, "«recente»"],
  [/\bgiovan(e|i|issim[oae])\b/i, "«giovane»"],
  [/\bdetentor\w*|\bprimatist\w*/i, "«detentore/primatista»"],
  [/\bin corso\b/i, "«in corso»"],
  [/\bancora in (attivit|campo)\w*/i, "«ancora in attività»"],
];

/* ------------------------------------------------------------------ lettura */

function loadFromHtml(file) {
  const html = fs.readFileSync(file, "utf8");
  const m = /<script id="domande">([\s\S]*?)<\/script>/.exec(html);
  if (!m) throw new Error(`${path.basename(file)}: blocco <script id="domande"> non trovato`);
  let arr;
  try {
    arr = vm.runInNewContext(m[1] + "\n;QUESTIONS;", Object.create(null), { timeout: 5000 });
  } catch (e) {
    throw new Error(`${path.basename(file)}: il blocco delle domande non è valido (${e.message})`);
  }
  if (!Array.isArray(arr)) throw new Error(`${path.basename(file)}: QUESTIONS non è un array`);
  const upTo = html.slice(0, html.indexOf("const QUESTIONS", html.indexOf('<script id="domande">')));
  const baseLine = upTo.split("\n").length;            // riga di "const QUESTIONS = ["
  return { arr, lineOf: i => baseLine + 1 + i };
}

function loadFromJson(file) {
  let arr;
  try {
    arr = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    throw new Error(`${path.relative(ROOT, file)}: JSON non valido (${e.message})`);
  }
  if (!Array.isArray(arr)) throw new Error(`${path.relative(ROOT, file)}: il file deve contenere un array di domande`);
  return { arr, lineOf: i => `#${i + 1}` };
}

function load(file) {
  return /\.html?$/i.test(file) ? loadFromHtml(file) : loadFromJson(file);
}

/* Espande file e cartelle in un elenco di file (le cartelle: tutti i .json, ricorsivamente;
   i file dei dubbi e il triage non sono domande). */
function expand(p) {
  const abs = path.resolve(p);
  if (!fs.existsSync(abs)) throw new Error(`percorso inesistente: ${p}`);
  if (fs.statSync(abs).isDirectory()) {
    return fs.readdirSync(abs).sort().flatMap(n => expand(path.join(abs, n)));
  }
  if (/\.dubbi\.json$/i.test(abs)) return [];
  return /\.(json|html?)$/i.test(abs) ? [abs] : [];
}

/* ---------------------------------------------------------------- controlli */

function check(q, ctx) {
  const E = [], W = [];
  const isObj = q && typeof q === "object" && !Array.isArray(q);
  if (!isObj) { E.push("la voce non è un oggetto"); return { E, W }; }

  for (const f of GAME_FIELDS) if (!(f in q)) E.push(`manca il campo «${f}»`);
  if ("level" in q) E.push("il campo «level» non esiste più: usa «difficulty» (intero 1-10)");
  const extra = Object.keys(q).filter(k => k !== "level" && !GAME_FIELDS.includes(k) && !OPTIONAL_GAME_FIELDS.includes(k) && !WORK_FIELDS.includes(k));
  if (extra.length) E.push(`campi sconosciuti: ${extra.join(", ")}`);
  if (ctx.gameOnly) {
    const left = Object.keys(q).filter(k => WORK_FIELDS.includes(k));
    if (left.length) E.push(`campi di lavoro rimasti in index.html: ${left.join(", ")}`);
  }

  /* errori di struttura: senza questi i controlli successivi non hanno senso */
  const fatal = [];
  if (typeof q.letter !== "string") fatal.push(`lettera non valida: ${JSON.stringify(q.letter)}`);
  if (typeof q.definition !== "string" || !q.definition.trim()) fatal.push("definizione vuota o non testuale");
  if (typeof q.answer !== "string" || !q.answer.trim()) fatal.push("risposta vuota o non testuale");
  if (!Array.isArray(q.variants) || q.variants.some(v => typeof v !== "string" || !norm(v))) {
    fatal.push("variants deve essere un array di stringhe non vuote");
  }
  if (fatal.length) return { E: E.concat(fatal), W };

  if (!/^[A-Z]$/.test(q.letter)) E.push(`lettera non valida: ${JSON.stringify(q.letter)}`);
  if (q.type !== "inizia") E.push(`type deve essere "inizia" (trovato ${JSON.stringify(q.type)}): le risposte iniziano sempre con la lettera`);
  if (!Number.isInteger(q.difficulty) || q.difficulty < 1 || q.difficulty > 10) E.push(`difficulty deve essere un intero da 1 a 10, trovato ${JSON.stringify(q.difficulty)}`);
  if ("seriea" in q) {
    if (q.seriea !== true) E.push("«seriea», se presente, deve essere true");
    else if (Number.isInteger(q.difficulty) && q.difficulty < 9) E.push(`una domanda «seriea» vale 9 o 10, mai meno (difficulty ${q.difficulty})`);
  }
  if (!ctx.gameOnly && Number.isInteger(q.diff2) && Number.isInteger(q.difficulty) && Math.abs(q.diff2 - q.difficulty) >= 2) {
    // «rivista: true» + nota: il punteggio finale è stato deciso a mano dopo il confronto fra le due valutazioni
    if (q.rivista === true && typeof q.nota === "string" && q.nota.trim()) { /* accettata */ } else
    E.push(`le due valutazioni indipendenti differiscono di ${Math.abs(q.diff2 - q.difficulty)} punti (${q.difficulty} / ${q.diff2}): riformula o scarta`);
  }

  const nA = norm(q.answer);
  if (!nA) E.push("la risposta non contiene lettere o cifre");
  else if (nA[0] !== q.letter.toLowerCase()) {
    E.push(`la risposta «${q.answer}» non inizia con ${q.letter} (per le persone usa il nome che inizia con la lettera, es. «Xabi Alonso» con variante «Alonso»)`);
  }

  /* varianti ripetute o uguali alla risposta */
  const seenV = new Set([nA]);
  for (const v of q.variants) {
    const nv = norm(v);
    if (seenV.has(nv)) W.push(`variante inutile o ripetuta: «${v}»`);
    seenV.add(nv);
  }

  /* la definizione non deve contenere la risposta né parti distintive di risposta/varianti */
  const dw = words(q.definition);
  const msgE = new Set(), msgW = new Set();
  for (const cand of [q.answer, ...q.variants]) {
    const cw = words(cand);
    if (!cw.length) continue;
    const phrase = containsSeq(dw, cw);
    if (phrase) {
      const soft = cw.every(t => STOP.has(t) || SOFT.has(t));
      (soft ? msgW : msgE).add(`la definizione contiene «${cand}»`);
    }
    for (const t of cw) {
      if (t.length < 3 || /^\d+$/.test(t) || STOP.has(t)) continue;
      if (dw.includes(t)) {
        /* una risposta di una sola parola è già stata segnalata sopra */
        if (cw.length > 1) (SOFT.has(t) ? msgW : msgE).add(`la definizione contiene «${t}» (parte di «${cand}»)`);
      } else if (t.length >= 5 && !SOFT.has(t)) {
        for (const w of dw) {
          if (w.length < 5 || w === t) continue;
          const p = commonPrefix(w, t);
          if (p >= 5 && p >= 0.75 * Math.min(w.length, t.length)) {
            msgW.add(`«${w}» nella definizione somiglia a «${t}» (risposta/variante «${cand}»)`);
            break;
          }
        }
      }
    }
  }
  msgE.forEach(m => E.push(m));
  msgW.forEach(m => W.push(m));

  /* formule che invecchiano */
  for (const [re, label] of AGEING_ERR) if (re.test(q.definition)) E.push(`formula che invecchia ${label}: usa anni precisi`);
  for (const [re, label] of AGEING_WARN) if (re.test(q.definition)) W.push(`formula da rileggere ${label}: potrebbe invecchiare`);

  /* stile */
  const d = q.definition;
  if (d.length < 25) W.push(`definizione molto breve (${d.length} caratteri)`);
  if (d.length > 300) W.push(`definizione molto lunga (${d.length} caratteri)`);
  if (d !== d.trim() || /\s{2,}/.test(d) || /[\r\n\t]/.test(d)) W.push("spazi doppi, a capo o spazi ai margini nella definizione");
  if (!/[.?!»)…]$/.test(d.trim())) W.push("la definizione non termina con un segno di punteggiatura");
  if (/^[a-zà-ü]/.test(d)) W.push("la definizione inizia con la minuscola");
  if (/["“”]/.test(d)) W.push("virgolette doppie nella definizione: usa le «caporali»");
  if (/\binizia con\b/i.test(d)) W.push("la definizione ripete «inizia con»: lo scrive già il gioco");

  /* campi di lavoro (solo sui lotti) */
  if (!ctx.gameOnly) {
    if (!("cat" in q)) W.push("manca «cat»");
    else if (!CATEGORIES.includes(q.cat)) W.push(`«cat» sconosciuta: ${JSON.stringify(q.cat)} (ammesse: ${CATEGORIES.join(", ")})`);
    if (!("epoca" in q)) W.push("manca «epoca»");
    else if (q.epoca !== null && !(Number.isInteger(q.epoca) && q.epoca >= 1900 && q.epoca <= 2020 && q.epoca % 10 === 0)) {
      W.push(`«epoca» deve essere un decennio (es. 1970) oppure null, trovato ${JSON.stringify(q.epoca)}`);
    }
    if ("ita" in q && typeof q.ita !== "boolean") W.push("«ita» deve essere true o false");
    if (!("ita" in q)) W.push("manca «ita»");
    if ("alternative" in q && !(Array.isArray(q.alternative) && q.alternative.every(a => typeof a === "string"))) {
      E.push("«alternative» deve essere un array di stringhe");
    }
    if (typeof q.verifica !== "string" || !q.verifica.trim()) {
      E.push("manca «verifica»: scrivi la fonte («web: sito (fatto)») oppure «noto»");
    } else {
      const web = /^web:/i.test(q.verifica.trim());
      if (Number.isInteger(q.difficulty) && q.difficulty >= 6 && !web) E.push(`con difficulty ${q.difficulty} «verifica» deve cominciare con «web:» e citare la fonte (trovato «${q.verifica.slice(0, 40)}»)`);
      if (web && !/[a-z0-9-]+\.[a-z]{2,}/i.test(q.verifica)) W.push("«verifica» non cita un sito riconoscibile");
      if (!web && q.verifica.trim().toLowerCase() !== "noto") W.push("«verifica» dovrebbe essere «noto» o cominciare con «web:»");
    }
  }
  return { E, W };
}

function containsSeq(hay, needle) {
  if (!needle.length) return false;
  for (let i = 0; i + needle.length <= hay.length; i++) {
    let ok = true;
    for (let j = 0; j < needle.length; j++) if (hay[i + j] !== needle[j]) { ok = false; break; }
    if (ok) return true;
  }
  return false;
}
function commonPrefix(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

/* ----------------------------------------------------------------- insieme */

/* inputs: [{ name, arr, lineOf }]   context: [{ name, arr }]
   opts: { gameOnly, minLevel, minLetter } → { errors:[], warnings:[], counts, … } */
function validate(inputs, context, opts) {
  const errors = [], warnings = [];
  const ids = new Map();                               // qid -> primo dove compare
  for (const c of context) c.arr.forEach((q, i) => {
    if (q && typeof q.letter === "string" && typeof q.answer === "string") {
      const id = q.letter + ":" + norm(q.answer);
      if (!ids.has(id)) ids.set(id, { where: `${c.name}${c.lineOf ? c.lineOf(i) : "#" + (i + 1)}`, level: lvl(q), answer: q.answer });
    }
  });
  const counts = {}, scores = {}, seriea = {};
  for (const lv of LEVELS) { counts[lv] = { total: 0 }; for (const L of LETTERS) counts[lv][L] = 0; seriea[lv] = 0; }
  for (let d = 1; d <= 10; d++) scores[d] = 0;
  const buckets = [];

  for (const inp of inputs) {
    const bucket = { name: inp.name, items: [] };
    buckets.push(bucket);
    inp.arr.forEach((q, i) => {
      const where = `${inp.name}${inp.lineOf(i)}`;
      const tag = q && q.answer ? `[${lvl(q) || "?"}/${q.letter || "?"}] «${q.answer}»` : "[voce non valida]";
      const { E, W } = check(q, opts);
      E.forEach(m => errors.push({ where, tag, msg: m }));
      W.forEach(m => warnings.push({ where, tag, msg: m }));
      if (q && typeof q.letter === "string" && typeof q.answer === "string") {
        const id = q.letter + ":" + norm(q.answer);
        const prev = ids.get(id);
        if (prev) {
          const same = prev.level === lvl(q);
          errors.push({ where, tag, msg: `risposta duplicata ${same ? "nello stesso livello" : "in un altro livello (" + prev.level + ")"}: già presente in ${prev.where} («${prev.answer}»). Le risposte devono essere uniche in tutto il gioco, perché l'id delle domande già viste è lettera + risposta` });
        } else ids.set(id, { where, level: lvl(q), answer: q.answer });
        if (lvl(q) && LETTERS.includes(q.letter)) {
          counts[lvl(q)][q.letter]++; counts[lvl(q)].total++; scores[q.difficulty]++;
          if (q.seriea === true) seriea[lvl(q)]++;
        }
        bucket.items.push(q);
      }
    });
  }

  /* risposta o variante che coincide con risposta/variante di un'altra domanda (anche di un'altra lettera):
     probabilmente è la stessa entità in due domande, o due definizioni da distinguere bene */
  const everyone = [
    ...inputs.flatMap(inp => inp.arr.map((q, i) => ({ q, where: `${inp.name}${inp.lineOf(i)}`, input: true }))),
    ...context.flatMap(c => c.arr.map((q, i) => ({ q, where: `${c.name}${c.lineOf ? c.lineOf(i) : "#" + (i + 1)}`, input: false }))),
  ].filter(x => x.q && typeof x.q.answer === "string" && typeof x.q.letter === "string" && Array.isArray(x.q.variants));
  const owners = new Map();
  everyone.forEach((x, k) => {
    for (const s of new Set([x.q.answer, ...x.q.variants].map(norm))) {
      if (!s) continue;
      const key = s;                                         // senza lettera: la stessa entità può comparire sotto lettere diverse (es. «Xabi Alonso» e «Alonso»)
      if (!owners.has(key)) owners.set(key, []);
      owners.get(key).push(k);
    }
  });
  for (const [key, list] of owners) {
    if (list.length < 2) continue;
    const first = everyone[list[0]];
    if (list.every(k => !everyone[k].input)) continue;      // solo contesto: non è compito di questo controllo
    const sameAns = new Set(list.map(k => norm(everyone[k].q.answer))).size === 1;
    if (sameAns) continue;                                  // stessa risposta: già segnalata come duplicato
    for (const k of list) {
      const x = everyone[k];
      if (!x.input) continue;
      const others = list.filter(j => j !== k).map(j => `${everyone[j].where} («${everyone[j].q.answer}», ${lvl(everyone[j].q) || "?"})`);
      warnings.push({ where: x.where, tag: `[${lvl(x.q) || "?"}/${x.q.letter}] «${x.q.answer}»`, msg: `«${key}» è risposta o variante anche di: ${others.join("; ")} — stessa entità o definizioni da distinguere bene` });
    }
  }

  /* soglie (errori compatti: uno per livello, con l'elenco delle lettere sotto il minimo) */
  const applied = [];
  const minLevelOf = lv => opts.minLevel === "final" ? FINAL_MIN_LEVEL[lv] : (opts.minLevel || 0);
  const minLetterOf = lv => opts.minLetter === "final" ? FINAL_MIN_LETTER[lv] : (opts.minLetter || 0);
  for (const lv of LEVELS) {
    const lex = LEVEL_EXCEPTIONS.find(e => e.level === lv && e.total != null);
    const minTot = lex && minLevelOf(lv) > 0 ? Math.min(lex.total, minLevelOf(lv)) : minLevelOf(lv);
    if (lex && minLevelOf(lv) > 0) applied.push({ level: lv, letter: "(totale)", min: lex.total, reason: lex.reason });
    if (minLevelOf(lv) > 0 && counts[lv].total < minTot) {
      errors.push({ where: "conteggi", tag: `[${lv}]`, msg: `servono almeno ${minLevelOf(lv)} domande, ce ne sono ${counts[lv].total}` });
    }
    const ml = minLetterOf(lv);
    if (ml <= 0) continue;
    const low = [];
    for (const L of LETTERS) {
      const ex = EXCEPTIONS.find(e => e.level === lv && e.letter === L);
      const min = ex ? Math.min(ex.min, ml) : ml;
      if (ex) applied.push(ex);
      if (counts[lv][L] < min) low.push(`${L}=${counts[lv][L]}${ex ? " (anche con l'eccezione)" : ""}`);
    }
    if (low.length) errors.push({ where: "conteggi", tag: `[${lv}]`, msg: `sotto il minimo di ${ml} per lettera: ${low.join(" ")}` });
  }
  /* eccezioni non necessarie o che non servono più */
  for (const ex of EXCEPTIONS) {
    if (counts[ex.level] && minLetterOf(ex.level) > 0 && counts[ex.level][ex.letter] >= minLetterOf(ex.level)) {
      warnings.push({ where: "conteggi", tag: `[${ex.level}/${ex.letter}]`, msg: "l'eccezione dichiarata non serve più: togliila dall'elenco EXCEPTIONS" });
    }
  }

  /* distribuzione dei punteggi dentro ogni livello e tetto delle domande seriea (solo con le soglie finali) */
  if (opts.minLevel === "final") {
    for (const lv of LEVELS) {
      const tot = counts[lv].total;
      if (!tot) continue;
      const bad = [];
      for (let d = 1; d <= 10; d++) {
        if (levelOf(d) !== lv) continue;
        const want = SCORE_SHARE[d] * tot;
        const sex = LEVEL_EXCEPTIONS.find(e => e.level === lv && e.score === d);
        const minSc = sex ? Math.min(sex.min, MIN_SHARE_RATIO * want) : MIN_SHARE_RATIO * want;
        if (sex) applied.push({ level: lv, letter: `(punteggio ${d})`, min: sex.min, reason: sex.reason });
        if (scores[d] < minSc) bad.push(`${d}: ${scores[d]} (attese circa ${Math.round(want)}, minimo ${Math.ceil(MIN_SHARE_RATIO * want)})`);
      }
      if (bad.length) errors.push({ where: "conteggi", tag: `[${lv}]`, msg: `distribuzione dei punteggi troppo sbilanciata, punteggi sotto il 50% della quota: ${bad.join("; ")}` });
    }
    const md = counts["molto-difficile"].total;
    if (seriea["molto-difficile"] > MAX_SERIEA_SHARE * md) {
      errors.push({ where: "conteggi", tag: "[molto-difficile]", msg: `le domande «seriea» sono ${seriea["molto-difficile"]} su ${md}: al massimo un terzo (${Math.floor(MAX_SERIEA_SHARE * md)})` });
    }
  }

  /* varietà dei lotti (solo se ci sono i campi di lavoro) */
  const mix = [];
  for (const b of buckets) {
    const items = b.items.filter(q => "cat" in q || "epoca" in q || "ita" in q);
    if (items.length < 12) continue;
    const n = items.length;
    const cat = {};
    items.forEach(q => { cat[q.cat || "?"] = (cat[q.cat || "?"] || 0) + 1; });
    const ita = items.filter(q => q.ita === true).length;
    const withEra = items.filter(q => Number.isInteger(q.epoca));
    const old = withEra.filter(q => q.epoca < 1990).length;
    const maxCat = Object.entries(cat).sort((a, c) => c[1] - a[1])[0];
    mix.push({ name: b.name, n, ita, old, eraN: withEra.length, cat });
    if (ita / n > 0.35) warnings.push({ where: b.name, tag: "[varietà]", msg: `troppe voci italiane: ${ita}/${n} (${Math.round(100 * ita / n)}%), obiettivo ≤ 35%` });
    if (withEra.length && old / withEra.length < 0.25) warnings.push({ where: b.name, tag: "[varietà]", msg: `poche voci con fatto principale prima del 1990: ${old}/${withEra.length} (${Math.round(100 * old / withEra.length)}%), obiettivo ≥ 25%` });
    if (maxCat && maxCat[1] / n > 0.5) warnings.push({ where: b.name, tag: "[varietà]", msg: `categoria «${maxCat[0]}» troppo frequente: ${maxCat[1]}/${n}` });
    if (Object.keys(cat).length < 5) warnings.push({ where: b.name, tag: "[varietà]", msg: `solo ${Object.keys(cat).length} categorie diverse: servono giocatori, allenatori, club, stadi, nazionali, competizioni, dirigenti, arbitri, record…` });
  }
  return { errors, warnings, counts, scores, seriea, applied: [...new Set(applied)], mix };
}

/* -------------------------------------------------------------------- CLI */

function parseArgs(argv) {
  const o = { files: [], ctx: [], noCtx: false, quiet: false, maxWarn: 60, final: false, minLevel: null, minLetter: null, used: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => { if (i + 1 >= argv.length) throw new Error(`manca il valore dopo ${a}`); return argv[++i]; };
    if (a === "--min-level") o.minLevel = parseInt(next(), 10);
    else if (a === "--min-letter") o.minLetter = parseInt(next(), 10);
    else if (a === "--final") o.final = true;
    else if (a === "--ctx") o.ctx.push(next());
    else if (a === "--no-ctx") o.noCtx = true;
    else if (a === "--quiet") o.quiet = true;
    else if (a === "--max-warn") o.maxWarn = parseInt(next(), 10);
    else if (a === "--used") o.used = next();
    else if (a === "-h" || a === "--help") { o.help = true; }
    else if (a.startsWith("--")) throw new Error(`opzione sconosciuta: ${a}`);
    else o.files.push(a);
  }
  return o;
}

function lettersFromSpec(spec) {
  const out = new Set();
  for (const part of spec.toUpperCase().split(/[,\s]+/).filter(Boolean)) {
    const m = /^([A-Z])-([A-Z])$/.exec(part);
    if (m) { for (let c = m[1].charCodeAt(0); c <= m[2].charCodeAt(0); c++) out.add(String.fromCharCode(c)); }
    else part.split("").filter(c => LETTERS.includes(c)).forEach(c => out.add(c));
  }
  return [...out].sort();
}

function pad(s, n) { s = String(s); return s.length >= n ? s : " ".repeat(n - s.length) + s; }

function printCounts(counts, scores, seriea) {
  console.log("\nConteggi per livello e lettera");
  console.log("                 tot " + LETTERS.map(L => pad(L, 3)).join(""));
  for (const lv of LEVELS) {
    console.log(lv.padEnd(16) + pad(counts[lv].total, 4) + " " + LETTERS.map(L => pad(counts[lv][L], 3)).join(""));
  }
  if (scores) {
    console.log("\nPunteggi (difficulty) per livello");
    for (const lv of LEVELS) {
      const ds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(d => levelOf(d) === lv);
      console.log(lv.padEnd(16) + ds.map(d => `${d}:${scores[d]}`).join("  ") + (lv === "molto-difficile" ? `   (seriea: ${seriea[lv]})` : ""));
    }
  }
}

function main() {
  const o = parseArgs(process.argv.slice(2));
  if (o.help) { console.log(fs.readFileSync(__filename, "utf8").split("\n").slice(1, 25).join("\n")); return 0; }

  /* --used: risposte già prese (per il brief dei sub-agenti) */
  if (o.used) {
    const letters = lettersFromSpec(o.used);
    const files = [...expand(WORK_DIR)];
    const rows = {};
    for (const f of files) for (const q of load(f).arr) {
      if (q && letters.includes(q.letter)) (rows[q.letter] = rows[q.letter] || []).push(`${q.answer} (${q.difficulty})`);
    }
    for (const L of letters) console.log(`${L}: ${(rows[L] || []).sort().join(" | ") || "—"}`);
    return 0;
  }

  const toIndex = o.files.length === 0;
  const files = toIndex ? [INDEX_HTML] : o.files.flatMap(expand);
  if (!files.length) throw new Error("nessun file di domande trovato");
  const inputs = files.map(f => {
    const l = load(f);
    return { name: toIndex || /\.html?$/i.test(f) ? path.basename(f) : path.relative(ROOT, f), abs: f, arr: l.arr, lineOf: /\.html?$/i.test(f) ? (i => ":" + l.lineOf(i)) : l.lineOf };
  });

  const final = o.final || toIndex;
  const opts = {
    gameOnly: inputs.every(x => /\.html?$/i.test(x.abs)),   // index.html: niente campi di lavoro
    minLevel: o.minLevel !== null ? o.minLevel : (final ? "final" : 0),
    minLetter: o.minLetter !== null ? o.minLetter : (final ? "final" : 0),
  };

  /* contesto per i duplicati: solo sui lotti */
  let context = [];
  if (!o.noCtx && !toIndex) {
    const ctxPaths = o.ctx.length ? o.ctx : [WORK_DIR];
    const inSet = new Set(inputs.map(x => x.abs));
    for (const p of ctxPaths) for (const f of expand(p)) {
      if (inSet.has(f)) continue;
      context.push({ name: path.relative(ROOT, f), arr: load(f).arr, lineOf: null });
    }
  }

  const r = validate(inputs, context, opts);

  if (!o.quiet) {
    console.log(`Controllo di: ${inputs.map(x => x.name).join(", ")}${context.length ? `  (contesto: ${context.length} file)` : ""}`);
    console.log(`Domande lette: ${inputs.reduce((s, x) => s + x.arr.length, 0)}`);
    printCounts(r.counts, r.scores, r.seriea);
    if (r.mix.length) {
      console.log("\nVarietà per lotto (voci italiane, fatto prima del 1990, categorie)");
      for (const m of r.mix) {
        console.log(`  ${m.name}: n=${m.n}  ita=${m.ita} (${Math.round(100 * m.ita / m.n)}%)  <1990=${m.old}/${m.eraN}  ` +
          Object.entries(m.cat).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}:${v}`).join(" "));
      }
    }
    if (r.applied.length) {
      console.log("\nEccezioni alla soglia per lettera (da dichiarare nella PR):");
      r.applied.forEach(e => console.log(`  ${e.level}/${e.letter}: minimo ${e.min} — ${e.reason}`));
    }
  }

  if (r.warnings.length && !o.quiet) {
    /* gli avvisi «manca …» si raggruppano per file: ne basta uno per tipo */
    const bulk = new Map(), single = [];
    for (const w of r.warnings) {
      if (/^manca «/.test(w.msg)) {
        const file = w.where.replace(/[#:]\d+$/, "");
        const k = file + "|" + w.msg.replace(/ \(.*$/, "");
        if (!bulk.has(k)) bulk.set(k, { file, msg: w.msg, n: 0, ex: [] });
        const b = bulk.get(k); b.n++; if (b.ex.length < 3) b.ex.push(w.tag.replace(/^\[[^\]]*\] /, ""));
      } else single.push(w);
    }
    const lim = o.maxWarn > 0 ? o.maxWarn : single.length;
    console.log(`\nAVVISI (${r.warnings.length}): rileggere, non bloccano`);
    for (const b of bulk.values()) console.log(`  ${b.file}: ${b.n} voci senza campo — ${b.msg} (es. ${b.ex.join(", ")})`);
    single.slice(0, lim).forEach(w => console.log(`  ${w.where} ${w.tag}: ${w.msg}`));
    if (single.length > lim) console.log(`  … altri ${single.length - lim} avvisi (usa --max-warn 0 per vederli tutti)`);
  }
  if (r.errors.length) {
    console.log(`\nERRORI (${r.errors.length}):`);
    r.errors.forEach(e => console.log(`  ${e.where} ${e.tag}: ${e.msg}`));
    console.log(`\nValidazione FALLITA: ${r.errors.length} errori, ${r.warnings.length} avvisi.`);
    return 1;
  }
  console.log(`\nValidazione superata: 0 errori, ${r.warnings.length} avvisi.`);
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(); }
  catch (e) { console.error("Errore: " + e.message); process.exitCode = 2; }
}

module.exports = { validate, check, norm, words, load, expand, levelOf, lvl, LEVELS, LETTERS, GAME_FIELDS, WORK_FIELDS, CATEGORIES, EXCEPTIONS, INDEX_HTML, WORK_DIR, ROOT };
