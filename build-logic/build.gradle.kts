//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.time.Duration
//endregion

plugins {
    // kotlin-dsl is safe here: this is a separate included build compiled on the build-script
    // classpath, not a library module (it is never published and never on a module's runtime).
    `kotlin-dsl`
}

// The marker artifact of a plugin of the catalog, as a dependency.
fun marker(plugin: Provider<PluginDependency>): Provider<String> =
    plugin.map { "${it.pluginId}:${it.pluginId}.gradle.plugin:${it.version}" }

dependencies {
    // Marker artifacts, so that the convention can apply the framework's plugins by id with no version. The Dokka and
    // the Maven publish plugin's give the convention the types of its `dokka` and `mavenPublishing` blocks.
    implementation(marker(spartan.plugins.build.jvm.library))
    implementation(marker(spartan.plugins.build.publishing))
    implementation(marker(spartan.plugins.dokka))
    implementation(marker(spartan.plugins.vanniktech.maven.publish))

    // Test - JUnit 5. kotlin-dsl applies java-gradle-plugin, which already adds gradleTestKit() and
    // the plugin-under-test metadata to the `test` source set, so nothing else is declared. Gradle 9
    // needs an explicit launcher for JUnit 5 in a plain `test` source set.
    testImplementation(platform(spartan.junit.bom))
    testImplementation("org.junit.jupiter:junit-jupiter")
    // kotlin.test's assertions, running on JUnit 5. Its version follows the Kotlin plugin that
    // kotlin-dsl applies to this build, not the JUnit BOM.
    testImplementation(kotlin("test-junit5"))
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}

//region build-logic's own test sets
// build-logic's tests follow the organisation's test sets: one package per set,
// com.spartanlabs.testing.<set>.bottools.buildlogic, and one task per set that has tests (there
// are no uat tests here, so there is no uatTest). This build applies no plugin of the build
// framework, so it registers its own tasks. Unlike a module's test-set task, each of these fails on
// an empty run: every one of them has tests, so an empty run means a broken filter or a lost test
// class.

// Read by the test harness: generated projects live here, not in @TempDir (Windows file locks).
val testKitProjects: String = layout.buildDirectory.dir("testkit/projects").get().asFile.absolutePath

// Read by the test harness: one TestKit directory, which is also the nested builds' Gradle user
// home, shared by every nested-build task, so only the first run downloads.
val testKitHome: String = layout.buildDirectory.dir("testkit/home").get().asFile.absolutePath

// Read by the test harness: this build's directory. The end-to-end tests copy its sources into a
// generated composite, and the gating tests read its scripts and plugin files.
val buildLogicDir: String = layout.projectDirectory.asFile.absolutePath

// Read by the test harness: the repository root, whose scripts, version catalog and workflows the
// gating and end-to-end tests read.
val repositoryRootDir: String = layout.projectDirectory.asFile.parentFile.absolutePath

// The nested-build tasks share that one TestKit home, and with the configuration cache Gradle runs
// tasks of one project at the same time. Gradle's cross-process locks keep a shared home
// consistent, but several nested daemons at once contend for its caches and for memory. Each
// nested-build task therefore takes this single-permit service, so Gradle runs them one after
// another.
abstract class TestKitHomeLock : BuildService<BuildServiceParameters.None>

val testKitHomeLock: Provider<TestKitHomeLock> =
    gradle.sharedServices.registerIfAbsent("testKitHomeLock", TestKitHomeLock::class) {
        maxParallelUsages = 1
    }

// The two properties, the lock and the timeout of every task that starts nested builds.
fun Test.configureNestedBuilds() {
    systemProperty("bottools.testkit.projects", testKitProjects)
    systemProperty("bottools.testkit.home", testKitHome)
    usesService(testKitHomeLock)
    // 30 minutes leaves room for a cold TestKit home on a slow network.
    timeout.set(Duration.ofMinutes(30))
}

// The gating tests compare the root scripts, the modules' build files, the version catalog,
// gradle.properties, the detekt configuration, the stability markers and the workflows with this
// build's own scripts and convention plugin, so the files they read are inputs of the tasks that
// run them. A directory is declared as a fileTree (inputs.dir fails the task when the directory is
// missing).
fun Test.readsRootScripts() {
    systemProperty("bottools.buildlogic.dir", buildLogicDir)
    systemProperty("bottools.root.dir", repositoryRootDir)
    inputs.files(
        "settings.gradle.kts", "build.gradle.kts",
        fileTree("src/main/kotlin") { include("*.gradle.kts") },
        "../settings.gradle.kts", "../build.gradle.kts", "../gradle/libs.versions.toml",
        "../gradle.properties",
        "../config/detekt/detekt.yml",
        fileTree("..") { include("bottools*/build.gradle.kts") },
        fileTree("../bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation"),
        fileTree("../.github/workflows") { include("*.yml") },
    ).withPropertyName("rootScripts").withPathSensitivity(PathSensitivity.RELATIVE)
}

