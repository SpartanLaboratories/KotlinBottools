# MagicBot and the library in one build

Findings as of 2026-12-26 (UTC). Build framework `1.0.0`, Gradle 9.7.1, Kotlin 2.5.0, JDK 21.0.9, Windows 11.
*Observed* means it happened in the trial below. *Read* means it comes from a document or from source.

## 1. Question

Does a composite of two builds that both apply the build framework's published plugins work, and may the two name
different versions of it?

An answer has to hold for MagicBot, a JVM application on the framework's base plugin with the named test sets, which
includes `../KotlinBottools`; a library of several modules on the framework's JVM library and publishing plugins, with
an umbrella that pins its modules with `strictly` and an included `build-logic` of its own; Gradle 9.7.1, Kotlin 2.5.0,
a JDK 21 toolchain and the configuration cache.

## 2. Bottom line

- **The composite works** (observed): build, test sets, `run`, a configuration cache entry stored and reused, the
  umbrella resolved to the included project with its modules, and a change in the library seen by the next build with no
  publication. No automatic snapshot is needed before MagicBot's first code.
- **Each repository can take a framework release when it likes** (observed for the mechanism, inferred for two framework
  versions). When the two builds' plugin class paths differ, as MagicBot's always will, each build loads its own copy of
  the framework, Kotlin and detekt. Different Kotlin and detekt versions ran side by side. Only framework `1.0.0` exists,
  so two framework versions themselves were not run.
- **What still ties the two:** one Gradle, MagicBot's, runs both builds, and MagicBot's Kotlin compiler has to read what
  the library's compiler wrote (2.4.0 or later for a library at 2.5).
- **MagicBot has to set `org.gradle.jvmargs`.** On Gradle's default daemon memory a composite build failed with
  `java.lang.OutOfMemoryError: Metaspace` in a daemon that had already built the library by itself. The growth is not
  peculiar to composites.

## 3. Findings

### 3.1 The trial

Two builds in a throwaway folder, run by the installed Gradle 9.7.1 with a Gradle home of their own and the released
plugins from Maven Central.

```kotlin
// lib/settings.gradle.kts
pluginManagement { includeBuild("build-logic"); repositories { mavenCentral() } }
dependencyResolutionManagement {
    repositories { mavenCentral() }
    versionCatalogs { create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.0") } }
}
rootProject.name = "SampleLibrary"
include(":sample-core", ":sample-http", ":sample")

// lib/gradle.properties:  group=io.github.sample  version=1.0.0-SNAPSHOT
// lib/build.gradle.kts
plugins {
    alias(spartan.plugins.build.jvm.library) apply false
    alias(spartan.plugins.build.publishing) apply false
    alias(spartan.plugins.dokka)
}
dependencies { dokka(project(":sample-core")); dokka(project(":sample-http")) }
dokka { pluginsConfiguration.html { footerMessage = "sample" } }

// lib/build-logic: `kotlin-dsl`, repositories mavenCentral() and gradlePluginPortal(), and as a dependency
//   io.github.spartanlaboratories.build.jvm-library:…build.jvm-library.gradle.plugin:1.0.0
// lib/build-logic/src/main/kotlin/sample.java-floor.gradle.kts
plugins { id("io.github.spartanlaboratories.build.jvm-library") }
spartanBuild { javaFloor = 21 }

// each module: the two aliases, id("sample.java-floor") and spartanBuild { repository, pom, apiDocs }
// sample-http adds api(project(":sample-core")); the umbrella `sample` adds:
val pin = version.toString()
val featureModules = listOf("sample-core", "sample-http")
dependencies {
    featureModules.forEach { module ->
        api(project(":$module"))
        constraints { api("$group:$module") { version { strictly(pin) } } }
    }
}
spartanBuild { checks { releaseMetadata { featureModules.forEach { strictPins.put("io.github.sample:$it", pin) } } } }
```

The code is one public function in `sample-core` and one public class in `sample-http`. `./gradlew apiDump`, then
`build`, passed in the library alone.

