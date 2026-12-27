//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.time.Duration
//endregion

plugins {
    // kotlin-dsl is safe here: this is a separate included build compiled on the build-script
    // classpath, not a library module (it is never published and never on a module's runtime).
    `kotlin-dsl`
}

dependencies {
    // Plugin marker artifacts, so the convention plugins can apply these by id with no version.
    implementation("org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin:2.5.0-RC")
    implementation("org.jetbrains.kotlin.plugin.serialization:org.jetbrains.kotlin.plugin.serialization.gradle.plugin:2.5.0-RC")
    implementation("org.jetbrains.dokka:org.jetbrains.dokka.gradle.plugin:2.3.0")
    implementation("com.vanniktech.maven.publish:com.vanniktech.maven.publish.gradle.plugin:0.37.0")
    implementation("org.jetbrains.kotlinx.binary-compatibility-validator:org.jetbrains.kotlinx.binary-compatibility-validator.gradle.plugin:0.18.2")
    // Exact version: a pre-release. A bump goes with the seeded-violation test.
    implementation("dev.detekt:dev.detekt.gradle.plugin:2.0.0-alpha.6")

    // Test - JUnit 5. kotlin-dsl applies java-gradle-plugin, which already adds gradleTestKit() and
    // the plugin-under-test metadata to the `test` source set, so nothing else is declared. Gradle 9
    // needs an explicit launcher for JUnit 5 in a plain `test` source set. No version catalog:
    // literal coordinates.
    testImplementation(platform("org.junit:junit-bom:5.11.4"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    // kotlin.test's assertions, running on JUnit 5. Its version follows the Kotlin plugin that
    // kotlin-dsl applies to this build, not the JUnit BOM.
    testImplementation(kotlin("test-junit5"))
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}

//region build-logic's own test sets
// build-logic's tests follow the organisation's test sets: one package per set,
// com.spartanlabs.testing.<set>.bottools.buildlogic, and one task per set that has tests (there
// are no uat tests here, so there is no uatTest). The modules' own task registration is not used
// here: a build's own classes are not on its build script's classpath. Unlike a module's test-set
// task, each of these fails on an empty run: every one of them has tests, so an empty run means a
// broken filter or a lost test class.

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

// The gating tests compare the root scripts, the modules' build files, the version catalog, the
// detekt configuration, the stability markers and the workflows with this build's own scripts and
// convention plugins, so the files they read are inputs of the tasks that run them. A directory is
// declared as a fileTree (inputs.dir fails the task when the directory is missing).
fun Test.readsRootScripts() {
    systemProperty("bottools.buildlogic.dir", buildLogicDir)
    systemProperty("bottools.root.dir", repositoryRootDir)
    inputs.files(
        "settings.gradle.kts", "build.gradle.kts",
        fileTree("src/main/kotlin") { include("*.gradle.kts") },
        "../settings.gradle.kts", "../build.gradle.kts", "../gradle/libs.versions.toml",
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
    "Gating - build-logic's pre-commit checks of the root scripts, the convention plugin files and the workflows.",
    startsNestedBuilds = false,
).configure { readsRootScripts() }
registerBuildLogicTestSetTask(
    "component",
    "Component - the build's constants, scans and check tasks in isolation.",
    startsNestedBuilds = false,
)
registerBuildLogicTestSetTask(
    "integration",
    "Integration - TestKit checks of the convention plugins (nested builds; first run needs the network).",
    startsNestedBuilds = true,
)
registerBuildLogicTestSetTask(
    "deterministic",
    "Deterministic - pure checks of the build's constants and test-set list.",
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
    "Non-functional - configuration-cache reuse of the convention plugins (nested builds; first run needs the network), the project site's accessibility and the header rules of the site's and the API reference's stylesheets.",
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
