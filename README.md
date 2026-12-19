# passacalcio-browser-game

**Play online: https://pansdaran.github.io/passacalcio/**

Passacalcio is a single-file browser quiz game inspired by the Italian TV show *Passaparola*, with a football theme.

- 26 letters in a circle, one "starts with…" clue per letter, 150 seconds in total.
- Type the answer and press Enter. "Passaparola" skips a letter and brings it back on the next lap.
- Before playing you can pick a difficulty: *Mista* (all questions), *Facile*, *Media* or *Difficile*. The choice is remembered in the browser.
- **Challenge the computer**: before playing, pick an opponent in the *Sfida* menu (*Amatore*, *Professionista* or *Fuoriclasse*). The computer plays the same 26 questions on its own wheel (shown in miniature under the buttons), at a quick but human pace (about 1–4 s per letter, depending on the level and on how hard the question is): for each letter its `decide()` function rolls, from a per-level probability, whether it knows the answer, passes or guesses wrong, and how long it takes. Most correct answers wins (ties: fewer mistakes). Probabilities and timings are in `BOT_LEVELS` in `index.html`.
- Accessibility: letter states are shown with a symbol inside the letter (✓ correct, ✗ wrong, • passed) as well as colour; the **Aa** button opens settings for the theme (dark, light, high contrast) and the text size (normal, large, extra large — with larger text the clue and answer box move below the circle). Preferences are remembered in the browser.
- Answers ignore case, accents and extra spaces; each question can accept several variants.
- Typos are forgiven: a single wrong, missing, extra or swapped letter in an answer of 7+ letters gives a "Quasi!" and one free retry (no penalty); on the retry a near-miss is accepted. Shorter answers must be exact (see `NEAR_MIN_LEN`).

Open `index.html` in any modern browser (desktop or phone) — no build step, no dependencies.

## Adding questions

The questions live in the `QUESTIONS` array at the top of `index.html` (`<script id="domande">`).
Each entry has `letter`, `type` (always `"inizia"`), `level` (`"facile"`, `"media"` or `"difficile"`, informational), `definition`, `answer` and `variants`.
The `answer` must always **start with the letter**. For people it is normally the surname with the full name in `variants`; if the surname doesn't start with the letter, use the name that does (e.g. answer `"Xabi Alonso"`, variants `["Alonso"]`).

You can add as many questions as you like for each letter (row order doesn't matter): every game
picks **one at random per letter**, preferring questions the player has **never seen**. Seen questions are
remembered in the browser (`localStorage`); when all the questions of a letter (within the chosen level)
have been seen, that letter starts over. A question counts as seen only when it actually appears on screen.
Every letter A–Z needs at least one question. Questions without a `level` only appear in *Mista*; for a single-level game each letter should have at least one question of that level (otherwise the game falls back to all that letter's questions). The browser console (F12) warns if an answer doesn't
start with its letter or if a letter has no question.
