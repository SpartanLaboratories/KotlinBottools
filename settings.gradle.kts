pluginManagement {
    includeBuild("build-logic")
    // Kotlin, the serialization compiler plugin and Dokka equal the marker dependencies in build-logic/build.gradle.kts;
    // RootScriptsAgreementGatingTest checks it, so the root and the convention plugins load one plugin version.
    plugins {
        id("org.jetbrains.kotlin.jvm") version "2.5.0-RC"
        id("org.jetbrains.kotlin.plugin.serialization") version "2.5.0-RC"
        id("org.jetbrains.dokka") version "2.3.0"
    }
}

plugins {
    id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
}

rootProject.name = "KotlinBottools"

include(
    ":bottools-core", ":bottools-data-sqlite", ":bottools-http", ":bottools-stats", ":bottools-plugins", ":bottools",
)
