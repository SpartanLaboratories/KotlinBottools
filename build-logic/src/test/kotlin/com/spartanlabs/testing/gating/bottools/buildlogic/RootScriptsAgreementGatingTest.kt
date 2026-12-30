package com.spartanlabs.testing.gating.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import BotToolsBuild
import com.spartanlabs.testing.support.bottools.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.bottools.buildlogic.ModuleSource
import com.spartanlabs.testing.support.bottools.buildlogic.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Gating tests - the repository's scripts that must agree with each other and with build-logic do: both
 * settings scripts import the build framework's catalog at one version; the root's `gradle.properties` holds the
 * group and one version, and no build script sets another; the modules resolve from Maven Central alone, named in
 * the settings; the modules the settings include and the folders hold are `BotToolsBuild.FEATURE_MODULES` and the
 * umbrella, and the modules the root aggregates for Dokka are the feature modules alone; every module applies the
 * published-library plugin; the umbrella pins every feature module strictly and has its pins and its jars checked;
 * the version catalog pins the library versions written out here; the experimental marker the build names exists;
 * and the detekt configuration holds the two source guards and the rule on the order of declarations, loosens two
 * default rules no further than comment lines and test sources and test fixtures, leaves test fixtures alone in
 * nine rules that test code trips, and the sample projects write it unchanged.
 *
 * It reads the files themselves and starts no build. The Gradle scripts are read with their `//` line comments taken
 * out, and the rules of the detekt configuration with its `#` comment lines taken out. The version catalog and the
 * marker's source are read as written, and so is the detekt configuration where it is matched or compared whole.
 */
class RootScriptsAgreementGatingTest {

    private val rootDir: Path = Path.of(checkNotNull(System.getProperty(ModuleSource.ROOT_PROPERTY)) { "${ModuleSource.ROOT_PROPERTY} is not set" })
    private val buildLogicDir: Path =
        Path.of(checkNotNull(System.getProperty(BuildLogicSource.SOURCE_PROPERTY)) { "${BuildLogicSource.SOURCE_PROPERTY} is not set" })

    private val settings: String = uncommented(ModuleSource.rootFile("settings.gradle.kts").getOrThrow())
    private val rootScript: String = uncommented(ModuleSource.rootFile("build.gradle.kts").getOrThrow())
    private val buildLogicSettings: String = uncommented(Files.readString(buildLogicDir.resolve("settings.gradle.kts")))
    private val detektFile: String = ModuleSource.rootFile("config/detekt/detekt.yml").getOrThrow().replace("\r", "")
    private val detektConfig: String = withoutHashComments(detektFile)

    private val modules: List<String> = BotToolsBuild.FEATURE_MODULES + BotToolsBuild.UMBRELLA

    // Every script that could set a value for a module, by name: the root's, the modules' and the convention's.
    private val buildScripts: Map<String, String> =
        modules.associate { "$it/build.gradle.kts" to uncommented(Files.readString(rootDir.resolve("$it/build.gradle.kts"))) } +
            mapOf("build.gradle.kts" to rootScript, CONVENTION to uncommented(Files.readString(buildLogicDir.resolve("src/main/kotlin/$CONVENTION"))))

    //region the framework's catalog, the group and the version, the repositories
    // The version of each import of the framework's catalog in a settings script.
    private fun catalogVersions(script: String): List<String> =
        Regex(/*language=RegExp*/ """from\("io\.github\.spartanlaboratories:build-catalog:([^":]+)"\)""").findAll(script)
            .map { it.groupValues[1] }.toList()

    @Test
    fun `both settings scripts import the same build-catalog version, each once`() {
        val scripts = mapOf("settings.gradle.kts" to settings, "build-logic/settings.gradle.kts" to buildLogicSettings)
        val versions = scripts.mapValues { (name, script) ->
            assertEquals(1, Regex("build-catalog").findAll(script).count(), "$name does not name build-catalog once")
            assertNotNull(catalogVersions(script).singleOrNull(), "$name does not import the build framework's catalog")
        }

        assertEquals(1, versions.values.toSet().size, "the settings scripts import different versions: $versions")
    }

    @Test
    fun `the root's gradle properties hold the group and one version`() {
        val lines = ModuleSource.rootFile("gradle.properties").getOrThrow().replace("\r", "").lines()

        assertEquals(listOf("group=io.github.spartanlaboratories"), lines.filter { it.startsWith("group") })
        assertEquals(1, lines.count { Regex(/*language=RegExp*/ """\s*version\s*[=:]\s*\S+""").matches(it) }, lines.joinToString("\n"))
    }

