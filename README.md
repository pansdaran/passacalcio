# passacalcio-browser-game

**Play online: https://pansdaran.github.io/passacalcio/**

Passacalcio is a single-file browser quiz game inspired by the Italian TV show *Passaparola*, with a football theme.

- 26 letters in a circle, one "starts with…" clue per letter, with a time limit that depends on the level (150–240 seconds).
- Type the answer and press Enter. "Passaparola" skips a letter and brings it back on the next lap.
- Before playing you can pick a difficulty with the **Livello** button (the default, *Mista*, is already selected). The **Regole** box on the home screen sums up the rules; clicking the **Passacalcio** logo always goes back to the home screen, even in the middle of a game.
  The clue sits in a card under the wheel, with the answer box and the buttons, so it stays visible with the phone keyboard open (the wheel shrinks to the space left).
  Difficulties: Every question has a `difficulty` from 1 to 10 and the level is derived from it:

  | Level | `difficulty` | Roughly known by | Time |
  |---|---|---|---|
  | *Facile* | 1–3 | 90% of regular fans | 150 s |
  | *Medio* | 4–5 | 65% | 150 s |
  | *Difficile* | 6–8 | 25–33% | 200 s |
  | *Molto difficile* | 9–10 | about 15% | 240 s |
  | *Mista* | 1–10 | all of the above | 180 s |

  The choice is remembered in the browser. A saved value that is not a valid level falls back to *Mista*. The time bar and the summary use the duration of the game being played.
  A "Molto difficile" game contains at most 8 questions (out of 26) of the `seriea` kind: marginal players or coaches who played in Serie A, identified uniquely.
- **Challenge the computer**: before playing, pick an opponent in the *Sfida* menu (*Amatore*, *Professionista* or *Fuoriclasse*). The computer plays the same 26 questions on its own wheel (shown in miniature under the buttons), at a quick but human pace (about 1–4 s per letter, depending on the level and on how hard the question is): for each letter its `decide()` function rolls, from a per-level probability, whether it knows the answer, passes or guesses wrong, and how long it takes. Most correct answers wins (ties: fewer mistakes). Probabilities and timings are in `BOT_LEVELS` in `index.html`.
- Accessibility: letter states are shown with a symbol inside the letter (✓ correct, ✗ wrong, • passed) as well as colour; the **Aa** button opens settings for the theme (dark, light, high contrast) and the text size (normal, large, extra large — with larger text the clue and answer box move below the circle). Preferences are remembered in the browser.
- Answers ignore case, accents and extra spaces; each question can accept several variants.
- Typos are forgiven: a single wrong, missing, extra or swapped letter in an answer of 7+ letters gives a "Quasi!" and one free retry (no penalty); on the retry a near-miss is accepted. Shorter answers must be exact (see `NEAR_MIN_LEN`).

Open `index.html` in any modern browser (desktop or phone) — no build step, no dependencies.

## Adding questions

The questions live in the `QUESTIONS` array at the top of `index.html` (`<script id="domande">`).
Each entry has `letter`, `type` (always `"inizia"`), `difficulty` (integer 1–10), `definition`, `answer` and `variants`, plus the optional `seriea: true` (Serie A hook, only with `difficulty` 9–10).
The `answer` must always **start with the letter**. For people it is normally the surname with the full name in `variants`; if the surname doesn't start with the letter, use the name that does (e.g. answer `"Xabi Alonso"`, variants `["Alonso"]`).
The definition must not contain the answer (or parts of it), must have a single possible answer, and must not use wording that ages ("current", "this year"…).

You can add as many questions as you like for each letter (row order doesn't matter): every game
picks **one at random per letter** from the chosen level (*Mista* uses all of them), preferring questions the player has **never seen**. Seen questions are
remembered in the browser (`localStorage`, id = letter + answer, so **answers must be unique across the whole game**); when all the questions of a letter (within the chosen level)
have been seen, that letter starts over. A question counts as seen only when it actually appears on screen.
Minimums: *Facile* at least 150 questions (3 per letter); *Medio*, *Difficile* and *Molto difficile* at least 200 each (6 per letter). If a level has no question for a letter, `buildDeck()` falls back to all of that letter's questions and logs a `console.warn`: a safety net, not a way of working.
The browser console (F12) warns if an answer doesn't start with its letter or if a letter has no question.

## Checking and merging questions

Only Node is needed (no `npm install`).

```bash
node tools/validate-questions.js                  # checks index.html: format, difficulty, duplicates, answers inside definitions, minimums, score distribution, seriea share; prints counts per level, score and letter
node tools/validate-questions.js lavoro/lotti/facile/A-C.json   # checks a batch of new questions
node tools/merge-questions.js                     # rebuilds QUESTIONS in index.html (sorted by difficulty, then letter) from the batches in lavoro/lotti/
```

The validator fails with a clear message on: `difficulty` not an integer 1–10, answer not starting with its letter, duplicate answers, answers inside the definition, a level or a letter under its minimum, `seriea` above one third of *Molto difficile*, and an unbalanced score distribution inside a level.

`lavoro/` is the **local, unversioned** working folder (it is in `.gitignore`): batches of new questions with scores, sources and evaluations. `index.html` is the source the game reads.
The rules for the levels, the two-step scoring, the fairness test and the batch format are in [`CLAUDE.md`](CLAUDE.md) (in Italian); `domande-lavoro/` is the older archive of the previous round.
Facts that could not be confirmed, and were therefore left out of the game, are listed in [`domande-da-verificare.md`](domande-da-verificare.md).
