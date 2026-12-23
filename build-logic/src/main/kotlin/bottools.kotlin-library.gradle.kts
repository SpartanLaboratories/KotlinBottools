//region 2. Intended Function
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

// The convention every BotTools module applies: a Kotlin/JVM library in explicit API mode, compiled
// on the JDK toolchain to the Java floor at Kotlin 2.5, with its public API dumped and checked, detekt's
// type-resolving analysis on `check`, and the JUnit 5 test setup with one task per test set. It sets
// no group or version and publishes nothing: `bottools.published-library` adds those.

plugins {
    id("org.jetbrains.kotlin.jvm")
    `java-library`
    id("org.jetbrains.kotlinx.binary-compatibility-validator")
    id("dev.detekt")
}

repositories { mavenCentral() }

//region toolchain, language version and Java floor
kotlin {
    jvmToolchain(BotToolsBuild.JDK_TOOLCHAIN)
    explicitApi()
    compilerOptions {
        // 2.5 is the 2.5 compiler's default too; stating it keeps the build at 2.5 when a later compiler changes its default.
        languageVersion.set(KotlinVersion.KOTLIN_2_5)
        apiVersion.set(KotlinVersion.KOTLIN_2_5)
        jvmTarget.set(JvmTarget.fromTarget(BotToolsBuild.JAVA_FLOOR.toString()))
        // Limits the Java API the sources may use to the floor's; it must equal jvmTarget, which the plugin always passes.
        freeCompilerArgs.add("-Xjdk-release=${BotToolsBuild.JAVA_FLOOR}")
    }
}
// These two write org.gradle.jvm.version on the published apiElements and runtimeElements variants.
java {
    sourceCompatibility = JavaVersion.toVersion(BotToolsBuild.JAVA_FLOOR)
    targetCompatibility = JavaVersion.toVersion(BotToolsBuild.JAVA_FLOOR)
}
//endregion

//region public API dump
// A declaration that carries the experimental marker is left out of the module's api/*.api dump.
apiValidation { nonPublicMarkers.add(BotToolsBuild.EXPERIMENTAL_MARKER) }
//endregion

//region static analysis
detekt {
    // The config file holds only the overrides; detekt's default rule set stays under it.
    buildUponDefaultConfig = true
    config.setFrom(isolated.rootProject.projectDirectory.file("config/detekt/detekt.yml"))
}
// The plain `detekt` task, which the plugin joins to check, has no classpath and cannot run
// SuspendFunSwallowedCancellation. Each compilation's own task resolves types, so check depends on it
// by name: a compilation without its detekt task fails the configuration.
kotlin.target.compilations.configureEach {
    val detektTask = "detekt" + name.replaceFirstChar(Char::uppercaseChar)
    tasks.named("check") { dependsOn(detektTask) }
}
//endregion

//region tests
dependencies {
    testImplementation(platform("org.junit:junit-bom:${BotToolsBuild.JUNIT_BOM_VERSION}"))
    testImplementation("org.junit.jupiter:junit-jupiter")
    testImplementation(kotlin("test-junit5"))
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
    // logback is the tests' backend only; it must never reach a module's runtime classpath.
    testImplementation("ch.qos.logback:logback-classic:${BotToolsBuild.LOGBACK_VERSION}")
}

// `test` runs every test set; the seven tasks registered below each run one.
tasks.withType<Test>().configureEach { useJUnitPlatform() }
BotToolsBuild.registerTestSetTasks(project, sourceSets["test"].output.classesDirs, sourceSets["test"].runtimeClasspath)
//endregion
