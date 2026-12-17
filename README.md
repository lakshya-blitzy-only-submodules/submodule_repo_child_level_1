# Hello World — Java, JavaScript and Python samples

Three independent programs that each print the same fixed line, `Hello, World!`, to standard output and exit. They share no code, no build step and no dependency: each is one source file that runs on its own runtime. The set confirms that a JDK, a Node.js runtime and a CPython 3 interpreter are installed and can write to standard output.

## At a glance

| File | Language | Entry point | Run command | Expected output |
|---|---|---|---|---|
| `hello.java` | Java | `public static void main(String[] args)` at `hello.java:3` | `java hello.java` | `Hello, World!` |
| `hello.js` | JavaScript | top-level statement at `hello.js:19` | `node hello.js` | `Hello, World!` |
| `hello.py` | Python | module-level statement at `hello.py:2` | `python3 hello.py` | `Hello, World!` |

## Prerequisites

One runtime per program, and nothing else — no package manifest, no lockfile, no virtual environment, no build step.

- **Java** — a JDK 11 or later providing `java`. `hello.java:1` declares `public class Hello` in a file named `hello.java`, so the compiled two-step path is closed; `java hello.java`, the JDK 11+ single-file source launcher, is the command that runs the file as committed.
- **JavaScript** — any Node.js runtime, which supplies the global `console` used at `hello.js:19`.
- **Python** — any CPython 3 interpreter, which supplies the built-in `print` used at `hello.py:2`.

**No runtime version is declared anywhere in the repository** — no `package.json`, `pom.xml`, `build.gradle`, `requirements.txt`, lockfile, `.nvmrc`, `.tool-versions`, `.python-version`, `pyproject.toml`, `Dockerfile` or CI definition exists, so nothing pins one. The commands in this README were verified against Node.js v22.24.0, CPython 3.13.18 and OpenJDK 21.0.13.1 (`javac 21.0.13.1`).

## Setup

There is no install step: nothing is fetched, nothing is built, and no dependency manifest or virtual environment is involved. Only the runtime a given program needs must be present to run it. Optional presence checks, from the repository root, print `v22.24.0`, `Python 3.13.18` and `openjdk version "21.0.13.1" 2026-11-17` — the last on standard error, followed by two OpenJDK build lines:

```bash
node --version
python3 --version
java -version
```

```text
v22.24.0
Python 3.13.18
openjdk version "21.0.13.1" 2026-11-17
OpenJDK Runtime Environment (build 21.0.13.1+2-1-26.04.1-Ubuntu)
OpenJDK 64-Bit Server VM (build 21.0.13.1+2-1-26.04.1-Ubuntu, mixed mode, sharing)
```

## Run the programs

From the repository root. Each command is followed by the output and exit status it produced; the last runs the source file through the JDK's single-file source launcher, which writes no class file.

```bash
node hello.js; echo "exit=$?"
```
```text
Hello, World!
exit=0
```

```bash
python3 hello.py; echo "exit=$?"
```
```text
Hello, World!
exit=0
```

```bash
java hello.java; echo "exit=$?"
```
```text
Hello, World!
exit=0
```

`javac hello.java` does not work, and the failure is expected rather than an environment problem:

```bash
javac hello.java
```
```text
hello.java:1: error: class Hello is public, should be declared in a file named Hello.java
public class Hello {
       ^
1 error
```

It exits with status 1 because `hello.java:1` declares `public class Hello` while the file is named `hello.java`, and `javac` requires a public class to sit in a file named after it. Renaming the file would change the documented invocation, so the mismatch is documented here instead of fixed, and `java hello.java` is the command that works.

## Expected output

One line of 14 bytes on standard output — `Hello, World!` followed by a single line terminator — and exit status 0, identical for `node hello.js`, `python3 hello.py` and `java hello.java`. The literal is the same in all three sources, at `hello.java:4`, `hello.js:19` and `hello.py:2`, and no program writes anything to standard error.

## Project layout

```text
.
├── hello.java
├── hello.js
├── hello.py
└── README.md
```

Four tracked files at the repository root: no sub-folders, no build directory and no generated artifact.

## API documentation

