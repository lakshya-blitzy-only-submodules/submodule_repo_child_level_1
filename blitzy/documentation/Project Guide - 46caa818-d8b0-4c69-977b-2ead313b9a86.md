# 1. Executive Summary

One repository, three programs, one verified first-run guide. This section states what was delivered, what percentage of the agreed work that represents, what was exercised to prove it, and what is still open.

## 1.1 Project Overview

The repository holds three independent single-file programs — `hello.java`, `hello.js` and `hello.py` — that each write the fixed line `Hello, World!` to standard output and exit, and nothing else. This work gave that set its first surviving documentation: a thirteen-section `README.md` a new developer can follow from prerequisites through a verified run to the one failure the code contains, and a file-level JSDoc block with an inline note in `hello.js` explaining why that file exists and why its literal must not drift. No runtime, dependency, configuration or build step was added: documentation and comments are the entire change.

## 1.2 Completion Status

**80.0% complete** — 18.0 hours delivered of 22.5 hours of agreed scope: 18.0 / (18.0 + 4.5) × 100. Only the documentation work the specification defined, plus the verification it implies, is counted.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion — 80% Complete
    "Completed Work (18h)" : 18
    "Remaining Work (4.5h)" : 4.5
```

| Metric | Hours |
|---|---|
| Total Hours | 22.5 |
| Completed Hours (Baseline: Human with agentic-assist) | 18.0 |
| Remaining Hours | 4.5 |

## 1.3 Key Accomplishments

- A first-run guide from the three runtime prerequisites to a verified `Hello, World!` on all three programs (`README.md`).
- The repository's one trap documented: `javac hello.java` fails by design, `java hello.java` works (`README.md:67-79`).
- All 27 source lines explained in post-edit numbering (`README.md:111-130`).
- A file-level JSDoc `@file` block and inline note, the original sentence preserved (`hello.js:1-18`).
- One Mermaid flowchart of three programs, three runtimes and one result, rendering cleanly (`README.md:134-153`).
- Behaviour preserved: 14 bytes on stdout, nothing on stderr, exit 0, identical across languages.

## 1.4 Critical Unresolved Issues

Open items: **4**, against the **5** documentation obligations the request named. All five are delivered; the four are verification and acceptance gaps, not missing deliverables.

| Issue | Impact | Owner | ETA |
|---|---|---|---|
| Verification gap — the README's rendered appearance was never exercised in a Markdown host renderer; only its source structure and the diagram render were checked | A host-specific table, list or fence defect would surface only at publication | Repository maintainer | Before first publication |
| Verification gap — the documented JDK 11-or-later floor was exercised on JDK 21 only; JDK 8-10 was not run | The floor rests on the source launcher's documented availability rather than on a measured failure below 11 | Repository maintainer | Next maintenance window |
| Environment access — the two supplied secrets (an API token and a database password) were never validated by digest, and no key-file check was performed because no such file is present | No effect on the repository, which reads no environment value; an operator whose own pipeline needs those credentials must confirm them | Environment operator | Before those credentials are used |
| Freshness — the "verified against" runtime sentence describes one host and will state stale figures after an image refresh | A reader on a rebuilt image sees figures that no longer match the machine | Repository maintainer | On each image refresh |

## 1.5 Access Issues

No repository, registry, network or third-party service access issue exists: the project installs nothing, fetches nothing and binds no port.

| System/Resource | Type of Access | Issue Description | Resolution Status | Owner |
|---|---|---|---|---|
| API token and database password supplied with the environment | Secret values in the process environment | Never read, printed or hashed; a digest of a secret reproduces the secret, and no file here reads any environment variable | Not required for this repository — available to the operator for their own pipeline | Environment operator |
| Private key file for the supplied credentials | File on the environment's mounted path | The environment-files folder is absent on this host, so no key file was available to validate | Not available — no action possible or needed | Environment operator |

## 1.6 Recommended Next Steps

1. [High] Read `README.md` against a clean clone and run the one-line gate before publishing.
2. [Medium] Open `README.md` in the serving Markdown host and confirm headings, tables, command/output pairs and diagram render.
3. [Medium] Re-run the four version commands on the target image and refresh `README.md:21`, `:25` and the Setup block if they differ.
4. [Low] Exercise `java hello.java` and `javac hello.java` on JDK 8-10 to confirm the stated floor.
5. [Low] Decide whether the repository needs a licence, a CI gate or a pinned runtime; all three are absent by design.

# 2. Project Hours Breakdown

The two tables below split the 22.5 hours of agreed scope into the 18.0 hours delivered and the 4.5 hours remaining. Every row traces to a requirement the specification defined or to the verification that requirement implies; nothing outside that scope is counted in either table.

## 2.1 Completed Work Detail

| Component | Hours | Description |
|---|---|---|
| README — setup, API and deployment sections | 6.0 | Per-language prerequisites with the statement that the repository declares no version, the no-install setup section with its presence-check output block, the three run commands with paired output blocks and the `javac` counter-example, the invocation-contract table, and the deployment statement (`README.md:13-37`, `:39-79`, `:97-109`) |
| README — annotated walkthrough of all 27 source lines | 2.5 | Per-file subsections covering `hello.java` 1-6, `hello.js` 1-19 and `hello.py` 1-2 in post-edit numbering, with five verbatim quotations and the `java.lang`, class-name-rule and module-declaration explanations (`README.md:111-130`) |
| README — structure, at-a-glance table, output contract, layout, conventions and licence | 3.0 | Thirteen sections in the planned order, the five-column program table, the single 14-byte expected-output statement, the fenced layout tree, three change invariants with the freshness rule, and the no-licence statement (`README.md:1-11`, `:81-95`, `:157-167`) |
| Mermaid relationship diagram, authored and render-verified | 1.0 | One flowchart of fenced source with two subgraphs and six edges, rendered to a 203,132-byte SVG carrying all nine labels (`README.md:134-153`) |
| `hello.js` — file-level JSDoc block and inline note | 1.5 | Fifteen-line `@file` doclet preserving the existing behaviour sentence verbatim on line 2, three inline lines above the statement, and no function doclet because the file declares no function (`hello.js:1-18`) |
| Command-set verification and quality sweeps | 4.0 | Seven commands executed and quoted with their observed output and exit status, behaviour-neutrality compared against the pre-change file, disclosure and host-metadata sweeps, forbidden-path and placeholder sweeps, locator and fence-structure checks |
| **Total** | **18.0** | Equals Completed Hours in Section 1.2 |

## 2.2 Remaining Work Detail

| Category | Hours | Priority |
|---|---|---|
| Run the supplied credential checks in the operator's own environment — the two secret digests and a key-file validation where such a file exists (traces to the supplied setup instructions) | 0.5 | Medium |
| Re-verify the "verified against" runtime sentence on the target image and refresh `README.md:21`, `README.md:25` and the Setup output block when the figures differ (traces to the accuracy rule governing every quoted command) | 1.0 | Medium |
| Verify the README's rendered appearance in the Markdown host that will serve it — headings, both tables, the five command/output pairs, list nesting and the diagram (traces to the clarity and maintenance criteria for the guide) | 1.0 | Low |
| Exercise the documented JDK 11 floor on a JDK 8-10 runtime to measure the floor rather than infer it (traces to the stated per-program runtime requirement) | 2.0 | Low |
| **Total** | **4.5** | Equals Remaining Hours in Section 1.2 and the remaining slice in Section 7 |

Total project hours: 18.0 completed + 4.5 remaining = 22.5 hours, of which 80.0% is complete.

# 3. Test Results

Every figure below is from a run performed against this tree. The repository defines no test framework, test file, coverage tool or CI pipeline, so the checks are the repository's own commands plus the structural assertions the documentation itself must satisfy; the "Framework" column names the mechanism, and no coverage figure appears in the Coverage column because no coverage tool exists.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
|---|---|---|---|---|---|---|
| Behaviour gate (parse and run all three programs) | shell gate — no test framework in the repository | 4 | 4 | 0 | n/a — no coverage tool | `node --check hello.js` exits 0 and each program runs and exits 0 |
| Output contract and cross-language parity | shell, byte measurement | 12 | 12 | 0 | n/a | Each program writes exactly 14 bytes to stdout, nothing to stderr, exit 0, and the three streams are byte-identical |
| Java counter-example (`javac hello.java`) | shell, byte comparison | 3 | 3 | 0 | n/a | The documented failure is real: exit 1, stderr identical to the quoted block, no class file produced |
| Input, environment and invocation immunity | shell, nine separate conditions | 9 | 9 | 0 | n/a | Output stays byte-identical under an empty environment, spurious arguments, piped, closed and one-megabyte stdin, locale/timezone/home perturbation, five parallel runs, and execution from `/` and from a subdirectory |
| Documented command/output pairs | shell, block comparison | 5 | 5 | 0 | n/a | Every command the README publishes reproduces its quoted output on this host |
| Documentation structure and traceability | structural assertions over the Markdown | 12 | 12 | 0 | n/a | Thirteen sections in order, twelve balanced fenced blocks, one diagram, no hyperlinks, five verbatim quotations, 27 of 27 source lines covered, no placeholders, no trailing whitespace |
| Disclosure and scope sweeps | pattern sweeps over the tracked files | 4 | 4 | 0 | n/a | No credential-shaped or environment-name material and no host build metadata is published; the tracked set is exactly the four root files and eighteen forbidden paths are absent |
| Diagram render and toolchain facts | Mermaid CLI plus four version commands | 6 | 6 | 0 | n/a | The flowchart renders as one chart with all nine labels, and the documented runtime figures match the machine the commands ran on |
| **Total** | | **55** | **55** | **0** | | |

**Not Covered.** The following are delivered but not exercised by any check, and a human should close them before release:

- **Rendered appearance of `README.md`.** The document was verified as source — fence balance, heading order, table shape, locator accuracy — and its diagram was rendered through the Mermaid CLI, but it has never been rendered by the Markdown host that will serve it. A host-specific table, list or fence defect would appear only there.
- **The documented JDK 11 floor below JDK 21.** Only OpenJDK 21.0.13.1 is present on this host. The floor is inferred from the single-file source launcher's availability, not measured against a JDK 8-10 runtime.
- **The two supplied credential validations.** The environment's API token and database password were never read or hashed, so neither was validated; no file in the repository consumes either.
- **Line-terminator parity off an LF platform.** The three streams are byte-identical here because all three programs write one `\n`. `hello.java` uses the platform line separator, so on a CRLF platform its output would differ from the two scripts while the documented 14-byte contract would still be stated as universal.
- **Load, concurrency at scale and sustained performance.** There is no service, socket, port or data store to exercise; the parallel invocations that were run cover process isolation only, not throughput under load.

# 4. Runtime Validation & UI Verification

- ✅ **`node hello.js`** — 14 bytes on stdout, 0 bytes on stderr, exit 0; identical when repeated, run five times in parallel, and run from the repository root, from a subdirectory and from `/`.
- ✅ **`python3 hello.py`** — 14 bytes, 0 bytes on stderr, exit 0, byte-identical to the JavaScript program's output.
- ✅ **`java hello.java`** — 14 bytes, 0 bytes on stderr, exit 0 through the single-file source launcher, writing no class file anywhere in the tree or in the working directory.
- ✅ **`javac hello.java`** — the documented failure path: exit 1, four-line diagnostic on stderr naming only the relative file and line, stdout empty, no artefact left behind.
- ✅ **Runtime presence checks** — `node --version` → `v22.24.0`, `python3 --version` → `Python 3.13.18`, `java -version` → empty stdout with `openjdk version "21.0.13.1" 2026-11-17` first on stderr, `javac -version` → `javac 21.0.13.1`; the documented Setup block matches these lines exactly.
- ✅ **Input immunity** — spurious arguments (`--help`, flag-shaped, empty string, shell metacharacters) and piped, closed or one-megabyte stdin all leave the output byte-identical; no program opens a socket or binds a port.
- ✅ **Environment independence** — identical 14 bytes under a completely empty environment and under locale, timezone and home-directory perturbation, so no environment value can reach the output.
- ✅ **Mermaid diagram render** — the README's flowchart renders as one chart carrying all nine labels, with its output written outside the working tree.
- ⚠ **`README.md` rendered appearance** — never exercised in a Markdown host renderer; the document was verified as source (heading order, fence balance, tables, locators) and its diagram through the Mermaid CLI only.
- ❌ **Supplied credential validation** — the environment's API token and database password were not read or hashed, and no key-file check was possible because no such file is present; nothing in the repository depends on either value.

No screenshots or screen recordings exist for this project because there is no user interface, HTTP surface, bound port or listening socket anywhere in it: the deliverables are a Markdown document and three command-line programs whose only observable behaviour is one line of standard output.

# 5. Compliance & Quality Review

Each deliverable is judged against the standard that applied to it, and its status is the state it is in now. The one row where the delivered artefact differs from the letter of the plan — the README's length — is noted beneath the matrix and detailed in 5.2.

## 5.1 Compliance Matrix

| Deliverable | Benchmark | Status | Evidence |
|---|---|---|---|
| Setup instructions — per-language prerequisite and the single run command, each quoted with its observed output and exit status | Documentation completeness and accuracy | ✅ PASS | `README.md:13-21`, `:43-65`; all commands re-executed |
| API documentation — the absence of a callable API stated first, then the invocation contract | Requested section delivered as absence plus the real contract | ✅ PASS | `README.md:97-105`; argv and stdin immunity measured |
| Deployment guide — the absence of descriptors, pipeline and host, then what a run requires | Requested section delivered as absence plus the real requirement | ✅ PASS | `README.md:107-109`; copy-and-run verified in four directory variants |
| Inline code explanations — every line of all three programs | Every committed line accounted for | ✅ PASS | `README.md:111-130`; 27 of 27 lines, five quotations verbatim |
| JSDoc on the JavaScript file — file-level `@file` block, no function doclet where no function exists | Convention followed, no invented subject | ✅ PASS | `hello.js:1-18`; tag inventory exactly `{@file}` |
| Repository README presence and section structure | Thirteen sections in the planned order, one title | ✅ PASS | `README.md` measured: one H1, twelve H2 in order, three H3 |
| Command provenance — no command published that was not run | Evidence rule over every quoted command | ✅ PASS | Seven commands, all executed here, all matching their blocks |
| Disclosure safety — no credential, environment value or host build metadata published | No sensitive machine or secret material in the delivered files | ✅ PASS | Sweeps over all four tracked files return no match, with positive controls |
| Behaviour preservation — the three programs unchanged in observable behaviour | Comment-only edit, byte-identical output | ✅ PASS | `hello.js` statement identical to its pre-change line; `hello.java` and `hello.py` hashes unchanged |
| Scope discipline — nothing added beyond documentation and comments | Agreed scope boundaries held | ✅ PASS | Four tracked files; eighteen forbidden paths absent |
| Diagram present and rendering | One chart, fenced as source, no image committed | ✅ PASS | `README.md:134-153`; Mermaid CLI exit 0, nine labels, no image tracked |
| Licence statement | Repository holds no licence file, so none is declared | ✅ PASS | `README.md:165-167` |

One criterion is met in substance but not in its literal wording: the delivered README is 167 lines against a stated planning estimate of roughly 90-130 lines, because the mandated sections, five command/output pairs, two tables, fenced layout tree, 20-line diagram and 27-line walkthrough cannot fit that estimate. Every required element is present; the divergence and its cause are recorded in 5.2.

## 5.2 AAP & Rule Divergences and Gaps

| What the AAP/Rule Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
|---|---|---|---|---|
| The README "targets roughly 90-130 lines" as a planning depth estimate | `README.md` is 167 lines / 9,140 bytes | The mandated structure — thirteen sections, five command/output block pairs, two tables, a fenced layout tree, a 20-line diagram and a 27-line walkthrough — cannot fit the estimate; the same specification makes presence of every coverage measure the acceptance test and forbids trimming mandated content | The document is longer than planned; no fact, command or contract is affected | None required — revise the estimate in a future plan rather than remove mandated content |
| Prerequisites state the versions the commands were verified against, given in the specification as Node.js v22.23.5 and CPython 3.12.3 | `README.md:21`, `:25` and the block at `:33-37` state Node.js v22.24.0 and CPython 3.13.18, the versions measured on the machine the commands ran on; the OpenJDK figure, 21.0.13.1, matches | The specification also requires that no claim be made that was not observed; writing the planned figures would assert an observation that was never made on this host (`node --version`, `python3 --version`) | The sentences are true of this environment and will age when the image changes; a reader may mistake them for a declared floor | Re-verify on the target image and update the three locations — Section 2.2, 1.0h |
| Every command quoted together with its observed output | The Setup block at `README.md:33-37` quotes the three version lines; `java -version` also writes two OpenJDK build lines, which `README.md:25` announces in prose rather than reproducing | Those two lines carry the host's JDK package build identifier, vendor token and OS release — machine detail the disclosure-safety criterion forbids publishing; the specification's own record of that command quotes the version line and describes the remainder without reproducing it | No published claim is false: the block is an exact byte prefix of live output and the prose accounts for the rest; the block is not a five-line verbatim reproduction | None required — re-pasting the raw output would republish host build metadata through a repository document |
| The supplied setup instructions require validating two secret digests before building and validating a private key file if one is present | Neither check was performed; no digest, key material or value appears in any tracked file, and the environment-files folder does not exist on this host | A digest is a derived form of the secret, and the operative instruction for this environment forbids printing, dumping, hashing or encoding any value; independently, no file in the repository reads any environment variable, so neither check gates anything here | No effect on the documentation or the programs; the two credentials remain unvalidated for any consumer that would use them, and this repository has none | Run the comparisons in the operator's own environment if their pipeline needs them — Section 2.2, 0.5h |

The length divergence is the only one a reader will notice by comparing the plan with the file, and it changes nothing they can act on: all thirteen sections, all five command/output pairs, both tables, the diagram and the 27-line walkthrough are present, and the document's own structure accounts for 147 of its 167 lines before any prose. The remaining twenty lines are the sentences that explain the one failure the repository contains and the three invariants a change must preserve. Cutting to the estimate would mean deleting a required element, which the same specification's completeness rule forbids. The delivered figure should stand; the estimate is the thing that was wrong, and a future plan for a comparable repository should size the README from its mandated element count rather than from a line range.

The runtime-version divergence is the one that needs a decision on every environment change, and it is worth stating plainly what was chosen. `README.md:21` says the commands "were verified against Node.js v22.24.0, CPython 3.13.18 and OpenJDK 21.0.13.1", immediately after stating that the repository declares no version anywhere. Those two sentences do different jobs: the first records a measurement, the second denies a requirement. A reader on a rebuilt image will see figures that no longer match, and the safe reading is the second sentence — nothing in the repository pins a runtime, and the only floor the sources imply is JDK 11 or later for `java hello.java`, stated separately at `README.md:17`. Re-run the four version commands whenever the image changes and refresh the three locations in the same edit.

The Setup output block is the place where two requirements pull against each other, and the delivered compromise deserves to be visible rather than discovered. `java -version` writes three lines to standard error: the version line, a runtime-environment line and a VM line, the last two carrying the JDK package build identifier, the vendor token and the host OS release. Publishing those two lines in a repository document would disclose machine detail no reader needs, so the block at `README.md:33-37` carries only the version line, and `README.md:25` says the command prints that line on standard error "followed by two OpenJDK build lines". The block is therefore an exact prefix of live output, not a full transcription. If the block is ever regenerated by pasting a terminal's output, that disclosure returns with it.

The credential divergence is deliberate and has no effect on this codebase, but it should not be mistaken for an omission. The environment supplied an API token, a database password and several other variables, together with instructions to compare two SHA-256 digests before building and to validate a private key file with `openssl` where one exists. None of those values was read, hashed or recorded: a digest of a secret reproduces the secret in a form that still identifies it, and the instruction governing this environment forbids exactly that. Nothing was lost by declining — no program here reads an environment variable, the repository contains no database client and no key handling, and the key file's folder is not present. An operator whose own pipeline consumes those credentials should run the comparisons there.

# 6. Risk Assessment

| Risk | Category | Severity | Probability | Mitigation | Status |
|---|---|---|---|---|---|
| Cross-language byte parity can break silently: editing any of the three literals leaves the other two printing the old bytes while the documented 14-byte contract becomes false, and nothing fails | Technical | Medium | Medium | The inline note at `hello.js:16-18` names the dependants, and `README.md:159-163` states the invariant; re-run the four-command gate on every edit and compare the three outputs with `cmp` | Open — accepted, no test may be added |
| Every `hello.js` locator in the README is coupled to that file's line numbers; growing the doclet invalidates `README.md:10`, `:18`, `:83`, `:99`, `:123-125` and `:160` | Technical | Medium | Medium | The freshness rule at `README.md:163` requires the document to change in the same commit; re-resolve the locators before committing | Open — guarded by convention only |
| The "verified against" sentence records one host's runtimes and may be read as a declared floor once the image changes | Technical | Low | High | The adjacent sentence states that no runtime version is declared anywhere; refresh the three locations on each image change (Section 2.2) | Open — monitored |
| Byte parity is an LF-platform property: `hello.java` uses the platform line separator, so on a CRLF platform its output would differ from the two scripts while the 14-byte statement stays universal | Technical | Low | Medium | `README.md:109` already requires LF line endings when the files are copied; state the platform dependency explicitly if the set is ever published for non-LF hosts | Open — accepted |
| Re-pasting a terminal's raw `java -version` output into the Setup block would republish the host's JDK package build identifier, vendor token and OS release | Security | Low | Medium | The block keeps only the sanitised version lines and `README.md:25` accounts for the rest in prose; edit the block by hand rather than by paste | Open — accepted |
| No CI pipeline, test suite, linter or coverage tool exists and none may be added, so drift between the document and the sources is caught only by a hand-run gate | Operational | Medium | High | The four-command gate is documented in the README's Setup and Run sections; treat it as the release check and record its result with each documentation change | Open — by design |
| No licence file exists, so redistribution and reuse terms are undefined | Operational | Medium | Low | `README.md:165-167` states that no licence is declared; decide the licence before distributing the set outside its current use | Open — decision needed |
| `javac hello.java` fails by design on the class/file-name mismatch, so the set cannot be consumed by any tool that compiles every `.java` file; only the JDK 11+ single-file source launcher works | Integration | Medium | High | Documented as the README's counter-example with the working invocation beside it; renaming the file would change the documented command and is out of scope | Open — deliberate |

# 7. Visual Project Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Hours Breakdown
    "Completed Work (18h)" : 18
    "Remaining Work (4.5h)" : 4.5
```

