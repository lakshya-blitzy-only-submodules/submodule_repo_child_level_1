# 1. Executive Summary

## 1.1 Project Overview

The repository holds three minimal "Hello, World!" programs — `hello.js` (JavaScript), `hello.py` (Python) and `hello.java` (Java) — with no dependency manifest, build system, test suite, service or configuration. This delivery gives it a front page: `README.md` at the root, thirteen lines stating what the three programs are, that nothing needs installing, one run command per program, and each program's runtime precondition. The audience is anyone who opens the repository and wants to run a program. The technical scope is one inert Markdown file; no program, build step or dependency was touched.

## 1.2 Completion Status

Completion is measured on hours-weighted, AAP-scoped work: 7.0 completed hours out of 9.0 total, which is 78% complete.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion — 78% Complete
    "Completed Work (7h)" : 7
    "Remaining Work (2h)" : 2
```

| Metric | Hours |
| --- | --- |
| Total Hours | 9.0 |
| Completed Hours (Baseline: Human with agentic-assist) | 7.0 |
| Remaining Hours | 2.0 |

Calculation: 7.0 ÷ (7.0 + 2.0) = 77.78%, reported as 78%.

## 1.3 Key Accomplishments

- Front page at the repository root: thirteen lines, one heading, plain ASCII, three commands in an indented block.
- All three documented commands verified byte-exactly from the root: `node hello.js`, `python3 hello.py`, `java hello.java`.
- The Java instruction runs in place and states its JDK 11-or-later floor.
- The no-install claim verified against 34 manifest and lockfile probes — none present, nothing fetched.
- The commands also run from a pristine `git archive` copy and under an emptied environment.
- Boundary held: `README.md` the only changed path, the three programs byte-identical to their committed state.

## 1.4 Critical Unresolved Issues

The request named two work items: the one-line summary for the request handler in `server.js`, and the `README.md` front page. 2 of 2 carry something still open, and one further condition already present in the repository remains open — three rows below.

| Issue | Impact | Owner | ETA |
| --- | --- | --- | --- |
| The one-line JSDoc summary for the request handler is not delivered: no request handler exists in the repository on any branch, in any commit or in any object, and creating one was out of scope. | The handler-documentation half of the request is unmet; the three programs and the front page are unaffected. | Repository owner | No action available until a request handler exists |
| Two of the thirteen front-page lines (`README.md:11` and `:13`) carry a Java instruction and JDK requirement that differ from the specified wording, because the specified `javac hello.java && java Hello` cannot run on this layout. | Any acceptance check on exact content flags exactly those two lines; the page itself is accurate and every documented command runs. | Repository owner | 2 hours once the source change is authorised |
| `javac hello.java` fails in place: `hello.java:1` declares `public class Hello` inside a lowercase-named file. | Any build or CI step that compiles the file directly fails; the front page avoids the trap by documenting the source launcher. | Repository owner | Included in the 2 hours above |

## 1.5 Access Issues

No access issues identified. The programs need no credential, service, database or network access, and every command in Section 9 was executed against the checked-out tree with the toolchain already installed.

## 1.6 Recommended Next Steps

1. [High] Decide the Java instruction: accept `java hello.java`, or authorise renaming `hello.java` to `Hello.java` so the specified `javac hello.java && java Hello` becomes runnable.
2. [High] If authorised, restore `README.md:11` and `:13` to the specified wording, keep thirteen lines, and re-run the gate — 2 hours.
3. [Medium] Add a CI job that executes the three documented commands and compares their stdout.
4. [Medium] If a request handler is introduced, add the one-line JSDoc summary above it.
5. [Low] Record the JDK 11-or-later floor in any contributor or build documentation added later.

# 2. Project Hours Breakdown

## 2.1 Completed Work Detail

| Component | Hours | Description |
| --- | --- | --- |
| Front page authored to specification | 1.5 | `README.md` created at the repository root: title, a one-sentence description of the three programs, the no-install statement, the three run commands in a four-space indented block, and the runtime precondition. Thirteen lines, ASCII, LF-only, one heading, no excluded section. |
| Runnable Java instruction and JDK precondition | 1.5 | `README.md:11` documents the in-place single-file source launcher and `:13` states the JDK 11-or-later floor while naming only the tools a documented command invokes. The remaining eleven lines are byte-identical to the specified text. |
| Documented-command verification | 2.0 | All three commands executed for stdout bytes, exit status, empty stderr and artefact residue; five-run determinism, twenty sequential Java runs, three concurrent rounds, an emptied environment, and a clean-start boot from `git archive`. |
| Repository-boundary verification | 1.0 | Only `README.md` differs from the baseline commit; `hello.js`, `hello.py` and `hello.java` are byte-identical to their committed blobs; `server.js` is absent from the tree, every commit and every object; no manifest, lockfile, test suite, CI configuration or documentation tooling was added. |
| Validation gate and structural sweep | 1.0 | The per-change syntax and compile command and the whole-package gate with its fifteen-line ceiling both exit 0; thirty structural, exclusion and boundary assertions pass; the working tree is clean afterwards. |
| **Total** | **7.0** | |

## 2.2 Remaining Work Detail

| Category | Hours | Priority |
| --- | --- | --- |
| Authorised source change so the specified Java command compiles — rename `hello.java` to `Hello.java` or drop `public`, then confirm the compiled launch and re-run the three documented commands (AAP §0.4.2) | 1.0 | High |
| Restore `README.md:11` and `:13` to the specified wording, keep thirteen lines, re-run the structural gate and the three commands, and commit (AAP §0.4.2, §0.7) | 1.0 | High |
| **Total** | **2.0** | |

The one-line JSDoc summary carries no hours: it cannot be closed against this repository without creating a file the specification forbids.

## 2.3 Hours Calculation and Confidence

Section 2.1 (7.0 hours) plus Section 2.2 (2.0 hours) equals the 9.0 total hours reported in Section 1.2, and 7.0 ÷ 9.0 = 77.78%, reported as 78%.

| Estimate | Confidence | Basis |
| --- | --- | --- |
| Completed work, 7.0 hours | High | The deliverable is fully inspectable: one thirteen-line file, four commits of history, and every documented command re-executed against the delivered tree. |
| Remaining work, 2.0 hours | Medium | Depends on the shape of the authorised change: removing the `public` modifier is smaller than a rename plus updates to any build or CI file added later, and a rename may touch contributor instructions outside this repository. |
| Effort not counted | High | Adding CI, tests or documentation tooling is excluded by the specification (AAP §0.6, §0.8, §0.9), so those recommendations in Sections 1.6 and 8 carry no hours and do not enter the completion percentage. |

# 3. Test Results

Every count below was produced by running the check against the tree at commit `a22b77e`. The repository ships no test suite, no coverage tool, no linter and no CI — by specification (AAP §0.6, §0.8, §0.9) — so the executable surface is the three documented commands, their syntax and compile checks, the release gate, and the structural and boundary assertions a reader can rerun by hand.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
| --- | --- | --- | --- | --- | --- | --- |
| Documented run commands | POSIX shell, `diff` against a reference byte string | 3 | 3 | 0 | Not measured — no coverage tooling in the repository | Each documented command prints `Hello, World!` byte-exactly from the repository root with exit 0 and empty stderr |
| Syntax and compile checks | `node --check`, `python3 -m py_compile`, `java hello.java` | 3 | 3 | 0 | Not measured — no coverage tooling | All three programs parse or compile cleanly and emit no warnings |
| Release gate (whole package) | POSIX shell | 4 | 4 | 0 | Not measured — no coverage tooling | The tree passes its three compile checks plus the fifteen-line ceiling on `README.md` |
| Front-page structure and content assertions | POSIX shell assertions over `README.md` | 21 | 21 | 0 | Not measured — no coverage tooling | Thirteen lines, ASCII and LF-only, one heading, three indented command lines, six excluded sections absent, no placeholder or process narration, JDK floor stated, `javac` not named |
| Boundary and absence assertions | `git` plus `find` | 9 | 9 | 0 | Not measured — no coverage tooling | Exactly four tracked paths, clean tree, no build artefact, no manifest, no documentation tooling, no test suite, and `server.js` absent from disk and from every commit |
| Clean-start, determinism and environment robustness | POSIX shell | 12 | 12 | 0 | Not measured — no coverage tooling | The commands work from a pristine `git archive` copy, produce one distinct output over five runs, and succeed under an emptied environment; off-root relative invocation fails loudly |
| Repeat and concurrency stability | POSIX shell | 29 | 29 | 0 | Not measured — no coverage tooling | Twenty sequential Java runs and three concurrent rounds of all three programs leave no class file or cache directory behind |
| **Total** | | **81** | **81** | **0** | | |

## Not Covered

- **A JDK older than 11, and Python 2.** The stated floors are verified only against the installed toolchain (OpenJDK 21.0.13.1, Python 3.13.18). No below-floor runtime exists on this host, so a reader on JDK 8–10 who follows `java hello.java` will hit a failure that no check here exercises.
- **The compiled Java path inside the repository.** `javac hello.java` fails on this layout, and the only compile path verified is a renamed copy built outside the tree. A human should confirm the compiled form inside the repository if the rename is authorised.
- **Any browser, HTTP or UI surface.** The repository starts no process, binds no port and ships no client bundle, so there is no page, screen or endpoint to drive. No browser validation applies to this delivery.
- **A documentation-accuracy regression guard.** No automated check executes the documented commands, so a future edit to any program or to the command block would not be caught by anything in the repository. A human should add such a job before the front page is treated as a contract.
- **Markdown rendering as a reader sees it.** Structure was verified with line-oriented assertions and a CommonMark parse of the file; visual rendering in a browser or forge preview was not exercised.

# 4. Runtime Validation & UI Verification

- ✅ JavaScript program — `node hello.js` prints `Hello, World!`, exit 0, stderr empty, byte-identical to a reference string.
- ✅ Python program — `python3 hello.py` prints `Hello, World!`, exit 0, stderr empty, byte-identical to a reference string.
- ✅ Java program — `java hello.java` prints `Hello, World!`, exit 0, stderr empty, and leaves no class file or cache directory behind.
- ✅ Clean-start boot — from a pristine `git archive` copy of the commit, all three documented commands print the greeting at exit 0 with zero artefacts.
- ✅ Emptied environment — all three commands succeed with only `PATH` set, so nothing depends on hidden environment state.
- ✅ Repeat and concurrency — twenty sequential Java runs and three concurrent rounds of all three programs produce nine identical greetings and no residue.
- ✅ Off-root invocation — the relative forms fail loudly (`node` exit 1, `python3` exit 2) while absolute paths succeed, so the "from the repository root" wording is load-bearing and correct.
- ✅ Release gate — the per-change command and the whole-package gate both exit 0, and the working tree is clean afterwards.
- ⚠ Compiled Java path — in-place `javac hello.java` fails with `class Hello is public, should be declared in a file named Hello.java`; the front page documents the source launcher instead, and the compiled form was not exercised against the delivered tree.

Never exercised at runtime: any browser, UI, HTTP endpoint or integration surface. The repository starts no process, binds no port, serves no page and ships no client bundle, so there is no startup handshake, screen, form, console message or network call to observe, and no accessibility or responsive check applies. Every statement the front page makes about running the programs was verified by execution; everything else it contains is static prose.

# 5. Compliance & Quality Review

## 5.1 Compliance Matrix

| # | Deliverable | Benchmark | Status | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Front page created at the repository root as a new file | Completeness | ✅ PASS — 100% | `README.md` tracked at the root, added in commit `8737de8` |
| 2 | Title and one-sentence description naming all three programs | Completeness | ✅ PASS — 100% | `README.md:1,3`; the three names match the tracked program set exactly, in both directions |
| 3 | No-install statement grounded in the tracked paths | Documentation accuracy | ✅ PASS — 100% | `README.md:5`; 34 manifest and lockfile probes, none present, nothing fetched |
| 4 | Three run commands, one per program, in an indented block | Documentation accuracy | ✅ PASS — 100% | `README.md:7,9-11`; each command executed with byte-exact output and exit 0 |
| 5 | Runtime precondition naming only tools the commands invoke, with a version floor | Documentation accuracy | ✅ PASS — 100% | `README.md:13`; `javac` not named; installed JDK 21 satisfies the stated floor |
| 6 | Fifteen-line ceiling and none of the six excluded sections | Specification conformance | ✅ PASS — 100% | 13 lines; six case-insensitive section greps all zero; one heading only |
| 7 | No link, badge, diagram, asset, fence or placeholder | Specification conformance | ✅ PASS — 100% | Zero matches for each construct; no image, table of contents or external reference |
| 8 | Content byte-identical to the specified text | Specification conformance | ⚠ PARTIAL — 85% | Eleven of thirteen lines byte-identical; `README.md:11,13` differ as documented in 5.2 |
| 9 | One-line JSDoc summary above the request handler | Request coverage | ❌ NOT DELIVERED — 0% | No `server.js` on disk, in `git ls-files`, in any commit or in any object; no substitute comment anywhere |
| 10 | Scope boundary: no extra file, dependency, lockfile, test suite or tooling | Scope discipline | ✅ PASS — 100% | One added path across the whole change set; four tracked files; no manifest, lockfile, CI or documentation tooling |
| 11 | Pre-existing programs untouched | Regression safety | ✅ PASS — 100% | `hello.js`, `hello.py` and `hello.java` blobs identical at baseline `0664094` and at HEAD |
| 12 | Release gate passes and leaves a clean tree | Operational readiness | ✅ PASS — 100% | Per-change command and whole-package gate both exit 0; `git status --porcelain` empty |

## 5.2 AAP & Rule Divergences and Gaps

No user rules were supplied for this work, so no rule departure exists. Two departures from the specification are recorded below, each with the evidence a reader can open.

| What the AAP/Rule Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
| --- | --- | --- | --- | --- |
| AAP §0.4.2 and §0.7: `README.md`'s complete content byte for byte, including `    javac hello.java && java Hello` on line 11 and "a JDK providing `javac` and `java`" on line 13. | Line 11 reads `    java hello.java`; line 13 reads "The Java program needs a JDK 11 or later providing `java`; the other two need only Node.js or Python 3." (`README.md:11,13`). The other eleven lines are byte-identical to the specified text (433 bytes delivered against 448 specified). | The specified command cannot run on this layout: `javac hello.java` exits 1 with `class Hello is public, should be declared in a file named Hello.java`, and §0.8 forbids the only source-side remedy, so the specification's literal text and its own requirement that each program have a run command that runs could not both hold. The runnable form was kept. | Two of thirteen lines differ from the specified wording; a strict exact-content acceptance check flags exactly those two lines. The page itself is accurate and all three documented commands run. | Either accept the delivered wording, or authorise the source change (1.0 hour) and restore and re-verify the specified lines (1.0 hour), which is the 2.0 hours carried in Section 2.2. |
| The request asked for a one-line JSDoc summary above the request handler in `server.js`, with no `@param`, no `@returns` and no usage example. | Nothing: no comment exists in any tracked file, and no substitute comment was placed elsewhere. | No `server.js` exists in the repository — it is not tracked, not on disk, appears in no commit and in no object — and the specification forbids creating it or imitating it in another file, so there was no handler to describe. | The handler-documentation half of the request is unmet; the repository's documentation covers the three programs only, and nothing in the codebase is misdescribed as a result. | None against this repository. If a request handler is introduced later, add the single summary line above it at that time. |

The two-line wording departure is the one item that blocks acceptance at exact content. The specified Java instruction is not merely suboptimal — it fails. `javac hello.java` aborts with `class Hello is public, should be declared in a file named Hello.java` because `hello.java:1` declares a public class in a lowercase-named file, emits no class file, and the chained `java Hello` never runs. The only ways to make the specified text runnable are to rename the file to `Hello.java` or drop the `public` modifier, and both change a program the specification placed out of scope. Anyone who requires the literal text must authorise that source change first; anyone who accepts the delivered form should record the acceptance, because a byte-equality gate will otherwise flag `README.md:11` and `:13` indefinitely.

The undelivered JSDoc summary needs a decision, not work. The repository contains three self-contained greeting programs and no request handler of any kind: `git log --all -- '*server.js*'` returns nothing and a scan of every object on every branch finds no such path. Writing the comment would therefore mean inventing the file it describes, which the specification explicitly forbids. The honest position is that this half of the request cannot be satisfied against this repository and should be closed as such; it becomes work only if a request handler is added, at which point the comment is a one-line change above it.

# 6. Risk Assessment

| Risk | Category | Severity | Probability | Mitigation | Status |
| --- | --- | --- | --- | --- | --- |
| Any future build file, CI step or contributor instruction that calls `javac` on `hello.java` fails: a public class sits in a lowercase-named file, so the compiler refuses it. | Technical | Medium | High | Keep the source-launcher command as the documented in-place path, as `README.md:11` does, or authorise renaming the file to `Hello.java`. | Open — accepted, outside this delivery's scope |
| Two of thirteen front-page lines differ from the specified wording, so an exact-content acceptance gate flags them on every run. | Technical | Low | High | Accept the delivered wording in writing, or perform the 2 hours in Section 2.2. | Open |
| A future edit to any program or to the command block can break the front page silently: nothing in the repository executes the documented commands. | Operational | Medium | Medium | Add a CI job that runs the three documented commands and compares their stdout. | Open — no gate exists, by specification |
| The Java instruction relies on the JDK 11-or-later single-file source launcher, so a reader on JDK 8–10 gets an error the repository cannot prevent. | Operational | Low | Low | `README.md:13` states the floor; a below-floor runtime was not available to exercise. | Accepted |
| The only coupling between the front page and the code is the three documented commands, so renaming or moving any `hello.*` file would invalidate the page with no automated signal. | Integration | Low | Low | Keep the file names stable, or add the CI job above. | Open — accepted |
| No dependency manifest exists, so there is no third-party supply-chain or advisory surface; residual exposure is limited to details a future editor might add to the prose. | Security | Low | Low | Keep the file free of credentials, internal paths and hostnames, as it is today. | Closed — no exposure today |

# 7. Visual Project Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Hours Breakdown
    "Completed Work (7h)" : 7
    "Remaining Work (2h)" : 2
```