**There is no callable API to document.** `hello.js` and `hello.py` declare no function, class or export — `hello.js:19` and `hello.py:2` are top-level statements — and `hello.java` declares one entry point, `Hello.main` at `hello.java:3`, which the JVM launcher calls and no other program does. The repository exposes no endpoint, route or service; what exists is an invocation contract: a command in, one line on standard output, an exit status out. No program reads standard input, a command-line argument, an environment variable or a configuration file, and `args` at `hello.java:3` is declared and never read.

| Command | Standard output | Exit status |
|---|---|---|
| `node hello.js` | `Hello, World!` (14 bytes) | 0 |
| `python3 hello.py` | `Hello, World!` (14 bytes) | 0 |
| `java hello.java` | `Hello, World!` (14 bytes) | 0 |

## Deployment guide

**There is nothing to deploy as a service.** No `Dockerfile`, orchestration file, CI/CD pipeline, publication step, hosting target or installable manifest exists, so there is no image to build and no artifact to publish. Deploying the set means copying it: put the three files anywhere with LF line endings and byte-identical content, have the matching runtime on `PATH`, then run the command from the table. `java hello.java` writes no class file and the other two write nothing to disk, so a run leaves the checkout unchanged.

## Annotated code walkthrough

### `hello.java` — lines 1-6

- `hello.java:1` — `public class Hello {`: a public class in the default (unnamed) package, with no imports. Its name does not match the file name `hello.java`, which is why the source launcher is the working command.
- `hello.java:2` — the Javadoc behaviour summary: the program prints `Hello, World!` to standard output.
- `hello.java:3` — `public static void main(String[] args) {`: the entry point the JVM launcher calls; `args` belongs to that signature and is never read.
- `hello.java:4` — `System.out.println("Hello, World!");`: writes the literal and one line terminator. `System` resolves through the implicit `java.lang` import, which is why the file has no import statement.
- `hello.java:5-6` — closing braces for `main` and for the class.

### `hello.js` — lines 1-19

- `hello.js:1-15` — the file-level JSDoc `@file` block: `hello.js:2` is the summary sentence `Prints "Hello, World!" to standard output.`, `hello.js:4-6` states that the file declares no functions, exports nothing and needs no module system or dependency, and `hello.js:10` documents the command `node hello.js`. There is no `@param` or `@returns` block because there is no function to describe.
- `hello.js:16-18` — the inline explanation that the literal below is a fixed constant: change it and byte-for-byte parity with `hello.py` and `hello.java` ends silently, and the output documented in this README becomes wrong.
- `hello.js:19` — `console.log("Hello, World!");`, the only executable statement. `console` is supplied by the Node.js runtime, so the file needs no `require`, no `exports` and no import.

### `hello.py` — lines 1-2

- `hello.py:1` — the behaviour summary in Python's own comment idiom.
- `hello.py:2` — `print("Hello, World!")`: a module-level call to the built-in, with no imports, no functions and no importable symbols, so a module declaration would add nothing to a two-line script.

## How the programs relate

```mermaid
flowchart TD
    subgraph Sources["Repository root: three independent programs"]
        J["hello.java<br/>public class Hello<br/>main declared at line 3"]
        S["hello.js<br/>top-level console.log<br/>line 19"]
        P["hello.py<br/>module-level print<br/>line 2"]
    end
    subgraph Runtimes["One runtime per program, no shared dependency"]
        JDK["JDK 11 or later<br/>java hello.java"]
        NODE["Node.js runtime<br/>node hello.js"]
        CPY["CPython 3<br/>python3 hello.py"]
    end
    OUT["stdout: Hello, World! plus line terminator<br/>exit status 0"]
    J --> JDK
    S --> NODE
    P --> CPY
    JDK --> OUT
    NODE --> OUT
    CPY --> OUT
```

Three independent programs, three runtimes, one observable result.

## Conventions for changes

- **The output is one constant.** The printed literal and its terminator stay byte-identical across all three programs: `Hello, World!` followed by one line terminator, 14 bytes.
- **Each program states its expected output in its own language's comment idiom** — a Javadoc line at `hello.java:2` and a `#` line at `hello.py:1`; `hello.js` declares no function for a one-line comment to sit beside, so it states its expected output in the file-level `@file` block at `hello.js:1-15` rather than in a one-line comment.
- **No dependency outside the language runtime is introduced.** Each program reaches only for `System.out`, `console` and `print`.

Freshness: a change to a program's output, entry point or prerequisite requires the matching command block and walkthrough paragraph above to change in the same commit.

## License

The repository contains no licence file, so no licence is declared.