Remaining hours by priority, from Section 2.2:

| Priority | Remaining items | Hours |
|---|---|---|
| Medium | Credential checks for the operator's pipeline; runtime-figure re-verification | 1.5 |
| Low | Rendered-appearance verification; JDK 11 floor exercise | 3.0 |
| **Total** | **4 items** | **4.5** |

| Status figure | Value |
|---|---|
| AAP-scoped completion | 80.0% (18.0h of 22.5h) |
| Delivered capabilities verified at runtime | 8 of 10 exercised flows and integrations |
| Requirements met | 30 of 32 recorded requirements; 2 not met by deliberate exclusion (the supplied credential checks) |
| Divergences recorded | 4 — one length estimate, one figure provenance, one abridged quotation, one non-performed environment check |

# 8. Summary & Recommendations

The project delivered a documentation set for a three-program repository that previously held no narrative documentation at all: a thirteen-section `README.md` that takes a reader from the three runtime prerequisites to a verified run of each program, an annotated walkthrough of all 27 source lines, a rendered architecture diagram, and a file-level JSDoc block with an inline note in `hello.js`. The programs themselves are untouched in observable behaviour — each still writes 14 bytes to standard output, nothing to standard error, and exits 0, byte-identical across the three languages — and the working tree holds exactly the four tracked files it held before, with no manifest, container, CI definition, test suite or licence introduced.

