# Contributing to BotTools

BotTools follows the organisation's [contributing guide](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md):
issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments. This file
adds what is specific to this repository.

## Coding rules

- Code follows the organisation's policy and design manifesto.
- Tests sit in `com.spartanlabs.testing.<set>.bottools.*`, one package per test set: gating, component, deterministic,
  integration, e2e, nonfunctional and uat. Each set has its own task (below).
- The Experimental tier's opt-in marker is `@ExperimentalBotToolsApi`; the Supported Extension tier's marker is
  `@SupportedExtension`; the marker that gates implementing a seam is `ExperimentalForInheritanceBotToolsApi`, which is
  the argument of `@SubclassOptInRequired` and `@OptIn` and is never applied to a declaration directly. All three are in
  `com.spartanlabs.bottools.annotation`, in `bottools-core`.
- Every public declaration has KDoc. Dokka fails the build on a missing one.
- A library module declares no logging backend; `verifyNoLoggingBackend` fails the build if one reaches its runtime
  classpath.
- A named event goes through `EventLog`, with a name from the module's own `EventCatalogue`. An event of `CoreEvents`
  has a row in `docs/logging-events.md`, with its level and its fields; a gating test keeps the table equal to the code.
  A plain diagnostic line goes through a top-level `private val logger`, in a module that declares kotlin-logging and
  slf4j-api as `implementation`.
- Test fixtures stay out of every publication. A module may apply `java-test-fixtures`: `bottools.published-library`
  skips the two variants that plugin adds and the fixtures' sources variant the publishing plugin adds, and
  `verifyNoPublishedTestFixtures` fails the build on a variant named `testFixtures…` or a capability named
  `…-test-fixtures` in any generated `.module` file. There is no per-module opt-out; publishing the fixtures is a later
  change to the convention.
- A suspend call is wrapped with `suspendCatching`, never `runCatching`, `mapCatching` or `recoverCatching`. detekt's
  `ForbiddenMethodCall` fails the build on a call of `mapCatching` or `recoverCatching` in any library module.
- `bottools-core` uses the `kotlin.time` types `Instant`, `Clock` and `Duration` (other `java.time` types stay allowed
  at calendar and JDA edges). detekt's `ForbiddenImport` fails the build on an import of `java.time.Instant`, `Clock`
  or `Duration` in `bottools-core`.
- `config/detekt/detekt.yml` holds the call ban and the import ban beside `SuspendFunSwallowedCancellation`, and
  loosens eleven of detekt's default rules. `InjectDispatcher` leaves test sources and test fixtures alone, and
  `MaxLineLength` leaves comment lines alone, since a KDoc table row cannot wrap. The other nine, which test code trips
  (`FunctionNaming`, `TooManyFunctions`, `MagicNumber`, `UnsafeCallOnNullableType`,
  `ThrowingExceptionsWithoutMessageOrCause`, `TooGenericExceptionCaught`, `InstanceOfCheckForException`, `ForEachOnRange`
  and `SpreadOperator`), leave `src/testFixtures` alone, each restating detekt's list of test paths, which stops at
  `**/test/**`. Neither source guard has an exemption, so fixtures are held to both. `SampleProject`, in the build-logic
  tests' support, keeps a copy of the file that a gating test keeps equal.

## Module layout

Module directories equal artifact ids. Every artifact is published under `io.github.spartanlaboratories`.

| Directory | Coordinate | Package root | Contents today | Depends on |
|---|---|---|---|---|
| `bottools-core` | `io.github.spartanlaboratories:bottools-core` | `com.spartanlabs.bottools.*` | the stability markers; the failure base and the `Result` helpers; the snowflake ids and the validated names; the text parsing vocabulary; the named logging events; the keyed stores, their failures, the erasure of a person's or a guild's data, and the in-memory store; the typed settings; the configuration of a bot and its reader | JDA, kotlinx-coroutines (`api`); jda-ktx, kotlin-logging, slf4j-api (`implementation`) |
| `bottools-data-sqlite` | `io.github.spartanlaboratories:bottools-data-sqlite` | `com.spartanlabs.bottools.sqlite` | nothing yet | `bottools-core` |
| `bottools-http` | `io.github.spartanlaboratories:bottools-http` | `com.spartanlabs.bottools.http` | nothing yet | `bottools-core` |
| `bottools-stats` | `io.github.spartanlaboratories:bottools-stats` | `com.spartanlabs.bottools.stats` | nothing yet | `bottools-core`, `bottools-http` (`api`); kotlinx-serialization-json (`implementation`) |
| `bottools-plugins` | `io.github.spartanlaboratories:bottools-plugins` | `com.spartanlabs.bottools.plugins` | nothing yet | `bottools-core`, `bottools-http` |
| `bottools` | `io.github.spartanlaboratories:bottools` | none: no source | the umbrella | the five above, as `api`, each pinned strictly to this version |

