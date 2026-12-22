package com.spartanlabs.testing.support.bottools.buildlogic

/**
 * A read-only description of a generated Gradle project for a TestKit check: every file it holds,
 * keyed by its path relative to the project directory (forward slashes), with its full text.
 *
 * Rendering is pure: the factories, [withFile], [withoutFile] and [withTestFixtures] build new values
 * and touch no file system; [ProjectWorkspace.write] puts a sample on disk.
 *
 * @property files the project's files, relative path to content; a read-only map.
 */
class SampleProject private constructor(val files: Map<String, String>) {

    /**
     * Returns a copy of this project with [relativePath] set to [content], replacing any file
     * already at that path. This project is unchanged.
     *
     * @param relativePath the file's path relative to the project directory, with forward slashes.
     * @param content the file's full text; empty by default, which gives a file of zero bytes.
     * @return the new project description.
     * @throws IllegalArgumentException if [relativePath] is blank.
     */
    fun withFile(relativePath: String, content: String = ""): SampleProject {
        require(relativePath.isNotBlank()) { "A sample file needs a non-blank path" }
        return SampleProject(files + (relativePath to content))
    }

    /**
     * Returns a copy of this project without the file at [relativePath]. This project is unchanged.
     *
     * @param relativePath the file's path relative to the project directory, with forward slashes.
     * @return the new project description.
     * @throws NoSuchElementException if this project holds no file at [relativePath], so a
     *   mistyped path cannot pass for a removal.
     */
    fun withoutFile(relativePath: String): SampleProject {
        if (relativePath !in files) throw NoSuchElementException("The sample holds no file '$relativePath': ${files.keys}")
        return SampleProject(files - relativePath)
    }

    /**
     * Returns a copy of this project with every file moved under [directory], so that one workspace
     * can hold several builds side by side. This project is unchanged.
     *
     * @param directory the directory relative to the workspace, with forward slashes and no trailing
     *   slash, for example `library`.
     * @return the new project description.
     * @throws IllegalArgumentException if [directory] is blank or ends with a slash.
     */
    fun under(directory: String): SampleProject {
        require(directory.isNotBlank() && !directory.endsWith("/")) { "A sample directory needs a non-blank name with no trailing slash: '$directory'" }
        return SampleProject(files.mapKeys { (relativePath, _) -> "$directory/$relativePath" })
    }

    /**
     * Returns a copy of this project in which [module], or the single-module project's root, also applies `java-test-fixtures`.
     * This project is unchanged. The copy holds:
     * - `id("java-test-fixtures")` in the module's `plugins {}` block, on the line before or after the convention plugin's, as
     *   [order] says;
     * - `"testFixturesApi"("org.junit.jupiter:junit-jupiter-api:5.11.4")`, a dependency only the fixtures bring, so a POM that
     *   lists it published them;
     * - `src/testFixtures/kotlin/sample/FixtureGreeter.kt`, a class with no KDoc and no explicit visibility, which explicit API
     *   mode and Dokka's undocumented-declaration report do not reach.
     *
     * @param module the module directory, which is also its project name; `null` for a single-module project.
     * @param order where the plugin stands; after the convention plugin by default.
     * @return the new project description.
     * @throws NoSuchElementException if the project holds no build script for [module].
     * @throws IllegalArgumentException if the script has no plain `id("bottools.kotlin-library")` or
     *   `id("bottools.published-library")` line to anchor on, as the root script of a multi-module sample, which says
     *   `apply false`, has not.
     */
    fun withTestFixtures(module: String? = null, order: FixturesOrder = FixturesOrder.AFTER_CONVENTION): SampleProject {
        val prefix = module?.let { "$it/" }.orEmpty()
        val scriptPath = "${prefix}build.gradle.kts"
        val script = files[scriptPath] ?: throw NoSuchElementException("The sample holds no file '$scriptPath': ${files.keys}")
        val anchor = requireNotNull(CONVENTION_PLUGIN_LINE.find(script)) {
            "The script '$scriptPath' has no plain bottools.kotlin-library or bottools.published-library line to anchor on"
        }
        val pluginLine = "    id(\"java-test-fixtures\")"
        val withPlugin = when (order) {
            FixturesOrder.BEFORE_CONVENTION -> script.replaceRange(anchor.range, "$pluginLine\n${anchor.value}")
            FixturesOrder.AFTER_CONVENTION -> script.replaceRange(anchor.range, "${anchor.value}\n$pluginLine")
        }
        return SampleProject(
            files + mapOf(
                scriptPath to withPlugin + FIXTURES_DEPENDENCY,
                "${prefix}src/testFixtures/kotlin/sample/FixtureGreeter.kt" to FIXTURE_GREETER,
            ),
        )
    }

