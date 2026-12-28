pluginManagement {
    includeBuild("build-logic")
    repositories {
        mavenCentral()
        gradlePluginPortal()
    }
}

plugins {
    id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
}

dependencyResolutionManagement {
    repositories { mavenCentral() }
    // The build framework's version: here and in build-logic/settings.gradle.kts, kept equal by
    // RootScriptsAgreementGatingTest. Its catalog names the versions of Kotlin, Dokka, detekt, JUnit and the tests'
    // Logback.
    versionCatalogs { create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.1") } }
}

rootProject.name = "KotlinBottools"

include(
    ":bottools-core", ":bottools-data-sqlite", ":bottools-http", ":bottools-stats", ":bottools-plugins", ":bottools",
)