The shared build configuration lives in `build-logic/`: `bottools.kotlin-library` for every Kotlin module and
`bottools.published-library` for every published one.

To add a module: add its directory, a line in `settings.gradle.kts`, a `plugins {}` block applying
`bottools.published-library`, and its POM name and description. A module with no public declaration has a zero-byte ABI
dump under `api/`; when the first declaration arrives, run `./gradlew apiDump` and review the dump with the change.

`legacy/` holds the 7.x sources. It is not built, tested or documented, and it is deleted in Phase 17.

## Commit scopes

`core`, `sqlite`, `http`, `stats`, `plugins`, `umbrella`, `build`, `ci`, `site`, `scan`, `legacy`, `docs`, `deps`,
`release`. For example: `feat(core): add the command tree`. Branch names follow the organisation's guide.

## Build and test commands

Gradle runs on a JDK 21 or newer; the toolchain and the Java floor are both 21. The build-logic nested tests need the
network on their first run.

| Command | What it does |
|---|---|
| `./gradlew build` | compiles, runs `test` (every set) and every check on every module: the API dump check, detekt, Dokka, the Java floor, logging-backend, metadata and test-fixtures checks, and the umbrella's jar checks; at the root, the aggregated API reference and its check |
| `./gradlew gatingTest componentTest deterministicTest` | the fast sets; run them before every push |
| `./gradlew integrationTest e2eTest nonfunctionalTest uatTest` | the slower sets |
| `./gradlew test` | every set |
| `./gradlew dokkaGeneratePublicationHtml` | the API reference; fails on an undocumented declaration or a broken KDoc link |
| `./gradlew apiDump` | rewrites the ABI dumps after an intended API change; review the diff |
| `./gradlew verifyReleasableMetadata` | checks the published module metadata a release would carry |
| `./gradlew verifyNoPublishedTestFixtures` | checks that no generated module metadata file carries a test-fixtures variant or capability; every publication runs it first |
| `./gradlew publishToMavenLocal -Dmaven.repo.local=<folder>` | publishes into a folder of your choice; no signing key is needed at a snapshot version |
| `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest` | the included build's own tests, which `build` does not run |

## Kotlin

The build is on Kotlin 2.5, at language and API version 2.5 (set in `bottools.kotlin-library`). Consumers compile with
Kotlin 2.4.0 or newer.

- The Kotlin version is named in four lines: in `build-logic/build.gradle.kts`, the `org.jetbrains.kotlin.jvm` and
  `org.jetbrains.kotlin.plugin.serialization` markers; in the root `settings.gradle.kts`, the same two ids in
  `pluginManagement`. `RootScriptsAgreementGatingTest` keeps them equal.
- Library code may use language features that exist only from Kotlin 2.5. In a file that uses one, detekt's output
  carries "There were N compiler errors found during analysis. This affects accuracy of reporting." and its rules run
  with reduced accuracy there, with no build failure, until detekt moves to a release built on Kotlin 2.5.0.
- detekt analyses code without the kotlinx-serialization compiler plugin, so a direct call to a member that plugin
  generates, such as `Probe.serializer()`, is reported as a compiler error. Use the type-driven calls instead:
  `Json.encodeToString(value)` and `Json.decodeFromString<T>(text)`.
- No Kotlin context parameters in a public signature. Context arguments and callable references to such functions are
  still experimental, and adding one to a published function later changes its signature. Internal code may use their
  stable form.
- Until the Dokka pin moves to the first release that carries pull request 4628, no documented class inherits, from a
  class in another module, a private member whose type comes from that module's `implementation` dependency: a
  class-level logger in a `bottools-core` class that another module's documented class extends, for one. A top-level
  `private val logger` is fine.

## Publishing

Releases are published by hand from the merged default branch with `./gradlew publishAndReleaseToMavenCentral`, with the
Central credentials and a signing key as Gradle properties, never committed. The release process itself pushes the tag
and creates the GitHub release; `release.yml` only verifies the tagged commit. The first snapshot waits for the
namespace's snapshots switch.

**Before a release, check by hand** that the Kotlin pin is a released Kotlin:

- the Kotlin version in `build-logic/build.gradle.kts` and in the root `settings.gradle.kts` is 2.5.0 or later; and
- the published module metadata's `kotlin-stdlib` requirement carries no pre-release qualifier: open a `.module` file
  under the Maven Local or staging output and read the `requires` of `kotlin-stdlib`.

`verifyReleasableMetadata` refuses `-SNAPSHOT` only, so nothing in the build stops a release cut on the release
candidate. What the release candidate built is rebuilt on 2.5.0, never reused.

## Versioning

BotTools follows the organization's [versioning standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/version/README.md).
The version lives in `BotToolsBuild.VERSION` in `build-logic/src/main/kotlin/BotToolsBuild.kt`; the build sets it on
every module. The six artifacts (`bottools-core`, `bottools-data-sqlite`, `bottools-http`, `bottools-stats`,
`bottools-plugins` and `bottools`) share it.