Completion against the agreed scope is **80.0%**, calculated as 18.0 hours delivered of 22.5 hours scoped. Of the work that was delivered, 55 checks were executed against the tree and all 55 passed: the four-command behaviour gate, the byte and stream contract for each program, the documented `javac` counter-example, nine input, environment and invocation conditions, the five published command/output pairs, twelve structural and traceability assertions over the document, four disclosure and scope sweeps, and the diagram render with the four recorded runtime figures. Thirty of the thirty-two recorded requirements are met; the two that are not are the supplied credential validations, declined deliberately because a digest reproduces the secret it derives from and no file here reads any environment value.

What remains is small, verification-shaped and precisely located. Four items carry the remaining 4.5 hours: re-verifying the "verified against" runtime sentence on the target image (1.0h), confirming the README's rendered appearance in the Markdown host that will serve it (1.0h), exercising the documented JDK 11 floor on an older runtime (2.0h), and running the supplied credential checks in the operator's own environment if their pipeline needs them (0.5h). The critical path to publication is the first item plus the rendered-appearance check; neither can be done inside the repository, and neither blocks the code, which is verified.

Production readiness: **ready for publication once the rendered-appearance check passes.** The documentation states only facts that were observed, quotes only commands that were run, and marks the one deliberate failure in the codebase as expected rather than leaving it to be discovered. Success for the next owner looks like this: a new developer clones the repository, reads `README.md` alone, reproduces `Hello, World!` on all three programs with exit 0, meets exactly one documented failure, and finds every line of every program explained. Four divergences from the plan are recorded in Section 5.2, and two of the four need no action at all.