```kotlin
// app/settings.gradle.kts
pluginManagement { repositories { mavenCentral() } }
dependencyResolutionManagement {
    repositories {
        mavenCentral()
        maven("https://central.sonatype.com/repository/maven-snapshots/") {
            mavenContent { snapshotsOnly() }
            content { includeGroup("io.github.sample") }
        }
    }
    versionCatalogs { create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.0") } }
}
rootProject.name = "app"
val library = file("../lib")
if (library.resolve("settings.gradle.kts").isFile) includeBuild(library)

// app/build.gradle.kts, the shape MagicBot would write today
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.addTestDependencies
import com.spartanlabs.build.registerTestSetTasks
import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
    alias(spartan.plugins.build.base)
    alias(spartan.plugins.kotlin.jvm)
    application
}
spartanBuild { javaFloor = 21; testSets { packageSuffix = "app" } }

@OptIn(ExperimentalSpartanBuildApi::class)
fun addTestSets() {
    registerTestSetTasks(sourceSets.test.get().output.classesDirs, sourceSets.test.get().runtimeClasspath)
    addTestDependencies("testImplementation", "testRuntimeOnly")
}
addTestSets()

kotlin { compilerOptions { jvmTarget = JvmTarget.JVM_21 } }
tasks.withType<JavaCompile>().configureEach { options.release = 21 }
dependencies { implementation("io.github.sample:sample:1.0.0-SNAPSHOT") }
application { mainClass = "sample.app.MainKt" }
```

`main` calls the library, and one test in `com.spartanlabs.testing.gating.app` calls it too. The base plugin was chosen
over the JVM library plugin because the latter also turns on explicit API mode and the API dump, which an application
does not want and the planned application plugin leaves out (read). The base plugin alone registers no test set: the
plugin that brings the Kotlin target does, through the two public functions the script calls above (read, then
observed).

For the loader comparison, an init script (`-I`) printed, for each project with the base plugin, the framework version,
the Kotlin and detekt jars and the identity of the class loader that held them.

### 3.2 The runs

All passing builds below had `org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g` in `app`, except where the row says
otherwise. All results are observed.

| Run | What differs | Result |
| --- | --- | --- |
| 1. Equal plugin class paths | both root scripts declare the same plugins; for this run the library's root also names the base and Kotlin plugins, `apply false` | `build` passed; `--configuration-cache`: stored, then reused. **One** class loader held the framework and Kotlin for both builds |
| 1, default daemon memory | no `gradle.properties` in `app` | 3 of 3 passed in a fresh daemon. In a daemon that had built the library alone: **failed**, `:detektMain`, `Metaspace`; the next build, in a new daemon, passed |
| 2. Different class paths | `app` adds `kotlin("plugin.serialization")` | `build` passed; stored, reused. **Two** class loaders |
| 2b. MagicBot's shape | the script above | `build gatingTest`: stored, reused; the one test ran and passed. Two class loaders |
| 3a. Newer tools in `app` | Kotlin `2.5.20-Beta1` and detekt `2.0.0-alpha.8` beside the library's `2.5.0` and `alpha.7` | compile, tests and detekt passed; stored, reused |
| 3b. Older compiler in `app` | Kotlin `2.4.21` beside the library's `2.5.0` | compile, tests and detekt passed; stored, reused |
| 4. Resolution | `dependencies`, `dependencyInsight` | see below |
| 5. Change in the library | `run` before and after an edit, configuration cache on | the entry was **reused**, `sample-core` recompiled, the new output printed, nothing published |
| 6. No `../lib` | the directory is absent | **failed**, `Could not find io.github.sample:sample:1.0.0-SNAPSHOT` |

Run 4:

```
\--- io.github.sample:sample:1.0.0-SNAPSHOT -> project ':lib:sample'
     +--- project ':lib:sample-core'
     +--- project ':lib:sample-http'
     +--- io.github.sample:sample-core:{strictly 1.0.0-SNAPSHOT} -> project ':lib:sample-core' (c)
     \--- io.github.sample:sample-http:{strictly 1.0.0-SNAPSHOT} -> project ':lib:sample-http' (c)
```

(Kotlin standard library lines left out.) The selection reasons were "By constraint" and "By composite build". The
strict pins do not conflict with substitution.

Run 5 also added a public function to the library without `apiDump`. The application still built and ran, and the
library's own `check` then failed `:sample-core:apiCheck`. A build of the application makes the library's jars and runs
none of the library's checks.