    /** Where `java-test-fixtures` stands in a module's `plugins {}` block, relative to its convention plugin. */
    enum class FixturesOrder {
        /** On the line before the convention plugin's. */
        BEFORE_CONVENTION,

        /** On the line after the convention plugin's. */
        AFTER_CONVENTION,
    }

    /** The starting point of every project description, the factories and the paths of their files. */
    companion object {
        /** A project that holds no file yet. */
        val EMPTY: SampleProject = SampleProject(emptyMap())

        /** The path of the public class `sample.Greeter`, the main source of [kotlinLibrary]. */
        const val GREETER_PATH: String = "src/main/kotlin/sample/Greeter.kt"

        /** The test class of [kotlinLibrary], in the package of the component test set. */
        const val COMPONENT_TEST_CLASS: String = "com.spartanlabs.testing.component.bottools.sample.GreeterComponentTest"

        /** The path of [COMPONENT_TEST_CLASS]. */
        const val COMPONENT_TEST_PATH: String = "src/test/kotlin/com/spartanlabs/testing/component/bottools/sample/GreeterComponentTest.kt"

        /** The method of [COMPONENT_TEST_CLASS] that asserts the Kotlin metadata version of the compiled `sample.Greeter`. */
        const val METADATA_VERSION_TEST: String = "metadataVersionIsKotlin25"

        //region factories
        /**
         * A minimal single-module Kotlin library that applies only `id("bottools.kotlin-library")`
         * (no Kotlin plugin of its own, so the plugin classpath the build is run with holds the only
         * Kotlin Gradle plugin).
         *
         * It holds:
         * - `settings.gradle.kts`, which applies the foojay toolchain resolver, so the JDK the plugin
         *   compiles with is provided where the build runs on another Java, and names the root project;
         * - `build.gradle.kts` (the plugin, `group = "sample.bottools"`, `version = "1.0.0"`);
         * - `gradle.properties`;
         * - `config/detekt/detekt.yml`, the repository's configuration, which the plugin reads from the
         *   root project;
         * - the documented public class `sample.Greeter` at [GREETER_PATH];
         * - [COMPONENT_TEST_CLASS] at [COMPONENT_TEST_PATH], with one test of `Greeter` and the test
         *   [METADATA_VERSION_TEST].
         *
         * [withTestFixtures] gives it test fixtures.
         *
         * @param rootProjectName the root project's name, which also names the jar.
         * @return the project description.
         * @throws IllegalArgumentException if [rootProjectName] is blank.
         */
        fun kotlinLibrary(rootProjectName: String): SampleProject {
            require(rootProjectName.isNotBlank()) { "A sample project needs a non-blank root project name" }
            return SampleProject(
                mapOf(
                    "settings.gradle.kts" to settings(rootProjectName),
                    "build.gradle.kts" to KOTLIN_LIBRARY_BUILD_SCRIPT,
                    "gradle.properties" to GRADLE_PROPERTIES,
                    "config/detekt/detekt.yml" to DETEKT_CONFIG,
                    GREETER_PATH to GREETER,
                    COMPONENT_TEST_PATH to COMPONENT_TEST,
                ),
            )
        }

        /**
         * A minimal single-module published library that applies only
         * `id("bottools.published-library")`, which itself applies `bottools.kotlin-library`.
         *
         * It holds the files of [kotlinLibrary], with three differences:
         * - `build.gradle.kts` applies the published-library plugin and sets no group or version, since
         *   the plugin sets both;
         * - `gradle.properties` also switches Dokka to its V2 plugin mode, as the repository's does;
         * - the two theme files the plugin hands to every Dokka task
         *   (`docs/dokka/styles/dokka-styles.css` and `docs/brand/spartan-laboratories-logo.png`) are
         *   present as placeholders.
         *
         * @param rootProjectName the root project's name, which also names the published artifact.
         * @return the project description.
         * @throws IllegalArgumentException if [rootProjectName] is blank.
         */
        fun publishedLibrary(rootProjectName: String): SampleProject =
            SampleProject(
                kotlinLibrary(rootProjectName).files + mapOf(
                    "build.gradle.kts" to PUBLISHED_LIBRARY_BUILD_SCRIPT,
                    "gradle.properties" to GRADLE_PROPERTIES + DOKKA_V2_PROPERTIES,
                ) + DOKKA_THEME_FILES,
            )

        /**
         * A multi-module Kotlin library laid out as the repository is: the root project requests
         * `id("bottools.kotlin-library")` with `apply false`, so every module shares one Kotlin Gradle
         * plugin, and each module in [modules] applies it. The modules hold no source; a test adds each
         * module's files with [withFile].
         *
         * It holds:
         * - `settings.gradle.kts`, which applies the foojay toolchain resolver, names the root project
         *   and includes every module;
         * - the root `build.gradle.kts` (the plugin with `apply false`);
         * - `gradle.properties` and `config/detekt/detekt.yml`, the repository's configuration, both at
         *   the root;
         * - `<module>/build.gradle.kts` for each module (the plugin, `group = "sample.bottools"`,
         *   `version = "1.0.0"`).
         *
         * @param rootProjectName the root project's name.
         * @param modules the module directory names, which are also the project names; at least one.
         * @return the project description.
         * @throws IllegalArgumentException if [rootProjectName] is blank, [modules] is empty, or a module
         *   name is blank or given twice.
         */
        fun kotlinLibraryModules(rootProjectName: String, vararg modules: String): SampleProject =
            modules(rootProjectName, modules.toList(), "bottools.kotlin-library", KOTLIN_LIBRARY_BUILD_SCRIPT, GRADLE_PROPERTIES)

        /**
         * A multi-module published library laid out as the repository is: the root project requests
         * `id("bottools.published-library")` with `apply false`, and each module in [modules] applies it,
         * so each takes the plugin's group and version. The modules hold no source; a test adds each
         * module's files with [withFile].
         *
         * It holds the files of [kotlinLibraryModules] with that plugin in place of `bottools.kotlin-library`,
         * no group or version in the module scripts, `gradle.properties` that also switches Dokka to its V2
         * plugin mode, and the two Dokka theme placeholders at the root. [withTestFixtures] gives a module test
         * fixtures.
         *
         * @param rootProjectName the root project's name.
         * @param modules the module directory names, which are also the project names and the artifact ids;
         *   at least one.
         * @return the project description.
         * @throws IllegalArgumentException if [rootProjectName] is blank, [modules] is empty, or a module
         *   name is blank or given twice.
         */
        fun publishedLibraryModules(rootProjectName: String, vararg modules: String): SampleProject =
            SampleProject(
                modules(
                    rootProjectName,
                    modules.toList(),
                    "bottools.published-library",
                    PUBLISHED_LIBRARY_BUILD_SCRIPT,
                    GRADLE_PROPERTIES + DOKKA_V2_PROPERTIES,
                ).files + DOKKA_THEME_FILES,
            )

        private fun modules(
            rootProjectName: String,
            modules: List<String>,
            plugin: String,
            moduleScript: String,
            properties: String,
        ): SampleProject {
            require(rootProjectName.isNotBlank()) { "A sample project needs a non-blank root project name" }
            require(modules.isNotEmpty()) { "A multi-module sample needs at least one module" }
            require(modules.all { it.isNotBlank() }) { "A module needs a non-blank name: $modules" }
            require(modules.toSet().size == modules.size) { "A module is named twice: $modules" }
            return SampleProject(
                mapOf(
                    "settings.gradle.kts" to settings(rootProjectName, modules),
                    "build.gradle.kts" to multiModuleRootScript(plugin),
                    "gradle.properties" to properties,
                    "config/detekt/detekt.yml" to DETEKT_CONFIG,
                ) + modules.associate { "$it/build.gradle.kts" to moduleScript },
            )
        }
        //endregion

        //region shared files
        // Dokka copies both theme files without reading them, so a text placeholder is enough.
        private val DOKKA_THEME_FILES: Map<String, String> = mapOf(
            "docs/dokka/styles/dokka-styles.css" to "/* theme placeholder */\n",
            "docs/brand/spartan-laboratories-logo.png" to "placeholder\n",
        )
        //endregion

        //region script templates
        // One include line per module, none for a single-module project.
        private fun settings(rootProjectName: String, modules: List<String> = emptyList()): String =
            //language=kotlin
            """
            plugins {
                id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
            }

            rootProject.name = "$rootProjectName"
            """.trimIndent() + "\n" + modules.joinToString("") { "include(\"$it\")\n" }

        // The root requests the plugin without applying it, so every module shares one Kotlin Gradle plugin.
        private fun multiModuleRootScript(plugin: String): String =
            //language=kotlin
            """
            plugins {
                id("$plugin") apply false
            }
            """.trimIndent() + "\n"

        //language=kotlin
        private val KOTLIN_LIBRARY_BUILD_SCRIPT: String = """
            plugins {
                id("bottools.kotlin-library")
            }

            group = "sample.bottools"
            version = "1.0.0"
            """.trimIndent() + "\n"

        //language=kotlin
        private val PUBLISHED_LIBRARY_BUILD_SCRIPT: String = """
            plugins {
                id("bottools.published-library")
            }
            """.trimIndent() + "\n"

        // The nested builds' Gradle properties: the configuration cache on; file-system watching off, so the Gradle daemon
        // keeps no watch on a workspace's files between builds; the Kotlin compiler run inside the Gradle daemon's process,
        // with no Kotlin daemon of its own; and the Gradle daemon's heap capped at 2 GB and its class metadata (Metaspace)
        // at 1 GB.
        //language=Properties
        private val GRADLE_PROPERTIES: String = """
            org.gradle.configuration-cache=true
            org.gradle.vfs.watch=false
            kotlin.compiler.execution.strategy=in-process
            org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g
            """.trimIndent() + "\n"

        // The line withTestFixtures anchors on: a module's own convention plugin, never the root's `apply false`.
        //language=RegExp
        private val CONVENTION_PLUGIN_LINE: Regex = Regex("""(?m)^    id\("bottools\.(?:kotlin|published)-library"\)$""")

        //language=kotlin
        private val FIXTURES_DEPENDENCY: String = "\n" + """
            dependencies {
                "testFixturesApi"("org.junit.jupiter:junit-jupiter-api:5.11.4")
            }
            """.trimIndent() + "\n"

        //language=Properties
        private val DOKKA_V2_PROPERTIES: String = """
            org.jetbrains.dokka.experimental.gradle.pluginMode=V2Enabled
            org.jetbrains.dokka.experimental.gradle.pluginMode.noWarn=true
            """.trimIndent() + "\n"

        /** The repository's `config/detekt/detekt.yml`, comments included; a gating test keeps the two equal. */
        //language=yaml
        internal val DETEKT_CONFIG: String = """
            # Only the overrides live here: buildUponDefaultConfig keeps the rest of detekt's default rule set.
            # Three rules are switched on, each inactive by default:
            # - SuspendFunSwallowedCancellation needs type resolution, which the per-compilation tasks have (detektMain,
            #   detektTest and, in a module with test fixtures, detektTestFixtures); the convention plugin puts each on `check`.
            # - ForbiddenMethodCall is a source guard and needs type resolution as well; the plain `detekt` task drops it.
            # - ForbiddenImport is a source guard that reads import lines only, so every detekt task runs it.
            # Eleven default rules are loosened. Two of them:
            # - InjectDispatcher leaves test sources and test fixtures alone: a test may name the real dispatcher it runs on.
            # - MaxLineLength leaves comment lines alone: a KDoc table row cannot wrap.
            # The other nine, which test code trips, leave test fixtures (src/testFixtures) alone, as detekt's defaults leave
            # test sources alone: FunctionNaming, TooManyFunctions, MagicNumber, UnsafeCallOnNullableType,
            # ThrowingExceptionsWithoutMessageOrCause, TooGenericExceptionCaught, InstanceOfCheckForException, ForEachOnRange and
            # SpreadOperator. detekt's test paths stop at `**/test/**` and its siblings, and a list set here replaces the default
            # list, so each of the nine restates detekt's eight paths, keeps any other default entry and ends with
            # `**/testFixtures/**`. Neither source guard has an `excludes`: fixtures are held to both.
            coroutines:
              SuspendFunSwallowedCancellation:
                active: true
              InjectDispatcher:
                excludes: ['**/src/test/**', '**/src/testFixtures/**']

            complexity:
              TooManyFunctions:
                excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']

            exceptions:
              InstanceOfCheckForException:
                excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']
              ThrowingExceptionsWithoutMessageOrCause:
                excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']
              TooGenericExceptionCaught:
                excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']

            naming:
              FunctionNaming:
                excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']

            performance:
              ForEachOnRange:
                excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']
              SpreadOperator:
                excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']

            potential-bugs:
              UnsafeCallOnNullableType:
                excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/testFixtures/**']

            style:
              ForbiddenMethodCall:
                active: true
                # This list replaces detekt's five inactive defaults (print, println, the two BigDecimal constructors and
                # measureTimeMillis): it is everything the rule bans in this build. There is no `excludes`, so it reads every
                # source set the type-resolving tasks read, in every library module.
                methods:
                  - value: 'kotlin.mapCatching'
                    reason: 'It wraps its lambda in runCatching, which catches the caller''s cancellation around a suspend call. Use suspendCatching, or fold.'
                  - value: 'kotlin.recoverCatching'
                    reason: 'It wraps its lambda in runCatching, which catches the caller''s cancellation around a suspend call. Use suspendCatching, or fold.'
              ForbiddenImport:
                active: true
                # Only bottools-core's sources, in every source set: the pattern is matched against the file's path relative to the
                # root project directory, written ./bottools-core/src/<set>/kotlin/...
                includes: ['**/bottools-core/**']
                # One entry per name. There is no java.time or java.time.* entry: that would also ban OffsetDateTime, LocalTime and
                # ZoneId, and a star import is failed by detekt's default WildcardImport.
                forbiddenImports:
                  - value: 'java.time.Instant'
                    reason: 'bottools-core uses kotlin.time.Instant.'
                  - value: 'java.time.Clock'
                    reason: 'bottools-core uses kotlin.time.Clock.'
                  - value: 'java.time.Duration'
                    reason: 'bottools-core uses kotlin.time.Duration.'
              MagicNumber:
                excludes: ['**/test/**', '**/androidTest/**', '**/commonTest/**', '**/jvmTest/**', '**/androidUnitTest/**', '**/androidInstrumentedTest/**', '**/jsTest/**', '**/iosTest/**', '**/*.kts', '**/testFixtures/**']
              MaxLineLength:
                excludeCommentStatements: true
            """.trimIndent() + "\n"
        //endregion

        //region source templates
        //language=kotlin
        private val FIXTURE_GREETER: String = """
            package sample

            // No KDoc and no explicit visibility, on purpose: explicit API mode and Dokka's undocumented-declaration report do not reach test fixtures.
            class FixtureGreeter {
                fun greet(name: String): String = "Hello, " + name
            }
            """.trimIndent() + "\n"

        //language=kotlin
        private val GREETER: String = """
            package sample

            /** Greets by name. */
            public class Greeter {
                /** Returns the greeting for [name]. */
                public fun greet(name: String): String = "Hello, " + name
            }
            """.trimIndent() + "\n"

        //language=kotlin
        private val COMPONENT_TEST: String = """
            package com.spartanlabs.testing.component.bottools.sample

            import sample.Greeter
            import kotlin.test.Test
            import kotlin.test.assertContentEquals
            import kotlin.test.assertEquals

            class GreeterComponentTest {
                @Test
                fun greets() {
                    assertEquals("Hello, component", Greeter().greet("component"))
                }

                @Test
                fun $METADATA_VERSION_TEST() {
                    val metadata = Greeter::class.java.getAnnotation(Metadata::class.java)
                    assertContentEquals(intArrayOf(2, 5, 0), metadata.metadataVersion)
                }
            }
            """.trimIndent() + "\n"
        //endregion
    }
}
