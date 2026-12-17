/**
 * Prints "Hello, World!" to standard output.
 *
 * @file JavaScript sample for this three-language set. It declares no functions,
 * exports nothing, and needs no module system or dependency: the Node.js runtime
 * supplies the global `console` used below.
 *
 * Run it from the repository root with:
 *
 *     node hello.js
 *
 * It writes one line of 14 bytes — `Hello, World!` plus its terminator — and
 * exits with status 0, the same bytes hello.py and hello.java print, so a run
 * that succeeds shows a Node.js runtime is present and can write to stdout.
 */
// The literal below is a fixed constant, not an input: changing it breaks
// byte-for-byte parity with hello.py and hello.java and contradicts the output
// documented in README.md.
console.log("Hello, World!");