Run 6 in detail:

- With the `if` guard, resolution looks for the module in the snapshot repository and fails, since nothing is published
  there. With the configuration cache on, the report also says "Configuration cache state could not be cached"; the
  cause printed under it is the missing module.
- Without the guard, settings fail at once: `Included build '…/lib' does not exist.`
- Removing the checkout's settings file after a stored entry discarded it: "the file system entry
  '..\lib\settings.gradle.kts' has been removed".

### 3.3 Class loaders and versions

- Included builds "do not share any configuration" with one another (read, Gradle 9.7.1,
  [composite builds](https://docs.gradle.org/9.7.1/userguide/composite_builds.html)).
- In run 1 the two builds shared one class loader. When `app` declared the base plugin, which puts its marker on the
  class path, and the library's root did not, the two had a loader each, although the jars were the same (observed).
- The framework's version check compares a plugin with the `build-base` on its own class path
  ([`checkFrameworkVersion`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/FrameworkVersion.kt),
  read). Two versions of the framework make two class paths, so each build would hold its own `build-base` and pass its
  own check (inferred from the three points above; no second release exists to run).
- MagicBot's class path cannot equal the library's: it applies an application plugin where the library applies the
  library and publishing plugins. So the isolated case is its normal case, with equal pins too.
- The planned application plugin is not in `1.0.0` (read,
  [SpartanLabsBuildFramework#67](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67)). If the
  library moves at `1.0.0`
  ([KotlinBottools#89](https://github.com/SpartanLaboratories/KotlinBottools/issues/89)), the two pins differ from
  MagicBot's first day.

This answers assumption A9 of the framework's roadmap (`docs/plans/65-roadmap-after-1-0-0/architecture.md` §3) for equal
pins with equal and with different class paths. For different pins it stays an inference.

### 3.4 Daemon memory

All observed, in MB of Metaspace used, one daemon per line, with `--rerun-tasks`:

| Builds in the one daemon, in order | Metaspace after each |
| --- | --- |
| the library alone, three times | 220, 224, 226 |
| the composite, four times | 234, 237, 239, 241 |
| library, composite, taken in turn | 220, 318, 321, 411, 413, 503, 506, 596 |
| library, an application without the library, in turn | 220, 312, 436, 522, 645, 731 |

- The last line has no composite and grows just as fast. The cost comes from one daemon serving builds with different
  class paths; a composite is one more of those.
- Gradle's default is `-Xmx512m "-XX:MaxMetaspaceSize=384m"` (read,
  [build environment](https://docs.gradle.org/9.7.1/userguide/build_environment.html)). Under it a daemon that took the
  library and the composite in turn gave out at its third build: once with a warning after a passing build, once with
  `:detektMain` failing (observed).
- A `gradle.properties` that sets `org.gradle.jvmargs` without `MaxMetaspaceSize`, such as the library's
  `-Xmx2g -Dfile.encoding=UTF-8`, started a daemon with no Metaspace limit at all (observed in the daemon's log).

## 4. How comparable projects do it

- Consumers that include a sibling library's checkout behind a test for its presence or a property, and use published
  artifacts otherwise, are listed with links in
  [the SpartanGraphics findings](https://github.com/SpartanLaboratories/SpartanGraphics/blob/main/docs/plans/22-split-game-client/research/building-against-unreleased-libraries.md)
  §4 (read; not repeated here).
- The framework's own acceptance tests cover "two framework versions in one build" (read,
  [README](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/README.md), "Testing"). That is
  the case the framework refuses, inside one build. No test of two builds in a composite was found there.

## 5. Pitfalls & regrets

- **Default daemon memory** (§3.4). A first build passes, and the failure comes later, after work on the library in the
  same daemon, in a task that has nothing to do with the cause (here detekt). Gradle also has an open report that a
  daemon which hit a real Metaspace error can stay alive and keep its memory
  ([gradle#39839](https://github.com/gradle/gradle/issues/39839), read, open; not checked here).
- **A green MagicBot build says nothing about the library** (run 5). The library's own CI stays the place where its API
  dump, detekt and tests run.
- **One Gradle for both builds.** The framework "is built and tested on Gradle 9.7.1". A library release of the framework
  that needs a newer Gradle would need MagicBot's wrapper moved too (read; not tried).
- **The Kotlin reach.** The compiler that reads the library is MagicBot's. A later framework release that raises the
  default language version raises what MagicBot's compiler has to be. Reading one version ahead is Kotlin's intent, not
  a guarantee; see
  [`kotlin-2-5-consumers.md`](../../1-bottools-consolidation/3-phase-1-build-skeleton/research/kotlin-2-5-consumers.md).
- **The test-set calls are provisional.** `registerTestSetTasks` and `addTestDependencies` carry
  `@ExperimentalSpartanBuildApi`, whose declarations "may change in a minor release". The application plugin replaces
  them.

## 6. Recommendation for this repo

- **Rest MagicBot's work before the library's release on the composite**, with the guarded `includeBuild`. It works with
  the released plugins, and snapshots stay a matter for the check against published files before the release.
- **Do not tie the framework pins together.** Each repository moves when it likes. Make no cross-repository order for
  framework releases. Two conditions replace it, and MagicBot's next build shows a breach of either: its Gradle wrapper
  is not older than the library needs, and its Kotlin compiler reads the library's metadata.
- **Give MagicBot's first code a `gradle.properties`** with
  `org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g -Dfile.encoding=UTF-8`, the line the passing runs used. Leaving
  the file out is what fails.
- **Do not align class paths to save memory.** It would tie MagicBot's plugins to the library's line by line, and one
  extra declaration undoes it.

## 7. Load-bearing claims

1. Framework `1.0.0` is the only release of its catalog, so two framework versions cannot yet be run.
   "`<latest>1.0.0</latest>`", with `1.0.0` alone under `<versions>`.
   [maven-metadata.xml](https://repo1.maven.org/maven2/io/github/spartanlaboratories/build-catalog/maven-metadata.xml),
   last updated 2026-12-24.
2. Included builds are configured apart. "Included builds do not share any configuration with other included builds."
   [Gradle 9.7.1, composite builds](https://docs.gradle.org/9.7.1/userguide/composite_builds.html).
3. Gradle's default daemon memory. "Default is -Xmx512m "-XX:MaxMetaspaceSize=384m"".
   [Gradle 9.7.1, build environment](https://docs.gradle.org/9.7.1/userguide/build_environment.html).
4. The framework's one-version rule is about plugins applied together. "The plugins of the framework work together at one
   version only." [README at 1.0.0](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/README.md).
5. The base plugin alone adds no test set. "The plugin that brings the library's Kotlin target adds them".
   [README at 1.0.0](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/README.md).
6. The planned application plugin's scope. "the base plugin, Kotlin/JVM, the named test sets and the Java floor".
   [SpartanLabsBuildFramework#67](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67), open on
   2026-12-26.
7. The tested Gradle. "The framework is built and tested on Gradle 9.7.1."
   [README at 1.0.0](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/README.md).
8. The test-set functions may change. "may change in a minor release".
   [README at 1.0.0](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/README.md), "How
   releases are versioned".
9. How far ahead a compiler reads. A compiler at language version Y "can read metadata with version <= max(X+1, Y)", X
   being its own version.
   [`MetadataVersion.kt` at v2.5.0-RC](https://github.com/JetBrains/kotlin/blob/v2.5.0-RC/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt).

## 8. Gaps

- **Two framework versions have not been run.** Nothing newer than `1.0.0` exists. Run it again once the release with the
  application plugin is out; it is also the first time that plugin meets a composite.
- **Not tried:** the IDE import of the composite; GitHub Actions and Linux; a publication from either build; the library's
  umbrella jar folding and test fixtures; a library larger than the sample, whose Metaspace use will be higher than in
  §3.4.
- **The class loader sharing rule** in §3.3 is what was seen, not what Gradle documents. Nothing here depends on the two
  builds sharing a loader.
- **`1g` is not a proven ceiling.** Alternating builds kept growing in one daemon (731 MB after six). Where it stops, or
  whether the daemon then restarts cleanly, was not run.
- **A locked jar on Windows.** `clean` could not delete the application's own jar after its tests had run. It happened
  without the composite as well, so it was not followed up; the process holding the file was not identified.
