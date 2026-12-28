//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

// The root project has no source. It builds the project-wide API reference, one Dokka aggregate over the
// feature modules, and checks that the aggregate holds a page for every module that has source.

plugins {
    base
    // The framework's two plugins and the serialization compiler plugin stand here, applied to nothing, so that the root and
    // the modules share one classloader with them and with the Dokka and Kotlin plugins the framework brings. Without them the
    // aggregate renders every module empty and the build still passes; verifyDocsAggregate guards the page.
    alias(spartan.plugins.build.jvm.library) apply false
    alias(spartan.plugins.build.publishing) apply false
    kotlin("plugin.serialization") version spartan.versions.kotlin apply false
    alias(spartan.plugins.dokka)
}

// The root applies no convention plugin, so it cannot read BotToolsBuild.FEATURE_MODULES; the list is written out here and a
// gating test keeps it equal to that constant.
val featureModules = listOf("bottools-core", "bottools-data-sqlite", "bottools-http", "bottools-stats", "bottools-plugins")
dependencies { featureModules.forEach { dokka(project(":$it")) } }

//region API reference
dokka {
    moduleName.set("BotTools")
    moduleVersion.set(provider { project(":bottools-core").version.toString() })   // all six share one version
    dokkaPublications.configureEach { failOnWarning.set(true) }
    pluginsConfiguration.html {
        customStyleSheets.from(file("docs/dokka/styles/dokka-styles.css"))
        customAssets.from(file("docs/brand/spartan-laboratories-logo.png"))
        footerMessage.set("&copy; 2026 Spartan Laboratories")
    }
}
//endregion

//region aggregate check
// The aggregate holds a page for every feature module that has source. The source trees are task inputs, read at execution, so
// adding a first source file to a module changes the check without a stale configuration-cache entry; only captured locals are used.
val moduleSources: Map<String, FileTree> = featureModules.associateWith { m ->
    fileTree(layout.projectDirectory.dir("$m/src/main/kotlin")) { include("**/*.kt") }
}
val verifyDocsAggregate = tasks.register("verifyDocsAggregate") {
    group = "verification"
    description = "Fails when the aggregated Dokka output lacks a page for a module that has source."
    val html = layout.buildDirectory.dir("dokka/html")
    val sources = moduleSources
    dependsOn("dokkaGeneratePublicationHtml")
    inputs.files(sources.values).withPropertyName("moduleSources").withPathSensitivity(PathSensitivity.RELATIVE)
    inputs.dir(html)
    doLast {
        val withSource = sources.filterValues { !it.isEmpty }.keys
        check(withSource.isNotEmpty()) { "$path: no feature module has source, nothing to check" }
        val missing = withSource.filterNot { File(html.get().asFile, "$it/index.html").isFile }
        check(missing.isEmpty()) { "$path: the aggregated Dokka output has no page for $missing (is the Kotlin plugin on the root classpath?)" }
    }
}
// This puts the root's aggregate and verifyDocsAggregate on the root's check. Each published module's check runs its own
// Dokka task, which the build framework's publishing plugin, applied by bottools.published-library, adds to check.
tasks.named("check") { dependsOn("dokkaGeneratePublicationHtml", verifyDocsAggregate) }
//endregion