# 9. Development Guide

## 9.1 System prerequisites

| Requirement | Verified on this host | Notes |
|---|---|---|
| A JDK providing `java`, version 11 or later | OpenJDK 21.0.13.1 (`javac 21.0.13.1`) | `java hello.java` uses the JDK 11+ single-file source launcher; there is no compiled two-step path |
| A Node.js runtime | v22.24.0 | Any runtime supplying the global `console` will do |
| A CPython 3 interpreter | 3.13.18 | Any CPython 3 will do |
| `git` | 3.x | Only needed to inspect history and the tracked set; the programs do not use it |
| Mermaid CLI (`mmdc`) | 12.2.0 | Optional. Verification-only tool for rendering the README diagram; it is not a project dependency and no tracked file references it |

The repository declares no runtime version anywhere: there is no manifest, lockfile, `.nvmrc`, `.tool-versions`, `.python-version`, container file or CI definition. Those three runtimes are the entire prerequisite set.

## 9.2 Environment setup

From the root of an existing checkout, confirm where you are and what the repository tracks:

```bash
pwd && git ls-files
```

Expected: the checkout path, then exactly four paths — `README.md`, `hello.java`, `hello.js`, `hello.py`.

No virtual environment, environment variable, configuration file or secret is involved, because no program in the repository reads any of them. Confirm that yourself:

