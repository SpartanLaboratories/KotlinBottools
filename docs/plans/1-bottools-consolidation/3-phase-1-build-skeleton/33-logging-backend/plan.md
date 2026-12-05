# The library ships a logging backend — plan

## Header / Association

- **Covers:** [SpartanLaboratories/KotlinBottools#33](https://github.com/SpartanLaboratories/KotlinBottools/issues/33),
  *"Library ships a logging backend: logback-classic is an implementation dependency"*. It is resolved by the change of
  [#3](https://github.com/SpartanLaboratories/KotlinBottools/issues/3), *"Phase 1 — Build skeleton: multi-module build, conventions,
  CI and repository scaffolding"*, whose pull request closes it.
- **Plan of record:** [`../plan.md`](../plan.md). Every file the fix needs is planned there. This document holds what the issue
  requires, its root cause, the fix and the regression test, and points at that plan for the rest.
- **Branch:** `feat/issue-3-build-skeleton`, the branch of #3's change. This document is committed with that change.
- **Status:** planning only.

---

## Requirements

- No published module carries a logging backend among its runtime dependencies. A consumer chooses its own backend.
- logback is the backend of the tests only.
- The build fails when a published module's resolved runtime dependencies carry a logging backend. It does so from now on, so the defect
  cannot come back unnoticed.

These are the organisation's logging policy
([R-30](https://github.com/SpartanLaboratories/.github/blob/main/policy/logging/README.md)): "A library publishes no logging backend
among its dependencies. logback is the backend for tests."

---

## Root cause

- **The dependency.** The single-module build declares `implementation("ch.qos.logback:logback-classic:1.5.6")` at
  `build.gradle.kts:57`, beside `org.slf4j:slf4j-api` at `build.gradle.kts:56`, and it applies `maven-publish` at
  `build.gradle.kts:6`. An `implementation` dependency is on the runtime classpath of every consumer of the built library, so a consumer
  inherits a backend it did not choose.
- **The configuration file.** `src/main/resources/logback.xml` is packaged into the main jar, where it configures that backend for every
  consumer.

---

## Fix

The fix is part of #3's change, which replaces that build.

- **The build.** The single-module build is replaced by the six-module one. No library module declares a logging backend.
  `bottools.kotlin-library` declares `testRuntimeOnly("ch.qos.logback:logback-classic:1.6.7")` once
  ([Logging and the backend check](../plan.md#logging-and-the-backend-check)).
- **The configuration file.** `src/main/resources/logback.xml` leaves every built artifact: it moves with the rest of the 7.x sources to the
  unbuilt `legacy/` folder ([The `legacy/` folder](../plan.md#the-legacy-folder)). It stays there until Phase 17. The first module whose
  tests need a logging configuration adds its own to its test resources. No published jar carries one.
- **The check.** `verifyNoLoggingBackend` runs in the `check` of every published module, the umbrella included. It reads the module's
  resolved runtime classpath. It fails on a jar or class directory that holds an slf4j provider file
  (`META-INF/services/org.slf4j.spi.SLF4JServiceProvider`) or an slf4j 1 binding (`org/slf4j/impl/StaticLoggerBinder.class`). It also
  fails on a resolved module in its barred list, which covers backends that are not slf4j providers, such as `log4j-core`. It never bars
  `slf4j-api`, the bridges or kotlin-logging, and it passes on an empty classpath.

---

## Regression test

The test set is the integration tests of `build-logic`, at
`build-logic/src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/LoggingBackendCheckIntegrationTest.kt`.

**The assertion that the old build's shape fails and the new build passes:** a generated module that declares `logback-classic` as
`implementation` fails `check` at `:verifyNoLoggingBackend`. The same module with `logback-classic` as `testRuntimeOnly` passes, and so do
slf4j-api with kotlin-logging alone, and no dependency at all.

Beside it, in the same plan:

- the component tests of the scan and the task (`LoggingBackendScanComponentTest`, `VerifyNoLoggingBackendComponentTest`), one case per
  provider, binding and barred module;
- the mutation of [S8](../plan.md#s8--the-real-build): `implementation("ch.qos.logback:logback-classic:1.6.7")` added to `bottools-core`
  fails `:bottools-core:verifyNoLoggingBackend`, naming the jar, its coordinates and the fix.

Run only these tests and the check itself, as that plan's stages do.

---

## Risks

- **The provider list.** Detecting a provider by its services file needs no list. The barred-coordinate list can miss a backend that is
  not an slf4j provider; a later one is a one-line addition to the check's default set.
- **A provider chosen by system property.** A provider selected only through `-Dslf4j.provider` leaves no services file. It is the
  application's choice, never a library dependency.

---

## Version control

Rides in #3's change. Its pull request closes this issue with #3 and #29.