    @Test
    fun `no build script sets a group, a version or coordinates`() {
        buildScripts.forEach { (name, script) ->
            // An assignment or a setter call. `group = "verification"` is a task's group, not a module's.
            val set = Regex(/*language=RegExp*/ """\b(?:version\s*=(?!=)|group\s*=(?!=)(?!\s*"verification")|(?:setGroup|setVersion|coordinates)\s*\().*""")
                .findAll(script).map { it.value }.toList()

            assertEquals(emptyList(), set, name)
        }
    }

    @Test
    fun `the settings resolve the modules from Maven Central alone, and no build script declares a repository`() {
        val resolution = uncommented(ModuleSource.rootBlock("settings.gradle.kts", "dependencyResolutionManagement").getOrThrow())
        assertEquals(1, Regex("repositories").findAll(resolution).count(), resolution)
        assertTrue("repositories { mavenCentral() }" in resolution, resolution)

        buildScripts.forEach { (name, script) ->
            listOf("repositories", "mavenLocal").forEach { word -> assertFalse(word in script, "$name holds '$word'") }
        }
    }
    //endregion

    //region modules
    @Test
    fun `the settings include the feature modules and the umbrella`() {
        // Each include(...) statement, at a line's start or after a semicolon, then each quoted name without its colon.
        val included = Regex(/*language=RegExp*/ """(?m)(?:^|;)\s*include\(([^)]*)\)""").findAll(settings)
            .flatMap { statement -> Regex(/*language=RegExp*/ """":?([\w-]+)"""").findAll(statement.groupValues[1]).map { it.groupValues[1] } }
            .toList()

        assertEquals(modules, included)
        assertFalse("projectDir" in settings, "the settings move a project away from its folder")
    }

    @Test
    fun `the root aggregates the feature modules`() {
        // The names quoted in the root's `val featureModules = listOf(...)`, in the order written.
        val literal = assertNotNull(Regex(/*language=RegExp*/ """(?m)^val featureModules = listOf\(([^)]*)\)""").find(rootScript), "no featureModules list")
        val listed = Regex(/*language=RegExp*/ """"([\w-]+)"""").findAll(literal.groupValues[1]).map { it.groupValues[1] }.toList()

        assertEquals(BotToolsBuild.FEATURE_MODULES, listed)
        assertTrue(
            // `${'$'}` writes a literal dollar sign: in a raw string a bare one before a name starts a template.
            Regex(/*language=RegExp*/ """featureModules\.forEach\s*\{\s*dokka\(project\(":\${'$'}it"\)\)\s*\}""").containsMatchIn(rootScript),
            "the root does not aggregate featureModules with dokka(project(...))",
        )
    }

    @Test
    fun `each module's folder exists under its artifact id and its build file applies the published-library plugin`() {
        modules.forEach { module ->
            val buildFile = rootDir.resolve("$module/build.gradle.kts")
            assertTrue(Files.isRegularFile(buildFile), "no $module/build.gradle.kts")
            assertTrue(
                // The plugin's id(...) request, at the start of a line or right after `plugins {`.
                Regex(/*language=RegExp*/ """(?m)^\s*(?:plugins\s*\{\s*)?id\("bottools\.published-library"\)""")
                    .containsMatchIn(uncommented(Files.readString(buildFile))),
                "$module does not apply bottools.published-library",
            )
        }
    }
    //endregion

    //region the umbrella
    @Test
    fun `the umbrella pins every feature module strictly and hands them all to the checks of its pins and its jars`() {
        val umbrella = buildScripts.getValue("${BotToolsBuild.UMBRELLA}/build.gradle.kts").replace("\r", "")
        // The body of the loop over the feature modules in `dependencies`, up to its closing brace. `${'$'}` writes a
        // literal dollar sign.
        val perModule = Regex(/*language=RegExp*/ """(?ms)^ {4}BotToolsBuild\.FEATURE_MODULES\.forEach \{ m ->$(.*?)^ {4}\}""").find(umbrella)?.groupValues?.get(1)

        assertNotNull(perModule, umbrella)
        assertTrue("""constraints { api("${'$'}group:${'$'}m") { version { strictly(pin) } } }""" in perModule, perModule)
        assertTrue("""releaseMetadata { strictPins.putAll(BotToolsBuild.FEATURE_MODULES.associate { "${'$'}group:${'$'}it" to pin }) }""" in umbrella, umbrella)
        assertTrue("umbrellaJars { modules.addAll(BotToolsBuild.FEATURE_MODULES) }" in umbrella, umbrella)
    }
    //endregion

    //region the version catalog and the experimental marker
    @Test
    fun `the version catalog holds the planned library versions`() {
        val catalog = ModuleSource.rootFile("gradle/libs.versions.toml").getOrThrow()
        // The versions section ends at the next `[`; each line of it that reads name = "version" is one entry.
        val versions = catalog.substringAfter("[versions]").substringBefore("[").lines()
            .mapNotNull { Regex(/*language=RegExp*/ """^\s*([\w-]+)\s*=\s*"([^"]+)"""").find(it) }
            .associate { it.groupValues[1] to it.groupValues[2] }

        assertEquals(PLANNED_VERSIONS, versions)
    }

    @Test
    fun `the experimental marker the build names exists in the core module and declares its package`() {
        val packageName = BotToolsBuild.EXPERIMENTAL_MARKER.substringBeforeLast('.')
        val simpleName = BotToolsBuild.EXPERIMENTAL_MARKER.substringAfterLast('.')
        val source = rootDir.resolve("bottools-core/src/main/kotlin/${packageName.replace('.', '/')}/$simpleName.kt")

        assertTrue(Files.isRegularFile(source), "no $source")
        assertTrue(Regex(/*language=RegExp*/ """(?m)^package ${Regex.escape(packageName)}$""").containsMatchIn(Files.readString(source).replace("\r", "")))
    }
    //endregion

    //region the detekt configuration
    @Test
    fun `the detekt configuration holds the call ban`() {
        val rule = ruleOf(detektConfig, "style", "ForbiddenMethodCall")

        assertTrue("    active: true" in rule.lines(), rule)
        assertEquals(listOf("kotlin.mapCatching", "kotlin.recoverCatching"), values(rule))
        assertEquals(2, reasons(rule).count { it.isNotBlank() }, rule)
        assertFalse(Regex(/*language=RegExp*/ """(?m)^\s+(includes|excludes):""").containsMatchIn(rule), rule)
    }

    @Test
    fun `the detekt configuration holds the java time import guard`() {
        val rule = ruleOf(detektConfig, "style", "ForbiddenImport")

        assertTrue("    active: true" in rule.lines(), rule)
        assertTrue("    includes: ['**/$GUARDED_MODULE/**']" in rule.lines(), rule)
        assertEquals(listOf("java.time.Instant", "java.time.Clock", "java.time.Duration"), values(rule))
        assertEquals(3, reasons(rule).count { it.isNotBlank() }, rule)
        assertFalse(Regex(/*language=RegExp*/ """(?m)^\s+excludes:""").containsMatchIn(rule), rule)
    }

    @Test
    fun `the detekt configuration switches the rule on the order of declarations on, for every source`() =
        assertEquals("    active: true", ruleOf(detektConfig, "potential-bugs", "PropertyUsedBeforeDeclaration"))

    @Test
    fun `the import guard names a folder that exists`() {
        assertTrue(Files.isDirectory(rootDir.resolve(GUARDED_MODULE)), "no $GUARDED_MODULE folder")
        assertTrue(GUARDED_MODULE in BotToolsBuild.FEATURE_MODULES, BotToolsBuild.FEATURE_MODULES.toString())
    }

    @Test
    fun `the detekt configuration exempts comment lines alone from the line limit`() =
        assertEquals("    excludeCommentStatements: true", ruleOf(detektConfig, "style", "MaxLineLength"))

    @Test
    fun `the detekt configuration exempts test sources and test fixtures alone from the dispatcher rule`() =
        assertEquals("    excludes: ['**/src/test/**', '**/src/testFixtures/**']", ruleOf(detektConfig, "coroutines", "InjectDispatcher"))

    @Test
    fun `the nine rules that test code trips restate detekt's test paths and add the test fixtures`() {
        FIXTURES_EXEMPT_RULES.forEach { (ruleSet, rule) ->
            // detekt's default list for MagicNumber also holds `**/*.kts`, and a list set in the file replaces the
            // default one.
            val kts = if (rule == "MagicNumber") listOf("'**/*.kts'") else emptyList()
            val expected = "    excludes: [" + (DETEKT_TEST_PATHS + kts + "'**/testFixtures/**'").joinToString(", ") + "]"

            assertEquals(expected, ruleOf(detektConfig, ruleSet, rule), "$ruleSet>$rule")
        }
    }

    @Test
    fun `test fixtures are left alone in those ten rules and in no other`() {
        val fixturesLines = detektConfig.lines().filter { "testFixtures" in it }
        assertEquals(10, fixturesLines.size, fixturesLines.joinToString("\n"))

        (FIXTURES_EXEMPT_RULES + ("coroutines" to "InjectDispatcher")).forEach { (ruleSet, rule) ->
            assertEquals(1, ruleOf(detektConfig, ruleSet, rule).lines().count { "testFixtures" in it }, "$ruleSet>$rule")
        }
    }

    @Test
    fun `the detekt configuration holds one block per rule set`() {
        // Any unindented key, whatever follows it on its line, so that a second block written `style: {}` is seen too.
        val topLevelKeys = Regex(/*language=RegExp*/ """(?m)^([^\s#:][^:\n]*):""").findAll(detektConfig).map { it.groupValues[1] }.toList()

        assertEquals(topLevelKeys.distinct(), topLevelKeys, detektConfig)
        assertEquals(1, topLevelKeys.count { it == "style" }, detektConfig)
    }

    @Test
    fun `the sample projects write the repository's detekt configuration`() =
        assertEquals(detektFile, SampleProject.DETEKT_CONFIG.replace("\r", ""))
    //endregion

    private companion object {
        // The convention's script, in build-logic's src/main/kotlin.
        const val CONVENTION: String = "bottools.published-library.gradle.kts"

        // The library versions the version catalog pins, written out.
        val PLANNED_VERSIONS: Map<String, String> = mapOf(
            "jda" to "6.7.0",
            "jda-ktx" to "0.15.0",
            "kotlinx-coroutines" to "1.11.0",
            "kotlinx-serialization" to "1.13.0",
            "kotlin-logging" to "8.0.7",
            "slf4j" to "2.0.19",
            "spartan-markers" to "1.0.0",
        )

        // The text with every line comment taken out, so that a version or a name in a comment cannot satisfy a check.
        // The group is the line up to its comment: characters other than a quote, a slash or a line end; whole string
        // literals with their escapes, so that a `//` inside a string is kept; and a slash no second slash follows.
        // Its quantifier is possessive: what the group has matched is not given back.
        fun uncommented(text: String): String =
            Regex(/*language=RegExp*/ """(?m)^((?:[^"/\r\n]|"(?:[^"\\\r\n]|\\.)*"|/(?!/))*+)//.*$""").replace(text) { it.groupValues[1] }

        // The one module the import guard reads.
        const val GUARDED_MODULE: String = "bottools-core"

        // detekt 2.0.0-alpha.7's eight default test paths, written out: an independent oracle of its default
        // configuration.
        val DETEKT_TEST_PATHS: List<String> = listOf(
            "'**/test/**'",
            "'**/androidTest/**'",
            "'**/commonTest/**'",
            "'**/jvmTest/**'",
            "'**/androidUnitTest/**'",
            "'**/androidInstrumentedTest/**'",
            "'**/jsTest/**'",
            "'**/iosTest/**'",
        )

        // The nine default rules that test code trips, by rule set, each of which also leaves test fixtures alone.
        val FIXTURES_EXEMPT_RULES: List<Pair<String, String>> = listOf(
            "naming" to "FunctionNaming",
            "complexity" to "TooManyFunctions",
            "style" to "MagicNumber",
            "potential-bugs" to "UnsafeCallOnNullableType",
            "exceptions" to "ThrowingExceptionsWithoutMessageOrCause",
            "exceptions" to "TooGenericExceptionCaught",
            "exceptions" to "InstanceOfCheckForException",
            "standard-library" to "ForEachOnRange",
            "performance" to "SpreadOperator",
        )

        // The text with every `#` comment line taken out, so that a name in a comment cannot satisfy a check.
        fun withoutHashComments(text: String): String =
            text.lineSequence().filterNot { it.trimStart().startsWith("#") }.joinToString("\n")

        // The lines under one rule of a rule set's block: those indented deeper than the rule's own line.
        fun ruleOf(config: String, ruleSet: String, rule: String): String =
            // The newline put before the text lets a rule set on its first line be found like any other.
            "\n$config".substringAfter("\n$ruleSet:\n", missingDelimiterValue = "")
                .lineSequence()
                .takeWhile { it.isBlank() || it.startsWith(" ") }
                .dropWhile { it != "  $rule:" }
                .drop(1)
                .takeWhile { it.startsWith("    ") }
                .joinToString("\n")

        // The quoted text of every `- value:` entry of a rule, in the file's order.
        fun values(rule: String): List<String> =
            Regex(/*language=RegExp*/ """(?m)^\s+- value: '([^']*)'$""").findAll(rule).map { it.groupValues[1] }.toList()

        // The quoted text of every `reason:` entry of a rule; a doubled quote is YAML's escaped quote.
        fun reasons(rule: String): List<String> =
            Regex(/*language=RegExp*/ """(?m)^\s+reason: '((?:[^']|'')*)'$""").findAll(rule).map { it.groupValues[1] }.toList()
    }
}
