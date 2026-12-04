![make.fun](https://img.shields.io/badge/make.fun-entry-blue) ![license](https://img.shields.io/badge/license-MIT-green)

# Aumrak

A make.fun entry for "Name the Final Boss". The program (`main.ts`) writes the final-boss name `Aumrak` to `/output/entry.txt`.

Run it with `node main.ts` — it writes to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Before writing, the program validates the name against the entry gate (1–60 characters, 1–3 words, not only whitespace, valid UTF-8) and fails without writing if the name is invalid.