```bash
grep -nE 'process\.env|getenv|os\.environ|System\.getenv' hello.js hello.py hello.java; echo "matches=$?"
```

Expected: `matches=1`, meaning no match — the accurate answer for this repository.

## 9.3 Dependency installation

There is nothing to install and nothing to fetch.

```bash
ls package.json package-lock.json requirements.txt pyproject.toml pom.xml build.gradle Dockerfile 2>&1 | head
```

Expected: a `No such file or directory` line for each name. Do not add a manifest, lockfile, container file or tool configuration to this project; the absence is a documented property, not a gap.

## 9.4 Run the programs

From the repository root, exactly as the README publishes them:

```bash
node hello.js; echo "exit=$?"
python3 hello.py; echo "exit=$?"
java hello.java; echo "exit=$?"
```

Expected, three times over:

```text
Hello, World!
exit=0
```

`java hello.java` writes no class file. The conventional two-step compile is the one command that does not work, and it fails by design:

```bash
javac hello.java; echo "exit=$?"
```

```text
hello.java:1: error: class Hello is public, should be declared in a file named Hello.java
public class Hello {
       ^
1 error
exit=1
```

## 9.5 Verification

One line covers parse and behaviour for all three programs:

```bash
node --check hello.js && node hello.js && python3 hello.py && java hello.java; echo "gate=$?"
```