fun registerBuildLogicTestSetTask(set: String, summary: String, startsNestedBuilds: Boolean): TaskProvider<Test> =
    tasks.register<Test>("${set}Test") {
        group = "verification"
        description = summary
        testClassesDirs = sourceSets.test.get().output.classesDirs
        classpath = sourceSets.test.get().runtimeClasspath // carries the plugin-under-test metadata
        useJUnitPlatform()
        filter {
            includeTestsMatching("com.spartanlabs.testing.$set.bottools.buildlogic.*")
            isFailOnNoMatchingTests = true
        }
        if (startsNestedBuilds) configureNestedBuilds()
    }

registerBuildLogicTestSetTask(
    "gating",
    "Gating - build-logic's pre-commit checks of the root scripts, the convention plugin's file and the workflows.",
    startsNestedBuilds = false,
).configure { readsRootScripts() }
registerBuildLogicTestSetTask(
    "component",
    "Component - the fixtures check and its scan, and the test harness, in isolation.",
    startsNestedBuilds = false,
)
registerBuildLogicTestSetTask(
    "integration",
    "Integration - TestKit checks of the convention plugin (nested builds; first run needs the network).",
    startsNestedBuilds = true,
)
registerBuildLogicTestSetTask(
    "deterministic",
    "Deterministic - pure checks of the feature modules' list and of the test-fixtures scan.",
    startsNestedBuilds = false,
)
registerBuildLogicTestSetTask(
    "e2e",
    "End-to-end - the included-build path, the Dokka aggregation, the strict pins and the Maven Local publication (nested builds; first run needs the network).",
    startsNestedBuilds = true,
).configure {
    systemProperty("bottools.buildlogic.dir", buildLogicDir)
    systemProperty("bottools.root.dir", repositoryRootDir)
    // The tests copy this build's files into a generated composite and read blocks of the root
    // scripts, so all of them are inputs of the task.
    inputs.files("settings.gradle.kts", "build.gradle.kts", "../settings.gradle.kts", "../build.gradle.kts")
        .withPropertyName("compositeScripts").withPathSensitivity(PathSensitivity.RELATIVE)
    inputs.dir("src/main").withPropertyName("buildLogicSources").withPathSensitivity(PathSensitivity.RELATIVE)
}
registerBuildLogicTestSetTask(
    "nonfunctional",
    "Non-functional - configuration-cache reuse of the convention plugin (nested builds; first run needs the network), the project site's accessibility and the header rules of the site's and the API reference's stylesheets.",
    startsNestedBuilds = true,
).configure {
    systemProperty("bottools.root.dir", repositoryRootDir)
    // The site's accessibility tests read the hand-written pages, look up the brand files the pages
    // name and the modules' Kotlin sources behind their API links, and the header tests read the
    // stylesheets of the site and of the API reference, so all of them are inputs of the task.
    inputs.files(
        fileTree("../website") { include("*.html") },
        fileTree("../docs/brand"),
        fileTree("..") { include("bottools*/src/main/kotlin/**/*.kt") },
    ).withPropertyName("sitePages").withPathSensitivity(PathSensitivity.RELATIVE)
    inputs.files("../website/assets/styles.css", "../docs/dokka/styles/dokka-styles.css")
        .withPropertyName("headerStylesheets").withPathSensitivity(PathSensitivity.RELATIVE)
}

// `test` is the fast aggregate and build-logic's pre-commit gate: the sets that start no nested
// build. It fails on an empty run too.
tasks.named<Test>("test") {
    readsRootScripts()
    useJUnitPlatform()
    filter {
        includeTestsMatching("com.spartanlabs.testing.gating.bottools.buildlogic.*")
        includeTestsMatching("com.spartanlabs.testing.component.bottools.buildlogic.*")
        includeTestsMatching("com.spartanlabs.testing.deterministic.bottools.buildlogic.*")
        isFailOnNoMatchingTests = true
    }
}
//endregion
