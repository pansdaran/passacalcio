# passacalcio-browser-game

Passacalcio is a single-file browser quiz game inspired by the Italian TV show *Passaparola*, with a football theme.

- 26 letters in a circle, one "starts with / contains" clue per letter, 150 seconds in total.
- Type the answer and press Enter. "Passaparola" skips a letter and brings it back on the next lap.
- Answers ignore case, accents and extra spaces; each question can accept several variants.

Open `index.html` in any modern browser (desktop or phone) — no build step, no dependencies.

## Adding questions

The questions live in the `QUESTIONS` array at the top of `index.html` (`<script id="domande">`).
Each entry has `letter`, `type` (`"inizia"` or `"contiene"`), `definition`, `answer` and `variants`.
For people, `answer` is the surname and `variants` holds the full name. Keep 26 entries, A–Z.