Remaining hours equal the Section 2.2 total of 2.0, and completed hours equal the Section 2.1 total of 7.0; together they are the 9.0 total hours in Section 1.2.

Completed work by capability, the same 7.0 hours split as in Section 2.1:

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#B23AF2', 'pie3': '#A8FDD9', 'pie4': '#5B39F3', 'pie5': '#B23AF2', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Completed Work by Capability
    "Front page authorship (1.5h)" : 1.5
    "Runnable Java instruction (1.5h)" : 1.5
    "Command verification (2h)" : 2
    "Boundary verification (1h)" : 1
    "Validation gate (1h)" : 1
```

Remaining work by priority — every hour of it is High priority, because both tasks must land together to make the specified Java command runnable and restore the specified wording:

| Priority | Hours | Share of remaining |
| --- | --- | --- |
| High | 2.0 | 100% |
| Medium | 0.0 | 0% |
| Low | 0.0 | 0% |
| **Total** | **2.0** | **100%** |

# 8. Summary & Recommendations

The repository now carries a front page it did not have: `README.md`, thirteen lines at the root that say what the three "Hello, World!" programs are, that there is nothing to install, how to run each one, and what each requires. Every claim in it was checked against the code rather than written from assumption — the program inventory matches the tracked files in both directions, the no-install sentence rests on the absence of any manifest or lockfile across 34 probes, and each of the three documented commands was executed from the repository root, from a pristine `git archive` copy and under an emptied environment, printing `Hello, World!` byte-exactly at exit 0 with nothing left behind. Completion is 78%: 7.0 of the 9.0 hours this work is scoped at.

What remains is small, specific and decision-shaped. Two of the thirteen lines carry the runnable Java command and the JDK 11-or-later floor instead of the specified `javac hello.java && java Hello` and its `javac`-and-`java` precondition, because that command cannot compile on this layout — a public class in a lowercase-named file — and correcting the source was outside the scope of this work. The other half of the original request, a one-line summary above a request handler, has no target: the repository contains no such handler on any branch, in any commit or in any object, and inventing one was explicitly excluded.

The critical path to closing the gap is three steps. First, decide the Java instruction: accept `java hello.java` as the documented command, or authorise renaming `hello.java` to `Hello.java` (or dropping `public`). Second, if the rename is authorised, spend the 2 hours in Section 2.2 restoring the two specified lines and re-running the gate. Third, add a CI job that executes the three documented commands and compares their stdout — the repository has no automated check of any kind, so today only a human running the commands would notice a regression in them.

| Success metric | Observed |
| --- | --- |
| Documented commands that run from the repository root | 3 of 3 |
| Front-page structure and content assertions passed | 21 of 21 |
| Boundary and absence assertions passed | 9 of 9 |
| Release-gate checks passed | 4 of 4 |
| Tracked paths in the repository | 4 |
| Paths changed by this work | 1 (`README.md`) |
| AAP-scoped completion | 78% (7.0 of 9.0 hours) |

Production readiness: the front page is ready to ship as it stands — it is accurate, it renders as clean Markdown, it carries no placeholder, secret, internal path or scope creep, and every command it documents runs. It is not byte-identical to the specified text at two lines, and that is the one acceptance question a human must answer before sign-off; everything else in the delivery is verified and complete.

# 9. Development Guide

## System Prerequisites

- A POSIX shell (bash is assumed) and `git`.
- Node.js 22.x or later for `hello.js`. Verified here on v22.23.5.
- Python 3 for `hello.py`; standard library only, no virtual environment and no packages. Verified here on Python 3.13.18.
- A JDK 11 or later for `hello.java`, because the documented command uses the single-file source launcher. Verified here on OpenJDK 21.0.13.1.
- No database, cache, message queue, container runtime or cloud credential. The repository binds no port and starts no service.

```bash
node --version
python3 --version
java -version
javac --version
```

Expected: a version line for each. If `java -version` reports a major version below 11, the Java command in this guide will not work and you need a JDK 11+ (`javac` is only needed for the compiled path described under Troubleshooting).

## Environment Setup

There is nothing to configure. The repository ships no manifest, no lockfile and no environment file, and none of the three programs reads an environment variable.

```bash
git clone <repository-url>
cd <repository>
git ls-files
```

Expected: exactly four tracked paths — `README.md`, `hello.java`, `hello.js`, `hello.py`.

## Dependency Installation

None. No `npm install`, `pip install`, `mvn` or `gradle` step exists, and nothing is fetched at build or run time. Any command in this guide that would download a package indicates you are in the wrong directory or the wrong repository.

## Application Startup

There is no server and no startup sequence. Each program is a single file you run directly from the repository root; the root-relative file names are what make the commands work.

```bash
node hello.js
```

```bash
python3 hello.py
```

```bash
java hello.java
```

Expected output for each: `Hello, World!` followed by a newline, exit status 0, nothing on stderr. The Java command compiles the source in memory and leaves no `.class` file behind.

## Verification Steps

Run the per-change checks, which parse or compile each program without leaving permanent artefacts:

```bash
node --check hello.js
python3 -m py_compile hello.py
java hello.java
rm -rf __pycache__
```

Then run the whole-package gate, which adds the front page's fifteen-line ceiling:

```bash
node --check hello.js && python3 -m py_compile hello.py && java hello.java && test "$(wc -l < README.md)" -lt 15 && rm -rf __pycache__
```

Both exit 0 with no output other than the greeting. Confirm the tree is clean afterwards:

```bash
git status --porcelain
```

Expected: no output. If `__pycache__/` or a `.class` file appears, remove it before committing.

## Example Usage

Run a freshly checked-out copy to prove nothing depends on local state:

```bash
tmpdir=$(mktemp -d)
git archive HEAD | tar -x -C "$tmpdir"
( cd "$tmpdir" && node hello.js && python3 hello.py && java hello.java )
rm -rf "$tmpdir"
```

Expected: three `Hello, World!` lines. Verify the documented byte sequence exactly:

```bash
java hello.java | diff - <(printf 'Hello, World!\n') && echo BYTES_OK
```

Expected: `BYTES_OK`.

## Troubleshooting

**`javac hello.java` fails with `class Hello is public, should be declared in a file named Hello.java`.** This is expected on this repository: `hello.java:1` declares `public class Hello` inside a lowercase-named file, and the compiler requires the file name to match the public class name. Use `java hello.java`, which is what the front page documents. If you need a compiled class, work outside the tree — this sequence prints `Hello, World!` and leaves the repository untouched:

```bash
tmpdir=$(mktemp -d)
cp hello.java "$tmpdir/Hello.java"
( cd "$tmpdir" && javac Hello.java && java Hello )
rm -rf "$tmpdir"
```

**`Error: Cannot find module '/path/to/hello.js'` or `can't open file 'hello.py': [Errno 2] No such file or directory`.** You are not in the repository root. The documented commands use relative file names; `cd` to the root, or pass absolute paths.

