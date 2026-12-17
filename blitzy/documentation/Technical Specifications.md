# Technical Specification

# 1. Introduction

## 1.1 Executive Summary

**Brief overview.** The repository root holds exactly three standalone source files and nothing else: `hello.java`, `hello.js` and `hello.py`. Each program writes the single constant line `Hello, World!` to standard output and terminates. Together they total ten source lines and 321 bytes across three languages (Java, JavaScript and Python). There are no sub-folders, no shared library, no build system, no dependency manifest, no test suite, no configuration file and no deployment descriptor. What this specification therefore documents is a minimal polyglot reference set: one smallest-possible, independently runnable program per language toolchain.

**Core business problem being solved.** No product requirement, issue tracker entry, business case or problem statement exists anywhere in the repository. The initial commit `c9bac6c` created a `README.md` whose entire content was the single heading `# submodule_repo_child_level_1`; commit `0664094` deleted that file, so no surviving artifact names a business problem or a target customer. The one problem the artifacts demonstrably address is toolchain verification: each file is the smallest valid program in its language that produces observable output, so a successful run proves that the corresponding runtime is installed, accepts a source file, and can write to standard output. Commit `58d45eb` records that intent explicitly by adding to every file a one-line comment stating that the sample prints `Hello, World!` to standard output — the behaviour summary acts as the files' only written contract.

**Key stakeholders and users.** No user, customer, persona, operator or service-level owner is recorded in the repository. Table 1.1 lists the stakeholder roles that the artifact set and its history actually evidence, rather than roles inferred from an imagined product organisation.

| Stakeholder role | Interest in this system | Basis in the repository |
|---|---|---|
| Toolchain-verifying engineer | Confirm that a JDK, a Node.js runtime and a CPython interpreter are present and usable | One minimal program per runtime; no other purpose is recorded |
| Maintainer of the sample set | Keep every file compiling or parsing and printing the exact documented line | Three creation commits (`0cffdc1`, `b16b93a`, `a64c831`) plus `58d45eb`, which added the behaviour comments |
| Onboarding or first-run consumer | Learn each language's canonical entry point and expected output from a working example | Each file carries a native documentation comment (Javadoc, JSDoc, `#`) stating its output |
| Reader of this specification | Establish purpose, boundaries and success criteria before reading deeper sections | Sections 1.2 and 1.3 of this document |

**Expected business impact and value proposition.** The repository delivers value only in the narrow, verifiable sense that the artifacts support: three dependency-free programs that run with zero install step beyond the runtime itself, and that agree exactly on their output. Execution verified in this environment produced the identical 14-byte stream `Hello, World!\n` from Python 3.12.3 and Node.js v22.23.5, with both processes exiting 0; the two outputs share the MD5 digest `bea8252ff4e80f41719ea13cdf007273`. `hello.java` could not be executed here because no JDK is installed, so its behaviour is established from its source rather than from an observed run. Beyond this parity and toolchain check, the repository records no revenue, cost, adoption, risk-reduction or efficiency outcome, and this specification does not assert one.


## 1.2 System Overview

The overview below describes the system as it is constituted in the repository: three independent single-file programs, each coupled only to its own language runtime, with standard output as the sole observable interface.

### 1.2.1 Project Context

**Business context and market positioning.** The repository contains no market-facing material of any kind — no customer segment, pricing, competitor analysis, roadmap, launch plan or product name. The only recorded naming context is the deleted `README.md` heading `# submodule_repo_child_level_1` from commit `c9bac6c`, which is consistent with this repository being one child node in a larger multi-repository hierarchy. No parent, sibling or aggregation configuration exists inside the checkout to confirm or contradict that reading: there is no `.gitmodules` file, no manifest referencing another repository, and no path in any source file that reaches outside the checkout. The position this repository can support on evidence is therefore technical rather than commercial: a zero-dependency, three-language smoke set suitable as a first-run example or a toolchain check.

**Current system limitations.** No prior or legacy implementation is being replaced. The repository contains no migration script, deprecation notice, compatibility shim or version-suffixed module, and the git history shows creation of the three samples rather than modification of an earlier system. The limitations that do exist are limitations of the sample set itself, and each is directly observable:

| Limitation | Consequence | Evidence |
|---|---|---|
| No narrative documentation | Purpose must be reconstructed from code and commit messages | `0664094` deleted the only `README.md`, which held one heading line |
| No declared or pinned runtime versions | Compatibility range is unknown; only "any JDK", "any Node.js", "any CPython 3" is implied | No manifest, lockfile, `.nvmrc`, `.tool-versions` or `Dockerfile` exists |
| No automated verification | Output parity is observed, never asserted in code | No test file, test framework or CI configuration in the checkout |
| No shared code path | The three programs cannot drift in logic, but also share no implementation | Each file is self-contained with zero imports, `require` or module references |
| One toolchain unverified in practice | The Java sample's behaviour is asserted from source, not from a run | `javac` and `java` were absent from the verification environment |

**Integration with existing enterprise landscape.** There is none. A case-insensitive search across every tracked file for `import`, `require`, `http`, `socket`, `sql`, `database` and `auth` returned zero matches. No file performs network access, reads configuration, opens a persistent connection, or publishes an artifact to a package registry. The system's entire outward surface is the stdout stream and process exit status of a short-lived process. Where a host enterprise landscape is concerned, the repository's only dependency relationship is with the three language runtimes installed on the machine that runs it.

### 1.2.2 High-Level Description

**Primary system capabilities.** The system performs one capability, expressed three times in three languages: emit the fixed literal `Hello, World!` followed by a platform line terminator to standard output, then exit normally with status 0. Every other property of the set derives from that single capability — there is no branching, iteration, computation, input parsing, state retention or exception handling in any file. The three artifacts are therefore interchangeable in behaviour and differ only in the runtime that executes them and in the entry-point convention each language imposes.

**Major system components.** The system comprises three source artifacts and three runtime dependencies, with no component calling another.

| Component | Path | Size | Responsibility |
|---|---|---|---|
| Java sample | `hello.java` | 6 lines, 173 bytes | Declares `public class Hello` in the default package with `public static void main(String[] args)`; writes the line via `System.out.println` |
| JavaScript sample | `hello.js` | 2 lines, 80 bytes | Executes one top-level statement, `console.log("Hello, World!")`, as a Node.js entry script |
| Python sample | `hello.py` | 2 lines, 68 bytes | Executes one module-level statement, `print("Hello, World!")`, when interpreted |

The runtime side of the system is equally thin. Java requires a JDK supplying both `javac` (to produce `Hello.class`) and `java` (to launch the class); Node.js supplies the global `console` object the script depends on; CPython 3 supplies the built-in `print` function. The relationships are strictly one-to-one — no artifact imports, requires or links another — as the following diagram shows.

```mermaid
flowchart TD
    subgraph SourceArtifacts["Source artifacts at repository root"]
        A1["hello.java<br/>public class Hello"]
        A2["hello.js<br/>top-level console.log"]
        A3["hello.py<br/>module-level print"]
    end
    subgraph Toolchains["Required language toolchain"]
        B1["JDK: javac, then java"]
        B2["Node.js runtime: node"]
        B3["CPython 3: python3"]
    end
    subgraph Observable["Single observable interface"]
        C1["stdout: Hello, World! + line feed<br/>exit status 0"]
    end
    A1 --> B1
    A2 --> B2
    A3 --> B3
    B1 --> C1
    B2 --> C1
    B3 --> C1
```

**Core technical approach.** Four decisions define the approach, and all four are visible in the source:

- **Canonical entry point per language.** Java uses the JVM launcher contract (`public static void main(String[] args)`, declared but never read); JavaScript relies on top-level script execution by Node.js; Python relies on module-level statement execution by the interpreter. Each file is therefore the smallest idiomatic demonstration of how that language starts a program.
- **A constant, single-shot side effect.** Output is a string literal fixed at authoring time, so the result is deterministic: no input, no arguments, no environment variable and no clock influences it. Repeated runs produce the same 14 bytes, `Hello, World!` followed by `\n`, and the digests of the Python and Node.js outputs are identical (`bea8252ff4e80f41719ea13cdf007273`).
- **Total decoupling.** There is no shared module, no generated code and no cross-language bridge, so the samples can be run in any order, independently, or not at all.
- **Documentation as an inline contract.** Each file states its own expected behaviour in that language's comment idiom — Javadoc in `hello.java`, a JSDoc block in `hello.js`, a `#` comment in `hello.py` — added uniformly in commit `58d45eb`. This is the only specification of expected output that exists inside the repository.

Execution cost is dominated by runtime start-up rather than by the program: twenty sequential runs of `hello.py` took 233 ms in total and twenty of `hello.js` took 427 ms, meaning each invocation is a few milliseconds of interpreter or VM boot followed by one buffered write.

### 1.2.3 Success Criteria

**Measurable objectives.** The sample set admits a small, fully checkable set of objectives. Table 1.3 pairs each objective with the measurement that decides it and the result observed during verification of this specification.

| Objective | Measurement | Observed result |
|---|---|---|
| Each source file is accepted by its toolchain | `javac`, `node` or `python3` completes without a diagnostic | `hello.py` and `hello.js` ran clean; `hello.java` not compiled — no JDK present |
| Printed text matches the documented comment | stdout compared byte-for-byte with `Hello, World!\n` | Exact match for `hello.py` (`od -c` shows 14 bytes) and `hello.js` |
| Normal termination | Process exit status | 0 for `hello.py` and `hello.js` |
| Cross-language output parity | Byte identity across all artifacts | Verified for two of three: both digests equal `bea8252ff4e80f41719ea13cdf007273` |
| No installation step | No manifest, lockfile or build file present | Confirmed: no `package.json`, `pom.xml`, `build.gradle` or `requirements.txt` |
| No external input required | No stdin read, no argument parsed | Confirmed from source: Java's `args` is declared but unused; the other two read nothing |

**Critical success factors.** Three conditions decide whether a run succeeds, and each is a property of the environment rather than of the code:

- **The matching runtime is on the path.** Absence of `javac` in the verification environment is exactly the failure mode that stops `hello.java`; the file itself is unmodified and correct.
- **The Java class name matches its file name.** `hello.java` declares `public class Hello` in the default (unnamed) package as a public type in a file named `hello.java`. Compiling yields `Hello.class`, and the launch command must name the class, `java Hello`, not the file.
- **The literal and its terminator survive transfer intact.** Output correctness depends on the quoted string and its encoding reaching the compiler or interpreter unchanged; any file whose bytes are altered will print something other than the documented line.

**Key performance indicators.** Indicators of the kind usually applied to a running service — availability, latency percentiles, throughput, error rate, adoption — have no subject here, because the system has no server, no persistence, no requests and no recorded users. Fabricating targets for them would misrepresent the artifact. The indicators that can be measured are build success rate across the three toolchains, output parity across languages, and per-invocation cost; the last was observed at roughly 12 ms per `hello.py` run and 21 ms per `hello.js` run, dominated by runtime start-up. Until the repository gains a manifest, a test and a CI configuration, no further KPI can be defined without inventing a requirement.


## 1.3 Scope

Scope is drawn tightly around what the checkout demonstrably contains and does. Everything outside the three source files is excluded because it does not exist in the repository, not because a decision was recorded against it.

### 1.3.1 In-Scope

**Core features and functionalities.** The must-have capability is a single one, implemented three times. Table 1.4 states each capability with the artifacts that provide it and the contract it honours.

| Capability | Provided by | Honoured contract |
|---|---|---|
| Print a fixed greeting line | All three files | Exactly the characters `Hello, World!` followed by one line terminator |
| Start from a canonical entry point | `hello.java` (`public static void main`) | Class `Hello` loads from `Hello.class` and runs under the JVM launcher |
| Run as a script with no build step | `hello.js`, `hello.py` | The runtime consumes the source file directly; Node.js executes top-level statements, CPython executes module-level statements |
| State its own expected output | All three files | One native-language comment line per file, added in `58d45eb` |

**Primary user workflows.** Two workflows are supported, and both are manual.

*Workflow A — verify one toolchain.* Select the language whose runtime is in question; run its file with the corresponding command (`python3 hello.py`, `node hello.js`, or `javac hello.java` followed by `java Hello`); read the single output line and the exit status. A printed `Hello, World!` with status 0 establishes that the toolchain works; a command-not-found or compile error establishes that it does not.

*Workflow B — demonstrate an entry-point idiom.* Read the file to see how that language declares its entry point, then run it to confirm the documented output. This is the only use the repository's own comments anticipate.

**Essential integrations.** None. The complete integration surface of the system is the stdout stream and the exit status of a short-lived process. No downstream consumer, upstream provider, queue, database, identity service or API endpoint is referenced anywhere in the checkout.

**Key technical requirements.** These requirements are properties the artifacts already satisfy and that any change to them must preserve:

- **Java:** a public class named `Hello` in the default package, with a `public static void main(String[] args)` method; no imports, so `java.lang.System` is reached through the implicit import.
- **JavaScript:** a script runnable by Node.js without any module system declaration; it relies solely on the runtime-provided global `console` and exports nothing.
- **Python:** a script runnable by CPython 3 without imports; it relies solely on the built-in `print` and defines no importable symbol.
- **Encoding and line endings:** the literal must reach the compiler or interpreter byte-identical, so ASCII-compatible encoding and preserved line endings are required for the documented output to hold.
- **Runtime prerequisites:** a JDK providing both `javac` and `java`, a Node.js runtime, and a CPython 3 interpreter. Nothing else — no package download, no virtual environment, no build tool.

**Implementation boundaries.** The system boundary is the checkout root: three files, no sub-folders, no generated artifacts committed, no external resource loaded at run time. The user groups covered are exactly the human operators who run the files by hand — toolchain-verifying engineers, maintainers of the sample set, and readers learning each language's entry point. Geographic and market coverage are not applicable: no file contains locale handling, translated strings, currency, time zone or regional configuration, and there is no deployment topology to place in a region. The data domains included are limited to constant literals authored in the source; the system stores, receives and transmits no data of any kind.

### 1.3.2 Out-of-Scope

Table 1.5 lists capabilities that are explicitly excluded because no trace of them exists in the repository. For each, the basis is a search of every tracked file rather than an inference from the absence of a name.

| Excluded capability | Status in repository | Basis |
|---|---|---|
| Input handling — stdin, command-line parsing, prompting | Absent | No read of stdin; `hello.java` declares `String[] args` but never reads it; the other two accept no arguments |
| Network access — HTTP, sockets, RPC, message brokers | Absent | Zero matches for `http`, `socket`, `import`, `require` across all tracked files |
| Persistence — database, file writes, caches | Absent | Zero matches for `sql`, `database`; no file opened for writing |
| Authentication and authorization | Absent | Zero matches for `auth`; no credential, token, key or session handling |
| Configuration, environment variables, secrets | Absent | No `.env`, property, YAML, TOML or JSON configuration file; no environment lookup in source |
| Build, packaging and publishing | Absent | No `package.json`, `pom.xml`, `build.gradle`, `requirements.txt`, `Dockerfile` or artifact metadata |
| Automated testing and CI | Absent | No test file, test framework, workflow definition or pipeline configuration |
| Shared or reusable library code | Absent | No module, package or import relationship between the three files |
| Localization and internationalization | Absent | A single hard-coded English literal; no message catalogue or locale selection |
| Concurrency, server runtime, long-lived process | Absent | Every program runs one statement in one thread and exits |
| Deployment and operations descriptors | Absent | No container, orchestration, infrastructure or observability configuration |

**Future phase considerations.** The repository records no roadmap, backlog or phase plan, and nothing here proposes one. What can be stated factually is the set of gaps a future phase would have to close before the artifacts could serve any purpose beyond a smoke test: a dependency or build manifest so the toolchains are pinned, an automated assertion that the printed line matches the documented comment, a continuous-integration definition that runs that assertion on each change, and a restored `README.md` recording the set's purpose, which commit `0664094` deleted.

**Integration points not covered.** Because the system has no interfaces beyond stdout, none of the following is addressed anywhere in the checkout: HTTP or REST APIs, GraphQL, gRPC, event or message queues, webhook callbacks, scheduled jobs, database drivers, identity providers, logging or metrics export, and repository-to-repository linkage such as a git submodule reference. The deleted original `README.md` title suggests placement as a child repository in a broader hierarchy, but no linkage mechanism for that placement exists in the checkout.

**Unsupported use cases.** The set cannot serve as a service of any kind, cannot process or transform data, cannot accept user input or parameters, cannot be configured without editing source, cannot run concurrently or continuously, cannot be installed as a dependency of another project, and cannot report on its own behaviour beyond the single line it prints. Any requirement of that shape belongs to a different system than the one in this repository.


## 1.4 References

Every statement in this section rests on the repository contents listed below. No external web source was consulted; all facts derive from the checkout, its git history, and direct execution of the artifacts in the verification environment.

- `hello.java` — the Java sample: `public class Hello` in the default package, Javadoc line at line 2, `public static void main(String[] args)` at line 3, `System.out.println("Hello, World!")` at line 4; established the Java component, its entry-point contract and its unused `args` parameter. 6 lines, 173 bytes.
- `hello.js` — the JavaScript sample: JSDoc comment and one top-level `console.log("Hello, World!")` statement; established the Node.js component, its zero-import script form and the absence of any export. 2 lines, 80 bytes.
- `hello.py` — the Python sample: `#` comment and one module-level `print("Hello, World!")` statement; established the CPython component and the absence of imports or importable symbols. 2 lines, 68 bytes.
- Repository root (folder path `""`) — established the complete inventory: exactly these three files, no sub-folders, no manifest, no test, no CI, no configuration and no ignore file anywhere in the tree.
- `README.md` (deleted in commit `0664094`; content recovered from `c9bac6c^`) — its single line `# submodule_repo_child_level_1` established the only recorded naming context for the project and the fact that no prose purpose statement survives in the repository.
- Git history (`c9bac6c`, `0cffdc1`, `b16b93a`, `a64c831`, `0664094`, `58d45eb`) — established the creation order of the three samples, the deletion of the README, and that commit `58d45eb` added the one-line behaviour comments to all three files; HEAD is `58d45ebdaff37903e068b1459b700042dd2fe61e`.
- Direct execution of `hello.py` under Python 3.12.3 and `hello.js` under Node.js v22.23.5 — established exit status 0, the exact 14-byte stdout `Hello, World!\n`, and byte-identical output across the two languages (MD5 `bea8252ff4e80f41719ea13cdf007273`), plus the absence of a JDK and therefore the source-derived basis for `hello.java` behaviour.
- Case-insensitive search of every tracked file for `test`, `import`, `require`, `dependenc`, `docker`, `.env`, `secret`, `http`, `socket`, `sql`, `database` and `auth` — returned zero matches, establishing the out-of-scope and no-integration claims in sections 1.2.1 and 1.3.2.


# 2. Product Requirements

## 2.1 Feature Catalog

The checkout holds exactly three source files — `hello.java`, `hello.js` and `hello.py` — and no manifest, test, configuration, build script or deployment descriptor. A product requirement in this system can therefore only trace to behaviour a file exhibits when executed or to text a file contains. Five features account for everything the repository does, with no remainder: one output behaviour shared by all three artifacts (F-001), three independently runnable per-toolchain artifacts (F-002, F-003, F-004), and the inline comment that states each file's expected output (F-005). No feature is proposed here that the source does not already realise; all five are `Completed` in the sense that the implementing artifact exists in commit `58d45eb`.

### 2.1.1 Feature Summary

Table 2.1 lists every feature with its category and priority. Priority follows the dependency structure: F-001 is the behaviour the whole set exists to produce, the three artifact features are the interchangeable means of producing it, and F-005 is the only in-repository statement of the expected result.

| Feature ID | Feature name | Category | Priority |
|---|---|---|---|
| F-001 | Fixed-Line Greeting Emission | Core output / console I/O | Critical |
| F-002 | Java Entry-Point Sample | Language sample / toolchain demonstrator | High |
| F-003 | Node.js Script Sample | Language sample / toolchain demonstrator | High |
| F-004 | Python Script Sample | Language sample / toolchain demonstrator | High |
| F-005 | Inline Behaviour Contract | Self-documentation | Medium |

Table 2.2 records completion status against the artifact that implements each feature, together with the basis on which the feature was verified while writing this specification.

| Feature ID | Status | Implementing artifact | Verification basis |
|---|---|---|---|
| F-001 | Completed | All three files, one statement each | Observed: identical 14-byte stdout and exit status 0 from `hello.py` and `hello.js` |
| F-002 | Completed | `hello.java` (6 lines, 173 bytes) | Source inspection; no JDK present in the verification environment |
| F-003 | Completed | `hello.js` (2 lines, 80 bytes) | Observed under Node.js v22.23.5 |
| F-004 | Completed | `hello.py` (2 lines, 68 bytes) | Observed under CPython 3.12.3 |
| F-005 | Completed | One comment line in each file | Commit `58d45eb` diff and the three comment lines as committed |

### 2.1.2 F-001 — Fixed-Line Greeting Emission

| Field | Value | Evidence |
|---|---|---|
| Feature ID | F-001 | — |
| Feature name | Fixed-Line Greeting Emission | — |
| Category | Core output / console I/O | — |
| Priority | Critical | Sole capability of the system |
| Status | Completed | `hello.java:4`, `hello.js:2`, `hello.py:2` |

**Overview.** All three artifacts perform one operation: write the constant literal `Hello, World!` followed by a single line terminator to standard output, then terminate normally. The string is fixed at authoring time, so no argument, environment variable, clock or stdin content can influence the result. The identifier `Hello, World!` appears exactly twice in each file — once inside the behaviour comment and once inside the executable statement — which is the total extent of the system's output logic.

**Business value.** The repository records no business case, revenue model or customer. The value F-001 delivers is the one the artifacts demonstrably provide: a deterministic, byte-identical observable result produced independently by three toolchains, which makes a successful run usable as evidence that the corresponding runtime is installed and functioning. Commit `58d45eb` treats this line as the samples' contract, stating in its message that "every sample still prints Hello, World! and exits 0".

**User benefits.** An operator obtains a pass/fail signal from a single line of output and the process exit status, without reading source or configuring anything. Because the output is a constant, no expected output needs to be supplied: the documented comment and the printed line are the same text.

**Technical context.** The behaviour is reached through three unrelated primitives — `System.out.println` on the implicitly imported `java.lang.System` stream, the Node.js global `console.log`, and the CPython built-in `print`. Each appends its own line terminator, so the observed stream is 14 bytes (`H e l l o ,   W o r l d ! \n`); `System.out.println` would use the platform separator instead of a bare line feed. None of the three reads input, holds state between runs, or contains a branch, loop or exception handler.

**Dependencies.**

| Dependency type | Item | Evidence |
|---|---|---|
| Prerequisite features | None | F-001 is realised by F-002, F-003 and F-004; it depends on no feature |
| System dependencies | A JDK, a Node.js runtime, or CPython 3 — any one suffices to observe the behaviour | One output statement per file |
| External dependencies | None; no package, manifest, lockfile or download step | No `package.json`, `pom.xml`, `build.gradle` or `requirements.txt` in the tree |
| Integration requirements | Standard output stream and process exit status only | Zero matches for `http`, `socket`, `sql`, `database` and `auth` across all tracked files |

### 2.1.3 F-002 — Java Entry-Point Sample

| Field | Value | Evidence |
|---|---|---|
| Feature ID | F-002 | — |
| Feature name | Java Entry-Point Sample | — |
| Category | Language sample / toolchain demonstrator | — |
| Priority | High | One of three interchangeable artifacts |
| Status | Completed | `hello.java`, 6 lines, 173 bytes |

**Overview.** `hello.java` declares `public class Hello` in the default (unnamed) package with no imports, fields, generic parameters, annotations, supertypes or explicit constructor, and exactly one method: `public static void main(String[] args)` at line 3. That signature is the JVM launcher's entry-point convention, and the body is a single `System.out.println("Hello, World!")` call at line 4.

**Business value.** The file is the smallest artifact that proves a JDK can compile and start a class, so it serves as the toolchain check for the Java side of the set.

**User benefits.** A reader sees the canonical entry-point signature and its documentation comment in six lines; an operator who runs it sees the same line the other two samples print.

**Technical context.** The file name and its public type do not agree: the file is `hello.java` while line 1 declares `public class Hello`. The Java Language Specification §7.6 makes the file-name/type-name restriction an optional host-system rule that javac elects to enforce, so `javac hello.java` fails with `hello.java:1: error: class Hello is public, should be declared in a file named Hello.java` and writes no class file. The JDK 11+ single-file source launcher (`java hello.java`, JEP 330) explicitly does not enforce that restriction: it compiles in memory, runs the first top-level class, and writes no `.class` file. The only working invocation for this artifact is therefore `java hello.java` under JDK 11 or later; the two-step `javac hello.java` followed by `java Hello` fails at the first step. This is a property of the artifact as committed, and it means Section 1.2.3's statement that the Java class name matches its file name does not hold for the code in the repository. No JDK was present in the verification environment, so F-002's runtime behaviour is derived from the source plus the JEP 330 and `java(1)` documentation rather than from an observed run.

**Dependencies.**

| Dependency type | Item | Evidence |
|---|---|---|
| Prerequisite features | F-001 (the output it emits) | `hello.java:4` |
| System dependencies | JDK 11 or later, for source-file launch mode | File-name/class-name mismatch rules out plain `javac`; `javac` and `java` both absent here |
| External dependencies | None; no `pom.xml`, `build.gradle`, module descriptor or third-party class | No build file in the repository; no `import` statement in the file |
| Integration requirements | Standard output via `System.out`, process exit status | Line 4; no other stream is touched |

### 2.1.4 F-003 — Node.js Script Sample

| Field | Value | Evidence |
|---|---|---|
| Feature ID | F-003 | — |
| Feature name | Node.js Script Sample | — |
| Category | Language sample / toolchain demonstrator | — |
| Priority | High | One of three interchangeable artifacts |
| Status | Completed | `hello.js`, 2 lines, 80 bytes |

**Overview.** `hello.js` is a two-line Node.js entry script: a JSDoc comment on line 1 and a single top-level statement, `console.log("Hello, World!")`, on line 2. Node.js executes the top-level statement directly, so the file needs no `main` function, no module declaration and no build step.

**Business value.** The file proves that a Node.js runtime can load and execute a script, and it demonstrates that a JavaScript program's entry point is the script body itself rather than a declared function.

**User benefits.** A reader learns the trivial-case Node.js invocation (`node hello.js`) with no project scaffolding; the printed line matches the other two samples byte for byte.

**Technical context.** The script imports nothing, declares no variable, function or class, and exports nothing. Loading it as a module — `require('./hello.js')` — still prints the line, because the statement is at top level, and returns an empty exports object with zero keys. The only API it touches is the runtime-provided global `console`; the only file-level construct is the comment. Observed cost is dominated by runtime start-up: twenty sequential runs completed in 441 ms, about 22 ms each.

**Dependencies.**

| Dependency type | Item | Evidence |
|---|---|---|
| Prerequisite features | F-001 (the output it emits) | `hello.js:2` |
| System dependencies | Any Node.js runtime supplying the global `console` object | No `require` or `import`; verified under v22.23.5 |
| External dependencies | None; no `package.json` and no installed package | No manifest in the repository |
| Integration requirements | Standard output stream, process exit status | Only `console.log` is called |

### 2.1.5 F-004 — Python Script Sample

| Field | Value | Evidence |
|---|---|---|
| Feature ID | F-004 | — |
| Feature name | Python Script Sample | — |
| Category | Language sample / toolchain demonstrator | — |
| Priority | High | One of three interchangeable artifacts |
| Status | Completed | `hello.py`, 2 lines, 68 bytes |

**Overview.** `hello.py` is a two-line CPython script: a `#` comment on line 1 and one module-level statement, `print("Hello, World!")`, on line 2. The interpreter executes module-level statements in order, so running the file is the whole program.

**Business value.** The file proves that a CPython 3 interpreter can parse and execute a source file, and it demonstrates the shortest Python script with observable output.

**User benefits.** A reader sees the smallest runnable Python program together with its documented expected output; an operator runs `python3 hello.py` and compares one line.

**Technical context.** The file has no imports, no function or class definition, and therefore exposes no importable symbol: `import hello` prints the greeting and yields no public names. The only API used is the built-in `print` function. Observed cost is about 11 ms per invocation (twenty sequential runs in 217 ms). A syntax check with `python3 -m py_compile hello.py` succeeds but writes a `__pycache__/` directory into the repository, which no `.gitignore` excludes; direct execution creates no files.

**Dependencies.**

| Dependency type | Item | Evidence |
|---|---|---|
| Prerequisite features | F-001 (the output it emits) | `hello.py:2` |
| System dependencies | CPython 3 with the built-in `print` function | No `import` statement; verified under 3.12.3 |
| External dependencies | None; no `requirements.txt` and no site-packages dependency | No manifest in the repository |
| Integration requirements | Standard output stream, process exit status | Only `print` is called |

### 2.1.6 F-005 — Inline Behaviour Contract

| Field | Value | Evidence |
|---|---|---|
| Feature ID | F-005 | — |
| Feature name | Inline Behaviour Contract | — |
| Category | Self-documentation | — |
| Priority | Medium | The only written statement of expected output in the repository |
| Status | Completed | Commit `58d45eb` |

**Overview.** Each file carries one comment stating its expected output, written in that language's idiom: a Javadoc block at `hello.java:2`, a JSDoc block at `hello.js:1`, and a `#` comment at `hello.py:1`. All three read `Prints "Hello, World!" to standard output.` and sit immediately above the statement that produces the output.

**Business value.** Commit `0664094` deleted the only `README.md` (a single heading line, `# submodule_repo_child_level_1`), leaving the source files as the repository's entire prose surface. F-005 restores an explicit statement of expected behaviour at the point of execution, so a reader or a maintainer can confirm correctness by comparing the printed line with the adjacent comment — and commit `58d45eb` records that contract as its purpose.

**User benefits.** No external document is needed to know what a successful run prints; the expectation travels with the file through copies, diffs and reviews.

**Technical context.** The change is comment-only, so it cannot alter behaviour: `58d45eb` states that no statement, indentation or ordering changed and that every sample still prints `Hello, World!` and exits 0. Because a copy of the literal now exists in a comment as well as in code, the two occurrences must be edited together; a divergence would leave the comment asserting output the code no longer produces.

**Dependencies.**

| Dependency type | Item | Evidence |
|---|---|---|
| Prerequisite features | F-001, F-002, F-003, F-004 — the comments describe the output of statements that must exist | Comment sits directly above each output statement |
| System dependencies | Each language's comment syntax and its documentation convention | Javadoc, JSDoc and `#` forms in the three files |
| External dependencies | None | No documentation generator, linter or doc build exists in the repository |
| Integration requirements | None; comments are not consumed by any tool in the checkout | No build, lint or doc configuration present |


## 2.2 Functional Requirements

This subsection states each feature's requirements as individually verifiable items. Every acceptance criterion is written so that it can be decided by running one command or by inspecting one named line, because the system exposes no interface other than standard output and the process exit status.

### 2.2.1 Requirement Conventions

| Convention | Rule | Applied here |
|---|---|---|
| Requirement ID | `F-XXX-RQ-YYY`, where `XXX` is the owning feature and `YYY` a three-digit sequence | F-001 holds RQ-001 to RQ-006; F-002 to F-005 hold RQ-001 to RQ-004 each |
| Priority scale | Must-Have, Should-Have, Could-Have | Must-Have items are the observable contract; Should-Have items extend it across languages |
| Complexity scale | High, Medium, Low | Every requirement is Low: each is satisfied by one statement, one comment line, or the absence of a construct |
| Verification | A command with an observable result, or a named source line | Commands: `python3 hello.py`, `node hello.js`, `node --check hello.js`, `python3 -m py_compile hello.py`, `java hello.java` |

Two conventions follow from the repository's state and shape every criterion below. First, only two of the three artifacts can be executed in the verification environment, because `javac` and `java` are both absent while Python 3.12.3 and Node.js v22.23.5 are present; Java requirements are therefore marked with an acceptance criterion that a JDK-equipped environment must satisfy. Second, because there is no test framework, no manifest and no CI configuration in the checkout, no requirement in this section is currently automated — each is a manual check whose expected result is stated exactly.

### 2.2.2 F-001 — Fixed-Line Greeting Emission Requirements

| Requirement ID | Description | Acceptance criteria | Priority |
|---|---|---|---|
| F-001-RQ-001 | Write the exact constant line `Hello, World!` followed by one line terminator to standard output | stdout is exactly 14 bytes, `H e l l o ,   W o r l d ! \n`, and stderr is empty. Observed for `python3 hello.py` and `node hello.js`; for `java hello.java` under JDK 11+ the same 14 bytes are required (not runnable here) | Must-Have |
| F-001-RQ-002 | Terminate normally after the single write | Process exit status is 0 and no diagnostic is printed. Observed: 0 for both runnable samples | Must-Have |
| F-001-RQ-003 | Produce exactly one line per run, deterministically | Five consecutive runs yield one distinct output line when de-duplicated | Must-Have |
| F-001-RQ-004 | Ignore every runtime input channel | `python3 hello.py a b c`, `node hello.js a b c` and `echo SOMETHING \| python3 hello.py` all print the unchanged line; `hello.java` declares `String[] args` but never reads it | Must-Have |
| F-001-RQ-005 | Agree byte for byte across the three languages | stdout digests are identical across artifacts: MD5 `bea8252ff4e80f41719ea13cdf007273` for `hello.py` and `hello.js`; a JDK-equipped run of `java hello.java` must match the same digest | Should-Have |
| F-001-RQ-006 | Cause no side effect other than the stdout write | No file, directory, network connection or retained state results from a run | Must-Have |

| Requirement ID | Complexity | Input parameters | Output / response |
|---|---|---|---|
| F-001-RQ-001 | Low | None; the literal is fixed at authoring time | One line on stdout, 14 bytes |
| F-001-RQ-002 | Low | None | Exit status 0, empty stderr |
| F-001-RQ-003 | Low | None | The same 14 bytes on every run |
| F-001-RQ-004 | Low | Any arguments, or any stdin content | The unchanged 14 bytes; inputs are discarded |
| F-001-RQ-005 | Low | None | Identical digest across the three artifacts |
| F-001-RQ-006 | Low | None | No filesystem, network or persisted state change |

| Requirement ID | Business rules and data validation | Security requirements | Compliance requirements |
|---|---|---|---|
| F-001-RQ-001 | Output must equal the literal stated in the F-005 comment: single constant, capital `H` and `W`, comma then space, exclamation mark, one terminator, no trailing blanks | No untrusted data reaches the write; the argument is a compile-time or parse-time constant | None identified in the repository |
| F-001-RQ-002 | A non-zero exit or any stderr output fails the requirement | None beyond the above | None identified |
| F-001-RQ-003 | Output must not vary with time, host, locale or environment | None; no configuration or environment value is read | None identified |
| F-001-RQ-004 | Arguments and stdin must not change, prefix or duplicate the line | No parsing of external input, so no injection surface exists | None identified |
| F-001-RQ-005 | Parity is byte-level, including the terminator, not visible-text-level | None | None identified |
| F-001-RQ-006 | A run must leave the working tree unchanged relative to `git status` | No filesystem, network or credential access in any artifact | None identified |

### 2.2.3 F-002 — Java Entry-Point Sample Requirements

| Requirement ID | Description | Acceptance criteria | Priority |
|---|---|---|---|
| F-002-RQ-001 | Declare the canonical JVM entry point | `hello.java:3` reads `public static void main(String[] args)` inside `public class Hello`, declared in the default package with no imports | Must-Have |
| F-002-RQ-002 | Be launchable without a build step, from the source file alone | `java hello.java` under JDK 11 or later prints the greeting and exits 0, writing no `.class` file. Plain `javac hello.java` is not an acceptable invocation: it fails on the file-name/class-name mismatch | Must-Have |
| F-002-RQ-003 | Depend on no module, package or third-party class | The file contains no `import`, no `package` declaration, no `module-info` and no reference outside `java.lang` | Must-Have |
| F-002-RQ-004 | Accept a command-line argument array without failing or changing output | `java hello.java extra args` prints the same 14 bytes and exits 0; `args` is declared and never read | Should-Have |

| Requirement ID | Complexity | Input parameters | Output / response |
|---|---|---|---|
| F-002-RQ-001 | Low | None | A public class `Hello` with one static `main` method |
| F-002-RQ-002 | Low | Optional `String[]` arguments, ignored | One line on stdout via `System.out.println`; no class file emitted in source-file mode |
| F-002-RQ-003 | Low | None | Compilation unit resolvable using only `java.lang` |
| F-002-RQ-004 | Low | Zero or more arguments | The unchanged greeting line |

| Requirement ID | Business rules and data validation | Security requirements | Compliance requirements |
|---|---|---|---|
| F-002-RQ-001 | The entry-point signature must remain exactly `public static void main(String[] args)`; any other signature leaves the launcher without a target | No reflection, dynamic class loading or `System.exit` call | None identified |
| F-002-RQ-002 | File name `hello.java` does not match `public class Hello`, so only the single-file source launcher is valid; the file must not be renamed without also renaming the class | No privileged API, no file or network access | None identified |
| F-002-RQ-003 | Only implicitly imported `java.lang.System` may be used | No deserialization, no native calls | None identified |
| F-002-RQ-004 | The `args` parameter must stay declared (entry-point contract) and unread (input immunity) | No argument is validated or echoed, so no injection surface exists | None identified |

### 2.2.4 F-003 — Node.js Script Sample Requirements

| Requirement ID | Description | Acceptance criteria | Priority |
|---|---|---|---|
| F-003-RQ-001 | Run as a top-level entry script | `node hello.js` prints the 14-byte line and exits 0; verified under Node.js v22.23.5 | Must-Have |
| F-003-RQ-002 | Use only runtime-provided globals | The file contains no `require`, `import`, `module.exports` or bare specifier; the only API used is the global `console` | Must-Have |
| F-003-RQ-003 | Export nothing | `require('./hello.js')` prints the line and returns an object with zero export keys; verified | Should-Have |
| F-003-RQ-004 | Be syntactically valid to the runtime's checker | `node --check hello.js` exits 0; verified | Should-Have |

| Requirement ID | Complexity | Input parameters | Output / response |
|---|---|---|---|
| F-003-RQ-001 | Low | None; script arguments are ignored | One line via `console.log`, exit status 0 |
| F-003-RQ-002 | Low | None | No module resolution performed |
| F-003-RQ-003 | Low | None | Empty exports object alongside the printed line |
| F-003-RQ-004 | Low | The source file | Exit status 0 with no diagnostic |

| Requirement ID | Business rules and data validation | Security requirements | Compliance requirements |
|---|---|---|---|
| F-003-RQ-001 | The output statement must remain at top level; moving it into a function would stop execution from printing | No `eval`, no dynamic `require`, no `child_process` | None identified |
| F-003-RQ-002 | No dependency may be added, since no `package.json` exists to record one | No network, filesystem or environment access | None identified |
| F-003-RQ-003 | Exporting a symbol would change the module's shape and is not permitted | None beyond the above | None identified |
| F-003-RQ-004 | Syntax must remain valid for the installed runtime without transpilation | None | None identified |

### 2.2.5 F-004 — Python Script Sample Requirements

| Requirement ID | Description | Acceptance criteria | Priority |
|---|---|---|---|
| F-004-RQ-001 | Run as a module-level script | `python3 hello.py` prints the 14-byte line and exits 0; verified under CPython 3.12.3 | Must-Have |
| F-004-RQ-002 | Use only built-in functions | The file contains no `import` statement and calls only the built-in `print` | Must-Have |
| F-004-RQ-003 | Define no importable symbol | `python3 -c "import hello"` prints the line and exposes no public names; verified | Should-Have |
| F-004-RQ-004 | Be syntactically valid to the interpreter | `python3 -m py_compile hello.py` exits 0; verified, producing a `__pycache__/` directory | Should-Have |

| Requirement ID | Complexity | Input parameters | Output / response |
|---|---|---|---|
| F-004-RQ-001 | Low | None; script arguments are ignored | One line via `print`, exit status 0 |
| F-004-RQ-002 | Low | None | No module import performed at run time |
| F-004-RQ-003 | Low | None | No name in the module namespace besides the built-in `print` reference |
| F-004-RQ-004 | Low | The source file | Exit status 0 and a bytecode cache directory |

| Requirement ID | Business rules and data validation | Security requirements | Compliance requirements |
|---|---|---|---|
| F-004-RQ-001 | The `print` call must remain at module level so import and execution both produce the line | No `eval`, `exec`, `subprocess` or `os` access | None identified |
| F-004-RQ-002 | No dependency may be added, since no `requirements.txt` exists to record one | No network, filesystem or environment access | None identified |
| F-004-RQ-003 | Wrapping the statement in a `main` function guarded by `__name__` would break the documented behaviour and is not permitted | None beyond the above | None identified |
| F-004-RQ-004 | Bytecode caches must not be committed; no `.gitignore` currently excludes `__pycache__/` | None | None identified |

### 2.2.6 F-005 — Inline Behaviour Contract Requirements

| Requirement ID | Description | Acceptance criteria | Priority |
|---|---|---|---|
| F-005-RQ-001 | Carry exactly one behaviour comment per file, in that language's idiom | `hello.java:2` Javadoc, `hello.js:1` JSDoc and `hello.py:1` `#` comment each read `Prints "Hello, World!" to standard output.` | Must-Have |
| F-005-RQ-002 | Place the comment adjacent to the statement it describes | In each file the comment occupies the line immediately above the output statement | Must-Have |
| F-005-RQ-003 | State the printed text accurately | The literal quoted in each comment matches the literal in the adjacent statement; `Hello, World!` occurs exactly twice per file, once in the comment and once in the code | Must-Have |
| F-005-RQ-004 | Remain behaviour-neutral | The comment is the only difference from the pre-`58d45eb` files, as that commit's diff shows, and F-001 acceptance still passes | Must-Have |

| Requirement ID | Complexity | Input parameters | Output / response |
|---|---|---|---|
| F-005-RQ-001 | Low | None | One comment node per file |
| F-005-RQ-002 | Low | None | Comment position relative to the statement |
| F-005-RQ-003 | Low | None | A literal that matches the code verbatim |
| F-005-RQ-004 | Low | None | No change to stdout or exit status |

| Requirement ID | Business rules and data validation | Security requirements | Compliance requirements |
|---|---|---|---|
| F-005-RQ-001 | The comment must use the enclosing language's syntax so it cannot be executed; the §-free wording, quotation marks and full stop are part of the contract | None; no executable content may be introduced by documentation | None identified |
| F-005-RQ-002 | The comment must not be separated from its statement by blank lines or other code | None | None identified |
| F-005-RQ-003 | If the printed literal changes, the comment must change in the same edit | None | None identified |
| F-005-RQ-004 | Comments may not be used to disable or conditionally skip the output statement | None | None identified |


## 2.3 Feature Relationships

Every relationship below is derivable from the source files themselves. The set contains no `import`, `require`, link step or inter-process call, so the relationships are of two kinds only: shared behaviour that all three artifacts produce independently, and each artifact's dependency on the one runtime that can execute it.

### 2.3.1 Feature Dependency Map

In Figure 2.1 an arrow points from a feature to what it depends on. F-001 sits at the centre because it is the behaviour the three artifact features implement; F-005 attaches to it with a dotted edge because the comment describes that behaviour without participating in it.

```mermaid
flowchart TD
    F002["F-002 Java Entry-Point Sample<br/>hello.java"]
    F003["F-003 Node.js Script Sample<br/>hello.js"]
    F004["F-004 Python Script Sample<br/>hello.py"]
    F005["F-005 Inline Behaviour Contract<br/>one comment per file"]
    F001["F-001 Fixed-Line Greeting Emission<br/>constant literal plus terminator"]
    RTJ["JDK 11 or later<br/>java hello.java"]
    RTN["Node.js runtime<br/>node hello.js"]
    RTP["CPython 3<br/>python3 hello.py"]
    OUT["stdout 14 bytes<br/>exit status 0"]
    F002 --> F001
    F003 --> F001
    F004 --> F001
    F005 -.-> F001
    F002 --> RTJ
    F003 --> RTN
    F004 --> RTP
    RTJ --> OUT
    RTN --> OUT
    RTP --> OUT
```

Table 2.20 states the same relationships in text, with the evidence for each edge.

| From | Relationship | To | Evidence |
|---|---|---|---|
| F-002 | Implements the behaviour of | F-001 | `hello.java:4` writes the literal |
| F-003 | Implements the behaviour of | F-001 | `hello.js:2` writes the literal |
| F-004 | Implements the behaviour of | F-001 | `hello.py:2` writes the literal |
| F-005 | Documents the expected result of | F-001 | Comment line in each file names the printed text |
| F-001 | Depends on nothing else in the repository | — | No prerequisite feature, module or data source exists |

No artifact depends on another artifact. Removing any one of the three leaves the other two fully functional, which is why the artifact features are recorded as interchangeable rather than layered.

### 2.3.2 Integration Points

| Integration point | Direction | Contract | Evidence |
|---|---|---|---|
| Standard output stream | Outbound, process to operator or shell | 14 bytes, `Hello, World!` plus one terminator, delivered once | Observed for `hello.py` and `hello.js`; asserted for `hello.java` from source |
| Process exit status | Outbound, process to shell | 0 on success, emitted immediately after the write | Exit status 0 observed for both runnable artifacts |
| Command-line arguments | Inbound, ignored | Any values are accepted and discarded; Java's `String[] args` is declared but never read | Verified with `python3 hello.py a b c` and `node hello.js a b c` |
| Standard input | Inbound, unread | No artifact reads stdin; piped content is ignored | Verified with `echo SOMETHING \| python3 hello.py` |
| Language runtime | Inbound, one per artifact | Java: source-file launcher; JavaScript: script interpreter with global `console`; Python: interpreter with built-in `print` | Entry construct in each file |

No further integration point exists. A case-insensitive search of all three tracked files for `http`, `socket`, `sql`, `database`, `auth`, `conf`, `env`, `secret` and `import` returns zero matches in every case, so there is no network endpoint, no datastore, no identity provider, no configuration source and no file-system contract to document. The out-of-scope table in Section 1.3.2 covers the same ground from the boundary perspective.

### 2.3.3 Shared Components

No component is shared in the code sense: the three files share no module, no generated header, no build output and no library, and each is a complete compilation or parsing unit on its own.

| Shared element | How it is shared | Consequence |
|---|---|---|
| The literal `Hello, World!` | Duplicated as a string in three independent statements | Output parity holds by construction today, but a change to one file is not propagated to the others |
| The behaviour comment text `Prints "Hello, World!" to standard output.` | Duplicated in three comment idioms | The contract is restated three times and must be edited three times if the literal changes |
| The runtime-supplied output stream | Each language exposes it through a different API — `System.out`, `console`, `print` | Common behaviour, no common implementation |
| Repository location | All three files sit at the root with no sub-folders | Neither language package structure nor documentation hierarchy distinguishes them |

The duplication is the set's only real coupling, and it is documentation-level rather than code-level: the four shared elements are the constant, its restatement as a comment, the output stream each runtime provides, and the flat file layout.

### 2.3.4 Common Services

The repository provides no common service of any kind. There is no logging service, configuration service, error-reporting service, metrics exporter, health check, scheduler, cache, queue or shared utility module — the searches cited in Section 2.3.2 return zero matches for every such concern, and no file contains a function other than `main` or a class other than `Hello`.

The single element that behaves like a common facility is the standard output stream. Each language surface supplies it without configuration, which is what allows the same 14 bytes to be produced with no shared code: `System.out.println` in `hello.java`, the global `console.log` in `hello.js`, and the built-in `print` in `hello.py`. Recorded as a common service it would overstate the design; the honest description is that the three runtimes each offer an equivalent primitive that the sample set uses once.


## 2.4 Implementation Considerations

The considerations below are properties of three single-statement programs, so each is concrete rather than projected. Where a performance figure is given it was measured in the verification environment (CPython 3.12.3, Node.js v22.23.5); where the Java path could not be measured, that is stated.

### 2.4.1 F-001 — Fixed-Line Greeting Emission

| Dimension | Constraint or requirement | Impact and evidence |
|---|---|---|
| Technical constraints | The literal and its terminator must reach the compiler or interpreter byte-identical; all three files are ASCII with LF endings and a trailing newline | Any re-encoding or line-ending conversion risks changing the 14-byte stream; `System.out.println` uses the platform separator rather than a bare line feed |
| Performance requirements | One write per process; no latency target is recorded or meaningful | Dominated by runtime start-up: ~11 ms per `python3` run and ~22 ms per `node` run, measured over twenty sequential runs each |
| Scalability | No throughput, concurrency or capacity dimension exists; each run is one short-lived process writing one line | Cost scales linearly in invocations; there is no server, pool, socket or retained state to saturate |
| Security implications | No untrusted input reaches the write, so no validation, encoding or injection control is required | Verified by the input-immunity tests in F-001-RQ-004; no credential, secret or network access exists in any file |
| Maintenance requirements | The literal appears twice per file — once in the comment, once in the statement — so both must change together | A divergence would leave the F-005 comment asserting text the code no longer prints |

### 2.4.2 F-002 — Java Entry-Point Sample

| Dimension | Constraint or requirement | Impact and evidence |
|---|---|---|
| Technical constraints | `public class Hello` in a file named `hello.java` violates JLS §7.6, which javac enforces; only the JDK 11+ single-file source launcher tolerates it | `javac hello.java` fails with `class Hello is public, should be declared in a file named Hello.java`; `java hello.java` compiles in memory, runs the first top-level class and writes no class file |
| Performance requirements | JVM start-up dominates; no target is recorded | Not measurable here: neither `javac` nor `java` exists in the verification environment, so the Java path is the slowest and least verified of the three |
| Scalability | Single-threaded, single-shot, no state | A new JVM is created per invocation; nothing is reused between runs |
| Security implications | Entry point is `public static`, class is in the default package, so no access control or module boundary is expressed | No reflection, class loading, file or network access; `args` is declared but never read, so no input surface |
| Maintenance requirements | The file-name/class-name mismatch is a latent trap: renaming the file to `Hello.java` would make the `javac` path work, and renaming the class would break the launcher's target | Any migration to a build tool or package structure must resolve the mismatch deliberately, since a Maven or Gradle build would compile and fail |

### 2.4.3 F-003 — Node.js Script Sample

| Dimension | Constraint or requirement | Impact and evidence |
|---|---|---|
| Technical constraints | No `package.json` exists, so the file must run as a CommonJS-style script with no `"type"` field; it must not use ESM syntax or bare module specifiers | `node hello.js` and `node --check hello.js` both exit 0 under v22.23.5 |
| Performance requirements | ~22 ms per invocation, dominated by runtime start-up | Measured: twenty sequential runs in 441 ms |
| Scalability | No concurrency; one process, one statement | Adding a `package.json` with dependencies is the only way this file's cost profile could change materially |
| Security implications | The only API reached is the global `console`; no `require`, `eval`, `child_process` or network module is loaded | Zero matches for `require`, `http` and `socket` in the file |
| Maintenance requirements | Top-level placement of the statement is load-bearing: wrapping it in a function or adding an `if (require.main === module)` guard would stop a plain `node hello.js` run from printing | The file also prints when loaded via `require`, which is inherent to top-level statements and must be accepted or restructured |

### 2.4.4 F-004 — Python Script Sample

| Dimension | Constraint or requirement | Impact and evidence |
|---|---|---|
| Technical constraints | CPython 3 only; the file uses no `from __future__` import and no type hints, so it parses under any Python 3 release | Verified under 3.12.3; no `import` statement present |
| Performance requirements | ~11 ms per invocation, the fastest of the three | Measured: twenty sequential runs in 217 ms |
| Scalability | No concurrency, no state, no resource held | One interpreter process per run |
| Security implications | Only the built-in `print` is called; no `eval`, `exec`, `subprocess`, `os` or socket use | Zero matches for `import`, `env` and `secret` in the file |
| Maintenance requirements | The statement must stay at module level: the documented behaviour, including the effect on import, depends on it. A `__pycache__/` directory is produced by `py_compile` and is not excluded, because no `.gitignore` exists | Verified: `python3 -m py_compile hello.py` creates `__pycache__/`, which showed as untracked in `git status` |

### 2.4.5 F-005 — Inline Behaviour Contract

| Dimension | Constraint or requirement | Impact and evidence |
|---|---|---|
| Technical constraints | Each comment must use its file's native syntax — a Javadoc block, a JSDoc block, a `#` line — so it cannot be executed | The three comment lines are the only documentation in the repository since `0664094` deleted `README.md` |
| Performance requirements | None; comments are discarded at parse or compile time | No measurable effect on the ~11 ms and ~22 ms run times |
| Scalability | Not applicable | The contract is restated once per file and does not vary with load |
| Security implications | Documentation must not introduce executable content or credentials | Comment text contains only the sample's expected output |
| Maintenance requirements | Comment and statement must be edited together, and the comment must keep sitting directly above the statement it describes | Commit `58d45eb` is the only change of this kind; its diff shows comment-only lines added above the output statement in each file |

### 2.4.6 Cross-Feature Constraints

| Constraint | Statement | Evidence |
|---|---|---|
| No dependency or build manifest | Nothing pins a runtime version; compatibility is limited to "a JDK 11+", "a Node.js runtime" and "a CPython 3 interpreter" | No `package.json`, `pom.xml`, `build.gradle`, `requirements.txt`, `.nvmrc`, `.tool-versions` or `Dockerfile` in the tree |
| No automated verification | Every requirement in Section 2.2 is checked by hand; no test, assertion or CI workflow exists | No test file, framework or workflow definition anywhere in the checkout |
| No ignore rules | Generated artifacts such as `__pycache__/` and any `Hello.class` from a local javac run would appear as untracked files | No `.gitignore` or `.blitzyignore` present |
| One unverified toolchain | The Java artifact cannot be exercised where no JDK is installed, so two of three artifacts are observed and one is source-derived | `javac` and `java` absent; `python3` 3.12.3 and `node` v22.23.5 present |
| Deleting the README removed all prose context | Purpose and expected behaviour survive only in the code and its comments | `c9bac6c` created a one-line `README.md`; `0664094` deleted it |


## 2.5 Traceability and Process Flows

### 2.5.1 Process Flow for a Single Run

Figure 2.2 traces the one process the system performs. The only branch that the artifacts themselves dictate is which runtime executes the file; the failure branches on the right are properties of the host environment, and the `hello.java` branch carries the extra condition that a JDK 11 or later must be present for source-file launch.

```mermaid
flowchart TD
    W["Write 14 bytes to stdout<br/>Hello, World! plus line feed"] --> EXIT(["Process exits with status 0"])
    SEL([Operator selects one artifact]) --> CHOICE{Which artifact}
    CHOICE --> P1["python3 hello.py"]
    CHOICE --> N1["node hello.js"]
    CHOICE --> J1["java hello.java<br/>JDK 11 or later"]
    P1 --> CP{CPython 3 present}
    N1 --> CN{Node.js present}
    J1 --> CJ{JDK 11 or later present}
    CP -->|no| EP["Command not found<br/>non-zero exit"]
    CN -->|no| EN["Command not found<br/>non-zero exit"]
    CJ -->|no| EJ["Diagnostic on stderr<br/>non-zero exit"]
    CP -->|yes| RP["Interpreter executes the print statement"]
    CN -->|yes| RN["Runtime executes console.log"]
    CJ -->|yes| RJ["Compiler runs in memory<br/>first top-level class executed"]
    RP --> W
    RN --> W
    RJ --> W
```

The two ways an operator can leave this flow are both environmental. A missing runtime produces the failure branches above. Choosing `javac hello.java` instead of `java hello.java` fails before the write for a code-level reason: javac enforces JLS §7.6 against the `hello.java` / `public class Hello` mismatch, so no class file is produced and no greeting is printed. The Java acceptance criterion F-002-RQ-002 therefore names the source launcher as the only valid invocation.

### 2.5.2 Feature-to-Requirement-to-Verification Traceability

| Feature ID | Requirement IDs | Primary acceptance criterion | Verification method |
|---|---|---|---|
| F-001 | F-001-RQ-001 to RQ-006 | Exactly 14 bytes on stdout, exit status 0, one line per run | `python3 hello.py`, `node hello.js`; `od -c` on the output; digest comparison |
| F-002 | F-002-RQ-001 to RQ-004 | `java hello.java` prints the line under JDK 11+; no imports in source | Source inspection of `hello.java:1-6`; run requires a JDK, not present here |
| F-003 | F-003-RQ-001 to RQ-004 | `node hello.js` prints the line, exit 0, zero exports | `node hello.js`, `node --check hello.js`, `node -e "require('./hello.js')"` |
| F-004 | F-004-RQ-001 to RQ-004 | `python3 hello.py` prints the line, exit 0, no public names | `python3 hello.py`, `python3 -m py_compile hello.py`, `python3 -c "import hello"` |
| F-005 | F-005-RQ-001 to RQ-004 | Comment line above each output statement states the printed text | `grep -n "Prints" hello.java hello.js hello.py` and the `58d45eb` diff |

Two further tables close the trace from feature to artifact to the evidence that the feature exists as specified.

| Feature ID | Artifact | Requirement satisfied as committed | Evidence |
|---|---|---|---|
| F-001 | `hello.java`, `hello.js`, `hello.py` | RQ-001, RQ-002, RQ-003, RQ-004, RQ-006 observed for the two runnable artifacts; RQ-005 partially observed | Two identical digests `bea8252ff4e80f41719ea13cdf007273` |
| F-002 | `hello.java` | RQ-001, RQ-003 by source; RQ-002, RQ-004 by source and JEP 330 documentation | File contents, 6 lines, 173 bytes |
| F-003 | `hello.js` | All four requirements observed | Node.js v22.23.5 runs and syntax check |
| F-004 | `hello.py` | All four requirements observed | CPython 3.12.3 runs and byte-compile check |
| F-005 | One comment line in each of the three files | All four requirements observed | Comment text at `hello.java:2`, `hello.js:1`, `hello.py:1` |

| Feature ID | Requirements left unverified | Reason | What would close it |
|---|---|---|---|
| F-002 | F-002-RQ-002, F-002-RQ-004 | No JDK in the verification environment | `java hello.java` under JDK 11+ |
| F-001 | F-001-RQ-005 for the Java artifact | Same absence of a JDK | Compare `java hello.java` output digest with `bea8252ff4e80f41719ea13cdf007273` |

### 2.5.3 Workflow Traceability

The two operator workflows recorded in Section 1.3.1 map onto the feature set without remainder, which is the strongest available evidence that the catalog is complete: every step of every supported workflow is satisfied by a catalogued feature.

| Workflow | Step | Feature exercised | Reference |
|---|---|---|---|
| A — verify one toolchain | Choose the language whose runtime is in question | F-002, F-003 or F-004 | Section 1.3.1 |
| A — verify one toolchain | Invoke the file with its runtime | F-002, F-003 or F-004 | Section 2.2.3 to 2.2.5 |
| A — verify one toolchain | Read the printed line and the exit status | F-001 | Section 2.2.2 |
| A — verify one toolchain | Compare the printed line with the documented result | F-005 | Section 2.2.6 |
| B — demonstrate an entry-point idiom | Read how the language declares its entry point | F-002, F-003, F-004 | Sections 2.1.3 to 2.1.5 |
| B — demonstrate an entry-point idiom | Run it and observe the documented line | F-001 and F-005 | Sections 2.2.2 and 2.2.6 |

### 2.5.4 Assumptions and Constraints

| Assumption or constraint | Statement | Basis |
|---|---|---|
| Assumption — runtime available | The operator's machine already has the JDK, Node.js or CPython 3 that the artifact needs; nothing is bundled or installed by this repository | No manifest, lockfile, installer or container definition exists |
| Assumption — direct invocation | Artifacts are started by naming the file on the runtime command line; there is no wrapper script, build phase or task runner | No `Makefile`, npm script, Gradle task or shell script in the tree |
| Constraint — Java source launch | F-002 requires JDK 11 or later, because only the single-file source launcher tolerates the `hello.java` / `public class Hello` mismatch | JLS §7.6 and JEP 330, corroborated by the java(1) pages for JDK 11, 17 and 21 |
| Constraint — file names are part of the contract | Renaming `hello.java` changes which Java invocation works; renaming `hello.py` or `hello.js` does not change behaviour but invalidates the acceptance commands | Behaviour depends only on file content for the script samples, but on the launcher contract for the Java sample |
| Assumption — ASCII-safe encoding | The literal is pure ASCII, so any ASCII-compatible encoding preserves the 14-byte output | `od -c` of the observed stream; all three files are ASCII with LF endings |
| Constraint — no automated guard | Nothing fails a build if a sample stops printing the documented line, because no build or test exists | Absence of test files and CI configuration |
| Assumption — exit status is the success signal | Status 0 with the expected line means the toolchain works; any other result means it does not | The samples produce no other observable outcome |

### 2.5.5 Requirement Versions and Related Specifications

| Requirement group | Version | Baseline | Status |
|---|---|---|---|
| F-001 requirements | 1.0 | HEAD `58d45ebdaff37903e068b1459b700042dd2fe61e` | Current; first documented version, no superseded revision exists |
| F-002 requirements | 1.0 | HEAD `58d45eb`, file added in `a64c831` | Current; the filename/class-name mismatch has existed since creation |
| F-003 requirements | 1.0 | HEAD `58d45eb`, file added in `0cffdc1` | Current |
| F-004 requirements | 1.0 | HEAD `58d45eb`, file added in `b16b93a` | Current |
| F-005 requirements | 1.0 | HEAD `58d45eb`, comments added in `58d45eb` | Current; the only revision of the comment text |

| Related specification section | Relationship to this section |
|---|---|
| Section 1.1 Executive Summary | States the system's purpose and the parity result this section's F-001-RQ-005 formalises |
| Section 1.2 System Overview | Describes the components; Section 1.2.3's success criteria correspond to the acceptance criteria here, except that its claim of Java file-name/class-name parity is corrected in Section 2.1.3 and F-002-RQ-002 |
| Section 1.3 Scope | Defines the boundary that makes the feature catalog exhaustive; Section 1.3.2's exclusions match the absent integration points in Section 2.3.2 |
| Section 2.3 Feature Relationships | Supplies the dependency map behind the prerequisite column of every feature's dependency table |
| Figure 2.1 and Figure 2.2 | Dependency map and single-run process flow referenced from Sections 2.3.1 and 2.5.1 |


## 2.6 References

Every requirement, acceptance criterion and figure in this section rests on the sources below. Repository sources were read at HEAD `58d45ebdaff37903e068b1459b700042dd2fe61e`; two web sources were consulted for one external language rule that could not be tested locally because no JDK is installed in the verification environment.

- `hello.java` — the Java artifact: `public class Hello` at line 1, Javadoc behaviour comment at line 2, `public static void main(String[] args)` at line 3, `System.out.println("Hello, World!")` at line 4; 6 lines, 173 bytes. Established F-002's entry-point requirement, the unused `args` parameter, the absence of imports, and the `hello.java` / `public class Hello` mismatch that determines the only valid Java invocation.
- `hello.js` — the Node.js artifact: JSDoc comment at line 1, top-level `console.log("Hello, World!")` at line 2; 2 lines, 80 bytes. Established F-003's script-entry requirement, its reliance on the global `console`, and its zero-export shape.
- `hello.py` — the CPython artifact: `#` comment at line 1, module-level `print("Hello, World!")` at line 2; 2 lines, 68 bytes. Established F-004's module-level requirement, its reliance on the built-in `print`, and the absence of importable symbols.
- `README.md` (deleted in commit `0664094`; content recovered from `c9bac6c^`) — its single line `# submodule_repo_child_level_1` established that no prose statement of purpose survives, which is the grounding for F-005's priority.
- Repository root (folder path `""`) — established the exhaustive inventory behind the completeness claim of Section 2.1: exactly three files, no sub-folders, and no manifest, test, configuration, `.gitignore` or CI definition anywhere in the tree.
- Git history `c9bac6c`, `0cffdc1`, `b16b93a`, `a64c831`, `0664094`, `58d45eb` — established the creation order of the three artifacts, the deletion of `README.md`, and that `58d45eb` added the behaviour comment to each file while changing no statement, indentation or ordering.
- Commit diff `58d45eb` — the per-file hunks showing the single added comment line in each artifact; the direct evidence for F-005-RQ-001 through F-005-RQ-004.
- Keyword sweep of all three tracked files (case-insensitive) for `import`, `require`, `test`, `assert`, `http`, `socket`, `sql`, `database`, `auth`, `conf`, `env`, `secret`, `stdin`, `input`, `loop`, `while`, `for`, `if`, `throw`, `catch`, `exit`, `error`, `args`, `log`, `console`, `System`, `print` — returned zero for every term except `args` (1), `log` (1), `console` (1), `System` (1) and `print` (5). Established the absence of network, persistence, authentication, configuration, error handling, branching and testing that Section 2.3.2 relies on.
- Branch inventory (`git ls-tree` on `main`, `origin/main`, `origin/0412_01`, `origin/blitzy-a85d264e-…`, `origin/blitzy-e9698eba-…`) — confirmed the same three files on every branch that carries product code, establishing that the feature catalog covers the whole system rather than one branch of it.
- Execution of `python3 hello.py` under CPython 3.12.3 and `node hello.js` under Node.js v22.23.5 — established exit status 0, the exact 14-byte stdout `Hello, World!` plus line feed, the parity digest `bea8252ff4e80f41719ea13cdf007273`, immunity to command-line arguments and piped stdin, one distinct output line across five consecutive runs, and per-run costs of about 11 ms and 22 ms over twenty sequential runs each.
- `python3 -m py_compile hello.py`, `python3 -c "import hello"`, `node --check hello.js` and `node -e "require('./hello.js')"` — established F-004-RQ-003 and F-004-RQ-004, F-003-RQ-003 and F-003-RQ-004, the import-time print side effect, the zero-key exports object, and that byte-compiling creates an unignored `__pycache__/` directory.
- Runtime availability check (`which java javac`, `/usr/lib/jvm`, `find -name javac`) — established that neither `javac` nor `java` exists in the verification environment, which is why F-002's runtime requirements are source-derived and recorded as unverified in Section 2.5.2.
- [web] Java Language Specification, Java SE 21, Chapter 7 §7.6 *Top Level Type Declarations* (https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html) — established that the file-name/type-name restriction is an optional host-system rule that a file-based compiler may enforce for public types, the basis for the `javac hello.java` failure described in Section 2.1.3 and the constraint in Section 2.4.2.
- [web] JEP 330 *Launch Single-File Source-Code Programs* (https://openjdk.org/jeps/330) and the Java SE 11, 17 and 21 `java` command pages — established that source-file mode does not enforce the JLS §7.6 restriction, compiles in memory, writes no class file and executes the first top-level class. This is the basis for F-002-RQ-002 naming `java hello.java` under JDK 11 or later as the only valid Java invocation.


# 3. Technology Stack

## 3.1 Programming Languages

The technology stack of this repository is three programming languages and three language runtimes — nothing above them and nothing below them but the operating system's standard output stream. Each language appears as exactly one standalone source file at the repository root, nine to ten levels short of the layering a web application would have. No component mixes languages, links across languages, or shares code with another; the three artifacts are behaviourally interchangeable and technically unrelated.

### 3.1.1 Language Inventory by Component

Table 3.1 accounts for all three languages with the artifact that carries each, the entry-point convention that language imposes, and the runtime that consumes it.

| Component | Path | Language | Source form | Entry-point convention | Runtime required | Version declared in repository | Version exercised while writing this specification |
|---|---|---|---|---|---|---|---|
| Java sample | `hello.java` | Java (SE), source level pre-5 (no generics, annotations or lambdas) | 6 lines, 173 bytes, `public class Hello` in the default package | `public static void main(String[] args)` — the JVM launcher contract; `args` is declared but never read | JDK 11 or later, used in source-file launch mode | none | not exercised — no JDK in the verification environment |
| JavaScript sample | `hello.js` | JavaScript (a Node.js-hosted script; no ECMAScript edition-specific syntax) | 2 lines, 80 bytes, top-level statements, no module declaration | top-level script execution by the runtime, no `main` function | Any Node.js runtime supplying the global `console` | none | Node.js v22.23.5 |
| Python sample | `hello.py` | Python 3 (no `from __future__` import, no annotations) | 2 lines, 68 bytes, module-level statement | module-level statement execution by the interpreter, no `main` guard | Any CPython 3 interpreter supplying the built-in `print` | none | CPython 3.12.3 |

**Role of each language.** None of the three is designated primary, and no document in the repository ranks them. The roles are identical in kind and differ only in the toolchain each proves: `hello.java` demonstrates that a JDK can load a class and start its `main` method; `hello.js` demonstrates that a Node.js runtime can execute a script without any module declaration; `hello.py` demonstrates that a CPython interpreter can execute a module-level statement. Each artifact's existence is the evidence for the presence of its runtime, which is the only capability the set provides (feature F-002, F-003 and F-004 in Section 2.1).

**Properties shared by all three sources.** A byte-level scan of the three files establishes that each is pure ASCII with no byte-order mark, uses LF line endings only, and ends with a trailing newline. Together they total 10 lines and 321 bytes. None contains an `import`, `require`, `export`, `package`, `extends`, `implements` or annotation token, so every API reached is one the runtime supplies without any declared dependency. The three outputs are the same 14-byte stream `Hello, World!\n`; the Python and Node.js outputs were observed to share the MD5 digest `bea8252ff4e80f41719ea13cdf007273`.

Figure 3.1 shows the realized stack as four layers, and names the layers that a conventional application stack would have and that this repository does not.

```mermaid
flowchart TD
    subgraph Artifacts["Layer 1 - source artifacts (3 files, 321 bytes)"]
        J["hello.java<br/>Java SE source"]
        S["hello.js<br/>JavaScript script"]
        P["hello.py<br/>Python script"]
    end
    subgraph Surface["Layer 2 - runtime-provided API only, no third-party library"]
        SE["java.lang.System.out<br/>reached through the implicit import"]
        CE["Node.js global console"]
        PE["CPython built-in print"]
    end
    subgraph Runtimes["Layer 3 - language runtime, version undeclared"]
        JDK["JDK 11+<br/>single-file source launcher"]
        NODE["Any Node.js runtime"]
        CPY["Any CPython 3 interpreter"]
    end
    subgraph Missing["Layer 4 - absent from the repository"]
        NF["No framework or library"]
        NS["No external service or API"]
        ND["No database, cache or storage"]
        NB["No build, container or CI definition"]
    end
    OUT["stdout: 14-byte line, exit status 0"]
    J --> SE
    S --> CE
    P --> PE
    SE --> JDK
    CE --> NODE
    PE --> CPY
    JDK --> OUT
    NODE --> OUT
    CPY --> OUT
```

### 3.1.2 Selection Criteria and Justification

The repository records no architecture decision record, design note, issue or rationale document. Commit `c9bac6c` created a `README.md` whose entire content was the heading `# submodule_repo_child_level_1`, and commit `0664094` deleted it, so no surviving artifact states why these three languages were chosen. The criteria below are therefore the ones the artifacts demonstrably satisfy — reconstructed from the source and from the commit messages, not asserted as a recorded decision.

| Criterion | How the artifacts satisfy it | Evidence |
|---|---|---|
| Canonical entry point per language | Each file is the smallest program that starts the way its language starts a program: a `public static void main` method, a top-level statement, a module-level statement | `hello.java:3`, `hello.js:2`, `hello.py:2` |
| Zero installation step | Every API used is supplied by the runtime itself; nothing is downloaded, resolved or installed to run any file | No manifest, lockfile or package directory exists anywhere in the checkout |
| Direct source consumption | Two runtimes consume the source file as written; the third compiles it in memory, so no build output is committed or required | `node hello.js` and `python3 hello.py` both exit 0; `java hello.java` compiles on the fly per JEP 330 |
| Byte-identical output across languages | The constant literal is the same in all three files, so a successful run of any one proves the same observable result | Identical 14-byte stdout and shared MD5 digest for the Python and Node.js runs |
| Minimal footprint | 10 source lines and 321 bytes cover three languages and three runtimes | `wc -lc hello.java hello.js hello.py` |
| Documentation in the language's own idiom | Each file documents its expected output using that ecosystem's comment convention — Javadoc, JSDoc, `#` — added uniformly in commit `58d45eb` | `hello.java:2`, `hello.js:1`, `hello.py:1` |

**Why Java, JavaScript and Python in particular.** The selection is explained by the toolchain-verification purpose rather than by any application requirement. The three languages span the three runtime models a host must commonly provide — a compiled-to-bytecode virtual machine (JVM), a script host with an embedded API surface (Node.js), and a bytecode interpreter (CPython) — and each has a one-line program that exercises its runtime's start-up path end to end. They also cover the three ecosystems a source-only, no-manifest set can demonstrate, because none of the three programs needs a dependency resolver to run.

**What the selection does not establish.** These points are stated because the presence of a language in this repository is easy to over-read:

- No language here is the stack of any other repository. The checkout contains no `.gitmodules`, no manifest referencing a parent or sibling project, and no path in any file that reaches outside the root, so nothing connects these choices to the broader hierarchy the deleted `README.md` heading alluded to.
- The three languages never interoperate. There is no FFI bridge, no subprocess call, no shared file and no common data format between them; each file is a closed world.
- The set is not a skeleton for a service. Nothing here fixes a convention for routing, dependency injection, configuration, logging or testing that a larger application could adopt.
- The choice of Java, JavaScript and Python implies nothing about Swift, Kotlin, Objective-C or Electron, which appear in no file and in no commit message.

### 3.1.3 Version Constraints and Dependencies

No component declares a version. There is no manifest, no lockfile, and none of the per-language pin files that would otherwise narrow the supported runtime range: no `.nvmrc`, `.node-version`, `.tool-versions`, `.sdkmanrc`, `.python-version`, `pyproject.toml`, `runtime.txt`, `Dockerfile` or `Makefile` exists in the checkout. Compatibility is therefore bounded only by what the committed syntax and API usage require, which is what Table 3.3 records.

| Component | Minimum runtime implied by the committed source | Basis for the floor | Ceiling |
|---|---|---|---|
| `hello.java` | JDK 11 | The file is named `hello.java` but declares `public class Hello`. javac enforces the host-system rule of JLS §7.6 and refuses the mismatch; only the JDK 11 single-file source launcher (JEP 330) compiles and runs it as committed | none identified — the source uses no construct that a later JDK has removed or deprecated |
| `hello.js` | Any Node.js release | The entire program is one call expression, `console.log("Hello, World!")`. The call syntax is valid in every ECMAScript edition, and `console` is a Node.js runtime global rather than a language or library import | none identified — no userland API is reached and no syntax is version-gated |
| `hello.py` | Any CPython 3 release | The program is one module-level call to the built-in `print`. The file uses no `from __future__` import, no type annotations, no f-string and no assignment expression, so no Python 3 minor version is required | none identified — no standard-library module is imported |

**The Java floor is a launcher constraint, not a language-level one.** The source itself uses no feature newer than Java 1.0: no generics, no annotations, no lambdas, no `var`, no records, no module descriptor. The JDK 11 floor exists solely because the public class name and the file name disagree. Two consequences follow, and both are properties of the artifact as committed:

- Invoking the source-file launcher — `java hello.java` — is the only command that runs the file without modification. It compiles in memory, runs the file's first top-level class, and writes no `.class` file.
- The two-step path `javac hello.java` followed by `java Hello` fails at the first step, with javac reporting that class `Hello` is public and should be declared in a file named `Hello.java`. Renaming the file to `Hello.java` would make the `javac` path work and drop the JDK floor to any JDK that accepts the same syntax, at the cost of changing the artifact's name and its documented invocation.

**Newest runtime releases at the time of writing.** For operators choosing a runtime, Table 3.4 records the vendor release lines current when this section was written, none of which the repository constrains.

| Runtime | Newest lines at the time of writing | Declared in repository |
|---|---|---|
| OpenJDK | JDK 26 reached general availability on 17 March 2026; JDK 25 (GA 16 September 2025) is the long-term-support line from most vendors | none |
| Node.js | 26.x is the current LTS line; 24.x entered LTS on 28 October 2025 (v24.11.0) and was patched to v24.12.0 on 10 December 2025 | none |
| CPython | 3.15 is the current stable line; 3.14.2 (5 December 2025) is the newest 3.14 patch | none |

Every artifact is expected to run unmodified on each of those lines, because no file uses a version-gated construct and no file reaches a userland API: the whole API surface is `System.out.println`, `console.log` and `print`. That expectation was confirmed by execution only where a runtime was present — CPython 3.12.3 and Node.js v22.23.5 — and is derived from source plus the JEP 330 and `java(1)` documentation for Java, because no JDK exists in the verification environment.

**Constraints and dependencies that follow from these choices.**

- **Runtimes are three independent prerequisites.** Installing any subset of the three suffices to run the corresponding subset of artifacts; no artifact requires another runtime to be present. Conversely, no artifact runs under a runtime other than its own — there is no polyglot execution anywhere in the set.
- **The toolchain is the only dependency direction.** Each artifact depends on exactly one runtime and on nothing else; no artifact depends on another artifact. There is no compilation order, no linking step and no generated file to sequence.
- **Encoding and line endings are load-bearing.** Output parity depends on the literal reaching the compiler or interpreter byte-identical, so any transfer that re-encodes the files or converts their line endings risks changing the 14-byte stream. `System.out.println` additionally terminates with the platform separator rather than a bare line feed, so output parity across platforms is a property of the host as well as of the source.
- **No version pinning mechanism exists to add.** Pinning would require introducing a file the repository does not have — a manifest, a runtime version file or a container image — and the Java artifact's name mismatch must be resolved first, because a Maven or Gradle build would compile `hello.java` with javac and fail.


## 3.2 Frameworks & Libraries

The repository contains no framework and no third-party library of any kind. The complete library surface of the system is the API each language runtime supplies by default: `java.lang.System.out`, the Node.js global `console`, and the Python built-in `print`. There is no framework version to pin, no transitive dependency tree to resolve, and no compatibility matrix between libraries, because no library is declared anywhere in the checkout.

### 3.2.1 Frameworks

Every framework category a conventional application stack would populate is empty here. Table 3.5 records each category against the evidence that rules it out. The basis in every row is the same two facts — no dependency manifest exists anywhere in the tree, and a token scan of the three sources finds no `import`, `require`, `export`, `package`, `extends`, `implements` or annotation construct — so the per-category observations state what the framework would additionally require and which of those artifacts is absent.

| Framework category | Representative implementations named in the default technology stack | Present | Basis for absence |
|---|---|---|---|
| Web / HTTP application framework | Flask, Express, Spring Boot | No | No routing, handler, server object or HTTP call exists; the only output primitive in each file is a single console write |
| AI / orchestration framework | LangChain | No | No model client, prompt, chain or provider credential is referenced in any file or commit |
| Test framework | pytest, unittest, JUnit, Jest, Mocha | No | No test file, no test runner configuration and no test dependency; behaviour is checked only by running the program and reading its line |
| Build or project framework | Maven, Gradle, npm scripts, setuptools | No | No `pom.xml`, `build.gradle`, `package.json`, `setup.py`, `pyproject.toml` or `Makefile`; each runtime consumes its source directly |
| UI framework or component library | React, React Native, TailwindCSS, ElectronJS | No | No JSX/TSX, HTML, CSS or component file exists; `hello.js` is a two-line script that touches no DOM API |
| ORM or data-access layer | Hibernate, Mongoose, SQLAlchemy | No | No driver, entity, schema or query text appears in the repository |
| Logging, metrics or tracing framework | Log4j, SLF4J, winston, pino, OpenTelemetry | No | The only output calls are `println`, `console.log` and `print`; no logger is configured, named or imported |
| CLI or argument-parsing framework | picocli, commander, argparse | No | The only argument vector in the repository, `String[] args` at `hello.java:3`, is declared and never read; the other two programs accept no arguments |
| Dependency injection or component container | Spring Context, Inversify | No | `hello.java` holds one class with one static method and no state, so there is nothing to wire or inject |

Because no framework participates, the compatibility requirements a framework would impose — a supported runtime band per release, a plugin or extension registry, a configuration schema, a lifecycle hook — have no subject in this repository. The only configuration any file could read is its own source.

### 3.2.2 Supporting Libraries and Compatibility Requirements

The three APIs in use are supplied by the runtimes themselves rather than by any dependency, and Table 3.6 records how each is reached. Two of the three need no declaration at all; the Java one is reached through `java.lang`, which the compiler imports implicitly, so `hello.java` contains no `import` statement even though it calls a library method.

| Component | API surface used | Provider | How it is reached | Compatibility requirement |
|---|---|---|---|---|
| `hello.java` | `System.out.println(String)`, i.e. `PrintStream.println`, appending the platform line separator | JDK bootstrap library | Implicit `java.lang` import — no `import` statement in the file | A JDK whose launcher supports source-file mode, i.e. JDK 11 or later |
| `hello.js` | `console.log(String)` | Node.js runtime global | Global binding available to any script, with no `require` and no module declaration | Any Node.js release; `console` is not part of ECMAScript, so the runtime must be Node.js rather than a browser or another host |
| `hello.py` | `print(String)` | CPython built-ins | Built-in name resolution, with no `import` | Any CPython 3 interpreter |

**What the repository therefore does not carry.** No vendored source, no licence header from a third party, no lockfile, no peer-dependency constraint, no optional or platform-specific dependency, and no version-negotiation problem between libraries. The consequence for maintenance is that a runtime upgrade cannot break a component through a library change: the blast radius of upgrading Node.js is exactly `hello.js`, and of upgrading Python exactly `hello.py`, because no two artifacts share a library surface.

**Compatibility requirements that do apply.** These are the constraints the stack genuinely imposes, and each is a property the reader must preserve rather than a library concern:

| Requirement | Applies to | Consequence if unmet |
|---|---|---|
| JDK 11 or later with source-file launch support | `hello.java` | The file cannot be run at all as committed: javac rejects the public-class/file-name mismatch, and pre-11 launchers have no source-file mode |
| Runtime available on the command path as `java`, `node` and `python3` | All three | The invocation contract in Section 3.6.3 fails with command-not-found; this is the failure observed for Java in the verification environment |
| ASCII encoding, LF line endings, no byte-order mark, trailing newline preserved | All three | The printed stream may differ from the documented 14-byte line, breaking the cross-language parity that is the set's only behavioural contract |
| No use of a userland API beyond the three listed above | All three | Any such addition would introduce the dependency management this stack deliberately avoids |

No API used here is deprecated on the runtime lines current at the time of writing, and none requires a standard-library version beyond what the corresponding runtime ships, so the compatibility requirements reduce to the presence of the right runtime and the integrity of the source bytes.


## 3.3 Open Source Dependencies

The repository has zero open-source dependencies. No package is fetched, declared, locked, vendored or vendored-by-reference, in any of the three ecosystems it touches. This is not a policy that was recorded and then applied — there is no policy document, no `LICENSE`, and no `dependabot` or equivalent configuration — but a property of the artifacts: each program uses only what its runtime ships, so there was never a dependency to declare.

**Registries and declaration mechanisms, checked one by one.** Table 3.7 lists every dependency mechanism that could apply to this stack and the evidence that it is absent. The evidence is of two kinds: an exhaustive filename scan of the checkout, which contains exactly three files and no sub-folders, and a token scan of the three sources for `import`, `require`, `export`, `package` and `from`, which returns no match.

| Ecosystem / registry | Declaration file that would name a dependency | Lockfile that would pin one | Declared in repository | Basis |
|---|---|---|---|---|
| Maven Central (Java) | `pom.xml`, `build.gradle`, `build.gradle.kts` | Maven resolution metadata in the local repository, `gradle.lockfile` | None | No build descriptor exists; `hello.java` has no `import`, reaching only the implicitly imported `java.lang` |
| npm registry (JavaScript) | `package.json` | `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml` | None | No `package.json` exists; `hello.js` has no `require` or ESM `import`, and no `node_modules/` directory is present |
| PyPI (Python) | `requirements.txt`, `pyproject.toml`, `setup.py`, `Pipfile` | `poetry.lock`, `uv.lock`, `Pipfile.lock` | None | None of those files exists; `hello.py` has no `import`, and no virtual environment or `site-packages` directory is present |
| GitHub Actions marketplace | `.github/workflows/*.yml` referencing an action | Action references pinned by SHA or tag | None | No `.github` directory exists anywhere in the checkout |
| Container registries | `Dockerfile` with a `FROM` base image | Image digest pin | None | No `Dockerfile` or `.dockerignore` exists |
| Terraform module and provider registries | `*.tf` files with `required_providers` | `.terraform.lock.hcl` | None | No `.tf` file or Terraform lock file exists |
| OS package managers | provisioning script, `Brewfile`, `apt` list | Package manager's own lock | None | No script, no install instructions and no setup documentation exist in the repository |

**Versions.** No component carries a declared version, because no component is declared. The only version numbers this section can state are the runtime versions the stack requires or was exercised under, which Section 3.1.3 records: JDK 11 as the floor imposed by the Java source-file launcher, "any Node.js release" and "any CPython 3 release" as the floors for the other two, with CPython 3.12.3 and Node.js v22.23.5 as the versions actually used to execute the artifacts.

**What the absence delivers, and what it costs.**

| Effect | Consequence for this repository |
|---|---|
| No supply-chain surface | Nothing is downloaded at build or run time, so there is no typosquatting, dependency-confusion, malicious-postinstall or abandoned-package exposure |
| No vulnerability-patching burden | No transitive package can be flagged; the only patched component is the language runtime itself |
| No licence obligation from third parties | No third-party licence text needs to travel with the code; note that the repository contains no `LICENSE` file of its own either, so the terms under which the sample code itself may be reused are not declared |
| No dependency-upgrade work in the history | All six commits created or edited files; none bumped, pinned or removed a dependency |
| No reproducibility guarantee | Because nothing is pinned, two hosts running different runtime versions both satisfy the repository; the artifacts are version-agnostic by construction rather than reproducible by declaration |
| Nothing to audit or scan | Software-composition analysis, licence scanning and SBOM generation would each return an empty dependency graph |

**The constraint any future dependency must respect.** Introducing a dependency requires a manifest, and the manifest that fits the Java artifact — Maven or Gradle — compiles `hello.java` with javac, which fails on the public-class/file-name mismatch described in Section 3.1.3. Any dependency work on the Java side therefore has to resolve the `hello.java` versus `public class Hello` discrepancy first, while the Node.js and Python artifacts can accept a `package.json` or `requirements.txt` without any change to their source.


## 3.4 Third-Party Services

The system integrates with no third-party service. Every file terminates without a single outbound call: a token scan of the three sources finds no reference to HTTP, a socket, a URL, a request library or a cloud SDK, and none of the credentials, endpoints, client identifiers or region settings such a client would need exists anywhere in the checkout. The only external relationship the stack has is with the operating system that starts the process and receives its standard output.

Table 3.8 records each service category against what the repository actually contains. The one nuance worth stating is the last row: GitHub appears in the repository's metadata as the source host, but no GitHub service is exercised at run time and no GitHub-hosted automation is configured.

| Service category | Item named in the default technology stack | Present | Basis for absence |
|---|---|---|---|
| External APIs (REST, GraphQL, gRPC, webhooks) | None applicable | No | No URL literal, HTTP client, socket call or remote-procedure reference in any file; every program is one console write followed by exit |
| Authentication / identity provider | Auth0 | No | No token, session, client secret, audience, issuer or claim handling; no credential of any kind is stored or referenced |
| Monitoring, APM and error tracking | None applicable | No | No SDK, DSN, exporter, tracer or metrics registry; the only observable result is the exit status, which nothing reports anywhere |
| Cloud platform services | AWS — compute, storage, queues, secret manager, logging | No | No cloud SDK, region, account or resource identifier, and no infrastructure descriptor of any kind |
| Messaging and notification providers | None applicable | No | No producer, consumer, topic, queue or mail/SMS integration |
| Analytics and telemetry collection | None applicable | No | Nothing is collected: no user identifier, no input, no event and no usage record exists to transmit |
| Content delivery or edge services | None applicable | No | Nothing is served; there is no HTTP surface to front |
| Source hosting and collaboration | GitHub | Source hosting only | `origin` is `https://github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git`, and `main` tracks `origin/main`; nothing in the code calls GitHub, and no workflow, release or package publication is configured |

**Security implications of a stack with no service integrations.** The absence is itself the security posture, and it is unusually clean:

- **No secrets exist to protect.** There is no credential, key, token, certificate or DSN in the repository, so there is nothing to store, inject, rotate or leak. A secret scan over the checkout would return nothing.
- **No authentication or authorisation decision is made anywhere.** The programs accept no input, so there is no principal, no session and no access-control boundary to enforce or misconfigure.
- **No network egress is required.** Running any artifact needs only a local runtime, so the set works in a fully isolated or air-gapped environment — a desirable property for the toolchain-check use case the artifacts serve.
- **No transport security applies.** With no HTTP client there is no TLS version, certificate validation or cipher-suite configuration to get wrong.
- **The only inbound channel is the operator's shell.** Trust therefore sits entirely with the person or script that invokes a command, not with any remote party.

What the stack consequently cannot do is report on itself. There is no health endpoint, no heartbeat, no error channel and no metric export; a run either prints its one line and exits 0, or fails at start-up with a runtime diagnostic. Any supervision of these programs would have to come from outside — from a shell wrapper, a scheduler or a pipeline — and none of those is configured in the repository.


## 3.5 Databases & Storage

The system has no database, no cache and no storage of any kind. No file is opened for writing, no connection string exists, no driver is imported and no schema, entity or query appears in any of the three sources. The only data the system holds is the string literal `Hello, World!`, written into the source at authoring time, and the only place any data leaves the process is the standard output stream. Nothing survives a run.

**Categories checked.** Table 3.9 records each storage category that could apply to a three-language stack and the basis on which it is ruled out. Because the programs contain a single statement each, the basis is the same in every row: there is no code path that could reach a data store.

| Storage category | Item named in the default technology stack | Present | Basis for absence |
|---|---|---|---|
| Primary relational database | None applicable | No | No driver, JDBC URL, connection pool, table, migration or SQL text in any file |
| Document database | MongoDB | No | No client library, connection URI, collection or document model; no dependency that could supply a driver |
| Secondary or read-replica store | None applicable | No | No data source of any kind exists to have a replica |
| Caching layer | Redis, Memcached, or an in-process cache | No | Nothing is worth caching: the program executes one statement and exits, so there is no repeated work and no key space |
| Object or blob storage | S3 or equivalent | No | No bucket, credential, object key or SDK reference |
| Message queue or streaming log | SQS, Kafka, RabbitMQ | No | No producer or consumer, no broker address, no serialization format |
| Embedded or file-based database | SQLite, H2, embedded key-value | No | No file is opened, created or written by any program |
| Local file persistence | Log files, state files, output files | No | The programs write only to stdout; no file handle is opened and no directory is created by the source |
| Configuration store | Environment variables, YAML/JSON/TOML config, remote config service | No | No configuration file exists in the checkout and no environment lookup appears in any source file |

**Data persistence strategy.** There is none, and there is no data flow for one to serve. Each program reads no input, computes nothing, writes one constant line to a stream owned by the operating system, and exits. The value printed is a compile-time constant rather than retrieved or derived state, so nothing needs to be durable, cached or recovered after a crash. There is also no place in the design where persistence could be introduced coherently: there is no data model, no repository or data-access layer, no interface boundary and no lifecycle beyond a single short-lived process.

**Artifacts the toolchain writes.** Two toolchain side effects are worth distinguishing from application storage, because both touch the checkout's filesystem:

- `python3 -m py_compile hello.py` writes a `__pycache__/` directory; this was observed during verification of this specification. Direct execution with `python3 hello.py` writes nothing.
- A successful `javac hello.java` would write `Hello.class`, but that command fails on the public-class/file-name mismatch, so no class file is produced by any working invocation; `java hello.java` compiles in memory and writes no class file.

Neither artifact is application persistence and neither is tracked by git: the repository has no `.gitignore`, so a `__pycache__/` created by a syntax check would appear as untracked content — a hygiene gap rather than a storage design.


## 3.6 Development & Deployment

The development and deployment footprint of this system is a git repository containing three text files. There is no build system to run, no container image to build, no pipeline to trigger and no environment to promote through; "deployment" consists of placing the three files on a host that has the relevant runtime installed. What follows records the tooling that is actually present, the commands that constitute build, verification and run, and the exact integration contract each artifact honours.

### 3.6.1 Development Tools and Build System

Git is the only development tool the repository evidences, and it evidences it thoroughly: six commits dated 2026-10-28, an `origin` remote on GitHub, and `main` tracking `origin/main`. The commit sequence is the whole recorded development history — `c9bac6c` (initial commit with a one-line `README.md`), `0cffdc1`, `b16b93a` and `a64c831` (the three samples), `0664094` (deletion of `README.md`), and `58d45eb` (the behaviour comments). No commit message mentions a dependency, a build, a review or a release.

| Tool category | Present | Evidence |
|---|---|---|
| Version control | Yes — Git, hosted on GitHub | Six commits, `origin` remote, no tags |
| Build system | No | No Maven, Gradle, npm scripts, setuptools, Make or task runner file exists |
| Package manager invocation | No | No manifest and no lockfile in any of the three ecosystems |
| Linter or formatter | No | No ESLint, Prettier, Checkstyle, Spotless, Ruff, Flake8, Black or EditorConfig file |
| Type checker | No | No `tsconfig.json`, mypy, pyright or `jsconfig.json`; `hello.js` and `hello.py` are untyped scripts |
| Test runner or test suite | No | No framework and no test file; assertions are made by reading the printed line |
| Editor or IDE configuration | No | No `.vscode/`, `.idea/` or equivalent directory is tracked |
| Pre-commit hooks or git hooks configuration | No | No `.pre-commit-config.yaml` or hook manager configuration is tracked |
| Documentation generator | No | The comments are Javadoc and JSDoc in form only; no doc build exists |
| Continuous integration | No | No workflow, pipeline or CI configuration of any kind |

**Build system.** None exists, and for two of the three artifacts none is needed: the Node.js and Python runtimes consume their source file directly. The Java artifact is compiled on the fly by the source-file launcher, so no class file is committed or required either. The reproducible commands that stand in for a build are listed in Table 3.11, together with the verification status observed while writing this specification.

| Purpose | Command | Runtime prerequisite | Outcome | Verified here |
|---|---|---|---|---|
| Run the Python sample | `python3 hello.py` | Any CPython 3 | Prints the 14-byte line, exits 0, writes no file | Yes — CPython 3.12.3, exit 0 |
| Syntax-check the Python sample | `python3 -m py_compile hello.py` | Any CPython 3 | Exits 0; writes `__pycache__/` into the checkout | Yes — exit 0 |
| Run the Node.js sample | `node hello.js` | Any Node.js | Prints the 14-byte line, exits 0, writes no file | Yes — Node.js v22.23.5, exit 0 |
| Syntax-check the Node.js sample | `node --check hello.js` | Any Node.js | Exits 0; writes no file | Yes — exit 0 |
| Run the Java sample | `java hello.java` | JDK 11 or later | Compiles in memory, prints the line, exits 0, writes no class file | No — no JDK in the verification environment |
| Compile the Java sample the conventional way | `javac hello.java` | Any JDK | Fails: class `Hello` is public and should be declared in `Hello.java` | No — `javac` absent; failure established from the JLS §7.6 host rule |

The Java row is the one asymmetry in the toolchain. Because `javac` rejects the file as committed, the Java artifact has no static syntax check available without renaming the file, so it is also the only artifact whose correctness rests on source review alone in an environment without a JDK.

### 3.6.2 Containerization and CI/CD

Neither containerization nor CI/CD exists in this repository. Table 3.12 records each mechanism that could apply and the basis for its absence; every basis is a missing file rather than a recorded decision to defer.

| Mechanism | Item named in the default technology stack | Present | Basis for absence |
|---|---|---|---|
| Container definition | Docker | No | No `Dockerfile`, `.dockerignore` or `docker-compose.yml` exists |
| Container orchestration | None applicable | No | No Kubernetes manifest, Helm chart or compose service definition |
| Infrastructure as code | Terraform | No | No `*.tf` file, no Terraform lock file, no provider or module block |
| Cloud platform | AWS | No | No account, region or resource descriptor of any kind |
| CI pipeline | GitHub Actions | No | No `.github/` directory exists, so no workflow is defined |
| Alternative CI services | Jenkins, CircleCI, GitLab CI, Travis | No | No `Jenkinsfile`, `.circleci/`, `.gitlab-ci.yml` or `.travis.yml` |
| Dependency update automation | Dependabot, Renovate | No | No configuration, and no dependency that could be updated |
| Release or artifact publication | None applicable | No | No tags, no release notes, no registry publication step |

**Hosting and release posture, from the repository metadata.** `origin` points at `https://github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git`, which establishes GitHub as the source host and makes a CI service available by proximity — but nothing consumes it. The checkout records no tags and no releases, so no version of the set has been marked. Branch-protection and review rules are repository settings rather than files, so their state cannot be determined from the checkout; what can be stated is that no review, approval or status-check requirement is documented anywhere inside it.

**Deployment model as it stands.** The artifact to deploy is the source itself. Deployment is a file copy: put the three files on a host that has the required runtime and run the matching command from Table 3.11. There is no compiled artifact to promote, no image to push, no configuration per environment, no migration, no rollback procedure and no environment distinction — no development, staging or production descriptor exists, and no file mentions a host name. Version identity comes solely from the git commit.

**Forward-looking constraints for containerization and CI.** Two constraints follow directly from the artifacts and would shape any container or pipeline added later:

- A Java container must either use JDK 11 or later and launch the artifact with `java hello.java`, or rename the file to `Hello.java` first. A container whose build stage runs Maven or Gradle would compile `hello.java` with javac and fail on the public-class/file-name mismatch.
- A pipeline verifying all three artifacts must invoke `java hello.java`, `node hello.js` and `python3 hello.py`; the Java step is the only one that needs a JDK installed, and the `javac` step that a conventional Java pipeline would use is not available for this artifact.

### 3.6.3 Integration Requirements and Invocation Contract

The system's entire integration surface is a process invocation, a 14-byte standard output stream and an exit status. Table 3.13 states the contract per artifact; Figure 3.2 shows the same path, including the invocation that does not work.

| Contract element | `hello.java` | `hello.js` | `hello.py` |
|---|---|---|---|
| Working directory | Repository root, or any directory containing the file | Any directory containing the file | Any directory containing the file |
| Command | `java hello.java` | `node hello.js` | `python3 hello.py` |
| Runtime prerequisite | JDK 11+ with source-file launch mode | Any Node.js runtime | Any CPython 3 interpreter |
| Arguments accepted | None (`args` declared, never read) | None | None |
| Standard input | Not read | Not read | Not read |
| Environment variables | Not read | Not read | Not read |
| Files read at run time | None | None | None |
| Files written | None — the class is compiled in memory | None | None |
| Standard output | `Hello, World!` plus the platform line separator, one line | `Hello, World!` plus `\n`, 14 bytes | `Hello, World!` plus `\n`, 14 bytes |
| Exit status | 0 on success | 0 on success | 0 on success |
| Ordering constraint relative to the others | None — each artifact is independent of the other two | None | None |
| Observability beyond stdout | Exit status only | Exit status only | Exit status only |

```mermaid
flowchart LR
    OP["Operator or shell script<br/>in a directory holding the file"] --> Q{"Which toolchain<br/>is being checked?"}
    Q -->|Java| CMD1["java hello.java<br/>JDK 11+ source-file mode"]
    Q -->|Node.js| CMD2["node hello.js<br/>any Node.js runtime"]
    Q -->|Python| CMD3["python3 hello.py<br/>any CPython 3"]
    CMD1 --> OUT["stdout: Hello, World! plus<br/>one line terminator, 14 bytes"]
    CMD2 --> OUT
    CMD3 --> OUT
    OUT --> EXIT["exit status 0"]
    EXIT --> CONF["Runtime confirmed present,<br/>accepting the source and writing to stdout"]
    CMD1 -.->|"javac hello.java instead"| FAIL["Compile error: class Hello is public,<br/>should be declared in Hello.java"]
```

**Contract invariants.** These hold for all three artifacts and are the properties a consumer may rely on: the output is a constant fixed at authoring time, so it cannot vary with input, environment, clock or locale; repeated runs are byte-identical; runs are safe in any order, concurrently, or in isolation; and a run leaves the filesystem unchanged. The only platform-dependent element is the line terminator that `System.out.println` chooses for the Java artifact, which is the host's separator rather than a bare line feed.

**Integration cost.** Start-up dominates, because the work done after start-up is a single write. Measured during preparation of this specification, twenty sequential runs cost 217 ms for `python3 hello.py` (about 11 ms each) and 441 ms for `node hello.js` (about 22 ms each); the Java artifact's cost is dominated by JVM start-up and was not measured, since no JDK was present. Any consumer that invokes these programs repeatedly will spend effectively all of its time in runtime initialisation.

**Security implications of the choices made here.** There is no input channel, so no injection, deserialization, path-traversal or command-injection surface exists in any artifact; there is no credential, so nothing can leak; and there is no network client, so no data can leave the host. Three residual considerations remain, and all are environmental rather than defects in the code:

- **Executing the source is arbitrary code execution by design.** Anyone who runs these files is trusting the commit they checked out, exactly as with any script. The risk is confined to the three files because nothing else is executed.
- **No runtime version is pinned.** A host may therefore run an unpatched interpreter or JVM and still satisfy the repository's requirements; pinning is the caller's responsibility, since the repository declares none.
- **`java hello.java` compiles source at run time.** The source-file launcher compiles the file it is given in memory, which is benign for a committed sample but would deserve scrutiny if the same invocation pattern were applied to a file from an untrusted source.


## 3.7 Default Technology Stack Reconciliation

The default technology stack supplied with this section describes a cloud-native, multi-client, authenticated, data-backed product: AWS with Docker and Terraform, GitHub Actions, a Flask backend on MongoDB with Auth0 and LangChain, React and React Native clients, three native mobile and desktop toolchains. None of it is realized in this repository, and the reconciliation below records that item by item. Only Python appears, as a two-line script with no framework behind it. The remaining technologies would each need a requirement that this system does not have.

| Default stack item | Intended role in that stack | Observed in this repository | Verdict and evidence |
|---|---|---|---|
| AWS | Cloud platform for compute, storage, queues and secrets | Nothing | Not applicable: no cloud SDK import, no region, account or resource identifier, and no infrastructure file |
| Docker | Containerization of each service | Nothing | Not applicable: no `Dockerfile`, `.dockerignore` or compose file exists |
| Terraform | Infrastructure as code | Nothing | Not applicable: no `*.tf` file and no Terraform lock file |
| GitHub Actions | CI/CD pipeline | GitHub hosts the source; no automation | Not applicable as a pipeline: `origin` is a GitHub URL, but no `.github/` directory, workflow, tag or release exists |
| Python | Primary backend language | `hello.py`, 2 lines, 68 bytes | Present as a language only: no web server, no route, no request handling, and no runtime dependency beyond the interpreter |
| Flask | Backend web framework | Nothing | Not applicable: no HTTP surface exists for a framework to serve |
| Auth0 | Authentication and identity | Nothing | Not applicable: no principal, credential, token or access-control decision exists |
| MongoDB | Primary database | Nothing | Not applicable: nothing is persisted, and no document model, driver or connection string exists |
| LangChain | AI orchestration framework | Nothing | Not applicable: no model call, prompt, chain or provider credential exists |
| React with TypeScript | Web front end | Nothing | Not applicable: no `.ts`/`.tsx` file, no JSX, no HTML and no CSS exists |
| TailwindCSS | CSS framework | Nothing | Not applicable: no stylesheet and no build step that could compile utility classes |
| React Native with TypeScript | Cross-platform mobile client | Nothing | Not applicable: no mobile project, manifest or component exists |
| Swift (iOS) | Native mobile client | Nothing | Not applicable: no `.swift` file and no Xcode project |
| Kotlin (Android) | Native mobile client | Nothing | Not applicable: no `.kt` file and no Gradle project |
| Objective-C (macOS) | Native desktop client | Nothing | Not applicable: no `.m`/`.mm` file and no Xcode project |
| ElectronJS (desktop) | Cross-platform desktop client | Nothing | Not applicable: no `package.json` and no main-process script |
| — | — | `hello.java` (Java SE) | Present but not in the default list: a 6-line standalone class, the only compiled-language artifact |
| — | — | `hello.js` (JavaScript, Node.js) | Present but not in the default list: a 2-line script, not a React or Node.js service |

**Why the default stack does not apply.** The default stack assumes capabilities the repository does not have and does not need: multiple deployable services, users who authenticate, data that must outlive a request, clients that render interfaces, and a pipeline that builds and promotes artifacts. The system here has one behaviour — writing a constant line to standard output — executed by three short-lived, single-threaded processes that read no input, hold no state and reach no network. There is no request to route, no document to persist, no identity to verify, no view to render and no artifact to build, so every service, framework and pipeline in the default stack would be a layer with nothing above it.

**The cost of adopting it anyway.** Each item in the table would add a dependency, a version to pin, a credential surface and a failure mode, while leaving the system's observable behaviour unchanged: a Flask application with no route, a MongoDB deployment with no document, an Auth0 tenant with no principal, a React bundle with no view and a GitHub Actions pipeline with nothing to verify. It would also invalidate the properties the artifacts currently have and that Section 3.3 records — zero install step, no supply chain, no secrets, and runs that work in an isolated environment.

**What would have to change first.** The order is requirements first, technologies second. This stack could only be justified by introducing a requirement that needs it: accepted input and a request surface, state that must persist, identities that must be authenticated, clients that must render, or artifacts that must be built and promoted. None of those requirements exists in the repository, in the commit history, or in any document the repository ever contained — the only `README.md` it had held a single heading and was deleted in `0664094`. Until such a requirement is recorded, the technology stack of this system is the one Section 3.1 describes: Java, JavaScript on Node.js, and Python, with no framework, no dependency, no service and no store.


## 3.8 References

Repository evidence, in the order the sections rely on it.

- `hello.java` — 6 lines, 173 bytes; establishes the Java artifact's language level (public class `Hello` in the default package, no imports, `public static void main`, `System.out.println`), the class-name/file-name mismatch that sets the JDK 11 floor, and the absence of any third-party import.
- `hello.js` — 2 lines, 80 bytes; establishes the Node.js script's form (single top-level `console.log` call, no module declaration, no `require`), and that the only API used is the runtime global `console`.
- `hello.py` — 2 lines, 68 bytes; establishes the Python artifact's form (single module-level `print` call, no imports, no annotations), and that the only API used is the built-in `print`.
- Repository root (folder path `""`) — establishes that the checkout contains exactly three files and no sub-folders, and therefore that no manifest, build file, container definition, CI workflow, configuration file, ignore file, test or documentation file exists.
- `README.md` — created in commit `c9bac6c` with the single heading `# submodule_repo_child_level_1` and deleted in commit `0664094`; establishes that the repository holds no written justification for its language choices, no install instructions and no stated technology intent beyond the repository's name.
- Git history and `origin` remote (`https://github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git`) — establish the six commits dated 2026-10-28 (`c9bac6c`, `0cffdc1`, `b16b93a`, `a64c831`, `0664094`, `58d45eb`), the absence of tags and releases, `main` tracking `origin/main`, and that Git is the only development tool the repository evidences.

External sources, consulted only for facts about the runtimes themselves.

- [web] The Java Language Specification, Java SE 25, §7.6 Top Level Type Declarations (https://docs.oracle.com/javase/specs/jls/se25/html/jls-7.html) — confirms that the file-name/type-name restriction is an optional host-system rule that a file-based compiler such as javac elects to enforce.
- [web] JEP 330: Launch Single-File Source-Code Programs (https://openjdk.org/jeps/330) — confirms that the JDK 11 source-file launcher does not enforce the JLS §7.6 restriction and executes the first top-level class, which is what makes `java hello.java` the only working invocation for the artifact as committed.
- [web] `java` command man pages for Java SE 11, 21 and 25 (https://docs.oracle.com/en/java/javase/25/docs/specs/man/java.html) — confirm the same source-file-mode wording across the launcher versions cited.
- [web] OpenJDK `compiler.properties` (https://raw.githubusercontent.com/openjdk/jdk/master/src/jdk.compiler/share/classes/com/sun/tools/javac/resources/compiler.properties) — the javac diagnostic for a public type declared in a differently named file, cited in Table 3.11.
- [web] OpenJDK JDK 25 project page (https://openjdk.org/projects/jdk/25) and JDK 26 project page (https://openjdk.org/projects/jdk/26) — the release dates and LTS status recorded in Table 3.4.
- [web] Node.js release notes v24.11.0 (https://nodejs.org/en/blog/release/v24.11.0) and v24.12.0 (https://nodejs.org/en/blog/release/v24.12.0), with the releases index (https://nodejs.org/en/about/previous-releases) — the Node.js LTS entry date and version numbers recorded in Table 3.4.
- [web] Python release pages for 3.14.0 (https://www.python.org/downloads/release/python-3140/) and 3.14.2 (https://www.python.org/downloads/release/python-3142/), with the active-releases list (https://www.python.org/downloads/) — the CPython stable and patch versions recorded in Table 3.4.


# 4. Process Flowchart

## 4.1 Process Flow Overview

The repository contains exactly one process, executed three times in three languages: a short-lived program writes the constant literal `Hello, World!` plus one line terminator to standard output and exits. Every flow documented in this section is a rendering of that process for a particular runtime, or of the human workflow that surrounds it. There is no request handler, service tier, queue consumer, scheduler or data pipeline in the checkout, so there is no multi-stage business process to chart: `hello.java` (6 lines, 173 bytes), `hello.js` (2 lines, 80 bytes) and `hello.py` (2 lines, 68 bytes) are the entire population of executable artifacts, and a case-insensitive scan of all three returns zero matches for `if`, `for`, `while`, `try`, `catch`, `except`, `throw`, `import`, `require`, `http`, `socket`, `sql`, `database` and `auth`. What follows therefore charts the flows that do exist with full fidelity — start points, decision diamonds, system boundaries, error branches and termination — and states plainly where a category the specification template asks for has no subject in this repository.

### 4.1.1 Actors, System Boundaries and Touchpoints

Four actors participate, and only one of them is a person. The boundaries between them are process boundaries, which is why every error path in this section is an environmental path rather than a code path.

| Actor | Boundary it occupies | Role in the flow | Touchpoint | Evidence |
|---|---|---|---|---|
| Operator | Outside the checkout; a human at a terminal | Selects the artifact, issues the runtime command, reads the line and the exit status | Shell command line; the printed line; the shell's exit status | Workflows A and B in Section 1.3.1 |
| Interactive shell | Host operating system | Resolves the runtime executable on `PATH`, forks the process, inherits and forwards the standard streams, reports the exit status | argv (accepted, discarded); environment (never read); stdin (never read) | `nosuchruntime hello.py` returned exit status 127 with a shell diagnostic |
| Language runtime | One of three: CPython 3, Node.js, or the JDK launcher | Parses or compiles the single artifact and executes its one output statement | Source file read once; process-local constants | `python3 hello.py` and `node hello.js` both ran under CPython 3.12.3 and Node.js v22.23.5 |
| Observing consumer | The terminal, a pipe, or a checking tool | Receives the 14-byte stream and the exit status and decides success | stdout; stderr (empty on success); exit status | `od -c` showed `H e l l o ,   W o r l d ! \n`; five consecutive runs were byte-identical |

The system boundary that matters for flowcharting is drawn twice. Outwardly, the boundary is the process: nothing enters it except the source file the runtime is told to read, and nothing leaves except one stdout line, an exit status, and — on failure only — a runtime diagnostic on stderr. Inwardly, there is no boundary at all between the three artifacts: they share no module, generated header, build output or call edge, so `hello.java`, `hello.js` and `hello.py` are peers with no ordering constraint between them (Section 2.3.1). A flow that runs all three is therefore three independent flows issued by one operator, not one flow with three stages.

### 4.1.2 Workflow Inventory

Six workflows cover the entire behavioural surface of the repository. Two are human journeys over the artifacts; three are the artifact executions themselves; one verifies the documentation contract that each file carries in a comment.

| ID | Workflow | Trigger | Actor | Artifacts and command | Requirements | Diagram |
|---|---|---|---|---|---|---|
| WF-1 | Verify one toolchain | Operator needs to know whether a runtime works on this host | Operator, shell, one runtime | `python3 hello.py`, `node hello.js`, or `java hello.java` | F-001-RQ-001 to RQ-003; owning feature F-002, F-003 or F-004 | Figure 4.2 |
| WF-2 | Demonstrate an entry-point idiom | Operator reads a file to see how its language declares an entry point, then runs it | Operator, one runtime | Same three commands | F-002-RQ-001, F-003-RQ-001, F-004-RQ-001 | Figure 4.3 |
| WF-P | CPython 3 execution | `python3 hello.py` | Shell, CPython 3 | `python3 hello.py` | F-004-RQ-001 to RQ-004 | Figure 4.4 |
| WF-N | Node.js execution | `node hello.js` | Shell, Node.js | `node hello.js` | F-003-RQ-001 to RQ-004 | Figure 4.5 |
| WF-J | Java source-launcher execution | `java hello.java` | Shell, JDK 11 or later | `java hello.java` | F-002-RQ-001 to RQ-004 | Figure 4.6 |
| WF-C | Inline behaviour-contract verification | Operator or reviewer checks that each file's comment still describes what the code prints | Operator | Source inspection of `hello.java:2`, `hello.js:1`, `hello.py:1` plus one run | F-005-RQ-001 to RQ-004; F-001-RQ-005 | Figure 4.7 |

A seventh shape exists but is not a workflow of the system: a shell loop that invokes an artifact N times. It is documented in Section 4.4.3 because it is the only batch pattern the artifacts admit, and its measured cost is the only throughput figure this repository can produce.

### 4.1.3 Required Diagram Inventory and Notation

The diagram types the specification requires are mapped below to the figures that satisfy them. No required type is silently dropped: where a type has no subject in this repository, the mapping states that and points to the evidence for the absence.

| Required diagram type | Figures in this section | Subject |
|---|---|---|
| High-level system workflow | Figure 4.1 | The single end-to-end path from operator decision to observed result, across four boundaries |
| Detailed process flows for each core feature | Figures 4.4, 4.5, 4.6, 4.7 | WF-P (F-004), WF-N (F-003), WF-J (F-002), WF-C (F-005) |
| End-to-end user journeys | Figures 4.2, 4.3 | WF-1 and WF-2 |
| Integration sequence diagrams | Figures 4.9, 4.10 | Invocation sequence across operator, shell, runtime, streams and consumer; batch sequence |
| Data flow between systems | Figure 4.8 | The only data that moves: the constant literal, the line terminator, the exit status |
| Error handling flowcharts | Figure 4.11 | Resolution failure, parse or compile failure, output drift, abnormal termination |
| State transition diagrams | Figure 4.12 | Process lifecycle from committed source to terminated process |
| API interaction flow | Not applicable | No HTTP, RPC, GraphQL or socket call exists; scan in Section 4.4.4 |
| Event processing flow | Not applicable | No producer, consumer, broker or callback exists; scan in Section 4.4.4 |

Notation is uniform across the section so that figures can be read against each other and against the requirement IDs:

- Stadium-shaped nodes (`([...])`) are start and end points; rectangles are process steps; diamonds are decisions. Every step label carries its step number (`S1`, `S2`, …) so the prose tables can cite it.
- Solid arrows are the success path; dotted arrows are side paths that the same file admits but the main flow does not take — the `javac` alternative, the `py_compile` check, and the documentation-only edge in Figure 4.8.
- Each `subgraph` is a system boundary named for the actor that owns it: `Human actor`, `Host shell`, `Repository root`, `Language runtime`, `OS streams`, `Consumer`. Nodes never step outside their own boundary to perform work; every cross-boundary arrow is a process boundary crossing.
- Timing annotations appear only where a measurement exists (Section 4.8). No figure implies a timeout, retry or queue wait, because none exists.

### 4.1.4 Flowchart Requirements Applied Per Workflow

Each figure in this section is held to the same checklist, and the checklist result is recorded per workflow so that a reviewer can confirm no element was invented. Steps are cited by their `S` numbers in the sub-section that carries the figure.

| Requirement element | WF-1, WF-2 | WF-P | WF-N | WF-J | WF-C |
|---|---|---|---|---|---|
| Start point | Operator decision (S1) | `python3 hello.py` issued | `node hello.js` issued | `java hello.java` issued | Read of a file's comment |
| End points | Toolchain verified, or recorded unavailable | Exit 0 with the line, or exit 1 on a parse error | Exit 0 with the line, or exit 1 on a syntax error | Exit 0 with the line, or exit 1 after an in-memory compile error | Contract honoured, or drift recorded |
| Process steps | 9 | 7 | 6 | 8 | 8 |
| Decision diamonds | 2 | 1 in-flow (runtime present), plus 1 documented side condition | 2 | 2 | 2 |
| System boundaries | 3 (operator, shell, runtime) | 2 (shell, interpreter) | 2 (shell, runtime) | 2 (shell, JDK launcher) | 1 (operator reading source) |
| User touchpoints | Command issued, line read | Command issued, line read | Command issued, line read | Command issued, line read | Comment and statement read, run compared |
| Error states and recovery | Runtime absent or output drift (Section 4.7.6) | `SyntaxError`, exit 1 | `SyntaxError`, exit 1 | `error: compilation failed`, exit 1 | Comment/literal divergence, F-005-RQ-003 |
| Timing and SLA | Start-up dominated; no SLA defined | 11–14 ms measured | 19–25 ms measured | Not measurable here | Not applicable |

Where a checklist row has no content — a timeout, an authorization gate, a retry budget — the sub-section says so explicitly rather than leaving the reader to infer that the element was overlooked.


## 4.2 High-Level System Workflow

The complete system fits in one diagram. A person decides to run something, the shell finds a runtime, the runtime executes a two-to-six-line artifact, one line reaches stdout, and the process exits. Everything else that this section charts is a refinement of one node in Figure 4.1.

```mermaid
flowchart TD
    subgraph HumanActor["Human actor"]
        A0(["S1 Operator starts a run<br/>Workflow A or Workflow B"])
        A9(["S10 Operator compares the line<br/>with the documented contract"])
    end
    subgraph HostShell["System boundary: host shell and OS streams"]
        A1["S2 Shell resolves the runtime executable on PATH"]
        A2{"S3 Runtime executable present?"}
        A3["S9a Shell reports command not found<br/>exit status 127"]
        A4["S4 Shell creates the process, inheriting<br/>stdout, stderr and the exit-status channel"]
    end
    subgraph RepoRoot["System boundary: repository root"]
        A5{"S5 Which artifact is being run?"}
        A6["hello.py<br/>F-004"]
        A7["hello.js<br/>F-003"]
        A8["hello.java<br/>F-002"]
    end
    subgraph RuntimeBoundary["System boundary: language runtime"]
        B1["S6 CPython 3 executes the module-level print"]
        B2["S6 Node.js executes the top-level console.log"]
        B3["S6 JDK 11+ launcher compiles the source in memory,<br/>then invokes Hello.main"]
        B4["S7 One line written to stdout<br/>Hello, World! plus one terminator"]
        B5["S9b Runtime or compile diagnostic on stderr<br/>non-zero exit, nothing written to stdout"]
    end
    A0 --> A1
    A1 --> A2
    A2 -->|"absent"| A3
    A2 -->|"present"| A4
    A4 --> A5
    A5 -->|"Python"| A6
    A5 -->|"Node.js"| A7
    A5 -->|"Java"| A8
    A6 --> B1
    A7 --> B2
    A8 --> B3
    B1 --> B4
    B2 --> B4
    B3 --> B4
    B3 -->|"compile error"| B5
    B4 --> A9
    A3 --> A9
    B5 --> A9
```

The path is acyclic and single-threaded. The only repetition is the one the operator introduces by running the flow again, so there is no loop, queue, backpressure or re-entrancy anywhere on it.

### 4.2.1 Step Sequence and Ownership

| Step | Boundary | Action | Requirement or rule that governs it | Failure branch |
|---|---|---|---|---|
| S1 | Human actor | Decide to run an artifact, under WF-1 (verify a toolchain) or WF-2 (show an entry-point idiom) | None recorded; both workflows are described in Section 1.3.1 | — |
| S2 | Host shell | Resolve the runtime executable (`python3`, `node`, `java`) on `PATH` | Host-level; the repository declares no interpreter path or version | S3 |
| S3 | Host shell | Decide whether the executable exists | Environmental, not a code rule | S9a: exit status 127 with a shell diagnostic |
| S4 | Host shell | Fork the process, inheriting stdin, stdout, stderr and the exit-status channel | Nothing on this flow reads stdin or the environment | — |
| S5 | Repository root | Select the artifact, which is equivalent to selecting its runtime; no artifact calls another | F-001 depends on nothing else in the repository (Section 2.3.1) | — |
| S6 | Language runtime | Parse or compile the artifact and execute its single output statement | F-002-RQ-001, F-003-RQ-001, F-004-RQ-001 | S9b on a parse or compile error |
| S7 | Language runtime | Write 13 characters plus one line terminator to stdout | F-001-RQ-001; exactly one line per run, F-001-RQ-003 | Output drift, detected at S10 |
| S8 | OS streams | Nothing is written to stderr on success; the process terminates and publishes its status | F-001-RQ-002 requires status 0 and an empty stderr | S9b |
| S10 | Human actor | Compare the line with the comment documented in the file and with the exit status | F-005-RQ-003 supplies the expected literal; F-001-RQ-005 supplies byte-level parity across languages | Recorded as drift, Section 4.7.6 |

### 4.2.2 Decision Points

Only two decisions can change the outcome of a run, and neither is a decision the code makes.

| Decision | Where it is evaluated | Branches | Consequence | Evidence |
|---|---|---|---|---|
| S3 — is the runtime executable present? | The shell, before any repository code executes | Present, or absent | Absent terminates the flow at exit status 127 with no artifact involvement; present continues to S4 | `nosuchruntime hello.py` produced `command not found` and exit 127 |
| S5 — which artifact is run? | The operator | Python, Node.js or Java | Determines the runtime, the parsing or compilation mode, and the start-up cost; the observable result is identical | Both runnable artifacts produced the same 14 bytes and exit 0 |

A third condition belongs to a single artifact rather than to the flow: in WF-J, whether in-memory compilation succeeds. It is charted in Figure 4.6 and is the only condition inside a runtime that can prevent the write. Python and Node.js cannot fail between start-up and the write except by a source-level syntax error, which requires the committed file to have been altered.

### 4.2.3 System Boundaries, Touchpoints and Terminals

- **Boundaries crossed per run:** three — human to shell (S1 to S2), shell to runtime (S4 to S6), runtime to streams (S7). The repository-root boundary is a file-system read at S6, not a message handed to another component.
- **User touchpoints:** exactly two — the command issued at S1 and the line-plus-status read at S10. There is no progress indicator, no prompt, no confirmation step and no interactive input at any point on the flow.
- **Success terminal:** the literal line on stdout followed by exit status 0, satisfying F-001-RQ-001 and F-001-RQ-002.
- **Failure terminals:** three, all environmental or code-integrity related — exit status 127 when the runtime is missing (S9a), a non-zero exit with a diagnostic when the runtime rejects the source (S9b), and a successful exit whose printed line no longer matches the documented contract (detected only at S10). Section 4.7 charts the handling and recovery of each.


## 4.3 Core Business Process Workflows

### 4.3.1 WF-1 — Verify One Toolchain (End-to-End User Journey)

WF-1 is the repository's primary user journey: an engineer wants to know whether a given runtime works on this host, runs the matching sample, and reads the result. It is the only workflow with a user-visible success criterion that is not simply "the program ran".

```mermaid
flowchart TD
    subgraph OpLane["Operator lane"]
        W1(["S1 Select the toolchain to verify"])
        W2["S2 Read the expected line<br/>in that file's comment"]
        W3["S3 Issue the documented command"]
        W8{"S7 Line matches the comment<br/>and exit status is 0?"}
        W10(["S9 Record the toolchain as verified"])
        W11(["S9 Record the toolchain as unavailable<br/>or the artifact as defective"])
    end
    subgraph ShellLane["Shell and OS lane"]
        W4["S4 Resolve the runtime on PATH and fork the process"]
        W5["S5 Forward argv and the inherited streams"]
        W6["S6 Collect stdout bytes and the exit status"]
    end
    subgraph RtLane["Language runtime lane"]
        W7["S5b Execute the single output statement"]
        W9["S5c Report the failure on stderr<br/>non-zero exit"]
    end
    W1 --> W2
    W2 --> W3
    W3 --> W4
    W4 --> W5
    W5 --> W7
    W5 -->|"runtime or compile failure"| W9
    W7 --> W6
    W9 --> W6
    W6 --> W8
    W8 -->|"yes"| W10
    W8 -->|"no"| W11
```

| Step | Actor | Action | Decision or rule | Requirement | Failure handling |
|---|---|---|---|---|---|
| S1 | Operator | Choose Python, Node.js or Java as the toolchain under test | The choice determines the command and the start-up cost only | F-002-RQ-002, F-003-RQ-001, F-004-RQ-001 | — |
| S2 | Operator | Read the expected line from the artifact's comment, the only in-repository statement of expected output | Comment must quote the same literal the code prints | F-005-RQ-003 | A comment that disagrees with the code is drift, WF-C |
| S3 | Operator | Issue `python3 hello.py`, `node hello.js` or `java hello.java` from a directory containing the file | Arguments are accepted and discarded; nothing is read from stdin | F-001-RQ-004 | — |
| S4 | Shell | Resolve the executable on `PATH` and fork | Environmental decision, evaluated before any repository code runs | — | Exit 127 with a shell diagnostic, S9a in Figure 4.1 |
| S5 | Shell | Hand the source path to the runtime with inherited streams | No environment variable, config file or credential is consulted | Section 3.6.3 contract table | — |
| S5b | Runtime | Parse or compile, then execute the one statement | The only in-runtime decision is WF-J's compile success | F-001-RQ-001, F-001-RQ-003 | S5c |
| S5c | Runtime | Write a diagnostic to stderr and exit non-zero without printing the line | Applies to a `SyntaxError` in the scripts and to a compile failure in WF-J | F-001-RQ-002 implies failure when stderr is non-empty | Section 4.7.6 |
| S6 | Shell | Collect the bytes and the exit status | 14 bytes on an LF host; status 0 on success | F-001-RQ-001, F-001-RQ-002 | — |
| S7 | Operator | Compare the line with the comment and the status with 0 | Both must hold; a matching line with a non-zero status is a failure | F-001-RQ-005 for cross-language parity | Section 4.7.6 |
| S9 | Operator | Record verified, or record unavailable or defective | The distinction matters: 127 is an environment gap, a wrong line is a code defect | — | — |

The journey has no intermediate confirmations: between S3 and S9 the operator sees nothing until the process ends, because the program produces no partial output, no progress line and no prompt.

### 4.3.2 WF-2 — Demonstrate an Entry-Point Idiom

WF-2 is a reading journey rather than a running one: the operator inspects how each language declares where execution begins, then runs the file to confirm the documented output.

```mermaid
flowchart LR
    B0(["S1 Open an artifact at the repository root"]) --> B1{"S2 Which language?"}
    B1 -->|"Java"| B2["S3 Read public class Hello and<br/>public static void main(String[] args)"]
    B1 -->|"JavaScript"| B3["S3 Read the top-level console.log statement"]
    B1 -->|"Python"| B4["S3 Read the module-level print statement"]
    B2 --> B5["S4 Compare the idiom with the language convention<br/>main method, script body, module body"]
    B3 --> B5
    B4 --> B5
    B5 --> B6["S5 Run the artifact with the documented command"]
    B6 --> B7{"S6 Documented line printed with exit status 0?"}
    B7 -->|"yes"| B8(["S7 Entry-point idiom confirmed"])
    B7 -->|"no"| B9(["S7 Discrepancy recorded against the file's comment"])
```

| Step | Object inspected | What the reader observes | Requirement |
|---|---|---|---|
| S3 (Java) | `hello.java:1-6` | A public class `Hello` in the default package holding `public static void main(String[] args)`; `args` is declared and never read | F-002-RQ-001, F-002-RQ-004 |
| S3 (JavaScript) | `hello.js:2` | One top-level statement; no function wrapper, no `require`, no export, so the script body is the entry point | F-003-RQ-001, F-003-RQ-002 |
| S3 (Python) | `hello.py:2` | One module-level statement; no `__main__` guard, no function, so importing or running both execute it | F-004-RQ-001, F-004-RQ-003 |
| S4 | All three | Three different mechanisms produce the same observable behaviour, which is the educational point of the set | F-001-RQ-005 |
| S5, S6 | All three | The run confirms the idiom and the line documented above it | F-005-RQ-003 |

### 4.3.3 WF-P — CPython 3 Execution Flow (F-004)

```mermaid
flowchart TD
    P0(["python3 hello.py"]) --> P1{"CPython 3 on PATH?"}
    P1 -->|"no"| PF["Shell: command not found<br/>exit 127, stderr diagnostic"]
    P1 -->|"yes"| P2["CPython reads hello.py<br/>2 lines, 68 bytes, ASCII, LF endings"]
    P2 --> P3{"Module parses and compiles?"}
    P3 -->|"no"| PE["SyntaxError on stderr before any statement runs<br/>exit 1, stdout empty"]
    P3 -->|"yes"| P4["Bytecode is compiled in memory;<br/>direct execution writes no .pyc file"]
    P4 --> P5["Module body evaluates in file order:<br/>line 1 comment discarded, line 2 print called"]
    P5 --> P6["Built-in print writes 13 characters plus LF<br/>14 bytes to stdout"]
    P6 --> P7["Interpreter flushes streams and exits with status 0"]
    P2 -.->|"python3 -m py_compile hello.py"| PC["Writes __pycache__/ into the checkout<br/>exit 0; a toolchain side effect, not part of the run"]
```

| Step | Process | Detail | Requirement |
|---|---|---|---|
| P1–P2 | Resolution | The shell finds the interpreter; CPython reads the single source file and nothing else | F-004-RQ-001 |
| P3 | Compilation | The whole module compiles before execution, so a syntax error prints nothing at all | F-004-RQ-002 supplies no import to fail on |
| P4 | In-memory bytecode | No `__pycache__/` appears on a direct run — verified by running the file and listing the directory; the cache appears only under `py_compile` or `import` | F-001-RQ-006 |
| P5 | Execution | Exactly one statement runs; there is no `__main__` guard and no function definition | F-004-RQ-003 |
| P6 | Output | `print` appends one `\n`, producing the canonical 14 bytes | F-001-RQ-001, F-001-RQ-003 |
| P7 | Termination | Status 0 and an empty stderr | F-001-RQ-002 |

### 4.3.4 WF-N — Node.js Execution Flow (F-003)

```mermaid
flowchart TD
    N0(["node hello.js"]) --> N1{"Node.js on PATH?"}
    N1 -->|"no"| NF["Shell: command not found<br/>exit 127, stderr diagnostic"]
    N1 -->|"yes"| N2["Node.js reads hello.js<br/>2 lines, 80 bytes"]
    N2 --> N3{"Script parses?"}
    N3 -->|"no"| NE["SyntaxError on stderr before any statement runs<br/>exit 1, stdout empty"]
    N3 -->|"yes"| N4["Script is loaded as a CommonJS module body<br/>no manifest selects a module type"]
    N4 --> N5["Module body evaluates:<br/>line 1 JSDoc comment ignored, console.log called"]
    N5 --> N6["console.log formats the string and appends LF<br/>14 bytes to stdout"]
    N6 --> N7["No pending event-loop work, so the process exits<br/>with status 0"]
    N4 -.->|"require from another module"| NR["Same line printed on load;<br/>exported object has zero keys"]
```

| Step | Process | Detail | Requirement |
|---|---|---|---|
| N1–N2 | Resolution | The shell finds `node`; the runtime reads the one file, and no `package.json` exists to alter module resolution | F-003-RQ-001, F-003-RQ-002 |
| N3 | Compilation | Parsing precedes execution, so a syntax error yields no output and a non-zero status | F-003-RQ-004 |
| N4 | Module formation | Without a manifest the file loads as a CommonJS module body; the only API reached is the runtime-provided global `console` | F-003-RQ-002 |
| N5 | Execution | One top-level statement; there is no exported symbol and no function declaration | F-003-RQ-003 |
| N6 | Output | `console.log` converts the string and appends one line feed | F-001-RQ-001 |
| N7 | Termination | The event loop is empty after the single statement, so the process exits with status 0 | F-001-RQ-002 |
| NR | Side path | Loading the file via `require` prints the line and returns an object whose key list is empty — verified with `Object.keys()` | F-003-RQ-003 |

### 4.3.5 WF-J — Java Source-Launcher Execution Flow (F-002)

The Java artifact is the only one whose flow contains a compilation stage inside the runtime, and therefore the only one that can fail after start-up but before the write.

```mermaid
flowchart TD
    J0(["java hello.java"]) --> J1{"JDK 11 or later on PATH?"}
    J1 -->|"no"| JF["Shell: command not found<br/>exit 127"]
    J1 -->|"yes"| J2["Launcher reads hello.java and invokes<br/>the compiler in process"]
    J2 --> J3{"Compilation succeeds?"}
    J3 -->|"no"| JE["error: compilation failed on stderr<br/>exit 1; no main class is executed"]
    J3 -->|"yes"| J4["Classes are held in memory;<br/>no Hello.class is written to disk"]
    J4 --> J5["Launcher selects the first top-level class,<br/>Hello, and invokes main(String[] args)"]
    J5 --> J6["main calls System.out.println with the literal;<br/>args is never read"]
    J6 --> J7["13 characters plus the platform line separator<br/>14 bytes on an LF host"]
    J7 --> J8["JVM terminates with status 0"]
    J0 -.->|"javac hello.java instead"| JC["javac enforces JLS 7.6:<br/>hello.java:1 error: class Hello is public,<br/>should be declared in a file named Hello.java<br/>exit 1, no class file"]
```

| Step | Process | Detail | Requirement |
|---|---|---|---|
| J1–J2 | Resolution | Requires a JDK 11 or later, because only single-file source mode is used | F-002-RQ-002 |
| J3 | Compilation | Compilation strictly precedes execution; on failure the launcher reports the error and terminates with a non-zero status before `main` runs | F-002-RQ-001, F-002-RQ-002 |
| J4 | In-memory classes | Source mode compiles to an in-memory representation, so no class file appears in the checkout | F-001-RQ-006 |
| J5 | Launch-class selection | Under JDK 11 to 21 the launcher executes the first top-level class in the file; JDK 22 and later add a fallback to a same-named class declaring `main`, which changes nothing for this file because `Hello` is its only class | F-002-RQ-001 |
| J6 | Execution | `System.out.println` is reached through the implicit `java.lang` import; `args` is declared but never read | F-002-RQ-003, F-002-RQ-004 |
| J7 | Output | `println` appends the host's line separator, not a fixed `\n`, so byte-level parity holds on hosts whose separator is a line feed | F-001-RQ-001, F-001-RQ-005 |
| J8 | Termination | Status 0 and empty stderr | F-001-RQ-002 |
| JC | Invalid alternative | `javac hello.java` fails: a public class must reside in a file of the same name where the host enforces that rule, and javac does | F-002-RQ-002 |

Two sources in this specification describe the Java invocation differently, and both are recorded here. Section 1.3.1 presents Workflow A as `javac hello.java` followed by `java Hello`; Section 2.2.3 (F-002-RQ-002), Section 2.5.1 and Section 3.6.1 state that plain `javac hello.java` fails on the file-name/class-name mismatch and that `java hello.java` under JDK 11 or later is the only valid invocation. The second reading is the one the repository's committed file supports: `hello.java` declares `public class Hello`, so the conventional compile step is rejected with `class Hello is public, should be declared in a file named Hello.java` and no class file is produced. Figure 4.6 therefore charts the source launcher as the valid path and `javac` as the documented dead end.

### 4.3.6 WF-C — Inline Behaviour-Contract Verification (F-005)

Every file states its own expected output in a comment (Javadoc in `hello.java`, a JSDoc block in `hello.js`, a `#` comment in `hello.py`, all added in commit `58d45eb`). WF-C is the flow that keeps that statement and the code in agreement, and it is the only verification activity available in the repository, since no test or CI configuration exists.

```mermaid
flowchart LR
    C0(["S1 Open an artifact"]) --> C1["S2 Read the comment line<br/>java line 2, js line 1, py line 1"]
    C1 --> C2["S3 Read the output statement that follows it"]
    C2 --> C3{"S4 Literal in the comment equals<br/>literal in the statement?"}
    C3 -->|"no"| C4["S5 Contract drift: the comment asserts<br/>text the code no longer prints"]
    C3 -->|"yes"| C5["S6 Run the artifact and capture stdout"]
    C5 --> C6{"S7 stdout equals the commented literal<br/>plus one terminator?"}
    C6 -->|"no"| C7["S5 Behaviour drift from the documented contract"]
    C6 -->|"yes"| C8(["S8 Contract honoured, exit status 0"])
```

| Step | Check | Pass condition | Requirement |
|---|---|---|---|
| S2, S3 | Placement | The comment sits on the line immediately above the statement it describes, in each file's own comment syntax | F-005-RQ-001, F-005-RQ-002 |
| S4 | Literal agreement | `Hello, World!` appears twice per file — once in the comment, once in the statement — and the two are identical | F-005-RQ-003 |
| S6 | Behaviour neutrality | The comment is the only difference from the pre-`58d45eb` files; commit `58d45eb` changed three files with three insertions and no other edit | F-005-RQ-004 |
| S7 | Runtime agreement | stdout is exactly the commented literal plus one terminator; the digest `bea8252ff4e80f41719ea13cdf007273` is the observed value for both runnable artifacts | F-001-RQ-005 |

The flow is manual in every step. Nothing fails a build if the comment and the code diverge, because no build or test exists; the drift is detectable only by performing S4 and S7.


## 4.4 Integration Workflows

### 4.4.1 Integration Surface and Data Flow

The repository has one integration surface: a process invocation, a standard-output stream and an exit status. Section 3.6.3 states that contract per artifact; the flow view adds the direction and the lifetime of each data item, which is what a downstream consumer needs in order to place the artifacts in a pipeline.

```mermaid
flowchart LR
    subgraph AtRest["Data at rest: repository root"]
        D1[("String literal Hello, World!<br/>authored into the artifact")]
        D2[("Comment line stating the same literal")]
    end
    subgraph InProcess["Data in the process"]
        D3["Runtime string constant<br/>nothing computed or derived"]
        D4["Formatted line plus one terminator<br/>14 bytes on an LF host"]
    end
    subgraph Streams["Data in transit: OS streams"]
        D5["stdout buffer inherited from the shell"]
        D6["stderr: empty on success"]
        D7["Exit-status channel: 0 on success"]
    end
    subgraph ConsumerLane["Consuming system"]
        D8["Terminal, pipe, od -c or digest tool"]
    end
    D1 --> D3
    D3 --> D4
    D4 --> D5
    D5 --> D8
    D7 --> D8
    D2 -.->|"read by a person, never executed"| D8
    D6 -.->|"populated only when a runtime fails"| D8
```

| Data item | Origin | Lifetime | Direction | Consumer | Evidence |
|---|---|---|---|---|---|
| The literal `Hello, World!` | Source file, authored once and committed | Permanent in git; instantiated per process | Into the process only | The artifact's own output statement | `hello.java:4`, `hello.js:2`, `hello.py:2` |
| The line terminator | The runtime: `println`, `console.log`, `print` | Per process | Inbound to the write | The same statement | `od -c` showed a single trailing `\n` |
| The 14-byte output line | Runtime formatting of the constant | Until the process exits and the pipe is drained | Outbound, process to shell | Terminal, pipe, `od -c`, digest tool | Five runs, one distinct byte sequence, MD5 `bea8252ff4e80f41719ea13cdf007273` |
| The exit status | The runtime's normal termination | One value per process | Outbound, process to shell | The shell, then the operator or calling script | Status 0 observed for both runnable artifacts |
| Stderr diagnostics | The shell or the runtime | Per failing process | Outbound, process to shell | The operator | Empty on success; populated on 127 and on a parse or compile failure |

Nothing flows in the other direction. There is no inbound payload, no response body, no callback, no acknowledgement and no correlation identifier, because there is no peer system. The consequence for any consumer is that these programs are pure producers of a constant on a stream: the only information they can convey is the bytes themselves and the fact that they ran.

### 4.4.2 Invocation Sequence

Figure 4.9 shows the message order for a single run, using `hello.js` as the concrete instance. The Python and Java paths differ only in the runtime participant and, for Java, in the added in-memory compilation step charted in Figure 4.6.

```mermaid
sequenceDiagram
    autonumber
    actor OP as Operator
    participant SH as Interactive shell
    participant RT as Language runtime
    participant OS as OS stdio
    participant CN as Consumer
    OP->>SH: node hello.js
    SH->>SH: resolve node on PATH
    SH->>RT: create the process with inherited descriptors
    RT->>RT: parse the file, then evaluate the top-level statement
    RT->>OS: write Hello, World! plus a line feed, 14 bytes
    OS-->>CN: deliver the stdout line
    RT-->>SH: terminate normally
    SH-->>OP: report exit status 0
    Note over RT,OS: stderr stays empty, and no file, socket,<br/>environment variable or clock value is touched
```

| Interaction | Direction | Payload | Timing | Failure mode |
|---|---|---|---|---|
| Operator to shell | Request | The command line, including the file name | Immediate | Exit 127 if the executable is not on `PATH` |
| Shell to runtime | Process creation | Source path in argv, plus inherited stdin, stdout, stderr | One fork and exec | Non-zero exit from the runtime |
| Runtime to file system | Read | The single source file | Once, at start-up | A missing or altered file changes the flow at parse time |
| Runtime to stdout | Write | 13 characters plus one terminator | Once, at the end of execution | A full pipe would block the write; no timeout exists to break the block |
| Runtime to shell | Completion | One exit status | Immediately after the write | Non-zero status only on a parse, compile or runtime error |

The write is the last action before termination, so a consumer that reads until EOF cannot observe a partial line: either the whole 14 bytes arrive, or the process failed before writing anything.

### 4.4.3 Batch Processing Sequence

There is no batch job, scheduler or queue in the repository. The only batch pattern the artifacts admit is a shell loop that invokes them repeatedly, and each iteration is an independent process with its own runtime start-up. Figure 4.10 records that pattern together with the measured cost of the twenty-iteration batches used to characterise it.

```mermaid
sequenceDiagram
    autonumber
    participant LO as Shell loop
    participant PY as python3 process, one per iteration
    participant NJ as node process, one per iteration
    LO->>PY: iteration 1
    PY-->>LO: 14 bytes on stdout, exit status 0
    LO->>PY: iterations 2 to 20, strictly sequentially
    PY-->>LO: 14 bytes and exit status 0 each time
    Note over LO,PY: 20 runs completed in 222 ms, about 11 ms each
    LO->>NJ: iteration 1
    NJ-->>LO: 14 bytes on stdout, exit status 0
    LO->>NJ: iterations 2 to 20, strictly sequentially
    NJ-->>LO: 14 bytes and exit status 0 each time
    Note over LO,NJ: 20 runs completed in 414 ms, about 21 ms each
```

| Batch property | Value | Evidence |
|---|---|---|
| Iteration unit | One complete process per run; no warm start, pool or reuse | Twenty sequential runs produced twenty independent processes |
| Ordering requirement | None; runs are safe in any order, concurrently or in isolation | No artifact reads or writes shared state |
| Idempotency | Every iteration produces identical bytes and status, so a repeated run is indistinguishable from the first | Five consecutive runs yielded one distinct output line |
| Partial-batch failure | A failing iteration affects only itself; nothing is checkpointed, so a re-run repeats the whole batch | No state file, offset, cursor or marker exists |
| Measured throughput | About 91 runs per second for `hello.py` and 48 for `hello.js` on the verification host | 20 runs in 222 ms and 414 ms respectively |
| Effective cost distribution | Almost all of each iteration is runtime start-up, not program work | The single statement executes once per process |

Batch behaviour follows directly from the absence of state: because nothing is persisted and nothing is shared, batching adds no coordination, no locking, no retry logic and no ordering constraint. The cost model is linear in the number of invocations, and the constant that matters is the interpreter or VM boot time.

### 4.4.4 API and Event Integration

No API interaction and no event flow exists anywhere in the repository. The table below records each integration mechanism the specification template anticipates, the basis for its absence, and the evidence, which is a text search of every tracked file rather than an inference from a missing name.

| Integration mechanism | Present | Basis for absence | Evidence |
|---|---|---|---|
| HTTP or REST client or server | No | The artifacts perform no network call and expose no endpoint | Zero matches for `http`, `fetch`, `socket` across all three files |
| GraphQL or gRPC | No | No schema, stub, client library or generated code exists | No dependency manifest of any kind, so no client could be supplied |
| Event producer or consumer | No | No topic, queue, broker address, serialization format or handler exists | Zero matches for `socket`, `import`, `require`; no `package.json` |
| Scheduled or cron job | No | Nothing in the checkout defines a schedule or a trigger | No CI workflow, scheduler descriptor or job definition |
| Webhook or callback endpoint | No | No listener, route or callback registration exists | No server object, no port binding, no route table |
| Database or cache connection | No | No driver, connection string, query or schema appears in any file | Zero matches for `sql`, `database`, `cache`; Section 3.5 |
| File system contract | No | Nothing is read except the source file, and nothing is written | Direct runs left `git status` clean; only `py_compile` or `import` creates `__pycache__/` |
| Message transformation or mapping | No | There is no inbound message to map | The only data is one constant literal |
| Authentication or identity propagation | No | No credential, token, session or header is used | Zero matches for `auth`, `token`, `session` |

The system therefore integrates with exactly one thing — the language runtime installed on the host — and publishes to exactly one place, the standard output stream. Any pipeline that consumes these artifacts connects to a process boundary, not to an API.


## 4.5 Validation Rules and Checkpoints

Validation in this system is a property of the flow, not of the code. No artifact validates anything at run time — there is no conditional, no comparison, no type check and no guard in any of the three files — so every rule below is either enforced structurally by the language (a public class in a file of the same name, a parse that must succeed before execution) or checked by the operator at the end of the run. This section states which is which, step by step.

### 4.5.1 Business Rules at Each Flow Step

| Step (Figure 4.1) | Rule | Enforced by | Requirement | Consequence of violation |
|---|---|---|---|---|
| S2, S3 | The runtime executable named by the invocation must exist on `PATH` | The shell, before any repository code runs | Environmental precondition for F-001-RQ-001 | Exit status 127, no output, no artifact involvement |
| S4 | The source path handed to the runtime must resolve to a file the process can read | The operating system | Environmental precondition | The runtime reports a file-not-found diagnostic and exits non-zero |
| S5 | Exactly one artifact is executed per run; no artifact invokes another | Structure: no `import`, `require` or subprocess call exists | Section 2.3.1 dependency map | Cannot be violated without editing a file |
| S6 (Java) | A public class must reside in a file of the same name where the host enforces that rule | The compiler, at compile time | F-002-RQ-002 | `error: compilation failed`, exit 1, no output — which is why the source launcher rather than `javac` is the documented invocation |
| S6 (all) | The source must parse before anything executes | The runtime, at compile or parse time | F-003-RQ-004, F-004-RQ-004 | A diagnostic on stderr and exit 1, with stdout empty |
| S6 (all) | Arguments and stdin must not change the output | Structure: `args` is declared and never read; no stdin read exists | F-001-RQ-004 | Verified: `node hello.js a b c`, `python3 hello.py a b c` and piped stdin all printed the unchanged line |
| S7 | Output must be exactly `Hello, World!` followed by one terminator, with no trailing blank | The operator's comparison at S10; nothing in code asserts it | F-001-RQ-001, F-005-RQ-003 | A changed literal or a doubled terminator produces drift that no test would catch |
| S7 | Exactly one line per run, deterministically | Structure: one statement, no loop, no input | F-001-RQ-003 | — |
| S8 | A successful run exits 0 with an empty stderr | The runtime's normal termination | F-001-RQ-002 | A non-zero status or any stderr output fails the run |
| S10 | The printed line must agree with the comment in the same file | The operator, or WF-C | F-005-RQ-003 | Drift between documentation and behaviour, detected only by inspection |

The important asymmetry is that the rules the language enforces mechanically (S6) are about the shape of the source, while the rule that defines correctness (S7) is enforced by nobody but the reader. That is a direct consequence of having no test framework, no assertion and no CI configuration in the checkout (Section 3.6.1).

### 4.5.2 Data Validation Requirements

The system has one datum and one stream, so the validation surface is small enough to enumerate completely.

| Validation | Expected value | How it is decided | Requirement | Verified |
|---|---|---|---|---|
| Literal text | `Hello, World!` — capital `H` and `W`, comma then single space, one exclamation mark | Byte comparison of stdout against the commented literal | F-001-RQ-001, F-005-RQ-003 | Yes, for `hello.py` and `hello.js` |
| Line count | Exactly one line per run | De-duplication across repeated runs, or `wc -l` on the captured stream | F-001-RQ-003 | Yes: five runs, one distinct line |
| Terminator | Exactly one line terminator after the text; no trailing spaces or tabs | `od -c` of the stream | F-001-RQ-001 | Yes: `H e l l o ,   W o r l d ! \n`, 14 bytes |
| Byte-for-byte parity across artifacts | Identical bytes from all three | Digest comparison: MD5 `bea8252ff4e80f41719ea13cdf007273` | F-001-RQ-005 | Yes for the two runnable artifacts; the Java run requires a JDK |
| Source encoding | ASCII-compatible with LF endings and a trailing newline | File inspection | F-001-RQ-001 (the literal must reach the compiler byte-identical) | Yes: all three files are pure ASCII, LF only, trailing newline present |
| Input immunity | Any argv or stdin yields the unchanged line | Re-running with extra arguments and with piped stdin | F-001-RQ-004 | Yes for both runnable artifacts |
| Absence of side effects | No file, directory, socket or retained state after a run | `git status` after repeated runs | F-001-RQ-006 | Yes: clean working tree; only `py_compile` or `import` creates `__pycache__/` |

There is no inbound data to validate, and that is the design fact behind the short list: because the printed value is a compile-time or parse-time constant, the system cannot be handed a malformed input, and no validation layer is needed to reject one.

### 4.5.3 Authorization Checkpoints

There is no authorization checkpoint anywhere on any flow. No artifact authenticates a caller, checks a role, reads a credential, opens a session, verifies a token or consults an access policy, and the scan for `auth`, `token` and `session` returns zero matches across all three tracked files. Access control for these programs is therefore entirely the operating system's: whoever may execute the runtime and read the source may run the sample, and there is no second gate inside the process.

| Checkpoint category | Present | Basis |
|---|---|---|
| Authentication of a caller | No | No credential, token, certificate or identity is referenced |
| Role or permission check | No | No conditional exists in any file, so no branch could test a permission |
| Session or token validation | No | No session store, header or signature check exists |
| Network boundary control | No | No socket, listener or endpoint exists to protect |
| Secrets management | No | No secret, key, `.env` file or configuration source in the checkout |
| Privilege separation | No | Each program runs with the privileges of the invoking user and needs no elevated capability |

Because the artifacts read no input and write nothing but a constant, the absence of authorization has no data-exposure consequence inside the system. The residual consideration is environmental: `java hello.java` compiles and executes source at run time, so running it is arbitrary code execution by design, and the trust boundary is the commit that was checked out rather than anything inside the program (Section 3.6.3).

### 4.5.4 Regulatory Compliance Checks

No regulatory or standards compliance control exists in the flow, and none of the conditions that would trigger one is present.

| Compliance concern | Applicable | Basis |
|---|---|---|
| Personal or sensitive data handling | No | The only data is a fixed greeting literal; no personal data is collected, stored or transmitted |
| Data residency or cross-border transfer | No | No network call exists, so no data leaves the host |
| Audit logging or retention | No | No logging framework, log file or event emission exists; stderr carries only runtime diagnostics |
| Encryption or key management | No | No credential, key or encrypted payload exists |
| Accessibility or localization conformance | No | One hard-coded English literal; no locale, message catalogue or UI exists (Section 1.3.2) |
| Licensing and attribution | No | No third-party dependency is present, so no licence obligation attaches to the artifacts |
| Change control and segregation of duties | Not evidenced | Branch-protection and review settings are repository configuration, not files, so their state cannot be determined from the checkout (Section 3.6.2) |

The one governance property the flow does carry is change provenance: the entire history is six commits on one branch, so the identity of the change that introduced each line is knowable from git alone, and WF-C's documentation check is the only verification step that exists to pair with it.


## 4.6 State Management

### 4.6.1 Run Outcome Classification

Every state a run can occupy, and every outcome it can reach, is determined before any statement executes. Figure 4.11 classifies the possible outcomes; Section 4.7 states how each is handled and recovered.

```mermaid
flowchart TD
    R0(["Run attempted"]) --> R1{"S1 Runtime executable found on PATH?"}
    R1 -->|"no"| F1["Outcome: unresolved<br/>exit 127, shell diagnostic on stderr"]
    R1 -->|"yes"| R2{"S2 Source accepted by the runtime?"}
    R2 -->|"no, script parse error"| F2["Outcome: rejected<br/>SyntaxError on stderr, exit 1, stdout empty"]
    R2 -->|"no, Java compile error"| F3["Outcome: rejected<br/>error: compilation failed, exit 1, stdout empty"]
    R2 -->|"yes"| R3["Outcome: executed<br/>one statement runs, 14 bytes written"]
    R3 --> R4{"S3 Line equals the documented literal?"}
    R4 -->|"no"| F4["Outcome: drifted<br/>exit status may still be 0"]
    R4 -->|"yes"| R5{"S4 Exit status 0 and stderr empty?"}
    R5 -->|"no"| F5["Outcome: abnormal termination<br/>diagnostic on stderr"]
    R5 -->|"yes"| F6(["Outcome: succeeded<br/>toolchain confirmed"])
```

The classification separates two kinds of failure that behave very differently: the first three outcomes are reported by the runtime and terminate the process, while the last two are silent at the process level and can only be detected by the operator comparing output. A run that prints a corrupted line and exits 0 is indistinguishable from a good run to any consumer that reads only the exit status — which is why WF-C's comparison step cannot be automated away by checking status codes.

### 4.6.2 Process State Transitions

There is no application state to manage. The only state that exists is the lifecycle of a short-lived process, and its transition diagram contains no loop, no persistence step and no state that survives termination.

```mermaid
stateDiagram-v2
    [*] --> Committed
    Committed --> Invoked : operator issues the runtime command
    Invoked --> Unresolved : executable not found on PATH
    Invoked --> Compiling : Java source-file mode
    Invoked --> Evaluating : Python or Node.js script mode
    Compiling --> Evaluating : classes ready in memory
    Compiling --> Rejected : compile error on stderr
    Evaluating --> Written : single output statement completes
    Evaluating --> Rejected : parse error before execution
    Written --> Succeeded : flush streams, exit status 0
    Succeeded --> [*]
    Rejected --> [*]
    Unresolved --> [*]
    note right of Written
        No state is retained across these states.
        The literal is a compile-time constant,
        nothing is persisted and nothing is recovered
        in a later run.
    end note
```

| State | Entered when | Work performed in the state | Exit conditions | Requirement |
|---|---|---|---|---|
| Committed | The artifact exists at the repository root in a checkout | None; the file is inert on disk | The operator issues a command | F-001-RQ-006 (no side effect from merely existing) |
| Invoked | `python3`, `node` or `java` has been started | The shell resolves the executable and forks | The runtime starts, or resolution fails | Environmental precondition |
| Compiling | The runtime is parsing or compiling the source | Parsing for Python and Node.js; in-memory compilation for Java | Activation succeeds, or a diagnostic is emitted | F-003-RQ-004, F-004-RQ-004, F-002-RQ-002 |
| Evaluating | Compiled or parsed code is running its single statement | One write to stdout | The write completes | F-001-RQ-001 |
| Written | The 14 bytes have been handed to the stream | Stream flush at process shutdown | Normal termination | F-001-RQ-003 |
| Succeeded | The process terminated with status 0 and empty stderr | None | Process ends | F-001-RQ-002 |
| Rejected | The runtime refused the source | None; nothing was written | Process ends non-zero | Failure path, Section 4.7 |
| Unresolved | The executable was absent | None; no repository code ran | Process ends with 127 | Failure path, Section 4.7 |

Two properties of this machine are worth stating because they bound what any future change could introduce. First, every transition is caused by the operator or the runtime, never by the program itself: there is no self-transition, no retry edge and no timer. Second, the state a run reaches is a pure function of the environment and the committed file — the same checkout on the same host always reaches the same state, because no input, clock or environment value participates.

### 4.6.3 Data Persistence Points

Nothing is persisted by a run. The table records every location on disk that a flow touches, including the toolchain side effects that are commonly mistaken for application persistence.

| Location | Written by a normal run | Written by any flow | Notes |
|---|---|---|---|
| The three source files | No | No | Read-only input to every flow; only a human edit changes them |
| Git object store and index | No | No | `git status` stayed clean after sequential, concurrent and batch runs |
| `__pycache__/` | No | Yes, by `python3 -m py_compile hello.py` or `import hello` | Verified: a direct `python3 hello.py` run creates no cache directory; `py_compile` and `import` both do |
| `Hello.class` | No | No | Source-file mode compiles in memory; `javac` fails on the file-name/class-name mismatch, so no class file is produced by any working invocation |
| Any log, state, offset or marker file | No | No | No file is opened for writing by any artifact |
| Any database, cache or queue | No | No | No driver, connection string or client exists (Section 3.5) |

Because there is no persistence point, there is also no recovery point: after a failed run there is nothing to reconstruct, no partial state to reconcile and no journal to replay. The only durable artifact of any run is whatever the consumer chose to capture from the stream.

### 4.6.4 Caching Requirements

No cache exists at application level, and none is needed: the program performs one write and exits, so there is no repeated work within a run and no key space across runs. The observable implications are worth recording because they define the batch cost model.

| Caching concern | Status | Consequence |
|---|---|---|
| Application-level cache (in-process, Redis, Memcached) | Absent | Nothing is memoised; every run recomputes nothing and re-reads its source file |
| Compiled-code cache across runs | Absent for Node.js and Java; not used for Python direct runs | Each invocation pays full start-up: the interpreter or VM initialises, and for Java the source is compiled again in memory every time |
| `__pycache__/` reuse | Only relevant when the file is imported, not when it is run directly | A batch that runs `python3 hello.py` never benefits from the bytecode cache |
| Output cache or memoised response | Absent | The same 14 bytes are produced by executing the statement, not by replaying a stored result |
| Cache invalidation | Not applicable | There is no cached value that could become stale, so the artifacts can never serve a stale greeting |
| Cache-related correctness risk | None | The absence of caching is what makes repeated runs byte-identical (F-001-RQ-003) |

The practical effect is that cost is dominated by process start-up and is linear in the number of invocations — about 11 ms per `hello.py` run and 21 ms per `hello.js` run on the verification host (Section 4.8).

### 4.6.5 Transaction Boundaries

The unit of work is the whole process. A run performs exactly one externally visible action — a single write of 14 bytes — and its commit signal is the exit status, so the boundary questions that a service would raise resolve trivially here.

| Boundary property | Behaviour | Evidence |
|---|---|---|
| Unit of atomicity | One process invocation: either the runtime starts, executes the one statement and exits 0, or it exits non-zero having written nothing | Parse and compile errors both occur before execution, so no partial output is possible from a source-level failure |
| Data written within the boundary | 14 bytes to a stream owned by the operating system; no durable resource participates | `git status` clean after every run |
| Commit signal | Process exit status 0, with the line already flushed | Status 0 observed for every successful run |
| Rollback requirement | None | Nothing is written that would need undoing; there is no compensating action |
| Partial-failure window | A single write of 14 bytes, far below the pipe's atomic-write size, so concurrent runs cannot interleave within a line | Ten concurrent `node hello.js` runs into one pipe produced ten intact lines, verified with `cat -A` and `wc -l` |
| Isolation between runs | Complete: no shared state, no lock, no file handle, no connection | Concurrent runs in any order produced identical results |
| Failure visibility to a caller | The exit status, plus whatever reached stderr | A caller can distinguish "did not run" (127) from "rejected" (non-zero from the runtime) only by inspecting stderr text |

The one non-atomic behaviour a consumer must consider is a blocked pipe: if the reader stops draining stdout, the write blocks indefinitely, because the artifacts define no timeout and no non-blocking mode. Nothing in the design bounds that wait, and nothing in the design would recover from it.


## 4.7 Error Handling and Recovery

No artifact contains error handling. The scan for `try`, `catch`, `except`, `throw` and `finally` returns zero matches across all three files, and no conditional exists that could route on an error condition. Everything an operator can do about a failure is therefore done outside the process, and this sub-section documents the failure states themselves, the signals they produce, and the manual recoveries available.

### 4.7.1 Error Taxonomy

Figure 4.11 in Section 4.6.1 classifies these outcomes; the table below states their causes, signals and blast radius.

| Outcome | Cause | Signal | stdout | Blast radius | Detectable by exit status alone? |
|---|---|---|---|---|---|
| Unresolved | The runtime executable is not on `PATH` | Shell diagnostic such as `command not found` | Empty | The run only | Yes — status 127 |
| Rejected (script) | A `SyntaxError` in `hello.js` or `hello.py`, which requires the committed file to have been altered | Runtime traceback on stderr | Empty | The run only | Yes — non-zero from the runtime |
| Rejected (Java compile) | In-memory compilation of `hello.java` fails | `error: compilation failed` and compiler diagnostics on stderr | Empty | The run only | Yes — status 1 |
| Invalid invocation | `javac hello.java` is used instead of the source launcher | `class Hello is public, should be declared in a file named Hello.java` | Empty | The run only | Yes — status 1 |
| Drifted | The literal or its terminator changed, so the line no longer matches the documented contract | None at the process level | Wrong bytes | Every consumer of the stream | No — the run may exit 0 |
| Abnormal termination | The runtime itself fails after start-up | Runtime-specific diagnostic on stderr | Possibly empty | The run only | Yes — non-zero status |
| Blocked write | The consumer stops draining stdout | None; the process waits | Partially written or pending | The run, indefinitely | No — the process does not end |

The taxonomy splits cleanly into failures the process reports and failures it does not. Drift and a blocked write are the two conditions a monitoring system built on exit codes would miss entirely, which is the direct consequence of having no assertion anywhere in the repository that the printed line is correct.

### 4.7.2 Handling and Notification Flows

Error notification in this system is the operating system's, not the application's. There is no logger, no metrics exporter, no alerting hook and no error-reporting service; the complete notification surface is the two standard streams and the exit status.

| Notification channel | Content on failure | Recipient | Persistence | Evidence |
|---|---|---|---|---|
| stderr | The shell's `command not found`, or the runtime's parse, compile or runtime diagnostic | The terminal or whatever the caller redirected | None unless the caller captures it | Empty on success; populated for status 127 and for source rejection |
| Exit status | 127 for an unresolved runtime; non-zero for a rejected or abnormally terminated run; 0 otherwise | The shell, then the calling script | None | Status 0 observed on every successful run; 127 observed for a missing executable |
| stdout | Nothing on a runtime or parse failure; the wrong bytes on drift | The consumer | Consumer-dependent | Empty stdout on both failure modes verified above |
| Log file, metric, trace or event | Never produced | Nobody | — | No logging, metrics or event library is referenced by any file |

A caller that wants notification of failure must therefore wrap the invocation and inspect `$?`, and a caller that wants notification of drift must compare the line itself. Because the notification carries no correlation identifier, no timestamp and no run identifier, concurrent runs are indistinguishable in the stream — the only ordering information available is arrival order at the consumer.

### 4.7.3 Retry Mechanisms

There is no retry mechanism in code, and a retry cannot improve any of the failure modes that the artifacts can produce.

| Failure class | Retry in code | Would a retry help? | Reason |
|---|---|---|---|
| Unresolved runtime | None | No | The executable's absence is a property of the host that no repetition can change |
| Rejected source | None | No | The source is fixed at commit time; the same bytes fail deterministically |
| Drifted output | None | No | A constant literal produces the same wrong bytes every run |
| Abnormal termination | None | Not deterministically | A transient host condition might clear, but nothing in the design classifies or bounds such an attempt |
| Blocked write | None | Not applicable | The block is a property of the consumer, and the process cannot time itself out |

The repeatability that a retry policy would rely on is precisely what makes retries useless here: every run is a pure function of the committed file and the installed runtime, so repeating it reproduces the previous outcome exactly. `hello.py` and `hello.js` produced byte-identical output on every one of five consecutive runs, and any operator-level repetition is a fresh decision rather than a policy.

### 4.7.4 Fallback Processes

No fallback exists inside any artifact — there is no alternative path, no degraded mode and no secondary output target. Two operator-level substitutions are available, and both are choices made before a run rather than recoveries during one.

| Situation | Substitution available | What it preserves | What it does not |
|---|---|---|---|
| The Java toolchain is unavailable or unsuitable | Run `hello.py` or `hello.js` instead to confirm a working runtime exists | The observable contract: 14 identical bytes and status 0 (F-001-RQ-005) | It proves nothing about the JDK, so it cannot stand in for WF-J's purpose |
| `javac hello.java` is rejected | Use the source launcher, `java hello.java` under JDK 11 or later | The Java artifact's behaviour without renaming the file | It requires a JDK 11 or later; older JDKs cannot run the file at all |
| `hello.java` must be compiled in a conventional build | Rename the file to `Hello.java` so the public class name matches | Compilability under `javac`, Maven or Gradle | It changes the filename the rest of this specification documents as part of the contract (F-002-RQ-002) |

Each substitution changes which toolchain is being verified or which invocation is legal; none of them changes the program's behaviour, because the behaviour is a constant.

### 4.7.5 Recovery Procedures

Recovery is manual and consists of diagnosis from the two signals the process produced. The table pairs each observable symptom with the diagnosis it implies and the action that resolves it.

| Symptom | Diagnosis | Action | Verification after the action |
|---|---|---|---|
| `command not found`, exit status 127 | The named runtime is not installed or not on `PATH` | Install the runtime or correct `PATH` | Re-run and expect the line with status 0 |
| Non-zero exit with a `SyntaxError` in `hello.js` or `hello.py` | The committed file has been altered | Restore the file from git (`git checkout -- hello.js` or `hello.py`) | Re-run and expect the 14 bytes and status 0 |
| `error: compilation failed`, exit status 1 | `hello.java` no longer compiles in source mode | Restore the file from git, then confirm the entry point is still `public static void main(String[] args)` | Re-run `java hello.java` under JDK 11 or later |
| `class Hello is public, should be declared in a file named Hello.java` | `javac` was used instead of the source launcher | Re-invoke with `java hello.java` | Same line and status 0 |
| Line printed but not equal to `Hello, World!` | Output drift, possibly with status 0 | Compare the statement with the comment above it (WF-C), then inspect `git diff` | Digest comparison against `bea8252ff4e80f41719ea13cdf007273` |
| Comment and code disagree | Documentation drift against F-005-RQ-003 | Edit the comment and the literal in the same change | Run the artifact and compare with the comment |
| No output and no exit | The write is blocked because the consumer stopped reading | Drain or close the pipe from the consuming side | The process ends as soon as the reader resumes |
| `__pycache__/` appears as untracked content | A syntax check or an import was run in the checkout | Remove the directory; no `.gitignore` excludes it | `git status` returns to clean |

Two recoveries are impossible within the system and are worth flagging: no signal can distinguish "the toolchain works but the file was edited" from "the toolchain does not work" without reading stderr text, and no signal at all can report drift to an unattended consumer. Both gaps are structural — they follow from the absence of tests, assertions and observability, and closing them would require adding a test harness and a CI workflow that the repository does not have (Section 3.6.2).


## 4.8 Timing and SLA Considerations

## 4.8 Timing and SLA Considerations

No timing constraint exists anywhere on any flow: no artifact sets a timeout, reads a clock, sleeps, waits on a condition or bounds a wait. The only deadline in the system is the one an external caller imposes. What can be documented is the measured cost of the work, and the structural fact that it is almost entirely runtime start-up rather than program execution.

| Artifact | Invocation | Measured wall time per run | Method | Compilation stage |
|---|---|---|---|---|
| `hello.py` | `python3 hello.py` | 11, 13, 14, 13 and 11 ms in five samples; about 11 ms across a 20-run batch | `date +%s%N` around each run and around a 20-run loop (222 ms total) | Parse and in-memory bytecode compile, inside the measured time |
| `hello.js` | `node hello.js` | 25, 25, 19, 20 and 24 ms in five samples; about 21 ms across a 20-run batch | Same method (414 ms for 20 runs) | Parse, inside the measured time |
| `hello.java` | `java hello.java` | Not measurable in the verification environment — no JDK installed | Asserted structurally: JVM start-up plus in-memory compilation, then one write | In-memory compile of the whole file, inside the measured time |

| Timing property | Value | Basis |
|---|---|---|
| Where the time goes | Runtime initialisation dominates; the program's own work is a single formatted write of 14 bytes | The measured spread (11–14 ms versus 19–25 ms) tracks interpreter versus VM start-up, not program logic |
| Time inside the repository's code | Effectively unmeasurable; one statement calling one built-in or runtime function | `hello.js:2`, `hello.py:2`, `hello.java:4` contain one statement each |
| Throughput in a sequential batch | About 91 runs per second for `hello.py`, 48 for `hello.js` | 20 runs in 222 ms and 414 ms |
| Variance | A few milliseconds run to run, attributable to process creation and host load | Sample spread above; output bytes never varied |
| Timeout behaviour | None: a run that blocks on a full pipe blocks indefinitely | No timeout, alarm or non-blocking mode in any file |
| Retry delay or backoff | None | No retry mechanism exists (Section 4.7.3) |
| Cold versus warm cost | No warm path exists; every run pays full start-up | No daemon, pool, module cache or compile cache is used by a direct run |

Two conclusions follow for anyone placing these artifacts in a larger flow. First, an SLA written against these programs would be describing the host rather than the code: the variable component is JVM or interpreter boot time, and the constant component is 14 bytes of output. Second, because there is no timeout, a consumer must supply its own bound — a shell `timeout`, a CI job limit or a supervisor — if it needs one. Section 1.2.3 records that indicators such as latency percentiles, availability and error rate have no subject in a system with no server and no requests; the measurements above are the only timing figures the repository can support, and none of them is a commitment made by the code.


## 4.9 References

Every factual claim in this section rests on a file in the checkout, on a run made against the checkout, or on published language documentation for behaviour the checkout triggers but does not itself contain.

**Source artifacts**

- `hello.java` — 6 lines, 173 bytes; `public class Hello` in the default package, `public static void main(String[] args)` at line 3, `System.out.println("Hello, World!")` at line 4, Javadoc comment at line 2. Establishes WF-J's entry point, its unused `args` parameter, and the source-launcher requirement.
- `hello.js` — 2 lines, 80 bytes; JSDoc comment at line 1 and the single top-level `console.log("Hello, World!")` at line 2. Establishes WF-N's script-body entry point and the absence of any module declaration.
- `hello.py` — 2 lines, 68 bytes; `#` comment at line 1 and the module-level `print("Hello, World!")` at line 2. Establishes WF-P's module-body entry point and the absence of a `__main__` guard.
- Repository root (`""`) — flat layout with exactly three tracked files and no sub-folders, manifest, configuration, test, `.gitignore` or CI definition. Establishes the system boundary used throughout every diagram.

**Repository history**

- Git history (`c9bac6c`, `0cffdc1`, `b16b93a`, `a64c831`, `0664094`, `58d45eb`) — six commits; establishes that the deleted `README.md` held only the heading `# submodule_repo_child_level_1`, and that `58d45eb` added exactly three comment lines with no behavioural change, which WF-C's neutrality check depends on.

**Executions and measurements against the checkout**

- `python3 hello.py`, `node hello.js`, `python3 hello.js` variants with arguments and piped stdin — established exit status 0, empty stderr, 14-byte output (`od -c`), and input immunity for both runnable artifacts.
- `node --check hello.js`, `python3 -m py_compile hello.py`, `node -e "require('./hello.js')"` — established parse validity, the `__pycache__/` side effect, and the empty export set of the JavaScript sample.
- `nosuchruntime hello.py` — established the exit status 127 and shell diagnostic for an unresolved runtime.
- Twenty-run batch loops and five per-run samples with `date +%s%N` — established about 11 ms per `hello.py` run and about 21 ms per `hello.js` run.
- Ten concurrent invocations piped into one reader — established that 14-byte writes do not interleave, which is the basis for the transaction-boundary statements in Section 4.6.5.
- `git status` after sequential, concurrent and batch runs — established that no run writes to the working tree.

**Published documentation, for runtime behaviour the checkout triggers**

- [web] [JEP 330 — Launch Single-File Source-Code Programs](https://openjdk.org/jeps/330) — established that source mode compiles into memory, invokes the standard `main` of the first top-level class, writes no class file, and exits non-zero with a stderr diagnostic when compilation fails.
- [web] [The java Command, Using Source-File Mode (Java SE 11)](https://docs.oracle.com/en/java/javase/11/tools/java.html) — corroborated in-memory compilation and the launcher's exemption from the optional file-name rule of JLS §7.6.
- [web] [JEP 458 — Launch Multi-File Source-Code Programs](https://openjdk.org/jeps/458) — established the JDK 22+ launch-class fallback noted in Section 4.3.5, which does not change the outcome for `hello.java`.
- [web] [The Java Language Specification, §7.6 Top Level Type Declarations](https://docs.oracle.com/javase/specs/jls/se25/html/jls-7.html) — established that the file-name restriction is an option a file-system host may enforce, which javac does.
- [web] [compiler.properties (jdk.compiler), `compiler.err.class.public.should.be.in.file`](https://raw.githubusercontent.com/openjdk/jdk11u/master/src/jdk.compiler/share/classes/com/sun/tools/javac/resources/compiler.properties) — established the exact `javac` diagnostic quoted for the invalid `javac hello.java` path.
- [web] [com.sun.tools.javac.main.Main, `Result` codes](https://raw.githubusercontent.com/openjdk/jdk/master/src/jdk.compiler/share/classes/com/sun/tools/javac/main/Main.java) — established the `javac` exit code 1 for reported errors.

**Related sections of this specification**

- Section 1.2.2 — component inventory and the three runtime dependencies the flows start from.
- Section 1.3.1 — the two operator workflows WF-1 and WF-2 formalise; Section 1.3.2 — the exclusions behind the absent integration and validation rows.
- Section 2.2 — the requirement IDs cited at every flow step; Section 2.3.1 and Figure 2.1 — the dependency map confirming no artifact depends on another.
- Section 2.5.1 and Figure 2.2 — the existing single-run flow, whose source-launcher constraint Section 4.3.5 reconciles with Section 1.3.1.
- Section 3.5 — the storage analysis behind Section 4.6.3; Section 3.6.1 and 3.6.3 — the invocation contract table and the measured start-up costs reused in Sections 4.4 and 4.8.


# 5. System Architecture

## 5.1 High-Level Architecture

The repository's architecture is best described by what it does not contain. There is no service, no process that outlives a single run, no shared library, no build pipeline, no data store and no network interface. What exists is three independent single-file programs at the repository root — `hello.java` (6 lines, 173 bytes), `hello.js` (2 lines, 80 bytes) and `hello.py` (2 lines, 68 bytes), 321 bytes in total — each executed by a different language runtime, each producing the identical 14-byte line `Hello, World!` on standard output. This sub-section describes that structure as it is, names the architectural style it amounts to, and states the consequences an integrator must plan around.

### 5.1.1 System Overview

**Architecture style and rationale.** The set is a *shared-nothing, single-file, one-shot process architecture*: three peer artifacts with no compile-time, link-time, run-time or data-level relationship, each forming a complete program in its own right. No artifact imports, requires or references another; no orchestrator invokes them in sequence; nothing is generated or consumed between them. The style is not an abstraction imposed on the code — it is the code's literal shape, verified by a case-insensitive sweep of all three files for `import`, `require`, `export`, `http`, `socket`, `sql`, `jdbc`, `database`, `auth`, `token`, `config`, `env`, `secret`, `thread`, `async`, `await`, `try`, `catch`, `throw` and `log`, which returned a single match: `console.log` at `hello.js:2`.

The rationale follows from the artifacts' purpose rather than from any recorded decision (the repository holds no design note, ADR or README — commit `0664094` deleted the only `README.md`, a single heading line). Each file exists to prove that one toolchain can start a program and write to standard output: `hello.java` proves a JDK can load a class and enter `main`; `hello.js` proves a Node.js runtime can execute a script body; `hello.py` proves a CPython interpreter can execute a module-level statement. Any shared abstraction — a common format, a helper module, a wrapper script — would insert a layer between the artifact and its runtime and weaken exactly the proof the artifact provides. Sharing nothing is therefore the correct choice for the stated function, not an omission.

**Architectural principles and patterns.** Four principles are observable in the committed source, and each is satisfied identically by all three artifacts.

| Principle | Pattern observed | Evidence |
|---|---|---|
| One artifact, one runtime, one language | Each file is self-contained; three languages never interoperate (no FFI, subprocess call or shared file) | `hello.java`, `hello.js`, `hello.py` contain no import or require of any kind |
| Runtime-provided API only | The entire API surface is `System.out.println`, `console.log` and `print` — nothing installed, resolved or downloaded | No manifest, lockfile or package directory anywhere in the checkout |
| Deterministic single side effect | A constant literal is written once, then the process exits 0; no input, clock, environment variable or argument affects the result | `hello.java:4`, `hello.js:2`, `hello.py:2`; args and stdin verified ignored |
| Contract colocated with code | Each file documents its expected output in its own comment idiom, one line above the statement that produces it | Javadoc `hello.java:2`, JSDoc `hello.js:1`, `#` comment `hello.py:1` (added by commit `58d45eb`) |

The recurring pattern is *canonical entry point per language*: the JVM launcher contract (`public static void main(String[] args)`), top-level script execution, and module-level statement execution. The three artifacts are behaviourally interchangeable and structurally unrelated — the same observable result reached through three unrelated primitives.

**System boundaries and major interfaces.** The unit of deployment and the unit of failure are the same: a single short-lived OS process per run. The system boundary is the process boundary, and it is crossed only through four interfaces, all supplied by the operating system.

| Interface | Direction | Contract | Evidence |
|---|---|---|---|
| Command line (argv) | inbound | A runtime executable plus one source-file path; `args` exists in the Java signature but is never read, and the other two files parse nothing | `hello.java:3`; `node hello.js a b c` and `echo ZZZ \| python3 hello.py` print the unchanged line |
| Standard output (fd 1) | outbound | Exactly one line, 14 bytes `H e l l o ,   W o r l d ! \n`, then EOF at process exit | `od -c` on both runnable artifacts; MD5 `bea8252ff4e80f41719ea13cdf007273` for each |
| Standard error (fd 2) | outbound | Empty on success; runtime or shell diagnostics only on failure | 0 stderr bytes observed for both `python3 hello.py` and `node hello.js` |
| Process exit status | outbound | 0 on success; 127 from the shell when the runtime is missing; non-zero when the runtime rejects the source | Observed status 0; Java source-launcher compile failure exits non-zero per JEP 330 |

Everything an enterprise architecture diagram would normally place across a boundary is absent and stays absent: no HTTP or RPC surface, no listening socket, no database connection, no queue, no cache server, no identity provider, no telemetry exporter. A caller integrates by starting a process and reading its stdout, and by nothing else.

**Documented architectural assumptions.** These are the assumptions the design rests on, each checkable against the repository:

- A caller that needs the greeting supplies a runtime; the repository supplies no runtime, container or installer.
- One run produces one line. There is no loop, batch or scheduled trigger in any file, so repetition is the caller's decision.
- Output correctness is established by comparison with the adjacent comment, not by an assertion in code; no test, no CI configuration and no `.gitignore` exists in the checkout.
- The Java artifact is run through the JDK 11+ single-file source launcher, because `hello.java` declares `public class Hello` and javac enforces the file-name rule at JLS §7.6. This assumptions has a direct architectural consequence, documented in Section 5.2.2 and in the conflict note at Section 5.1.4.
- Nothing in the set is a skeleton for a larger system: no module layout, dependency-injection convention, configuration mechanism, logging facility or routing scheme is established that another component could adopt.

### 5.1.2 Core Components Table

The system comprises three artifact components and four environment components. Table 5.2 lists all seven. Because the artifacts share no code, the artifact rows are interchangeable in responsibility and differ only in the runtime they require and the entry-point convention that runtime imposes.

| Component | Primary responsibility | Key dependencies | Integration points and critical considerations |
|---|---|---|---|
| **C-01** `hello.java` — Java sample | Declares `public class Hello` in the default package with one `public static void main(String[] args)` that writes the line via `System.out.println` | JDK 11 or later, used in source-file launch mode | No internal integration points; writes stdout, exits 0. Critical: file is `hello.java` but the public type is `Hello`, so `javac hello.java` is rejected and only `java hello.java` (JEP 330) runs it unmodified |
| **C-02** `hello.js` — JavaScript sample | Executes one top-level statement, `console.log("Hello, World!")`, as a Node.js entry script | Any Node.js runtime supplying the global `console` | No internal integration points; writes stdout, exits 0. Critical: no module declaration and no exports, so `require('./hello.js')` also prints the line and returns an object with zero keys |
| **C-03** `hello.py` — Python sample | Executes one module-level statement, `print("Hello, World!")`, when interpreted | Any CPython 3 interpreter supplying built-in `print` | No internal integration points; writes stdout, exits 0. Critical: exposes no importable symbols (`import hello` prints and yields no public names); a syntax check via `python3 -m py_compile` writes an unignored `__pycache__/` directory |
| **R-01** Java launcher | Reads the source file, compiles it in memory, invokes the standard `main` of the first top-level class, discards the compiled form | A JDK 11+ installation with `java` on `PATH` | Owns the compile-then-execute sequencing for C-01. Critical: absent from the verification environment (`java` and `javac` both missing), so C-01's behaviour is established from source plus launcher documentation |
| **R-02** Node.js runtime | Parses the script and executes its top-level statements, injecting host globals such as `console` | A `node` binary on `PATH` | Sole execution path for C-02. Critical: version is undeclared and unpinned; `console` is a host object, not a language or library import |
| **R-03** CPython interpreter | Parses the module, compiles to bytecode in memory, executes module-level statements | A `python3` binary on `PATH` | Sole execution path for C-03. Critical: when stdout is a pipe rather than a terminal, Python block-buffers, so the line is visible at flush or exit rather than immediately |
| **R-04** Standard output stream | Sole data egress: carries the 14 bytes and the end-of-stream signal | A consumer that drains fd 1 | Shared sink for all three artifacts. Critical: no timeout, alarm or non-blocking write exists in any file, so a consumer that stops draining stalls the process indefinitely |

**Components that do not exist.** Stated explicitly, because the absence is the architecture: no API gateway, controller or router; no service, daemon or background worker; no shared library or internal package; no message broker or event bus; no relational or document database; no cache tier; no scheduler or job queue; no identity provider or authorization service; no metrics, tracing or logging pipeline; no container image, deployment descriptor or CI workflow. A reader looking for these in the repository will not find them, and Section 5.3.3 through Section 5.4.2 record the corresponding decisions and consequences.

### 5.1.3 Data Flow Description

**Primary data flows.** Three independent flows exist, one per artifact, and they are structurally isomorphic: a source file is read, the runtime turns it into an executable form, that form issues one write to file descriptor 1, and the process exits. No flow joins another, no flow branches, and no flow carries a value computed from outside the file — the payload is the same constant literal in all three.

- **Flow F-J (Java).** `java hello.java` starts the launcher, which reads the 173-byte source, compiles it in memory without writing a class file, enters `Hello.main`, calls `System.out.println`, and terminates with the compiled form discarded. The line terminator is the platform separator, so the byte after `!` is `\n` on POSIX hosts and `\r\n` on Windows.
- **Flow F-N (Node.js).** `node hello.js` starts the runtime, parses the 80-byte script, executes the single top-level expression, and exits. `console.log` appends a line feed.
- **Flow F-P (Python).** `python3 hello.py` starts the interpreter, compiles the 68-byte module to bytecode in memory, executes the module-level `print` call, flushes the buffer at interpreter shutdown, and exits. `print` appends a line feed.

```mermaid
flowchart TD
    subgraph JavaPath["Flow F-J: Java artifact"]
        J1["hello.java<br/>173 bytes"] --> J2["R-01 launcher reads source<br/>compiles in memory"]
        J2 --> J3["Hello.main entered"]
        J3 --> J4["System.out.println<br/>platform line separator"]
    end
    subgraph NodePath["Flow F-N: Node.js artifact"]
        N1["hello.js<br/>80 bytes"] --> N2["R-02 parses script"]
        N2 --> N3["top-level expression evaluated"]
        N3 --> N4["console.log appends line feed"]
    end
    subgraph PythonPath["Flow F-P: Python artifact"]
        P1["hello.py<br/>68 bytes"] --> P2["R-03 compiles module<br/>bytecode in memory"]
        P2 --> P3["module-level print call"]
        P3 --> P4["print appends line feed"]
    end
    J4 --> S1["R-04 stdout: 14 bytes<br/>plus end of stream"]
    N4 --> S1
    P4 --> S1
    S1 --> EXIT["process exits with status 0"]
```

**Integration patterns and protocols.** The only integration pattern is *synchronous process invocation with a stream result*: a parent process spawns a runtime, the runtime writes to an inherited or captured file descriptor, and the parent observes completion through the exit status. There is no request/response protocol, no message envelope, no serialization format, no retry, and no handshake. Ordering information is limited to arrival order at the consumer, since neither the payload nor the streams carry a timestamp, correlation identifier or run identifier. The Java artifact adds one internal stage the others lack — compilation strictly precedes execution — which matters because a compile failure prevents `main` from running at all and leaves stdout empty.

**Data transformation points.** Five transformations occur on the path from committed bytes to observable output, and each is a point where the result could change.

| Stage | Location | Transformation | Observable failure mode |
|---|---|---|---|
| Source read | Runtime start-up | Bytes of the committed file are read from the filesystem | Unreadable or missing file → runtime diagnostic, empty stdout, non-zero status |
| Executable form | R-01 in-memory compile; R-02 parse; R-03 compile to bytecode | Source text becomes an executable representation held only in memory | Syntax or compile error → diagnostic on stderr, `main` never entered, empty stdout |
| Literal materialisation | `hello.java:4`, `hello.js:2`, `hello.py:2` | The quoted constant `Hello, World!` is placed in the output buffer | Edited literal → wrong bytes, possibly still exit 0 (silent drift) |
| Terminator append | `println` / `console.log` / `print` | A line terminator is appended; Java uses the platform separator, the other two a line feed | Platform change → `\r\n` instead of `\n`; byte-for-byte parity with the other artifacts is lost |
| Stream write | R-04 | Buffered bytes are written to fd 1 and flushed at exit | Consumer not draining → process blocks with no timeout, no exit status, no diagnostic |

**Key data stores and caches.** There are none — no database, no key-value store, no file the program reads at run time, no cache tier and no shared state between runs. All state is process-local and dies with the process: the literal, the output buffer and, for the Java path, the in-memory compiled class. Three filesystem details deserve recording because they are the only cases where a run can leave a trace:

- Direct execution of `hello.py` writes nothing; a `__pycache__/` directory appears only when the module is imported or syntax-checked with `python3 -m py_compile`, and no `.gitignore` exists to exclude it.
- The Java source launcher writes no `.class` file, because its javac output location is memory. A class file named `Hello.class` would appear only under a conventional `javac` build, which the committed file name prevents.
- The runtime-level caching that would otherwise apply is not exercised: the Node.js runtime keeps no persistent compile cache, and Python writes no bytecode cache for the script run as `__main__`.

### 5.1.4 External Integration Points

The repository integrates with its host environment at four points and with no remote system at all. Table 5.5 records them with the data exchanged and the obligations each side carries; the SLA column states the truth for each row — no service level is declared anywhere in the checkout, so every bound is the caller's to impose.

| System | Integration type | Data exchange pattern and format | SLA requirement |
|---|---|---|---|
| JDK 11+ launcher (`java`) | Host runtime dependency, invoked per run | One-way: a 173-byte plain-text source file in; compiles in memory; 14 bytes on stdout, diagnostics on stderr; exit status to the parent | None declared. Measured cost unavailable (no JDK in the verification environment); the caller supplies any deadline it needs |
| Node.js runtime (`node`) | Host runtime dependency, invoked per run | One-way: an 80-byte script in; 14 bytes on stdout; exit status to the parent | None declared. Observed ~22 ms per run under v22.23.5, dominated by runtime start-up |
| CPython 3 interpreter (`python3`) | Host runtime dependency, invoked per run | One-way: a 68-byte module in; 14 bytes on stdout; exit status to the parent | None declared. Observed ~11 ms per run under 3.12.3, dominated by interpreter start-up |
| Stdout consumer (shell, terminal, CI job step, pipe) | Downstream stream consumer | Asynchronous byte stream on fd 1 terminated by end-of-file at process exit; ASCII text, one line, no framing or encoding marker | No bound in code and no timeout: a consumer that stops reading blocks the process indefinitely, so the consumer must impose its own timeout |
| Git remote `origin` (`github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git`) | Source distribution channel | Push/fetch of the three source files over the git protocol; no tags, releases, artifacts or packages published | None declared; no versioning scheme, so a consumer pins a commit hash or accepts whatever `main` holds |

Absent external integrations, confirmed by the keyword sweep described in Section 5.1.1: no package registry or artifact repository (no manifest exists to publish from), no third-party HTTP API, no authentication or authorization provider, no database or object store, no message broker, no telemetry, metrics or log-collection backend, and no container registry. The system's outward surface is one inherited file descriptor and one exit status.

**Cross-reference — conflict to resolve before reliance.** Section 1.3.1 (Workflow A) describes the Java path as `javac hello.java` followed by `java Hello`, whereas Section 2.1.3 (F-002-RQ-002), Section 4.7 and this section state that `javac hello.java` fails on the file-name/class-name mismatch and that `java hello.java` under JDK 11+ is the only valid invocation. Both readings are recorded here rather than reconciled, since the committed source is unambiguous: a public class `Hello` in a file named `hello.java` is rejected by javac under the JLS §7.6 host-system rule, and accepted by the single-file source launcher, which explicitly does not enforce that rule. The architecture in this section follows the source-launcher reading.


## 5.2 Component Details

Each of the three artifacts is documented below against the same five headings — purpose, technologies, interfaces, persistence and scaling — so the components can be compared directly. The runtime components (R-01 to R-04, Section 5.1.2) are described only to the extent the artifacts depend on them, because their behaviour is the vendor's and not the repository's.

### 5.2.1 Component Model and Shared Contract

All three artifacts implement the same contract, which is why they are interchangeable despite sharing no code. The contract has four clauses, each verifiable by observation:

| Contract clause | Requirement | Evidence |
|---|---|---|
| Trigger | Start one process with the runtime executable and the source-file path; no other input is consulted | `node hello.js a b c`, `echo ZZZ \| python3 hello.py` and repeated runs all print the same line |
| Output | Write exactly the constant literal `Hello, World!` plus one line terminator to fd 1, then close the stream | `od -c` shows 14 bytes `H e l l o ,   W o r l d ! \n`; MD5 `bea8252ff4e80f41719ea13cdf007273` for both runnable artifacts |
| Termination | Exit with status 0 after the write; hold no resource open | Exit status 0 observed; no socket, file handle or thread created |
| Failure surface | On failure write a diagnostic to stderr, nothing to stdout, and exit non-zero or hang on a blocked write | Zero stderr bytes on success; no `try`, `catch` or `throw` in any file, so all handling is the runtime's |

Two properties of the model constrain any composition built on top of it. First, an artifact is a *terminal* process: it never calls out, so a caller cannot be notified of anything except by exit status and stream content. Second, an artifact holds no state, so there is nothing to warm, reuse or invalidate between runs; every invocation pays full runtime start-up.

### 5.2.2 C-01 — Java Sample (`hello.java`)

**Purpose and responsibilities.** The file is the Java side of the toolchain proof. It declares `public class Hello` in the default (unnamed) package with no imports, fields, generic parameters, annotations, supertypes or explicit constructor, and holds exactly one method — `public static void main(String[] args)` at line 3 — whose body is the single statement `System.out.println("Hello, World!")` at line 4. It is the minimal artifact that exercises the JVM launcher's class-loading and entry-point contract. Feature F-002 in Section 2.1.

**Technologies and frameworks.** Java SE at a source level no newer than Java 1.0's — no generics, lambdas, `var`, records, module descriptor or annotation — executed by a JDK 11 or later. No framework, no library, no build tool: the only API reached is the implicitly imported `java.lang.System.out`, a `PrintStream` writing to fd 1. There is no `pom.xml`, `build.gradle` or module-info file in the repository.

**Key interfaces and APIs.** The runtime-facing interface is the JVM entry-point signature, `public static void main(String[] args)`, `public` so the launcher can call it and `static` so no instance is required; `args` is declared but never read. The external interface is the invocation command, and here the file's name and its public type disagree — `hello.java` against `public class Hello` — which makes the choice of command load-bearing rather than cosmetic.

| Invocation | Outcome | Basis |
|---|---|---|
| `java hello.java` (JDK 11+) | Compiles in memory, runs `Hello.main`, prints the line, exits 0, writes no class file | JEP 330 and the `java(1)` source-file mode documentation: the launcher does not enforce the JLS §7.6 file-name restriction and runs the first top-level class |
| `javac hello.java` | Rejected: `hello.java:1: error: class Hello is public, should be declared in a file named Hello.java`; no class file produced | javac elects to enforce the JLS §7.6 host-system rule; its diagnostic template is `{0} {1} is public, should be declared in a file named {1}.java` |
| `javac hello.java` then `java Hello` | Fails at the first step, so the second never runs — the path described in Section 1.3.1 | Same javac behaviour; recorded as a cross-section conflict in Section 5.1.4 |
| `java Hello` after renaming the file to `Hello.java` | Compiles conventionally and runs; the artifact's name and its documented invocation change | Consequence of the JLS §7.6 rule, not an observed run — no JDK was present |

**Data persistence requirements.** None. The program opens no file, holds no state between invocations and writes nothing to disk. Under the source launcher the compiled class exists only in memory; under a conventional `javac` build it would be written as `Hello.class` into the repository root, where the absent `.gitignore` would leave it untracked but visible.

**Scaling considerations.** Horizontal scaling is trivially available — each run is an independent process with no shared resource — and vertical scaling is meaningless, because the program's own work is one formatted write. Cost per run is dominated by JVM start-up plus in-memory compilation, both paid in full on every invocation; no daemon, class-data-sharing archive, JIT warm-up or object pool is used, so a batch of N runs costs N full start-ups. Not measurable in the verification environment, where `java` and `javac` were both absent, so this cost is stated structurally from the documented launcher behaviour rather than from measurement.

### 5.2.3 C-02 — JavaScript Sample (`hello.js`)

**Purpose and responsibilities.** The file is the Node.js side of the toolchain proof: a two-line entry script whose line 1 is the JSDoc comment `/** Prints "Hello, World!" to standard output. */` and whose line 2 is a single top-level statement, `console.log("Hello, World!");`. Its responsibility is to show that a script body is itself the entry point — no `main` function, no module declaration, no registration step. Feature F-003 in Section 2.1.

**Technologies and frameworks.** JavaScript hosted by a Node.js runtime, using no ECMAScript-edition-specific syntax and no framework. The only API touched is the runtime-provided host global `console`; no `require`, no ESM `import`, no package is installed. Observed under Node.js v22.23.5; the runtime version is undeclared and unpinned.

**Key interfaces and APIs.** The script exports nothing — neither `module.exports` nor `export` appears — so its code graph is empty and it offers no callable interface. Both invocation styles nevertheless produce the line, because the statement sits at top level: `node hello.js` executes the script, and `require('./hello.js')` loads and evaluates it, printing the line and returning an object with zero own keys. `console.log` appends a line feed, so the emitted stream is 14 bytes on every platform, which makes this artifact the more portable of the two non-Java ones in byte terms.

**Data persistence requirements.** None. No filesystem, environment, argument or module-cache entry is written; loading the script as a module leaves only an in-memory `require.cache` entry inside the calling process.

**Scaling considerations.** Process-per-run with no shared state; concurrency is bounded by host resources, not by the artifact. Each run pays Node.js runtime start-up, observed at roughly 22 ms per run (20 sequential runs in 414–427 ms across two measurement batches), of which the program's own work is one call expression. Because no module cache, snapshot or warm worker is used, no reuse exists across runs. A caller needing volume throughput should start one long-lived runtime and load the script once — possible precisely because the statement is at top level — rather than spawning a process per line.

### 5.2.4 C-03 — Python Sample (`hello.py`)

**Purpose and responsibilities.** The file is the CPython side of the toolchain proof: line 1 is the comment `# Prints "Hello, World!" to standard output.` and line 2 is the single module-level statement `print("Hello, World!")`. Its responsibility is to demonstrate that the interpreter executes module-level statements in order, with no `main` guard and no `if __name__ == "__main__"` block. Feature F-004 in Section 2.1.

**Technologies and frameworks.** Python 3 with no framework and no `from __future__` import, no type annotations, no f-string and no assignment expression, so no specific minor version is required. The only API used is the built-in `print` function. Observed under CPython 3.12.3; the interpreter version is undeclared and unpinned.

**Key interfaces and APIs.** The module exposes no importable symbol: executing `import hello` prints the greeting and yields no public names, which is the direct consequence of having no function or class definition. The interface is therefore the process alone — `python3 hello.py` — and nothing else. One behavioural detail that follows from the runtime rather than the source: when stdout is a pipe, the `TextIOWrapper` block-buffers, so the 14 bytes reach the consumer at flush or interpreter shutdown rather than immediately after the call; when stdout is a terminal the line appears at once.

**Data persistence requirements.** None from execution. A `__pycache__/` directory is created only by a syntax check (`python3 -m py_compile hello.py`) or by importing the module, never by running it as `__main__`; no `.gitignore` excludes it, so a verification run can leave untracked content in the checkout.

**Scaling considerations.** As with the other two, runs are independent processes with no shared state, and per-run cost is interpreter start-up — observed at roughly 11 ms (20 sequential runs in 217–233 ms across batches; 10 runs in 114 ms). That is the lowest measured cost of the three and still an order of magnitude above the cost of the statement itself. Because importing the module performs the write, a host that needs high throughput could import it once per process; the artifact imposes no obstacle and requires no change.

### 5.2.5 Component Interaction Diagram

Figure 5.2 places the seven components of Table 5.2 in their boundaries. No edge connects one artifact to another; every edge runs from an artifact into its own runtime and from that runtime into the shared output stream.

```mermaid
flowchart TD
    subgraph CallerBoundary["Caller boundary"]
        CALLER["Caller: shell, CI job step, or supervising process"]
    end
    subgraph SourceBoundary["Source artifacts, repository root"]
        A1["C-01 hello.java<br/>6 lines, 173 bytes"]
        A2["C-02 hello.js<br/>2 lines, 80 bytes"]
        A3["C-03 hello.py<br/>2 lines, 68 bytes"]
    end
    subgraph RuntimeBoundary["Runtime boundary, one per artifact"]
        R1["R-01 Java launcher<br/>compile in memory, then invoke main"]
        R2["R-02 Node.js runtime<br/>parse, then execute top level"]
        R3["R-03 CPython interpreter<br/>compile to bytecode, then execute"]
    end
    subgraph SinkBoundary["Observable surface"]
        OUT["R-04 stdout: 14 bytes, then end of stream"]
        ERR["stderr: empty on success"]
        CODE["exit status: 0 on success"]
    end
    CALLER --> A1
    CALLER --> A2
    CALLER --> A3
    A1 --> R1
    A2 --> R2
    A3 --> R3
    R1 --> OUT
    R2 --> OUT
    R3 --> OUT
    R1 --> ERR
    R2 --> ERR
    R3 --> ERR
    R1 --> CODE
    R2 --> CODE
    R3 --> CODE
    OUT --> CALLER
    CODE --> CALLER
```

The diagram also shows the absence of the edges an enterprise architecture would expect: no artifact-to-artifact call, no runtime-to-network edge, no persistence edge and no telemetry edge. The caller's position at both ends — spawner and consumer — reflects that all coordination in this system is external.

### 5.2.6 State Transition Model

Every artifact passes through the same small state machine, shown in Figure 5.3. No state is persisted, so the machine is entered afresh on each run; the only state the runtime can revisit is the write state, which loops while the consumer is not draining.

```mermaid
stateDiagram-v2
    [*] --> Invoked
    Invoked --> RuntimeUnresolved: executable not on PATH
    RuntimeUnresolved --> [*]: shell diagnostic, exit 127, empty stdout
    Invoked --> Accepted: runtime reads and validates the source
    Accepted --> Rejected: parse or compile error
    Rejected --> [*]: diagnostic on stderr, non-zero exit, main never entered
    Accepted --> Executing: entry point or top-level statement runs
    Executing --> WritePending: 14 bytes buffered for fd 1
    WritePending --> WritePending: consumer not draining
    WritePending --> Written: bytes flushed and buffer drained
    Executing --> Aborted: runtime fault after start-up
    Aborted --> [*]: runtime diagnostic on stderr, non-zero exit
    Written --> [*]: exit status 0
```

Three properties of the machine are worth stating. The `RuntimeUnresolved` transition is produced by the shell, not by the artifact: nothing in the source detects a missing runtime, and the exit status 127 comes from the command interpreter. `Rejected` is unambiguous only for the Java path, where compilation strictly precedes execution, so a failure necessarily leaves stdout empty; for the script path a runtime could in principle fail part-way, though no statement exists after the write. `WritePending` self-loops indefinitely because no file contains a timeout, alarm or non-blocking write — the only unbounded wait in the system.

### 5.2.7 Sequence Diagrams for Key Flows

The two flows below are the system's only end-to-end behaviours. The first covers the script artifacts, which share the shorter path; the second covers the Java artifact, whose extra compile stage changes what a caller can observe on failure.

```mermaid
sequenceDiagram
    participant Caller
    participant Shell
    participant Node as R-02 Node.js runtime
    participant Source as hello.js
    participant Sink as stdout consumer
    Caller->>Shell: node hello.js
    Shell->>Node: exec node with source path
    Node->>Source: read file bytes
    Source-->>Node: 80 bytes of script text
    Node->>Node: parse and evaluate top-level expression
    Node->>Sink: write Hello, World! plus line feed
    Note over Sink: 14 bytes total, no framing
    Node-->>Shell: exit status 0
    Shell-->>Caller: status 0, stdout closed
```

```mermaid
sequenceDiagram
    participant Caller
    participant Launcher as R-01 java launcher
    participant Source as hello.java
    participant Javac as in-memory compiler
    participant Main as Hello.main
    participant Sink as stdout consumer
    Caller->>Launcher: java hello.java
    Launcher->>Source: read 173 bytes
    Launcher->>Javac: compile with memory output location
    alt compilation succeeds
        Javac-->>Launcher: in-memory class Hello
        Launcher->>Main: invoke main(String[]) 
        Main->>Sink: System.out.println with platform separator
        Launcher-->>Caller: exit status 0
    else compilation fails
        Javac-->>Launcher: diagnostics
        Launcher->>Sink: no output written
        Launcher-->>Caller: diagnostics on stderr, non-zero exit
    end
```

Both diagrams show the caller as the only external actor and the consumer as the only external sink, which is the complete set of interactions the system supports. Neither flow reads input, consults configuration, or calls another component, and neither has an error branch that the application code handles — the `alt` branch above is the Java launcher's own behaviour, not the artifact's.


## 5.3 Technical Decisions

Each decision below is recorded as it is embodied in the committed source. None is documented in the repository — there is no design note, no ADR file, no wiki page and no surviving README — so the rationale is reconstructed from the artifacts and their commit messages, and is presented as the reasoning the code demonstrably supports rather than as a decision anyone wrote down.

### 5.3.1 Architecture Style Decision

**Decision.** Three peer, single-file, single-language artifacts with no shared code, each run as a one-shot OS process.

The alternatives below were available; the table states why the committed form is defensible for this system's purpose and what it costs. "Cost" is stated as a property of the artifact set, not as a criticism, because the artifacts exist to prove toolchain presence rather than to deliver a product.

| Alternative | Why it was not taken | Cost of the chosen style |
|---|---|---|
| Single polyglot program (one language calling another, e.g. a Python wrapper spawning `java`) | Would make the proof of one toolchain depend on another, and no file contains a subprocess call or IPC of any kind | Three separate runbooks and three runtime prerequisites instead of one |
| Shared helper module or common output constant | A shared layer would sit between artifact and runtime, weakening the demonstration that each toolchain works unaided | The literal `Hello, World!` is duplicated in three files and in three comments; all six occurrences must change together |
| Layered application (controller, service, repository) | No requirement exists to serve a request, persist anything or route anything; no such code is present | No reusable structure: conventions for configuration, logging, testing or dependency injection are not established |
| Build-per-language with manifests (Maven, npm, pip) | Two runtimes consume source directly and the third compiles in memory, so no build output is required | No version pinning, no reproducible dependency resolution, no artifact publication — a JDK 11+ floor exists only as prose |

**Tradeoffs of the chosen style, stated plainly.** On the positive side the set is fully decoupled: any artifact can be deleted, changed or run in any order without affecting the others; the total footprint is 10 lines and 321 bytes; there is no install step, so a first run needs nothing but a runtime; and cross-language output parity gives a strong, cheap signal that a runtime is healthy. On the negative side the set provides no composition, no shared abstractions, no build reproducibility and no automated verification: correctness rests on a human comparing one printed line with the comment above it. The architecture therefore fires no scaling, resilience or observability obligations at all, because nothing runs long enough or shares anything to have them.

### 5.3.2 Communication and Invocation Pattern

**Decision.** Synchronous process invocation with a stream result: a caller spawns one runtime with one source-file path, and observes outcome through fd 1, fd 2 and the exit status.

| Pattern | Adopted | Reason and evidence |
|---|---|---|
| Process invocation with stream result | Yes | The only pattern present; three invocations observed — `node hello.js`, `python3 hello.py`, and `java hello.java` per the launcher contract |
| In-process library call | No, though possible for C-02 and C-03 | Both expose the behaviour on load (`require('./hello.js')`, `import hello`), but no caller in the repository uses either, and no package or module path is published |
| Network request/response (HTTP, RPC) | No | Zero matches for `http`, `socket`, `url` or any client library; no port, route or handler in any file |
| Asynchronous messaging (queue, topic, event) | No | No broker client, no producer or consumer, no serialization of any message; output is written once and the process ends |
| Callback, polling or scheduled trigger | No | No loop, timer, sleep or scheduler in any file; repetition is entirely the caller's decision |
| Inter-process protocol or file-based handoff | No | No temporary file, lock file, socket path or shared memory is created; the only inter-process artefact is the byte stream on stdout |

**Consequences of the choice.** Correlation is absent by design: the payload carries no timestamp, run identifier or header, so a consumer that starts concurrent runs receives indistinguishable, unframed lines in arrival order. There is also no acknowledgement or retry — the exit status is the only completion signal, and it cannot distinguish "the toolchain works but the file was edited" from "the toolchain does not work" without reading stderr text (Section 4.7.2). Both gaps are appropriate for a smoke-test artifact and would be the first things to change in any real service.

### 5.3.3 Data Storage Solution

**Decision.** No data store of any kind — no relational database, document store, key-value store, file store or message log — and no configuration file.

| Storage concern | Reality in this repository | Consequence for an integrator |
|---|---|---|
| Primary data store | None. No driver, connection string, schema or migration exists; `sql`, `jdbc`, `database` and `mongo` return zero matches | Nothing to provision, migrate, back up or secure; no data durability requirement can be stated |
| Configuration source | None. No `.env`, `.ini`, `.yaml`, `.json` or property file exists, and no file reads an environment variable | Behaviour is fixed at commit time; the same source runs identically on every host, and changing behaviour requires editing the source |
| Persistent output | None. The line goes to fd 1 only; nothing is appended to a file | Output survives only if the caller redirects or captures it |
| Run-time state | Process memory only — the literal, the output buffer and, for Java, the in-memory compiled class | No state to reconcile, migrate or lock; concurrent runs cannot interfere |
| Incidental filesystem effects | `__pycache__/` after `py_compile` or an import of `hello.py`; `Hello.class` only under a conventional javac build that the file name currently prevents | A verification step can leave untracked files, since no `.gitignore` exists |

The rationale is straightforward: nothing in the system's contract needs to be remembered across runs. Introducing a store would create the first state, the first schema and the first opportunity for two runs to disagree — the opposite of the deterministic, byte-identical result the artifacts exist to demonstrate.

### 5.3.4 Caching Strategy

**Decision.** No application-level cache, and no cache tier of any kind. There is no in-memory cache, no memoisation, no HTTP cache header, no shared cache server and no content-addressed store; the word "cache" appears in no file.

Caching at the host and runtime layers is what actually applies, and only incidentally:

| Layer | Caching behaviour relevant here | Effect on the system |
|---|---|---|
| Operating system page cache | The three source files stay resident after the first read | Marginal: reduces the file-read portion of start-up, which is already a fraction of total cost |
| Python bytecode cache | Not used for the script run as `__main__`; a `__pycache__/` entry appears only for imports and `py_compile` | No warm path exists for `python3 hello.py`; every run recompiles the module in memory |
| Node.js module cache | In-memory `require.cache` per process, populated by `require('./hello.js')` | Irrelevant to `node hello.js`, which spawns a fresh runtime and discards the cache at exit |
| JVM class data sharing / JIT warm-up | Not exercised: the source launcher compiles into memory per run and the process exits | Every Java run pays full start-up plus compilation; no profile reuse |

The decision follows from the workload: the program's entire output is a 14-byte constant, so a cache would hold a value that costs nothing to recompute and would add the first piece of shared state the design otherwise avoids. Looked at from the other direction, the absence of caching is why measured cost is start-up-bound — roughly 11 ms per `python3` run and 22 ms per `node` run in this environment, against microseconds of actual program work.

### 5.3.5 Security Mechanism Selection

**Decision.** No authentication, no authorization, no session management, no cryptography and no secret handling. The security posture is the absence of an attack surface, and that absence is verifiable rather than asserted.

| Security control | Present | Evidence and reasoning |
|---|---|---|
| Authentication / identity | No | No credential, token, certificate or principal appears in any file; zero matches for `auth` and `token`. There is no caller to identify: the only actor is the local user who starts the process |
| Authorization / access control | No | No permission check, role, policy or ACL exists; the process acts with the invoker's own OS privileges and nothing more |
| Transport security | No | No network endpoint and no transport, so TLS and its configuration do not apply |
| Secret management | No | No secret, key, password or environment-variable read; the only literal in the code is the public greeting |
| Input validation | Not applicable | Nothing is read: `args` in the Java signature is declared but never used, stdin is ignored, no environment variable is consulted, and no file is parsed at run time |
| Output injection | Not applicable | The payload is a constant written to a local stream; none of it is interpolated into a query, a shell command, a document, a path or a response header |
| Supply chain | Empty by construction | No manifest, lockfile or dependency exists, so there is no third-party code to vet and no registry to trust — the only trust is in the three runtimes and the operating system beneath them |
| Residual risk | Present but outside the code | Installing or invoking a runtime runs whatever that runtime does; piping the output into a shell, writing it to a privileged path, or building a deployment that loads unvetted code from the checkout are caller-side risks the repository neither mitigates nor exposes |

The rationale is that a security mechanism without a protected asset is pure cost. The system holds no secret, no identity and no data, and consumes no untrusted input; adding authentication or transport security would create configuration to manage and misconfigure while changing nothing about who can run a program that any local user can already run. Section 5.4.4 records the same conclusion from the authorization perspective.

### 5.3.6 Decision Tree: Selecting an Invocation Path

Figure 5.4 records the decision an operator actually faces. The tree is short because the system's vocabulary is short: pick a runtime that exists, then pick the command that runtime accepts for that file.

```mermaid
flowchart TD
    START["Operator wants to observe the greeting line"] --> Q1{"Which runtime is installed and on PATH?"}
    Q1 -->|"CPython 3 only"| PY["python3 hello.py"]
    Q1 -->|"Node.js only"| JS["node hello.js"]
    Q1 -->|"JDK 11 or later"| JDK{"Choice of command"}
    Q1 -->|"None of the three"| NONE["Unresolved: install a runtime<br/>shell reports command not found, exit 127"]
    JDK -->|"preferred, no file change"| SRC["java hello.java<br/>compiles in memory, no class file"]
    JDK -->|"conventional build required"| RENAME{"Willing to rename the file to Hello.java?"}
    RENAME -->|"Yes"| JAVAC["javac Hello.java then java Hello<br/>writes Hello.class"]
    RENAME -->|"No"| FAIL["javac hello.java is rejected under JLS 7.6<br/>error: class Hello is public, should be declared in a file named Hello.java"]
    PY --> OUT["stdout: 14 bytes, exit status 0"]
    JS --> OUT
    SRC --> OUT
    JAVAC --> OUT
```

Two branches are dead ends by construction and are drawn that way deliberately: the unresolved-runtime branch terminates at a shell diagnostic, and the unwanted-rename branch terminates at a javac rejection. Section 1.3.1 describes the Java path as `javac hello.java` followed by `java Hello`, which corresponds to the rename branch after the rename rather than to the command sequence as written; the conflict is recorded in Section 5.1.4 and again in Section 5.4.3.

### 5.3.7 Architecture Decision Records

The records below capture the decisions already described, in the form an ADR would have taken had one been written. Each cites the evidence that establishes the decision as realized rather than intended; none has a status of "proposed", because every one is embodied in commit `58d45eb`.

| ID | Decision | Rationale | Consequences |
|---|---|---|---|
| ADR-01 | One language per artifact, no shared code | Each artifact exists to prove one toolchain works unaided; a shared layer would weaken the proof | Six copies of the literal text (three statements, three comments) must stay in step; no cross-language reuse is possible |
| ADR-02 | Runtime-provided APIs only; no dependency manifest | Two runtimes execute source directly and the third compiles it in memory, so nothing needs resolving or installing | No version pinning or reproducible build; compatibility floor exists only as documented prose (JDK 11+ for `hello.java`) |
| ADR-03 | Constant literal output rather than computed output | A fixed payload makes a run a clean pass/fail signal and keeps output byte-identical across languages | Nothing can be parameterised: no argument, environment variable or input changes the result, and drift is silent |
| ADR-04 | Process invocation with stream result as the only interface | No server, no request model and no persisted data exist, so streams and exit status are the whole contract | No correlation, framing, acknowledgement or retry; consumers must supply their own timeout and their own drift check |
| ADR-05 | No persistence, caching, auth or telemetry | The program holds no state and protects no asset, so each mechanism would add configuration without a benefit | Nothing to provision, migrate or audit; equally, nothing to observe, and no way to detect a wrong-but-successful run |
| ADR-06 | Keep `hello.java` with a public type named `Hello` | The file is the artifact as committed, and the source-launcher path accepts it unchanged | Requires JDK 11+; `javac hello.java` is rejected under the JLS §7.6 rule, which contradicts Section 1.3.1's command sequence |

ADR-06 is the one record with an operational cost that surfaces as friction rather than as a defect, and it is the only decision in the set that a maintainer would plausibly revisit first — renaming the file to `Hello.java` would make the conventional build path work at the cost of changing a file name that Section 2.1.3 and Section 4.7 treat as part of the documented contract.


## 5.4 Cross-Cutting Concerns

The six concerns below are documented in the state they exist, which for five of them is absence. Where a concern has no implementation, the sub-section states what signal does exist, what an operator can conclude from it, and what would have to be added to close the gap. Section 4.7 already documents the failure taxonomy in detail; the treatment here is architectural — which signals cross the boundary and which do not.

### 5.4.1 Monitoring and Observability

**Current state.** The system exposes exactly three observables per run: the 14 bytes on stdout, the exit status, and stderr content on failure. There is no metrics endpoint, no health check, no readiness probe, no trace export, no event stream and no dashboard definition — and no manifest that could declare one. The keyword sweep found no metrics, tracing or telemetry library reference anywhere in the checkout.

| Observable | What it establishes | What it cannot establish |
|---|---|---|
| stdout content | That the runtime started and executed the statement, if the bytes equal `Hello, World!` | Whether the write completed to the consumer's satisfaction, or that the runtime is the one expected |
| Exit status | That the process terminated normally (0) or did not (non-zero, 127 for a missing executable) | Which component failed, since every failure collapses to one number plus stderr text |
| stderr content | The shell's or runtime's diagnosis, machine-readable only by scraping English/localized text | Anything about a run that failed silently, such as output drift with status 0 |
| Absence of output and of exit | That the write is blocked on a consumer that stopped draining | How long it has been blocked; no timestamp or counter exists |

**Architectural consequence.** Observability here is entirely the caller's responsibility: a wrapper must capture stdout, compare it with the expected line, and record the exit status if it wants a usable signal. Nothing in the system distinguishes one run from another, so a monitoring layer must add its own run identifier and timestamp at the point of invocation. Because runs are one-shot and stateless, the useful metric is not a latency percentile but a pass rate over a batch — how many of N invocations produced exactly 14 bytes and exited 0.

### 5.4.2 Logging and Tracing

**Current state.** No logging framework is used, and the single occurrence of the token `log` in the repository is `console.log` at `hello.js:2`, which writes the program's payload to stdout rather than emitting a log record. There is no log level, no logger name, no timestamp, no structured field, no log destination other than the console, and no log file. Nothing writes to stderr on success; both runnable artifacts produced zero stderr bytes.

Tracing is equally absent: no trace context, span, correlation identifier, request identifier or propagation header exists, and there is no distributed interaction to trace, since no component calls another. The only ordering signal available to a consumer is arrival order of lines on the stream, which is why a consumer supervising concurrent runs cannot attribute a line to a run.

**What would have to change.** Adding observability to this architecture is not a configuration change but a code change in three languages: a log helper (or the runtime's own logger) per artifact, a decision about whether the greeting and the diagnostic share fd 1, and a caller-side collector. Given the artifacts' stated purpose, the cheaper route is to keep the payload clean and let the caller's harness own logging and correlation entirely.

### 5.4.3 Error Handling Patterns

**Current state.** No artifact contains an error handling construct: zero matches for `try`, `catch`, `except`, `throw` or `finally`, and no conditional that could branch on an error. Every failure is therefore detected and reported by the runtime or the shell, and handled by the human or harness outside the process. The pattern is *fail fast, report on stderr, exit non-zero* — and it is the runtime's pattern, not the code's.

| Failure class | Detected by | Reported on | Recovery |
|---|---|---|---|
| Runtime not installed or not on `PATH` | The shell, before execution | stderr (`command not found`), exit status 127 | Install the runtime or correct `PATH`; no in-code path exists |
| Source rejected (parse or compile) | The runtime, before the entry point runs | stderr diagnostics, non-zero exit, empty stdout | Restore the file from git; for Java, confirm the launcher path rather than `javac` |
| Invalid Java invocation (`javac hello.java`) | javac, enforcing the JLS §7.6 file-name rule | stderr `class Hello is public, should be declared in a file named Hello.java`, exit status 1 | Use `java hello.java` under JDK 11+, or rename the file to `Hello.java` |
| Output drift (wrong bytes) | Nobody in the system; only a consumer comparing bytes | Nowhere — the run may exit 0 | Compare the statement with the comment above it, inspect `git diff`, compare against MD5 `bea8252ff4e80f41719ea13cdf007273` |
| Blocked write | Nobody; the process simply stops progressing | Nowhere; no output and no exit status | Drain or close the pipe from the consuming side |
| Abnormal termination after start-up | The runtime | stderr, non-zero exit | Re-run after resolving the host condition; the source itself cannot cause this |

```mermaid
flowchart TD
    INVOKE["Caller starts the runtime with the source path"] --> RESOLVED{"Runtime executable found on PATH?"}
    RESOLVED -->|"No"| NOTFOUND["Shell writes command not found<br/>stdout empty, exit 127"]
    RESOLVED -->|"Yes"| ACCEPT{"Runtime accepts the source?"}
    ACCEPT -->|"No, script parse error"| SYNTAX["Runtime traceback on stderr<br/>stdout empty, non-zero exit"]
    ACCEPT -->|"No, Java compile error"| COMPILE["Compiler diagnostics on stderr<br/>main never entered, non-zero exit"]
    ACCEPT -->|"Yes"| RUN["Entry point or top-level statement executes"]
    RUN --> WRITE{"Consumer draining fd 1?"}
    WRITE -->|"No"| BLOCKED["Process blocks with no timeout<br/>no exit status, no diagnostic"]
    WRITE -->|"Yes"| EMIT["14 bytes written, exit status 0"]
    EMIT --> DRIFT{"Consumer compares bytes with the expected line?"}
    DRIFT -->|"Matches"| PASS["Run is a pass"]
    DRIFT -->|"Differs, despite status 0"| SILENT["Output drift: no system signal reports it"]

    NOTFOUND --> OUTER["Caller is the only handler<br/>no retry, fallback or alert exists in code"]
    SYNTAX --> OUTER
    COMPILE --> OUTER
    BLOCKED --> OUTER
    SILENT --> OUTER
    PASS --> DONE["Run complete"]
```

**Patterns deliberately absent.** No retry (every run is a pure function of the committed file and the installed runtime, so repeating it reproduces the outcome), no circuit breaker, no fallback path, no degraded mode and no compensating action. There is nothing to compensate: no state is written, so a failed run leaves the system exactly as it found it. Section 4.7 records the same taxonomy from the operational angle, and a caller that needs bounded retries or fallbacks must implement them outside the process.

### 5.4.4 Authentication and Authorization

**Current state.** Neither exists, and neither has a subject. There is no user model, no login, no session, no token, no role, no permission check and no identity provider reference; `auth` and `token` match nothing in any file. Any local user who can execute the runtime can run the artifacts, and the process inherits exactly that user's OS privileges — read access to the source file and write access to the inherited stdout.

| Concern | Implementation | Basis |
|---|---|---|
| Caller authentication | None | The only caller is a local process or user; there is no remote peer, port or transport to authenticate |
| Authorization of operations | None | The only operation is a constant write to a stream the invoker already holds open |
| Credential or key storage | None | No secret, certificate or key material appears in the checkout |
| Privilege boundary | The operating system's | The process runs as its invoker, with no elevation, setuid bit or privileged capability requested |

Two consequences follow for anyone embedding the artifacts. First, running them adds no security surface to a pipeline but inherits whatever surface the surrounding script has — output piped into a privileged shell is a caller-side risk. Second, because there is no identity, there is no audit trail of who ran what: the only record is whatever the caller's own harness captured.

### 5.4.5 Performance Requirements and Service Levels

**Current state.** No performance requirement, throughput target, latency budget, timeout or service-level objective is declared anywhere in the repository, and no code sets a timeout, reads a clock or waits on a condition. The figures below are measurements of the committed artifacts, not commitments.

| Artifact | Invocation | Observed cost per run | Basis |
|---|---|---|---|
| `hello.py` | `python3 hello.py` | ~11 ms (10 runs in 114 ms; 20-run batches of 217–233 ms) | CPython 3.12.3 in this environment; start-up dominated |
| `hello.js` | `node hello.js` | ~22 ms (10 runs in 217 ms; 20-run batches of 414–427 ms) | Node.js v22.23.5 in this environment; start-up dominated |
| `hello.java` | `java hello.java` | Not measurable here — no JDK installed; structurally JVM start-up plus in-memory compilation, paid in full per run | JEP 330 source-file mode documentation |

**Architectural reading of those numbers.** The variable component of cost is runtime boot, not program logic: the program itself is one formatted write of 14 bytes and is effectively unmeasurable. Sequential throughput is therefore about 90 runs per second for the Python artifact and about 45 for the Node.js artifact in this environment, and a batch of N runs costs N full start-ups because no warm path exists (Section 5.3.4). No SLA written against these artifacts would describe the code — it would describe the host's CPU, disk and runtime version. Where a deadline matters, the caller must impose it with a shell `timeout`, a CI job limit or a supervisor, since a blocked write has no internal bound.

### 5.4.6 Disaster Recovery

**Current state.** There is no disaster recovery plan, no backup, no replica, no failover and no runbook in the repository. There is also nothing to lose: the system holds no persistent state, so its recovery point objective is not applicable and its recovery time objective is the time needed to obtain the three source files and a runtime.

| Asset | Recovery source | Procedure | Residual risk |
|---|---|---|---|
| The three source files | The git remote `origin`; all three are tracked and the working tree is clean at commit `58d45eb` | Clone the repository or restore the working tree from git | Loss of the remote without a local copy; untracked artefacts (`__pycache__/`, `Hello.class`) would need regeneration, and neither is required to run the set |
| Toolchain | The host's package manager or vendor distribution | Install a JDK 11+ or any Node.js or CPython 3 runtime | The repository pins no version, so a recovery may install a different release line than the one previously used |
| Output contract | The comment line in each file | Compare a run's stdout with the adjacent comment | The contract lives only in the source; a corrupted comment would mislead rather than detect |
| Runtime state | Nothing to recover | None | No state exists, so no consistency check, journal replay or reconciliation is needed after an outage |

**What recovery implies architecturally.** Because each run is independent and stateless, the blast radius of any failure is one invocation, and re-running is both safe and idempotent — a property the artifacts get for free and that most production systems must engineer. The genuine single point of dependency is the environment: three unrelated runtime prerequisites, each maintained outside the repository and none pinned. An operator recovering the system should record which release lines were in use, since the repository itself will not.


## 5.5 References

- `hello.java` — the Java artifact (C-01): `public class Hello` in the default package, `public static void main(String[] args)` at line 3, `System.out.println("Hello, World!")` at line 4, Javadoc contract at line 2; 6 lines, 173 bytes. Establishes the JVM entry-point convention and the file-name/class-name mismatch behind ADR-06.
- `hello.js` — the Node.js artifact (C-02): JSDoc contract at line 1, single top-level `console.log("Hello, World!")` at line 2; 2 lines, 80 bytes. Establishes top-level script execution, the absent exports, and the `console.log` occurrence found by the keyword sweep.
- `hello.py` — the CPython artifact (C-03): `#` contract comment at line 1, module-level `print("Hello, World!")` at line 2; 2 lines, 68 bytes. Establishes module-level execution and the absence of any `main` guard.
- Repository root (`""`) — the complete contents of the checkout: exactly these three files, no sub-folders, no manifest, no test, no CI configuration, no `.gitignore`, no README and no `.blitzyignore`. Establishes every absence this section reports.
- [web] OpenJDK, *JEP 330: Launch Single-File Source-Code Programs* — the launcher does not enforce the JLS §7.6 file-name restriction, compiles into memory, runs the first top-level class, and writes diagnostics to stderr with a non-zero exit on compile failure.
- [web] Oracle, *The java Command* (Java SE 11 and Java SE 25 man pages) — source-file mode semantics, in-memory compilation, and non-zero exit on compilation errors.
- [web] Oracle, *The Java Language Specification, Java SE 25*, §7.6 Top Level Type Declarations — the file-name restriction as an optional host-system rule that javac elects to enforce.
- [web] Oracle, *The javac Command* (Java SE 25) — class files are written only to the specified output directory, which here is memory.
- [web] OpenJDK, *JDK 25* and *JDK 26* project pages, and the Oracle JDK release timeline — JDK 25 LTS general availability 16 September 2025; JDK 26 general availability 17 March 2026 (non-LTS).
- [web] Node.js, release notes *v24.11.0 (LTS)* (28 October 2025) and *v26.13.0 (LTS)* (28 October 2026), with the Node.js release status table — the LTS lines current at the time of writing; none is pinned by the repository.
- [web] Python Software Foundation, *Python 3.14.0* and *3.15.0* release pages and the downloads index — CPython 3.14.0 released 7 October 2025; 3.15 the current stable line, newest patch 3.15.3 on 8 December 2026.
- Internal cross-references relied on and kept consistent: Section 1.2.2 (component table and component diagram), Section 1.3.1 (Workflow A, whose Java command sequence conflicts with the source-launcher requirement recorded in Sections 5.1.4, 5.2.2 and 5.3.6), Section 2.1 (features F-001 to F-005 and requirement identifiers), Section 3.1 (language inventory and the JDK 11 floor), Section 4.7 (failure taxonomy) and Section 4.8 (measured timings).


# 6. SYSTEM COMPONENTS DESIGN

## 6.1 Core Services Architecture

### 6.1.1 Applicability Determination

**Core Services Architecture is not applicable for this system.**

The repository holds three single-file programs at its root — `hello.java` (6 lines, 173 bytes), `hello.js` (2 lines, 80 bytes) and `hello.py` (2 lines, 68 bytes), 321 bytes over 10 lines in total. Each is a complete one-shot process: it is started, writes the constant line `Hello, World!` to standard output, and exits 0. Nothing in the checkout outlives a single run. There is no daemon, no listening socket, no service identity, no shared library, no build file, no configuration file, no deployment descriptor and no data store; `git ls-files` returns exactly those three paths and `find` finds no other file outside `.git`. Section 5.1.1 characterises the same code as a shared-nothing, single-file, one-shot process architecture, and Section 3.6.2 records that containerization, orchestration and CI are all absent — every basis being a missing file rather than a recorded deferral.

A core services architecture presupposes a set of deployable, addressable units that cooperate. Table 6.1 tests each prerequisite against the checkout.

| Prerequisite for a core services architecture | Present | Evidence in the repository |
|---|---|---|
| A long-lived deployable unit (service process, container, or daemon) | No | All three artifacts terminate after one write: `hello.java:4`, `hello.js:2`, `hello.py:2`. No loop, scheduler or event wait exists in any file |
| A network identity — endpoint, port, or listening socket | No | Full-text sweep for `socket`, `listen`, `port`, `http`, `grpc`, `dns` returns zero matches outside `.git` |
| A service registry, discovery record, or name that resolves to an instance | No | No artifact has a name, address or registration; the only identifier is a filesystem path supplied on the command line |
| An inter-process call protocol or message format | No | No file imports, requires, spawns or serialises anything; no artifact references another |
| Shared or persistent state | No | Every run is process-local and leaves the working tree unchanged (`git status --porcelain` empty after repeated runs) |
| A health, readiness or liveness contract | No | No endpoint or probe; the only success signal is exit status 0 |
| An orchestrator, scheduler, autoscaler, or platform descriptor | No | No `Dockerfile`, compose file, Kubernetes manifest, Helm chart, Terraform file or CI workflow (Section 3.6.2) |
| Telemetry — metrics, traces, structured logs | No | No logging, metrics or tracing library is referenced; notification is limited to stderr and the exit status (Section 4.7.2) |

Because every prerequisite is absent, the constructs the rest of this section would ordinarily describe — service boundaries, discovery, load balancing, circuit breakers, auto-scaling rules, failover configurations — have no implementation in this codebase to document. Fabricating such a description would misrepresent the system. Each area is therefore answered below in the only form the evidence supports: the architectural fact that stands in its place, and the obligation that fact transfers to whoever integrates the artifacts. Table 6.2 maps that treatment.

| Requested area | Finding in this repository | Mechanism that substitutes for it | Documented in |
|---|---|---|---|
| Service components and boundaries | No service tier; the process is the only boundary | Three peer one-shot artifacts plus four host runtime components (Section 5.1.2) | 6.1.2.1 |
| Inter-service communication | No artifact-to-artifact channel of any kind | Caller-to-process invocation and a single output stream | 6.1.2.2 |
| Service discovery | No registry; nothing to discover | Operating-system path resolution: an executable on `PATH` plus a source-file path | 6.1.2.3 |
| Load balancing | No balancer, queue or pool | The caller's own process spawner | 6.1.2.4 |
| Circuit breaker | No breaker, and no half-open state to recover into | Caller-side suppression keyed on exit status | 6.1.2.5 |
| Retry and fallback | None in code; repetition reproduces the same result | Artifact substitution chosen before the run | 6.1.2.6 |
| Scaling and auto-scaling | No autoscaler and no metric to trigger one | Horizontal process replication driven by the host | 6.1.3 |
| Resilience, DR, redundancy, failover | Only the isolation of a fresh process per run | Git restore from `origin`, plus artifact substitution | 6.1.4 |

Two conclusions for the reader. First, the absence is proportionate to the artifacts' purpose, not a defect: each file exists to prove that one toolchain starts and writes to standard output (Section 5.1.1), and a service layer would obscure exactly that proof. Second, the absence is not free — the coordination that a services tier normally provides is pushed entirely onto the caller, who must supply process supervision, throughput control, failure detection and output verification. Sections 6.1.3.5 and 6.1.4.5 state those obligations concretely, because they are the part of a services architecture this system genuinely requires of anyone deploying it.

The findings in this section rest on three forms of evidence: a read of all 10 lines of committed source, a case-insensitive full-text sweep of every file outside `.git` for 40 candidate service and network terms (zero matches, with a positive control confirming the sweep detects text that is present), and executed runs of the two artifacts whose runtimes are installed on this host — `python3` 3.12.3 and `node` v22.23.5. The Java artifact's runtime behaviour is stated from its source and from the documented JDK 11+ source-file launcher, because no JDK is installed here.


### 6.1.2 Service Components

There is no service tier. What exists is three peer artifacts whose boundaries are process boundaries, instantiated per run by a caller, with no channel of any kind between them. Diagram 6.1-1 shows that structure and, with equal weight, the edges an enterprise service diagram would draw and this system does not have.

**Diagram 6.1-1 — Service interaction map: caller, one-shot artifacts, runtimes, and the absent inter-service channels.**

```mermaid
flowchart LR
    subgraph CallerTier["Caller tier — outside the repository"]
        SPAWN["Process spawner<br/>shell, CI job step, supervisor"]
        CONSUME["Stream consumer<br/>plus exit-status reader"]
    end
    subgraph ArtifactTier["Artifact tier — repository root, one-shot processes"]
        JA["hello.java<br/>173 bytes, public class Hello"]
        JS["hello.js<br/>80 bytes, two lines"]
        PY["hello.py<br/>68 bytes, two lines"]
    end
    subgraph RuntimeTier["Runtime tier — host-installed, one per process"]
        RJ["JDK 11+ source launcher<br/>compile in memory, invoke main"]
        RN["Node.js runtime<br/>parse, evaluate top level"]
        RP["CPython 3 interpreter<br/>compile to bytecode, execute"]
    end
    subgraph ObservableSurface["Observable surface"]
        OUT["stdout: 14 bytes ASCII<br/>then end of stream"]
        ERR["stderr: empty on success"]
        STAT["exit status: 0, 120, 127, or non-zero"]
    end
    SPAWN -->|"argv: runtime plus source path"| JA
    SPAWN -->|"argv: runtime plus source path"| JS
    SPAWN -->|"argv: runtime plus source path"| PY
    JA --> RJ
    JS --> RN
    PY --> RP
    RJ --> OUT
    RN --> OUT
    RP --> OUT
    RJ --> ERR
    RN --> ERR
    RP --> ERR
    RJ --> STAT
    RN --> STAT
    RP --> STAT
    OUT --> CONSUME
    ERR --> CONSUME
    STAT --> CONSUME
    JA -.->|"no protocol, no call"| JS
    JS -.->|"no protocol, no call"| PY
    PY -.->|"no protocol, no call"| JA
    ABSENT["Absent by construction:<br/>registry, load balancer, broker,<br/>health endpoint, telemetry exporter"]
    SPAWN -.->|"no discovery to consult"| ABSENT
```

The dotted edges are the diagram's point: three artifacts that never call one another, and a spawner with no discovery service to consult. Every remaining edge is supplied by the operating system — an inherited file descriptor and a wait status — which is why the entire communication surface of the system fits in Section 6.1.2.2.

#### 6.1.2.1 Service Boundaries and Responsibilities

The unit of deployment, the unit of failure and the unit of service boundary are the same object: one short-lived operating-system process per run. Table 6.3 records the three boundary units and the property that keeps them from being services.

| Boundary unit | Responsibility | Lifetime and state | Presented as a service |
|---|---|---|---|
| `hello.java` process | Enter `Hello.main` and call `System.out.println` once (`hello.java:3-4`) | One process; no state before or after the write | No — no name, endpoint, version or lifecycle API |
| `hello.js` process | Evaluate one top-level `console.log` statement (`hello.js:2`) | One process; no state | No — same absences |
| `hello.py` process | Execute one module-level `print` call (`hello.py:2`) | One process; no state | No — same absences |
| Caller's supervisor | Spawn the runtime, drain stdout, interpret the exit status | Caller-owned; the repository holds no code for it | Not part of the system |

The three artifacts are behaviourally interchangeable and structurally unrelated: each produces the same 14 bytes, digest `bea8252ff4e80f41719ea13cdf007273`, and exits 0, yet none imports, requires or references another. Their responsibilities are identical in substance — one formatted write of a constant — and differ only in the entry-point convention their runtime imposes (Section 5.2.1). No component aggregates them: there is no façade, dispatcher or "greeting service" object, and no code path selects between them, because selection is the caller's decision at the command line.

Four properties that a service boundary normally confers are absent in all three cases, and each absence shapes the rest of this section. There is no *stable address*: the artifact is found by filesystem path, so its identity is the path the caller types. There is no *versioned interface*: the version of the behaviour is the git commit, and the repository carries no tags. There is no *concurrency inside the process*: a run serves exactly one logical request and no multiplexing, thread pool or request queue exists (no `thread`, `async` or `await` token appears in any file). There is no *lifecycle*: nothing can start, pause, drain or stop an artifact, and no health or readiness endpoint reports its state.

#### 6.1.2.2 Inter-Service Communication Patterns

No inter-service communication exists. The system's complete communication surface is the boundary between the caller and a single process, and Table 6.4 enumerates it exhaustively.

| Channel | Direction | Payload | Contract observed |
|---|---|---|---|
| Command line (argv) | Inbound | Runtime executable name plus one source-file path | Path must exist and be readable; `args` is declared in the Java signature but never read, and the other two files parse nothing |
| Standard output (fd 1) | Outbound | 14 ASCII bytes `Hello, World!` plus one line terminator | Exactly one line, then end of stream at exit; digest `bea8252ff4e80f41719ea13cdf007273` for both runnable artifacts |
| Standard error (fd 2) | Outbound | Runtime or shell diagnostics | Empty on success; populated for a missing runtime and for a rejected source |
| Process exit status | Outbound | 0 success; 120 on an unwritable stdout from CPython; 127 from the shell when the runtime is absent; non-zero on rejection | Process-level only; no structured error code, message or correlation identifier |

Mapped against the integration patterns a services architecture normally selects from, four of the five are absent and the fifth is present in its weakest form.

| Pattern | Present | Substitute in this repository |
|---|---|---|
| Synchronous request/response over a network (REST, gRPC) | No | None — no client, listener or serialiser exists in any file |
| Asynchronous messaging (queue, broker, event bus) | No | None — no producer, consumer or topic name anywhere |
| Publish/subscribe events | No | None — a run emits bytes to a stream, not an event with a type or key |
| Shared-datastore integration | No | None — no database, cache or shared file is read or written |
| Shared stream (inherited file descriptor) | Yes | stdout plus the exit status: the only inter-process channel, mediated by the OS |

The single pattern in use is *synchronous process invocation with a stream result*: a parent spawns a runtime, the child writes to an inherited descriptor, and the parent learns the outcome from the wait status. Three consequences follow for any composition built on it. Ordering information is limited to arrival order at the consumer, because neither the payload nor the streams carry a timestamp, run identifier or correlation identifier, so concurrent runs are indistinguishable in the stream. There is no back-pressure protocol: a consumer cannot signal the producer to slow down. There is no negotiation: no handshake, capability exchange or content type precedes the bytes, and the payload carries no framing or encoding marker.

#### 6.1.2.3 Service Discovery Mechanisms

No discovery mechanism exists — no registry, no DNS name, no service directory, no heartbeat and no TTL. The functions that discovery would perform are carried out by the operating system at start-up, and Table 6.6 records each with the failure signal it produces.

| Discovery function | Actual mechanism | Failure signal observed |
|---|---|---|
| Locating the runtime | `PATH` search performed by the shell or the parent process | Exit 127 with `command not found` on stderr, stdout empty (verified) |
| Locating the program | A literal filesystem path in argv, resolved against the caller's working directory | Runtime diagnostic on stderr, non-zero exit, stdout empty |
| Selecting an instance | The caller's choice among the three artifacts by filename | None — the three are interchangeable in observable output, so a wrong choice is undetectable from the result |
| Learning instance health or capacity | Nothing exists | No signal; the only health information is the exit status of a run that has already finished |
| Reading instance version or metadata | The git commit hash of the checkout; no tags and no release exist | A consumer must pin a commit hash, since there is no version identifier to request |

Discovery is therefore a static decision made at the call site before the process starts, not a runtime resolution. Nothing registers an instance, nothing deregisters it, and no client caches a resolution result, because there is nothing to resolve: the artifact either is at the path the caller names or is not. Section 3.6.3 records the corresponding invocation contract per artifact, and Section 5.1.4 records the same finding from the external-integration angle.

#### 6.1.2.4 Load Balancing Strategy

No balancer, queue, connection pool or admission controller exists inside the system; all three artifacts hold no state, so there is nothing to route around and no session to keep sticky. What a caller can do instead is choose a distribution model, and Table 6.7 measures the three available.

| Distribution model | Mechanism | Measured cost on this host | Fits |
|---|---|---|---|
| Sequential invocation | One process per greeting, run in order | `python3` 11.8 ms per run (20 runs, 235 ms); `node` 22.0 ms per run (20 runs, 441 ms) | Low volume, ordered or human-read output |
| Parallel process spawn | N processes concurrently, one greeting each | 20 `python3` runs in 17 ms wall / 242 ms CPU; 20 `node` runs in 30 ms wall / 478 ms CPU | Bursts, unordered output, throughput above latency |
| In-process reuse | Load the source once in a long-lived runtime and write repeatedly | 1,000 `console.log` calls in one Node.js process: 27.8 ms total, about 0.03 ms per line | Sustained volume, where start-up must be amortised |

Two properties of these numbers determine the strategy. Start-up dominates: the program's own work is one formatted write, so a per-run model spends effectively all of its cost before the first byte, and parallelism merely overlaps start-ups across CPUs rather than removing their cost. And repetition inside one process is not repeatable by loading the module twice — `require('./hello.js')` and `import hello` each execute the top-level write once per process and return a cache hit on the second call (verified: one line printed, not two). A caller that wants N greetings from a reused runtime must therefore express the repetition itself, as the 1,000-write measurement does, rather than re-loading the artifact.

No balancing decision is required among the three artifacts either: they produce identical bytes and identical status, so a spread across them would distribute the *toolchain being exercised*, not the load.

#### 6.1.2.5 Circuit Breaker Patterns

No circuit breaker exists, and the failure model is such that one could not function. Table 6.8 tests each element of the pattern.

| Breaker element | What it requires | Presence here |
|---|---|---|
| Failure counter | State shared across successive calls | None — every run is a fresh process that exits, so no counter can survive a failure |
| Open state | A component that outlives individual calls and refuses traffic | None — no supervisor, proxy or client object exists |
| Half-open probe | A scheduled trial request with a recovery criterion | None — no scheduler, timer or probe exists in any file |
| Trip and recovery signals | Metrics, health checks or error classification | Exit status and stderr text only (Section 4.7.2) |

The pattern exists to stop traffic to a dependency that may recover, buying time while it does. The dependencies here are the host runtime and the committed source file, both fixed for the life of a checkout, and failure is deterministic: an unresolved runtime fails identically on every attempt, and a rejected source is fixed bytes rejected the same way (Section 4.7.3). A breaker would therefore either stay open indefinitely or reopen on the first probe and fail again, adding bookkeeping without changing any outcome.

The only useful protection is a caller-side guard that maps exit status 127 to "runtime absent" and any other non-zero status to "source rejected or write failed", then stops attempting until a human intervenes. Its entire benefit is saving runtime start-up cost, and it must live in the caller because the repository contains no code that runs before the artifact.

#### 6.1.2.6 Retry and Fallback Mechanisms

No retry loop, backoff, jitter, idempotency key or fallback path exists in any of the three files. Table 6.9 pairs each failure class with what code offers and what a caller can still do.

| Failure class | In-code retry | In-code fallback | Caller-level option |
|---|---|---|---|
| Runtime absent (exit 127) | None | None | Install the runtime or correct `PATH`, then re-run |
| Source rejected (parse or compile error) | None | None | Restore the file from git, which is the only recovery Section 4.7.5 records for this class |
| Output drift — wrong bytes, possibly exit 0 | None | None | Compare the line against digest `bea8252ff4e80f41719ea13cdf007273` |
| Unwritable stdout | None | None | Fail on exit 120 from CPython; for Node.js, detect the lost write externally, since a full device still exits 0 (measured) |
| Abnormal termination after start-up | None | None | Re-invoke and inspect stderr, a fresh decision rather than a policy |

Retry cannot help the deterministic classes, which is the same conclusion Section 4.7.3 reaches from the artifacts' repeatability: five consecutive `hello.py` runs produced byte-identical output, so repeating a failure reproduces it exactly. The only mechanism resembling a fallback is artifact substitution, and it operates at the operator's discretion before a run: use `hello.py` or `hello.js` when a working toolchain only needs to be demonstrated, or switch from `javac hello.java` to `java hello.java` when the Java artifact must run unmodified (Section 4.7.4). Substitution preserves the observable contract — 14 bytes and status 0 — but not the toolchain proof, since only the artifact actually run says anything about its own runtime.


### 6.1.3 Scalability Design

The system has no scaling machinery — no autoscaler, no scheduler, no pool, no queue, no metric that could drive one. It nevertheless scales, because a stateless one-shot process needs no coordination to be replicated: the caller decides how many processes to start, and the host decides how many it can run. Diagram 6.1-2 places that single mechanism against the control plane a services architecture would supply.

**Diagram 6.1-2 — Scalability architecture: caller-driven replication and the absent control plane.**

```mermaid
flowchart TD
    NEED["Caller needs N greetings"] --> ADMIT{"Admission model<br/>chosen by the caller"}
    ADMIT -->|"one at a time"| SEQ["Sequential invocation<br/>11.8 ms per python3 run"]
    ADMIT -->|"many at once"| PAR["Parallel spawn<br/>17 ms wall for 20 python3 runs"]
    ADMIT -->|"amortise start-up"| REUSE["In-process reuse<br/>about 0.03 ms per written line"]
    subgraph ReplicationModel["Horizontal replication — instances share nothing"]
        SRC["One committed artifact file<br/>identical bytes for every instance"]
        P1["instance process 1"]
        P2["instance process 2"]
        PN["instance process N"]
        SRC --> P1
        SRC --> P2
        SRC --> PN
    end
    SEQ --> P1
    PAR --> P2
    PAR --> PN
    REUSE --> SRC
    P1 --> O1["stdout stream 1"]
    P2 --> O2["stdout stream 2"]
    PN --> ON["stdout stream N"]
    O1 --> MERGE["Consumer sees arrival order only<br/>no correlation identifier"]
    O2 --> MERGE
    ON --> MERGE
    subgraph AbsentControlPlane["Absent control plane"]
        NOAUTO["No autoscaler and no<br/>CPU, queue-depth or latency trigger"]
        NOQUEUE["No queue, warm pool<br/>or connection reuse"]
        NOMETRIC["No metrics, so no<br/>scaling signal of any kind"]
    end
    PAR -.->|"host scheduler only"| NOAUTO
    P1 -.->|"nothing pooled"| NOQUEUE
    MERGE -.->|"nothing measured"| NOMETRIC
```

The important asymmetry in the diagram is that replication is available while its control is not. Every instance is byte-identical to every other because each reads the same committed file, so no instance needs to learn state from another; but nothing measures load, decides to add an instance, or retires one.

#### 6.1.3.1 Horizontal and Vertical Scaling Approach

Horizontal scaling is the only dimension with meaning, and it costs nothing to enable. Vertical scaling has no subject: a run's own work is one formatted write of 14 bytes, so giving the process more CPU or memory cannot shorten anything except the host's scheduling latency. Table 6.10 states both, with measured evidence.

| Scaling dimension | Approach available | Measured evidence | Limit |
|---|---|---|---|
| Horizontal — process replication | Start more processes; each is independent and shares nothing | 20 concurrent `python3` runs finished in 17 ms wall (242 ms CPU); 20 concurrent `node` runs in 30 ms wall (478 ms CPU) | Available cores and memory; no in-system limit, because no queue, lock or shared resource exists |
| Vertical — larger instance | Nothing to scale inside the process | Per-run CPU cost is start-up: 11.8 ms `python3`, 22.3 ms `node` | Bounded by runtime start-up, not by allocated resources |
| Concurrency inside one process | None | No `thread`, `async`, `await`, fork or worker call in any file | One logical request per process; parallel work requires more processes |
| Data-tier scaling | Not applicable | No database, cache or shared store exists | — |

The parallel measurements also show the practical ceiling of the naive model: 20 processes ran concurrently on an 80-core host without contention, and the wall time collapsed from 235 ms sequential to 17 ms concurrent for `python3`. The cost did not disappear — total CPU rose from 235 ms to 242 ms — it merely overlapped. Consequently, horizontal scaling here buys latency and throughput per unit of wall time, never a reduction in per-run work, and any capacity model must be built on CPU cost per run rather than on a hope that concurrency will make start-up cheaper.

#### 6.1.3.2 Auto-Scaling Triggers and Rules

No auto-scaling exists at any layer, and no signal an autoscaler consumes is produced. Table 6.11 records each candidate trigger and why it has no subject.

| Candidate trigger | Present | Basis |
|---|---|---|
| CPU utilisation threshold | No | No metric is emitted by any artifact, and no collector exists to receive one |
| Queue depth or backlog | No | No queue exists; outstanding work is whatever the caller has not yet spawned |
| Request latency percentile | No | No requests and no server; measurement stops at process wall time (Section 4.8) |
| Schedule or cron rule | No | No timer, scheduler or cron entry in any file |
| Platform autoscaler (HPA, ASG, Cloud Run) | No | No container image, manifest or cloud descriptor exists (Section 3.6.2) |

Auto-scaling is therefore replaced by an admission decision inside the caller, and the only reusable rules are the caller's own. A caller that wants a fixed concurrency ceiling expresses it in its shell or CI job — for example a `seq 20 | xargs -n1 -P8` loop over `python3 hello.py` — and a CI matrix or job runner does the same at a higher level. Those are host constructs: nothing in the repository selects a replica count, observes load, or reacts to it.

#### 6.1.3.3 Resource Allocation Strategy

No allocation is declared, requested or bounded anywhere in the repository. Table 6.12 states what governs each resource in the absence of a declaration.

| Resource | Allocation declared | What governs it instead |
|---|---|---|
| CPU | None — no thread pool, priority or affinity setting | The host scheduler, one thread of execution per run |
| Memory | None — no heap, stack or JVM flag in the commands, since no launch wrapper exists | The runtime's own defaults; the Java source launcher compiles in memory, so the class occupies heap for the run's duration |
| File descriptors | None declared | Three inherited streams (stdin, stderr, stdout) opened by the runtime and closed at exit |
| Disk | None declared | Unused by a run: no file is read at run time and none is written (`git status` clean after repeated runs) |
| Concurrency ceiling | None declared | The number of simultaneously started processes, decided entirely by the caller |

Two properties make this adequate despite the absence. A run cannot leak: every resource it holds is released when the process exits, so there is no pool to drain, connection to recycle or cache to invalidate, and a long-lived caller accumulates nothing from completed runs. And a run cannot starve: it requests no lock, no quota and no shared handle, so any number of concurrent runs contend only for CPU and memory in the host's own scheduler. The one unbounded resource holding in the system is the buffered write to fd 1, which self-loops indefinitely if a consumer never drains it (Section 5.2.6).

#### 6.1.3.4 Performance Optimization Techniques

There is nothing to optimize inside the artifacts — the code is already one statement — so all headroom lies in the caller's invocation model. Table 6.13 lists the techniques that measurably help, with the evidence for each.

| Technique | Supported by the artifacts | Measured effect |
|---|---|---|
| Amortise start-up by reusing one runtime | Yes — the write is a top-level statement, so loading the source once and looping in the host works without modifying the file | 1,000 lines from one Node.js process in 27.8 ms versus 22 ms for a single line in its own process: about 0.03 ms per line instead of 22 ms |
| Overlap start-up across cores | Yes — nothing shared, so instances cannot interfere | 20 `node` runs: 441 ms sequential, 30 ms concurrent, same total CPU |
| Choose the cheaper runtime for the volume case | Yes — all three produce identical output | `python3` 11.8 ms per run against `node` 22.0 ms per run |
| Batch the work at the caller | Yes — the payload is constant, so batching changes nothing observable | Follows from the two rows above; no in-repo support is needed |
| Shorten JVM start-up (CDS, AOT, warm daemon) | Not applicable as committed | No JDK, no build step and no launcher script exist to carry such a flag; the artifact's cost is stated structurally in Section 5.2.2 |

Two caveats belong with these numbers. Module caches make the artifact print once per process: a second `require('./hello.js')` or `import hello` in the same process returns the cached module and writes nothing, so reuse must be expressed by the caller as a loop (verified by running each loader twice and observing a single line). And CPython block-buffers stdout when it is a pipe, so a consumer may observe the 14 bytes at flush or interpreter shutdown rather than immediately after the call (Section 5.2.4) — a latency effect of the transport, not of the program.

#### 6.1.3.5 Capacity Planning Guidelines

Capacity here reduces to a single quantity: CPU time per run, essentially all of it runtime start-up. The planning rule is therefore arithmetic rather than contractual — *sustained runs per second ≈ cores × (1000 / per-run CPU milliseconds)* — and Table 6.14 works it out for the two artifacts measurable on this host.

| Workload | Planning rule | Worked example | Assumption to state |
|---|---|---|---|
| `python3 hello.py`, one process per line | 1,000 / 11.8 ms per run | About 85 runs/s per core; 20 concurrent runs completed in 17 ms | Measured on an 80-CPU, ~629 GB host under CPython 3.12.3; per-run cost is host-dependent |
| `node hello.js`, one process per line | 1,000 / 22.3 ms per run | About 45 runs/s per core; 20 concurrent runs completed in 30 ms | Measured under Node.js v22.23.5; start-up dominates and varies a few milliseconds run to run |
| Many lines from one reused runtime | Amortised write cost plus one start-up per process | 1,000 lines from one Node.js process in 27.8 ms, about 36,000 lines/s in a single process | The caller must generate the repetition; the module cache prevents re-loading as a substitute |
| `java hello.java` | Not measurable here | Structure only: JVM start-up plus an in-memory compile, then one write | No JDK was installed, so Section 4.8 records this row as asserted rather than measured |

Four guidelines follow, each traceable to the evidence above. Size concurrency to available cores rather than to a hoped-for speed-up, because concurrent runs share a fixed CPU budget and total CPU is invariant. Budget for full start-up on every invocation unless the caller genuinely reuses a runtime, since no pool, daemon or snapshot exists to keep a warm process. Plan the consumer's draining rate together with the producer's rate, because a single blocked pipe stalls a run with no timeout (Section 5.2.6) and the exit status then never arrives. And treat every figure as host-specific: the repository declares no performance target, no service level and no capacity commitment, which is the position Section 4.8 takes when it states that an SLA written against these programs would describe the host rather than the code.


### 6.1.4 Resilience Patterns

The system's resilience is not a set of patterns but a single property: every run is a fresh process, so a fault can destroy at most one run and can leave nothing behind. That property is real and useful, but it is unmanaged — no retry, breaker, standby, health check, watchdog or runbook exists to act on it. Diagram 6.1-3 maps the fault paths a run can take, the manual recovery available at each, and the patterns that are absent.

**Diagram 6.1-3 — Resilience patterns: fault containment per run, the manual recovery routes, and the absent protections.**

```mermaid
flowchart TD
    START["Run requested by the caller"] --> RESOLVE{"Runtime executable<br/>found on PATH?"}
    RESOLVE -->|"no"| E127["Exit 127<br/>stdout empty"]
    RESOLVE -->|"yes"| ACCEPT{"Source accepted by<br/>runtime parse or compile?"}
    ACCEPT -->|"no"| EOTHER["Non-zero exit<br/>diagnostic on stderr, stdout empty"]
    ACCEPT -->|"yes"| WRITE{"14-byte write<br/>to fd 1 succeeds?"}
    WRITE -->|"no, CPython"| E120["Exit 120<br/>error ignored at shutdown"]
    WRITE -->|"no, Node.js"| SILENT["Exit 0 with the line lost<br/>no diagnostic observed"]
    WRITE -->|"yes"| VERIFY{"Caller compares bytes<br/>to the contract digest?"}
    VERIFY -->|"no"| DRIFT["Drift accepted<br/>wrong bytes with status 0"]
    VERIFY -->|"yes"| OK["Contract satisfied"]
    E127 --> REC1["Recovery: install the runtime<br/>or correct PATH"]
    EOTHER --> REC2["Recovery: git restore the artifact<br/>from origin, then re-run"]
    DRIFT --> REC3["Recovery: inspect git diff,<br/>restore, re-verify the digest"]
    E120 --> REC4["Recovery: caller must detect and retry;<br/>no in-system signal"]
    SILENT --> REC4
    subgraph AbsentProtections["Protections that do not exist"]
        NORETRY["No retry, backoff or jitter"]
        NOCB["No circuit breaker or bulkhead"]
        NOSTANDBY["No standby, replica or failover"]
        NOHEALTH["No health check, watchdog or supervisor"]
    end
    REC1 -.->|"performed by a human"| NORETRY
    REC2 -.->|"performed by a human"| NOCB
    REC3 -.->|"performed by a human"| NOSTANDBY
    REC4 -.->|"performed by a human"| NOHEALTH
```

Every recovery edge in the diagram terminates at a human action or a caller-side wrapper; none terminates inside the system, because no artifact contains an error-handling construct — the scan for `try`, `catch`, `except`, `throw` and `finally` returns zero matches (Section 4.7).

#### 6.1.4.1 Fault Tolerance Mechanisms

The only fault-tolerance mechanism is process isolation, and it is complete within its scope: a failing run cannot corrupt a later run, because nothing survives the process. Table 6.15 pairs each fault class with the containment it receives and the recovery actually available.

| Fault class | Containment | Recovery available | Signal observed |
|---|---|---|---|
| Runtime executable missing | One invocation; no artifact code runs | Install the runtime or fix `PATH` | Exit 127, `command not found` on stderr, stdout empty |
| Source rejected by parse or compile | One invocation; for Java, `main` is never entered so stdout stays empty | Restore the file from git (Section 4.7.5) | Non-zero exit, runtime diagnostic on stderr |
| Stdout write fails | One invocation | Caller detection only | CPython exits 120 and prints an ignored `OSError`/`BrokenPipeError` at shutdown; Node.js exits 0 with no diagnostic observed on a full device |
| Consumer stops draining | One invocation blocks, since no timeout exists in any file | Drain or close the pipe from the reading side | None — no exit status ever arrives |
| Output drift | Every consumer of the stream | Compare bytes with digest `bea8252ff4e80f41719ea13cdf007273` | None — the run may exit 0 |

What is missing is everything that would make the isolation operational: no supervisor restarts a failed invocation, no watchdog bounds a stalled one, no health check distinguishes "ready" from "dead", and no bulkhead limits how many runs may proceed at once. The blast radius is small — a single run, never a shared dependency — but the detection and reaction are entirely the caller's, which is the same division of labour Section 4.7.2 records for notification.

#### 6.1.4.2 Disaster Recovery Procedures

No disaster recovery plan exists in the repository: no backup configuration, no replication target, no secondary host or region, and no runbook — the checkout has not even carried a README since commit `0664094` deleted the one-line file. What makes recovery practical is the corpus itself: 321 bytes across three files, reproducible from any clone.

| DR element | Present | What stands in for it |
|---|---|---|
| Backup | No | Git objects in every clone, plus the single remote `origin` at `github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git` |
| Recovery point objective | No declared value | The last pushed commit — anything uncommitted and unpushed is unrecoverable |
| Recovery time objective | No declared value | Time to clone three files plus install the required runtimes; the runtime install dominates, since the repository provisions no runtime (Section 3.6.2) |
| Secondary site or replica host | No | The next host that has the runtime and a clone; the artifacts are portable by construction |
| Restore verification | No | Re-run and compare the line with digest `bea8252ff4e80f41719ea13cdf007273`, or with the comment above the statement (workflow WF-C in Section 2.5) |

Two failure modes deserve naming because nothing in the design mitigates them. The remote is a single point of failure: with one `origin` and no tags or releases, the durable copy of the system is one repository on one host, and version identity is a commit hash that a consumer must record itself. And host loss is not a system event but a caller event: nothing detects an unreachable host, advertises a replacement or redirects work, so recovery begins when a human starts a run elsewhere.

#### 6.1.4.3 Data Redundancy Approach

The system holds no data to make redundant. No database, cache, queue or shared file exists; no run writes to disk (`git status --porcelain` is empty after repeated runs); and no state survives a process. Table 6.17 records each data class that does exist and where its durability comes from.

| Data class | Where it lives | Redundancy | Evidence |
|---|---|---|---|
| Program source | Git objects in each clone and in `origin` | One copy per clone plus the remote; no tag marks a version | Six commits, three tracked paths, no tags |
| Program output | The consumer's stream buffer and whatever it retains | None inside the system; the caller decides whether to persist it | `od -c` shows 14 bytes then EOF; nothing is written locally |
| Compiled form | Memory only — in-memory javac output for Java, in-memory bytecode for Python | None, and none needed: it is regenerated on every run | No `.class` file is produced by the source launcher (Section 5.2.2) |
| Incidental build residue | `__pycache__/` only if the module is imported or syntax-checked | None; no `.gitignore` excludes it | Section 5.2.4; removed after verification here |

The one redundancy the system does possess is behavioural rather than data-level: three independent implementations produce byte-identical output, so any of them can stand in for another when the requirement is only that a working toolchain be demonstrated (Section 6.1.2.6). That redundancy preserves no state and protects no data — it protects the *demonstration*, and only if the caller is willing to change which toolchain it is validating.

#### 6.1.4.4 Failover Configurations

No failover configuration exists: no active/passive pair, no standby instance, no leader election, no virtual address, no health-based routing and no DNS failover. Table 6.18 states what is available at each layer where failover would ordinarily be configured.

| Failover layer | Configuration present | Available substitute and its cost |
|---|---|---|
| Host or platform | None | Start the run on another host that has the runtime; the caller performs the switch manually |
| Runtime | None | Substitute a different artifact — `hello.py` or `hello.js` for `hello.java` — which preserves the 14-byte contract but not the toolchain proof (Section 4.7.4) |
| Source | None | `git checkout -- <file>` from the local clone, or clone again from `origin` |
| Traffic or endpoint | None | Not applicable — there is no endpoint to move, since the artifact is found by filesystem path |

The asymmetry worth noting is that the artifact layer is where substitution is cheap and the toolchain layer is where it is not. Because the three artifacts agree byte for byte, an operator can always obtain the greeting from another runtime; but a workflow whose purpose is to verify that a *specific* toolchain works — which is the purpose Section 5.1.1 attributes to the whole repository — cannot fail over at all, because the substitute proves something different from the thing that failed. There is also no automatic trigger for any of these switches: no health check, no probe and no orchestrator observes a failure, so failover is a decision taken after a human reads an exit status.

#### 6.1.4.5 Service Degradation Policies

No degraded mode exists. The system's outcome is binary — the correct 14 bytes with status 0, or no line at all — and the dangerous cases are the ones where a degraded outcome is not visible in the exit status. Table 6.19 lists them with the policy a caller should adopt, since the repository supplies no policy of its own.

| Degradation scenario | Observable signal | Suggested caller policy |
|---|---|---|
| Output drift — the committed literal or terminator changed | None at process level; the run may exit 0 | Treat exit 0 as necessary but not sufficient: assert the line equals `Hello, World!`, or compare its digest |
| Write lost on stdout (full device, closed reader) | CPython exits 120 with an ignored error at shutdown; Node.js exited 0 on a full device with no diagnostic | Do not infer delivery from the Node.js exit status; validate at the consumer or run the Python artifact when write confirmation matters |
| Consumer stops draining the pipe | No signal at all; the process does not end | Bound every invocation with the caller's own timeout, since no artifact contains one (Section 4.8) |
| Runtime absent on the target host | Exit 127, `command not found` | Distinguish 127 from other non-zero statuses — it means "wrong host", not "wrong code" |
| Source rejected | Non-zero exit, diagnostic on stderr, stdout empty | Fail the step and restore from git rather than retrying, which reproduces the same rejection |

Three policies follow directly from the evidence and are the system's only realistic degradation doctrine. First, verify the payload rather than the status: the digest `bea8252ff4e80f41719ea13cdf007273` is the only assertion available anywhere, because the repository contains no test, no assertion and no self-check (Section 4.7.1). Second, degrade by substitution, not by continuation: when a toolchain or host is unavailable, switch to another artifact or another host and record that the original proof was not obtained, rather than reporting success from a substitute run. Third, keep the failure loud at the caller and silent nowhere else: with no metrics, logs or traces, an unattended pipeline that ignores stderr and treats status 0 as success can serve drifted or missing output indefinitely without any component noticing.


### 6.1.5 References

- `hello.java` — the Java artifact: 6 lines, 173 bytes, `public class Hello` with `public static void main(String[] args)` at line 3 and `System.out.println("Hello, World!")` at line 4; establishes that the process is one-shot, holds no state, and exposes no service interface.
- `hello.js` — the Node.js artifact: 2 lines, 80 bytes, a single top-level `console.log("Hello, World!")`; establishes the script entry model used in the in-process reuse measurements and the module-cache behaviour of a second load.
- `hello.py` — the CPython artifact: 2 lines, 68 bytes, a single module-level `print("Hello, World!")`; establishes the cheapest measured invocation path and the exit-120 behaviour on an unwritable stdout.
- `/` (repository root, path `""`) — the entire system: three files and nothing else, with no manifest, build file, configuration, deployment descriptor, test or sub-folder; establishes the absence documented in Sections 6.1.1 and 6.1.3.
- `.git/` — git metadata: six commits (`c9bac6c`, `0cffdc1`, `b16b93a`, `a64c831`, `0664094`, `58d45eb`), the single `origin` remote `github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git`, and no tags; establishes the recovery point, the absence of version identity, and the single point of failure recorded in Section 6.1.4.2.
- Measured runs on this host (CPython 3.12.3, Node.js v22.23.5, 80 CPUs, ~629 GB RAM) — sequential and 20-way parallel timings, 1,000-write in-process loop, exit statuses 0/120/127, closed-reader and full-device write behaviour, `md5sum` of stdout as `bea8252ff4e80f41719ea13cdf007273`, and a clean `git status` after execution; the source of every performance, containment and degradation figure in Sections 6.1.2 through 6.1.4.

Cross-referenced specification sections: 5.1 High-Level Architecture (architecture style, component inventory, data flows), 5.2 Component Details (shared contract, per-artifact scaling and persistence notes), 3.6 Development & Deployment (absence of containerization, CI and deployment descriptors), 4.7 Error Handling and Recovery (error taxonomy, retry, fallback and recovery tables), 4.8 Timing and SLA Considerations (measured per-run timings and the absence of any SLA).


## 6.2 Database Design

### 6.2.1 Applicability Determination

**Database Design is not applicable to this system.**

The checkout is three single-file programs at the repository root — `hello.java` (6 lines, 173 bytes), `hello.js` (2 lines, 80 bytes) and `hello.py` (2 lines, 68 bytes), 321 bytes over 10 lines in total. Each is a complete one-shot process: it reads no input, holds no state, writes the constant line `Hello, World!` to standard output and exits. There is no database driver, connection string, DDL statement, query text, schema file, migration directory, index definition, cache client, backup configuration or replication target anywhere in the repository, and no way for one to be reached — the source of every program is a single statement.

Three independent checks establish the absence rather than assume it. A case-insensitive sweep of every file outside `.git` for 41 persistence-related tokens — `sql`, `database`, `jdbc`, `odbc`, `sqlite`, `postgres`, `mysql`, `mongo`, `redis`, `orm`, `jpa`, `hibernate`, `prisma`, `persist`, `storage`, `open(`, `save`, `load`, `pickle`, `csv`, `xml`, `yaml`, `toml`, `.env`, `cache`, `session`, `cookie`, `migration`, `schema`, `index`, `constraint`, `primary key`, `foreign key`, `table` and related forms — returned zero matches (exit status 1) across all 321 bytes, including the `open(` form that would mark any file handle. `git ls-files` returns exactly the three source paths, and `find` outside `.git` discovers no other file, so there is no artifact left unexamined. Repeated runs leave the working tree unchanged (`git status --porcelain` empty), so no process writes to disk.

Table 6.20 tests each prerequisite a database design presupposes against the checkout.

| Prerequisite for a database design | Present | Evidence in the repository |
|---|---|---|
| A persistent entity, aggregate or record worth storing | No | No type, class, struct, dataclass or column definition exists; the only type declared is `public class Hello`, which holds one `main` method and no field (`hello.java:1-6`) |
| A storage engine, driver or client library | No | No import or `require` in any file; the entire API surface is `System.out.println`, `console.log` and `print`, all runtime-provided |
| A connection, connection string or credentials | No | No configuration file, environment lookup, URI, host or port appears in any file |
| DDL, DML, query text or an ORM mapping | No | The sweep for `sql`, `table`, `schema`, `orm` and the JDBC/ODBC families returns zero matches |
| A durable write path | No | Both runnable artifacts write only to file descriptor 1; nothing is opened for writing and no directory is created by a run |
| A transaction boundary over persisted state | No | The unit of work is one process with one write; Section 4.6.5 records that nothing durable participates |
| An index or a constraint enforced by a data store | No | No key, uniqueness rule, check, trigger or referential action exists |
| A schema version or migration history | No | No version table, migration directory or schema file; the only version identity is a git commit hash and the repository carries no tags |
| A backup, snapshot or replica | No | One remote `origin` and no backup configuration; Section 6.1.4.2 records the same finding from the resilience angle |
| A cache with a key space | No | Nothing is memoised and nothing repeats within a run, so no key would be reused (Section 4.6.4) |

The absence is a property of what these artifacts are for, not an unfinished decision. Each file exists to prove that one language toolchain can start a program and write to standard output (Section 5.1.1), and any persistence layer would sit between the artifact and its runtime, weakening precisely the proof it provides. The repository records no deferral either: no ADR, design note or roadmap exists, and the only `README.md` the project ever carried — a single heading line — was deleted in commit `0664094`.

Table 6.21 maps each area the specification of this section would ordinarily cover to the finding in this repository and where that finding is treated.

| Requested area | Finding in this repository | Documented in |
|---|---|---|
| Schema design — entities, models, indexes, partitioning, replication, backup | No schema of any kind; the only two data-bearing structures are a compile-time literal and a stream buffer, neither persisted | 6.2.2 |
| Data management — migration, versioning, archival, storage and retrieval, caching | No migration, no data version identity beyond the git commit, no archival tier, no cache | 6.2.3 |
| Compliance — retention, backup and fault tolerance, privacy, audit, access control | No retention rule, no backup policy, no personal data, no audit log; access is governed by filesystem mode and git | 6.2.4 |
| Performance — query optimization, caching, pooling, read/write splitting, batching | No query to optimize, no pool, no second data endpoint; the only lever is the caller's invocation model | 6.2.5 |
| Diagrams — schema, data flow, replication | Three diagrams, each recording the absence at its own layer | 6.2.2.1 and 6.2.6 |

Two consequences follow for a reader who needs persistence. First, the system's only durable assets are its three source files, held as git objects in each clone and in the single remote `origin`; a data-durability discussion about this repository is therefore a discussion about the source distribution channel, not about application data. Second, every data-handling obligation that a database would normally discharge — retention, access control, audit, backup, recovery — transfers in full to the caller, because the repository contains no component that outlives a single run to discharge it.


### 6.2.2 Schema Design

No schema exists — no table, collection, key space, view, sequence or type declaration intended for storage. What the system does define is one constant, materialised fresh in every run and discarded at exit. This sub-section states each schema-design area in the form the evidence supports: the structure that exists, and the absence that replaces the rest.

#### 6.2.2.1 Entity Relationships

There are no entities to relate. Table 6.22 records the entity classes a reader would look for in a greeting system of this kind and the specific basis on which each is absent; the candidates were chosen so that a complete negative result is more informative than a bare assertion.

| Candidate entity | Would hold | Present | Basis for absence |
|---|---|---|---|
| Greeting message | The text to display, possibly localised or versioned | No | The text is a string literal in the source (`hello.java:4`, `hello.js:2`, `hello.py:2`); no store is consulted and no lookup key exists |
| Run record | Timestamp, outcome, exit status, host | No | Nothing is written about a run; the exit status goes to the parent process and the diagnostic text to stderr, and neither is captured |
| User or session | Identity, credential, expiry | No | No authentication or session concept exists; no token, cookie or credential appears in any file |
| Configuration entry | Runtime options, locale, output destination | No | No configuration file exists in the checkout and no environment lookup appears in any source |
| Schema version or migration record | Applied version, checksum, timestamp | No | There is no schema to version and no migration tool |
| Toolchain side-effect artifact | A compiled class or bytecode cache entry | No | `java hello.java` compiles in memory and writes no class file; `python3 hello.py` writes no bytecode cache because the script runs as `__main__` (Section 4.6.3) |

**Diagram 6.2-1 — Entity model of the only two data-bearing structures in the system.** Neither is a persisted entity: there is no table, no row, no key and no stored relationship, and the single relationship shown exists only in memory between the literal being placed in the output buffer and that buffer being flushed at process exit.

```mermaid
erDiagram
    SOURCE_LITERAL {
        string text "Hello, World!"
        int bytes "14"
        string origin "committed source, compile-time constant"
    }
    STDOUT_LINE {
        string payload "Hello, World!"
        string terminator "platform separator"
        int bytes "14"
    }
    SOURCE_LITERAL ||--|| STDOUT_LINE : "materialised once per run, never stored"
```

The diagram's two attributes that carry design meaning are `origin` and `bytes`. `origin` records that the payload is authored into the source at commit time rather than retrieved, derived or received, which is why no store can be involved in producing it. `bytes` records that the payload is fixed at 14 on POSIX hosts, so a consumer can assert it exactly; the figure moves to 15 where the JVM appends `\r\n` instead of `\n`, which is a property of the host, not of a stored row.

#### 6.2.2.2 Data Models and Structures

The system's complete data model is the 14-byte constant in Table 6.23. It is a compile-time value rather than a record: every field listed is fixed by the committed source, and none is supplied by a caller, an environment or a store.

| Field | Value and type | Origin | Variability |
|---|---|---|---|
| Payload | `Hello, World!` — 13 ASCII characters | The literal at `hello.java:4`, `hello.js:2`, `hello.py:2` | None at run time; changes only by a source edit and a commit |
| Terminator | One byte — `\n` from `println`, `console.log` and `print` | The output primitive of each runtime | `\r\n` on a Windows host for the Java artifact, giving 15 bytes |
| Total length | 14 bytes | Measured with `od -c` on both runnable artifacts | 15 bytes for the Java artifact on Windows |
| Encoding | ASCII-compatible, unmarked | The literal contains no byte above 0x7F | None; no encoding declaration accompanies the bytes |
| Identity | None — no key, identifier or version field | — | — |

Two further structures exist in memory and neither is modelled anywhere: the *output buffer* (runtime-owned, flushed at exit or at interpreter shutdown, discarded with the process) and, on the Java path, the *compiled class* produced by the in-memory source launcher. Both die with the process, so neither can be read, migrated or reconciled.

The one place a data model is declared and then discarded is the Java entry point's parameter: `public static void main(String[] args)` at `hello.java:3` declares a string-array input model that the method never reads. It is the system's only parameterised interface, and it carries no data in practice — the other two artifacts declare no interface at all.

#### 6.2.2.3 Indexing Strategy and Constraints

**Indexes: none. Data-store constraints: none.** There is no data set large enough to scan and no store that could enforce a rule, so no index or constraint class has an instance here. Table 6.24 walks each class and names the mechanism that performs the equivalent job, if any.

| Index or constraint class | Present | What stands in its place |
|---|---|---|
| Primary key, unique key, foreign key | No | Nothing to identify or relate; the payload is a compile-time constant with no identity |
| Secondary or covering index | No | The only lookup in the system is a filesystem path resolved by the runtime at start-up, served by the host filesystem's own directory structure |
| Partial, expression or full-text index | No | No query language and no query text exist in any file |
| `NOT NULL`, `CHECK`, `DEFAULT`, `UNIQUE` constraint | No | The compiler serves as the check: a malformed literal or a syntax error is rejected before execution, and the run then writes nothing |
| Trigger, stored procedure, referential action | No | No procedural code exists outside the three statements |
| Partitioning or sharding key | No | No rows and no key space to divide (Section 6.2.2.4) |

The nearest real index in the repository is git's own: `.git/index` records the three tracked paths, and that index is what makes `git status --porcelain` report an empty working tree after any number of runs. It indexes source files, not application data.

The constraints the system does enforce are the languages' and the operating system's, not a schema's. A source file must parse or compile before its statement runs, so a rejected source produces a diagnostic on stderr, an empty stdout and a non-zero exit. The Java artifact additionally depends on the JVM's host-system rule at JLS §7.6, under which a public class `Hello` may not live in a file named `hello.java`; `javac hello.java` is rejected on that basis, and only the JDK 11+ single-file source launcher, which does not enforce the rule, runs the file unmodified. That constraint is documented at Section 5.1.4 together with the conflicting reading at Section 1.3.1, and it matters here only because it decides whether a `Hello.class` file — the sole candidate for a persisted artifact — can appear at all: it cannot under any working invocation.

#### 6.2.2.4 Partitioning Approach

No partitioning exists, and none is needed: a single 14-byte write creates no data set to divide by range, hash, list or time. Table 6.25 states the position for each dimension a partitioned store would consider.

| Partitioning dimension | Present | Consequence |
|---|---|---|
| Range, hash, list or composite partitioning | No | No rows, no key space, no storage volume |
| Time-based partitioning or retention windows | No | No timestamped records exist; runs are not recorded anywhere |
| Sharding across nodes | No | No node, store or connection exists to shard across |
| Partition pruning or routing logic | No | No query planner participates in a run |

If a caller needs to divide output it does so on the consumer side, by spawning separate processes and keeping their streams apart (Section 6.1.2.4); the division is entirely a caller construct, invisible to the artifacts.

#### 6.2.2.5 Replication Configuration

No replication is configured at any layer — no primary, no replica set, no synchronous or asynchronous standby, no log shipping, no quorum and no promotion rule. The one replication mechanism the project does rely on is git's, and it moves source bytes rather than data rows: each clone holds a full copy of the three files, and the single remote `origin` (`https://github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git`) is the shared copy that clones fetch from and pushes go to. With no tags in the repository, a replica has no version identifier to request and a consumer must pin a commit hash.

Table 6.26 states what each replication construct would require and its status here.

| Replication construct | Status | Basis |
|---|---|---|
| Primary/replica topology with a write endpoint | Absent | No store, no connection, no endpoint |
| Synchronous or asynchronous replica lag control | Absent | No replica to lag; the only copy mechanism is a full clone at a point in time |
| Write-ahead log, change stream or binlog shipping | Absent | No log exists; the git history is a history of source edits, not of data changes |
| Multi-region or cross-zone replica placement | Absent | No deployment descriptor of any kind (Section 3.6) |
| Promotion, failover or automatic role change | Absent | Section 6.1.4.4 records the same absence for the process layer |

**Diagram 6.2-3** in Section 6.2.6 draws this asymmetry: replication of source bytes is real and complete, while replication of run output does not exist because each run produces its own bytes independently from the same committed file.

#### 6.2.2.6 Backup Architecture

No backup architecture exists: no snapshot schedule, no dump, no retained archive, no secondary host, and no restore runbook. The implicit backup is the distributed nature of git — every clone holds a complete copy of the 321 bytes — plus the single remote `origin`. Table 6.27 records each backup element and what substitutes for it.

| Backup element | Present | Substitute and its limit |
|---|---|---|
| Scheduled full backup | No | A `git clone` or `git fetch` reproduces the three files exactly; nothing schedules one |
| Incremental or differential backup | No | Git object storage is content-addressed, so history is retained implicitly; only committed history, never a run's output |
| Retention window | No declared value | Every commit ever made is present — six commits, none tagged or released — so retention is unbounded but unversioned |
| Off-site or secondary copy | No | The remote `origin` is a single point of failure (Section 6.1.4.2) |
| Restore procedure and verification | No | `git checkout -- <file>` restores a source file; verification is a re-run compared against `Hello, World!` or its digest `bea8252ff4e80f41719ea13cdf007273` |
| Recovery point and time objectives | No declared value | The last pushed commit, and the time to clone plus install a runtime |

Application data has no backup to take, because no application data is written. The system's only recovery-relevant state is the committed source, and its durability depends entirely on how many clones of `origin` exist.

### 6.2.3 Data Management

Data management here concerns source bytes and a stream, because those are the only two things the system moves. There is no data store to migrate, version, archive, query or cache; each area below states what would ordinarily be managed, what the repository manages instead, and the obligation that transfers to the caller.

#### 6.2.3.1 Migration Procedures

No migration mechanism exists: no migration tool, no migration directory, no version table, no up/down script and no apply-order convention. The `schema` the system has is its source text, and the procedure for changing it is an ordinary git commit changing bytes in one of three files — the same mechanism a first commit used.

Table 6.28 treats each element of a migration procedure and what serves in its place.

| Migration element | Present | What serves in its place |
|---|---|---|
| Versioned migration scripts | No | A git commit changing a source file; six commits exist, from `c9bac6c` to `58d45eb` |
| Applied-version tracking | No | The checked-out commit hash; nothing records which version a host has run |
| Dry run, validation, or rollback script | No | A re-run against the edited file; rollback is `git checkout -- <file>` from the local clone |
| Ordering and idempotency control | No | Git's own commit order; a `git pull` is the only apply step, and re-applying an unchanged commit changes nothing |
| Lock or maintenance window | No | Not applicable — no store to take offline, and no concurrent reader of shared state |

The practical consequence is that a change to the system's observable behaviour is a source edit that can alter output silently: commit `58d45eb` added a one-line comment above each statement, and an edit to the literal itself would change the printed bytes without any migration record, checksum or assertion to catch it. The only defence is the consumer's comparison of the line against `Hello, World!` or its digest, which is the verification that Section 4.7.1 records as the sole assertion available.

#### 6.2.3.2 Versioning Strategy

No data is versioned, and the source is versioned only by git. There is no semantic-version scheme, no release, no tag, no manifest version field and no compatibility contract attached to any artifact. With zero tags in the repository, the unit of version identity a consumer can name is a 40-character commit hash.

Table 6.29 records each versioning concern and its status.

| Versioning concern | Present | Basis |
|---|---|---|
| Data-row versioning — validity periods, audit columns, tombstones | No | No rows exist and no run is recorded |
| Schema version identifier | No | No schema file and no version field anywhere in the checkout |
| Application or artifact version | No | No manifest — no `package.json`, `pom.xml`, `build.gradle` or `requirements.txt` — to carry a version |
| Release, tag, or changelog | No | `git tag` returns nothing; the changelog is the commit log |
| Compatibility contract between versions | No | The observable contract has never been broken: all three artifacts print the same 14 bytes, so no version declares which contract it honours |
| Consumer-side pinning | Caller's responsibility | Pin a commit hash; nothing in the repository advises or enforces one |

The absence has one consequence that matters for data management: two hosts running two different commits of these files are indistinguishable from the output alone whenever the literal is unchanged, so a version mismatch in the data path cannot be detected downstream, and there is no version handshake to prevent one.

#### 6.2.3.3 Archival Policies

No archival policy exists — no cold tier, no age-out rule, no retention window and no archival job. The only archival behaviour the project exhibits is git's own: history is retained indefinitely and a deleted file remains retrievable by commit hash. That behaviour is real and observable — `README.md` was deleted in commit `0664094`, and its single line, `# submodule_repo_child_level_1`, remains readable from commit `c9bac6c` — but it archives source edits, not application data.

Table 6.30 pairs each archival concern with its finding.

| Archival concern | Present | Finding |
|---|---|---|
| Data aged out of a primary store into an archive tier | No | No primary store and no data of record |
| Retention window with a purge job | No | Nothing purges anything; git history is never pruned in normal use |
| Cold or offline storage target | No | The only target is the working clone and the remote `origin` |
| Archived record retrievability and format stability | Partly, for source only | Commits are retrievable by hash in git's format; application output is never archived by the system |
| Disposal or secure-erasure procedure | No | No procedure exists, and nothing the system produces is erased by the system |

Because a run's output is never persisted, archival is entirely a consumer decision: the 14 bytes reach the caller's stream buffer and whatever it retains is the caller's record. The system cannot answer a question about yesterday's run, because it kept no trace of it.

#### 6.2.3.4 Data Storage and Retrieval Mechanisms

There is no storage mechanism and exactly one retrieval path: the runtime reads the committed source file at start-up, and the program writes one line to file descriptor 1. Table 6.31 separates the two directions.

| Direction | Mechanism | Payload | Persistence |
|---|---|---|---|
| Read at start-up | The runtime opens and reads the source file named in argv — 173, 80 or 68 bytes | Source text | None; the file is read-only input and is not modified |
| Write during execution | One formatted write to the runtime's stdout stream, flushed at exit or at interpreter shutdown | 14 bytes `Hello, World!` plus terminator | None inside the system; the consumer's buffer is the only destination |
| Read of external data | None | — | No stdin read, no file read beyond the source, no network call |
| Retrieval by a consumer | Inherited file descriptor drained until end of stream, then the exit status | ASCII text, one line, unframed | Caller-decided |

Two properties of the write path bound any discussion of retrieval. The write is a single call of 14 bytes — far below the pipe's atomic-write size — so concurrent runs cannot interleave within a line (Section 4.6.5). And the write has no confirmation: CPython exits 120 when its stdout is unwritable and suppresses the resulting error at shutdown, while Node.js was observed to exit 0 on a full device with the line lost (Section 6.1.4.5). A consumer that needs certainty must therefore verify the bytes it received rather than the status it was given.

#### 6.2.3.5 Caching Policies

No cache exists at any layer, and no caching policy is needed: the program performs one write and exits, so nothing repeats inside a run and no key space spans runs. Table 6.32 states the position for each cache class a reader might expect, and Section 4.6.4 records the same finding from the state-management angle.

| Cache class | Present | Consequence |
|---|---|---|
| Application cache — in-process, Redis, Memcached | No | Nothing is memoised; the literal is materialised from code, not replayed from a stored result |
| Compiled-code cache across runs | No | Each invocation pays full runtime start-up; the Java source is recompiled in memory every run |
| Bytecode cache — `__pycache__/` | Not used on direct execution | `python3 hello.py` runs the module as `__main__` and writes no cache; only an import or `py_compile` creates one |
| Module cache within a process | Present in the runtimes | A second `require('./hello.js')` or `import hello` in the same process returns the cached module and prints nothing, so repetition must be expressed by the caller as a loop |
| Invalidation, TTL, eviction policy | No | No cached value can become stale, so the system can never serve a stale greeting — the absence of caching is what makes repeated runs byte-identical |

The cost model that follows is simple and belongs to the caller: spend the runtime's start-up on every invocation, or amortise it by driving the artifact from a long-lived process that writes repeatedly — measured at about 0.03 ms per line for 1,000 writes in one Node.js process against about 22 ms for a single line in its own process (Section 6.1.3.4).


### 6.2.4 Compliance Considerations

The system processes no personal data, holds no credential and writes no audit record, so the compliance surface is dominated by what the system does not do. What remains is the compliance posture of its two durable substrates — the source files under version control and the stream a caller may choose to retain — and each area below is stated against those.

#### 6.2.4.1 Data Retention Rules

No retention rule exists, no retention period is declared, and no purge or expiry mechanism is implemented. Nothing the system produces is stored by the system, so there is no data of record for a retention rule to govern. Table 6.33 records the position for each data class.

| Data class | Retained by the system | Retention rule | Where durability comes from |
|---|---|---|---|
| Program source and its history | Yes, indefinitely | None declared | Every clone plus the remote `origin`; git never prunes reachable history in normal use |
| Run output — the 14 bytes | No | None | The consumer's stream buffer; the system keeps no copy |
| Run metadata — exit status, stderr | Not retained | None | The parent process observes it once and the system records nothing |
| Credentials, keys, personal data | Not present | Not applicable | No such value exists in the checkout |

The practical rule a consumer should adopt follows from the empty column: choose the retention period for the greeting output yourself, because nothing in the repository decides it, and treat the source history as indefinitely retained by git rather than by policy.

#### 6.2.4.2 Backup and Fault Tolerance Policies

No backup policy and no fault-tolerance policy exist in the repository — no schedule, no retention target, no recovery-point or recovery-time objective, no standby and no failover rule. Table 6.34 states each policy element against what the system actually offers.

| Policy element | Declared | Available in practice |
|---|---|---|
| Backup schedule and retention | No | A `git clone` or `git fetch` of the three files; nothing schedules or verifies it |
| Recovery point objective | No | The last pushed commit; uncommitted and unpushed edits are unrecoverable |
| Recovery time objective | No | Time to clone plus install a runtime; the runtime install dominates, since no runtime is provisioned (Section 3.6.2) |
| Fault tolerance — redundancy of a running instance | No | None; a run either completes or does not, and process isolation is the only containment (Section 6.1.4.1) |
| Fault tolerance — redundancy of stored data | No application data | Git's own content-addressed storage, replicated only by the number of clones that exist |

Both policies therefore reduce to one operational statement: durability depends on how many copies of `origin` exist and on how recently a consumer pushed. Nothing inside the artifacts contributes to either, and Section 6.2.2.6 records the same finding from the schema angle.

#### 6.2.4.3 Privacy Controls

No privacy control is implemented, and none is required by the data the system handles: the payload is a fixed, non-personal English greeting, and no name, address, identifier, credential, device attribute or free-text input reaches any sink. The complete set of privacy-relevant facts is short.

| Privacy concern | Present | Basis |
|---|---|---|
| Personal data collected, stored or transmitted | None | The only dynamic input is argv, which no program reads; `String[] args` at `hello.java:3` is declared and unused |
| Telemetry, analytics or tracking | None | No metrics, tracing or logging library is referenced by any file (Section 3.6) |
| Outbound network transmission of data | None | No socket, HTTP client or DNS call exists in any file |
| Log output that could contain user data | None | Nothing is logged; stderr carries only runtime diagnostics on failure |
| Third-party data processor or sub-processor | None | No dependency is installed or resolved, so no third party participates in a run |
| Residual privacy exposure | Source-control metadata | Commits record author identity and timestamps as ordinary version-control metadata; this concerns the source, not application data |

The one residual exposure is worth stating plainly because it is the only one: the repository's history carries the identity of whoever committed each change, which is a property of using git rather than a control the artifacts implement. Application output carries no such exposure, and a caller that retains the 14 bytes retains nothing that identifies anyone.

#### 6.2.4.4 Audit Mechanisms

No audit mechanism exists inside the system: no audit log, no event journal, no change-data capture, no structured record of who ran what, and no metrics or traces to reconstruct a run afterwards. The only audit trail is git's history of source changes — six commits, none tagged — which evidences what the code was at a point in time and says nothing about any execution of it. Table 6.36 records each audit element.

| Audit element | Present | Basis |
|---|---|---|
| Record of data changes with actor and timestamp | No | No data changes occur; the stream write is not recorded |
| Record of executions — who ran which artifact, when, with what result | No | The exit status goes to the parent and is discarded unless the caller keeps it |
| Integrity evidence for the payload | Partly, caller-side | The digest `bea8252ff4e80f41719ea13cdf007273` lets a consumer prove the bytes it received match the committed literal |
| Source change history | Yes, git | Commit log from `c9bac6c` to `58d45eb`; author, timestamp and diff per commit |
| Tamper detection on stored state | Not applicable | No stored state to protect; source integrity relies on git's own object hashes |

An unattended pipeline that needs an audit record must therefore create it: capture stdout and the exit status per invocation in the caller's own system, because nothing in the repository will produce an account of the run afterwards.

#### 6.2.4.5 Access Controls

No authentication and no authorization exist in the system: no identity, no credential, no role, no permission check and no token. The three artifacts expose no interface a principal could authenticate to, since their only interaction surface is a command line and a stream. Access is governed entirely by the host and by git. Table 6.37 records each control layer.

| Access layer | Control in force | Basis |
|---|---|---|
| Running an artifact | Host filesystem and process permissions | The three files are mode `-rw-r--r--` (readable by all, writable by the owner); executing them requires a readable file plus a resolvable runtime |
| In-code authorization | None | No check of any kind appears in the 10 committed lines; no `auth`, `token`, `role` or `credential` token occurs |
| Reading the payload | Unrestricted | The literal is in plain text in a world-readable source file; there is no secret to protect |
| Modifying the payload | Write permission on the file, plus the ability to commit | Anyone who can write the checkout can change the output, and no signature or checksum in the repository detects it |
| Source distribution | Remote `origin` over HTTPS | Accesses the single remote `https://github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git`; credential handling is the git client's, not the system's |
| Secret or key management | None exists | No secret store, `.env` file or key material is present in the checkout |

Two consequences follow for anyone deploying the artifacts. The integrity of the output rests on filesystem write permissions, because nothing in the code verifies its own literal; and the identification of the code rests on the commit hash, because nothing in the artifacts carries a version or signature a caller could check.


### 6.2.5 Performance Optimization

There is nothing to optimize inside the artifacts: each program is already a single statement, and its cost is almost entirely runtime start-up. Every performance lever therefore lives in the caller's invocation model, and each area below states the lever with its measured effect, drawn from the timings recorded at Section 6.1.3 and Section 4.8 (CPython 3.12.3 and Node.js v22.23.5 on an 80-CPU host).

#### 6.2.5.1 Query Optimization Patterns

No query language, query text or query planner participates in a run, so no query plan exists to optimize. The nearest equivalent to a query is the start-up sequence: resolve the runtime on `PATH`, read the source file from the local filesystem, compile or parse it in memory, then perform one formatted write. Table 6.38 maps each optimization pattern to its status and to the composition decision that replaces it.

| Optimization pattern | Present | Lever available instead |
|---|---|---|
| Index selection, plan caching, hinting | No | None; there is no planner, and the only "lookup" is an operating-system path resolution |
| Join elimination, projection pushdown, predicate reordering | No | Not applicable — no tables, rows or predicates exist |
| Prepared-statement reuse or statement caching | No | Each run compiles its own source from scratch; nothing is warmed or reused across runs |
| Reducing per-execution cost | Not in code | Choose the cheaper runtime: 11.8 ms per `python3 hello.py` run against 22.0 ms per `node hello.js` run for identical output |
| Amortising fixed cost | Not in code | Drive the artifact from one long-lived runtime and write repeatedly, at about 0.03 ms per line (Section 6.1.3.4) |
| Batching or vectorising work | Not in code | Spawn more processes, or loop in the host; the payload is constant, so batching changes nothing observable |

The pattern worth carrying forward is that cost scales with the number of runtime start-ups, not with the amount of data handled, because there is no data handling beyond one formatted write.

#### 6.2.5.2 Caching Strategy

There is no cache to tune, because there is no repeated work to memoize. Section 6.2.3.5 records the cache inventory; the performance reading of it is narrower. The only caching that measurably helps is caller-side: keep one runtime process alive and write N lines from it, which amortises start-up from roughly 22 ms per line to roughly 0.03 ms per line. What does not help is re-loading the artifact inside a process — `require('./hello.js')` and `import hello` each execute the top-level write on first load and return a cached module on the second, so a double load prints one line, not two.

Table 6.39 states each caching lever.

| Caching lever | Effect | Evidence |
|---|---|---|
| Reuse one runtime for many writes | Largest available gain: about 0.03 ms per line against about 22 ms per line | 1,000 `console.log` writes in one Node.js process in 27.8 ms (Section 6.1.3.4) |
| Warm a pool of pre-started runtimes | Not available | No daemon, launcher wrapper or snapshot mechanism exists in the checkout |
| Persist compiled output between runs | Not available for the Java artifact in practice | The source launcher compiles in memory and writes no class file; `javac hello.java` is rejected on the file-name rule (Section 6.2.2.3) |
| Reuse bytecode via `__pycache__/` | Not available on the direct-run path | `python3 hello.py` runs the module as `__main__` and writes no cache |

#### 6.2.5.3 Connection Pooling

No connection pool exists and none could: a pool presupposes a long-lived connection to a shared resource, and a run holds no resource beyond three inherited file descriptors — stdin, stdout and stderr — which the runtime opens at start-up and the operating system closes at exit. Table 6.40 states the position.

| Pooling concern | Present | What governs it instead |
|---|---|---|
| Database or socket connection pool | No | No connection of any kind is opened; no driver, client or library is referenced |
| Minimum, maximum and idle-timeout settings | No | Not applicable; no pool configuration file exists |
| Connection lifecycle and leak avoidance | Structural | Process exit releases every handle, so a run cannot leak a connection or accumulate one across invocations |
| Warm-process reuse | Caller-side only | A host that keeps a runtime alive and writes repeatedly; the repository supplies no such host |
| Pool monitoring or saturation metrics | No | No metric is emitted by any artifact (Section 6.1.3.2) |

The cost that a pool would normally remove is paid per run instead: full runtime start-up. A caller that cannot tolerate that cost must own a long-lived process, because nothing in the checkout provides one.

#### 6.2.5.4 Read/Write Splitting

No read/write splitting exists. There is no second data endpoint to split to, no read replica and no writer/reader role distinction — the system reads only the source file from the local filesystem and writes only to file descriptor 1. The closest analogue in the repository is the separation of the two output streams, which is a stream-policy split rather than a data-tier one.

| Channel | Role | Content | Splitting decision |
|---|---|---|---|
| File descriptor 1 — stdout | Write-only payload channel | The 14 bytes and the terminator, every run | Always written; the sole data egress (Section 5.1.2) |
| File descriptor 2 — stderr | Diagnostic channel | Runtime or shell diagnostics only, empty on success | Written only on failure; carries no payload |
| Local source file | Read-only input | 173, 80 or 68 bytes, read once per run | The only read path; never written by a run |
| Replica or secondary read endpoint | Absent | — | No store exists to have one |

The distinction matters operationally rather than for throughput: a consumer that treats stdout as the result and stderr as the failure detail can classify outcomes without inspecting exit status, and it must not expect a payload on stderr under any circumstance.

#### 6.2.5.5 Batch Processing Approach

Batching is entirely a caller construct. No loop, scheduler, queue or job definition exists in any file — repeatability comes from re-invoking a process, which the caller controls. Table 6.42 records the three models with their measured cost, and Section 6.1.3.5 derives the capacity rules from them.

| Batch model | How it works | Measured cost on the verification host | Suits |
|---|---|---|---|
| Sequential invocation | One process per line, run in order | 11.8 ms per `python3` run; 22.0 ms per `node` run | Low volume, ordered or human-read output |
| Parallel process spawn | N processes at once, one line each | 20 `python3` runs in 17 ms wall for 242 ms CPU; 20 `node` runs in 30 ms wall for 478 ms CPU | Bursts, unordered output, throughput above latency |
| In-process batch loop | One runtime, N writes | 1,000 lines in 27.8 ms from one Node.js process, about 0.03 ms per line | Sustained volume where start-up must be amortised |

Two batching constraints belong with these figures. Output integrity survives concurrency: because each line is a single 14-byte write far below the pipe's atomic-write size, ten concurrent Node.js runs into one pipe produced ten intact lines (Section 4.6.5). And the batch has no failure isolation of its own: a non-zero status or a lost write appears only at the caller, so a batch runner must inspect every status and verify the bytes, since nothing in the artifacts asserts a result.


### 6.2.6 Data Flow and Replication Diagrams

The three diagrams this section requires are drawn at the layer where each can be stated truthfully: the entity model at Section 6.2.2.1, the data flow below with its persistence boundary, and the replication architecture below with the one replication mechanism that genuinely exists. Table 6.43 states what each diagram answers.

| Diagram | Question it answers | Finding |
|---|---|---|
| 6.2-1 — Entity model (Section 6.2.2.1) | Which entities, keys and relationships exist? | Two non-persisted data-bearing structures; no entity, no key, no stored relationship |
| 6.2-2 — Data flow and persistence boundary | Where does data come from, where does it go, and where is it stored? | Source bytes are read, one constant is materialised in memory, 14 bytes leave through fd 1; nothing is stored |
| 6.2-3 — Replication architecture | What is replicated, to where, and with what consistency? | Only source bytes are replicated, by git, to and from one remote; run output is produced independently per run and never replicated |

**Diagram 6.2-2 — Data flow with the persistence boundary.** The single vertical path is the whole data path: a committed file is read, its literal is materialised in memory, and the bytes leave through file descriptor 1. Every edge that would cross into durable storage is absent, which is the diagram's substance rather than an omission.

```mermaid
flowchart TD
    subgraph DurableSubstrate["Durable substrate — git objects, not a data store"]
        ORIGIN["remote origin<br/>one shared copy of 321 bytes"]
        SRC["hello.java / hello.js / hello.py<br/>3 tracked paths"]
        ORIGIN -->|"clone or fetch"| SRC
        SRC -->|"push"| ORIGIN
    end
    subgraph PerRunMemory["Per-run data — memory only, discarded at exit"]
        RESOLVE["runtime resolved on PATH<br/>source file opened read-only"]
        EXEC["parse or in-memory compile"]
        LITBUF["literal materialised<br/>14 bytes in the output buffer"]
    end
    subgraph Egress["Observable surface"]
        STDOUT["fd 1 — 14 bytes, then end of stream"]
        STDERR["fd 2 — empty on success"]
        STATUS["exit status — 0 or non-zero"]
    end
    subgraph UncrossedBoundary["Persistence boundary — nothing crosses"]
        NODB["no database or data store"]
        NOFILE["no file written by any run"]
        NOCACHE["no cache tier"]
        NOLOG["no log sink, queue or archive"]
    end
    SRC --> RESOLVE
    RESOLVE --> EXEC
    EXEC --> LITBUF
    LITBUF --> STDOUT
    EXEC --> STDERR
    STDOUT --> STATUS
    STDOUT --> CONSUMER["consumer — shell, terminal, CI job step, pipe"]
    CONSUMER --> CALLERSTORE["caller-owned retention, outside this repository"]
    LITBUF -.->|"never written"| NODB
    LITBUF -.->|"never written"| NOFILE
    RESOLVE -.->|"no lookup performed"| NOCACHE
    STDOUT -.->|"no sink inside the system"| NOLOG
```

The diagram separates two kinds of durability that are easy to conflate. The git objects at the top are durable, but they hold the *program*, not the program's data. The literal in the middle is the program's only data, and it is re-derived from those bytes on every run instead of being read from storage — which is why the system has no read path other than opening its own source and no write path at all.

**Diagram 6.2-3 — Replication architecture.** Replication of source bytes is real: every clone holds a complete copy, and `origin` is the shared copy that fetches and pushes move. Replication of run output does not exist, because each run derives its own 14 bytes from the same committed file and writes them once to a caller-owned stream.

```mermaid
flowchart LR
    subgraph SourceReplication["Replication that exists — source bytes only"]
        ORI["origin remote<br/>github.com/.../<br/>submodule_repo_child_level_1.git"]
        CLA["clone A — 3 tracked paths"]
        CLB["clone B — 3 tracked paths"]
        ORI -->|"fetch"| CLA
        ORI -->|"fetch"| CLB
        CLA -->|"push"| ORI
        CLB -->|"push"| ORI
    end
    subgraph RunMaterialisation["Per-run materialisation — independent, not replicated"]
        RDA["run in clone A — 14 bytes"]
        RDB["run in clone B — 14 bytes"]
    end
    subgraph AbsentReplication["Replication constructs that do not exist"]
        NOPRIMARY["no primary and no read replica"]
        NOWAL["no write-ahead log or change stream"]
        NOFAILOVER["no quorum, standby promotion or failover"]
        NOIDENTITY["no tag or release identity for a replica"]
    end
    CLA --> RDA
    CLB --> RDB
    ORI -.->|"no log shipping"| NOWAL
    RDA -.->|"nothing to replicate"| NOPRIMARY
    ORI -.->|"commit hash is the only identity"| NOIDENTITY
```

The asymmetry the diagram records is the section's practical conclusion. Consistency between clones is whatever git provides at the granularity of a commit, and a clone that has not fetched is simply a different version with no mechanism to notice. Consistency between runs is total — every run of the same commit on the same host produces byte-identical output — because the output is derived, not replicated. Table 6.44 closes the account of what is durable.

| Durable substrate | Contents | Changed by | Durability |
|---|---|---|---|
| Working tree | The three source files, 321 bytes | A human edit, then a commit | One copy per clone |
| Git object store and history | Six commits, three tracked paths, one deleted `README.md` retained by hash | `git commit`, `git push`, `git fetch` | Every clone; the remote `origin` is the only shared copy |
| Everything a run produces | The 14 bytes | The runtime, once per run | Not durable inside the system; the consumer decides |


### 6.2.7 References

- `hello.java` — 6 lines, 173 bytes; `public static void main(String[] args)` at line 3 with the parameter declared but never read, and `System.out.println("Hello, World!")` at line 4. Establishes that the Java artifact declares no field, opens no resource and writes only to fd 1, and that its only parameterised interface carries no data.
- `hello.js` — 2 lines, 80 bytes; a single top-level `console.log("Hello, World!")` at line 2. Establishes the shortest write path in the system, the module-cache behaviour behind the caching findings at Sections 6.2.3.5 and 6.2.5.2, and the Node.js exit-0-on-lost-write behaviour cited at Section 6.2.3.4.
- `hello.py` — 2 lines, 68 bytes; a single module-level `print("Hello, World!")` at line 2. Establishes the cheapest measured invocation path used throughout Section 6.2.5 and the direct-run path that writes no `__pycache__`.
- `/` (repository root, path `""`) — the entire system: three files, no sub-folder, no manifest, no schema, migration, configuration, test or deployment descriptor. Establishes the absence documented in every sub-section of 6.2.
- `.git/` — git metadata: six commits (`c9bac6c`, `0cffdc1`, `b16b93a`, `a64c831`, `0664094`, `58d45eb`), three tracked paths, no tags, and the single remote `origin` at `https://github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git`. Establishes the durable substrate, the version identity and the only replication mechanism described in Sections 6.2.2.5, 6.2.2.6, 6.2.3.2 and 6.2.6.
- Commit `0664094` (deleted `README.md`) and its parent `c9bac6c`, whose `README.md` content `# submodule_repo_child_level_1` remains retrievable by hash — the concrete evidence for the archival behaviour described at Section 6.2.3.3 and for the absence of any design record at Section 6.2.1.
- Case-insensitive whole-checkout sweep for 41 persistence-related tokens (`sql`, `database`, `jdbc`, `odbc`, `sqlite`, `postgres`, `mysql`, `mongo`, `redis`, `orm`, `jpa`, `hibernate`, `prisma`, `persist`, `storage`, `open(`, `save`, `load`, `pickle`, `csv`, `xml`, `yaml`, `toml`, `.env`, `cache`, `session`, `cookie`, `migration`, `schema`, `index`, `constraint`, `primary key`, `foreign key`, `table` and related forms) — zero matches, exit status 1, across all 321 bytes. The evidence behind the determination at Section 6.2.1.
- `git ls-files`, `find` outside `.git` and `git status --porcelain` — exactly three tracked paths, no other file on disk, and an empty working tree after repeated runs; establishes that no run writes to disk (Sections 6.2.1 and 6.2.2.3).
- Executed runs on the verification host (CPython 3.12.3, Node.js v22.23.5): `python3 hello.py` and `node hello.js` each produced 14 bytes with digest `bea8252ff4e80f41719ea13cdf007273`, confirmed with `od -c`, `tee` and `md5sum`. Establishes the payload size, digest and single-line contract in Sections 6.2.2.1 through 6.2.2.3. No JDK is installed here (`javac` absent, exit 127), so the Java artifact's behaviour is stated from its source and the documented JDK 11+ single-file source launcher.

Cross-referenced specification sections: 3.5 Databases & Storage (storage categories ruled out, toolchain side effects), 4.6 State Management (data persistence points, caching requirements, transaction boundaries), 5.1 High-Level Architecture (artifact sizes, data flows, the javac file-name conflict), 5.2 Component Details (per-artifact runtime behaviour), 6.1 Core Services Architecture (resilience, disaster recovery and redundancy findings reused at Sections 6.2.2.6 and 6.2.4.2).

No web sources were consulted; every statement rests on the four tracked artifacts and the executed runs listed above.


## 6.3 Integration Architecture

### 6.3.1 Applicability Determination

**Integration Architecture is not applicable for this system.**

The repository contains three single-file programs at its root — `hello.java` (6 lines, 173 bytes), `hello.js` (2 lines, 80 bytes) and `hello.py` (2 lines, 68 bytes) — and nothing else: `git ls-files` returns those three paths, `find` finds no other file outside `.git`, and no sub-folder exists. Each program starts, writes the constant 14-byte line `Hello, World!` to standard output, and exits with status 0. There is no listener, no client, no serialized message, no peer system and no contract to version. An integration architecture describes how a system exchanges data with other systems; this system exchanges data with nothing.

The determination rests on four executed checks rather than on an inference from missing file names. A case-insensitive sweep of all three tracked files for 40 integration terms — `rest`, `graphql`, `grpc`, `soap`, `webhook`, `json`, `xml`, `yaml`, `serializ`, `protobuf`, `kafka`, `rabbit`, `queue`, `topic`, `event`, `batch`, `cron`, `schedul`, `oauth`, `jwt`, `auth`, `token`, `api key`, `rate limit`, `version`, `http`, `socket`, `url`, `import`, `require`, `include`, `connect`, `fetch`, `request`, `sql`, `database`, `cache`, `session`, `thread`, `async` — returns zero matches. Read in full, all 10 lines of committed source contain one output statement each, no input statement, and no conditional. Executed runs show that every inbound channel an integrator might hope to use is ignored: `echo PAYLOAD | python3 hello.py` prints the unchanged line and exits 0; `node hello.js --api-key=SECRET http://example.com` prints the unchanged line and exits 0; `API_URL=http://x TOKEN=abc python3 hello.py` prints the unchanged line and exits 0. And the sole outbound channel is a stream: `od -c` shows 14 bytes, digest `bea8252ff4e80f41719ea13cdf007273`, for both runnable artifacts.

Table 6.3-1 tests each prerequisite an integration architecture presupposes against the checkout.

| Integration prerequisite | Present | Evidence in the repository |
|---|---|---|
| A protocol with a defined message format (REST, gRPC, SOAP, GraphQL, or any wire format) | No | No serialization reference in any file; zero sweep matches for `json`, `xml`, `protobuf`, `grpc`, `rest`; no dependency manifest from which a client library could be resolved |
| A network endpoint — listening socket, outbound call, or URL literal | No | Zero matches for `socket`, `http`, `url`, `connect`; executed runs produce no egress and need no network, so the set works air-gapped |
| An authentication mechanism (credential, token, certificate, key) | No | Zero matches for `auth`, `token`, `oauth`, `jwt`; no secret, key, DSN or certificate material appears in the checkout (Section 3.4) |
| An authorization framework (principal, role, scope, policy) | No | No identity is established, so no principal exists to authorize; the only access decision is the host operating system's |
| A message broker, queue, topic or event bus | No | Zero matches for `queue`, `topic`, `kafka`, `rabbit`, `event`; no manifest to supply a client, and no producer or consumer code |
| A scheduled, triggered or batch job definition | No | No cron entry, scheduler descriptor, CI workflow or deployment manifest exists (Section 3.6.2) |
| A third-party service contract, SDK or endpoint configuration | No | Section 3.4 records that every service category in the default stack — Auth0, AWS, APM, messaging — is absent, and GitHub is source hosting only |
| An API gateway, router, reverse proxy or route table | No | No port binding, virtual host, route, upstream or proxy configuration in any file or folder |
| A versioned interface identifier (path version, header version, semantic version) | No | No version string in any file; `git tag -l` returns 0 tags, so artifact identity is the commit hash alone |
| A schema, IDL or contract-definition document | No | No OpenAPI, AsyncAPI, `.proto`, JSON Schema or equivalent; the only behavioural statement is a one-line comment above each output statement |

Because every prerequisite is absent, the constructs the remainder of this section would ordinarily describe have no implementation in this codebase to document. Fabricating them would misrepresent the system. Each requested area is therefore answered in the only form the evidence supports: the architectural fact that stands in its place, and the obligation that fact transfers to whoever integrates the artifacts. Table 6.3-2 maps that treatment.

| Requested area | Finding in this repository | Mechanism that substitutes for it | Documented in |
|---|---|---|---|
| API design — protocol, authentication, authorization, rate limiting, versioning, documentation | No API exists; one process-invocation contract does | The operating-system process boundary: argv, fd 1, fd 2, exit status | 6.3.2 |
| Message processing — events, queues, streams, batches, error handling | No message, queue, topic or event type exists | A single newline-terminated line on a stream, plus caller-side batching | 6.3.3 |
| External systems — third-party patterns, legacy interfaces, gateway, contracts | No external system is contacted at run time | Three host language runtimes, one stdout consumer, one git remote | 6.3.4 |
| Required diagrams — integration flow, API architecture, message flow, sequences | The flows are process-level and one-way | Diagrams drawn at the process boundary with the absent hops marked | 6.3.5 |
| External dependency documentation | Five dependencies, none declared in the repository | An explicit register with runtime, contract and failure signal | 6.3.6 |

Two conclusions follow, and both matter to an integrator. First, the absence is proportionate to the artifacts' purpose rather than a defect: each file exists to prove that one toolchain starts a program and writes to standard output, and any integration layer would sit between the artifact and its runtime and weaken exactly that proof. Second, the absence is not free — everything an integration tier normally provides, from delivery acknowledgement and identity to rate control and version negotiation, is pushed onto the caller. Sections 6.3.2 through 6.3.6 state those obligations concretely, because they are the part of an integration architecture this system genuinely requires of anyone composing it into a pipeline.

The one integration relationship the system does have is with its host: three language runtimes that must already be installed, and a source-distribution channel reached only when a human clones or fetches. That relationship is documented as a dependency register in Section 6.3.6 rather than as an integration architecture, since nothing in the code negotiates, authenticates or versions it.


### 6.3.2 API Design

The system publishes no API in any conventional sense: no HTTP surface, no RPC service, no event contract and no schema. If "API" is read as "the contract a caller must satisfy across the system boundary", exactly one such contract exists — the process-invocation contract — and it is the subject of this sub-section. Table 6.3-3 states it completely.

| Interface element | Contract a caller must satisfy or may rely on | Evidence | Failure signal |
|---|---|---|---|
| Invocation (argv) | Name a runtime executable that is on `PATH`, then one source-file path readable by the invoking user | `hello.java:3`; `hello.js:2`; `hello.py:2` | Exit 127 with `command not found`; exit 2 from CPython for a missing file |
| Standard output (fd 1) | Exactly 14 bytes, `Hello, World!` plus one line terminator, then end of stream at exit | `od -c`; `wc -c` = 14; digest `bea8252ff4e80f41719ea13cdf007273` | Nothing on stdout when the runtime rejects the source, exits non-zero |
| Standard error (fd 2) | Empty on success; runtime or shell diagnostics only on failure | Zero stderr bytes observed for both runnable artifacts | Populated exactly when a run fails |
| Exit status | 0 on success; 1 for a rejected source; 2 for a missing source file under CPython; 127 for an absent runtime | Measured for every class: `0`, `1`, `2`, `127` | The only machine-readable outcome the system produces |

Every element of that contract is supplied by the operating system, not by the application. The application contributes one formatted write and nothing else. The six areas the specification template enumerates are answered below in that light: each states what does not exist, what stands in its place, and what the caller must therefore supply.

#### 6.3.2.1 Protocol Specifications

No application-level protocol is defined, implemented or consumed. What a caller uses is the operating system's process contract: a fork/exec of a runtime with inherited file descriptors, a wait on the child, and an exit status. Each layer a protocol specification would normally name is absent, and Table 6.3-4 records what occupies its place.

| Protocol layer | Defined here | What occupies its place | Consequence for a consumer |
|---|---|---|---|
| Transport | No | A pipe or terminal on fd 1, inherited from the parent process | Delivery is not acknowledged; no receipt, no correlation, no session |
| Framing | No | One line terminated by `\n`, followed by end-of-stream at process exit | A reader must treat EOF as the message boundary; the write is the last action before termination, so no partial line is observable |
| Encoding | No declared charset | ASCII bytes that are also valid UTF-8; no byte-order mark and no charset header | A consumer must assume ASCII/UTF-8 rather than negotiate it |
| Schema or interface definition | No | The one-line comment above each output statement — Javadoc at `hello.java:2`, JSDoc at `hello.js:1`, `#` at `hello.py:1` | The contract is prose in three languages, not machine-readable |
| Handshake or capability negotiation | No | Nothing precedes the payload | A consumer cannot discover a version, a feature set or an encoding before reading |
| Content type and metadata headers | No | Nothing but payload bytes on the stream | No message type, run identifier, timestamp or content length is transmitted |
| Compression or transfer encoding | No | Raw bytes | No decode step exists or is needed |
| Flow control and back-pressure | No | The operating-system pipe buffer only | A consumer that stops draining blocks the write indefinitely, and no timeout exists in any file to break the block |

The consequence for an integrator is that the protocol is effectively "run the program and read its output". Each of the three artifacts satisfies this identical contract, verified by execution: 14 bytes and status 0 from `python3 hello.py` and from `node hello.js`, with matching digests. `hello.java` satisfies it by construction under the JDK 11+ single-file source launcher, but was not executed here because no JDK is installed on this host — `java hello.java` returns 127.

#### 6.3.2.2 Authentication Methods

No authentication method exists in any of the three programs. There is no credential, token, certificate, API key, signature or handshake; the sweep for `auth`, `token`, `oauth`, `jwt` and `api key` returns zero matches, and no secret material of any kind is present in the checkout. Table 6.3-5 records each authentication concern against its implementation.

| Authentication concern | Implementation | Basis |
|---|---|---|
| Caller identity — who is invoking | None established by the system | The only caller is a local process; there is no remote peer, transport or handshake to authenticate |
| Credential verification | None | No credential exists to verify, and no verification code exists to run |
| Mutual authentication | Not applicable | There is one process, not two peers |
| Token issuance, refresh or revocation | None | No token concept appears in any file, and no issuer is configured |
| Transport security (TLS, certificates, cipher suites) | None | No network client exists, so no transport to secure (Section 3.4) |

The trust boundary that does exist is ownership at the operating-system level: the process runs as the invoking user, with exactly that user's privileges, and reads the source file under that user's file permissions. Authentication therefore happens entirely before the program starts, in whatever mechanism granted the caller a shell or a job slot. Running the artifacts adds no authentication surface to a pipeline but inherits whatever surface the surrounding harness has; piped output handed to a privileged shell is a caller-side risk the repository neither creates nor mitigates.

#### 6.3.2.3 Authorization Framework

No authorization framework exists: no principal, role, scope, permission, policy, claim or access-control list. The only operation the system exposes is a write of a constant to a file descriptor the caller already holds open, so there is no protected resource to gate and no decision to record. Table 6.3-6 covers the framework's components.

| Authorization component | Implementation | Basis |
|---|---|---|
| Principal model (user, service, client) | None | No identity is established, so nothing exists to authorize |
| Permission model (role, scope, policy, claim) | None | The single operation is unconditional; no file contains a conditional at all |
| Enforcement point (interceptor, filter, middleware) | None | No framework, dispatch layer or handler chain exists |
| Resource protection | The host operating system's file and handle permissions | Read access to the source file and write access to the inherited stdout are the whole surface |
| Audit record of an authorization decision | None | Nothing records who ran what; the only trace is the caller's own harness output |

Where a pipeline needs authorization — for example, who may run a toolchain check on a shared host — it must enforce it outside the process, through OS accounts, container boundaries or the CI system's own permissions. The artifacts neither participate in nor defeat such a control.

#### 6.3.2.4 Rate Limiting Strategy

No rate limiter, quota, throttle, token bucket, concurrency cap or `429`-style rejection exists, and there is no component that could serve one: a rate limiter needs state across calls, and every run is a fresh process that exits. The only bound on request rate is the host's CPU, since the work is a runtime start-up plus one formatted write. Table 6.3-7 pairs each rate-limiting element with its substitute and the measured behaviour.

| Rate-limiting element | Present | Substitute and measurement |
|---|---|---|
| Request quota or per-caller limit | No | None — a caller may invoke the artifact as often as the operating system allows |
| Concurrency cap | No | The caller's own spawner, e.g. `xargs -P`; 10 concurrent `python3 hello.py` runs completed in 19 ms wall and produced 10 lines |
| Throttling or queueing of excess load | No | No queue exists, so excess load is simply more concurrent processes contending for CPU |
| Rejection response (`429` or equivalent) | No | Nothing rejects; the nearest signal is a slow run or an unrunnable host (exit 127) |
| Cost model to plan a limit from | Measured | 10 sequential `python3` runs in 118 ms (≈11.8 ms each); 10 sequential `node` runs in 225 ms (≈22.5 ms each) |

Rate control is therefore entirely a caller-side policy. Because per-run cost is dominated by runtime start-up rather than by any shared resource, the useful planning quantity is CPU milliseconds per invocation — about 11.8 ms for the CPython artifact and 22.5 ms for the Node.js artifact on this host — and a concurrency ceiling sized to available cores. Any limit actually enforced lives in a shell wrapper, CI job runner or supervisor; the repository declares none.

#### 6.3.2.5 Versioning Approach

No versioning approach exists. No file carries a version string, `git tag -l` returns 0 tags across the whole history, and no release, package or artifact is published from the repository. Artifact identity is therefore the git commit hash, currently `58d45eb` ("Add one-line behaviour-summary comments to the sample programs") on top of six commits. Table 6.3-8 records each versioning element against what stands in its place.

| Versioning element | Present | What stands in its place |
|---|---|---|
| Interface version identifier (path segment, header, or field) | No | None — the interface has no name to version and no envelope to carry a version |
| Semantic version, tag or release | No | The commit hash; 0 tags exist, and no artifact is published anywhere |
| Compatibility policy or deprecation route | No | None declared — behaviour is a constant literal, so compatibility is byte identity or nothing |
| Change history | Partly | `git log`: six commits, of which `0664094` deleted the only `README.md` and `58d45eb` added the behaviour comments |
| Consumer pinning mechanism | Yes, implicitly | Pin a commit hash; the single remote `origin` supplies `main` and no alternate versions |

The practical risk is worth stating plainly. Because the observable contract is 14 constant bytes, an incompatible change would be a change to that literal or to its terminator — and nothing in the system would announce it: no version field, no changelog and no test. A consumer that requires version assurance must pin a commit hash and verify the payload by byte comparison, which Table 6.3-3 already identifies as the only assertion available. Section 6.3.3.5 treats the same gap as an error-handling problem, since silent output drift is a versioning failure with status 0.

#### 6.3.2.6 Documentation Standards

The system's only interface documentation is one comment line above each output statement, added uniformly in commit `58d45eb`: a Javadoc block at `hello.java:2`, a JSDoc block at `hello.js:1`, and a `#` comment at `hello.py:1`, each stating that the program prints `Hello, World!` to standard output. That is the whole documentation set. Table 6.3-9 states each standard artifact an interface would normally ship and what substitutes for it.

| Documentation artifact | Present | Substitute |
|---|---|---|
| Interface description (OpenAPI, AsyncAPI, `.proto`, JSON Schema) | No | The one-line comment in each file, in that language's idiom |
| README or getting-started guide | No | Deleted in commit `0664094`; invocation must be inferred from the file names and language conventions |
| Reference documentation for consumers | No | The source itself — all 10 lines, readable in full |
| Changelog or release notes | No | `git log` messages, six commits in total |
| Usage examples | No | The invocation commands implied by each runtime: `java hello.java`, `node hello.js`, `python3 hello.py` |
| Style, lint or doc-generation configuration | No | None; no configuration file of any kind exists in the checkout |

Two consequences follow for an integrator. The documented contract and the executable behaviour are colocated, which makes verification cheap — compare stdout with the comment directly above the statement — but also means the comment is the only specification and a corrupted comment would mislead rather than detect. And no documentation is machine-readable, so any pipeline that wants to validate the contract must embed the expected bytes itself; digest `bea8252ff4e80f41719ea13cdf007273` is the value both runnable artifacts produce.


### 6.3.3 Message Processing

The system processes no messages. It produces one constant line per run and consumes nothing: no message is received, deserialized, routed, transformed, acknowledged, retried, deduplicated or dead-lettered, because no message type, envelope or broker exists. What the template calls message processing reduces here to two question sets — how a fixed payload reaches a consumer, and how a failure of that delivery becomes visible — and both are answered by the operating-system pipe plus the process exit status. The five areas below record the absence and the substitute for each.

A concrete illustration of how little messaging machinery exists: the payload carries no type, key, timestamp, identifier or content marker, so a consumer that receives lines from several concurrent runs cannot attribute one to its producer. Ten concurrent `python3 hello.py` invocations produced ten correct lines in 19 ms of wall time, indistinguishable from one another in the merged stream.

#### 6.3.3.1 Event Processing Patterns

No event processing exists. No artifact declares an event, emits one with a type or key, publishes to a topic, subscribes to one, or handles a callback. The sweep for `event`, `topic`, `queue`, `kafka` and `rabbit` returns zero matches, and no dependency manifest exists from which a messaging client could be resolved. Table 6.3-10 tests each event-processing element.

| Event-processing element | Present | What stands in its place |
|---|---|---|
| Event type, schema or envelope | No | A constant byte string on fd 1; the only "type" is implicit in which artifact ran |
| Producer and its dispatch mechanism | Partly | The single output statement — `System.out.println` at `hello.java:4`, `console.log` at `hello.js:2`, `print` at `hello.py:2` |
| Consumer, subscriber or handler registry | No | Whatever process the caller attached to the stream; the repository registers nothing |
| Event routing or filtering | No | None; every run writes unconditionally, and no conditional exists in any file to filter on |
| Delivery semantics (at-least-once, at-most-once) | Not declared | Unacknowledged and unrepeated: one write, then exit. A lost write is not retried, so the effective guarantee is best-effort |
| Ordering or correlation identifier | No | Arrival order at the consumer only; no timestamp, run identifier or sequence number is transmitted |
| Idempotency key or deduplication | No | None; each invocation is a fresh process with no memory of prior runs, so a duplicate run is indistinguishable from a first |
| Dead-letter handling or event replay | No | None; a failed run leaves no record to replay |

The pattern that honestly describes the system is *fire-and-forget notification on a stream*: the producer writes once, never learns whether the bytes were read, and terminates. That is adequate for the artifacts' purpose — proving a toolchain runs — but it means any event-driven composition must supply its own envelope, correlation and acknowledgement around the invocation. Section 6.3.3.5 lists what such a wrapper must detect, since the system itself detects nothing.

#### 6.3.3.2 Message Queue Architecture

No queue architecture exists at any layer: no broker, no queue, no topic, no partition, no offset, no consumer group, no delivery acknowledgement, no redelivery, no visibility timeout. There is also no producer or consumer component that would use one, and no configuration file in which a broker address could be recorded. Table 6.3-11 records each queue-architecture element against its substitute.

| Queue-architecture element | Present | Substitute and its limit |
|---|---|---|
| Broker or message-oriented middleware | No | The operating system's anonymous pipe between processes |
| Queue, topic or partition | No | One stream per process, discarded when the process exits and the last reader closes it |
| Buffer capacity and depth | Implicit | A pipe buffer of 65,536 bytes measured on this host (`F_GETPIPE_SZ`), holding the 14-byte payload with room to spare |
| Acknowledgement and redelivery | No | None; the write either lands in the buffer or the process fails, and nothing resends it |
| Consumer groups, offsets or replay | No | None; once the stream is drained and closed the bytes are gone, and no offset exists to resume from |
| Dead-letter queue | No | None; a failure surfaces only as stderr text and a non-zero exit status |
| Persistence and durability | No | None; nothing is written to disk, and `git status` is clean after repeated runs |

Because the payload is 14 bytes and the pipe buffer is 65,536, a measured single run with a consumer that never read still completed in 10.5 ms with exit status 0, leaving `Hello, World!\n` in the buffer for a later reader. In practice, therefore, the absence of a queue costs nothing for one invocation: the kernel provides the only buffering required. What the absence does mean is that there is no durable staging, no work distribution and no replay — a consumer that never reads never sees the line, and no component anywhere notices.

#### 6.3.3.3 Stream Processing Design

The system writes to a stream but performs no stream processing: it opens no input stream, reads no record, maintains no window, watermark, offset or checkpoint, and applies no operator chain. The only stream in the architecture is the outbound one, and it carries one record per process. Table 6.3-12 states each stream-processing element.

| Stream-processing element | Present | Substitution or measured behaviour |
|---|---|---|
| Input stream, subscription or source connector | No | None; stdin is not read — `echo PAYLOAD \| python3 hello.py` printed the unchanged line |
| Record or message format on the wire | Bare bytes | 14 ASCII bytes terminated by `\n`, verified with `od -c`; no framing header, no length prefix |
| Buffering | Runtime-managed | CPython block-buffers fd 1 when it is a pipe, so bytes appear at flush or interpreter shutdown rather than at the call; Node.js writes through immediately |
| Windowing, aggregation or stateful operators | No | None; no state exists between records or between runs |
| Checkpointing, offset commit or exactly-once semantics | No | None; nothing is persisted, so there is no position to commit |
| Parallelism within a stream | No | One record per process; parallelism means more processes, since no `thread`, `async` or worker call exists in any file |
| Back-pressure signalling | No | None between producer and consumer; the kernel pipe buffer is the only coupling point |

One precision matters for anyone sizing a consumer. Sections 5.1.2 (component R-04), 5.2.6 and 6.1.4.1 record that a consumer which stops draining stalls a run with no timeout — a genuine exposure, but one that requires the pipe buffer to fill. A single 14-byte payload cannot fill a 65,536-byte buffer, and the run measured above exited 0 with no reader attached at all. The stall therefore belongs to sustained repeated writes into a full pipe, not to one invocation. The latency effect an integrator will actually meet is the opposite one: buffered delivery, where the bytes arrive at process exit rather than when the statement executed.

#### 6.3.3.4 Batch Processing Flows

No batch job exists in the repository: no job definition, no scheduler, no step, no input file, no checkpoint and no completion marker. The only batch pattern available is a caller-side loop that invokes the artifact repeatedly, and each iteration is an independent process that starts cold. Table 6.3-13 records the properties of that pattern with the measurements behind each.

| Batch property | Value | Measured evidence |
|---|---|---|
| Unit of work | One complete process per line, with a full runtime start-up each time | 10 sequential `python3 hello.py` runs in 118 ms; 10 sequential `node hello.js` runs in 225 ms |
| Ordering requirement | None; iterations are safe in any order or concurrently | No artifact reads or writes shared state |
| Idempotency | Every iteration produces identical bytes and status | All runs yielded digest `bea8252ff4e80f41719ea13cdf007273`, status 0 |
| Partial-failure semantics | A failing iteration affects only itself; there is no cursor or marker, so recovery re-runs the whole batch | No state file, offset or checkpoint exists |
| Parallel execution | Available at the caller; no in-system concurrency | 10 concurrent `python3` runs completed in 19 ms wall (versus 118 ms sequential) and produced 10 lines |
| Throughput planning | About 85 runs/s per core for the Python artifact, about 45 for the Node.js artifact on this host | Derived from 11.8 ms and 22.5 ms per-run wall time |

The flow is therefore linear in the number of invocations, with runtime start-up as the dominant constant, and it is safe to parallelise because instances share nothing. Two caveats belong with it: modules evaluated twice do not double the output — `node -e "require('./hello.js'); require('./hello.js')"` printed the line once, because the module cache returns the second load — so repetition must be expressed by the caller as a loop over processes or an explicit in-process loop; and a batch has no way to distinguish a missing line from a slow one, since no timestamp, sequence number or completion marker is emitted. Section 4.4.3 records the same flow from the workflow perspective.

#### 6.3.3.5 Error Handling Strategy

No artifact contains an error-handling construct: zero matches for `try`, `catch`, `except`, `throw` and `finally`, and no conditional to branch on a failure. The strategy is therefore entirely the runtime's and the caller's — *fail fast, report on stderr, exit non-zero* — and it is uniform only insofar as each runtime behaves similarly. Table 6.3-14 records each failure class with the signal measured on this host and the action an integrating consumer must take.

| Failure class | Signal observed | Consumer action required |
|---|---|---|
| Malformed source (parse or compile rejection) | Exit 1; 0 bytes on stdout; traceback for CPython, caret diagnostic for Node.js | Fail the step and restore the file from git; do not retry, since the same bytes are rejected identically |
| Missing source file | Exit 2 from CPython with `can't open file` on stderr; 0 bytes on stdout | Fix the path; the artifact cannot distinguish this from a code fault by exit status alone |
| Runtime executable absent | Exit 127 from the shell with `command not found`; 0 bytes on stdout | Treat as a host provisioning fault, not a code fault, and install the runtime |
| Output drift (wrong bytes, exit 0) | No signal at all | Compare stdout with `Hello, World!` or with digest `bea8252ff4e80f41719ea13cdf007273`; status 0 is necessary but not sufficient |
| Lost write, non-draining consumer | None in-system; the line sits in the pipe buffer | Bound the invocation and verify the bytes downstream rather than trusting the exit status |

Three properties of this strategy determine how a consumer must be built. Detection is external: nothing in the system retries, falls back, logs a structured record, emits a metric or raises an alert, so the only reaction available is the caller's. Statuses are coarse: four distinct numbers — 0, 1, 2 and 127 — carry every outcome, so a consumer must classify by both status and stderr text. And the dangerous class is silent: output drift and a buffered-but-undelivered line both pass with status 0, which is why verification of the payload, not of the status, is the integration requirement. Section 4.7 documents the same taxonomy from the operational angle, and Section 5.4.3 from the architectural one.


### 6.3.4 External Systems

The system connects to no external system at run time. Section 3.4 establishes that every service category in the default technology stack — Auth0 as identity provider, AWS for compute, storage, queues and secrets, APM and error tracking, messaging providers, analytics and CDN — is absent, with GitHub appearing only as the source host. Section 5.1.4 records the same finding as five host-level integration points. This sub-section states what those absences mean for the four areas the template asks about, and defers the per-dependency detail to the register in Section 6.3.6.

#### 6.3.4.1 Third-Party Integration Patterns

No third-party integration pattern is implemented. There is no SDK, no HTTP client, no webhook registration, no OAuth flow, no API key, no endpoint configuration, no retry-with-backoff against a remote service, no circuit breaker and no fallback provider. The sweep for `http`, `url`, `fetch`, `token`, `auth` and `oauth` returns zero matches across all three files, and no dependency manifest exists from which any client library could be resolved — so, unlike a system that merely leaves a client unused, there is no mechanism here by which a third-party call could be made at all. Table 6.3-15 tests the recognised integration patterns.

| Third-party integration pattern | Present | Basis in the repository |
|---|---|---|
| Direct API call from application code | No | No URL literal, HTTP verb, request builder or response parser in any file |
| Vendor SDK or client library | No | No manifest, lockfile or vendored directory; the only API surface is `System.out.println`, `console.log` and `print` |
| Webhook or callback subscription | No | No listener, route, registration or signature-verification code exists |
| Delegated authentication (OAuth/OIDC/SAML) | No | No issuer, audience, client identifier, redirect URI or claim handling |
| Managed platform service (queue, storage, secrets) | No | No cloud SDK, region, account or resource identifier, and no infrastructure descriptor (Section 3.6.2) |
| Telemetry or error-reporting export | No | No SDK, DSN, exporter or collector configuration; the only outcome is the exit status, which nothing reports |
| File-based exchange (drop, pickup, transfer protocol) | No | No file is read except the source at start-up, and none is written; `git status` is clean after repeated runs |
| Source distribution over a remote | Yes | The `origin` remote carries the three source files over the git protocol; no package is published from it |

The single pattern in use is source distribution, and it operates at build/deploy time by a human or CI step rather than at run time by the program. The practical consequence for an integrator: this system is a leaf, not a hub. It calls nothing, so it can be composed anywhere without credential provisioning, egress rules, allow-listing or vendor onboarding — which also means it cannot be extended into an integration point without adding a client, a credential store and a failure policy that do not exist today.

#### 6.3.4.2 Legacy System Interfaces

No legacy interface exists, because no predecessor system exists. The repository holds no migration script, deprecation notice, compatibility shim, adapter, façade, version-suffixed module or feature flag; the sweep for `version` returns zero matches, and `git log` shows six commits that create the three samples rather than modify an earlier system. Table 6.3-16 records each legacy-interface element.

| Legacy-interface element | Present | Evidence |
|---|---|---|
| Predecessor system or prior implementation | No | Commit `c9bac6c` is the initial commit; nothing earlier exists to have come from a legacy system |
| Migration, conversion or reconciliation job | No | No script, SQL file, mapping table or data-transfer descriptor in the checkout |
| Adapter, shim or compatibility layer | No | Each file is self-contained with zero imports; nothing translates between two conventions |
| Versioned coexistence (v1 and v2 side by side) | No | One artifact per language, no version suffix, no routing between generations |
| Legacy protocol bridge (file transfer, message broker, fixed-width record, SOAP) | No | No parsing, no serialization, no connection of any kind |
| Operating-system interface conventions | Yes | argv, `PATH` resolution, exit status and inherited standard streams — the oldest and most stable interface the system uses |

The one interface in this category with real durability is the host operating system's: `PATH` lookup, argv passing, inherited file descriptors and the wait status. Those conventions predate the artifacts by decades and are not owned or versioned by the repository, which is why the system remains portable across runtime versions and hosts. Everything a legacy-system integration normally handles — data-format translation, dual-run coexistence, cut-over sequencing — has no subject here, and an integrator replacing these artifacts with a real application would be starting an integration programme rather than extending one.

#### 6.3.4.3 API Gateway Configuration

No API gateway, ingress controller, reverse proxy, load balancer or route table exists, and none could apply: a gateway mediates HTTP traffic to upstream services, and this system exposes no protocol a gateway can proxy. There is no port bound, no virtual host, no route, no upstream target and no TLS certificate. Table 6.3-17 records each gateway function against its state here.

| Gateway function | Present | Consequence |
|---|---|---|
| Ingress, listener and TLS termination | No | Nothing accepts network connections; a gateway would have no upstream listener to front |
| Routing and path-based dispatch | No | The artifact is selected by a filesystem path in argv, so routing happens in the caller's command line |
| Authentication and authorization offload | No | There is no request to carry a credential and no principal to forward |
| Rate limiting and quota enforcement | No | No counter or shared state exists for a gateway to consult; limits are caller-side (Section 6.3.2.4) |
| Request and response transformation | No | The payload is constant, and the response is 14 bytes plus an exit status |
| Observability — access logs, metrics, tracing | No | Nothing exports a metric or trace for a gateway to collect (Section 5.4.1) |
| Version-based routing | No | No version identifier exists to route on (Section 6.3.2.5) |

If a pipeline chooses to place these artifacts behind a gateway, the gateway can only wrap a process invocation — spawning the runtime and returning stdout — which makes it an application-level adapter, not a gateway configuration in the conventional sense. No such wrapper exists in the repository, and Section 6.1.2.5 already explains why a caller-side guard keyed on the exit status is the only protection worth building.

#### 6.3.4.4 External Service Contracts

No external service contract is negotiated, recorded or versioned anywhere in the checkout: no SLA, SLO, rate agreement, quota, support term, deprecation window or schema commitment. What exists instead is a set of implicit contracts with the host environment, each satisfied by a public, stable runtime API. Table 6.3-18 states each contract's direction and the signal that a breach has occurred; Section 6.3.6 carries the fuller register with versions and invocation forms.

| External dependency | Contract the system relies on | Direction | Breach signal |
|---|---|---|---|
| CPython 3 interpreter | Executes a module-level statement and supplies built-in `print`; block-buffers fd 1 when it is a pipe | Inbound: 68-byte module in; outbound: 14 bytes, status, stderr | Exit 2 for a missing file, exit 1 for rejected source, exit 127 if absent |
| Node.js runtime | Executes a top-level script and supplies the global `console` object | Inbound: 80-byte script in; outbound: 14 bytes, status, stderr | Exit 1 for rejected source, exit 127 if absent |
| JDK 11+ source launcher | Reads a `.java` file, compiles it in memory, invokes `main`, discards the compiled form | Inbound: 173-byte source in; outbound: 14 bytes, status, diagnostics | Exit 127 on this host, where no JDK is installed; non-zero on compile rejection |
| Stdout consumer (shell, pipe, CI step) | Drains fd 1 and observes end-of-stream at process exit | Outbound only: 14 bytes, then EOF | None — a non-draining consumer produces no signal, and one run still completes (Section 6.3.3.3) |
| Git remote `origin` | Serves and accepts the three source files; no tags, releases or packages | Bidirectional at clone/fetch time only | Not observable from the repository; a consumer pins a commit hash because no version exists |

Three consequences follow for anyone relying on these contracts. No version is pinned, so a host may install a different release line than the one previously used, and recovery would silently change the runtime. No availability commitment exists, so the dependency is simply assumed present — and the assumption fails as exit 127. And no contract is testable from inside the system: a breach appears only as an exit status or a runtime diagnostic, which is the same detection boundary Section 6.3.3.5 records for message failures.


### 6.3.5 Integration and Message Flow Diagrams

The three diagram types the specification requires are provided below. Each is drawn honestly at the layer where integration actually occurs — the operating-system process boundary — and each marks the hops a conventional integration diagram would show but this system does not have. Reading them together gives the complete picture: one-way flow from a caller through a runtime to a stream and a status, with every peer-to-peer edge absent.

#### 6.3.5.1 Integration Flow Diagram

Diagram 6.3-1 shows the whole integration surface of the system. Solid edges are real data paths supplied by the operating system; dotted edges terminate at components that do not exist.

**Diagram 6.3-1 — Integration flow: caller, process contract, artifacts, and the absent external peers.**

```mermaid
flowchart LR
    subgraph CallerZone["Caller zone - outside the repository"]
        CMD["Command line<br/>runtime plus source path"]
        WRAP["Caller-side wrapper<br/>supplies correlation, timeout, verification"]
    end
    subgraph BoundaryZone["Integration boundary - operating-system process contract"]
        ARGV["argv: executable and source path"]
        FD1["fd 1: stdout, 14 bytes then EOF"]
        FD2["fd 2: stderr, empty on success"]
        STAT["exit status: 0, 1, 2 or 127"]
    end
    subgraph ArtifactZone["Repository artifacts - one process per run"]
        JAVAF["hello.java<br/>173 bytes"]
        JSF["hello.js<br/>80 bytes"]
        PYF["hello.py<br/>68 bytes"]
    end
    subgraph AbsentZone["External peers that do not exist"]
        NOAPI["No HTTP, gRPC or SOAP endpoint"]
        NOMQ["No broker, queue or topic"]
        NODB["No database, cache or object store"]
        NOIDP["No identity provider or credential"]
        NOSAAS["No third-party SaaS, SDK or webhook"]
    end
    CMD --> ARGV
    ARGV --> JAVAF
    ARGV --> JSF
    ARGV --> PYF
    JAVAF --> FD1
    JSF --> FD1
    PYF --> FD1
    JAVAF --> FD2
    JSF --> FD2
    PYF --> FD2
    JAVAF --> STAT
    JSF --> STAT
    PYF --> STAT
    FD1 --> WRAP
    FD2 --> WRAP
    STAT --> WRAP
    JAVAF -.->|"no outbound call"| NOSAAS
    JSF -.->|"no outbound call"| NOAPI
    PYF -.->|"no outbound call"| NOMQ
    WRAP -.->|"nothing to persist"| NODB
    CMD -.->|"no client identifier or token"| NOIDP
```

Every solid edge in the diagram exists in the committed source or was observed by execution. The dotted edges are the diagram's substance: nothing in the repository can originate a call to an external peer, so the five absent components cannot be reached by any code path. The consequence for an integrator is that the entire integration contract fits in one line — invoke the process, read fd 1, read the status.

#### 6.3.5.2 API Architecture Diagram

Diagram 6.3-2 presents the API as the layered contract of Table 6.3-4, showing the five layers that exist and the five that have no implementation. It is an architecture diagram of an API that is entirely local: no network leg, no gateway hop, no authentication handshake.

**Diagram 6.3-2 — API architecture: the process-invocation contract stack and the unimplemented layers.**

```mermaid
flowchart TD
    CLIENT["Caller: shell, CI job step or supervisor"] --> L1
    subgraph ContractStack["Process-invocation contract - the complete API surface"]
        L1["Invocation layer<br/>argv and PATH resolution"]
        L2["Transport layer<br/>inherited file descriptor"]
        L3["Framing layer<br/>one line then end-of-stream"]
        L4["Encoding layer<br/>ASCII bytes, no charset marker"]
        L5["Schema layer<br/>one-line comment per artifact"]
        L1 --> L2
        L2 --> L3
        L3 --> L4
        L4 --> L5
    end
    subgraph MissingLayers["Layers with no implementation"]
        M1["Authentication<br/>no credential or handshake"]
        M2["Authorization<br/>no principal or policy"]
        M3["Rate limiting<br/>no quota or rejection"]
        M4["Version negotiation<br/>no version identifier"]
        M5["Machine-readable documentation<br/>no schema, OpenAPI or AsyncAPI"]
    end
    L5 --> VERIFY["Consumer obligation<br/>verify 14 bytes and classify exit status"]
    L1 -.-> M1
    L2 -.-> M2
    L3 -.-> M3
    L4 -.-> M4
    L5 -.-> M5
    VERIFY --> PASS["Contract satisfied: bytes equal Hello, World!"]
    VERIFY --> BREACH["Contract breached: drift or failure<br/>caller classifies and acts"]
```

The asymmetry the diagram captures is that the supplied layers are all mechanical — argv, a descriptor, a newline, ASCII, a comment — while every layer that would establish trust, fairness or compatibility is missing. Those five missing layers are exactly the obligations the caller inherits, as Sections 6.3.2.2 through 6.3.2.6 detail.

#### 6.3.5.3 Message Flow Diagram

Diagram 6.3-3 follows a single payload from the statement that formats it to the consumer that verifies it, with the messaging machinery that is absent attached to the point where it would have appeared. The kernel pipe buffer is the only thing between producer and consumer; there is no intermediate hop.

**Diagram 6.3-3 — Message flow: one payload, one buffer, one consumer, and the absent messaging machinery.**

```mermaid
flowchart LR
    subgraph ProducerZone["Producer: one run"]
        P1["Runtime materialises the constant literal"]
        P2["Formatted write to fd 1<br/>14 bytes plus newline"]
        P1 --> P2
    end
    subgraph BufferZone["Transport: kernel pipe buffer"]
        B1["Anonymous pipe<br/>65536 bytes measured"]
        B2["Holds payload until a reader drains it"]
        B1 --> B2
    end
    subgraph ConsumerZone["Consumer: caller-owned"]
        C1["Reads until EOF at process exit"]
        C2["Verifies bytes and checks exit status"]
        C1 --> C2
    end
    subgraph AbsentMessaging["Messaging machinery that does not exist"]
        A1["No broker, topic or partition"]
        A2["No acknowledgement or redelivery"]
        A3["No offset, replay or dead-letter queue"]
        A4["No correlation or sequence identifier"]
    end
    P2 -->|"single unacknowledged write"| B1
    B2 -->|"drain on read"| C1
    P2 -.->|"no receipt returns"| A2
    B2 -.->|"no position recorded"| A3
    C2 -.->|"no identifier to correlate"| A4
    C1 -.->|"nothing routes the payload"| A1
```

The measured behaviour behind the buffer node is worth restating because it bounds the risk: with a 65,536-byte pipe capacity, a child process writing 14 bytes exited 0 in 10.5 ms with no reader attached at all, leaving `Hello, World!\n` buffered for a later reader. Buffering therefore never fails for a single invocation; what the absent machinery costs is durability, acknowledgement and attribution, not delivery.

#### 6.3.5.4 Sequence Diagrams for Key Flows

Three flows carry the whole integration story: a successful invocation, a failed invocation with caller-side classification, and a caller-driven batch. They are shown below in the order a consumer encounters them.

**Diagram 6.3-4 — Key flow 1: successful invocation, from command line to verified payload.**

```mermaid
sequenceDiagram
    autonumber
    participant OP as Operator or CI step
    participant SH as Shell
    participant RT as Language runtime
    participant PB as Kernel pipe buffer
    participant CN as Consumer
    OP->>SH: python3 hello.py
    SH->>SH: resolve python3 on PATH
    SH->>RT: create process with inherited descriptors
    RT->>RT: compile module and execute the print statement
    RT->>PB: write Hello, World! and a line feed, 14 bytes
    RT-->>SH: terminate normally
    SH-->>OP: report exit status 0
    CN->>PB: read until end-of-stream
    PB-->>CN: deliver 14 bytes
    CN->>CN: compare digest bea8252ff4e80f41719ea13cdf007273
    Note over RT,PB: stderr stays empty, and no socket, credential<br/>or remote endpoint is touched at any point
```

**Diagram 6.3-5 — Key flow 2: failed invocation, the four exit statuses, and the caller's classification.**

```mermaid
sequenceDiagram
    autonumber
    participant CN as Consumer
    participant SH as Shell
    participant RT as Language runtime
    CN->>SH: invoke the artifact
    alt runtime executable absent
        SH-->>CN: exit 127 with command not found on stderr
        CN->>CN: classify as host provisioning fault
    else source file missing
        RT-->>CN: exit 2 with can't open file on stderr
        CN->>CN: classify as path fault
    else source rejected by parse or compile
        RT-->>CN: exit 1, traceback or caret diagnostic on stderr
        CN->>CN: classify as code fault, restore from git, do not retry
    else accepted and executed
        RT-->>CN: exit 0 with 14 bytes on stdout
        CN->>CN: still verify the bytes, since drift also exits 0
    end
    Note over CN: every classification happens in the caller, because<br/>no artifact contains a branch, retry or handler
```

**Diagram 6.3-6 — Key flow 3: caller-driven batch, with the merged stream and the absent correlation.**

```mermaid
sequenceDiagram
    autonumber
    participant LO as Caller loop
    participant P1 as Process 1
    participant P2 as Process 2
    participant PN as Process N
    participant MERGE as Merged stream
    LO->>P1: spawn runtime with the source path
    LO->>P2: spawn runtime with the source path
    LO->>PN: spawn runtime with the source path
    Note over LO,P1: 10 concurrent python3 runs<br/>completed in 19 ms wall, versus 118 ms sequential
    P1-->>MERGE: 14 bytes, exit 0
    P2-->>MERGE: 14 bytes, exit 0
    PN-->>MERGE: 14 bytes, exit 0
    MERGE-->>LO: lines in arrival order only
    Note over LO,MERGE: no sequence number, timestamp or run identifier<br/>so a line cannot be attributed to a process
```

A fourth flow deserves a note even though it has no visible interaction: output drift. If the committed literal or its terminator changes, the run still exits 0 and writes a syntactically valid line, so none of the sequence diagrams above would reveal it. The only detection is the byte comparison shown in Diagram 6.3-4, which is why that step is drawn as part of the successful flow rather than as an optional extra.


### 6.3.6 External Dependency Register

The system's complete external dependency set is five items, none of which the repository declares, pins or configures. Table 6.3-19 is the register: what each dependency is, the release observed or required, the contract the artifacts rely on, and the signal a breach produces.

| External dependency | Release observed or required | Contract relied on | Breach signal |
|---|---|---|---|
| CPython 3 interpreter (`python3`) | 3.12.3 on this host; no version pinned or declared anywhere | Runs `hello.py` (68 bytes) as a module, supplies built-in `print`, block-buffers fd 1 when it is a pipe | Exit 127 when absent; exit 1 on a rejected source; exit 2 on a missing file |
| Node.js runtime (`node`) | v22.23.5 on this host; no version pinned | Executes `hello.js` (80 bytes) as a script and supplies the host global `console` | Exit 127 when absent; exit 1 with a caret diagnostic on a rejected script |
| JDK 11+ single-file source launcher (`java`) | Not installed on this host, so nothing was measured; JDK 11 or later required by the `java hello.java` form | Reads `hello.java` (173 bytes), compiles in memory, invokes `Hello.main`, discards the compiled class | Exit 127 today; non-zero with compiler diagnostics if the source is rejected |
| Standard-output consumer (shell, pipe, CI job step) | Caller-supplied; no version concept | Drains fd 1 and treats end-of-stream at process exit as the end of the payload | None in-system — a non-draining reader produces no signal, and one run still completes into the pipe buffer |
| Git remote `origin` | `github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git`, no tags and no releases | Serves and accepts the three source files; the only distribution channel for the system | Not observable from inside the repository; a consumer must pin commit `58d45eb` or accept `main` |

Three properties of that register matter more than the individual rows. No dependency is pinned: the repository holds no manifest, lockfile, `.tool-versions`, `.nvmrc` or container image, so any host may satisfy a row with a different release line and the system has no way to notice. No dependency is declared: a new integrator learns the requirements only by reading the three source files or by observing exit 127. And no dependency is substitutable: the three runtimes are not interchangeable for the artifact that needs each one, so a missing JDK cannot be covered by the working CPython interpreter without changing which toolchain is being exercised.

The environment also supplies the transport itself — the anonymous pipe whose 65,536-byte capacity was measured — and the shell that performs `PATH` resolution. Both are operating-system facilities rather than external services, so they appear in the diagrams of Section 6.3.5 but not as dependencies above.

**Dependencies that do not exist.** Stated explicitly because their absence is what makes this an integration-architecture finding rather than an omission: no package registry or artifact repository (no manifest exists to publish from), no third-party HTTP API, no identity provider or credential store, no database, cache or object store, no message broker, no telemetry, metrics or log-collection backend, no container registry, and no cloud service of any kind. Section 3.4 reaches the same conclusion from the technology-stack angle, and the keyword sweep in Section 6.3.1 is the evidence.

**Obligations the dependency set transfers to the integrator.** Because nothing is declared or enforced in the repository, five obligations must be discharged outside it. Table 6.3-20 states each with the reason and the evidence that no in-system mechanism exists.

| Obligation | Why it cannot be met in the repository | Evidence | Where it must live |
|---|---|---|---|
| Provision and record the runtime versions | Nothing declares a required version, and no version string appears in any file | No manifest, lockfile or `.tool-versions`; 0 tags | Host image, CI image or provisioning script |
| Bound every invocation in time | No artifact sets a timeout, alarm or deadline | No such construct in any file; the write is the last action before exit | Caller's `timeout`, job limit or supervisor |
| Verify the payload, not just the status | Output drift exits 0 and is invisible to every in-system signal | 14-byte payload, digest `bea8252ff4e80f41719ea13cdf007273` | Consumer's assertion step |
| Attach correlation and ordering | Nothing emits a run identifier, timestamp or sequence number | No metadata on the stream (Section 6.3.3.1) | Wrapper around the invocation |
| Pin the source revision | No tag, release or version identifies which behaviour a consumer holds | `git tag -l` returns 0; identity is the commit hash | Consumer's dependency record, e.g. a pinned commit |

The register therefore doubles as the integration checklist for this system: provision three runtimes, bound and correlate each invocation, verify 14 constant bytes, and pin a commit. Everything else an integration architecture normally specifies has no subject here.


### 6.3.7 References

- `hello.java` — the Java artifact (6 lines, 173 bytes): Javadoc at line 2, `public static void main(String[] args)` at line 3, `System.out.println("Hello, World!")` at line 4. Establishes the only outbound call the system makes, the unused `args` parameter that proves argv is not a contract, and the JDK 11+ source-launcher dependency recorded in Section 6.3.6.
- `hello.js` — the Node.js artifact (2 lines, 80 bytes): JSDoc at line 1, single top-level `console.log("Hello, World!")` at line 2. Establishes the script entry model, the sole occurrence of the token `log` in the corpus, the host-provided `console` dependency, and the module-cache behaviour that makes double `require` print once.
- `hello.py` — the CPython artifact (2 lines, 68 bytes): `#` comment at line 1, module-level `print("Hello, World!")` at line 2. Establishes the cheapest measured invocation path (11.8 ms per run) and the exit-code taxonomy (1 for rejected source, 2 for a missing file) used in Sections 6.3.3.5 and 6.3.5.4.
- `/` (repository root, path `""`) — the entire system: three files and no sub-folder, manifest, configuration, build file, CI workflow, deployment descriptor or documentation; establishes every absence recorded in Sections 6.3.1, 6.3.2 and 6.3.4.
- `.git/` — git metadata: six commits (`c9bac6c`, `0cffdc1`, `b16b93a`, `a64c831`, `0664094`, `58d45eb`), 0 tags, one `origin` remote and a clean working tree; establishes the versioning finding in Section 6.3.2.5, the deleted `README.md` cited in Section 6.3.2.6, and the source-distribution contract in Section 6.3.6.
- Executed verification on this host (CPython 3.12.3, Node.js v22.23.5, no JDK installed) — `python3 hello.py` and `node hello.js` producing 14 bytes with digest `bea8252ff4e80f41719ea13cdf007273` and status 0; ignored stdin, argv and environment variables; sequential timings of 118 ms per 10 Python runs and 225 ms per 10 Node.js runs; 10-way parallel batch in 19 ms; failure exits 0/1/2/127; pipe capacity 65,536 bytes with a child exiting 0 in 10.5 ms with no reader; and `java hello.java` returning 127. The source of every measurement in Sections 6.3.2.4, 6.3.3 and 6.3.5.
- Cross-referenced specification sections: 1.2 System Overview (artifact inventory and absent enterprise integration), 3.4 Third-Party Services (no service integration, no secrets, no network egress), 4.4 Integration Workflows (process-boundary integration surface and the absent API and event mechanisms), 5.1 High-Level Architecture (external integration points and the four operating-system interfaces), 5.4 Cross-Cutting Concerns (absent observability, logging, authentication and service levels), 6.1 Core Services Architecture (absent inter-service communication and the single synchronous process-invocation pattern).
- No web sources were used; every statement in this section rests on the committed files and the executed measurements listed above.


## 6.4 Security Architecture

### 6.4.1 Applicability Determination

**Detailed Security Architecture is not applicable for this system.**

The repository contains three single-file programs at its root — `hello.java` (6 lines, 173 bytes), `hello.js` (2 lines, 80 bytes) and `hello.py` (2 lines, 68 bytes), 321 bytes over 10 lines in total — and nothing else. `find` outside `.git` returns no other file, no sub-folder exists, and `git ls-files` reports exactly those three paths. Each program is started by a caller, writes the constant 14-byte line `Hello, World!` to standard output, and exits 0. There is no user, no credential, no protected resource, no network listener, no stored data and no configuration. A security architecture describes how a system establishes identity, decides access, protects data in transit and at rest, and records what happened; this system does none of those things because it has no subject for any of them.

The determination rests on executed checks, not on an inference from missing file names:

- Every line of committed source was read. All 10 lines contain one output statement each, no input statement, and no conditional.
- A case-insensitive sweep of all three files for `auth`, `token`, `password`, `secret`, `credential`, `encrypt`, `decrypt`, `tls`, `ssl`, `certificate`, `http://`, `https://`, `socket`, `session`, `cookie`, `login`, `jwt`, `oauth`, `hash`, `salt`, `permission`, `role`, `acl`, `sanitiz`, `escape`, `input`, `env`, `getenv`, `open(`, `read`, `write`, `file`, `net`, `sql`, `exec`, `eval` and `System.loadLibrary` matched exactly one line: `hello.java:3`, where `String[] args` is declared. No authentication, authorization, cryptographic, transport-security, storage or dynamic-loading code exists anywhere.
- Executed runs show every inbound channel is ignored, including a secret-bearing one: `echo SECRET_PAYLOAD | python3 hello.py` and `FOO_TOKEN=secret node hello.js --password=hunter2` each printed the unchanged line and exited 0. No secret reaches a sink, and none is echoed.
- Repository metadata was inspected for the security-relevant controls a source repository can carry: no `.gitignore`, `.gitattributes`, `.env` file, hook or scanning configuration exists (Section 3.6.1 records the same absence for tooling).

Table 6.4-1 tests each prerequisite a security architecture presupposes.

| Security prerequisite | Present | Evidence in the repository |
|---|---|---|
| An identity — user, service principal, client or machine identity | No | No user model, login, credential or identity claim in any file; the only identity is the operating-system user that starts the process |
| An access decision over a protected resource | No | The sole operation is an unconditional write of a constant to a file descriptor the caller already holds open; no conditional exists in any file |
| A secret, key, certificate or credential to manage | No | No key material, certificate, DSN or password appears in the checkout; the sweep for `secret`, `token` and `credential` returns zero matches |
| A network transport to secure | No | No socket, URL literal or HTTP client; both runnable artifacts complete with no network access, so the set works air-gapped |
| Stored or transmitted data to protect | No | Nothing is read except the source file at start-up and nothing is written; `git status --porcelain` is empty after repeated runs |
| A tamper-evident audit record | No | No logging framework, no audit event, no structured record; the nearest artefacts are the git commit log and whatever the caller's harness captures |
| A policy enforcement point | No | No interceptor, middleware, filter, handler chain or framework — there is no dispatch layer through which a policy could be enforced |

Because every prerequisite is absent, the constructs the remainder of this section would ordinarily describe have no implementation in this codebase to document. Fabricating them would misrepresent the system. Each requested area is therefore answered in the only form the evidence supports: the architectural fact that stands in its place, and the obligation that fact transfers to whoever runs or composes the artifacts. Table 6.4-2 maps that treatment.

| Requested area | Finding in this repository | Mechanism that substitutes for it | Documented in |
|---|---|---|---|
| Authentication framework — identity, MFA, sessions, tokens, passwords | No authentication of any kind, and no subject to authenticate | The host operating system's own authentication, performed before the process starts; the run inherits one uid | 6.4.2 |
| Authorization system — RBAC, permissions, resource authorization, enforcement points, audit | No principal, role, permission or policy; no enforcement point | Operating-system discretionary access control on the source file and the inherited descriptors | 6.4.3 |
| Data protection — encryption, key management, masking, secure transport, compliance | No cryptography, no key store, no personal data, no network transport to protect | Plaintext constant source under host file permissions; an in-kernel pipe as the only data path | 6.4.4 |
| Security control matrix and compliance requirements | No controls implemented in-repository | A matrix of the environmental controls actually in force, and the regulations that do not reach this data | 6.4.5 |
| Standard practices adopted in lieu of a security architecture | Nothing declared in the repository | Nine host- and caller-side practices, each with the party that owns it | 6.4.6 |

Two conclusions follow, and both matter to a reader deciding how much assurance this repository can give. First, the absence is proportionate to the artifacts' purpose rather than a defect: each file exists to prove that one toolchain starts a program and writes to standard output (Section 5.1.1), and an authentication or policy layer would sit between the artifact and its runtime and weaken exactly that proof. Second, the absence is not free of obligation — every control a security architecture normally supplies is pushed outward onto the host, the source remote and the caller, and this section names those owners explicitly rather than leaving the gap implicit.

**Standard security practices followed instead.** Because the artifacts themselves implement no security control, the security posture of any run is entirely inherited. The practices that carry it are: host-level identity and least privilege (invoke as an unprivileged account, never as root); read-only custody of the checkout; HTTPS-only source retrieval with credentials supplied out-of-band and never stored in the repository; no secret in the source tree and none placed on a command line; runtimes installed from vendor distributions with versions pinned and integrity verified; change provenance established by pinning a commit hash and verifying commit signatures; review before merge as the only change-control gate; verification of the emitted bytes rather than trust in the exit status; and invocation logging kept in the caller's harness, since the process emits none. Section 6.4.6 states each practice with its owner, its current state in this repository and the gap that remains open.

One asymmetry deserves naming here because it shapes the rest of the section: the repository's only authenticated interaction is not the program run at all. It is the clone or fetch that obtains the source, where git authenticates to the `origin` remote over HTTPS using a credential the operator or host supplies — `.git/config` holds `credential.helper` empty and `credential.interactive=false`, so no credential is stored in the checkout. Everything after that point executes with no authentication step whatsoever.


### 6.4.2 Authentication Framework

No authentication framework exists in this system, and none has a subject: there is no user model, no credential store, no login path, no token, no session, no second factor and no password — the sweep described in Section 6.4.1 returns zero matches for every one of those terms across all three files. Any local process or user that can execute a language runtime can run the artifacts, and the run simply inherits that caller's operating-system identity. The five areas below therefore record, for each, the architectural fact that stands in place of an implementation and the obligation it transfers. Section 6.3.2.2 reaches the same finding from the integration angle; this sub-section states it as the authentication architecture the system actually has, which is the host's.

Diagram 6.4-1 shows where identity is in fact established — entirely outside the repository, in whatever mechanism granted the caller a shell or a job slot — and marks the five authentication controls a conventional diagram would place inside the system.

**Diagram 6.4-1 — Authentication flow: host-level identity, inherited privilege, and the absent authentication controls.**

```mermaid
flowchart TD
    subgraph HostZone["Host zone - authentication happens here, outside the repository"]
        OP["Operator or CI runner"]
        OSL["Operating-system login or CI job identity<br/>password, SSH key, OIDC token or runner credential"]
        SESS["Authenticated shell or job session<br/>uid and gid resolved by the kernel"]
        OP --> OSL
        OSL --> SESS
    end
    subgraph RunZone["Run zone - no authentication of any kind"]
        SPAWN["Caller invokes a runtime on PATH<br/>with one source-file path"]
        ART["hello.java or hello.js or hello.py<br/>one constant write, no read"]
        FD1["Write to fd 1 under the inherited uid"]
        SPAWN --> ART
        ART --> FD1
    end
    subgraph VerifyZone["Consumer zone"]
        CHK["Caller verifies 14 bytes<br/>and classifies the exit status"]
    end
    subgraph AbsentAuth["Authentication controls that do not exist"]
        NOLOGIN["No login form, user store<br/>or credential verifier"]
        NOMFA["No second factor, OTP<br/>or device binding"]
        NOSESSION["No session identifier, cookie,<br/>timeout or logout"]
        NOTOKEN["No token, claim, expiry<br/>or revocation list"]
        NOPOLICY["No password policy, rotation<br/>or lockout"]
    end
    SESS --> SPAWN
    FD1 --> CHK
    SPAWN -.->|"no credential requested or accepted"| NOLOGIN
    ART -.->|"no session established"| NOSESSION
    ART -.->|"nothing minted, presented or validated"| NOTOKEN
    OSL -.->|"factor count unknown to the system"| NOMFA
    SPAWN -.->|"no password ever handled"| NOPOLICY
```

The solid path is the whole of the system's authentication: a kernel-resolved uid carried from a host session into an inherited file descriptor. The dotted edges terminate at controls that cannot exist here, because nothing in the repository receives an identity to verify or a credential to check.

#### 6.4.2.1 Identity Management

No identity is created, asserted, propagated or verified by any artifact. The only subject in an invocation is the operating-system user the caller already is: the shell resolves the runtime executable on `PATH`, the kernel creates the process under the invoker's uid and gid, and the process reads the source file under that user's permissions. `hello.java:3` declares `String[] args` but never reads it, `hello.js:2` parses nothing, and `hello.py:2` reads no argument — so the program cannot even observe who called it.

| Identity concern | Implementation in this repository | Evidence |
|---|---|---|
| Subject identity — user or service principal | None established by the system; the invoking OS user is the only subject, established before the process exists | No identity token, claim, header or field in any file; no environment variable is read |
| Identity propagation to a downstream peer | None; there is no peer and no outbound call carrying an identity | No network client, no header construction, no remote endpoint literal |
| Identity provider or directory | None configured; Section 3.4 records Auth0 and every other identity service as absent | No issuer, audience, client identifier or redirect URI in the checkout |
| Attested machine or workload identity | None; a checkout is not attested and no run proves which host or image produced it | No provenance statement, attestation or metadata export exists |
| Authenticated interaction in the system lifecycle | The git clone or fetch from `origin` over HTTPS, using a credential supplied out-of-band by the operator or host | `.git/config` sets `credential.helper` empty and `credential.interactive=false`; the only remote is an HTTPS URL, with no deploy key or token in the checkout |

Two consequences follow. The single genuinely authenticated transaction in the system's lifecycle is source retrieval, not program execution: git authenticates to the remote, and the repository deliberately stores no reusable credential for it — so the credential belongs to the host, is not in the checkout, and is outside the artifacts' control. And because commit authorship is the only durable identity record, attribution of a change depends on it: the five original commits are authored by `lakshya-blitzy <lakshya@blitzy.com>` with `GitHub <noreply@github.com>` as committer, and the current tip `58d45eb` is authored and committed by `Blitzy Agent <agent@blitzy.com>`. Those are attributable records, not verified identities — as Section 6.4.4.2 explains, five of the six commits carry an OpenPGP signature that this checkout cannot verify.

#### 6.4.2.2 Multi-Factor Authentication

No factor of any kind is implemented, enforced or observed. No artifact prompts, collects, validates, retries or counts an authentication attempt, and no file contains the token `mfa`, `otp`, `totp`, `webauthn` or `factor`. The factor count of a run is therefore exactly the factor count the host session had, and the system has no way to know what that was.

| Factor class | Present in the system | Basis |
|---|---|---|
| Knowledge — password or PIN | No | No password is collected or verified anywhere; `password` matches nothing in the corpus |
| Possession — OTP device, hardware key, push approval | No | No OTP, WebAuthn or device-binding code, and no secret store from which a seed could come |
| Inherence — biometric | No | No platform-authenticator call, no OS keychain access, no credential API of any kind |
| Step-up enforcement at a sensitive action | No | No sensitive action exists; the only operation is an unconditional write, and no conditional exists to gate it |

The practical consequence is a limit on what a successful run can be used to attest. A CI pipeline that gates a deployment on `python3 hello.py` exiting 0 is not asserting that an MFA-authenticated human approved anything — the run carries no session context at all, which is demonstrable: `FOO_TOKEN=secret node hello.js --password=hunter2` printed the unchanged line and exited 0, so the process read neither the token nor the password nor the arguments. Any MFA assurance in such a pipeline comes from the CI platform's own identity and approval controls, and must be evidenced there rather than inferred from this system's exit status.

#### 6.4.2.3 Session Management

No session concept exists: no session identifier is minted or accepted, no cookie is read or set, no server-side session is stored, and no timeout, renewal, revocation or logout path is defined. The nearest equivalent is the process lifetime, and it is a stricter construct than a session — a run begins at `exec`, performs one formatted write, and ends at exit, holding no state before or after.

| Session element | Present | Basis |
|---|---|---|
| Session identifier or cookie | No | No stream carries anything but payload bytes; no header, parameter or field is transmitted or parsed |
| Session store, cache or shared state | No | Nothing persists between runs; `git status --porcelain` is empty after repeated runs, and no daemon or cache process exists |
| Idle timeout, absolute timeout, renewal | No | No timer, clock read or deadline in any file; the run ends when the write completes |
| Logout, revocation or invalidation | No | There is no session to invalidate, and no revocation list or registry exists to consult |
| Session fixation, hijack or replay exposure | Structurally absent | No identifier is accepted from the caller, so nothing can be fixated; no bearer state exists, so nothing can be replayed |

The standard session threats are therefore absent by construction rather than mitigated by control. The one lifecycle property worth stating precisely is that the *process* can outlive a caller's expectation without any session timeout to bound it: a consumer that stops draining fd 1 stalls the write, and no artifact contains a timeout (Section 5.2.6 records the same exposure from the component view). That is a liveness concern, not an authentication one, and the bound must come from the caller — a shell `timeout`, a CI job limit or a supervisor — because the repository supplies none.

#### 6.4.2.4 Token Handling

No token is issued, presented, parsed, validated, refreshed, revoked or stored. The sweep for `token`, `jwt`, `oauth`, `bearer`, `saml` and `api key` returns zero matches, there is no issuer to mint a token and no verifier to check one, and there is no dependency manifest from which a token library could be resolved.

| Token lifecycle stage | Present | Basis |
|---|---|---|
| Issuance and signing | No | No cryptographic code, no signing key and no issuer identifier in the checkout |
| Presentation by a caller | No channel reads it | argv, stdin and the environment are all ignored; `FOO_TOKEN=secret node hello.js` printed the unchanged line |
| Validation, audience and expiry checks | No | No claim is parsed, so no signature, audience, expiry or nonce check could run |
| Refresh, rotation and revocation | No | No token exists to refresh, and no revocation list, key set or introspection endpoint is referenced |

One behavioural property is worth stating because it is both a safeguard and a trap. Because the process ignores argv and the environment, a token passed to it is never used and never echoed into its output — the executed check above confirms both. But such a token is still exposed to everything else that can read a process table or a shell history file, and it confers no benefit whatsoever. The correct caller-side rule is therefore absolute: present no credential to this system on any channel, and keep any credential a wrapper needs in that wrapper's own memory or in the platform's secret store, never on the command line.

#### 6.4.2.5 Password Policies

No password is ever handled. There is no password store, no verification routine, no reset or change flow, and no hashing or key-derivation call: the corpus contains no match for `hash`, `salt`, `bcrypt`, `argon2`, `pbkdf2` or `scrypt`. Consequently the classic policy parameters — minimum length, complexity, history, maximum age, lockout threshold, hashing algorithm and salt handling — have neither an implementation nor a configuration file in which they could be written.

| Password policy element | State in this repository | Where it is actually governed |
|---|---|---|
| Credential storage and hashing | None — no password or derived hash exists anywhere in the tree or in the branch history inspected | The identity provider that authenticates the humans and service accounts operating the host and the source remote |
| Length, complexity, history and rotation rules | None declared and no file in which to declare them | The host's login configuration and the source host's account policy (for example GitHub's) |
| Lockout, throttling and brute-force resistance | None | The host and remote platform; the artifacts accept no authentication attempt to throttle |
| Secret handling in the repository itself | No secret is committed, and no scanning control prevents one from being committed | Operator discipline and the platform's secret-scanning settings; no hook or scanner exists in the checkout (Section 3.6.1) |

The last row is the one genuine gap this sub-section can name. The absence of any password is a strength, but the absence of a secret-scanning control is not: nothing in the repository would detect a credential accidentally committed to a future change, because there is no pre-commit hook (only the shipped `*.sample` files exist under `.git/hooks`), no CI workflow (Section 3.6.2) and no scanning configuration. Until one of those is added, the control lives entirely with the reviewer and the source host.

**Obligations this sub-section transfers.** Three, and they are cumulative: authenticate the operator at the host or CI platform, because the run inherits whatever that authentication produced; execute under a dedicated unprivileged identity whose only rights are read access to the three files and write access to its own standard output; and present no credential to the process, since there is no channel on which one is read and no logout, revocation or expiry that would limit the exposure if one were.


### 6.4.3 Authorization System

No authorization system exists. There is no principal, role, scope, permission, policy, claim or access-control list anywhere in the repository — the sweep described in Section 6.4.1 returns zero matches for `role`, `permission`, `acl` and `scope` — and there is no operation to gate, because the only thing the system does is write a constant to a descriptor the caller already holds open. Authorization decisions are therefore taken entirely by the operating system, before and around the process, and the caller inherits whatever the kernel permits. Section 6.3.2.3 reaches the same conclusion from the integration angle; this sub-section states it as the authorization architecture actually in force.

Diagram 6.4-2 shows the complete authorization path: three kernel checkpoints on the way to a successful run, the denial each produces, and the four authorization mechanisms that have no implementation.

**Diagram 6.4-2 — Authorization flow: three kernel checkpoints, their denials, and the absent authorization mechanisms.**

```mermaid
flowchart TD
    REQ["Caller requests a run"] --> P1{"Kernel check 1<br/>may this uid execute the runtime binary?"}
    P1 -->|"no"| D1["Shell reports command not found<br/>stdout empty, exit 127"]
    P1 -->|"yes"| P2{"Kernel check 2<br/>may this uid read the source file?"}
    P2 -->|"no"| D2["Runtime reports permission denied<br/>stdout empty, non-zero exit"]
    P2 -->|"yes"| P3["Process runs as the invoking uid<br/>no elevation, no setuid bit, no capability requested"]
    P3 --> P4{"Kernel check 3<br/>is fd 1 writable for this process?"}
    P4 -->|"no"| D3["Write fails: CPython exits 120 at shutdown,<br/>Node.js exited 0 with the line lost"]
    P4 -->|"yes"| OK["14 bytes written, exit 0"]
    OK --> CONS["Consumer verifies the bytes<br/>no authorization record exists anywhere"]
    subgraph AbsentAuthz["Authorization mechanisms that do not exist"]
        NOROLE["No principal, role or scope model"]
        NOPERM["No permission model or policy language"]
        NOPEP["No interceptor, middleware or handler chain"]
        NOAUDIT["No audit log or decision record"]
    end
    P3 -.->|"identity never evaluated in code"| NOROLE
    P2 -.->|"no application-level check runs at all"| NOPERM
    P4 -.->|"no policy consulted before the write"| NOPEP
    CONS -.->|"nothing emits a record"| NOAUDIT
```

Every solid decision node in that diagram belongs to the kernel. The dotted edges mark the point that matters for any composition: an application that needs authorization cannot get it here, because there is no code path in which a check could be placed.

#### 6.4.3.1 Role-Based Access Control

No role model exists: no role is defined, assigned, inherited or evaluated, and no file contains a role name, a group mapping or an access table. The only role-like distinction available is operating-system group membership, and it reaches the artifacts solely through discretionary file permissions rather than through any code.

| RBAC element | Present | Basis |
|---|---|---|
| Role definition and assignment | No | No role name or assignment appears in any file; there is no identity store to attach one to |
| Permission-to-role binding | No | No permission list exists, because the system exposes exactly one unconditional operation |
| Role evaluation at request time | No | No conditional exists in any file, so no branch could consult a role even if one were supplied |
| Role administration — grant, revoke, review | No | No administrative surface, no API and no configuration file in which a grant could be recorded |

The absence has a specific consequence worth stating plainly: the three files are mode `0644`, owned `root:root`, so on the inspected checkout every local user may read the source, and only the owner may modify it. Any local user who can execute a runtime can therefore run the artifacts — "role" in practice reduces to "has a shell and a runtime on `PATH`". Where a pipeline needs to distinguish who may run a toolchain check on a shared host, the control must be an OS account, a container boundary or the CI platform's own permissions (Section 6.3.2.3); the artifacts neither participate in nor defeat such a control.

#### 6.4.3.2 Permission Management

Permission management is confined to the file metadata of the checkout and the directory holding it. No manifest, IAM policy, infrastructure-as-code file, ACL entry or configuration file declares a permission — Section 3.6.2 records the absence of every mechanism that would carry one — so the complete management surface is `chmod`/`chown` on three files plus whatever the source host enforces on the remote.

| Permission to manage | Current state on the inspected checkout | Managed by |
|---|---|---|
| Read the program source | Granted to owner, group and other (`0644`, `root:root`) | Host file mode; no finer control exists in the system |
| Modify the source or the checkout | Owner only; the working tree is clean at commit `58d45eb` | Host file mode, plus review and branch protection on the source host (repository settings, not files) |
| Execute a language runtime | Granted by the runtime's own installation on `PATH` | The host's package management; the runtimes are not vendored in the repository |
| Write to the run's output stream | Inherited from the parent process that created the descriptor | The calling shell, job runner or supervisor |
| Change the shared copy of the system | Requires accepted write access to `origin` | The source host's repository permission model, configured outside the checkout |

Two properties follow. There is no least-privilege declaration to review, so least privilege must be applied at provisioning time: install the runtimes, place the checkout where a dedicated unprivileged account can read it, and give that account write access only to its own stdout. And there is no permission that could be over-granted inside the system, because the process requests no elevation, holds no setuid or setgid bit anywhere (`find -perm /6000` returns nothing outside `.git`) and acquires no capability beyond those of its invoker.

#### 6.4.3.3 Resource Authorization

Five resources exist in or around a run, and each is protected by a mechanism outside the application. Table 6.4-3 states them, because "resource authorization" is the one authorization area where this system can name real controls rather than only absences.

| Resource | Protected by | State in this repository |
|---|---|---|
| The three program source files | Host discretionary access control on files and directories | `0644` under `root:root`; read is open to all local users, write to the owner |
| The language runtime executable | Host discretionary access control, plus `PATH` resolution order | Installed by the host; the repository pins no version and verifies no signature |
| The standard output descriptor (fd 1) | The kernel's permission check on an already-open descriptor | Inherited from the caller; nothing in the process can widen or redirect it |
| The git object store and working tree | Host access control on `.git` and the checkout directory | Clean tree at `58d45eb`; no hooks active, so no local gate runs on commit |
| The shared copy on the remote | The source host's repository permission model, over HTTPS | HTTPS remote only; no credential stored in the checkout |

The security value of these controls is real but entirely environmental, and it rests on two assumptions the repository cannot enforce: that the host's file modes are set as intended at provision time, and that the account running the artifacts is not the account that can modify them. Where a deployment needs the second assumption satisfied, the checkout must be made read-only to the running account — the repository itself will not detect a violation.

#### 6.4.3.4 Policy Enforcement Points

No enforcement point exists inside the system: there is no interceptor, middleware, filter, decorator, handler chain, framework or dispatch layer, because there is no framework at all and no request to dispatch. Enforcement occurs at three kernel mediation points and one platform boundary, each of which fails closed on its own terms.

| Enforcement point | Policy it enforces | Denial observed |
|---|---|---|
| Executable lookup during process creation | Execute permission on the runtime binary and its presence on `PATH` | Exit 127 with `command not found` on stderr, stdout empty |
| File open of the source at start-up | Read permission on the source file for the invoking uid | Runtime permission error on stderr, non-zero exit, stdout empty |
| Write to the inherited descriptor | Write permission on the descriptor the process already holds | CPython exits 120 with an error ignored at shutdown; Node.js exited 0 with the line lost |
| Remote repository ACL at fetch or push | Access to the `origin` repository by the credential the host supplies | Git fails at the transport with a non-zero exit before any source is obtained |

Two duties follow for an adopter. First, any real authorization policy — who may trigger a run, which host may run it, what may be published from it — must be implemented at one of those four points or in the caller's own wrapper, because there is no code in the repository that runs before the write and can refuse it. Second, the fourth row is easy to overlook: change control over the system's content is the source host's permission model, and nothing in the checkout configures review, approval or status checks (Section 3.6.2 records that those are repository settings, unobservable from the files).

#### 6.4.3.5 Audit Logging

No audit log exists. No artifact writes a log record, emits an event, records a decision or stamps a timestamp: the scan returns zero matches for `log` except `console.log` at `hello.js:2`, which writes the program's payload rather than a record (Section 5.4.2). There is no log level, no destination, no retention policy and no audit sink, and no breakage of any audit control would be detectable from inside the process.

| Record source | What it can establish | What it cannot establish |
|---|---|---|
| Git history — six commits, 0 tags | Who authored and committed each change, when, and the exact content of each revision | Whether the person who ran an artifact was authorized to; no run is recorded anywhere |
| Commit signatures | Provenance of a revision, where a signature exists and can be verified | Integrity of the run itself, and it covers only the commit object, not the host or the runtime |
| Caller's harness output — stdout, stderr, exit status | That an invocation happened and what it produced, if the harness captured it | Which process produced a given line when runs are concurrent, since no identifier or timestamp is emitted |
| Host accounting — process audit, login records | The host's own view of who logged in and what executed | Anything about the greeting; the platform's records are outside the repository and unconfigured by it |

The system's audit posture is therefore *reconstructive and external*: an operator can prove which revision exists and, with host records, that some process ran — but cannot prove from the repository which run produced which line, or that an authorized identity triggered it. Where an audit trail is a requirement, the wrapper must emit a record per invocation carrying at minimum a run identifier, the invoking identity, the runtime version, the commit hash and the payload digest `bea8252ff4e80f41719ea13cdf007273`, because none of those is available from the system.


### 6.4.4 Data Protection

The system protects no data, because it holds none that requires protection. Its entire data set is three plaintext source files totalling 321 bytes and a constant 14-byte output line; there is no personal data, no credential, no key, no telemetry, no stored record and no network payload. There is also no cryptographic code anywhere in the corpus — the sweep for `encrypt`, `decrypt`, `tls`, `ssl`, `certificate`, `hash`, `salt` and `key` returns zero matches — so the "encryption standards" this sub-section can document are the ones the surrounding environment applies, not ones the system implements.

Diagram 6.4-3 places the data paths that exist into four trust zones and names the four zones a conventional security-zone diagram would show that have no counterpart here.

**Diagram 6.4-3 — Security zones: source distribution, host, execution and output custody, with the absent zones marked.**

```mermaid
flowchart LR
    subgraph ZoneA["Zone A - source distribution, TLS-protected remote"]
        REMOTE["origin on GitHub over HTTPS<br/>TLS from the host trust store"]
        CRED["Access credential supplied by the operator<br/>never stored in the checkout"]
        REMOTE --- CRED
    end
    subgraph ZoneB["Zone B - host operating system, moderate trust"]
        TREE["Checkout of three plaintext files<br/>0644 root:root, readable by the runner"]
        RUNTIME["Language runtime installed by the host<br/>version unpinned, integrity unverified"]
        KERNEL["Kernel mediation<br/>exec, open and write checks"]
        TREE --> KERNEL
        RUNTIME --> KERNEL
    end
    subgraph ZoneC["Zone C - execution, one process per run"]
        PROC["Process runs as the invoking uid<br/>no elevation, no service account"]
        PAYLOAD["Constant 14-byte payload in memory"]
        PROC --> PAYLOAD
    end
    subgraph ZoneD["Zone D - output custody, caller-owned"]
        PIPE["In-kernel pipe<br/>never leaves the host"]
        CONSUMER["Consumer verifies the bytes<br/>and owns any retention"]
        PIPE --> CONSUMER
    end
    subgraph AbsentZones["Zones a conventional diagram would show and this system does not have"]
        DMZ["No DMZ, ingress or network perimeter<br/>the run opens no socket"]
        VAULT["No secrets manager or KMS<br/>no key material exists"]
        SIEM["No audit sink, SIEM or log store<br/>no record is emitted"]
        STORE["No database or object store<br/>nothing is persisted"]
    end
    CRED -->|"clone or fetch over TLS"| TREE
    KERNEL --> PROC
    PAYLOAD --> PIPE
    CONSUMER -.->|"no record forwarded"| SIEM
    PROC -.->|"no egress attempted"| DMZ
    TREE -.->|"no key to fetch"| VAULT
    PAYLOAD -.->|"nothing written"| STORE
```

The zone boundary that carries the most weight is the one between Zone B and Zone C: the checkout and the runtime are *inputs* to a run, not part of it, so the run's trustworthiness can never exceed theirs. That is why Section 6.4.6 treats runtime provisioning and checkout custody as the two controlling practices.

#### 6.4.4.1 Encryption Standards

No application-level encryption exists in either direction. What confidentiality and integrity protection there is comes from three environmental mechanisms, none of which the repository configures.

| Data path | Protection actually in force | Configured where |
|---|---|---|
| Source at rest | None in the application. Host file permissions only; confidentiality depends on host disk encryption if the platform provides it | Host filesystem and provisioning, outside the repository |
| Source in transit — clone and fetch | TLS, negotiated by git's HTTPS transport against the host's CA trust store; no minimum version, cipher policy or certificate pinning is declared | Host git and TLS configuration; the only remote URL is `https://github.com/...` |
| Program output in transit | None and none needed: an anonymous in-kernel pipe on the same host, which never traverses a network segment | Kernel; the payload is 14 bytes and delivery is local |
| Revision integrity | Git object hashing — 40-hex SHA-1 object identifiers, with `core.repositoryformatversion=0`, so the repository does not use the SHA-256 object format | Git itself; the object store under `.git` |
| Commit authenticity | Optional OpenPGP signatures on commit objects, present on five of six commits and absent on the tip | Each author's own git configuration; no verification key is present in the checkout |

Two readings follow. The plaintext source at rest is not a defect to fix but a property to manage: source code must be readable by the compiler or interpreter that consumes it, so any encryption at rest is necessarily transparent to the run — full-disk encryption, an encrypted volume, or an access-controlled checkout. And the revision integrity that exists is integrity, not confidentiality: a SHA-1 object identifier detects accidental or naive tampering within a repository whose history is trusted, but it does not authenticate the history, which is what commit signatures are for and why their partial coverage in Section 6.4.4.2 matters.

#### 6.4.4.2 Key Management

No key material of any kind is stored, referenced, generated or rotated by the system. There is no keystore, no secrets manager, no KMS, no environment-variable convention for secrets and no configuration file in which a key could be placed; Section 3.4 records the absence of every managed service that would supply one. The key classes that nonetheless matter to the system's lifecycle are all held outside it.

| Key class | Held by | State relevant to this repository |
|---|---|---|
| Application data keys — encryption, signing, HMAC | Nobody | None exist; no data is encrypted, signed or authenticated by the system |
| TLS trust anchors for the source remote | The host's CA bundle | Not in the checkout; git verifies the remote certificate against it at fetch time |
| Commit-signing keys | Each commit's author | Five commits carry an OpenPGP signature naming key ID `B5690EEEBB952194`, which `git log` reports as unverifiable here (`%G?` = `E`) because no public key is present; the tip `58d45eb` carries no signature at all |
| Runtime package-signing keys | The host's package manager or vendor distribution | Not in the checkout; nothing pins a runtime version or verifies its installation |
| Source-host access credentials | The operator or CI platform | `.git/config` holds `credential.helper` empty and `credential.interactive=false`, so nothing is cached in the checkout |

The commit-signature row is the one place where key management is genuinely incomplete rather than simply absent, and the gap has two halves. Coverage is partial — the current tip is unsigned, so a consumer cannot establish provenance for the revision HEAD points at. And verification is unavailable — even the signed commits cannot be checked from the checkout alone, because the signing public key (GitHub's web-flow key, whose ID is embedded in the signature) is not stored in the repository. Closing the gap requires two actions, both outside the repository's current contents: import the trusted public key into the verifier's keyring, and require signed commits for every change (a source-host policy, not a file).

#### 6.4.4.3 Data Masking Rules

There is no data to mask. The output is a fixed public constant, the source is intended to be read, no input is accepted, no personal data is processed and no field of any record is derived from a subject. No masking, redaction, tokenization or pseudonymization code exists, and no configuration declares a masking rule — correctly, since there is nothing it could apply to.

| Data class | Present | Masking rule that follows |
|---|---|---|
| Program source (`hello.java`, `hello.js`, `hello.py`) | Yes | None — source is public by nature and must remain readable to the runtime |
| Program output (the 14-byte line) | Yes | None — a constant literal carries no information about any subject, host or caller |
| Invocation metadata — identity, arguments, environment | Not emitted by the system | None can be applied in-process; if a wrapper logs it, the wrapper owns redaction |
| Credentials or tokens | Never presented to the process | No masking needed, because argv, stdin and the environment are ignored and nothing is echoed |
| Personal data, health data, cardholder data | None | Not applicable — no such data is collected, derived, transmitted or stored |

Three rules for an adopter follow from the table, and all three are caller-side obligations. First, never pass a secret to the artifacts on any channel: it will not be used, but it will be visible in the process table and the shell history, which is a gratuitous exposure that no in-system control will mitigate. Second, treat the wrapper's own log as the sensitive surface — if it records the invoking identity, environment or host name, that record needs the redaction policy the repository cannot supply. Third, because the process emits no metadata at all, the absence of masking is not a risk to the payload but a limit on attribution: a captured line proves nothing about who produced it (Section 6.4.3.5 records the same limit from the audit angle).

#### 6.4.4.4 Secure Communication

The system opens no network connection in any direction: there is no socket, URL literal, HTTP client or DNS lookup in any file, and executed runs complete with no egress, which is why the artifacts work in an air-gapped environment (Section 6.3.4.1). The only two communication paths in the lifecycle are the source fetch from the remote and the local write to a descriptor.

| Communication path | In use at run time | Protection |
|---|---|---|
| Source fetch — `git clone` or `git fetch` from `origin` | No, only at provisioning time | TLS over HTTPS, verified against the host's CA bundle; no pinning or protocol floor is declared in the repository |
| Standard output to the caller | Yes, once per run | None needed — an in-kernel pipe on the same host, never crossing a network boundary |
| Standard error to the caller | Only on failure | Same as stdout; runtime and shell diagnostics, no TLS and no transport |
| Outbound calls from the artifacts | Never | No client exists, so no host, port, protocol or certificate would be configured |

The strongest available control here is one the repository does not need to implement and an operator can adopt for free: deny the job's network egress entirely. Because no artifact attempts a connection, an egress-deny rule costs nothing in function and removes any possibility that a future change introduces one unnoticed — a defence-in-depth measure worth applying precisely because nothing in the repository would detect such a change. For the source fetch, the corresponding controls are to keep the remote HTTPS-only (the checkout has no SSH remote configured) and to rely on the host's TLS verification rather than disabling it, since the repository declares no alternative trust configuration.

#### 6.4.4.5 Compliance Controls

No compliance control is implemented in the repository, and the data set is such that the principal privacy and payment regimes are not engaged by it. What remains in scope is supply-chain and provenance assurance, which is where this system's genuine compliance exposure lies.

| Regime or standard | Applies to this system's data | Basis |
|---|---|---|
| GDPR and comparable privacy law | Not engaged | No personal data is collected, derived, transmitted or stored; the only output is a constant literal |
| HIPAA, PCI DSS | Not engaged | No health information and no cardholder data exist in any form |
| SOX-style change-control expectation | Partly engaged, by analogy | No financial records exist, but change traceability rests solely on six git commits and 0 tags, with partial commit signing |
| Software supply-chain integrity expectations | Engaged and unmet | Runtimes are unpinned and unverified, commits are partially signed and one is unsigned, and no dependency, secret or artifact scanning exists |

Three consequences follow, and they are the compliance position stated honestly. Data-residency and cross-border obligations have no subject, because nothing leaves the host at run time and no data store exists. Licence obligations are minimal, because no third-party library is vendored or declared — the three language runtimes carry their own licences and are installed by the host, not distributed by this repository. And the real exposure is integrity: a consumer cannot prove from the checkout that the source it ran was the source that was reviewed, nor that the runtime executing it was the expected build, so any regime requiring demonstrable supply-chain assurance is currently unmet and must be satisfied by host and platform controls recorded outside the repository.


### 6.4.5 Security Control Matrix and Compliance Requirements

The matrices below convert the findings of Sections 6.4.1 through 6.4.4 into a single control register. Each row states the control a security architecture would provide, where the control actually sits for this system, and who owns it. The vocabulary is deliberately narrow: *in-system* means implemented by code in the repository; *inherited* means supplied entirely by the host, platform or caller; *partial* means a real but incomplete mechanism exists; *not applicable* means the control has no subject because the corresponding asset or data class does not exist.

#### 6.4.5.1 Security Control Matrix

Table 6.4-4 is the complete matrix across seventeen control families.

| Control family | Status | Mechanism actually in force | Owner |
|---|---|---|---|
| Identity and authentication | Inherited | The host's login or the CI platform's job identity; the run inherits one uid and verifies nothing | Host or CI platform |
| Authorization and least privilege | Inherited | Operating-system discretionary access control on three `0644` files and the inherited descriptors; no setuid or setgid bit, no capability request | Host provisioning |
| Session management | Not applicable | No session identifier, cookie, store, timeout or logout exists; a run is one process that ends at exit | — |
| Credential and secret management | Not applicable | No secret, key, certificate or token exists in the checkout, and no channel accepts one | — |
| Encryption in transit | Inherited | TLS on the HTTPS source fetch, verified against the host CA trust store; the run's own output path is an in-kernel pipe | Host TLS and git configuration |
| Encryption at rest | Inherited, optional | None in the application; confidentiality depends on host disk or volume encryption, since source must be readable to compile | Host filesystem |
| Data classification and masking | Not applicable | The only data are public source and a constant literal; no personal, health or cardholder data is processed | — |
| Audit logging | Absent | No log record, event, timestamp or decision trail; the nearest records are the git history and the caller's stdout capture | Caller harness, source host |
| Change control and provenance | Partial | Six commits, 0 tags; five commits signed with an OpenPGP key that this checkout cannot verify, and the tip `58d45eb` is unsigned | Source host settings, commit authors |
| Dependency and runtime vulnerability management | Absent | No manifest, lockfile, version pin or advisory feed; the three runtimes are unpinned and unverified | Host provisioning |
| Static analysis, secret scanning, dependency scanning | Absent | No hook (only shipped `*.sample` files), no CI workflow, no scanner configuration of any kind | Reviewer, source host |
| Input validation and injection defence | Not applicable | No input channel exists: argv, stdin and the environment are ignored, and no query, path or command is constructed | — |
| Error handling and information disclosure | Inherited | Runtime and shell diagnostics on stderr only; no custom error page, stack renderer or verbose mode exists to leak data | Language runtime |
| Secure configuration management | Not applicable | There is no configuration file, environment contract or feature flag to harden | — |
| Backup and recovery | Inherited | Git objects per clone plus one `origin` remote; no backup policy, replica or tag marks a recoverable version | Source host, clones |
| Network segmentation and egress control | Absent | No egress is attempted by any artifact, yet nothing prevents a future change from adding one | CI or host network policy |
| Access review and segregation of duties | Absent | No grant to review and no role to separate; the same account may modify and execute the artifacts | Operator, host administration |

The distribution is the section's central finding: of seventeen control families, none is implemented in-system, six are wholly inherited from the environment, one is partial, five are absent and require a host or platform control that does not yet exist, and five have no subject at all. A reader who needs assurance from this repository should therefore read the five inherited rows as the controls that genuinely protect a run, and the one partial and five absent rows as the open items.

#### 6.4.5.2 Security Policy Register

The policies below are the rules that follow from the evidence — each one is either a rule the repository already satisfies by construction or a rule an adopter must enforce outside it. No policy document exists in the repository; the register is derived, and the enforcement point column states where each rule can in fact be applied.

| Policy | Rule | Enforcement point | Status today |
|---|---|---|---|
| P-01 | Only an authenticated operator or job may start a run | Host login or CI job identity, before process creation | Inherited |
| P-02 | A run executes as an unprivileged account with read-only access to the checkout | OS account and file-mode provisioning | Not held — the checkout was exercised here as uid 0 |
| P-03 | No credential is stored in the repository or presented to the artifacts | Review, plus the empty `credential.helper` in `.git/config` | Partly held — nothing to store, but no scanner prevents it |
| P-04 | Source is retrieved over HTTPS with certificate verification enabled | Git transport and host CA bundle | Inherited — the only remote is an HTTPS URL |
| P-05 | Every change is attributable to a verified author | Commit signatures plus a source-host signature requirement | Partial — five of six signed, none verifiable here, tip unsigned |
| P-06 | Every consumed revision is pinned to a commit hash | The consumer's own dependency record | Not held — 0 tags and no version identifier exists |
| P-07 | Runtimes are installed from vendor distributions with a recorded version and verified integrity | Host package management or image build | Not held — no pin, no checksum, no image |
| P-08 | Output is verified by byte comparison, not by exit status | Caller harness | Not held — no test, assertion or self-check exists |
| P-09 | Every invocation is recorded with identity, revision, runtime version and payload digest | Caller harness or CI job log | Not held — the process emits no metadata |
| P-10 | Network egress from the invoking job is denied | CI or host network policy | Not held, but costs nothing — no artifact attempts egress |

Policies P-02, P-08 and P-10 are the three with the highest ratio of risk removed to effort spent, because each closes a gap that the repository's own behaviour makes cheap to close: an unprivileged account needs no code change, byte verification needs one comparison against `bea8252ff4e80f41719ea13cdf007273`, and an egress-deny rule cannot break a program that makes no connection.

#### 6.4.5.3 Compliance Requirements and Evidence

Table 6.4-5 states the compliance position requirement by requirement, distinguishing the regimes that do not reach this data set from the integrity requirements that do and are currently unmet.

| Requirement | Position | Evidence available today | Remaining action |
|---|---|---|---|
| Privacy regimes — GDPR and equivalents | Not engaged | No personal data is collected, derived, transmitted or stored anywhere in the corpus | None; revisit only if a program begins handling input |
| Sector regimes — HIPAA, PCI DSS | Not engaged | No health or cardholder data exists, and there is no store in which one could accumulate | None |
| Provenance of executed code | Partly met | Commit hashes, five OpenPGP-signed commits (key ID `B5690EEEBB952194`, unverifiable here), one unsigned tip | Import the trusted public key, require signatures, tag released revisions |
| Runtime and dependency integrity | Unmet | No manifest, lockfile, version pin, checksum or image digest; runtimes installed ad hoc | Pin versions and verify integrity at provisioning; record the versions in use |
| Change traceability | Partly met | Six commits with author and committer identities, no tags and no release record | Enable source-host audit and signature enforcement; have the harness log each run |
| Least privilege at execution | Unmet in practice | No elevation is requested and no setuid bit exists, but the checkout was exercised as `root` | Provision a dedicated unprivileged account with read-only access |
| Secret hygiene | Met by absence | No secret in the inspected branch history; argv, stdin and the environment are ignored and nothing is echoed | Add scanning before a secret can ever land, since no hook or workflow exists |
| Availability and recoverability | Partly met | One `origin` remote, no replica, no tag, 0 releases | Record the consumed commit and runtime versions; keep an independent clone |

Three conclusions close the matrix. The privacy and sector regimes require no action because the data set excludes them — a claim that holds only while the artifacts stay input-free, which is why the row is conditioned rather than simply marked "not applicable forever". The compliance exposure that does exist is entirely about integrity and provenance, and its two open halves are the unsigned tip and the unverified signing key; both are remediable without touching the code. And every remaining action in the table lives outside the repository — in host provisioning, source-host settings, or the caller's harness — because the repository's security posture is inherited rather than implemented, as Sections 6.4.2 through 6.4.4 establish.


### 6.4.6 Standard Security Practices Adopted in Lieu of a Security Architecture

Because the system implements no controls of its own, its security posture is exactly the posture of the environment that runs it. The nine practices below are the controls that carry that posture in practice, stated with the owner that must apply each and the state observed in this checkout. They are the practices this specification recommends in place of a security architecture, and they are the ones a deployment of these artifacts should be reviewed against.

| Practice | What it requires here | Owner | State observed |
|---|---|---|---|
| Host-level identity and least privilege | Authenticate the operator at the host or CI platform, with MFA where the platform supports it, and execute as a dedicated unprivileged account — never `root` — whose only rights are reading the three files and writing its own stdout | Host and CI platform | Open — no elevation is requested by the code, but the checkout was exercised here as uid 0 |
| Read-only custody of the checkout | Own the working tree by a different account from the runner, or mount it read-only, so a run cannot alter the source it executes | Host provisioning | Open — files are `0644 root:root`, writable by the owner, and no hook or gate protects them |
| HTTPS-only source retrieval, credential out of the checkout | Fetch from `origin` over HTTPS with certificate verification enabled, and supply the credential from the host's own store rather than the repository | Operator and host | Held — the only remote is an HTTPS URL, and `.git/config` stores no credential (`credential.helper` empty) |
| No secret on any channel | Keep every credential out of the tree and off the command line; the process accepts none and echoes none | Caller | Held by construction — `FOO_TOKEN=secret node hello.js --password=hunter2` printed the unchanged line |
| Pinned, integrity-verified runtimes | Install each runtime from a vendor distribution, record the version in use, and verify its integrity or signature at provisioning | Host provisioning | Open — no version pin, checksum, image digest or manifest exists |
| Pinned revision and verified provenance | Consume a specific commit hash, import the trusted signing public key, and verify commit signatures before running | Source host and consumer | Partial — five of six commits are signed with key ID `B5690EEEBB952194` but unverifiable here; the tip is unsigned and no tag exists |
| Review before merge as the only change gate | Treat the source host's review and branch protection as the sole control preventing an unreviewed change from reaching a runner | Source host settings | Unobservable from the checkout — no review, approval or status-check requirement is documented in it |
| Verify the payload, not the status | Compare the emitted line with `Hello, World!` or its digest `bea8252ff4e80f41719ea13cdf007273`; exit 0 is necessary but not sufficient, since drift also exits 0 | Caller harness | Open — the repository contains no test, assertion or self-check |
| Record every invocation in the harness | Emit a run record carrying at least the invoking identity, the commit hash, the runtime version and the payload digest, since the process emits no metadata | Caller harness or CI job log | Open — the only observables are 14 bytes, the exit status and stderr on failure |

Two of the nine are held outright, one is partial, one cannot be assessed from the checkout, and five are open. The pattern is consistent with everything the preceding sub-sections found: the practices that concern *what the code does* are already satisfied, because the code does almost nothing; the practices that concern *the environment and the caller* are the ones still open, and none of them can be closed by a change to the three source files.

**Additional defence in depth.** One further measure is worth adopting even though it appears in no control family above: deny the invoking job network egress. No artifact opens a socket, so the rule cannot break a run, and it converts "nothing here makes a network call" from a property a reviewer must re-verify on every change into one the platform enforces continuously. The same reasoning applies to running the artifacts in a container or sandbox with a read-only root filesystem and no capabilities: the run needs only a readable source tree, a runtime and a stdout descriptor, so a tighter runtime boundary costs nothing in function.

**When this determination would change.** The statement that detailed security architecture is not applicable rests on three properties of the corpus, and losing any one of them invalidates it. The first is that no input is read: a program that began parsing argv, reading stdin, opening files or fetching a URL would acquire an injection, deserialization and path-traversal surface that does not exist today (Section 3.6.3 records the same implication). The second is that no credential and no personal data exist: introducing either would bring authentication, secret storage, masking and quite possibly a privacy regime into scope. The third is that nothing persists: a program that wrote a file, a database row or a log record would require data-at-rest protection, integrity controls and retention rules. If any change introduces input, identity, secrets, network egress or persistence, Section 6.4 must be rewritten as an implemented architecture rather than an inherited one, and the control matrix in Section 6.4.5.1 becomes the checklist of families that must move from absent or inherited to in-system.


### 6.4.7 References

- `hello.java` — the Java artifact: 6 lines, 173 bytes, `public class Hello` in the default package; Javadoc at line 2, `public static void main(String[] args)` at line 3, `System.out.println("Hello, World!")` at line 4. Establishes that the only operation is an unconditional write, that `args` is declared but never read, and that no import, credential or input path exists (Sections 6.4.1, 6.4.2.1, 6.4.3.4).
- `hello.js` — the Node.js artifact: 2 lines, 80 bytes; JSDoc at line 1, a single top-level `console.log("Hello, World!")` at line 2. Establishes the sole occurrence of the token `log` in the corpus (the payload, not an audit record), the absence of any module, and the ignored-argv behaviour confirmed by passing `--password=hunter2` to it (Sections 6.4.1, 6.4.2.2, 6.4.3.5).
- `hello.py` — the CPython artifact: 2 lines, 68 bytes; `#` comment at line 1, module-level `print("Hello, World!")` at line 2. Establishes the ignored-stdin behaviour used as the input-isolation evidence and the exit-120 behaviour on a failed write cited in Diagram 6.4-2 (Sections 6.4.1, 6.4.3.4).
- `/` (repository root, path `""`) — the entire system: three files and no sub-folder, manifest, lockfile, configuration, `.env` file, `Dockerfile`, CI workflow, hook or scanning configuration. Establishes every absence in Section 6.4.1's prerequisite table, the "no configuration to harden" row of the control matrix, and the open items in Sections 6.4.5 and 6.4.6.
- `.git/` — repository metadata: `ls -a` shows only `.git` beside the three files; `.git/hooks` contains nothing but the shipped `*.sample` files, so no commit-time gate exists. Establishes the absent-scanning finding in Sections 6.4.2.5 and 6.4.5.1.
- `.git/config` — local git configuration. Establishes that the single remote is HTTPS (`https://github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git`), that `credential.helper` is empty with `credential.interactive=false` so no credential is stored in the checkout, and that `core.repositoryformatversion=0` with 40-hex object IDs means the default SHA-1 object format (Sections 6.4.2.1, 6.4.4.1, 6.4.4.2).
- Git history — six commits: `c9bac6c` (initial commit), `0cffdc1` (hello.js), `b16b93a` (hello.py), `a64c831` (hello.java), `0664094` (delete README.md), `58d45eb` (behaviour comments, the current tip). Authors `lakshya-blitzy <lakshya@blitzy.com>` with committer `GitHub <noreply@github.com>` for the first five, `Blitzy Agent <agent@blitzy.com>` for the tip; 0 tags. Establishes the audit record's scope and limits (Section 6.4.3.5), the change-provenance position (Section 6.4.5.3), and the fact that `README.md` was the only documentation and has been deleted.
- Git commit signatures — `git cat-file -p` shows a `gpgsig` header on five of the six commits, `gpg` reports the signing key as RSA `B5690EEEBB952194`, `git log --format='%G?'` reports `E` (signature present, cannot be verified because no public key is present in the checkout) for those five and `N` (no signature) for `58d45eb`. Establishes the partial and unverifiable provenance recorded in Sections 6.4.4.2, 6.4.5.2 and 6.4.5.3.
- File metadata of the three artifacts — `stat` reports `-rw-r--r--` (`0644`) owned `root:root`, at 173, 80 and 68 bytes; `find -perm /6000` returns nothing outside `.git`, so no setuid or setgid bit exists. Establishes the resource-authorization table (Table 6.4-3), the read-open-to-all-local-users finding (Section 6.4.3.1) and the no-elevation row of the control matrix.
- Executed verification on the inspection host (CPython 3.12.3, Node.js v22.23.5, no JDK installed, process running as uid 0) — `python3 hello.py` and `node hello.js` each printed `Hello, World!` and exited 0; `echo SECRET_PAYLOAD | python3 hello.py` and `FOO_TOKEN=secret node hello.js --password=hunter2` printed the unchanged line, proving stdin, the environment and argv are ignored and nothing is echoed; `git status --porcelain` was empty after all runs. The source of the input-isolation and secret-handling findings in Sections 6.4.1, 6.4.2.2, 6.4.2.4 and 6.4.4.3.
- Cross-referenced specification sections: 3.1 Programming Languages (per-artifact syntax, runtimes and the absence of any manifest); 3.4 Third-Party Services (no identity provider, secret store, cloud service or telemetry backend); 3.6 Development & Deployment (no CI, container, IaC, hook or scanning tooling; the security implications of executing source at run time); 5.1 High-Level Architecture (components and the single-write data flow); 5.4 Cross-Cutting Concerns (5.4.1 and 5.4.2 absent observability and logging, 5.4.4 absent authentication and authorization, 5.4.5 absent service levels); 6.1 Core Services Architecture (6.1.4.1 process-isolation containment, 6.1.4.5 degradation policy); 6.3 Integration Architecture (6.3.1 integration applicability, 6.3.2.2 authentication methods, 6.3.2.3 authorization framework, 6.3.3.5 error signals, 6.3.6 external dependency register).
- No web sources were used. Every statement in this section rests on the three committed files, the git metadata listed above, or the executed runs described; the only external references are the specification sections cross-referenced in the preceding entry.


## 6.5 Monitoring and Observability

### 6.5.1 Applicability Determination

**Detailed Monitoring Architecture is not applicable for this system.**

The repository is three single-file programs at its root — `hello.java` (6 lines, 173 bytes), `hello.js` (2 lines, 80 bytes) and `hello.py` (2 lines, 68 bytes) — and nothing else. `find` outside `.git` returns no other file, no sub-folder exists, and every branch of `origin` carries the same three paths. Each program is started by a caller, writes the constant 14-byte line `Hello, World!` to standard output, and exits 0. A monitoring architecture collects metrics from a running service, aggregates its logs, traces its calls between components, evaluates rules and pages a human when a threshold is crossed. This system has no running service, no request, no log record, no inter-component call, no on-call rotation and no configuration file in which any of those could be declared. The absence is proportionate rather than a defect: each file exists to prove that one toolchain starts a program and writes to standard output (Section 5.1.1), and a metrics exporter or log shipper inside the process would sit between the artifact and exactly the behaviour it demonstrates.

The determination rests on executed checks rather than an inference from missing file names:

- All ten lines of committed source were read. Each artifact holds one output statement, no input statement, no conditional, no exception handler and no reference to any telemetry library.
- A case-insensitive sweep of every tracked file for `log`, `metric`, `trace`, `span`, `health`, `observ`, `monitor`, `alert`, `probe`, `prometheus`, `micrometer`, `opentelemetry`, `datadog`, `newrelic`, `sentry`, `statsd`, `grafana`, `dashboard`, `signal`, `exit(`, `assert`, `catch`, `except` and `throw` returns exactly one line: `hello.js:2`, where `console.log("Hello, World!")` writes the program's payload to standard output. That is an output primitive, not a log record.
- A sweep for `getenv`, `process.env`, `os.environ`, `port`, `localhost`, `http`, `socket`, `secret`, `token` and `password` returns zero matches, so there is no configuration surface to instrument, no listener to probe and no credential whose misuse could be alerted on.
- Executed runs confirm the operating envelope: `node hello.js` on Node.js v22.23.5 and `python3 hello.py` on CPython 3.12.3 each produced `Hello, World!` on stdout, zero bytes on stderr, 14 bytes of output and exit status 0. The Java artifact could not be executed here because no JDK is installed; `hello.java:4` shows the single `System.out.println("Hello, World!")` that produces the same line under `java hello.java`.
- No manifest, lockfile, `Dockerfile`, CI workflow, `.env` file, dashboard export or alerting configuration exists in any branch, so there is no artifact in which a monitoring integration could be expressed (Section 3.6.2 records the same absence for build and deployment tooling).

Table 6.5-1 tests each prerequisite a monitoring architecture presupposes.

| Monitoring prerequisite | Present | Evidence in the repository |
|---|---|---|
| A long-lived process, service or listener to instrument | No | Three scripts that start, write once and exit; no socket, port or server binding in any file |
| A request, transaction or job unit whose latency and error rate are measured | No | One unconditional statement per artifact; no request, no queue, no scheduler, no work unit |
| A log framework, level, timestamp or structured field to aggregate | No | One stdout write per artifact; the sole `log` token is `console.log` writing the payload itself |
| A call path between components to trace | No | No component calls another; each artifact is independent and no file references another |
| A metrics endpoint or scrape target to expose | No | No HTTP surface, no exporter, no `/metrics`, `/health` or `/status` path |
| A threshold, rule or severity to alert on | No | No configuration file and no conditional in which a threshold could be evaluated |
| A dashboard definition to render | No | No dashboard JSON, Grafana, or equivalent artifact anywhere in the tree |
| An operator, rotation or escalation target to notify | No | No owner, contact or on-call declaration; the only named identities are git commit authors |

Because every prerequisite is absent, fabricating a monitoring architecture would misrepresent the system. Each requested area is therefore answered in the only form the evidence supports: the architectural fact that stands in its place, and the obligation that fact transfers to whoever runs or composes the artifacts. Table 6.5-2 maps that treatment.

| Requested area | Finding in this repository | Mechanism that substitutes for it | Documented in |
|---|---|---|---|
| Monitoring infrastructure — metrics, log aggregation, tracing, alert management, dashboards | None of the five exists in any form; no telemetry dependency is declared or resolvable | Caller-side capture of stdout, stderr and exit status, with any aggregation performed outside the process | 6.5.2 |
| Observability patterns — health checks, performance and business metrics, SLA monitoring, capacity tracking | No health endpoint, no metric, no declared service level, no capacity plan | Invocation-and-compare as the health check; batch pass rate as the only meaningful indicator | 6.5.3 |
| Incident response — routing, escalation, runbooks, post-mortem, improvement tracking | No alert route, no escalation ladder, no runbook file, no incident record | A caller-owned response procedure; git history as the only durable improvement record | 6.5.4 |
| Basic monitoring practices to be followed instead | Nothing declared in the repository | Eight caller- and host-side practices, each with the party that owns it | 6.5.5 |

Two conclusions follow, and both matter to a reader deciding how much operational assurance this repository can give. First, observability is entirely the caller's responsibility: a wrapper must capture the stream, compare it with the expected 14 bytes and record the exit status, because nothing inside the process emits a metric, a record or a run identity. Second, that obligation is small and cheap to discharge — a single comparison plus a status code — which is why Section 6.5.5 states the practices as a short checklist rather than as a monitoring platform.

#### 6.5.1.1 Relationship to Section 5.4

Section 5.4.1 already establishes the architectural finding — three observables per run, no metrics endpoint, no health check, no trace export, no dashboard — and Section 5.4.2 establishes the absent logging and tracing. This section does not restate those findings; it documents the operational layer that a monitoring and observability chapter owes its reader: which infrastructure would have to exist, which signals are measurable today, which thresholds and routes an adopter should configure, what an operator should do when a run fails, and which basic practices hold the line in the absence of the rest.

#### 6.5.1.2 Conditions That Would Invalidate the Determination

The determination rests on four properties of the corpus, and losing any one of them brings part of this section into scope as an implemented architecture:

- **A long-lived or served component.** A process that stayed resident, bound a port or accepted requests would need a liveness and readiness probe, a latency histogram and an error-rate counter, because the pass rate over a batch would no longer describe it.
- **An emitted log record.** A program that wrote timestamps, levels or structured fields would create a log-aggregation requirement together with a retention and cardinality policy; today the only bytes are the payload, so there is nothing to aggregate.
- **A call to another component.** The first outbound call creates a distributed-tracing requirement, since a correlation identifier would have to cross a process boundary; today no artifact makes any call.
- **An input or state.** A program that read input or persisted a result would acquire failure modes — malformed input, partial writes, storage pressure — that a monitoring signal would need to distinguish; today failure collapses to one exit status plus stderr text.


### 6.5.2 Monitoring Infrastructure

No monitoring infrastructure exists in this system, and there is no artifact in which it could be declared: no manifest, lockfile, container definition, CI workflow or configuration file appears in any branch. The five infrastructure areas below are therefore documented as "absent, with a named substitute". Each states what the component would do, why it has no subject here, and what the caller must do instead.

Diagram 6.5-1 shows the complete monitoring architecture as it actually exists. The solid path is the only telemetry that can be produced: a caller capturing two streams and an exit status from a process that instruments nothing. The dotted edges terminate at the five infrastructure components a conventional diagram would fill.

**Diagram 6.5-1 — Monitoring architecture: caller-side capture as the only telemetry path, with the absent infrastructure components marked.**

```mermaid
flowchart TD
    subgraph CallerZone["Caller zone - the only place telemetry can originate"]
        INVOKE["Wrapper starts the runtime on PATH<br/>java hello.java, node hello.js or python3 hello.py"]
        CAP["Capture fd 1 and fd 2<br/>record exit status"]
        COMPARE{"14 bytes equal Hello, World!<br/>and exit status 0?"}
        REC["Run record: timestamp, runtime version,<br/>commit hash, status, payload digest"]
        INVOKE --> CAP
        CAP --> COMPARE
        COMPARE --> REC
    end
    subgraph RunZone["Run zone - one process, one write, no instrumentation"]
        PROC["Runtime process<br/>no logger, no exporter, no agent"]
        WRITE["Single formatted write of 14 bytes"]
        PROC --> WRITE
    end
    subgraph AbsentZone["Monitoring components that do not exist"]
        METRICS["No metrics registry,<br/>counter or scrape endpoint"]
        LOGAGG["No log shipper, store<br/>or retention policy"]
        TRACE["No trace collector, span<br/>or context propagation"]
        ALERT["No rule engine, alert manager<br/>or paging route"]
        DASH["No dashboard definition<br/>or renderer"]
    end
    INVOKE --> PROC
    WRITE --> CAP
    REC -.->|"nothing exported"| METRICS
    REC -.->|"no record shipped"| LOGAGG
    PROC -.->|"no span emitted"| TRACE
    COMPARE -.->|"threshold exists only if the wrapper defines it"| ALERT
    REC -.->|"no panel to feed"| DASH
```

Three properties of that diagram carry the rest of the section. The process boundary is opaque: nothing crosses it but 14 bytes and a status number. Every arrow that would fan out to a telemetry backend originates in the caller zone, not in the run zone — so any infrastructure an adopter needs is wrapper code, not repository code. And the failure signal a rule engine would consume does not exist until a human or harness writes the comparison.

#### 6.5.2.1 Metrics Collection

No metrics collection exists. There is no counter, gauge, histogram or timer in any file; no metrics registry, exporter or scrape endpoint; and no dependency from which one could be resolved, because the repository declares no dependencies at all. The word "metric" does not appear in the corpus.

The substitute is arithmetic on captured runs. Every quantity in Table 6.5-3 can be derived by a wrapper from the three observables without any change to the artifacts, and it is the complete set of metrics this system can support.

| Metric | Definition | How the caller obtains it | Cardinality |
|---|---|---|---|
| `run_total` | Count of invocations of one artifact over a window | Increment per invocation in the harness | One series per artifact |
| `run_passed` | Invocations whose stdout was exactly the 14-byte payload and whose status was 0 | Byte comparison per run, then count | One series per artifact |
| `run_status` | Distribution of exit statuses — 0 success, 1 runtime or compile diagnostic, 127 runtime not found, 120 CPython failed write at shutdown | Capture `$?` immediately after the invocation | Small fixed set of status codes |
| `payload_digest` | Digest of the captured stdout, compared with `bea8252ff4e80f41719ea13cdf007273` | One hash per run in the harness | Constant expected value |
| `stderr_bytes` | Bytes written to stderr, expected 0 on success | Capture fd 2 length | One series per artifact |
| `run_duration` | Wall time from process start to exit, dominated by runtime boot | Timestamp before and after invocation | One series per artifact |
| `bytes_out` | Bytes on stdout, expected 14 | Count captured bytes | One series per artifact |

The last metric deserves a note because it is a trap: exit status alone is not a health signal here. Output drift — the payload changing while the program still exits 0 — is invisible to every metric except `payload_digest` and `bytes_out`, which is why Section 5.4.1 lists drift as the failure class no in-system signal reports.

#### 6.5.2.2 Log Aggregation

No log aggregation exists, because no log record is produced. There is no logging framework, no log level, no logger name, no timestamp, no structured field, no correlation identifier and no destination other than the console. The sole occurrence of the token `log` in the repository is `console.log` at `hello.js:2`, which writes the program's payload to stdout rather than emitting a record; nothing writes to stderr on a successful run, and both executed artifacts produced zero stderr bytes.

| Logging capability | Present | Consequence for an adopter |
|---|---|---|
| Structured record with level and timestamp | No | A captured line carries no time, no severity and no run identity; the harness must stamp all three |
| Destination beyond fd 1 and fd 2 | No | Nothing can be shipped, rotated or retained by the system; the stream belongs to the caller's pipe |
| Correlation or run identifier | No | Concurrent runs are indistinguishable on a shared stream, since identical bytes arrive in arrival order only |
| Retention, rotation, redaction policy | No | Entirely a property of the caller's collector |

Aggregation is therefore a wrapper concern with one simplification worth naming: the payload is a public constant that contains no subject data, no credential and no identifier, so a collector that stores captured output needs no redaction rule — but it must add its own run identifier and timestamp if it wants an attributable record (Section 6.4.3.5 reaches the same conclusion from the audit angle).

#### 6.5.2.3 Distributed Tracing

No distributed tracing exists and none can: there is no trace context, no span, no correlation identifier, no propagation header, and no distributed interaction to trace, because no component calls another. No artifact opens a socket, resolves a host name or reads a URL, so the trace graph of any run is a single node.

What remains is a degenerate single-node span equal to the process lifetime, bounded by the per-run costs measured in Section 4.8: roughly 11–14 ms for `hello.py` and 19–25 ms for `hello.js` in this environment, with the Java artifact structurally consisting of JVM start-up plus in-memory compilation. Within one process the only intra-run sequence is start-up, one formatted write and exit, so there is no latency to attribute between stages and no fan-out to represent.

| Tracing element | Present | Substitute available to a caller |
|---|---|---|
| Trace identifier and span | No | The wrapper may mint one identifier per invocation and attach it to its own run record |
| Context propagation across processes | No | Impossible here — nothing is called, so no header has a carrier |
| Span timing of internal stages | No | Reveals nothing: one statement sits between start-up and exit |
| Export to a collector (OTLP, Jaeger, Zipkin) | No | No endpoint, protocol or SDK is configured or resolvable in the checkout |

For a caller supervising many concurrent runs the practical consequence is sharper than the absence of spans: without a run identifier there is no way to attribute a captured line to a run. A wrapper that needs that attribution must serialize invocations through a tagged channel, such as a per-run temporary file or a labelled pipe, rather than sharing one inherited stdout.

#### 6.5.2.4 Alert Management

No alert management exists: no rule, threshold, severity, silence, deduplication key, notification channel or paging route is defined anywhere, and there is no configuration file in which one could be. Alerting on this system is therefore a wrapper responsibility in full — which is cheap, because the only conditions worth alerting on are derivable from a captured run.

Table 6.5-5 is the alert threshold matrix this specification recommends for any wrapper or pipeline that runs the artifacts. Every threshold is a caller-side rule; none is implemented in the repository, and the repository makes no commitment to any of them.

| Signal | Condition | Severity | Response |
|---|---|---|---|
| Runtime resolution | Exit status 127, or `command not found` on stderr | Critical — blocks all runs of that artifact | Restore the runtime or correct `PATH` on the host, then re-run |
| Source rejected | Non-zero exit with empty stdout and runtime or compiler diagnostics on stderr | Critical | Restore the file from git at a known commit; confirm the invocation (`java hello.java`, not `javac hello.java`) |
| Payload drift | Exit status 0 but stdout differs from `Hello, World!`, digest `bea8252ff4e80f41719ea13cdf007273` | Critical | Treat as a change to the artifact or its toolchain; inspect `git diff` and the runtime version before accepting |
| Silent failure | Exit status non-zero with no stdout and no stderr | Warning | Investigate the runtime and host, since no in-system diagnostic exists for this class |
| Blocked write | Invocation exceeds the wrapper's deadline with no output and no exit status | Warning | Drain or close the pipe on the reading side; the process itself has no timeout |
| Batch pass rate | `run_passed / run_total` below the wrapper's objective over a window | Warning | Identify the failing status class from `run_status` before acting |
| Latency regression | `run_duration` exceeds its baseline band by a set factor | Informational | Attribute to host load or a changed runtime version; the program's own work is unmeasurable |

Two rules about that matrix matter more than its rows. First, no threshold is worth configuring until the payload comparison exists, because the highest-severity failure — drift under exit 0 — is otherwise invisible. Second, no rule should page a human on a single run: each run is an independent, stateless, idempotent invocation, so the actionable signal is a change in pass rate over a window rather than one non-zero status.

#### 6.5.2.5 Dashboard Design

No dashboard exists — no Grafana JSON, no equivalent export, no panel definition — and there is no metrics store for one to query. The layout below is therefore a specification for the smallest dashboard a wrapper can populate from data it must itself collect: the run record shown on Diagram 6.5-1. It is ordered by the question an operator asks first.

**Diagram 6.5-3 — Recommended dashboard layout for a wrapper, populated from caller-side run records only.**

```mermaid
flowchart TD
    subgraph RowOne["Row 1 - is the system healthy right now?"]
        P1["Pass rate<br/>run_passed / run_total<br/>per artifact, rolling window"]
        P2["Failures by status class<br/>0, 1, 120, 127, timeout"]
        P3["Payload integrity<br/>digest matches expected constant"]
    end
    subgraph RowTwo["Row 2 - what is the cost?"]
        P4["Run duration<br/>per-run wall time by artifact"]
        P5["Batch throughput<br/>runs per second, sequential"]
        P6["Run volume<br/>invocations per window"]
    end
    subgraph RowThree["Row 3 - what changed?"]
        P7["Commit hash in use<br/>per invoking environment"]
        P8["Runtime versions observed<br/>JDK, Node.js, CPython"]
        P9["Last failing run<br/>timestamp and captured stderr"]
    end
    subgraph EmptyPanels["Panels a conventional dashboard would have and this system cannot fill"]
        E1["No service latency percentile"]
        E2["No error rate by endpoint"]
        E3["No resource saturation graph"]
        E4["No dependency or queue depth"]
    end
    RowOne --> RowTwo
    RowTwo --> RowThree
    RowThree -.->|"no data source exists"| EmptyPanels
```

Three design constraints follow from the data actually available. The dashboard must be per-artifact rather than per-service, because the three programs share no runtime and no lifecycle. It must show the commit hash and the runtime version beside the pass rate, because a failure is far more likely to originate in one of those than in the ten lines of code. And it must treat payload integrity as a first-class panel rather than a detail, since it is the one check that catches the failure mode no exit status reveals.


### 6.5.3 Observability Patterns

The five observability patterns below are the ones a monitoring chapter normally derives from instrumentation. Here each is derived instead from the invocation contract: a runtime start-up, one 14-byte write, an exit status and, on failure, stderr text. Where a pattern has no in-system implementation, the sub-section states the observable that stands in its place and the measurement a caller can perform.

#### 6.5.3.1 Health Checks

No health check exists in the system: no liveness endpoint, no readiness endpoint, no `/health`, `/healthz` or `/status` path, no port binding, no supervisor configuration and no self-test. There is no long-lived process to probe, so a probe would have nothing to interrogate between runs. Because no log record can be produced either (Table 6.5-4, Section 6.5.2.2), a health signal must come from the invocation itself.

The health check this system supports is an invocation-and-compare, and it must assert both parts. Table 6.5-6 states the three checks worth running and the failure class each detects.

| Check | Procedure | Pass criterion | Failure class detected |
|---|---|---|---|
| Runtime present | Resolve and start the runtime for the artifact | Process starts; a status other than 127 | Runtime absent or not on `PATH` |
| Artifact runs | `java hello.java`, `node hello.js` or `python3 hello.py` | Exit status 0 | Source rejected, host condition, or failed write |
| Payload intact | Compare captured stdout with `Hello, World!` or digest `bea8252ff4e80f41719ea13cdf007273` | Byte-identical 14 bytes | Output drift that still exits 0 |

Three properties of that check deserve precision. Exit status alone is insufficient: a run can exit 0 with wrong output, so the comparison is the assertion and the status is corroboration. The Java artifact needs `java hello.java` under JDK 11 or later, not `javac hello.java`, which fails on the public-class/file-name rule (Section 3.6.1) — a check written with `javac` reports a false failure. And a blocked write produces neither output nor status, so the check needs an external deadline; no artifact contains a timeout.

The check is idempotent and side-effect free: a run writes no file, opens no socket and leaves `git status` clean, so it can be repeated as often as a pipeline wishes. Its one genuine limitation is scope — it proves that a toolchain starts and writes to standard output on the host being tested, and proves nothing about any other host.

#### 6.5.3.2 Performance Metrics

No performance metric is declared, collected or exported, and no code sets a timeout, reads a clock or measures itself. What can be documented is the measured wall time per run, which is dominated by runtime start-up rather than by the program's own work: the artifact executes a single formatted write of 14 bytes, so the measurable cost is process creation and runtime initialisation.

| Artifact | Observed per-run wall time | Sequential throughput | Basis |
|---|---|---|---|
| `hello.py` | 11–14 ms across five samples; ~11 ms mean over a 20-run batch | ~91 runs per second | CPython 3.12.3 in the verification environment (Section 4.8) |
| `hello.js` | 19–25 ms across five samples; ~21 ms mean over a 20-run batch | ~48 runs per second | Node.js v22.23.5 in the verification environment (Section 4.8) |
| `hello.java` | Not measured — no JDK installed | Not established | Structurally JVM start-up plus in-memory compilation, paid in full per run |

Latency percentiles are the wrong instrument here: with one statement per run there is no internal distribution to summarise, and the run-to-run spread of a few milliseconds tracks process creation and host load rather than program behaviour. The metrics that do carry meaning are `run_duration` as a regression detector for the host or the runtime version, and `run_passed / run_total` over a batch as the pass rate. Section 5.4.5 reaches the same reading from the service-level angle, and its conclusion holds: a latency objective written against these artifacts would describe the host's CPU, disk and runtime version, not the code.

#### 6.5.3.3 Business Metrics

There is no business domain to measure. The system processes no order, no payment, no user, no session and no record; the corpus contains no identifier, no count and no quantity other than the length of its own output. Business metrics are therefore not merely unimplemented but undefined — there is no transaction to count and no subject whose outcome could be aggregated.

What the artifacts do encode is a single assertion about the environment, and it is the nearest thing to a business indicator the system has.

| Indicator | What it proves | What it cannot prove |
|---|---|---|
| Toolchain availability per language | That the JDK, Node.js or CPython runtime on this host starts and writes to standard output | That the runtime version matches any expected or supported version, since none is pinned |
| Output contract intact | That the artifact still emits the constant 14-byte line its own comment documents | That a consumer of the line behaved correctly |
| Regression in the sample set | That a change to the three files altered output or broke execution | That any dependent system is unaffected; nothing depends on these files |

The honest framing is that these are toolchain smoke-test results, not business metrics. A team adopting the artifacts into a pipeline should record them as environment-verification outcomes against a deployment gate, and should not present them as evidence about product behaviour.

#### 6.5.3.4 SLA Monitoring

No service-level indicator, objective, agreement, error budget or availability target is declared anywhere in the repository, and no code measures a deadline. Section 4.8 establishes the structural reason: with no server, no request and no timeout, availability and error rate have no subject. There is accordingly nothing to monitor against an SLA and no agreement to breach.

What can be monitored is a batch pass rate, which is the only service-level indicator the architecture supports. The objectives in Table 6.5-8 are recommendations this specification makes for an adopting caller; they are not commitments of the repository, which makes none.

| Service-level indicator | Measurement | Recommended objective | Status today |
|---|---|---|---|
| Verification pass rate | Runs whose stdout matched the payload and whose status was 0, divided by total runs in the window | 100 % over the window; a single failure is investigated rather than tolerated | Not measured — no test, assertion or harness exists in the repository |
| Invocation completion | Runs that produced an exit status within the caller's deadline | 100 %; a run with no status is a blocked write, not a slow success | Not measured — no timeout, alarm or supervisor in any file |
| Toolchain conformance | Runs whose observed runtime version matches the version the caller pinned | 100 % of gated environments | Not enforceable from the repository — no version is pinned (Section 6.4.5.1) |
| Recovery after failure | Time from a failed verification to a passing one | Bounded by the caller's incident process | Undefined — nothing detects a failure or records a recovery |

Two consequences follow for anyone writing an SLA around these programs. Because each run costs a full runtime start-up, the throughput figure is a host property: roughly 91 runs per second for `hello.py` and 48 for `hello.js` in this environment, degrading with host load. And because a blocked write has no internal bound, any availability objective must be enforced by the caller's `timeout`, CI job limit or supervisor, or the run will hang indefinitely with no signal that it has.

#### 6.5.3.5 Capacity Tracking

Nothing tracks capacity, because the system consumes nothing that accumulates: no connection pool, no queue, no cache, no storage, no session and no resident process. A run's resource footprint is one process for a few tens of milliseconds, and it releases everything at exit. The corpus contains no configuration in which a limit could be declared.

| Capacity dimension | Consumption per run | Constraint that actually binds | Owner |
|---|---|---|---|
| Process slots | One process, alive tens of milliseconds | The host's or runner's concurrent process limit, not the artifacts | Caller and host |
| CPU | Runtime boot dominates; the program's work is one write | Host CPU count, since a sequential batch is start-up bound | Host provisioning |
| Memory | One interpreter or JVM instance for the run's duration | Host memory divided by permitted concurrency; a JVM instance is the largest of the three | Host provisioning |
| File descriptors and pipes | One readable source file, one inherited stdout, optionally stderr | Pipe buffering: a consumer that stops draining blocks the write with no bound | Caller harness |
| Disk | No writes by any artifact; a run leaves `git status` clean | None from the artifacts — only tooling such as `python3 -m py_compile` writes `__pycache__/` | Caller tooling |

The practical capacity statement is therefore simple and worth stating plainly: the only scarcities are the number of concurrent runtime processes a host permits and the throughput of runtime start-up. Because no warm path exists — each run pays a full start-up, as Section 5.4.5 records — the cheapest way to raise throughput is to run the artifacts concurrently across cores rather than to attempt to keep anything resident. The cheapest way to bound the descriptor risk is to consume the output promptly, since a blocked write consumes a process slot indefinitely.


### 6.5.4 Incident Response

No incident-response capability exists in the repository: no alert route, no on-call rotation, no escalation ladder, no runbook, no incident record and no post-mortem template. There is also no process to be interrupted — a failure affects exactly one invocation, leaves no state behind, and is cleared by re-running the artifact successfully. Section 6.5.4 therefore documents the response procedure a caller should own, and it is deliberately small, because the blast radius of any failure is one run of one file.

#### 6.5.4.1 Alert Routing

No routing exists: no alert manager, no notification channel, no webhook, no paging integration and no severity mapping. The repository contains no destination of any kind — not a URL, not an address, not a team name — so the route for any alert is a property of whatever wrapper or CI platform invokes the artifact.

Diagram 6.5-2 shows the alert flow this specification recommends: classification at the point of detection, a route chosen by condition rather than by artifact, and escalation only for the classes that need a human. Dotted edges mark the routing components that do not exist in the system.

**Diagram 6.5-2 — Alert flow: detection in the caller, classification by failure condition, routing and escalation outside the repository.**

```mermaid
flowchart TD
    DET["Caller detects a failed check<br/>status, digest or deadline"]
    CLS{"Which condition<br/>matched?"}
    DET --> CLS
    CLS -->|"status 127 or command not found"| C1["Runtime unavailable"]
    CLS -->|"non-zero with stderr diagnostics"| C2["Source or host rejected the run"]
    CLS -->|"status 0 but digest differs"| C3["Payload drift"]
    CLS -->|"no status before deadline"| C4["Blocked write"]
    CLS -->|"pass rate below objective"| C5["Batch degradation"]
    C1 --> R1["Route: host or platform owner<br/>restore runtime, re-run"]
    C2 --> R2["Route: artifact owner<br/>restore from git, confirm invocation"]
    C3 --> R3["Route: artifact owner and reviewer<br/>treat as a change until proven otherwise"]
    C4 --> R4["Route: pipeline owner<br/>drain or close the pipe"]
    C5 --> R5["Route: pipeline owner<br/>inspect status distribution first"]
    R1 --> ESC{"Blocking a gate<br/>or recurring?"}
    R2 --> ESC
    R3 --> ESC
    R4 --> ESC
    R5 --> ESC
    ESC -->|"no"| REC["Record the run outcome<br/>and continue"]
    ESC -->|"yes"| ESCAL["Escalate to the owning team<br/>with commit hash, runtime version and captured output"]
    ESCAL --> FIX["Remedy applied outside the repository"]
    FIX --> VER["Re-run the three checks<br/>until 100 percent pass"]
    VER --> PM["Post-mortem only if the cause was not environmental"]
    subgraph AbsentRoute["Routing components that do not exist"]
        NORULE["No rule engine or threshold definition"]
        NOMGR["No alert manager, deduplication or silencing"]
        NOPAGE["No pager, webhook or notification channel"]
        NOONCALL["No on-call rotation or escalation target"]
    end
    DET -.->|"no rule to evaluate"| NORULE
    ESC -.->|"no manager to route through"| NOMGR
    ESCAL -.->|"no channel declared"| NOPAGE
    ESCAL -.->|"no rotation exists"| NOONCALL
```

Table 6.5-9 is the routing matrix behind that diagram, stated as the minimum a caller should configure.

| Condition | Default route | Blocking effect | Human needed |
|---|---|---|---|
| Runtime unavailable (status 127) | Host or platform owner | Blocks every run of that artifact on that host | Yes — a provisioning change is required |
| Source or host rejected the run (non-zero status with stderr) | Artifact owner or pipeline owner | Blocks the gate the run serves | Yes, unless a known transient host condition explains it |
| Payload drift (status 0, wrong bytes) | Artifact owner and reviewer | Blocks the gate and forbids accepting the run as healthy | Yes — treat as a change until the cause is identified |
| Blocked write (no status before deadline) | Pipeline owner | Blocks the invoking job until killed | Yes — the pipe must be drained or closed from the reading side |
| Batch pass rate below objective | Pipeline owner | Degrades confidence in the gate | Not immediately; classify by status first |

The routing rule that matters most is the third row. Because a drifted run exits 0, a pipeline that routes only on non-zero status will never receive this alert; routing on the payload comparison is what makes the route exist at all.

#### 6.5.4.2 Escalation Procedures

No escalation procedure exists in the repository — no severity ladder, no time-based escalation, no named owner and no contact information. The only identities recorded anywhere are git commit authors, which is a provenance record rather than an escalation path. What follows is the escalation ladder a deployment of these artifacts should define, ordered by the party that can actually act.

| Tier | Trigger | Party who can act | Expected action |
|---|---|---|---|
| 1 | A single failed verification of one artifact | Pipeline or harness owner | Re-run; classify the failure from status and stderr; confirm the runtime is present |
| 2 | Repeated failures, or drift on a run that exits 0 | Artifact owner and reviewer | Compare `git diff` with the last known-good commit; confirm the invocation form and the runtime version |
| 3 | Failure that persists across restored sources and correct invocations | Host or platform owner | Inspect host provisioning, runtime installation and descriptor state |
| 4 | Drift or failure that a source review cannot explain | Repository owner and source host administrator | Investigate provenance: commit signatures, branch protection and who pushed what |

Escalation here is unusually cheap to run correctly, because the artefacts are recoverable and the failure classes are few. Three properties shorten every tier: re-running is always safe and idempotent, since no state changes; the source can be restored from `origin` at a known commit; and the diagnostic text the runtime or shell produced on stderr usually names the condition outright. A tier that cannot be resolved by restoring the file and re-running is almost certainly an environment problem, not a code problem.

#### 6.5.4.3 Runbooks

No runbook exists in the repository, and no documentation of any kind remains: the only documentation file ever committed, `README.md`, was deleted in commit `0664094`, and nothing replaced it. The runbooks below are therefore written here, as the operational documentation the system lacks, keyed to the failure classes established in Section 5.4.3.

| Symptom | Diagnosis | Remedy | Owner |
|---|---|---|---|
| `command not found`, status 127 | Confirm the runtime is installed and on `PATH` for the invoking account | Install the runtime or correct `PATH`; for Java confirm a JDK 11+ is present | Host |
| Compile error naming the public class `Hello` | The invocation used `javac hello.java` | Invoke `java hello.java` under JDK 11+ instead; the file name cannot change without renaming the artifact | Pipeline |
| Traceback or syntax error on stderr, empty stdout | The source file is damaged or truncated | Restore from git at the last known-good commit and re-run | Artifact owner |
| Output present but not `Hello, World!` | Payload drift under exit status 0 | Compare `git diff` and the runtime version; treat the run as failed; restore or accept the change deliberately | Artifact owner and reviewer |
| No output, no exit status, no error | A blocked write on a full or unread pipe | Drain or close the pipe from the reading side; add an external deadline to the invocation | Pipeline |
| Non-zero status with no diagnostic text | Abnormal termination after start-up | Rule out host conditions — memory, descriptor limits, signals — then re-run | Host |
| Runs succeed but throughput collapses | Host load or a different runtime version | Compare `run_duration` against its baseline and confirm the runtime version in use | Host and pipeline |

Two entries deserve emphasis because they are the ones a reader will hit first. The Java row is not a code defect but an invocation defect: the artifact is valid under `java hello.java` and invalid under `javac hello.java`, so the runbook entry is a correction of the command rather than a change to the file. The drift row is the only entry that cannot be diagnosed from a status code, which is why the runbook's first step for it is a comparison against the expected payload rather than an inspection of the exit status.

#### 6.5.4.4 Post-Mortem Process

No post-mortem process, template or incident record exists, and the system stores no incident data: with no logging and no trace, there is nothing an investigator could query after the fact. The durable record available is git history — six commits dated 2026-10-28, spanning the creation of the three artifacts, the deletion of `README.md` and the addition of the behaviour comments — plus whatever the caller's harness captured at the time.

A post-mortem for this system is therefore reconstructive and short, and it needs only four inputs, all of which the caller must have captured: the commit hash that ran, the runtime version in use, the captured stdout and stderr, and the exit status or deadline outcome. If those four exist, the incident is explained by the routing matrix in Section 6.5.4.1 in almost every case; if they do not, the incident is not reconstructible, because nothing in the process emits metadata.

| Post-mortem question | Answerable from the repository | Answerable from a caller-captured run record |
|---|---|---|
| What revision ran? | Yes — HEAD at the time, from git reflog or the harness's recorded checkout | Yes, if the harness logged it |
| Which runtime and version executed the file? | No — no version is pinned or recorded anywhere | Yes, if the harness logged `--version` |
| What did the run actually produce? | No — output is not stored | Yes, if stdout and stderr were captured |
| Who ran it and when? | No — no run is recorded | Yes, if the harness logged identity and a timestamp |

The gap in the first column is the finding: the repository can prove which revision exists, and cannot prove anything about a run. A caller that wants post-mortems should therefore treat the four run-record fields as mandatory output of its wrapper, which is the same record Diagram 6.5-1 places in the caller zone.

#### 6.5.4.5 Improvement Tracking

No improvement tracking exists in the repository: no issue template, no backlog file, no changelog, no release notes, no tags and no milestone. The only mechanism by which an improvement becomes visible is a commit, and the history shows the pattern — six commits, each a small self-contained change, with the last two removing documentation and adding behaviour comments.

| Improvement class | Where it is tracked | Current state |
|---|---|---|
| A change to the artifacts | Git commits on the source host, with review as the only gate | Active — six commits, 0 tags, no release marking |
| A monitoring or alerting rule | Nowhere in the repository; it belongs to the caller's wrapper and pipeline configuration | Absent — no configuration exists to change |
| A runbook or procedure | Nowhere in the repository; `README.md` was deleted and not replaced | Absent — the runbooks in Section 6.5.4.3 live only in this specification |
| A host or runtime provisioning fix | The host's own configuration management, outside version control here | Untracked — no pin, no image, no recorded version |

Three improvements close the largest gaps for the least effort, and each is caller-side: add a wrapper that captures the four run-record fields; add the payload comparison to every gate so drift becomes visible; and keep a written runbook beside the pipeline that invokes the artifacts. None requires a change to the three source files, and none can be satisfied by one.


### 6.5.5 Basic Monitoring Practices Adopted Instead

Because the system implements no monitoring of its own, the assurance that exists is inherited from the host and the caller, exactly as Section 6.4.6 establishes for security. The ten practices below are the basic monitoring this specification recommends in place of a monitoring architecture. They are stated with the party that must apply each and the state observed in this checkout, and they are ordered so that implementing them top to bottom closes the largest gaps first.

| Practice | What it requires here | Owner | State observed |
|---|---|---|---|
| Capture the three observables | Record stdout bytes, stderr bytes and the exit status of every invocation; nothing else is emitted | Caller harness or CI job | Open — the repository contains no test, assertion or harness |
| Compare the payload, not the status | Assert stdout equals `Hello, World!` or its digest `bea8252ff4e80f41719ea13cdf007273`; exit 0 alone does not prove the run was correct | Caller harness | Open — no comparison exists anywhere |
| Stamp a run record | Attach a timestamp, run identifier, invoking identity, commit hash and runtime version, since the process emits none of them | Caller harness | Open — no run metadata is produced by any artifact |
| Impose an external deadline | Bound each invocation with a shell `timeout`, a CI job limit or a supervisor, because no artifact contains one and a blocked write never returns | Caller or pipeline | Open — no timeout, alarm or supervisor configuration exists |
| Verify the runtime is present before use | Resolve each runtime on `PATH` and fail the gate with a distinct message on status 127, so an absent toolchain is not mistaken for a broken artifact | Pipeline | Open — no pre-check and no version pin exists |
| Record the runtime versions in use | Log the observed JDK, Node.js and CPython versions alongside each run, because no manifest pins them and a version change alters the measured cost | Host and pipeline | Open — no manifest, lockfile or image records a version |
| Track pass rate over a window | Aggregate `run_passed / run_total` per artifact, and alert on a changed rate rather than on a single non-zero status | Caller harness | Open — no metrics collection exists |
| Keep an independent clone and the consumed commit hash | Treat `origin` as the only copy today: 0 tags, no replica, no release record marks a known-good revision | Operator and source host | Open — one HTTPS remote, no tags, no backups declared |
| Keep the runbook beside the pipeline | Write the failure remedies of Section 6.5.4.3 where the pipeline lives, since `README.md` was deleted and nothing replaced it | Pipeline owner | Open — no runbook or operational documentation remains in the repository |
| Review every change, since that is the only gate | Use the source host's review and branch protection as the sole control before a change reaches a runner; no hook, workflow or scanner exists in the checkout | Source host settings and reviewer | Unobservable from the checkout — no review, approval or status-check requirement is documented in it |

Three of those practices carry most of the value and cost almost nothing. The payload comparison turns the one invisible failure — drift under exit 0 — into a visible one. The external deadline converts an unbounded hang into a definite failure. The run record makes every other practice possible: without it there is no pass rate to aggregate, no incident to reconstruct and no post-mortem to write.

**Minimum monitoring loop per invocation.** The complete monitoring procedure this system supports is four steps, and a wrapper that performs them has extracted everything the architecture can yield:

1. Start the runtime with the artifact and a known working directory, capturing stdout and stderr separately.
2. Read the exit status immediately, and classify it against the known statuses 0, 1, 120 and 127.
3. Compare the captured stdout with the 14-byte payload, so that drift is detected even when the status is 0.
4. Emit one run record carrying the timestamp, run identifier, commit hash, runtime version, status, byte count and digest, and feed it to whatever aggregation the pipeline has.

Table 6.5-11 states, per signal, whether it is obtainable and what its absence means, which is the summary a reader needs before deciding what to build around these artifacts.

| Signal a monitoring system wants | Obtainable here | What its absence means in practice |
|---|---|---|
| Output content and byte count | Yes — from captured stdout | The only assertion of correctness available; must be compared, not just captured |
| Exit status | Yes — from the shell immediately after the run | Collapses every internal failure into one number, which is why classification uses stderr as well |
| Failure diagnostic text | Yes — from captured stderr, on failure only | Free-form runtime or shell text; no level, timestamp or machine-readable field |
| Internal timing, latency percentiles | No — nothing is instrumented | Only per-run wall time is measurable, and it measures runtime start-up |
| Trace or call graph | No — no outbound call and no context | A single-node span at best; nothing to propagate |
| Business or domain event | No — no domain exists | The nearest indicator is toolchain availability, which is an environment assertion |
| Resource saturation or capacity metric | No — nothing is resident or pooled | Constrained by host CPU and concurrent process limit only |

Two closing points follow from the table. The system's observability is not deficient in the sense of missing capability that could be switched on: it is complete for what the artifacts do, which is to start, write once and exit, and every signal beyond that would have to be manufactured outside the process. And the practices above are not a substitute for a monitoring architecture in a larger system — they are the whole of what this repository's architecture can support, and Section 6.5.1.2 names the four changes that would make the rest of this section applicable.


### 6.5.6 References

- `hello.java` — the Java artifact: 6 lines, 173 bytes; Javadoc at line 2, `public static void main(String[] args)` at line 3, `System.out.println("Hello, World!")` at line 4. Establishes that the only operation is an unconditional write, that `args` is declared but never read, and that no logger, exporter or telemetry agent exists in the file (Sections 6.5.1, 6.5.3.1, 6.5.4.3).
- `hello.js` — the Node.js artifact: 2 lines, 80 bytes; JSDoc at line 1, a single top-level `console.log("Hello, World!")` at line 2. Establishes the sole occurrence of the token `log` in the corpus — the payload, not a log record — and the absence of any module, export or instrumentation hook (Sections 6.5.1, 6.5.2.2).
- `hello.py` — the CPython artifact: 2 lines, 68 bytes; `#` comment at line 1, module-level `print("Hello, World!")` at line 2. Establishes the executed payload and the exit-120 failed-write behaviour cited in the alert threshold matrix (Sections 6.5.2.4, 6.5.4.1).
- `/` (repository root, path `""`) — the entire system: three files and no sub-folder, manifest, lockfile, configuration file, `.env`, `Dockerfile`, CI workflow, dashboard export or alerting rule. Establishes every absence in Table 6.5-1 and the "no artifact in which monitoring could be declared" finding in Section 6.5.2.
- `.git/` — repository metadata: `ls -a` shows only `.git` beside the three files. Establishes the commit history and branch set used for the change-provenance and improvement-tracking findings (Sections 6.5.4.4, 6.5.4.5).
- Git history and branches — six commits dated 2026-10-28 (`c9bac6c` initial commit, `0cffdc1` hello.js, `b16b93a` hello.py, `a64c831` hello.java, `0664094` deletion of `README.md`, `58d45eb` behaviour comments), 0 tags; `main` and every `origin/*` branch carry the same three paths plus, on one documentation branch only, specification markdown. Establishes the absence of monitoring configuration in any branch, the deletion of the only documentation file, and the limits of post-mortem reconstruction (Sections 6.5.1, 6.5.4.4).
- Keyword sweeps over all tracked files — `git grep -n -i -E "log|metric|trace|span|health|observ|monitor|alert|probe|prometheus|micrometer|opentelemetry|datadog|newrelic|sentry|statsd|grafana|dashboard|signal|exit\(|assert|catch|except|throw"` returns one hit (`hello.js:2`), and the sweep for `getenv|process.env|os.environ|port|localhost|http|socket|secret|token|password` returns none. Establishes the absent-instrumentation and absent-configuration findings throughout Section 6.5.
- Executed verification on the inspection host (CPython 3.12.3, Node.js v22.23.5, no JDK installed) — `node hello.js` and `python3 hello.py` each printed `Hello, World!`, wrote zero bytes to stderr, produced 14 bytes of output and exited 0. Establishes the payload contract, the byte count and the success status used in the metric definitions, the health checks and the alert thresholds (Sections 6.5.2.1, 6.5.3.1, 6.5.5).
- Cross-referenced specification sections: 3.6 Development & Deployment (no build system, no CI/CD, no container, deployment as a file copy, and the invocation contract including the `javac`/`java hello.java` distinction); 4.8 Timing and SLA Considerations (per-run wall times of 11–14 ms for `hello.py` and 19–25 ms for `hello.js`, 20-run batches of 222 ms and 414 ms, and the absent timeout and retry behaviour); 5.1 High-Level Architecture (single-write data flow and the artifacts' toolchain-proof purpose); 5.4 Cross-Cutting Concerns (5.4.1 the three observables and the pass-rate framing, 5.4.2 absent logging and tracing, 5.4.3 the failure taxonomy, 5.4.5 measured costs); 6.4 Security Architecture (6.4.3.5 audit-record limits and the payload digest, 6.4.5.1 absent runtime vulnerability management, 6.4.6 practices-in-lieu pattern mirrored in Section 6.5.5).
- No web sources were used. Every statement rests on the three committed files, the git metadata listed above, the executed runs described, or the specification sections cross-referenced in the preceding entry.


## 6.6 Testing Strategy

### 6.6.1 Applicability Determination

**Detailed Testing Strategy is not applicable for this system.**

The repository is three single-file programs at its root — `hello.java` (6 lines, 173 bytes), `hello.js` (2 lines, 80 bytes) and `hello.py` (2 lines, 68 bytes) — and nothing else. `git ls-files` returns exactly those three paths, and `ls -A` shows no other entry beside `.git`: no manifest, no lockfile, no sub-folder, no test directory, no CI workflow, no linter, no coverage configuration, and no `.gitignore`. A strategy covering unit, integration, end-to-end, performance, browser and security testing presupposes units with interfaces, components that exchange data, a deployed environment and a user journey. This system has none of them: each artifact starts, writes the constant 14-byte line `Hello, World!` to standard output, and exits 0.

The absence of a test strategy is measured rather than inferred from missing file names:

- A case-insensitive sweep of every tracked file for `test`, `junit`, `pytest`, `jest`, `mocha`, `vitest`, `assert`, `coverage`, `lint`, `github`, `workflow`, `maven`, `gradle`, `docker` and `makefile` returns no match at all, so no test code, assertion, runner or pipeline has ever been committed.
- All ten lines of committed source were read. Each artifact holds exactly one output statement, no input statement, no branch, no loop, no exception handler, no state and no second stream.
- Git history holds six commits and no tag: the initial commit, the three artifacts, the deletion of `README.md` in `0664094`, and the addition of the one-line behaviour comments in `58d45eb`. No commit introduces or removes a test.
- The only written statement of expected behaviour in the repository is the inline comment in each file (`hello.java:2`, `hello.js:1`, `hello.py:1`), feature F-005 in Section 2.1.6, which asserts `Prints "Hello, World!" to standard output.`

Table 6.6-1 answers each testing area the specification template requests with the subject that actually exists, the treatment this section gives it, and where that treatment is documented.

| Requested area | Subject present in this repository | What stands in its place | Documented in |
|---|---|---|---|
| Unit testing | Three entry points, none returning a value: a `public static void main`, a top-level statement, a module-level statement | One process-level output-contract assertion per artifact | 6.6.2.1 |
| Integration and API testing | No second component, no service, no database, no outbound call | The invocation contract of Section 3.6.3, asserted as a contract test | 6.6.2.2 |
| End-to-end, UI, performance, browser testing | No UI, no request path, no workload, no browser target | Seven CLI scenarios, including failure injection | 6.6.2.3 |
| Automation, quality metrics, security testing, environments | No pipeline, no instrumentation, no input channel, no configuration | Caller-side gates, three measurable metrics, environmental checks | 6.6.3–6.6.6 |

**Why a single process-level assertion is nonetheless complete coverage.** The usual risk in an untested codebase is an untested branch or path. Here there is no branch to miss: the statement the test exercises is the only executable statement in the file, and it sits on the sole causal path from start-up to output. A test that starts the runtime, invokes the artifact and compares the captured stdout therefore executes every line of logic the artifact contains. Statement coverage is 100 % by construction, and branch coverage is undefined because no artifact contains a conditional. That is why this section documents a minimal strategy rather than a truncated one.

**Current assurance, and what it rests on.** No test exists, so the assurance available today is source review of ten lines plus the comment that states the expected output. To establish that a test harness would work, three candidate harnesses were built outside the checkout and run against the committed artifacts: a pytest 9.2.0 suite of subprocess assertions (`3 passed in 0.06s`), a `python3 -m unittest` case (`Ran 1 test in 0.012s`), and a `node --test` suite (`# tests 2 # pass 2 # fail 0`, `duration_ms: 80.26`). Two of the three artifacts printed the identical 14 bytes with digest `bea8252ff4e80f41719ea13cdf007273`; the Java artifact could not be executed because no JDK is installed in the inspection environment, a limitation Section 3.6.1 records for the toolchain as a whole.

**Conditions that would bring the rest of a testing strategy into scope.** The determination rests on properties of the corpus, and losing any one of them makes part of this section an implemented strategy rather than a recommendation:

- **An input channel** — reading stdin, arguments or an environment variable would create malformed-input and boundary cases that a single constant assertion cannot reach; `args` is declared at `hello.java:3` and never read, and no artifact reads any other input.
- **A second component** — the first call to another program, service or store would make integration and mocking strategy necessary; today no artifact references another.
- **Persisted or retained state** — a written file, a record or a cache would add setup, teardown and isolation requirements; currently a run leaves the working tree clean.
- **A user interface or a request path** — either would make end-to-end and browser automation applicable, and would give performance testing a response-time subject instead of process start-up.
- **A declared dependency** — any manifest would introduce a resolvable dependency whose vulnerabilities and updates need scanning; the repository declares none.


### 6.6.2 Testing Approach

The testing approach for this system is one assertion per artifact, executed at the process boundary: start the runtime on the artifact, capture stdout and stderr, and compare the captured bytes and the exit status with the contract the source states. Table 6.6-2 is the complete contract-test inventory; the failure-injection cases that complete the suite are listed in Table 6.6-9.

| Test ID | Artifact | Assertion | Traces to |
|---|---|---|---|
| TC-01 | `hello.py` | `python3 hello.py` exits 0, stdout is `Hello, World!\n` (14 bytes), stderr is empty | F-001, F-004, F-005 |
| TC-02 | `hello.js` | `node hello.js` exits 0, stdout is `Hello, World!\n` (14 bytes), stderr is empty | F-001, F-003, F-005 |
| TC-03 | `hello.java` | `java hello.java` exits 0 and stdout, with the trailing line terminator normalized, is `Hello, World!` | F-001, F-002, F-005 |
| TC-04 | All three | Outputs are byte-identical apart from the Java line separator; digests agree | F-001 |

TC-03 must not be written as `javac hello.java` followed by `java Hello`. That invocation fails on the public-class/file-name rule (Section 3.6.1), so a harness built on it reports a permanent false failure; the source-file launcher is the only command that runs the artifact as committed.

#### 6.6.2.1 Unit Testing

**What the unit is.** No artifact exposes a callable unit with a return value. `Hello.main` is `public static void` and writes to `System.out` (`hello.java:3-4`); `hello.js` declares no function, class or export; and importing `hello.py` executes its print at module load and exposes no symbol. The unit of test is therefore the process, and a "unit test" here starts a child process and asserts on its three observables — stdout bytes, stderr bytes and exit status — exactly as Section 6.5.3.1 frames the health check.

**Frameworks and tools.** Table 6.6-3 records the framework per language and what was actually observed in the inspection environment. The Python and Node.js options need no installation, because both runners ship with the runtime the artifact already requires; the Java option does not exist in this checkout at all.

| Language | Framework and assertion library | Observed availability | Version basis |
|---|---|---|---|
| Python | `pytest` with plain `assert`; stdlib `unittest` as the zero-install alternative | Present and exercised — `pytest 9.2.0`, `python3 -m unittest` | Both runners executed a passing case against `hello.py` |
| Node.js | Built-in `node:test` with `node:assert/strict` and `node:child_process` | Present and exercised — `node --test` on Node.js v22.23.5 | `node:test` has been Stability 2 since Node.js 20 [web]; no npm package needed |
| Java | JUnit (Jupiter) in-process, or a shell/CI subprocess assertion | Absent — no JDK, no `javac`, no Maven or Gradle | Current stable JUnit is 6.1.3, requiring Java 17+; JUnit 5 ended at 5.14.5 [web] |

**The Java constraint, stated precisely.** A JUnit test needs a compiled `Hello` class to link against, and no such class can be produced from the artifact as committed: `javac hello.java` refuses the file because the public type `Hello` does not match the file name, a host-system rule of JLS §7.6 that javac enforces (Section 3.6.1). Two paths exist, and they differ in cost:

- **Recommended — subprocess assertion.** Keep the artifact unchanged and assert the output of `java hello.java` from a shell or CI step. It requires only a JDK 11 or later, no build tool, no dependency and no edit to the file, and it tests the same observable the other two artifacts are tested on.
- **Alternative — rename and test in process.** Rename the artifact to `Hello.java`, compile it with a build tool and add JUnit, capturing output with `System.setOut` around `Hello.main(new String[0])`. This buys in-process assertions at the price of renaming the artifact, introducing a build tool and taking on a dependency, so it is not recommended for a ten-line sample.

**Test organization structure.** The source tree is flat, and the test tree should mirror it: one test file per artifact at the repository root, with no `tests/` directory, no `conftest.py` and no shared helper module — a shared helper would be the only multi-file code in the repository and would have to be tested itself.

| Proposed file | Runner | Artifacts covered | Notes |
|---|---|---|---|
| `test_hello.py` | `pytest` or `python3 -m unittest` | `hello.py`, and `hello.js` by subprocess | Matches pytest's default `test_*.py` discovery; the stdlib runner needs no install |
| `hello.test.js` | `node --test hello.test.js` | `hello.js`, and `hello.py` by subprocess | Matches `node --test`'s default `*.test.js` discovery |
| `ci/java-smoke.sh` | Shell with `timeout` | `hello.java` | Used instead of a JUnit class while the artifact keeps its name |

**Mocking strategy.** No mocking is used, and any mocking here would defeat the test. The artifacts have no clock, randomness, network client, database driver, filesystem write or third-party module to substitute, and the single external dependency is the runtime itself — the very thing each artifact exists to prove is present (F-002, F-003, F-004). Four rules follow:

1. Invoke the real runtime on the real file as a child process, with an external deadline (`timeout 5`, a pytest `timeout=`, or a CI job limit), because no artifact contains a timeout.
2. Do not import or `require` the artifact in process to inspect it. `import hello` prints at import time and `require('./hello.js')` prints at load time, so the only way to isolate the output in process would be to replace the standard output stream — that is, to mock the exact sink under assertion.
3. Treat the process boundary as the seam: `subprocess.run(..., capture_output=True)`, `execFileSync(..., {encoding: "utf8"})`, or the shell equivalent, capturing both streams and the status.
4. Never mock a missing runtime. Assert its absence instead, with the distinct status 127 and the `command not found` text recorded in Table 6.6-9.

**Code coverage requirements.** The requirement is 100 % of executable statements per artifact, which is three statements in total: `hello.py:2`, `hello.js:2` and `hello.java:4`. Branch coverage is undefined, since no artifact contains a conditional, a loop or an exception handler. Coverage tooling is neither present nor warranted: `import coverage` fails, `c8`, `nyc`, `jest`, `mocha` and `vitest` are all absent, and with no manifest in the repository any measurement tool would have to be installed out of tree. A coverage percentage on a one-statement program measures the harness rather than the artifact, so the honest target is the assertion itself.

| Coverage dimension | Target | Measurement available | Rationale |
|---|---|---|---|
| Statement | 100 % of the 3 executable statements | Not measured — no coverage tool installed | The single statement is the whole program; a passing assertion executes it |
| Branch | Not applicable — 0 conditionals | Not applicable | No artifact contains a branch, loop or handler |
| Function or method | Not applicable — no functions return a value | Not applicable | `main` returns void; the scripts declare no function |
| Assertion completeness | Every observable asserted: stdout, stderr, exit status | Achieved by TC-01 to TC-03 | Exit 0 alone does not prove correct output (Section 6.5.3.1) |

**Test naming conventions.** The repository records no test naming convention, because no test has ever been committed. The convention below is adopted to match each runner's defaults and to state behaviour rather than implementation:

- File names follow the runner's discovery pattern — `test_hello.py` for pytest, `hello.test.js` for `node --test`, `HelloTest.java` if JUnit is ever adopted.
- Test names read `<subject>_<behaviour>_<expectation>`: `test_python_sample_prints_greeting`, `test_node_sample_prints_greeting`, `helloJavaPrintsContractLine`.
- Names carry no ticket identifiers, because the repository holds no issue tracker, and no sequence numbers such as `test1`, because the behaviour a test asserts is its identity.

**Test data management.** There is no fixture, seed or generated data: the expected value is the constant the artifacts print, so test data management reduces to declaring that constant once per suite and keeping it independent of the artifact. Table 6.6-5 is the complete test data set.

| Test data item | Value | Source of truth |
|---|---|---|
| Expected stdout | `Hello, World!` plus one line terminator — 14 bytes under LF | `hello.java:4`, `hello.js:2`, `hello.py:2` |
| Expected digest | `bea8252ff4e80f41719ea13cdf007273` | Measured on both executed artifacts |
| Expected exit status and stderr | `0`, and zero stderr bytes | Measured on both executed artifacts; derived for the Java artifact from the source |
| Input to supply | None — no stdin, argv or environment variable is read | `args` declared but unused at `hello.java:3`; no read call in any artifact |

Two rules keep that data honest. Declare the expected payload as a literal in the suite once, and compare the captured bytes against it; do not derive the expectation by parsing the F-005 comment out of the artifact, because a change that altered both the comment and the statement would then pass unnoticed. And do not factor the literal into a shared fixture file shared by both suites, for the reason given under test organization: it would add a fourth file to a three-file repository.

**Diagram 6.6-1 — Test data flow: constants fixed at authoring time, no data entering the artifact, three observables captured and compared.**

```mermaid
flowchart LR
    subgraph Authoring["Authoring-time data - fixed constants in the test file"]
        EXP["Expected payload<br/>Hello, World! + line terminator = 14 bytes"]
        DIG["Expected digest<br/>bea8252ff4e80f41719ea13cdf007273"]
        STA["Expected status and stderr<br/>0 and empty"]
    end
    subgraph Input["Input channel - absent by construction"]
        NOIN["No stdin, no argv read, no environment variable<br/>nothing is delivered to the artifact"]
    end
    subgraph Artifact["Artifact under test - one child process"]
        RT["Runtime start-up<br/>python3, node or java"]
        WR["Single formatted write to fd 1"]
        RT --> WR
    end
    subgraph Harness["Test harness - outside the artifact"]
        INV["Invoke with an external deadline<br/>subprocess.run, execFileSync or shell timeout"]
        CAP["Capture tuple<br/>stdout bytes, stderr bytes, exit status"]
        CMP{"Compare captured tuple<br/>with the expected constants"}
        INV --> CAP
        CAP --> CMP
    end
    subgraph TearDown["Teardown assertions"]
        CLEAN["git status --porcelain is empty"]
        ART["No __pycache__ and no .class file left behind"]
        CLEAN --> ART
    end
    EXP --> CMP
    DIG --> CMP
    STA --> CMP
    INV --> RT
    NOIN -.->|"nothing to send"| RT
    WR --> CAP
    CMP -->|"match"| PASS["Record pass with commit hash<br/>and observed runtime version"]
    CMP -->|"mismatch"| FAIL["Classify: drift, status class or deadline"]
    PASS --> CLEAN
    FAIL --> CLEAN
```

**Example test patterns.** The three patterns below are the complete implementation of TC-01 to TC-03 in each language's native runner; each was executed in the form shown, except the Java pattern, which no JDK was available to run.

```python
def test_python_sample_prints_greeting():
    r = subprocess.run([sys.executable, HELLO_PY], capture_output=True, text=True, timeout=5)
    assert (r.returncode, r.stdout, r.stderr) == (0, "Hello, World!\n", "")
```

```js
test("node sample prints greeting", () => {
  assert.equal(execFileSync(process.execPath, [HELLO_JS], { encoding: "utf8" }), "Hello, World!\n");
});
```

```sh
out=$(timeout 5 java hello.java) || exit 1
[ "$out" = "Hello, World!" ] || exit 1
```

The measured result of running the first two patterns as a single suite was `3 passed in 0.06s` under pytest; the equivalent `node --test` suite reported `# tests 2 # pass 2 # fail 0` with `duration_ms: 80.26`. A stdlib `unittest` case ran in 0.012 s. The Java pattern remains the only one of the three whose correctness is argued from the source rather than observed, because no JDK exists in the inspection environment.

#### 6.6.2.2 Integration Testing

**Service integration test approach: not applicable.** Integration testing exists to verify that two components exchange data correctly across an interface. This system has one component per artifact and no interface between them — no artifact calls another, imports another, reads a file another produced, or shares a data format. Table 6.6-6 lists every integration surface a conventional strategy would cover, with the evidence for its absence and the check that stands in its place.

| Integration surface | Present | Basis for absence | Substitute check |
|---|---|---|---|
| HTTP or GraphQL API | No | No server, no route, no listener, no port; zero matches for `http`, `socket` or `url` across tracked files | The invocation contract asserted in Table 6.6-7 |
| Database, schema or migration | No | No driver, no connection string, no schema file, no migration; zero matches for `sql`, `database` or `jdbc` | Nothing to seed, roll back or assert on |
| Message broker or queue | No | No producer, no consumer, no topic, no dependency | Nothing to publish or consume |
| Third-party service or SDK | No | No import, `require` or credential in any artifact | Nothing to stub or sandbox |
| Shared internal library | No | The three artifacts share no code and reference no path outside the root | TC-04 parity check |

**API testing strategy.** The only interface this system exposes is the process invocation contract documented in Section 3.6.3, and testing it means asserting each element of that contract rather than any message payload. Table 6.6-7 is the contract test, and it is the whole of the API test strategy.

| Contract element | Assertion | Test ID |
|---|---|---|
| Command and working directory | The documented command runs the artifact from the repository root; `javac hello.java` is an expected failure, not a test failure | TC-01, TC-02, TC-03 |
| Standard output | Captured bytes equal the expected payload; stderr is empty on success | TC-01, TC-02, TC-03 |
| Exit status | `0` on success; `127`, `2`, `1` or `120` for the failure classes in Table 6.6-9 | TC-01 to TC-03, E2E-05 to E2E-07 |
| Filesystem effect | The run writes nothing; `git status --porcelain` is empty afterwards | E2E-09 |

**Database integration testing: not applicable.** There is no database, no schema, no migration, no seed script and no driver in any artifact, and therefore no fixture lifecycle to manage and no transaction to roll back.

**External service mocking: not applicable.** No artifact makes an outbound call, resolves a host name or reads a URL, so a mock server or HTTP stub would add test infrastructure that no test could reach. The only substitution worth naming is the inverse case: the runtime must never be stubbed, per the mocking strategy in 6.6.2.1.

**Cross-artifact integration check.** TC-04 is the single check that spans more than one artifact and the only one that treats the toolchain set as a unit. It runs all three artifacts, normalizes the trailing line terminator and asserts identical bytes and an identical MD5 digest, which both executed artifacts produced as `bea8252ff4e80f41719ea13cdf007273`. Its value is regression detection across the set: an edit that changes one artifact's literal while leaving the other two intact is invisible to TC-01 to TC-03 individually but fails TC-04 immediately.

**Test environment management.** There is nothing to provision beyond runtimes. No service, container, database, secret, environment variable or network access is required, and no artifact downloads anything at run time. Table 6.6-8 states the three environments that matter and the coverage each can achieve.

| Environment | Runtime prerequisites | Artifacts testable | Consequence for the suite |
|---|---|---|---|
| Developer workstation | Any one of a JDK 11+, Node.js or CPython 3 | The artifacts whose runtime is present | Partial run; a missing runtime must report "not run — runtime absent", never pass |
| CI runner (recommended) | A JDK 11+ with source-file launch mode, a Node.js runtime, a CPython 3 interpreter | All three, TC-01 to TC-04 | The only configuration that can gate the set completely |
| Inspection environment used for this specification | Node.js v22.23.5 and CPython 3.12.3; no JDK, no `javac`, no Maven or Gradle | `hello.py`, `hello.js` | TC-03 unrunnable; its result is derived from source, and no pass is claimed for it |

The environment rule that matters most is the last column: an unrunnable test is a skip with a stated reason, not a green result. A pipeline that reports three passing tests while one runtime is absent states something false about the host.

#### 6.6.2.3 End-to-End Testing

**E2E test scenarios.** End-to-end here means from the operator's command line to the bytes on the stream, with no intermediate layer to stub out — which makes this the layer with the most substance in this repository. Table 6.6-9 lists the scenarios, their expected observables, and whether the expectation was measured here or derived from source.

| ID | Scenario | Expected observable | Basis |
|---|---|---|---|
| E2E-01 | Run `python3 hello.py` | 14 bytes `Hello, World!\n`, empty stderr, exit 0 | Measured — CPython 3.12.3 |
| E2E-02 | Run `node hello.js` | 14 bytes `Hello, World!\n`, empty stderr, exit 0 | Measured — Node.js v22.23.5 |
| E2E-03 | Run `java hello.java` | `Hello, World!` plus the platform separator, exit 0 | Derived — no JDK present; launch mode per Section 3.6.1 |
| E2E-04 | Compare all three outputs | Identical bytes after terminator normalization; equal digests | Measured for the two runnable artifacts (`bea8252f…`) |
| E2E-05 | Invoke through an absent runtime | Exit 127 with `command not found` on stderr | Measured — 3/3 runs identical |
| E2E-06 | Run a source file that is not present | Exit 2 for CPython, exit 1 for Node.js, diagnostics on stderr | Measured — both runtimes |
| E2E-07 | Send stdout to a full device (`> /dev/full`) | Exit 120 with stderr text for CPython; exit 0 with empty stderr for Node.js | Measured — 3/3 CPython, 5/5 Node.js |
| E2E-08 | Bound the invocation with `timeout 5` | Exit 0 inside the deadline; a blocked write yields no status at all | Measured for the success path; the blocked-write path is unbounded by design |
| E2E-09 | Check the working tree after every scenario | `git status --porcelain` empty; no `__pycache__`, no `.class` | Measured |

E2E-07 is the one expectation that must be written per runtime rather than once, because the two runtimes disagree about the same failed write. CPython reports it deterministically as exit 120 with 128 stderr bytes, `Exception ignored in: <_io.TextIOWrapper name='<stdout>' …>`; Node.js exits 0 with no stderr bytes on every attempt. A suite that encoded a single expectation for both artifacts would be wrong for one of them, and a suite that treated exit 0 as proof of a successful write would silently pass a run whose output never reached the stream.

**UI automation approach: not applicable.** There is no user interface to automate: no HTML, no CSS, no DOM access, no browser API call in any artifact, and no driver — Playwright, Selenium, Cypress and Puppeteer appear nowhere in the checkout. `hello.js` reaches only the Node.js global `console`, and a DOM-based assertion would require an artifact that does not exist.

**Cross-browser testing strategy: not applicable.** No artifact targets a browser, so there is no browser matrix to cover. The matrix this system does have is the three-runtime matrix in Table 6.6-8, and it is not interchangeable with a browser matrix: the same JavaScript source runs under Node.js, not under three engines.

**Test data setup and teardown.** Setup is empty by construction — no fixtures, no seeded records, no environment variables, no configuration file, no temporary directory. Teardown is three assertions rather than cleanup: the working tree is clean (`git status --porcelain` empty), no `__pycache__/` directory remains (the only artifact-producing command in the toolchain, `python3 -m py_compile`, writes one and no `.gitignore` excludes it), and no `.class` file remains, because the source-file launcher compiles in memory.

**Performance testing requirements.** There is no load, soak or stress subject: a run starts a runtime, writes once and exits, so there is no concurrency behaviour, no resource accumulation and no throughput curve to measure beyond process start-up. Table 6.6-10 sets the thresholds a suite should enforce, against the baselines measured for this specification.

| Metric | Measured baseline | Threshold to enforce | Rationale |
|---|---|---|---|
| Per-run wall time, `hello.py` | 11–14 ms | Fail above 1 s | Runtime start-up dominates; a second indicates a host fault, not a slow artifact |
| Per-run wall time, `hello.js` | 19–25 ms | Fail above 1 s | As above |
| Whole suite, 3 assertions | 0.06 s sequential (pytest); 0.08 s (`node --test`) | Fail above 5 s | Leaves room for a cold runtime start on a loaded runner |
| Parallel execution (`-n 2`) | 1.08 s for 2 tests | Not adopted | Worker start-up costs about eighteen times the sequential suite, so the threshold exists to stop parallelism being introduced for speed |

Each scenario also needs an outer deadline of about 5 s, because a blocked write produces neither output nor an exit status and would otherwise hang the suite indefinitely — the same defect Section 6.5.3.1 identifies for the health check.


### 6.6.3 Test Automation

**CI/CD integration: none exists.** No `.github/` directory, `Jenkinsfile`, `.gitlab-ci.yml`, `.circleci/` or `.travis.yml` is tracked, and no commit has ever referenced a build or verification step (Section 3.6.2 records the same absence for the toolchain). The source host is GitHub — `origin` points at `https://github.com/lakshya-blitzy-only-submodules/submodule_repo_child_level_1.git` — so a workflow file is the cheapest way to add automation, but nothing consumes that capability today. Until a pipeline exists, every test in Section 6.6.2 is a manual command.

**Minimal recommended pipeline.** Six steps cover the suite completely, and none needs a dependency install: Python and Node.js assertions use the standard library runners, the Java assertion needs only a JDK 11 or later, and no step downloads anything. Table 6.6-11 is that pipeline in order.

| Step | Command | Blocks the change | Runtime required |
|---|---|---|---|
| Resolve runtimes | `command -v java javac node python3` and record each version | Yes — an absent runtime is a skip, not a pass | Host shell |
| TC-01 Python assertion | `python3 -m pytest test_hello.py` or `python3 -m unittest test_hello` | Yes | CPython 3 |
| TC-02 Node assertion | `node --test hello.test.js` | Yes | Node.js 20 or later |
| TC-03 Java assertion, then TC-04 parity | `ci/java-smoke.sh` and the digest comparison | Yes | JDK 11 or later |
| Cleanliness assertion | `git status --porcelain` must be empty | Yes — proves the runs wrote nothing | Host shell |

**Automated test triggers.** Table 6.6-12 sets the trigger set the suite should have, and the scope at each. Because no hook, workflow or branch rule is configured in the checkout, all four are recommendations; the only trigger that exists today is a human running a command.

| Trigger | Suite executed | Effect on the change |
|---|---|---|
| Pre-commit hook on a developer host | TC-01 and TC-02, whichever runtime is present | Advisory — the developer sees the failure before pushing |
| Push or pull request to `main` | All of Table 6.6-11, on a runner with all three runtimes | Blocking — the merge waits on a green suite |
| Change touching any of the three artifacts | All cases, plus TC-04 parity | Blocking — parity is the case that catches a one-file edit |
| Manual or scheduled run | All cases; record the observed runtime versions | Advisory — detects toolchain drift on a host whose runtimes changed |

**Parallel test execution.** Parallelism was measured rather than assumed. Three assertions run sequentially in 0.06 s under pytest; the same two runnable assertions under `pytest-xdist 3.8.0` with `-n 2` took 1.08 s, because worker start-up costs about eighteen times the whole sequential suite. Test-level parallelism is therefore not adopted. The one useful parallel axis is per artifact — three child processes started concurrently, one per runtime — which halves wall time on a runner and costs nothing in fixtures; its limits are the host's concurrent-process allowance and the memory of one JVM instance (Section 6.5.3.5).

**Test reporting requirements.** No reporter is configured, so the two native summary forms are what a reader will see: pytest's terminal summary (`3 passed in 0.06s`) and the `node --test` default reporter, which printed `# tests 2 / # pass 2 / # fail 0 / # cancelled 0 / # skipped 0 / # duration_ms 80.259286`. Whichever is used, each run must additionally record the four fields Section 6.5.5 requires, because none of them can be recovered from a pass/fail count:

| Field | Why the suite must record it | Recoverable from the artifact |
|---|---|---|
| Commit hash under test | Identifies which revision produced the result; the repository has no tags | No |
| Observed runtime version | No runtime version is pinned anywhere in the repository | No |
| Exit status and captured stderr | Distinguishes the failure classes of Table 6.6-13 | Partly — stderr text only, on failure |
| Stdout digest | The only evidence that output was not drifted while status stayed 0 | No |

**Failed test handling.** A failure is classified before it is actioned, because the same red result has four different causes and owners here. Table 6.6-13 is the handling matrix; it corresponds to the incident routes in Section 6.5.4.1.

| Failure signal | Most likely cause | Handling | Owner |
|---|---|---|---|
| Exit 127, `command not found` | Runtime absent or off `PATH` on the runner | Report the case as skipped, not failed; fix provisioning | Host or platform owner |
| Non-zero exit with runtime or compiler diagnostics on stderr | Damaged source, or the wrong invocation (`javac hello.java` instead of `java hello.java`) | Restore the file from git, or correct the command; never edit the artifact to satisfy the harness | Artifact or pipeline owner |
| Exit 0 with stdout differing from the payload | Payload drift — a change to an artifact or to a runtime's formatting | Treat as a real failure and review `git diff` plus the runtime version | Artifact owner and reviewer |
| Exit 0 with unexpected stderr bytes | A runtime warning that the assertion forbids | Decide deliberately whether the warning is acceptable; do not loosen the assertion silently | Artifact owner |
| No status before the deadline | Blocked write on a full or unread pipe, or a hung runtime | Kill the run, drain the pipe, keep the deadline in place | Pipeline owner |

**Flaky test management.** The suite is expected to be perfectly deterministic, and that expectation is evidence-based rather than optimistic: the output is a compile-time constant, no artifact reads a clock, a random source or the network, and repeated probes reproduced identical results — 5 of 5 runs for `node hello.js` and 3 of 3 for `python3 hello.py` on every case in Table 6.6-9. The policy that follows is therefore zero retries. A single nondeterministic result is treated as an environment defect — a different runtime version, a loaded host, a truncated pipe — and is investigated with the run record rather than re-run until green. Two specific temptations are ruled out: do not retry the `> /dev/full` case hoping for agreement between the runtimes (their divergence is deterministic, see E2E-07), and do not weaken a threshold to absorb one slow run, because per-run time is dominated by process start-up and a breach signals host state.

**Diagram 6.6-2 — Test execution flow, from trigger through preflight, the three artifact processes, assertion, classification and the gate.**

```mermaid
flowchart TD
    TRIG["Trigger: push, pull request, hook or manual run"]
    subgraph Preflight["Preflight - runtime resolution"]
        P1{"JDK 11 or later<br/>on PATH?"}
        P2{"Node.js 20 or later<br/>on PATH?"}
        P3{"CPython 3<br/>on PATH?"}
        SKIP["Report the affected case as skipped<br/>with the reason stated"]
    end
    subgraph Execution["Execution - one child process per artifact"]
        X1["TC-01 python3 hello.py"]
        X2["TC-02 node hello.js"]
        X3["TC-03 java hello.java"]
        X4["TC-04 compare normalized output<br/>across the artifacts that ran"]
    end
    subgraph Assertion["Assertion - three observables against constants"]
        CAP["Capture stdout bytes, stderr bytes<br/>and exit status inside a 5 s deadline"]
        A1{"Stdout equals the<br/>expected payload?"}
        A2{"Status 0 and<br/>stderr empty?"}
        A3{"Finished inside<br/>the deadline?"}
        CLS["Classify the failure: runtime absent,<br/>source or invocation rejected, payload drift,<br/>or blocked write"]
    end
    subgraph Reporting["Reporting - run record and gate decision"]
        R1["Write the run record: commit hash,<br/>runtime version, status, stdout digest"]
        GATE{"Every runnable artifact passed<br/>and no unexpected skip?"}
        GREEN["Gate green - change may proceed"]
        RED["Gate red - attach the run record<br/>and captured stderr to the change"]
    end
    TRIG --> P1
    TRIG --> P2
    TRIG --> P3
    P1 -->|present| X3
    P2 -->|present| X2
    P3 -->|present| X1
    P1 -->|absent| SKIP
    P2 -->|absent| SKIP
    P3 -->|absent| SKIP
    X1 --> CAP
    X2 --> CAP
    X3 --> CAP
    CAP --> A1
    A1 -->|no| CLS
    A1 -->|yes| A2
    A2 -->|no| CLS
    A2 -->|yes| A3
    A3 -->|no| CLS
    A3 -->|yes| X4
    X4 --> R1
    CLS --> R1
    SKIP --> R1
    R1 --> GATE
    GATE -->|yes| GREEN
    GATE -->|no| RED
```

The diagram makes the ordering requirement explicit: the payload comparison precedes the status check, because a drifted run exits 0 and would pass a status-only gate — the same conclusion Section 6.5.3.1 reaches from the monitoring angle.


### 6.6.4 Quality Metrics

Only three quantities are measurable in this system — whether the output matched, whether the status was 0, and how long the run took — so the metrics below are stated at the granularity the evidence supports rather than in the vocabulary of a service dashboard.

**Code coverage targets.** The target is complete statement coverage of every artifact, and it is achievable in full because each artifact holds a single executable statement. Table 6.6-14 states the target per artifact with the state observed today.

| Artifact | Executable statements | Coverage target | State today |
|---|---|---|---|
| `hello.py` | 1 — `print(...)` at line 2 | 100 % | Not measured by tooling; TC-01 exercises the only statement when run |
| `hello.js` | 1 — `console.log(...)` at line 2 | 100 % | Not measured by tooling; TC-02 exercises the only statement when run |
| `hello.java` | 1 — `System.out.println(...)` at line 4, reached through `main` at line 3 | 100 % | Not measured; TC-03 could not be executed without a JDK |

No coverage instrument exists in the checkout and none is required: `import coverage` fails, and `c8`, `nyc`, `jest`, `mocha` and `vitest` are absent. Adding one would need an install outside the repository, since there is no manifest to declare it in, and would report a percentage over three statements. The requirement worth enforcing in its place is assertion completeness — stdout bytes, stderr bytes and exit status on every case — because a coverage figure would not have caught the failure mode that matters here, which is output drift under exit 0.

**Test success rate requirements.** The requirement is 100 % of *runnable* cases, with skips counted explicitly and separately. In the recommended runner (Table 6.6-8) that is four contract cases plus the failure-injection cases of Table 6.6-9, all green, with zero skips. In the inspection environment used for this specification the achievable maximum is three of four cases, and the missing JDK must surface as a stated skip. A single failure blocks a gate regardless of how small the change was, because the entire behavioural surface is one line per artifact: there is no "unrelated area" for a failure to hide in.

**Performance test thresholds.** The per-run and suite baselines are recorded in Table 6.6-10; the thresholds below are the gate-level expression of them. They exist to detect a change of host or runtime, not to describe the artifacts' own cost, which is a single formatted write of 14 bytes.

| Metric | Baseline measured | Gate threshold | Meaning of a breach |
|---|---|---|---|
| Single run wall time | 11–14 ms (`hello.py`), 19–25 ms (`hello.js`) | Fail above 1 s | Host contention, cold start or a changed runtime version — never a slow artifact |
| Whole suite wall time | 0.06 s pytest, 0.08 s `node --test` | Fail above 5 s | Runner too weak for three process launches, or a deadline missing |
| Suite completion | All cases finish inside their deadlines | Fail if any case yields no status | A blocked write or hung runtime; the run must be killed and the pipe drained |
| Parity | Equal digest across the artifacts that ran | Fail on any difference | Diverging payloads, which no single-artifact case would catch |

**Quality gates.** Table 6.6-16 is the gate set a pipeline should enforce. Each gate is cheap, each is derivable from a captured run, and none is implemented in the repository today.

| Gate | Criterion | Blocks the change | Evidence required |
|---|---|---|---|
| G1 — Output contract | TC-01 to TC-03 pass for every runnable artifact | Yes | Captured stdout, stderr and exit status per case |
| G2 — Cross-artifact parity | TC-04 digest comparison equals across artifacts | Yes | Digest per artifact in the run record |
| G3 — No silent skip | Every case ran, or its skip states the missing runtime | Yes | Preflight runtime resolution output |
| G4 — Clean working tree | `git status --porcelain` empty after the suite; no `__pycache__`, no `.class` | Yes | Post-suite status output |
| G5 — Static syntax checks | `node --check hello.js` and `python3 -m py_compile hello.py` exit 0 | Advisory | Command exit codes (both verified as exit 0 in Section 3.6.1); no equivalent exists for the Java artifact while it keeps its name |
| G6 — Reviewed payload change | Any change to the printed literal is reviewed together with its F-005 comment | Yes | `git diff` on the three artifacts |

G2 and G6 are the two gates a conventional unit-test suite would not have. G2 is the only automated check that treats the three artifacts as one deliverable, and G6 covers the one consistency risk in the corpus: the literal exists twice in each file, once in the comment and once in the statement, and Section 2.1.6 notes the two occurrences must be edited together.

**Documentation requirements.** Test documentation here is small but not optional, and the repository currently satisfies none of it: `README.md` was deleted in commit `0664094` and nothing replaced it, so no file states what a successful run should produce except the inline comments and this specification. Four requirements apply:

- Every test names the behaviour and the expectation it asserts, in the `<subject>_<behaviour>_<expectation>` form of Section 6.6.2.1, so the test list doubles as the behaviour inventory.
- Each artifact keeps its one-line behaviour comment in sync with the literal its test asserts; a divergence makes both the comment and the test wrong at once, and review is the only mechanism that catches it (G6).
- Each run emits the four-field record of Table 6.6-13 — commit hash, runtime version, exit status and stdout digest — since none of it is recoverable from the artifact after the fact.
- The suite's own commands live next to whatever invokes them, because no runbook or operational document exists in the checkout (Section 6.5.4.3 reaches the same conclusion for operations). A single short `TESTING.md` would close the gap that the deleted `README.md` left.


### 6.6.5 Security Testing Requirements

**No application-level security surface exists to test.** There is no input channel, no network client or listener, no credential, no serialization, no filesystem write, no dynamic code loading and no third-party dependency in any artifact. Section 6.5.1 records the supporting sweep: a search of every tracked file for `getenv`, `process.env`, `os.environ`, `port`, `localhost`, `http`, `socket`, `secret`, `token` and `password` returns zero matches, and the only write any artifact performs is 14 bytes to standard output. Table 6.6-17 maps each security test category a specification normally requires to the basis for its inapplicability, and names the check that replaces it.

| Security test category | Applicable | Basis | Check that stands in its place |
|---|---|---|---|
| Input validation and injection (SQL, command, template, log) | No | Nothing is read: `args` is declared and unused at `hello.java:3`, and no artifact reads stdin or an environment variable | None needed; an input-driven test would have no input to vary |
| Authentication, authorization, session management | No | No user, no identity, no token, no session, no access-controlled resource | None needed |
| Secret handling and credential leakage | No | No secret, key, token or configuration file exists in the repository or in any artifact | The payload digest confirms the stream carries only the public constant |
| Deserialization and parser hardening | No | No parser, no serializer, no structured input accepted | None needed |
| Transport security (TLS, certificate validation) | No | No socket is opened and no URL is resolved | None needed |
| Path traversal and file access control | No | No path is constructed or opened at run time; each artifact is a self-contained source file | G4 cleanliness assertion proves no file was written |
| Dependency vulnerability scanning (SCA) | No | No manifest, no lockfile and no package; the only components are the runtimes themselves | Host-side runtime patch management, the obligation Section 6.4.5.1 describes |
| Dynamic analysis against a running service (DAST) | No | No service, no endpoint, no port, no session to scan | None needed |
| Trust in executed code | Yes — environmentally | Running any of the three files is arbitrary code execution by design (Section 3.6.3) | The four checks below |

**The security testing that does apply is environmental, and it has four parts.**

- **Test only a reviewed commit, and record it.** Because a run executes committed source, the suite must record the commit hash it exercised and refuse to run a working tree with uncommitted changes to the three artifacts. This is the only way to tie a passing result to a reviewable revision, and the repository has no tags to do it instead.
- **Record and police the runtime version.** No runtime is pinned: there is no manifest, `.nvmrc`, `.tool-versions`, `.python-version` or container image (Section 3.1.3). A runtime upgrade therefore changes the thing being tested without changing a line of repository code, so a version change must be treated as a change that requires a full re-run rather than as a host detail. An unpatched interpreter or JVM satisfies this repository's requirements exactly as a patched one does, which is why the obligation is the caller's.
- **Never point the source-file launcher at an untrusted file.** `java hello.java` compiles the file it is given in memory, so the harness must invoke the committed path and no temporary copy, download or generated file. The same rule applies to the interpreters, which execute whatever path they are handed.
- **Use the runtimes' own static checks as the only static analysis available.** `node --check hello.js` and `python3 -m py_compile hello.py` both exit 0 (verified in Section 3.6.1) and are the only static gates that require no new tooling. No linter, formatter or SAST scanner exists in the checkout, and the Java artifact has no static check at all while it keeps its name, because `javac` refuses it. `py_compile` writes a `__pycache__/` directory that no `.gitignore` excludes, so it must be followed by the G4 cleanup assertion.

Three practices complete the picture and cost nothing: run the suite as an unprivileged user, since no artifact needs any privilege; invoke with an explicit working directory so a relative-path argument cannot pick up a different file; and keep the harness itself free of third-party packages, so the test toolchain adds no new supply-chain surface to a repository that currently has none.


### 6.6.6 Test Environments and Resource Requirements

**The environment a suite needs is one host with three runtimes.** Nothing else: no service to start, no database to migrate, no container to build, no secret to inject, no fixture to seed and no network access to enable. Each artifact is a self-contained source file that the corresponding runtime consumes directly, so the environment is exactly the toolchain plus the checkout. Diagram 6.6-3 shows those parts and the components a conventional test environment diagram would fill and this one cannot.

**Diagram 6.6-3 — Test environment architecture: one host, three runtime-version-resolved execution paths, and the absent environment components.**

```mermaid
flowchart TD
    SRC["Git checkout at a recorded commit hash<br/>three files, no build step"]
    subgraph HarnessZone["Harness zone - test files at the repository root"]
        PYTEST["pytest or python3 -m unittest<br/>test_hello.py"]
        NODETEST["node --test<br/>hello.test.js"]
        JSMOKE["shell step bounded by timeout<br/>ci/java-smoke.sh"]
        CAPTURE["Capture and compare<br/>stdout bytes, stderr bytes, exit status"]
    end
    subgraph RuntimeZone["Runtime zone - resolved by preflight, version recorded"]
        RPY["CPython 3<br/>observed 3.12.3"]
        RNODE["Node.js 20 or later<br/>observed v22.23.5"]
        RJAVA["JDK 11 or later<br/>absent in the inspection environment"]
    end
    subgraph SubjectZone["Subject zone - the artifacts as committed"]
        FPY["hello.py<br/>2 lines"]
        FJS["hello.js<br/>2 lines"]
        FJAVA["hello.java<br/>6 lines"]
    end
    subgraph AbsentZone["Environment components that do not exist"]
        CIC["No CI service configured"]
        CONT["No container image or compose file"]
        DBS["No database, schema or migration"]
        MOCK["No mock server or service stub"]
        BROWSER["No browser or driver"]
        SECRETS["No secret store, no environment variable"]
    end
    SRC --> PYTEST
    SRC --> NODETEST
    SRC --> JSMOKE
    PYTEST --> RPY
    NODETEST --> RNODE
    JSMOKE --> RJAVA
    RPY --> FPY
    RNODE --> FJS
    RJAVA --> FJAVA
    FPY --> CAPTURE
    FJS --> CAPTURE
    FJAVA --> CAPTURE
    CAPTURE -.->|"nothing to trigger"| CIC
    CAPTURE -.->|"nothing to containerise"| CONT
    CAPTURE -.->|"nothing to persist"| DBS
    CAPTURE -.->|"no call to stub"| MOCK
    CAPTURE -.->|"no UI to drive"| BROWSER
    CAPTURE -.->|"no credential to inject"| SECRETS
```

**Environment tiers.** Table 6.6-18 states the three environments worth maintaining and what each can honestly report. The third row is the only one that can pin anything, which matters because the repository offers no version-pinning file of its own (Section 3.1.3).

| Environment | Runtimes required | Cases coverable | Pinning available |
|---|---|---|---|
| Developer workstation | Any subset of the three | The artifacts whose runtime is present | None — the runtime is whatever the host has |
| CI runner (recommended gate) | All three, resolved in a preflight step rather than assumed | TC-01 to TC-04 and all failure-injection cases | Runner image tag, recorded in the run record |
| Container image built for testing | All three installed in one image | All cases, on any host | The only mechanism that pins all three together |

**Resource requirements.** Table 6.6-19 states what a full suite consumes. The figures follow from the measured behaviour in Sections 4.8 and 6.5.3.2: the suite spends its time in runtime start-up, and each case's own work is a single write.

| Resource | Requirement per suite run | Basis |
|---|---|---|
| Wall-clock time | Under 0.1 s warm; budget 5–10 s for cold starts and three process launches | 0.06 s for three pytest assertions; 0.08 s for the `node --test` suite; each run is 11–25 ms |
| Processes | Up to three concurrent child processes, one per artifact; one at a time per artifact | No artifact spawns a child of its own; parallelism is optional and only useful per artifact |
| Memory | Ephemeral; one interpreter or JVM instance per concurrent case, the JVM the largest | Nothing is retained between cases; no measurement was taken in an environment with a JDK |
| Disk | Effectively zero; the corpus is 321 bytes, and only `py_compile` writes anything (`__pycache__/`) | No artifact writes a file; `java hello.java` writes no class file |
| Network | None | No artifact opens a socket, resolves a host name or fetches anything at run time |

**Isolation and concurrency.** The contract invariants in Section 3.6.3 make isolation trivial: runs are stateless, idempotent, side-effect free and independent of order, so cases need no serialization, no shared fixture and no cleanup between them. They may run concurrently, and the only contention is the host's concurrent-process allowance. Two environmental rules still apply: give each case an explicit working directory, and verify the tree is clean afterwards (G4), since the absence of writes is an assertion the suite should enforce rather than assume.


### 6.6.7 References

- `hello.java` — the Java artifact: 6 lines, 173 bytes; behaviour comment at line 2, `public static void main(String[] args)` at line 3 with `args` never read, `System.out.println("Hello, World!")` at line 4. Establishes the only executable statement in the file, the entry-point convention TC-03 must exercise, and the absence of any input channel (Sections 6.6.1, 6.6.2.1, 6.6.2.3, 6.6.5).
- `hello.js` — the Node.js artifact: 2 lines, 80 bytes; JSDoc at line 1, a single top-level `console.log("Hello, World!")` at line 2, no module declaration and no export. Establishes that the script is the program, that loading it in process prints at load time, and the observable TC-02 asserts (Sections 6.6.2.1, 6.6.2.3).
- `hello.py` — the CPython artifact: 2 lines, 68 bytes; `#` comment at line 1, module-level `print("Hello, World!")` at line 2. Establishes the single statement TC-01 exercises and the import-time print that rules out in-process assertion (Sections 6.6.2.1, 6.6.2.3).
- `/` (repository root, path `""`) — the whole corpus: three files totalling 321 bytes and no sub-folder, manifest, lockfile, `.gitignore`, `.github/` directory, CI configuration, linter, coverage configuration or test file. Establishes every absence in Section 6.6.1 and the environments in Table 6.6-18.
- `.git/` — repository metadata: six commits and no tag (`c9bac6c` initial commit, `0cffdc1` hello.js, `b16b93a` hello.py, `a64c831` hello.java, `0664094` deletion of `README.md`, `58d45eb` behaviour comments). Establishes that no test has ever been committed, that no documentation file replaced the deleted `README.md`, and that commit identity is the only revision marker available to a run record (Sections 6.6.1, 6.6.3, 6.6.4).
- Repository-wide keyword sweep — `git grep -n -i -E "test|junit|pytest|jest|mocha|vitest|assert|coverage|lint|ci/cd|github|workflow|maven|gradle|docker|makefile|karma|jasmine|unittest|doctest"` over all tracked files returns no match. Establishes the absent test infrastructure in Section 6.6.1 and the absent runners in Table 6.6-3.
- Executed harnesses, written to a scratch directory outside the checkout and pointed at the repository path — a pytest 9.2.0 suite of subprocess assertions (`3 passed in 0.06s`; per-test call durations 0.01 s and 0.02 s), a stdlib `unittest` case (`Ran 1 test in 0.012s`), a `node --test` suite on Node.js v22.23.5 (`# tests 2 # pass 2 # fail 0`, `duration_ms: 80.259286`), and the same two assertions under `pytest-xdist 3.8.0 -n 2` (`2 passed in 1.08s`). Establishes the example patterns, the suite baselines and the parallel-execution measurement (Sections 6.6.2.1, 6.6.2.3, 6.6.3, 6.6.4).
- Executed failure-injection probes — `python3 hello.py > /dev/full` gives exit 120 with 128 stderr bytes on 3 of 3 runs while `node hello.js > /dev/full` gives exit 0 with zero stderr bytes on 5 of 5; `python3 missing.py` exits 2, `node missing.js` exits 1, an absent runtime exits 127 with `command not found`; `timeout 5 python3 hello.py` exits 0 with `Hello, World!`; `od -An -c` and `md5sum` confirm 14 identical bytes and digest `bea8252ff4e80f41719ea13cdf007273` for both runnable artifacts. Establishes Table 6.6-9 and the per-runtime expectation of E2E-07 (Sections 6.6.2.3, 6.6.3).
- Runtime and tool inventory of the inspection environment — `node v22.23.5`, `npm 11.21.3`, `python3 3.12.3`, `pip 25.3`, `pytest 9.2.0`, `xdist 3.8.0`, `python3 -m unittest`, `node --test`, `python3 -m py_compile` and `node --check` all present; `java`, `javac`, `mvn`, `gradle`, the `coverage` module, `c8`, `nyc`, `jest`, `mocha` and `vitest` all absent. Establishes Table 6.6-3, the unrunnable TC-03, the absent coverage tooling and Table 6.6-8.
- Cross-referenced specification sections: 2.1 Feature Catalog (F-001 to F-005, the behaviour comment as the only written expectation, `import hello` and `require('./hello.js')` printing at load time, `py_compile` writing `__pycache__/`); 3.1 Programming Languages (no version pinning, no manifest, the JDK 11 floor and the source-launcher constraint); 3.6 Development & Deployment (3.6.1 no build or test runner and the verified `node --check`/`py_compile` exit codes, 3.6.2 no CI/CD or container, 3.6.3 the invocation contract, output contract and security implications); 4.8 Timing and SLA Considerations (per-run wall times); 6.4 Security Architecture (6.4.5.1 absent runtime vulnerability management); 6.5 Monitoring and Observability (6.5.1 the zero-match configuration sweep, 6.5.3.1 the health check and the payload-comparison rule, 6.5.3.2 measured costs, 6.5.3.5 capacity limits, 6.5.4.1 incident routing, 6.5.4.3 the absent runbook, 6.5.5 the four-field run record).
- [web] JUnit release notes, junit.org and docs.junit.org — confirmed JUnit 6.1.3 as the current stable release line and 5.14.5 as the final JUnit 5 release, with Java 17 as the minimum for JUnit 6 (cited in Table 6.6-3).
- [web] Node.js test runner documentation (v22.24.0 and v24.24.0) and the Node.js release schedule, nodejs.org — confirmed `node:test` is Stability 2 (Stable) since Node.js 20, that watch mode and coverage collection inside the module remain experimental, and that 26.x is the Active LTS line with v22.24.0 and v24.24.0 as the newest patches in the 22.x and 24.x lines (cited in Table 6.6-3 and Table 6.6-11).

Numbering note: the test-organization table in Section 6.6.2.1, the coverage-dimension table in Section 6.6.2.1, the run-record field table in Section 6.6.3 and the performance-threshold table in Section 6.6.4 are unnumbered; the reference to "Table 6.6-13" under the documentation requirements in Section 6.6.4 designates the run-record field table in Section 6.6.3, while Table 6.6-13 itself is the failed-test handling matrix.


# 7. User Interface Design

## 7.1 No User Interface Required

**No user interface required.**

The repository defines no user interface of any kind. Its complete contents at HEAD are three standalone console programs — `hello.java`, `hello.js` and `hello.py` — each of which writes one fixed line to standard output and exits. There is no markup, stylesheet, component, template, view, image or font anywhere in the checkout, no GUI toolkit call in any source file, and no browser-facing code. The system's entire human-facing surface is the terminal that launches a program and displays the fourteen bytes `Hello, World!` followed by a line terminator.

Table 7-1 records each element the User Interface Design section would normally specify, states the finding, and names the evidence.

| UI design element | Finding | Evidence |
|---|---|---|
| Core UI technologies | None present. The only output primitives are `System.out.println`, `console.log` and `print`, each supplied by its own language runtime; no framework, component library or rendering engine is declared or imported | `hello.java:4`, `hello.js:2`, `hello.py:2`; no dependency manifest exists anywhere in the tree |
| UI use cases | None defined. The programs accept no input, so no user task can be expressed through them; the only "use case" is an operator running a sample to confirm a toolchain works | `hello.java:3` declares `String[] args` but never reads it; `hello.js` and `hello.py` contain no argument or stdin handling |
| UI/backend interaction boundary | No boundary exists, because there is no backend tier. The nearest equivalent is the operating-system process contract: argv in (ignored), file descriptor 1 for the single line, file descriptor 2 for runtime diagnostics, and an exit status | `hello.js:2` and `hello.py:2` write once to stdout; `hello.java:4` writes through `PrintStream` to the same stream |
| UI schemas | None. No form model, validation schema, view model, component props contract, route table or API response shape consumed by a client exists | Full-text scan of every file and every history blob for markup, `innerHTML`, DOM lookups and template syntax returns zero matches |
| Screens required | None. No page, window, dialog, form, pane or view is defined in code, assets or configuration | Repository root holds only the three source files; a search across all branch trees for `.html/.htm/.css/.scss/.vue/.svelte/.jsx/.tsx/.ts/.fxml/.qml/.xib/.storyboard/.svg/.png/.jpg/.gif/.ico` returns nothing |
| User interactions | One interaction shape: type a command, read one line. No navigation, click, keystroke, focus, gesture, hover, drag or submit target exists to design for | Table 7-2 records the three commands and their displayed result |
| Visual design considerations | Not applicable. No typography, colour, spacing, layout grid, iconography, responsive breakpoint, theme, animation or accessibility surface is authored — the glyphs, font and colours belong entirely to the invoking terminal emulator, which the repository neither configures nor influences | No style declaration, asset or theme file exists in the checkout |

Table 7-2 states the complete interaction contract as observed: the operator issues one command per artifact, and the only feedback is the printed line plus the shell prompt returning.

| Artifact | Invocation | What the operator sees |
|---|---|---|
| `hello.java` | `java hello.java` (JDK 11+ single-file source launcher) | `Hello, World!` on stdout, exit 0 |
| `hello.js` | `node hello.js` | `Hello, World!` on stdout, exit 0 |
| `hello.py` | `python3 hello.py` | `Hello, World!` on stdout, exit 0 |

Diagram 7-1 shows where a UI would sit if one existed, and what actually occupies that place: the shell and terminal emulator, both owned by the caller, separated from the program by the process boundary and nothing else.

```mermaid
flowchart LR
    subgraph Caller["Caller-owned presentation layer"]
        P1["Operator"]:::has-ui
        P2["Shell and terminal emulator<br/>rendering, font, colour, scrolling"]
    end
    subgraph Boundary["Process boundary: no UI tier"]
        B1["argv (ignored)"]
        B2["fd 1 stdout: 14-byte line"]
        B3["fd 2 stderr: runtime diagnostics only"]
        B4["exit status: 0 on success"]
    end
    subgraph Programs["Programs at repository root"]
        S1["hello.java"]
        S2["hello.js"]
        S3["hello.py"]
    end
    P1 -->|"types one command"| P2
    P2 -->|"executes"| S1
    P2 --> S2
    P2 --> S3
    S1 --> B1
    S2 --> B1
    S3 --> B1
    S1 --> B2
    S2 --> B2
    S3 --> B2
    S1 --> B4
    S2 --> B4
    S3 --> B4
    B2 --> P2
    B3 --> P2
    classDef has-ui fill:#eef,stroke:#446
```

Every pixel the operator sees is produced by the terminal emulator's own renderer applying its configured font and palette to the bytes on file descriptor 1; the repository supplies no glyph, colour or layout instruction. That is why no visual design section can be authored against this codebase without inventing requirements.

Two historical facts complete the record. First, the only web-facing code ever committed in this repository is a `/status` route on the `origin/blitzy-e9698eba` branch (commit `31fa907`, since discarded from HEAD) that answered with `Content-Type: application/json` and the body `{"status":"ok"}` — a machine-readable payload, never HTML, so it was not a user interface even while it existed. Second, the only documentation file ever tracked, `README.md` (added in `c9bac6c`, deleted in `0664094`, restored on a separate documentation branch), described the three run commands in prose and contained no interface definition.

This section would require replacement only if a presentation layer were introduced — a static markup or component tree under a new directory, a GUI toolkit call such as JavaFX or Swing, an HTTP handler returning `text/html`, or a client that consumes a structured response. None of those conditions holds at HEAD. Until one does, the interface design obligations of this system reduce to the three-line contract in Table 7-2, which Section 3.6.3 fixes as the invocation contract and Section 4.4 records as the sole integration surface.

## 7.2 References

- `hello.java` — six-line Java sample; its `public static void main(String[] args)` at line 3 declares but never reads the argument vector, and line 4 (`System.out.println("Hello, World!")`) establishes stdout as the artifact's only output channel, with no GUI toolkit import or call.
- `hello.js` — two-line Node.js script; line 2 (`console.log("Hello, World!")`) is the single write and the file touches no DOM, browser or component API.
- `hello.py` — two-line Python script; line 2 (`print("Hello, World!")`) is the single write, with no GUI module imported.
- Repository root folder (`""`) — established that the checkout holds exactly these three files and no sub-folders, so no markup, stylesheet, component, template, asset or screen definition exists to design against.
- Git history of the repository (branch `origin/blitzy-e9698eba`, commit `31fa907`; commits `c9bac6c`, `0664094`, `8737de8`) — established that the only web-facing code ever committed returned `application/json` from a `/status` route with no HTML or static assets, and that the only documentation file ever tracked was prose describing the run commands; no interface artifact has existed at any point in the repository's history.

# 8. Infrastructure

## 8.1 Infrastructure Applicability Determination

**Detailed Infrastructure Architecture is not applicable for this system.**

The repository at HEAD is three standalone console programs at its root — `hello.java` (6 lines, 173 bytes), `hello.js` (2 lines, 80 bytes) and `hello.py` (2 lines, 68 bytes), 321 bytes and 10 lines in total. Each is started by a caller, writes the constant 14-byte line `Hello, World!` to standard output, and exits 0. Nothing in the tree listens on a port, holds state, reads configuration, reaches the network or outlives its own run. An infrastructure architecture places, connects, scales and protects running workloads; this system has no running workload to place. Its entire "deployment" is a copy of three text files onto a host that has the matching runtime installed, followed by an invocation from a shell.

The determination rests on exhaustive checks, not on an inference from absent file names:

- Every commit reachable from every branch was listed file by file. The complete set of paths that have ever existed is `hello.java`, `hello.js`, `hello.py`, `README.md` (deleted in `0664094`) and the two documentation files on the `origin/blitzy-a85d264e` documentation branch. Filtering that set for `docker`, `.github`, `*.tf`, `compose`, `k8s`, `helm`, `jenkins`, `gitlab`, `circleci`, `travis`, `Makefile`, `pom.xml`, `build.gradle`, `package.json` and `requirements` returns nothing in any commit.
- A case-insensitive sweep of every tracked file for `docker`, `kubectl`, `kubernetes`, `helm`, `terraform`, `ansible`, `cloudformation`, `aws`, `gcp`, `azure`, `github actions`, `jenkins`, `gitlab`, `circleci`, `travis`, `compose`, `container` and `image` returns zero matches.
- A sweep for `import`, `require`, `from`, `include` and `using` returns zero matches, so the three programs share no module, no library and no cross-file reference.
- Executed runs confirm the envelope: `python3 hello.py` under CPython 3.12.3 and `node hello.js` under Node.js v22.23.5 each produced 14 bytes on stdout and exit 0, and `git status --porcelain` was empty afterwards, so a run writes no file. The Java artifact is the one whose output could not be executed here, because no JDK is installed in the inspection environment.

Table 8-1 tests each prerequisite an infrastructure architecture presupposes against the checkout.

| Infrastructure prerequisite | Present | Evidence in the repository |
|---|---|---|
| A deployable service, daemon or listener | No | Three programs that start, write once and exit; no port binding, socket or server loop in any file |
| A build that produces a distributable artifact | No | No manifest, build script or task runner; the source file is the artifact |
| An environment boundary to promote across (dev/staging/prod) | No | No environment descriptor, host name, profile or configuration file of any kind |
| A host or cluster to be defined, provisioned or scaled | No | No IaC file, no container image, no orchestration manifest, no cloud resource identifier |
| Configuration or secret material per environment | No | Zero reads of environment variables, no `.env` file, no credential, token or key |
| A data store, queue or cache to operate | No | Nothing is persisted; no driver, connection string or file write exists |
| A network path, ingress or egress | No | Zero `http`, `socket` or `host` tokens; no outbound call and no inbound surface |
| A scaling unit or replica count | No | Each program runs once per invocation in one thread and exits; no resident process to scale |
| A telemetry collector, dashboard or alert route | No | No metric, log record, trace span, exporter or dashboard definition (Section 6.5 records the same finding in depth) |
| A release or version to deploy | No | Zero tags, zero releases; the commit hash is the only version identity |

Two structural reasons sit behind that table, and both are properties of the artifacts rather than omissions of the repository. The first is duration: a run occupies one process for roughly 11 ms under CPython and 22 ms under Node.js in the inspection environment (Section 8.11), which is shorter than any scheduling, health-checking or scaling interval an orchestration platform works in; the JVM path adds start-up plus in-memory compilation but remains a single short-lived process. The second is statelessness: each run reads nothing, writes no file, holds no connection and leaves `git status` clean, so there is no state to survive a host failure and therefore no availability objective, no failover topology and no replication factor to specify.

Diagram 8-1 shows the complete infrastructure of the system as it exists — a checkout, a host with three runtimes, and one short-lived process per invocation — together with the infrastructure that does not exist.

**Diagram 8-1 — Infrastructure architecture as it exists: git as the only distribution mechanism, a caller-provisioned host, and one short-lived process per run; dotted edges terminate at absent infrastructure.**

```mermaid
flowchart TD
    subgraph SourceZone["Source of truth - git"]
        ORIGIN["origin on GitHub<br/>HTTPS remote, 0 tags, 0 releases"]
        REPO["Checkout at HEAD<br/>hello.java, hello.js, hello.py<br/>321 bytes, 10 lines"]
        COMMIT["Commit hash 58d45eb<br/>the only version identity"]
        ORIGIN --- REPO
        COMMIT --- REPO
    end
    subgraph HostZone["Target host - provisioned by the caller, not described by the repository"]
        SHELL["Operator shell or wrapper<br/>invokes, captures, compares"]
        JDK["JDK 11 or later<br/>java hello.java"]
        NODE["Node.js runtime<br/>node hello.js"]
        PY["CPython 3 interpreter<br/>python3 hello.py"]
    end
    subgraph RunZone["One process per invocation - tens of milliseconds"]
        COMPILE["Source compiled in memory<br/>no class file written"]
        STDOUT["fd 1: 14 bytes Hello, World!"]
        EXIT["exit status 0"]
    end
    subgraph AbsentZone["Infrastructure that does not exist"]
        A1["No container image or registry"]
        A2["No orchestrator, cluster or scheduler"]
        A3["No cloud account, region or managed service"]
        A4["No IaC definition"]
        A5["No CI or CD pipeline"]
        A6["No monitoring collector or dashboard"]
        A7["No load balancer, ingress or DNS record"]
    end
    REPO -->|"clone or copy three files"| SHELL
    SHELL --> JDK
    SHELL --> NODE
    SHELL --> PY
    JDK --> COMPILE
    COMPILE --> STDOUT
    NODE --> STDOUT
    PY --> STDOUT
    STDOUT --> SHELL
    STDOUT --> EXIT
    EXIT --> SHELL
    REPO -.->|"nothing defined here"| A4
    REPO -.-> A5
    SHELL -.-> A1
    SHELL -.-> A2
    SHELL -.-> A3
    STDOUT -.->|"nothing exported"| A6
    SHELL -.->|"nothing published"| A7
```

Three readings of that diagram govern the rest of this section. The only edge between source and execution is a file copy, which makes git the deployment mechanism and the commit hash the release identifier. Everything to the right of the process boundary is supplied by the host's existing operating-system installation rather than by anything the repository declares, so the runtimes are the system's only external dependency. And every dotted edge marks a component that a conventional infrastructure chapter would size, provision and monitor; because none exists, Sections 8.6 through 8.8 record each absence with its reason, and the remaining sub-sections document what the system genuinely requires: a build-and-run contract (8.2), a distribution model (8.3), an environment and backup position (8.4, 8.5, 8.12), a minimal pipeline definition (8.9), and sizing and cost arithmetic (8.11).

This section does not restate the tooling inventory in Section 3.6 or the observability detail in Section 6.5. Section 3.6.1 establishes that no build system exists and Section 3.6.3 fixes the invocation contract; Section 6.5 establishes that no telemetry is emitted. What follows builds the infrastructure layer on those findings: the prerequisites, the distribution and recovery mechanics, and the cost and sizing consequences.


## 8.2 Build Requirements

No build system exists in this repository, and for two of the three artifacts none is needed. The Node.js and Python runtimes consume their source file directly, and the Java launcher compiles its file in memory at start-up, so no compiled output is produced, committed or required. What a build means here is therefore narrower than usual: resolve a runtime, confirm the source is intact, and run it. The requirements below are the whole of that contract.

### 8.2.1 Runtime Prerequisites

Table 8-2 states the prerequisite of each artifact, the version floor and the basis for that floor.

| Artifact | Runtime prerequisite | Version floor | Basis |
|---|---|---|---|
| `hello.java` | A JDK exposing the `java` launcher | JDK 11 | Single-file source launch was delivered as JEP 330 in JDK 11; the Java SE 11 `java` tool page documents the source-file mode |
| `hello.js` | A Node.js runtime | None declared | The script uses only the always-present global `console`; executed here on Node.js v22.23.5 |
| `hello.py` | A CPython 3 interpreter | CPython 3 | Uses only the built-in `print`; executed here on CPython 3.12.3 |

The Java row carries the one constraint a reader can get wrong. `java hello.java` succeeds because the source-file launcher does not enforce the JLS §7.6 host restriction on file naming, but `javac hello.java` does enforce it and fails with `class Hello is public, should be declared in a file named Hello.java`, because the file declares `public class Hello` and is named `hello.java`. A conventional Maven or Gradle build runs `javac`, so it fails on this artifact; the build path for the Java file is the source launcher, or a rename to `Hello.java` performed by the builder before compilation.

No runtime version is pinned anywhere in the repository — there is no manifest, lockfile, image tag or tool-version file — so the patch level in force is whatever the host provides. Pinning is consequently the caller's obligation, and the practical form it takes is recording the observed `--version` output alongside each run (Section 8.10).

### 8.2.2 Build and Verification Commands

Table 8-3 is the complete command set, with the outcome observed while writing this specification.

| Purpose | Command | Observed outcome |
|---|---|---|
| Run Python sample | `python3 hello.py` | Printed `Hello, World!`, 14 bytes, exit 0, no file written |
| Syntax-check Python sample | `python3 -m py_compile hello.py` | Exits 0 but writes `__pycache__/` into the checkout, which no `.gitignore` excludes |
| Run Node.js sample | `node hello.js` | Printed `Hello, World!`, 14 bytes, exit 0, no file written |
| Syntax-check Node.js sample | `node --check hello.js` | Exits 0, writes no file |
| Run Java sample | `java hello.java` | Not executed — no JDK in the inspection environment; valid under JEP 330 |
| Compile Java the conventional way | `javac hello.java` | Rejected by the public-class/file-name rule; produces no class file |

```bash
java hello.java        # JDK 11+ source-launcher mode, compiles in memory
node hello.js          # any Node.js runtime
python3 hello.py       # any CPython 3
```

The build environment itself imposes no platform requirement beyond a POSIX-style shell for convenience: no operating system is named anywhere in the tree, no architecture-specific code exists, no compiler flag is set and no native dependency is linked. The three artifacts run on Linux, macOS or Windows with the corresponding runtime installed, which the inspection host confirmed for the two script runtimes on x86_64 Ubuntu 24.04.5. Two byte-level conditions must survive any copy or checkout for the documented output to hold: the Java file must keep its exact name `hello.java`, since the source launcher derives the class identity from its contents rather than its name, and all three files must arrive with their single-byte ASCII content and LF line endings intact.

### 8.2.3 Dependency Management

The repository declares no dependency, so nothing resolves at build time: no package manager is invoked, no registry is contacted, no lockfile pins a transitive version and no supply-chain scanner has a manifest to read. The only external inputs are the runtime distributions themselves, obtained by the host's own installation mechanism, which makes the runtime vendor and version the system's entire supply chain (Section 3.3 records the same conclusion).

Two consequences follow for any pipeline built around these files. First, the build is hermetic in the strongest sense available: with the runtimes present, it needs no network access, so it succeeds in an isolated environment and cannot be broken by a registry outage or a withdrawn package. Second, the build's reproducibility is bounded exactly by the runtime version, which is unpinned — two hosts with different JDK builds may differ in start-up time and in nothing else, since the printed payload is a constant.

### 8.2.4 Artifact Generation, Storage and Quality Gates

No artifact is generated and none is stored. The three source files are the deliverable, their SHA-256 digests are stable anchors for integrity checks, and no build directory, archive, class file or cache is tracked. The single incidental output observed is `__pycache__/`, created only by the optional `python3 -m py_compile` syntax check; because the repository contains no `.gitignore`, that directory appears as untracked content and should be removed or ignored by whoever runs the check.

| Integrity anchor | Value | Use |
|---|---|---|
| `hello.java` SHA-256 | `2dc5532d3b55dec49af87015998e7b8edce1a10c549bac73d2b6d416a3534765` | Detect source drift before or after distribution |
| `hello.js` SHA-256 | `d5294a15e3ab27f9dad83d5787886746e2cfbbb256623145b35b9594932bbfd0` | Detect source drift before or after distribution |
| `hello.py` SHA-256 | `8d989d7c1b009bbc9b83d9858da0bb001a6eddad6b4c5648c5a0589297d87095` | Detect source drift before or after distribution |

No quality gate is configured: no linter, formatter, type checker, test runner, hook or CI status check exists in any commit, so review is the only gate between a change and a host. The minimum gates this specification recommends, all expressible as three shell assertions, are that each runtime resolves on `PATH`, that each artifact exits 0, and that captured stdout is byte-identical to `Hello, World!`. The third gate is the one worth insisting on, because a run can exit 0 while no longer printing the documented line, and no other signal in the system reports that (Section 6.5.2.1).


## 8.3 Distribution Requirements

Git is the distribution mechanism. The repository publishes no package, no container image, no archive and no release; an operator obtains the system by cloning `origin` over HTTPS or by copying three files, and the only identifier of what they obtained is the commit they checked out.

Table 8-5 states each distribution element a release process normally defines, the state observed here, and the obligation that falls to the operator as a result.

| Distribution element | Observed state | Obligation on the operator |
|---|---|---|
| Channel | One HTTPS remote, `origin` on GitHub; no registry, mirror or archive | Keep an independent clone, since `origin` is the only copy (Section 8.12) |
| Payload | Three plain-text source files, 321 bytes, 10 lines | Copy them verbatim, preserving names, ASCII content and LF endings |
| Version identifier | Commit hash only; 0 tags and 0 releases in the whole history | Record the commit hash with every deployment and every run |
| Integrity signal | SHA-256 digests of the three files (Section 8.2.4) | Compare after transport if the copy crosses an untrusted path |
| Installation step | None — no package manager, no extract, no build output | Nothing to install beyond the runtime the host already needs |
| License | No `LICENSE` file in any commit, and no license header in any source file | Obtain redistribution terms from the repository owner before redistributing |
| Release notes or changelog | None; the six commit messages are the only change record | Read git history to learn what changed |

The license gap deserves a plain statement because it is the one distribution item the repository cannot satisfy on its own: the artifacts are freely readable and runnable, but no file grants or restricts redistribution, modification or commercial use, so the terms of reuse are undefined until the owner states them.

Diagram 8-2 is the deployment workflow as it actually runs, including the two failure branches that the artifacts' own shape makes likely: an absent runtime, and the `javac` invocation the Java file cannot survive.

**Diagram 8-2 — Deployment workflow: clone or copy, verify runtime, invoke, compare the 14-byte payload, record the outcome; rollback is a checkout of the previous commit.**

```mermaid
flowchart TD
    START["Operator needs a host to run the samples"] --> CLONE["git clone origin, or copy the three files"]
    CLONE --> VERIFY["Confirm each required runtime resolves on PATH<br/>JDK 11+, Node.js, CPython 3"]
    VERIFY --> PRESENT{"Runtime present<br/>for this artifact?"}
    PRESENT -->|"no"| FIXRT["Install the runtime or correct PATH<br/>status 127 otherwise"]
    FIXRT --> VERIFY
    PRESENT -->|"yes"| CHECKSUM["Optionally compare SHA-256 digests<br/>with the recorded values"]
    CHECKSUM --> INVOKE["Invoke: java hello.java,<br/>node hello.js or python3 hello.py"]
    INVOKE --> JAVAC{"Was javac used<br/>for the Java file?"}
    JAVAC -->|"yes"| COMPILEFAIL["Compile error: class Hello is public,<br/>should be declared in Hello.java"]
    COMPILEFAIL --> INVOKE
    JAVAC -->|"no"| CAPTURE["Capture fd 1, fd 2 and exit status"]
    CAPTURE --> COMPARE{"14 bytes equal Hello, World!<br/>and exit status 0?"}
    COMPARE -->|"yes"| ACCEPT["Deployment accepted<br/>record commit hash and runtime version"]
    COMPARE -->|"no"| EXAMINE["Inspect stderr and git diff<br/>classify the failure"]
    EXAMINE --> ROLLBACK["Roll back: git checkout the previous<br/>known-good commit and re-run"]
    ROLLBACK --> INVOKE
    ACCEPT --> DONE["Host carries a known-good revision<br/>in place, prior revision recoverable from git"]
```

**Deployment strategy.** There is no blue-green, canary or rolling strategy to select, and no cutover to coordinate. Replacement is a per-file overwrite on a single host: because each run is a fresh process that reads its source at start-up, a file copied into place takes effect on the next invocation and no in-flight work can be disrupted. The operation is idempotent — copying the same commit twice changes nothing — and atomic at the granularity of one file, so there is no window in which a partially deployed revision runs, and no downtime notion applies to a program that only exists for the duration of a run.

**Rollback.** Rollback is a source-control operation rather than an infrastructure one: check out the previous commit and re-copy, or run the older file directly from a second clone. Because no artifact is built and no state is migrated, the procedure has no dependency on a previous build existing and cannot be blocked by a schema or data version conflict. The only information rollback needs is the commit hash that was last known good, which is why recording that hash at acceptance is the one release-management practice this workflow genuinely requires.

**Post-deployment validation.** Validation is the last two steps of Diagram 8-2 and nothing more: run each artifact and compare the captured output with `Hello, World!`, with exit status 0 as corroboration rather than proof. A deployment that skips the comparison can accept a host whose runtimes are present but whose payload has drifted — a change that exits 0 and that no other signal in the system would report.

**Release management.** No release process exists. The history holds six commits dated 2026-10-28, no tag, no release note and no changelog; the last two commits deleted the only documentation file and added the behaviour comments. The commit graph is therefore the release record, and the recommended minimum is a tag at each revision promoted to a shared host, so that "what ran" can be named by something more durable than a hash someone remembered to write down.


## 8.4 Deployment Environment Assessment

### 8.4.1 Environment Type

No environment type is declared. The repository contains no account identifier, region, availability zone, endpoint, host name, cluster reference or provider SDK call, so it cannot be classified as cloud, on-premises, hybrid or multi-cloud by evidence. What the artifacts do impose is a shape, and it is the simplest one available: each program executes on whatever single host invokes it, using that host's installed runtime, with no call to any other machine.

Table 8-6 places each candidate environment type against the artifacts' needs.

| Environment type | Applicable | Reason |
|---|---|---|
| Cloud (single provider) | No | The workload is a tens-of-milliseconds process with no persistence, no egress and no scaling need; a managed platform would add provisioning and credentials without changing the single printed line |
| On-premises or workstation | Yes, as the only shape observed | Execution happens on the invoking host; the inspecting host was Ubuntu 24.04.5 on x86_64, and no file constrains the choice |
| Hybrid or multi-cloud | No | There is no component to split across environments and no data that must stay in a jurisdiction |
| Managed container or serverless platform | No | Nothing in the tree defines an image, handler, entry point manifest or trigger a platform could consume |

### 8.4.2 Geographic Distribution

Geographic distribution is not applicable, and the reason is stronger than an absence of configuration. No file contains a region, zone, host name, DNS record, latency budget, time zone, locale, currency or translated string, so no placement decision exists to make. Every host that holds the three files produces the identical 14-byte line with no dependency on where it sits, and no run contacts another host, so there is no cross-region traffic to optimise and no failover pair to keep consistent. Data residency is likewise not a consideration: no run reads, transmits or stores a byte of data, so there is no subject data whose location could be regulated.

### 8.4.3 Resource Requirements

Table 8-7 states the resource requirement of one run, measured where measurement was possible.

| Resource | Per run | Basis and constraint |
|---|---|---|
| CPU | Roughly 11 ms for `hello.py`, 22 ms for `hello.js`; JVM start-up plus in-memory compilation for `hello.java` (not measured, no JDK present) | Mean of a 20-run sequential batch: 217 ms total for Python, 432 ms for Node.js; single-threaded, one statement of work |
| Memory | One interpreter or JVM process for the run's duration, released at exit | No pooling, no cache and no resident allocation; the JVM path is the largest of the three |
| Storage | 321 bytes of source; no writes by any artifact; `git status` clean after runs | Optional `py_compile` and `javac` runs would write `__pycache__/` and class files; neither is part of a deployment |
| Network | Zero bytes inbound, zero bytes outbound | No socket, HTTP client or host lookup exists in any file |

Two host-level requirements follow and are worth stating as sizing rules rather than as code facts. The host must expose each runtime on the invoking account's `PATH`, and it must permit concurrent processes if a batch is to run in parallel — the only scarcities here are concurrent process slots and runtime start-up throughput, since no warm path exists and every run pays a full start-up (Section 6.5.3.5 reaches the same conclusion from the capacity angle).

### 8.4.4 Network Architecture

There is none to design. No artifact opens a socket, resolves a host name, binds a port or reads a URL; the sweeps in Section 8.1 return zero matches for `http`, `socket`, `port`, `localhost` and `host`. The complete network surface of a run is the operating system's process plumbing: standard output, standard error and the exit status.

**Diagram 8-3 — Network architecture: a closed local loop with no socket, no listener and no egress; the only data path is the process's own file descriptor 1.**

```mermaid
flowchart LR
    subgraph HostBoundary["Single host, caller-owned, no network dependency"]
        SRC["Source file on local disk<br/>hello.py, hello.js or hello.java"]
        RUNTIME["Runtime process<br/>stdin unread, no socket opened"]
        FD1["fd 1 stdout<br/>14 bytes"]
        FD2["fd 2 stderr<br/>empty on success"]
        WRAPPER["Caller wrapper or shell<br/>captures and compares"]
        SRC --> RUNTIME
        RUNTIME --> FD1
        RUNTIME --> FD2
        FD1 --> WRAPPER
        FD2 --> WRAPPER
    end
    subgraph AbsentNetwork["Network elements that do not exist"]
        LB["No ingress, load balancer or reverse proxy"]
        DNS["No DNS name, service discovery or certificate"]
        EGRESS["No outbound call, API client or webhook"]
        FW["No firewall, security-group or VPC rule object"]
        MESH["No service mesh, sidecar or mTLS policy"]
    end
    WRAPPER -.->|"nothing exposed"| LB
    RUNTIME -.->|"no name to resolve"| DNS
    RUNTIME -.->|"no destination"| EGRESS
    HOSTNOTE["Firewall and VPC rules belong entirely<br/>to the host's existing configuration"] -.-> FW
    RUNTIME -.-> MESH
```

The practical consequence is that the artifacts add no network policy requirement to any host they land on: no port must be opened, no allow-list entry must be added, no certificate must be issued and no DNS record must exist. A host whose network is fully isolated runs them unchanged, which is also why their output can serve as a clean toolchain smoke test. Should a wrapper later ship the captured line to a collector, that egress belongs to the wrapper and must be governed by the host's policy, not by anything here.

### 8.4.5 Compliance and Regulatory Requirements

No compliance obligation is created by the artifacts, and the basis is the absence of every trigger such obligations attach to: no personal data is read or stored, no credential or key exists, no network path carries data, no persistence layer retains a record and no authentication or authorization decision is made. A host that runs these files therefore does not bring them into the scope of a data-protection, payment-card or health-data regime; the regulatory posture of the environment remains exactly what it was before the files arrived.

Three residual facts are still worth recording against an auditor's question, because each is a property of this deployment model rather than of the code:

- **No license terms.** No `LICENSE` file exists in any commit, so redistribution and commercial reuse rights are undefined (Section 8.3). This is a distribution-governance gap, not a runtime risk.
- **No pinned runtime version.** Every host supplies its own JDK, Node.js and CPython build, so the patch level — and therefore the vulnerability posture — of the executing environment is set by host provisioning policy, which no file in this repository influences.
- **Executing the source is arbitrary code execution by design.** Running these files trusts the commit checked out. The exposure is confined to three files, and the control that limits it is git provenance plus review, since no signature, hash pin, hook or scanner exists in the checkout.


## 8.5 Environment Management

### 8.5.1 Infrastructure as Code

No infrastructure-as-code approach exists, and the absence was verified across the whole history rather than at HEAD: filtering every path in every commit for `*.tf`, `compose`, `helm`, `k8s`, `ansible` and `cloudformation` returns nothing. There is consequently no declarative definition of a host, no plan or apply step, no state file, no drift detection and no reproducible environment to build from a descriptor. Infrastructure provisioning is manual and consists entirely of what the host already has: an operating-system installation and the runtimes the operator installs (Section 8.2.1).

The nearest thing to a reproducible environment definition the project could adopt is minimal and worth naming, because it is the only infrastructure artefact that would change anything: a single provisioning step that installs one JDK, one Node.js and one CPython and asserts their versions. Anything larger — a Terraform module for a machine that runs a 14-byte write, or a Helm chart for a process that exits in 22 ms — would describe resources with no consumer.

### 8.5.2 Configuration Management

There is no configuration, and therefore no configuration management strategy to select. No file reads an environment variable, a property file, a YAML or TOML document, a command-line flag or a secret; `hello.java` declares `String[] args` but never reads it, and `hello.js` and `hello.py` accept nothing at all. Every observable behaviour is fixed at authoring time in the source literal, so the system has exactly two environmental inputs, both supplied implicitly by the host rather than by configuration: which runtime resolves on `PATH`, and which version that runtime is.

That simplicity removes the usual configuration failure modes — no drift between environments, no secret rotation, no config-reload step and no environment-specific branch of code — and it also removes the ability to reconfigure the output without editing and re-committing source. Where a caller needs a different greeting, the change is a source change under review, not a deployment-time parameter.

### 8.5.3 Environment Promotion Strategy

There are no dev, staging or production environments: no descriptor names one, no file distinguishes them and no configuration differs between them. What exists is a branch set on the source host, and promotion — such as it is — runs along it.

Table 8-8 states each stage a promotion workflow normally defines, what actually exists, and the identity the artifact carries into the next stage.

| Promotion stage | What exists | Artifact identity |
|---|---|---|
| Change authoring | A working branch pushed to `origin`; the current branch is `blitzy-0895e193-44d4-4bb5-9e3f-1345119190b4` | A commit on that branch |
| Integration | Branches `main`, `0412_01` and the `blitzy-*` branches; all but the documentation branch carry the same three files | A commit reachable from `main` |
| Pre-production validation | No staging environment; the only validation available is the three-command run of Section 8.2.2 on a candidate host | The commit hash recorded beside the run |
| Production | The operator's host, where the files are copied and run | The commit hash last validated there |

**Diagram 8-4 — Environment promotion as it exists: branch to `main` to host checkout, with the dev, staging and production tiers that do not exist marked as absent.**

```mermaid
flowchart TD
    DEV["Authoring branch<br/>blitzy-0895e193 at HEAD"] -->|"commit"| ORIGIN["origin on GitHub<br/>HTTPS remote"]
    ORIGIN -->|"merge or push"| MAIN["main<br/>same three files, no tag"]
    MAIN -->|"clone or copy"| HOST["Operator host<br/>files placed beside existing runtimes"]
    HOST --> VALIDATE["Validate: three invocations,<br/>compare 14-byte payload"]
    VALIDATE -->|"pass"| LIVE["In use on that host"]
    VALIDATE -->|"fail"| REVERT["git checkout previous commit and re-copy"]
    REVERT --> VALIDATE
    subgraph AbsentTiers["Environment tiers that do not exist"]
        T1["No development environment descriptor"]
        T2["No staging or UAT environment"]
        T3["No production environment, host name or endpoint"]
        T4["No per-environment configuration or secret set"]
    end
    DEV -.->|"nothing declared"| T1
    MAIN -.-> T2
    HOST -.-> T3
    HOST -.-> T4
```

Because the three files are identical in every branch except the documentation branch, the promotion path adds no transformation: the bytes validated on a candidate host are the bytes that run. The measurable gap the diagram makes plain is the absent gate — nothing between a commit to `main` and a host's copy verifies that the files still print what their comments document, so validation depends on an operator choosing to run it.

### 8.5.4 Backup and Disaster Recovery Position

No backup mechanism is configured: no snapshot, replication, archive, mirror remote or retention policy exists, and the repository has no state whose loss a backup would protect. The durable asset is therefore the git history itself, held at a single HTTPS remote with zero tags and zero releases, and the recovery position follows directly from that.

The plan is short enough to state completely. Recovery is `git clone` from `origin` followed by a copy of the three files onto a host with the runtimes installed; because nothing is compiled or persisted, no artifact needs rebuilding and no data needs restoring. The recovery point objective is the last successful push, since an unpushed local edit exists only on that machine; the recovery time objective is the clone time plus one validation run, which on the inspecting host is seconds plus roughly 40 ms of execution. The single point of failure is `origin` itself, and the cheapest mitigation is an independent mirror clone on a different host, which also gives the operator a second candidate for the "known-good commit" that rollback depends on.

Point-in-time recovery, geo-redundant storage and backup verification schedules have no subject here, and describing them would misrepresent the system: there is no database to restore, no volume to snapshot and no retained record to reconcile. Sections 8.12.2 and 8.12.3 state the recovery procedures and their exercise steps in full.


## 8.6 Cloud Services

**The system does not use cloud services, so this section is skipped in all but its reasoning.**

No cloud provider is referenced anywhere in the repository, and the check spans the full history: no AWS, Azure, GCP or other provider SDK import exists, no account, region or resource identifier appears, and no file mentions a managed compute, storage, queue, secret or identity service. The complete provider surface is git hosting: `origin` is a GitHub HTTPS URL, used for source hosting and nothing else — no Actions workflow, no package registry use, no artifact publication and no cloud resource of any kind.

The reason is not a deferred decision but the shape of the workload. A cloud service exists to supply something a local process cannot: durable storage, a network endpoint, elastic capacity, managed identity or cross-host messaging. These artifacts need none of those. They hold no state that must outlive a 22-millisecond run, expose no endpoint a client could call, never need more than one process at a time, authenticate nobody and contact nobody. Adopting a managed service would add a credential to hold, a bill to reconcile, a network policy to maintain and a failure mode to diagnose, while the observable output stayed 14 bytes long.

One cloud-adjacent capability is worth naming because it is often assumed rather than decided: there is no object storage, no managed database, no message queue, no container registry, no secret manager and no CDN in play, so there is nothing whose availability, quota or region could become an operational dependency. Any monitoring, aggregation or scheduling a reader wants around these artifacts belongs to the host or the CI platform that invokes them, as Sections 6.5 and 8.9 describe.


## 8.7 Containerization

**The system does not use containers, so this section is skipped in all but its reasoning.**

No container definition exists in any commit: no `Dockerfile`, no `.dockerignore`, no `docker-compose.yml`, no build target that produces an image, and no registry reference. There is likewise nothing a container would isolate or package beyond a source file the runtime can already read directly, and no process lifetime long enough for a container runtime's supervision to matter.

The case against containerization is quantitative rather than stylistic. The payload is 321 bytes of plain text executed by a runtime the host already has; the smallest official base image that could carry it is roughly 19 MB compressed for a Python Alpine variant and up to about 144 MB for a full JDK image (Table 8-9). That is four to six orders of magnitude more bytes to distribute and scan than the code they deliver, for a runtime that exits after one write. The one genuine benefit — a pinned runtime version, which the repository otherwise lacks — does not require an image: recording and asserting `--version` at run time achieves the same assurance at no distribution cost (Section 8.2.3).

Table 8-9 states the base-image options an adopter would choose between, with the constraint each imposes on the Java artifact.

| Candidate base image | Compressed size | Java constraint |
|---|---|---|
| `python:3.x-alpine` | About 19 MB | Serves `hello.py` only; no shell tooling worth relying on beyond `sh` |
| `python:3.x-slim` or `node:x-slim` | About 52 MB / 86 MB | Standard `sh`; Debian-slim tooling present for a wrapper script |
| `node:x-alpine` | About 60 MB | Serves `hello.js`; musl libc, which no artifact depends on |
| `eclipse-temurin:25-jdk` (or `25-jre-alpine`) | About 144 MB / 72 MB | Must be JDK 11 or later and must run `java hello.java`; a Maven or Gradle build stage running `javac hello.java` fails |

Sizes are the official image tags' compressed sizes as published on Docker Hub in December 2026; the repository declares none of them. Three requirements would govern any container added later, and each follows from the artifacts rather than from preference. The image must contain the file under its committed name, because the Java source launcher derives the class identity from the content, not the path. The Java path must invoke `java hello.java` from JDK 11 or later, never `javac`, for the reason in Section 8.2.1. And because nothing is installed at run time, a single-stage image copying the file onto a runtime base is complete — a multi-stage build would add a stage that produces nothing the runtime stage consumes.


## 8.8 Orchestration

**The system does not require orchestration, so this section is skipped in all but its reasoning.**

No orchestration artifact exists in any commit — no Kubernetes manifest, Helm chart, compose service, Nomad job, systemd unit or supervisor configuration — and no cluster endpoint, namespace, replica count, resource request or probe definition appears anywhere in the tree. Clustering exists to keep a workload running across machines, restart it when it fails and shift traffic between replicas; these artifacts have no running workload to keep alive.

Each prerequisite an orchestrator works from is absent for a structural reason rather than an oversight:

- **Nothing to schedule repeatedly.** A run is one process lasting tens of milliseconds, started by a caller. A scheduler would restart a program that already finished, not one that stopped.
- **No long-lived identity.** No pod has a lifetime to manage, because the program's lifetime is the invocation itself; the process exits 0 immediately after its single write.
- **No port to expose or discover.** With no listener, there is no service, ingress, endpoint or readiness gate an orchestrator could define.
- **No replicas to scale.** Concurrency is the caller's choice of how many invocations to start; any number of runs may proceed in parallel or in isolation, and their results are byte-identical, so horizontal scaling carries no benefit beyond the host's process slots.
- **No health signal to probe.** Liveness and readiness probes interrogate a resident process; here success is the exit status and the payload comparison, both of which the caller already holds (Section 6.5.3.1).
- **No secrets, volumes or config maps to mount.** There is no configuration to inject and no state to persist across restarts.

The practical position is that a host's own process management is sufficient and is all the repository presumes: an operator or CI job invokes the runtime, reads the result and exits. Introducing a cluster would add control-plane cost, credential management and a scheduling layer above a program whose total work is one formatted write, and would still leave the observable behaviour unchanged.


## 8.9 CI/CD Pipeline

No CI/CD pipeline exists. No `.github/` directory, `Jenkinsfile`, `.gitlab-ci.yml`, `.circleci/` configuration, `.travis.yml` or equivalent is present in any commit, so no trigger, job, runner, gate or publish step is defined. The source host makes a CI service available by proximity — `origin` is a GitHub URL — but nothing consumes it.

Table 8-10 records each pipeline element a CI/CD design normally states, the state observed, and the basis.

| Pipeline element | Observed state | Basis |
|---|---|---|
| Source-control triggers (push, pull request, tag, schedule) | None | No workflow file in any commit; 0 tags, so no tag trigger could fire |
| Build environment definition | None | No runner image, container, tool-version file or matrix declaration |
| Dependency resolution and caching | None | No manifest or lockfile, so nothing to resolve or cache |
| Artifact generation and storage | None | The source file is the artifact; no upload step, registry or archive exists |
| Quality gates and status checks | None | No linter, formatter, type checker, test runner or scanner configured |
| Deployment stage | None | No deploy job, environment descriptor, credential or host target |
| Post-deployment validation | None | No smoke test or assertion step; validation is manual (Section 8.3) |
| Release and version marking | None | No tag, release note or changelog in the history |

### 8.9.1 Required Build Environment

A pipeline that did exist would need very little, and only one requirement is not obvious. The runner must provide a JDK 11 or later exposing the `java` source launcher, a Node.js runtime and a CPython 3 interpreter, all on `PATH`; no compiler flag, environment variable, cache directory or credential is needed. The non-obvious requirement is that the Java step must invoke `java hello.java` and must not use a Maven or Gradle step, because `javac` rejects a public class that does not match its file name (Section 8.2.1). A pipeline generated from a Java template is the most likely source of a false failure in this repository.

Table 8-11 is the minimum pipeline that would verify the system, stated as steps a single job can perform in sequence.

| Step | Command | Gate |
|---|---|---|
| Runtime pre-check | `java -version`, `node --version`, `python3 --version` | Non-zero exit distinguishes an absent toolchain from a broken artifact |
| Java artifact | `java hello.java` | Exit 0 and stdout is exactly `Hello, World!` |
| Node.js artifact | `node hello.js` | Exit 0 and stdout is exactly `Hello, World!` |
| Python artifact | `python3 hello.py` | Exit 0 and stdout is exactly `Hello, World!` |
| Record | Commit hash plus the three observed runtime versions | Written beside the result, because nothing in the repository pins them |

**Diagram 8-5 — Minimum viable pipeline: one job, three invocations, a payload comparison as the only real assertion, and a recorded commit hash and runtime version set.**

```mermaid
flowchart TD
    TRIG["Trigger: push or pull request to main<br/>none configured today"] --> JOB["Single job on a hosted or self-hosted runner"]
    JOB --> PRE["Pre-check runtimes on PATH<br/>JDK 11+, Node.js, CPython 3"]
    PRE --> PREOK{"All three resolve?"}
    PREOK -->|"no"| FAILRT["Fail with a runtime-unavailable message<br/>not an artifact failure"]
    PREOK -->|"yes"| RUNS["Run each artifact in turn:<br/>java hello.java, node hello.js, python3 hello.py"]
    RUNS --> ASSERT{"Exit 0 and stdout is<br/>14 bytes Hello, World!?"}
    ASSERT -->|"no"| FAIL["Fail the gate<br/>attach stderr and captured stdout"]
    ASSERT -->|"yes"| RECORD["Record commit hash,<br/>runtime versions and pass result"]
    RECORD --> OK["Gate passes; the validated revision is deployable"]
    subgraph NotConfigured["Pipeline components that do not exist"]
        N1["No workflow definition or trigger binding"]
        N2["No artifact upload, cache or registry step"]
        N3["No deploy job, environment or credential"]
        N4["No release tag or changelog step"]
    end
    TRIG -.->|"no workflow file"| N1
    OK -.-> N2
    OK -.-> N3
    RECORD -.-> N4
```

### 8.9.2 Deployment Pipeline, Rollback and Release Management

Deployment is not a pipeline stage because there is no target to deploy to: no environment descriptor, host name, credential or orchestrator exists, so nothing could be promoted between tiers or rolled out gradually. Should a pipeline be added, its "deployment" step would be the file-copy operation of Section 8.3, and the deployment strategy question — blue-green, canary or rolling — would remain inapplicable, because a replacement takes effect on the next invocation and cannot interrupt one in flight.

Rollback, by the same reasoning, belongs to git rather than to the pipeline: check out the previous known-good commit and re-copy. That makes rollback available even when no pipeline ran, and it cannot be blocked by a missing build artifact, a schema version or a data migration, since none of those exist. Post-deployment validation is the payload comparison of Diagram 8-5 applied to the host that received the files, and it is the only acceptance criterion the system supports.

Release management is absent: no tag, release note, changelog or milestone exists in the history of six commits. The recommendation this specification makes is deliberately small — tag each revision that reaches a shared host, so that "what is running" has a durable name, and record alongside it the three runtime versions in force, because those are unpinned and are the most likely explanation for a run that changes behaviour (Section 6.5.2.1).

**Cost implication of adding a pipeline.** Hosted CI bills at whole-minute granularity, so a job that performs roughly 40 ms of work is charged as a full minute. At the standard Linux 2-core rate of $0.006 per minute in force from 1 January 2026, one job per pipeline run costs about half a cent, and the three-job split in Diagram 8-5 costs about $0.018 per run — roughly $9 per month at 500 runs, against roughly 20 seconds of actual compute. Standard hosted runners are free for public repositories, which makes a pipeline Gatekeeper-free but also removes any billing signal that would discourage running it on every commit.


## 8.10 Infrastructure Monitoring

Infrastructure monitoring for this system reduces to host-level observation plus the three per-run observables. Nothing is instrumented inside the programs, so every signal an operator can obtain is either emitted by the runtime on exit or collected by the host's own tooling. Section 6.5 establishes the monitoring and observability position in depth; this sub-section states only the infrastructure layer it implies.

Table 8-12 lists each monitoring concern an infrastructure chapter addresses, the signal actually available, and where that signal originates.

| Monitoring concern | Signal available | Origin |
|---|---|---|
| Resource monitoring (CPU, memory, processes) | Host process accounting for a process lasting tens of milliseconds | The host's own tooling; no exporter or agent exists in the repository |
| Performance metrics | Per-run wall time — about 11 ms for Python and 22 ms for Node.js here — dominated by runtime start-up | A wrapper's timestamps around the invocation |
| Cost monitoring | None needed: no metered resource is consumed by the artifacts | Not applicable; no billing integration exists |
| Security monitoring | Runtime and host patch level; git provenance of the files being run | Host provisioning records and git history, not the repository |
| Compliance auditing | Which commit ran on which host, with which runtime version | Only if the caller recorded it; no audit log is produced |

**Resource monitoring.** No metrics registry, exporter, sidecar or agent exists, and installing one inside these processes would sit between the program and the behaviour it exists to demonstrate. The meaningful observation is at the host boundary: whether the runtime resolves, how long the run took, and whether the exit status was zero. A host-level sampler captures the same information without any change to the artifacts, and it is the only form of resource monitoring that does not invent a requirement.

**Performance metrics.** Two quantities carry information, and neither is a latency percentile: per-run wall time as a regression detector for the host or a changed runtime version, and batch pass rate as the correctness signal. Latency percentiles are the wrong instrument because a run consists of start-up, one write and exit, so any distribution summarises process creation and host load rather than program behaviour (Section 6.5.3.2).

**Cost monitoring and optimization.** There is nothing to monitor: the artifacts consume no metered cloud resource, allocate no storage beyond 321 bytes of source and incur no data-transfer charge. The only billable surface that could ever arise is a hosted CI job or a VM that would exist anyway, and the optimisation available is to avoid provisioning either — one job on an existing runner is the whole requirement. Section 8.11 quantifies this.

**Security monitoring.** No intrusion detection, file-integrity monitoring, audit daemon, vulnerability scanner or dependency scanner is configured, and there is no dependency set for a scanner to resolve. The residual exposures are environmental, and each has a named control: keep runtime patch levels current through host provisioning, since no version is pinned; verify the commit being deployed, since executing the source is arbitrary code execution by design; and compare the three SHA-256 digests if the files crossed an untrusted path. A host whose runtime is unpatched remains unpatched regardless of anything in this repository, which is why the control sits with the host (Section 6.4).

**Compliance auditing.** The only durable audit record is git history: six commits, their authors, timestamps and diffs, and zero tags. No run is logged, so no record proves what executed on a host, when, or by whom. An adopter who needs that evidence must have the wrapper emit it — a timestamp, the commit hash, the runtime versions, the captured payload and the exit status — because nothing in the system will produce it after the fact (Section 6.5.4.4 reaches the same conclusion for post-mortems).


## 8.11 Resource Sizing and Cost Estimates

### 8.11.1 Resource Sizing Guidelines

Sizing this system means sizing a host that already exists and a runner that already runs other work; the artifacts add a process slot, a few milliseconds of CPU and no persistent storage. Table 8-13 converts the measured per-run cost into guidance.

| Dimension | Measured or derived per run | Sizing guidance |
|---|---|---|
| CPU | ~11 ms for `hello.py`, ~22 ms for `hello.js` over 20-run batches; JVM start-up plus in-memory compilation for `hello.java` | No dedicated core: a single shared vCPU sustains roughly 90 Python runs or 45 Node.js runs per second, sequentially |
| Memory | One interpreter or JVM process, released at exit; the JVM is the largest of the three | Budget one process allowance per concurrent run; no resident baseline to reserve |
| Storage | 321 bytes of source; zero bytes written per run | Immaterial beside the runtime installation: about 19–52 MB for Python, 60–86 MB for Node.js and 72–144 MB for a JDK image equivalent |
| Network | Zero bytes in and out | No bandwidth, ingress or egress allocation; a fully isolated host runs the samples unchanged |

Two further rules complete the guidance. Concurrency, not residency, is the only lever: because no warm path exists, raising throughput means running more invocations in parallel across available process slots rather than keeping anything resident. And the numbers above describe a run, not a service, so any host sized for these artifacts is sized for something else and merely tolerates them — there is no capacity plan whose subject is this system.

### 8.11.2 Cost Estimates

Table 8-14 states each cost driver a system of this shape could incur, whether the repository creates it, and the estimate.

| Cost driver | Created by the repository | Estimate |
|---|---|---|
| Compute to execute the samples | No — uses an existing host's CPU | Effectively zero: 100,000 Python runs consume about 1,100 CPU-seconds (0.31 CPU-hours) of a machine already paid for |
| Storage for the source | No | 321 bytes in git, plus the single remote's own hosting allowance; unmeasurable against any bill |
| Network, CDN, load balancer, egress | No | $0 — no network path exists (Diagram 8-3) |
| Container registry or artifact store | No | $0 — no image or artifact is built or published |
| Managed cloud services (compute, database, queue, secrets) | No | $0 — none is referenced in any commit |
| Licensed tooling (APM, dashboards, scanners) | No | $0 — no telemetry is emitted and no dependency set exists to scan |
| Hosted CI runner minutes, if a pipeline is added | No, but the likely first bill | About $0.006 per billed minute on a standard Linux 2-core runner; see the arithmetic below |

The CI arithmetic is the only place a real number appears, and it is small because the work is small: hosted runners bill in whole minutes, so a job performing roughly 40 ms of work is charged a full minute. One job running all three artifacts costs about $0.006 per pipeline run; splitting into three parallel jobs, as one might for clearer failure attribution, costs about $0.018 per run, or roughly $9 per month at 500 pipeline runs — against about 20 seconds of real compute for the whole month. On a public repository, standard hosted runners are free, so even that cost disappears.

The honest summary is that this system's infrastructure cost is zero in the sense that matters: it has no running cost of its own, no minimum spend and no idle charge. Every cost a reader could attribute to it belongs instead to a host, a runner or a source host that exists for other reasons, and the only cost-optimisation decision available is not to provision anything new for it.


## 8.12 Maintenance and Disaster Recovery Procedures

### 8.12.1 Maintenance Procedures

Nothing runs between invocations, so maintenance is event-driven rather than scheduled: there is no service to restart, no certificate to renew, no log to rotate, no index to rebuild and no dependency to update. Table 8-15 lists the tasks that do apply, with the trigger that makes each necessary.

| Task | Trigger | Procedure |
|---|---|---|
| Verify the samples after a runtime change | A JDK, Node.js or CPython upgrade on any host | Run the three invocations and compare output with `Hello, World!`; record the new versions, since no version is pinned |
| Check source integrity | Before copying to a new host, or after any untrusted transport | Compare the three SHA-256 digests with the values in Section 8.2.4 |
| Remove incidental build output | After an optional `python3 -m py_compile` or `javac` run | Delete `__pycache__/` and any `.class` file; no `.gitignore` excludes them |
| Confirm the known-good commit | Before a deployment or a rollback | Identify the last validated commit hash; tag it if it will be shared |
| Restore operational documentation | On adopting the repository | No `README.md` exists — it was deleted in `0664094` — so the run commands and failure remedies live only in this specification |
| Keep an independent copy | At adoption, then periodically | Mirror-clone `origin` to a second host; it is the only defence against losing the source |

The runtime-upgrade task is the one that will recur most often and is the most likely to surprise: because the repository pins nothing, an upgrade arrives silently, and the only way to know whether the sample set still behaves as documented is to run it and compare the payload rather than the exit status.

### 8.12.2 Recovery Procedures

Every recovery in this system is a source restoration followed by a single validation run, because no state, no build artifact and no configuration exists to restore. The three procedures below cover the failure classes that can occur.

**Source damaged or drifted on a host.** Run the artifact; if stdout is not `Hello, World!` or the exit status is non-zero, capture stderr, then compare the local file with `git diff` against the intended commit. Restore with `git checkout <known-good-commit> -- hello.java hello.js hello.py` (or re-clone) and re-run all three invocations until each exits 0 with the expected 14 bytes.

**Runtime missing or inadequate on a host.** A status of 127 or a `command not found` message means the toolchain, not the artifact, is absent. Install the runtime or correct `PATH`; for the Java artifact confirm the JDK is version 11 or later and invoke `java hello.java`, not `javac hello.java`. Re-run the pre-check of Table 8-11 before concluding that recovery is complete.

**Source host or local copy lost.** Clone `origin` on a replacement host, or restore from the mirror clone if `origin` itself is unavailable; verify the three digests and re-run the validation. The recovered revision is exactly the last pushed commit, since no local state exists beyond uncommitted edits.

### 8.12.3 Recovery Objectives and Disaster Scenarios

Table 8-16 states each scenario, what is actually lost, the recovery path and the resulting objectives.

| Scenario | Loss | Recovery path | RTO and RPO |
|---|---|---|---|
| File corrupted on one host | That host's copy only | Restore from git and re-run the three invocations | RTO seconds to minutes; RPO = last commit |
| Runtime removed or upgraded incompatibly | Ability to run, not the source | Provision or correct the runtime, re-verify | RTO = provisioning time; RPO not applicable |
| Local machine lost | Uncommitted edits, if any | Clone from `origin`, verify digests | RTO = clone time; RPO = last push |
| Source host unavailable | Reachability of `origin` | Restore from the independent mirror clone | RTO = mirror access time; RPO = last mirror refresh |
| Whole environment lost | Nothing durable, since nothing persists | Rebuild a host with three runtimes, copy three files, run | RTO = host build plus seconds; RPO = last push |

Two properties make these objectives unusually easy to meet and one makes them fragile. Easy, because recovery never depends on rebuilding an artifact, migrating data or replaying a log: the source is three text files and the validation is three commands. Fragile, because there is exactly one copy of the source and no tag marking a known-good revision, so both the recovery point and the rollback target depend on a remote that has never been replicated and on a commit hash that no tag preserves. The single maintenance task that most improves resilience is therefore the mirror clone, and the second is tagging the revision currently deployed.


## 8.13 References

- `hello.java` — the Java artifact: 6 lines, 173 bytes; `public static void main(String[] args)` at line 3, `System.out.println("Hello, World!")` at line 4. Establishes the single write per run, the unread `args`, and the JDK 11+ source-launcher requirement (Sections 8.1, 8.2.1, 8.4.3).
- `hello.js` — the Node.js artifact: 2 lines, 80 bytes; a single top-level `console.log("Hello, World!")` at line 2 with no import or export. Establishes the direct-execution model and the absence of any module, dependency or instrumentation hook (Sections 8.2.1, 8.2.3).
- `hello.py` — the CPython artifact: 2 lines, 68 bytes; module-level `print("Hello, World!")` at line 2 with no import. Establishes the direct-execution model for the third toolchain (Sections 8.2.1, 8.2.2).
- `/` (repository root, path `""`) — the entire system: three files, no sub-folder, no manifest, no lockfile, no container definition, no CI workflow, no IaC file, no environment or secret configuration, no `.gitignore` and no `LICENSE`. Establishes every absence in Table 8-1 and the skip determinations in Sections 8.6, 8.7 and 8.8.
- `.git/` and the full ref set — six commits dated 2026-10-28 (`c9bac6c`, `0cffdc1`, `b16b93a`, `a64c831`, `0664094`, `58d45eb`), HEAD `58d45eb`, 0 tags, 0 releases, one HTTPS `origin`, branches `main`, `0412_01` and four `blitzy-*` branches. A file listing of every commit yields only the three samples, `README.md` (deleted) and the two documentation files on the documentation branch, proving no infrastructure file ever existed (Sections 8.1, 8.3, 8.5.1, 8.9).
- Keyword sweeps over every tracked file — `docker|kubectl|kubernetes|helm|terraform|ansible|cloudformation|aws|gcp|azure|github actions|jenkins|gitlab|circleci|travis|compose|container|image` returns zero matches; `import|require|from|include|using` returns zero matches; `http|socket|port|host|env|secret|metric|trace|prometheus|grafana|datadog` returns only `console.log` at `hello.js:2`. Establishes the absent-infrastructure and absent-network findings throughout the section.
- Executed verification on the inspection host (Ubuntu 24.04.5, x86_64; CPython 3.12.3, Node.js v22.23.5; no JDK, no `javac`, no `/usr/lib/jvm`) — `python3 hello.py` and `node hello.js` each printed `Hello, World!` as 14 bytes and exited 0; 20-run batches took 217 ms (Python) and 432 ms (Node.js); `git status --porcelain` was empty afterwards. Establishes the measured per-run costs, the zero-write behaviour and the resource sizing in Sections 8.2.2, 8.4.3 and 8.11.1.
- SHA-256 digests recorded for the three files — `2dc5532d…34765`, `d5294a15…bbfd0`, `8d989d7c…87095` (full values in Section 8.2.4). Establish the integrity anchors used in distribution and recovery (Sections 8.3, 8.12.1).
- Cross-referenced specification sections: 1.3 Scope (out-of-scope deployment and operations descriptors); 3.6 Development & Deployment (no build system, no CI/CD, deployment as a file copy, the `javac` versus `java hello.java` finding); 3.7 Default Technology Stack Reconciliation (AWS, Docker, Terraform and GitHub Actions not realized); 6.4 Security Architecture (absent runtime vulnerability management and provenance controls); 6.5 Monitoring and Observability (caller-side telemetry, absent probes and dashboards, capacity framing).
- [web] JEP 330, *Launch Single-File Source-Code Programs*, OpenJDK — confirms `java File.java` source-file mode was delivered in JDK 11 and that the compiler in that mode does not enforce the JLS §7.6 file-name restriction (Section 8.2.1).
- [web] Oracle, *The java Command* (Java SE 11) — documents source-file launch mode as a supported JDK 11 feature (Section 8.2.1).
- [web] Oracle, *Java Language Specification* §7.6, *Top Level Type Declarations* — the host-optional rule that makes `javac hello.java` fail for `public class Hello`, and the source of the quoted diagnostic wording (Sections 8.2.1, 8.2.2).
- [web] Docker Hub official image tags, read December 2026 — `eclipse-temurin` 25 JDK ≈ 144 MB compressed and JRE-Alpine ≈ 72 MB, `node:26-alpine` ≈ 60 MB and `node:26-slim` ≈ 86 MB, `python:3.15-alpine` ≈ 19 MB and `python:3.15-slim` ≈ 52 MB. Establish the container footprint comparison in Section 8.7 and the storage guidance in Section 8.11.1.
- [web] GitHub Docs, *Actions runner pricing* and *GitHub Actions billing*, plus the GitHub changelog entries of 2025-12-16 and 2026-01-01 — standard Linux 2-core runners at $0.006 per minute from 1 January 2026, billing rounded to whole minutes, and standard runners free for public repositories. Establish the CI cost arithmetic in Sections 8.9.2 and 8.11.2.


# 9. Environment Setup & Validation

Environment setup and validation depend on the environment set used to run the project. This Technical Specification is derived from the codebase alone.

# 10. Appendices

## 10.1 Additional Technical Information

This sub-section holds technical detail that the preceding sections reference in passing or record only in fragments: the exact object identity of each artifact, its content digests, its byte-level composition, the complete source, the commit record, the one deleted file, and the cross-section findings a reader needs in one place. Everything below was observed in the checkout at commit `58d45ebdaff37903e068b1459b700042dd2fe61e`; nothing is inferred from a file name.

### 10.1.1 Git Object Identity of the Three Artifacts

Git addresses content, not paths, so each artifact's blob identifier changes if and only if its bytes change. The identifiers below are therefore the cheapest drift detector the repository offers, and they are the only identity a consumer can verify without fetching the history.

| File | Blob SHA-1 at HEAD | Mode | Size (bytes) |
|---|---|---|---|
| `hello.java` | `a00fa35532509bc00c1b7ec6b90fe7b5bbeaa693` | `100644` | 173 |
| `hello.js` | `426eeb1763f358002b6e9f8aff99cd98a1c03b80` | `100644` | 80 |
| `hello.py` | `7889c66baeed921e553f5bb563a428df6f3cd682` | `100644` | 68 |

The tree those blobs compose is `cef3f6bb563ae2ab7b7b830f89860a4e8d2dd329`; the tree of the preceding commit `0664094` is `95484ebc3f1751dfeb8ff7e091aec4f606f4c3c4`. All three entries carry mode `100644` — a regular, non-executable file — in the index, in the working tree and in every commit, so none of the artifacts has ever been marked executable and none requires a shebang line.

Before commit `58d45eb` the same three paths were different objects: `a605554` at 119 bytes, `184dfcc` at 30 bytes and `7df869a` at 23 bytes. That commit is the only one that has ever modified an artifact, and its effect is exactly three added lines discussed in Section 10.1.5.

### 10.1.2 Content Digests of the Three Artifacts

These digests are of the source files themselves, not of their output; they are the values to compare when a transferred copy must be proven unchanged. The output digest of a successful run (`bea8252ff4e80f41719ea13cdf007273`) is a separate, 14-byte measurement recorded in Section 2.1.2 and used by test case TC-04 in Section 6.6.2.

| File | MD5 | SHA-256 |
|---|---|---|
| `hello.java` | `991b37edcd38a535dbe4326151f1e52e` | `2dc5532d3b55dec49af87015998e7b8edce1a10c549bac73d2b6d416a3534765` |
| `hello.js` | `b1e169d7fd699f857e627f47cdedf9d5` | `d5294a15e3ab27f9dad83d5787886746e2cfbbb256623145b35b9594932bbfd0` |
| `hello.py` | `f85d38fb2ee543fe3c33b645bdf0d910` | `8d989d7c1b009bbc9b83d9858da0bb001a6eddad6b4c5648c5a0589297d87095` |

MD5 is sufficient here because it detects accidental corruption rather than resists attack; SHA-256 is recorded alongside it so a copy can be verified against an algorithm that is not collision-broken. Neither value replaces the behavioural assertion: a truncated or re-encoded file could digest differently yet still print the expected line, and a file that digests identically but is executed by a different runtime version could print the same line under different buffering.

### 10.1.3 Byte-Level Composition and Encoding

The properties below were measured on the three files as committed. They matter because output parity depends on the literal reaching the compiler or interpreter byte-identical (Section 3.1.3), so any of them changing is a behavioural risk rather than a stylistic one.

| Property | Observed in all three files | Consequence |
|---|---|---|
| Character set | 7-bit ASCII only; zero bytes outside the printable ASCII range and the line feed | Any transfer that re-encodes the files, e.g. to UTF-8 with a byte-order mark, adds bytes the runtimes would not expect |
| Line endings | Line feed (`0A`) only; zero carriage-return bytes | A CRLF conversion would still run, but changes every byte count and the digests in Section 10.1.2 |
| Final byte | Line feed; every file ends with a trailing newline | A missing final newline changes the last line's bytes and makes a diff noisy |
| Indentation | Four spaces per nesting level, eight for the Java statement body; no tab characters | A tab-for-space substitution is invisible in review and changes the digests |
| Literal occurrences | `Hello, World!` appears exactly twice per file — once in the behaviour comment, once in the executed statement | The two occurrences must be edited together; Section 2.1.6 records this as the set's one consistency risk |
| Total composition | 10 lines and 321 bytes across the three files | Before the comment commit the same three files held 7 lines and 172 bytes, so the entire comment change is 149 bytes |

The one byte whose value is not fixed by the source is the terminator the Java artifact prints: `System.out.println` appends the host's line separator, whereas `console.log` and `print` append a line feed (Section 5.1.3). On a POSIX host all three outputs are the same 14 bytes; on a Windows host the Java artifact's output would be one byte longer, which is the platform dependency test case TC-03 must normalize rather than fail on.

### 10.1.4 Complete Source Listings

The three artifacts total ten lines, so the repository's entire executable content is reproduced below verbatim. These listings are the source of every behavioural claim in this specification; the line numbers on the left are provided by the reader and are not part of the files, which begin with `public class Hello {`, `/** Prints …`, and `# Prints …` respectively.

```java
public class Hello {
    /** Prints "Hello, World!" to standard output. */
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

```js
/** Prints "Hello, World!" to standard output. */
console.log("Hello, World!");
```

```py
# Prints "Hello, World!" to standard output.
print("Hello, World!")
```

Three structural facts follow directly from the listings. Every executable statement sits on the last line of its file, so each artifact's whole logic is a single expression. No file contains a branch, loop, exception handler, assignment or declaration with initial state, which is why statement coverage is complete at one statement per artifact (Section 6.6.4). And each comment states the expected output in its own ecosystem's idiom — Javadoc, a JSDoc block, a `#` comment — which is the only specification that exists inside the repository (Section 2.1.6).

### 10.1.5 Commit Record and Branch Topology

The six commits reachable from `HEAD` form a single linear chain: each commit has exactly one parent, no merge has ever occurred, and no tag or release marks any revision. Table 10.1-5 records them in ancestry order with the change each contributed.

| Commit | Recorded timestamp (UTC) | Author identity | Change |
|---|---|---|---|
| `c9bac6c` | 2026-10-28T05:20:30Z | Maintainer account | Initial commit: adds `README.md` only, 30 bytes |
| `0cffdc1` | 2026-10-28T05:21:19Z | Maintainer account | Adds `hello.js` |
| `b16b93a` | 2026-10-28T05:21:35Z | Maintainer account | Adds `hello.py` |
| `a64c831` | 2026-10-28T05:21:47Z | Maintainer account | Adds `hello.java` |
| `0664094` | 2026-10-28T05:23:19Z | Maintainer account | Deletes `README.md`, leaving the three artifacts as the whole tree |
| `58d45eb` | 2026-10-28T07:42:04Z | Automation account | Adds one behaviour-comment line to each artifact, 149 bytes in total |

The first five timestamps are recorded with a `+0530` offset and the last with `+0000`; the table converts both to UTC so the ancestry order is unambiguous. The three artifacts were created 16 and 12 seconds apart, and the README was deleted about 88 seconds later, so the entire content history of the repository spans under three hours on one day.

```mermaid
flowchart LR
    C1["c9bac6c<br/>Initial commit<br/>README.md added"] --> C2["0cffdc1<br/>Create hello.js"]
    C2 --> C3["b16b93a<br/>Create hello.py"]
    C3 --> C4["a64c831<br/>Create hello.java"]
    C4 --> C5["0664094<br/>Delete README.md<br/>main, origin/main"]
    C5 --> C6["58d45eb<br/>Behaviour comments<br/>HEAD, origin HEAD branch"]
```

**Branch topology.** `main`, `origin/main`, `origin/HEAD` and the remote branch `origin/0412_01` all point at `0664094`, so the branch named `main` does not contain the behaviour comments. The checked-out branch holds `58d45eb` and is one commit ahead of `main`. Additional remote-tracking branches exist in the clone whose trees are not part of the three-file system this specification documents; they are outside its scope and nothing here relies on them. No branch protection, review requirement or status check is recorded in the checkout, and no tag exists, so the commit hash remains the only version identity the system has (Section 8.1).

**What the comment commit changed.** `58d45eb` is the only commit that modified an artifact after creation, and its diff is three added lines with no other edit — no statement, indentation or ordering changed, which is why the three pre-comment sources at 172 bytes print the same line the post-comment sources at 321 bytes print. Its message states that purpose explicitly: each sample "gains a single summary comment line above the construct that carries their behaviour".

### 10.1.6 The Deleted `README.md`

The repository's only prose file was created in the initial commit and deleted in `0664094`, so it survives only in git history. Its complete content, recovered from `c9bac6c`, is one line without a trailing newline:

```
# submodule_repo_child_level_1
```

| Property | Value |
|---|---|
| Blob at `c9bac6c` | `73f9d5e`, 30 bytes |
| Lines | 1, no trailing newline |
| Added / deleted | `c9bac6c` / `0664094` |
| Present at `HEAD` | No |

The heading is the only recorded naming context for the project and the basis for reading the repository as one child node of a larger multi-repository hierarchy (Section 1.2.1). No `.gitmodules` file, no parent manifest and no path in any source file supports or contradicts that reading, so it remains an inference from a single heading. The recovery command is recorded in Section 10.1.8 rather than as a bare snippet, because a reader who needs the file will need the invocation that restores it too.

### 10.1.7 Cross-Section Consistency Findings

Two readings of the Java artifact appear in this specification, and the committed source decides between them without requiring the reader to reconcile the sections. Both readings are recorded below rather than silently harmonized, together with two measurement variations that are not conflicts.

| Finding | Where it appears | Reading this specification follows |
|---|---|---|
| The Java path is given as `javac hello.java` followed by `java Hello` | 1.2.2 diagram, 1.2.3, 1.3.1 Workflow A | `javac` rejects the file because the public type `Hello` is declared in `hello.java` (JLS §7.6 host rule); `java hello.java` under JDK 11+ is the only invocation that runs the artifact unmodified — 2.1.3, 3.1.3, 3.6.1, 5.1.4 |
| "The Java class name matches its file name" is stated as a critical success factor | 1.2.3 | It does not hold: the file is `hello.java`, the public type is `Hello`; the mismatch is a property of the artifact as committed — 2.1.3 |
| Class `Hello` is described as loading from `Hello.class`, and the JDK is required to supply both `javac` and `java` | 1.2.2 table, 1.2.2 diagram, 1.3.1 | No `Hello.class` is produced by any supported command: the source-file launcher compiles in memory and writes no class file, so only `java` from JDK 11+ is needed — 3.1.3, 3.6.3 |
| Twenty sequential runs are reported as 217 ms and 441 ms in one place, and 233 ms and 427 ms in another | 2.1.4, 3.6.3 versus 1.2.2 | Not a conflict: separate probes on the same host. Per-run cost stays inside the 11–14 ms (`hello.py`) and 19–25 ms (`hello.js`) bands of Section 6.6.4; both figures are retained rather than averaged |
| Four tables in Section 6.6 are unnumbered, and one reference designates "Table 6.6-13" for a different table | 6.6.2.1, 6.6.3, 6.6.4 | Already registered by the numbering note in 6.6.7; the unnumbered tables are addressed by their position in the section |

The first three rows are one underlying discrepancy rather than three: an early reading of the Java artifact assumed a conventional compile step, which the file name prevents. Any change to that artifact — renaming it to `Hello.java` — would make the `javac` reading true and would also drop the JDK floor (Section 3.1.3), but it would change the artifact's identity and its blob, tree and commit evidence, so this specification documents the file as committed.

### 10.1.8 Commands That Reproduce the Appendix Facts

Each fact in this appendix is checkable with one command, and the commands below are the complete set used. They are read-only except where noted, they require no runtime, and they run from the repository root against the checked-out commit.

| Purpose | Command | Establishes |
|---|---|---|
| List the tree with object ids and sizes | `git ls-tree -l HEAD` | Section 10.1.1: blob identifiers, mode `100644`, sizes 173, 80 and 68 |
| Identify the checked-out revision | `git rev-parse HEAD HEAD^{tree}` | The commit and tree hashes this appendix cites; the only version identity available |
| Hash the working-tree files | `md5sum hello.java hello.js hello.py` and `sha256sum …` | Section 10.1.2: content digests, and whether a working copy matches them |
| Show bytes, not text | `od -An -tx1 -c hello.py` | Section 10.1.3: ASCII purity, line feeds, trailing newline, absence of tabs |
| Recover the deleted file | `git show c9bac6c:README.md` | Section 10.1.6: the 30-byte heading, and the fact that it has no trailing newline |
| Walk the ancestry | `git log --parents --format='%h %ad %s' --date=iso-strict` | Section 10.1.5: the linear chain, the timestamps, and the absence of merges |
| List every ref | `git branch -a` and `git tag -l` | Section 10.1.5: `main` at `0664094`, `HEAD` at `58d45eb`, and no tags |
| Diff the comment commit | `git show 58d45eb` | The three added comment lines and the unchanged statements |

The one write-capable command used anywhere in this specification's verification is `python3 -m py_compile`, which creates a `__pycache__/` directory no `.gitignore` excludes (Section 3.6.1); the commands above leave the working tree clean, so `git status --porcelain` is empty before and after each of them.


## 10.2 Glossary

The terms below are the ones this specification uses in a specific sense, several of which have a narrower meaning here than in general use. Definitions follow the code and the sections cited, not general industry usage.

| Term | Meaning in this specification | Established in |
|---|---|---|
| Artifact | One of the three single-file programs at the repository root, taken as a unit of deployment, execution and failure; the artifacts are interchangeable in behaviour and unrelated in structure | 5.1.2 |
| Canonical entry point | The start-up convention a language imposes: `public static void main(String[] args)` for the JVM launcher, top-level statement execution for Node.js, module-level statement execution for CPython | 5.1.1 |
| Default (unnamed) package | The package a Java type belongs to when no `package` declaration is present; `Hello` sits in it, which makes the type globally accessible by simple name | 1.3.1, `hello.java:1` |
| File-name/type-name rule | The host-system rule of JLS §7.6 that `javac` enforces, requiring a public type to be declared in a file of the same name; `hello.java` violates it, which is why the source-file launcher is the only working invocation | 2.1.3 |
| Source-file launch mode | The JDK 11+ mode (JEP 330) in which `java` reads a source file, compiles it in memory and runs its first top-level class, writing no class file | 3.1.3 |
| Runtime-provided API | The API surface an artifact uses without declaring a dependency: `System.out.println`, `console.log` and `print`, each supplied by its runtime | 3.3 |
| Payload | The bytes an artifact writes to standard output on success: `Hello, World!` plus one line terminator, 14 bytes measured | 6.6.2.1 |
| Payload drift | A change to the emitted bytes while the exit status stays 0; the failure no status-only check detects, and the reason the payload comparison precedes the status check | 6.5.3.1, 6.6.2.3 |
| Line terminator | The byte or byte pair that ends the printed line: a line feed from `console.log` and `print`, the host's separator from `System.out.println` | 5.1.3 |
| Parity (byte-identical output) | Equality of the complete output byte sequence across artifacts, compared by digest after normalizing the Java terminator | 2.1.2, 6.6.2.2 |
| File descriptor 1 / 2 | Standard output and standard error: the only outbound channels any artifact touches, empty on standard error in a successful run | 5.1.1 |
| Exit status | The numeric result a process returns to its parent: 0 on success, 127 when the shell cannot find the runtime, 2 or 1 when a runtime rejects a missing file, 120 for CPython on a failed write | 5.1.1, 6.6.2.3 |
| Contract invariants | The properties a consumer may rely on: constant output fixed at authoring time, byte-identical repeats, order-independent and concurrent-safe runs, and no filesystem change | 3.6.3 |
| One-shot process | A process that starts, performs one write and exits, with no resident state; the unit of execution for every artifact | 5.1.1 |
| Shared-nothing architecture | The architectural style of the set: no compile-time, link-time, run-time or data-level relationship between the three artifacts | 5.1.1 |
| Toolchain | A language runtime together with the launcher that starts a program in it; the sole prerequisite of the artifact that uses it | 3.1 |
| Inspection (verification) environment | The host on which the facts of this specification were observed: CPython 3.12.3 and Node.js v22.23.5 present, no JDK, therefore no `java` or `javac` | 6.6.7 |
| Inline behaviour contract | The single comment in each file that states the expected output, one line above the statement that produces it; feature F-005 | 2.1.6 |
| Run record | The four fields a verification run must carry because none is recoverable from the artifact afterwards: commit hash, observed runtime version, exit status, standard-output digest | 6.6.3 |
| Quality gate | A yes/no criterion that blocks a change; gates G1 to G6 in Section 6.6.4, of which G2 (parity) and G6 (reviewed payload change) exist only because the set has three artifacts and duplicate literals | 6.6.4 |
| Skip versus fail | A case whose runtime is absent is reported as a skip with its reason stated, never as a pass and never as a failure | 6.6.2.2 |
| Manifest / lockfile | A file that declares dependencies, and one that pins their resolved versions; neither exists in any of the three ecosystems here | 3.3 |
| Pinning | Recording an exact runtime or dependency version. The repository pins nothing, so reproducibility is the caller's responsibility rather than a property of the checkout | 3.1.3 |
| Block buffering | The interpreter's holding of standard-output bytes in a buffer while stdout is a pipe rather than a terminal, releasing them at flush or exit; the reason the Python line appears at exit when captured | 5.1.2 |
| Smoke test | A minimal run that proves a toolchain is installed, accepts the source and can write to standard output; the function of all three artifacts | 1.1 |
| Supply chain | The external components a build or run fetches. Here it is empty: nothing is downloaded at build or run time | 3.3 |
| Byte-order mark | An optional leading byte sequence marking a file's encoding. None of the three files has one, and adding one would change their digests | 3.1.1 |
| Zero-install | Runnable with no download, dependency resolution or install step beyond the runtime itself | 3.1.2 |
| HEAD | The checked-out commit, `58d45eb`; with no tags or releases in the repository, the commit hash is the system's only version identity | 8.1, 10.1.5 |
| Feature identifier | The stable label the Feature Catalog assigns to a capability, `F-001` to `F-005`; this specification refers to features by these identifiers rather than by prose names | 2.1 |
| Component identifier | The label `C-01` to `C-03` for the three artifacts and `R-01` to `R-04` for the four environment components, used where a component must be named unambiguously | 5.1.2 |


## 10.3 Acronyms

The acronyms below are the ones this specification uses; each is expanded at first use in the body as well, and the right-hand column names the section where it carries weight. Acronyms marked "default stack only" name technologies that appear solely in the reconciliation of Section 3.7 and exist nowhere in the repository.

| Acronym | Expansion | Use in this specification |
|---|---|---|
| API | Application Programming Interface | The runtime API surface of Section 5.1.1; the absent HTTP API of Section 6.6.2.2 |
| ASCII | American Standard Code for Information Interchange | The encoding of all three files, Section 3.1.1 and Section 10.1.3 |
| AWS | Amazon Web Services | Default stack only, Section 3.7 and Section 8.1 |
| BOM | Byte Order Mark | Absent from all three files, Section 3.1.1 |
| CD | Continuous Delivery | Paired with CI in Sections 3.6.2 and 8.9 |
| CI | Continuous Integration | No pipeline exists, Sections 3.6.2 and 6.6.3 |
| CLI | Command-Line Interface | The operator scenarios of Section 6.6.2.3; the system's only interface |
| CRLF | Carriage Return plus Line Feed | Written `\r\n`; the Windows separator `System.out.println` would append, Section 5.1.3 |
| CSS | Cascading Style Sheets | Default stack only, Sections 3.7 and 6.6.2.3 |
| DAST | Dynamic Application Security Testing | Not applicable for lack of a running service, Section 6.6.5 |
| DNS | Domain Name System | No record exists for any artifact, Section 8.1 |
| DOM | Document Object Model | Not reachable from `hello.js`, Section 6.6.2.3 |
| E2E | End-to-End | The scenario table of Section 6.6.2.3, E2E-01 to E2E-09 |
| ESM | ECMAScript Module | The `import`/`export` form absent from `hello.js`, Section 3.3 |
| FFI | Foreign Function Interface | No bridge between the three languages, Sections 3.1.2 and 5.1.1 |
| GA | General Availability | Release status of the runtime lines in Table 3.4 |
| GCP | Google Cloud Platform | Default stack only, listed in the sweep of Section 8.1 |
| gRPC | Google Remote Procedure Call | Named among absent integration styles, Section 1.3.2 |
| HTML | HyperText Markup Language | Default stack only; no markup exists, Sections 3.7 and 6.6.2.3 |
| HTTP | Hypertext Transfer Protocol | Zero matches in the checkout; no server or client, Sections 5.1.1 and 6.6.2.2 |
| IaC | Infrastructure as Code | No `*.tf` file exists, Sections 3.6.2 and 8.1 |
| IDE | Integrated Development Environment | No editor or IDE configuration is tracked, Section 3.6.1 |
| JDK | Java Development Kit | The Java prerequisite; floor of JDK 11 for source-file launch, Section 3.1.3 |
| JEP | JDK Enhancement Proposal | JEP 330, the single-file source launcher, Section 3.1.3 |
| JLS | Java Language Specification | JLS §7.6, the file-name/type-name rule, Section 2.1.3 |
| JVM | Java Virtual Machine | The runtime that enters `Hello.main`, Sections 3.1.1 and 5.1.2 |
| JSON | JavaScript Object Notation | Named among absent configuration formats, Section 1.3.2 |
| JSX | JavaScript XML | Absent; no `.tsx`/`.jsx` file exists, Section 3.7 |
| LF | Line Feed | The sole line ending in all three files, Section 3.1.1 and Section 10.1.3 |
| LTS | Long-Term Support | The Node.js release line distinction of Table 3.4 |
| MD5 | Message Digest 5 | The output digest `bea8252f…` and the source digests of Section 10.1.2 |
| npm | Node package manager (no longer an official expansion; originally short for Node Package Manager) | The JavaScript registry and its absent `package.json`, Section 3.3 |
| OS | Operating System | The source of the four interfaces of Section 5.1.1; the package managers of Section 3.3 |
| POSIX | Portable Operating System Interface | The host class on which all three outputs are 14 bytes, Section 5.1.3 |
| PyPI | Python Package Index | The Python registry and its absent manifest, Section 3.3 |
| RPC | Remote Procedure Call | Named among absent integration styles, Section 5.1.1 |
| SAST | Static Application Security Testing | No scanner exists in the checkout, Section 6.6.5 |
| SBOM | Software Bill of Materials | Would resolve to an empty dependency graph, Section 3.3 |
| SCA | Software Composition Analysis | Same finding: nothing to scan, Sections 3.3 and 6.6.5 |
| SDK | Software Development Kit | No cloud SDK is imported, Sections 3.7 and 6.6.2.2 |
| SHA | Secure Hash Algorithm | Action pinning in Section 3.3; SHA-1 blob ids and SHA-256 digests in Sections 10.1.1 and 10.1.2 |
| SLA | Service Level Agreement | None is declared for any integration point, Sections 5.1.4 and 4.8 |
| SQL | Structured Query Language | Zero matches; no database exists, Sections 2.1.2 and 6.6.2.2 |
| TC | Test Case | The contract-test identifiers TC-01 to TC-04, Section 6.6.2 |
| TLS | Transport Layer Security | No socket is opened, so no transport security applies, Section 6.6.5 |
| UI | User Interface | Not applicable; the determination of Section 7.1 and Section 6.6.2.3 |
| URL | Uniform Resource Locator | The `origin` remote address, Section 3.6.2 |


## 10.4 References

Every fact in this appendix comes from the checkout at commit `58d45eb`; no external web source was consulted, and none is cited.

- `hello.java` — the Java artifact, 6 lines and 173 bytes: Javadoc at line 2, `public static void main(String[] args)` at line 3 with `args` never read, `System.out.println("Hello, World!")` at line 4. Established the complete listing in Section 10.1.4, the byte-level facts in Section 10.1.3 (`a00fa35…`, 173 bytes, mode `100644`), and the two occurrences of the literal per file.
- `hello.js` — the Node.js artifact, 2 lines and 80 bytes: JSDoc at line 1 and one top-level `console.log("Hello, World!")` at line 2. Established its listing, its blob `426eeb1…` and the absence of any module declaration or export.
- `hello.py` — the CPython artifact, 2 lines and 68 bytes: `#` comment at line 1 and module-level `print("Hello, World!")` at line 2. Established its listing and its blob `7889c66…`; direct execution produced the 14-byte line and exit status 0.
- Repository root (folder path `""`) — the whole corpus at HEAD: exactly `hello.java`, `hello.js`, `hello.py` and no sub-folder, manifest, lockfile, `.gitignore`, `.github/` directory, test or configuration file. Established the tree `cef3f6b…`, the total of 10 lines and 321 bytes, and every absence this appendix relies on.
- `.git/` — repository metadata: six commits in one linear chain (`c9bac6c` → `0cffdc1` → `b16b93a` → `a64c831` → `0664094` → `58d45eb`), refs showing `main`, `origin/main`, `origin/HEAD` and `origin/0412_01` at `0664094` while `HEAD` holds `58d45eb`, no tags, and the pre-comment blobs `a605554`, `184dfcc`, `7df869a`. Established Sections 10.1.1, 10.1.5 and 10.1.8.
- `README.md` (deleted in `0664094`; content recovered from `c9bac6c`) — a single 30-byte line, `# submodule_repo_child_level_1`, with no trailing newline, blob `73f9d5e`. Established Section 10.1.6 and the naming-context inference of Section 1.2.1.
- Executed verification in the inspection environment — `python3 hello.py` under CPython 3.12.3 and `node hello.js` under Node.js v22.23.5 each produced the identical 14 bytes with digest `bea8252ff4e80f41719ea13cdf007273`, `git status --porcelain` was empty afterwards, and `java`/`javac` were absent. Established the terminator discussion in Section 10.1.3 and the reading followed in Section 10.1.7.
- Cross-referenced sections of this specification — 1.1, 1.2, 1.3, 2.1, 3.1, 3.3, 3.6, 3.7, 4.8, 5.1, 6.6, 7.1 and 8.1; these supplied the terminology defined in Sections 10.2 and 10.3 and the conflicting readings recorded in Section 10.1.7.


