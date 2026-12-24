# Threat model: rattle-playground

## What the project is

A static page (index.html, app.mjs, engine.mjs, examples.mjs, style.css) served from GitHub Pages. A user types a small Rattle function into a textarea. `engine.mjs` tokenises and interprets a restricted subset of Rattle and checks the contract against every input in the domain (at most 65,536 inputs). `app.mjs` renders the result into the DOM and offers a `.rt` download. There is no server, no network call, no storage and no share link.

## In scope

- `engine.mjs`: tokenizer, parser, interpreter and the exhaustive checker.
- `app.mjs`: every DOM write and the download link.
- `index.html`: inline markup, script loading.

## Adversarial inputs

- The editor text. Treat it as hostile: a user may paste a program from a chat, an issue or a web page.
- Identifier names chosen by the program, including `__proto__`, `constructor`, `toString`, `result`.
- Numeric literals and expressions that grow past `Number.MAX_SAFE_INTEGER`.
- Deeply nested parentheses, long token streams and comments, near the 3,000-character and 160-token limits.

## Trusted

- The files in this repository and the GitHub Pages host.
- The bundled examples in `examples.mjs`.
- The browser itself.

## Out of scope

- The native Rattle compiler and AnTT; the playground never runs them.
- Correctness of Rattle semantics beyond the documented subset (a wrong verdict is a bug, not a vulnerability, unless it lets editor text run script).
- Attacks that need the victim to paste code into the browser devtools console.
- GitHub Pages headers and TLS.

## Severity rubric

- Critical: editor text runs JavaScript in the page origin (XSS, `eval`/`Function` reachable, `javascript:` URL used as the download link).
- High: editor text pollutes `Object.prototype` or other globals so that later checks or DOM writes change behaviour; a crafted program makes a passing verdict appear for a program that fails, by abusing interpreter state rather than a semantics bug.
- Medium: a program within the documented limits hangs the tab for more than about 10 seconds, or crashes it (stack overflow, out-of-memory).
- Low: misleading error messages, limits not enforced exactly as documented, cosmetic DOM injection without script.

## Useful proof-of-concept types

- A Node script that imports `engine.mjs` and calls `check(source)` with the crafted source, asserting the bad effect (global pollution, throw type, timing).
- A source text that, pasted into the editor of a local copy (`python3 -m http.server 8080`), shows the problem; describe the click path.
