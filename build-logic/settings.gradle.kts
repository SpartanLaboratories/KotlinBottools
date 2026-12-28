// A standalone build that holds the one convention every BotTools module applies, included by the root settings through
// pluginManagement { includeBuild("build-logic") }.

dependencyResolutionManagement {
    repositories {
        mavenCentral()
        gradlePluginPortal()
    }
    // The build framework's version, equal to the root settings' line; RootScriptsAgreementGatingTest checks it.
    versionCatalogs { create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.1") } }
}

rootProject.name = "bottools-build-logic"