**Java exits with an error instead of printing the greeting.** Your JDK may be older than 11, which lacks the single-file source launcher. Install a JDK 11 or later, or compile a renamed copy as shown above.

**`test: : integer expected` from the gate, alongside `README.md: No such file or directory`.** `README.md` is missing, so `wc -l` produced nothing to compare. Restore the file from version control and re-run the gate.

**An untracked `__pycache__/` directory appears.** `python3 -m py_compile` wrote it; the gate removes it, and `rm -rf __pycache__` clears it if you interrupted the gate.

# 10. Appendices

## A. Command Reference

| Command | Purpose | Verified outcome |
| --- | --- | --- |
| `git ls-files` | List the tracked paths (four expected) | Four paths |
| `node hello.js` | Run the JavaScript program | `Hello, World!`, exit 0 |
| `python3 hello.py` | Run the Python program | `Hello, World!`, exit 0 |
| `java hello.java` | Run the Java program in place via the source launcher | `Hello, World!`, exit 0, no class file |
| `node --check hello.js` | Parse-check the JavaScript file | Exit 0, no output |
| `python3 -m py_compile hello.py` | Byte-compile the Python file | Exit 0, writes `__pycache__/` |
| `rm -rf __pycache__` | Remove the Python byte-code directory | Tree clean |
| `javac hello.java` | Compile the Java source in place | Fails — public class in a lowercase-named file |
| `javac Hello.java && java Hello` | Compile and launch a renamed copy outside the tree | `Hello, World!`, exit 0 |
| `wc -l README.md` | Count front-page lines (must stay under 15) | 13 |
| `git status --porcelain` | Confirm the working tree is clean | No output |
| `git archive HEAD \| tar -x -C <dir>` | Produce a pristine copy for a clean-start check | Four files, all commands run |