Expected: three `Hello, World!` lines followed by `gate=0`.

Byte-level and parity checks:

```bash
node hello.js | od -c
for p in "node hello.js" "python3 hello.py" "java hello.java"; do echo "$p -> $($p | wc -c) bytes"; done
cmp <(node hello.js) <(python3 hello.py) && cmp <(node hello.js) <(java hello.java) && echo "parity=ok"
```

Expected: `H e l l o ,   W o r l d ! \n` terminated at `0000016`; `14 bytes` for each program; `parity=ok`.

Confirm a run changes nothing in the working tree:

```bash
git status --porcelain -uall; echo "status-exit=$?"
```

Expected: no output before the `status-exit=` line.

Presence checks for the runtimes the README quotes:

```bash
node --version; python3 --version; java -version 2>&1 | head -1; javac -version
```

Expected: `v22.24.0`, `Python 3.13.18`, `openjdk version "21.0.13.1" 2026-11-17`, `javac 21.0.13.1`. Note that `java -version` writes its banner to standard error, not standard output.

## 9.6 Example usage

Read the guide the way a new developer would, and check its claims against the sources:

```bash
sed -n '1,40p' README.md          # title, at-a-glance table, prerequisites, setup
sed -n '111,130p' README.md       # annotated walkthrough of all three programs
sed -n '19p' hello.js             # the only executable line in the JavaScript sample
```

