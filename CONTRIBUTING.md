# Contributing to BotTools

BotTools follows the organisation's [contributing guide](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md):
issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments. This file
adds what is specific to this repository.

## Coding rules

- Code follows the organisation's policy and design manifesto.
- Tests sit in `com.spartanlabs.testing.<set>.bottools.*`, one package per test set: gating, component, deterministic,
  integration, e2e, nonfunctional and uat. Each set has its own task (below).
- The Experimental tier's opt-in marker is `@ExperimentalBotToolsApi`; the marker that gates implementing a seam is
  `ExperimentalForInheritanceBotToolsApi`, which is the argument of `@SubclassOptInRequired` and `@OptIn` and is never
  applied to a declaration directly. Both are in `com.spartanlabs.bottools.annotation`, in `bottools-core`. The
  Supported Extension tier's marker is the organization's `@SupportedExtension`, from
  `io.github.spartanlaboratories:markers-core`, which `bottools-core` brings.
- Every public declaration has KDoc. Dokka fails the build on a missing one.
- A library module declares no logging backend; `verifyNoLoggingBackend` fails the build if one reaches its runtime
  classpath.
- A named event goes through `EventLog`, with a name from the module's own `EventCatalogue`. An event of `CoreEvents`
  has a row in `docs/logging-events.md`, with its level and its fields; a gating test keeps the table equal to the code.
  A plain diagnostic line goes through a top-level `private val logger`, in a module that declares kotlin-logging and
  slf4j-api as `implementation`.
- Test fixtures stay out of every publication. A module may apply `java-test-fixtures`: `bottools.published-library`
  skips the two variants that plugin adds and the fixtures' sources variant the Maven publish plugin adds, and
  `verifyNoPublishedTestFixtures` fails the build on a variant named `testFixtures…` or a capability named
  `…-test-fixtures` in any generated `.module` file. There is no per-module opt-out; publishing the fixtures is a later
  change to the convention.
- A suspend call is wrapped with `suspendCatching`, never `runCatching`, `mapCatching` or `recoverCatching`. detekt's
  `ForbiddenMethodCall` fails the build on a call of `mapCatching` or `recoverCatching` in any library module.
- `bottools-core` uses the `kotlin.time` types `Instant`, `Clock` and `Duration` (other `java.time` types stay allowed
  at calendar and JDA edges). detekt's `ForbiddenImport` fails the build on an import of `java.time.Instant`, `Clock`
  or `Duration` in `bottools-core`.
- `config/detekt/detekt.yml` holds what this repository adds to detekt's default rules and to the build framework's own
  configuration, which switches `SuspendFunSwallowedCancellation` on: the call ban, the import ban, the rule on the
  order of declarations and eleven loosened rules. `PropertyUsedBeforeDeclaration` fails the build on a property that is
  read above its declaration, in any source: Kotlin sets the properties of a class from top to bottom, so declare a
  property above everything that reads it. `InjectDispatcher` leaves test sources and test fixtures alone, and
  `MaxLineLength` leaves comment lines alone, since a KDoc table row cannot wrap. The other nine, which test code trips
  (`FunctionNaming`, `TooManyFunctions`, `MagicNumber`, `UnsafeCallOnNullableType`,
  `ThrowingExceptionsWithoutMessageOrCause`, `TooGenericExceptionCaught`, `InstanceOfCheckForException`,
  `ForEachOnRange` and `SpreadOperator`), leave `src/testFixtures` alone, each restating detekt's list of test paths,
  which stops at `**/test/**`. Neither source guard has an exemption, so fixtures are held to both. `SampleProject`, in
  the build-logic tests' support, keeps a copy of the file that a gating test keeps equal.
- An open command class gains no member: `Command`, `GroupCommand`, `LeafCommand`, `GuildLeafCommand` and any later
  base on them. A member added to one can break a subclass that a consumer has already compiled.
  `OpenCommandClassesGatingTest` holds each class's block of the ABI dump and fails on any other line. What commands
  gain goes onto `NodeSettings` or `LeafSettings`, or into a top-level function or an extension. A new open class adds
  its block there; one of another module has such a test of its own.
- A feature that both the builder and a command class can state has its test in `DefinitionStylesTest`, which writes it
  in both styles.
- The expected registration files, under `bottools-core/src/test/resources/registration/`, are written by hand from
  Discord's documentation, not copied from a test run. Each command in them states its `contexts`, its
  `integration_types` and its `default_member_permissions`, and a bound of a number option is written with a decimal
  point, as in `2.0`.

## Module layout

Module directories equal artifact ids. Every artifact is published under `io.github.spartanlaboratories`.

