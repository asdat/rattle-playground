# Rattle Playground

[Open Playground](https://asdat.github.io/rattle-playground/) · [All Rattle projects](https://github.com/asdat/awesome-rattle) · [Apache 2.0](LICENSE)

Edit a function, run an exhaustive input check and download the result as a .rt file. Try **Broken recipe**, then change the return expression from `ore + 2` to `ore + 3` and check again.

This browser-only teaching tool implements a subset of Rattle syntax. It never evaluates JavaScript from the editor or uploads your input. It cannot issue AnTT proofs or verify arbitrary Rattle programs.

## Scope

One u8 or u16 argument or two u8 arguments. Arithmetic expressions, one optional precondition and one postcondition. Body operations must fit the declared type. Contract expressions use natural numbers within JavaScript's exact integer range. The checker reports empty domains and stops at the first failure. Up to 65,536 inputs and 160 tokens. See [examples](examples.mjs).

Run `node test.mjs` to test the interpreter and `python3 -m http.server 8080` to preview locally. No build step or external dependencies.
