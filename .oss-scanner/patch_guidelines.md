# Patch guidelines: rattle-playground

- Keep fixes narrow. Touch only the code needed for the finding; do not restyle or reformat other lines.
- No build step and no dependencies. Plain ES modules only.
- Never introduce `innerHTML`, `eval`, `Function`, `setTimeout(string)` or network calls. Use `textContent` and `createElement`.
- Add a regression assertion to `test.mjs` that fails before the fix and passes after it.
- Run: `node test.mjs` (Node 22). There is no formatter; match the surrounding style.
