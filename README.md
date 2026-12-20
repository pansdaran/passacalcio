# passacalcio-browser-game

**Play online: https://pansdaran.github.io/passacalcio/**

Passacalcio is a single-file browser quiz game inspired by the Italian TV show *Passaparola*, with a football theme.

- 26 letters in a circle, one "starts with…" clue per letter, 150 seconds in total.
- Type the answer and press Enter. "Passaparola" skips a letter and brings it back on the next lap.
- Before playing you can pick a difficulty: *Mista* (all questions), *Media* (known by anyone who follows football regularly), *Difficile* (career memory, second-tier clubs, elusive details) or *Molto difficile* (encyclopedic: records, minor clubs and nations, unusual careers). Each level has at least 300 questions. The choice is remembered in the browser.
- **Challenge the computer**: before playing, pick an opponent in the *Sfida* menu (*Amatore*, *Professionista* or *Fuoriclasse*). The computer plays the same 26 questions on its own wheel (shown in miniature under the buttons), at a quick but human pace (about 1–4 s per letter, depending on the level and on how hard the question is): for each letter its `decide()` function rolls, from a per-level probability, whether it knows the answer, passes or guesses wrong, and how long it takes. Most correct answers wins (ties: fewer mistakes). Probabilities and timings are in `BOT_LEVELS` in `index.html`.
- Accessibility: letter states are shown with a symbol inside the letter (✓ correct, ✗ wrong, • passed) as well as colour; the **Aa** button opens settings for the theme (dark, light, high contrast) and the text size (normal, large, extra large — with larger text the clue and answer box move below the circle). Preferences are remembered in the browser.
- Answers ignore case, accents and extra spaces; each question can accept several variants.
- Typos are forgiven: a single wrong, missing, extra or swapped letter in an answer of 7+ letters gives a "Quasi!" and one free retry (no penalty); on the retry a near-miss is accepted. Shorter answers must be exact (see `NEAR_MIN_LEN`).

Open `index.html` in any modern browser (desktop or phone) — no build step, no dependencies.

## Adding questions

The questions live in the `QUESTIONS` array at the top of `index.html` (`<script id="domande">`).
Each entry has `letter`, `type` (always `"inizia"`), `level` (`"media"`, `"difficile"` or `"molto-difficile"`), `definition`, `answer` and `variants`.
The `answer` must always **start with the letter**. For people it is normally the surname with the full name in `variants`; if the surname doesn't start with the letter, use the name that does (e.g. answer `"Xabi Alonso"`, variants `["Alonso"]`).
The definition must not contain the answer (or parts of it), must have a single possible answer, and must not use wording that ages ("current", "this year"…).

You can add as many questions as you like for each letter (row order doesn't matter): every game
picks **one at random per letter** from the chosen level (*Mista* uses all levels), preferring questions the player has **never seen**. Seen questions are
remembered in the browser (`localStorage`, id = letter + answer, so **answers must be unique across the whole game**); when all the questions of a letter (within the chosen level)
have been seen, that letter starts over. A question counts as seen only when it actually appears on screen.
Every level needs at least 300 questions and at least 6 for each letter (otherwise `buildDeck()` would fall back to all that letter's questions: a safety net, not a way of working).
The browser console (F12) warns if an answer doesn't start with its letter or if a letter has no question.

## Checking and merging questions

Only Node is needed (no `npm install`).

```bash
node tools/validate-questions.js                  # checks index.html: format, levels, duplicates, answers leaking into definitions, counts per level and letter
node tools/validate-questions.js domande-lavoro/media/A-C.json   # checks a batch of new questions
node tools/merge-questions.js                     # rebuilds QUESTIONS in index.html from the batches in domande-lavoro/
```

`domande-lavoro/` is the archive of the question batches with their sources (one JSON file per level and group of letters,
plus the doubts found while writing them); after the merge, `index.html` remains the source the game reads.
The rules for the three levels, how to write and verify a question, and the batch format are in [`CLAUDE.md`](CLAUDE.md) (in Italian).
Facts that could not be confirmed, and were therefore left out of the game, are listed in [`domande-da-verificare.md`](domande-da-verificare.md).