Copy the set somewhere else and run it there, which is what deploying means for this repository:

```bash
mkdir -p ../hello-copy && cp hello.java hello.js hello.py ../hello-copy/
cd ../hello-copy && node hello.js && python3 hello.py && java hello.java && ls -a
cd -
```

Expected: three `Hello, World!` lines, then a listing that gained nothing — no class file, no artefact.

Render the README's diagram, keeping every output file outside the repository:

```bash
printf '{"args":["--no-sandbox","--disable-dev-shm-usage"]}' > ../pptr.json
mmdc -i README.md -o ../readme-rendered.md -p ../pptr.json
```

Expected: `Found 1 mermaid charts in Markdown input`, one SVG written beside the rendered Markdown, exit 0.

## 9.7 Troubleshooting

| Symptom | Cause | Resolution |
|---|---|---|
| `javac hello.java` exits 1 with "class Hello is public, should be declared in a file named Hello.java" | `hello.java:1` declares `public class Hello` in a file named `hello.java` | Expected. Run `java hello.java` instead; do not rename the file, which would change the documented invocation |
| `java hello.java` says the source launcher is unavailable | A JDK older than 11 is first on `PATH` | Install or select JDK 11 or later; the repository needs nothing else |
| The version lines printed by the presence checks differ from `README.md:21`, `:25` and `:33-37` | The README records the runtimes its commands were verified against on one host | Update those three locations in the same edit; see the freshness rule at `README.md:163` |
| Nothing appears for `java -version` on standard output | The JVM writes its version banner to standard error | Redirect: `java -version 2>&1` |
| `mmdc` fails with a sandbox or `/dev/shm` error | Headless Chrome needs container-safe flags | Use the puppeteer config shown in 9.6 (`--no-sandbox`, `--disable-dev-shm-usage`) |
| A `.class` file appears in the working tree | `javac` was run without an output directory | Delete it and use `java hello.java`, or send compiler output elsewhere with `javac -d <dir> hello.java` |
| `git status` shows unexpected changes | A command wrote into the checkout | Only `README.md` and `hello.js` differ from the original sources; discard anything else |
| Editing a program's literal makes one language disagree with the others | The three literals are independent constants with no shared source | Restore all three to `Hello, World!`; the invariant is stated at `README.md:159-161` and `hello.js:16-18` |