| Directory | Coordinate | Package root | Contents today | Depends on |
|---|---|---|---|---|
| `bottools-core` | `io.github.spartanlaboratories:bottools-core` | `com.spartanlabs.bottools.*` | the experimental markers; the failure base and the `Result` helpers; the snowflake ids and the validated names; the text parsing vocabulary; the named logging events; the keyed stores, their failures, the erasure of a person's or a guild's data, and the in-memory store; the typed settings; the configuration of a bot and its reader; the typed keys of a command's options and the failures of an argument; the definition of commands: the scopes, the ready-made parts, the command classes, the freeze, Discord's rules, the tree and the data that registers it; who may run a command, the question to a server's grants, and what a refusal says | JDA, kotlinx-coroutines, markers-core (`api`); jda-ktx, kotlin-logging, slf4j-api (`implementation`) |
| `bottools-data-sqlite` | `io.github.spartanlaboratories:bottools-data-sqlite` | `com.spartanlabs.bottools.sqlite` | nothing yet | `bottools-core` |
| `bottools-http` | `io.github.spartanlaboratories:bottools-http` | `com.spartanlabs.bottools.http` | nothing yet | `bottools-core` |
| `bottools-stats` | `io.github.spartanlaboratories:bottools-stats` | `com.spartanlabs.bottools.stats` | nothing yet | `bottools-core`, `bottools-http` (`api`); kotlinx-serialization-json (`implementation`) |
| `bottools-plugins` | `io.github.spartanlaboratories:bottools-plugins` | `com.spartanlabs.bottools.plugins` | nothing yet | `bottools-core`, `bottools-http` |
| `bottools` | `io.github.spartanlaboratories:bottools` | none: no source | the umbrella | the five above, as `api`, each pinned strictly to this version |

The build runs on the organization's
[JVM build framework](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework): its JVM library plugin
compiles, checks and tests a module, and its publishing plugin publishes it. `build-logic/` holds the one convention
every module applies, `bottools.published-library`: both plugins, the values the six modules share (the Java floor, the
experimental marker, the test packages, the repository's address, the POM's inception year, the footer of the API
reference and the protected members it holds), and the skip that keeps test fixtures out of every publication, with its
check.

To add a module: add its directory, a line in `settings.gradle.kts`, a `plugins {}` block applying
`bottools.published-library`, its POM name and description in `spartanBuild { pom { … } }`, and its name in
`BotToolsBuild.FEATURE_MODULES`, the root script's `featureModules` and the `modules` of
`.github/workflows/release.yml`; gating tests keep those three equal. The list of artifacts that `ci.yml` checks is kept
by hand. A module with no public declaration has a zero-byte ABI dump under `api/`; when the first declaration arrives,
run `./gradlew apiDump` and review the dump with the change.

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

The build is on Kotlin 2.5, at language and API version 2.5. Consumers compile with Kotlin 2.4.0 or newer.

- The build framework sets the versions of Kotlin, Dokka, detekt, the binary-compatibility validator, the Maven publish
  plugin, JUnit and the tests' Logback. Its own version stands in two lines, the import of its catalog in the root
  `settings.gradle.kts` and in `build-logic/settings.gradle.kts`, which `RootScriptsAgreementGatingTest` keeps equal.
  Moving to another release of the framework changes those two lines and runs every test again, `build-logic`'s own
  included.
- Library code may use language features that exist only from Kotlin 2.5. In a file that uses one, detekt's output
  carries "There were N compiler errors found during analysis. This affects accuracy of reporting." and its rules run
  with reduced accuracy there, with no build failure, until detekt moves to a release built on Kotlin 2.5.0.
- detekt analyses code without the kotlinx-serialization compiler plugin, so a direct call to a member that plugin
  generates, such as `Probe.serializer()`, is reported as a compiler error. Use the type-driven calls instead:
  `Json.encodeToString(value)` and `Json.decodeFromString<T>(text)`.
- No Kotlin context parameters in a public signature. Context arguments and callable references to such functions are
  still experimental, and adding one to a published function later changes its signature. Internal code may use their
  stable form.

## Publishing

Nothing of this library is published yet. A release goes out through GitHub Actions, never from a computer:

1. This repository's `Release` workflow rehearses it: it builds and tests one commit and checks the files that would go
   to Maven Central, unsigned. It runs on a pull request that changes the workflow or the root's `gradle.properties`,
   where the version stands, and by hand for a commit of the default branch that holds a release's version (it refuses a
   `-SNAPSHOT` one).
2. The organization's workflow
   [Publish a library](https://github.com/SpartanLaboratories/.github/actions/workflows/library-publish.yml) builds and
   tests the merged commit, signs the six artifacts and publishes them as one deployment. It holds the signing key and
   the Central account, and this repository holds neither.
3. The `Release` workflow, started with `releases`, then makes the tag, which is the version alone (`1.0.0`), and its
   GitHub release.

A version on Maven Central cannot be changed, removed or uploaded again.

No snapshot is published, by hand or by a workflow: publishing them from the default branch is a later step of the
[roadmap](docs/plans/94-bottools-and-magicbot/architecture.md). Until the first release a consumer builds against a
checkout of this repository, with Gradle's `--include-build`.

## Versioning

BotTools follows the organization's
[versioning standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md).
The group and the version stand once, in the root's `gradle.properties`. The six artifacts (`bottools-core`,
`bottools-data-sqlite`, `bottools-http`, `bottools-stats`, `bottools-plugins` and `bottools`) share the version. A
`build:` or `ci:` change moves no version.