## B. Port Reference

None. The repository binds no port, starts no process and exposes no network endpoint, so there is nothing to allocate, forward or firewall.

## C. Key File Locations

| Path | Role |
| --- | --- |
| `README.md` | Repository front page; the only path this work changed (13 lines, 433 bytes) |
| `hello.js` | JavaScript program; one `console.log` statement |
| `hello.py` | Python program; one `print` statement |
| `hello.java` | Java program; `public class Hello` in the unnamed package with a `main` method |

## D. Technology Versions

| Technology | Version used for verification | Role |
| --- | --- | --- |
| Node.js | v22.23.5 | Runs `hello.js`; provides `node --check` |
| Python | 3.13.18 | Runs `hello.py`; provides `python3 -m py_compile` |
| OpenJDK (runtime) | 21.0.13.1 | Runs `hello.java` through the single-file source launcher (JDK 11+ required) |
| javac | 21.0.13.1 | Compiles renamed copies outside the tree |
| git | Installed on the host | History, tracked paths, clean-start copies |

## E. Environment Variable Reference

None. No program, check or gate in this repository reads an environment variable; only `PATH` matters, because it must resolve `node`, `python3` and `java`.

## F. Developer Tools Guide

| Need | Tool | Present in the repository |
| --- | --- | --- |
| Run the programs | `node`, `python3`, `java` | No wrapper; each program is run directly |
| Syntax and compile checks | `node --check`, `python3 -m py_compile`, `java` | No build file; the checks are the ones in Section 9 |
| Release gate | POSIX shell one-liner plus `wc` | No script committed; run the one-liner from Section 9 |
| Test suite | None | Absent by specification — no runner, no test directory |
| Linter or formatter | None | Absent by specification — no config for any language |
| CI pipeline | None | Absent by specification — no workflow, pipeline or job definition |
| Documentation generator | None | Absent by specification — the README is the only document |

## G. Glossary

| Term | Meaning |
| --- | --- |
| Front page | `README.md` at the repository root — what a visitor reads first |
| Single-file source launcher | The JDK 11+ feature that runs a `.java` file directly as `java hello.java`, compiling in memory |
| Bare class name | Launching a class without a package qualifier, as `java Hello` does for the unnamed package |
| Unnamed package | The default package a Java source file falls into when it declares no `package` statement |
| Release gate | The three syntax and compile checks plus the fifteen-line ceiling on `README.md` |
| AAP-scoped completion | Hours completed divided by total hours for the work the specification defines, expressed as a percentage |