# 10. Appendices

### A. Command Reference

| Command | Purpose | Expected result |
|---|---|---|
| `node hello.js` | Run the JavaScript sample | `Hello, World!`, exit 0 |
| `python3 hello.py` | Run the Python sample | `Hello, World!`, exit 0 |
| `java hello.java` | Run the Java sample through the single-file source launcher | `Hello, World!`, exit 0, no class file |
| `javac hello.java` | The documented counter-example | exit 1, four-line class/file-name error |
| `node --check hello.js` | Parse the only JavaScript file | exit 0, no output |
| `node --check hello.js && node hello.js && python3 hello.py && java hello.java` | The whole-package gate | three `Hello, World!` lines, exit 0 |
| `node hello.js \| od -c` | Inspect the exact bytes written | `H e l l o ,   W o r l d ! \n` at `0000016` |
| `git status --porcelain -uall` | Prove a run left the tree unchanged | no output |
| `git ls-files` | List the tracked set | `README.md`, `hello.java`, `hello.js`, `hello.py` |
| `mmdc -i README.md -o <out>.md -p <puppeteer.json>` | Render the README diagram for verification | `Found 1 mermaid charts`, exit 0 |

### B. Port Reference

The project binds no TCP port, opens no socket and starts no service. There is no port to reserve, no health endpoint and no listener to verify; nothing in the three programs constructs a network client or a server.

### C. Key File Locations

| Path | Role |
|---|---|
| `README.md` | The first-run guide: prerequisites, setup, run commands, expected output, layout, API and deployment statements, the annotated walkthrough, the diagram, the change conventions and the licence statement |
| `hello.java` | Java sample; `Hello.main` at line 3, output at line 4, class/file-name mismatch at line 1 |
| `hello.js` | JavaScript sample; `@file` JSDoc block at lines 1-15, inline note at 16-18, the only statement at line 19 |
| `hello.py` | Python sample; behaviour comment at line 1, `print` at line 2 |

### D. Technology Versions

| Component | Version on this host | Declared by the repository |
|---|---|---|
| Node.js | v22.24.0 | No |
| CPython 3 | 3.13.18 | No |
| OpenJDK (java, javac) | 21.0.13.1 | No — only a JDK 11-or-later floor is implied by the code |
| Mermaid CLI | 12.2.0 | No — verification-only tooling, not a project dependency |

### E. Environment Variable Reference

The repository reads no environment variable, configuration file or command-line argument, and `.env` files are neither present nor loaded. The variables supplied with the environment for this work are not consumed by any tracked file; they were never printed, hashed or recorded. If you need to confirm that a variable exists without revealing it, test presence only: `[ -n "${NAME+x}" ] && echo set`.

### F. Developer Tools Guide

| Tool | Use here |
|---|---|
| `node --check` | The only static parse check available for the JavaScript file |
| `node`, `python3`, `java` | The three runtimes the samples depend on, one per program |
| `od -c`, `wc -c`, `cmp` | Byte-level verification of the 14-byte output and of cross-language parity |
| `mmdc` (Mermaid CLI) | Renders the README diagram to prove it draws; needs a puppeteer config with `--no-sandbox` and `--disable-dev-shm-usage` in a container |
| `git ls-files`, `git status --porcelain` | Prove the tracked set and that a run left the tree unchanged |

There is no build tool, package manager step, linter, formatter, type-checker, test runner or coverage tool in this project, and none may be added without changing the agreement that produced it.

### G. Glossary

| Term | Meaning here |
|---|---|
| Program | One of the three single-file samples, each run by its own runtime |
| Runtime | The interpreter or virtual machine a program needs: JDK, Node.js or CPython 3 |
| Single-file source launcher | The JDK 11+ feature that runs a `.java` file directly without a separate compile step |
| Standard output / standard error | The two streams a program writes to; the samples use the first and never the second (the JVM's own version banner goes to the second) |
| Exit status | The number a process returns; 0 for success, 1 for the documented `javac` failure |
| Parity | The invariant that all three programs print the same 14 bytes |
| `@file` block | The JSDoc tag that documents a whole file when it declares no function |
| Freshness rule | The convention that a change to a program's output, entry point or prerequisite changes the README in the same commit |
