#!/usr/bin/env node
/* ============================================================================
   Passacalcio — unisce i lotti di domande in index.html (Node, nessuna dipendenza)

   Uso
     node tools/merge-questions.js              unisce esistenti.json + tutti i lotti e riscrive index.html
     node tools/merge-questions.js --dry-run    mostra cosa farebbe, senza scrivere
     node tools/merge-questions.js --check      esce con 1 se index.html non coincide con il risultato dell'unione
     node tools/merge-questions.js --final      applica anche le soglie finali (300 per livello, 6 per lettera)
     node tools/merge-questions.js FILE|CARTELLA …   usa solo queste sorgenti al posto di quelle di default

   Sorgenti di default: domande-lavoro/esistenti.json e tutti i .json nelle cartelle
   domande-lavoro/media, domande-lavoro/difficile, domande-lavoro/molto-difficile
   (i file *.dubbi.json non sono domande).

   Cosa fa: controlla tutto con il validatore (se c'è un errore non scrive nulla), toglie i campi di
   lavoro (cat, epoca, ita, verifica, alternative), ordina per livello (media → difficile →
   molto-difficile), lettera e risposta, e riscrive SOLO il contenuto dell'array QUESTIONS in index.html,
   una voce per riga.
   ============================================================================ */
"use strict";

const fs = require("fs");
const path = require("path");
const V = require("./validate-questions.js");

const FINAL_MIN_LEVEL = 300, FINAL_MIN_LETTER = 6;

function sources(args) {
  if (args.length) return args.flatMap(V.expand);
  const out = [];
  const esistenti = path.join(V.WORK_DIR, "esistenti.json");
  if (fs.existsSync(esistenti)) out.push(esistenti);
  for (const lv of V.LEVELS) {
    const dir = path.join(V.WORK_DIR, lv);
    if (fs.existsSync(dir)) out.push(...V.expand(dir));
  }
  return out;
}

function line(q) {
  return `  { letter: ${JSON.stringify(q.letter)}, type: ${JSON.stringify(q.type)}, level: ${JSON.stringify(q.level)}, ` +
    `definition: ${JSON.stringify(q.definition)}, answer: ${JSON.stringify(q.answer)}, variants: ${JSON.stringify(q.variants)} },`;
}

function build(arr) {
  const clean = arr.map(q => ({
    letter: q.letter, type: q.type, level: q.level,
    definition: q.definition.trim(), answer: q.answer.trim(), variants: q.variants.map(v => v.trim()),
  }));
  const rank = lv => V.LEVELS.indexOf(lv);
  clean.sort((a, b) =>
    rank(a.level) - rank(b.level) ||
    (a.letter < b.letter ? -1 : a.letter > b.letter ? 1 : 0) ||
    (V.norm(a.answer) < V.norm(b.answer) ? -1 : V.norm(a.answer) > V.norm(b.answer) ? 1 : 0) ||
    (a.answer < b.answer ? -1 : a.answer > b.answer ? 1 : 0));
  return clean;
}

function main() {
  const argv = process.argv.slice(2);
  const flags = new Set(argv.filter(a => a.startsWith("--")));
  const args = argv.filter(a => !a.startsWith("--"));
  for (const f of flags) if (!["--dry-run", "--check", "--final", "--help"].includes(f)) throw new Error(`opzione sconosciuta: ${f}`);
  if (flags.has("--help")) { console.log(fs.readFileSync(__filename, "utf8").split("\n").slice(1, 22).join("\n")); return 0; }

  const files = sources(args);
  if (!files.length) throw new Error("nessuna sorgente trovata");
  const inputs = files.map(f => {
    const l = V.load(f);
    return { name: path.relative(V.ROOT, f), arr: l.arr, lineOf: l.lineOf };
  });

  const r = V.validate(inputs, [], {
    gameOnly: false,
    minLevel: flags.has("--final") ? FINAL_MIN_LEVEL : 0,
    minLetter: flags.has("--final") ? FINAL_MIN_LETTER : 0,
  });
  if (r.errors.length) {
    console.log(`ERRORI (${r.errors.length}) — non scrivo nulla:`);
    r.errors.slice(0, 80).forEach(e => console.log(`  ${e.where} ${e.tag}: ${e.msg}`));
    if (r.errors.length > 80) console.log(`  … altri ${r.errors.length - 80} errori`);
    return 1;
  }

  const merged = build(inputs.flatMap(i => i.arr));
  const body = merged.map(line).join("\n");

  const html = fs.readFileSync(V.INDEX_HTML, "utf8");
  const open = html.indexOf('<script id="domande">');
  const start0 = html.indexOf("const QUESTIONS = [\n", open);
  if (open < 0 || start0 < 0) throw new Error("blocco QUESTIONS non trovato in index.html");
  const start = start0 + "const QUESTIONS = [\n".length;
  const end = html.indexOf("\n];", start);
  if (end < 0) throw new Error("fine dell'array QUESTIONS non trovata in index.html");
  const next = html.slice(0, start) + body + html.slice(end);

  const tot = {};
  merged.forEach(q => { tot[q.level] = (tot[q.level] || 0) + 1; });
  console.log(`Sorgenti: ${files.length} file → ${merged.length} domande (${V.LEVELS.map(l => `${l}: ${tot[l] || 0}`).join(", ")})`);

  if (flags.has("--check")) {
    if (next === html) { console.log("index.html è già allineato alle sorgenti."); return 0; }
    console.log("index.html NON coincide con il risultato dell'unione delle sorgenti.");
    return 1;
  }
  if (flags.has("--dry-run")) { console.log(next === html ? "Nessuna modifica." : "(dry-run) index.html cambierebbe."); return 0; }
  if (next === html) { console.log("index.html era già allineato: nessuna modifica."); return 0; }
  fs.writeFileSync(V.INDEX_HTML, next);
  console.log("index.html riscritto. Ora lancia: node tools/validate-questions.js");
  return 0;
}

try { process.exitCode = main(); }
catch (e) { console.error("Errore: " + e.message); process.exitCode = 2; }
