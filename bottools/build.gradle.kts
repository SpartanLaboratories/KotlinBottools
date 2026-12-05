// The umbrella: the one coordinate a consumer depends on to get every feature module at one version. It has
// no source of its own; it re-exports the modules, pins each strictly, and publishes their sources and their
// API reference in its own jars.

plugins { id("bottools.published-library") }

val pin = version.toString()                      // the one version every pin and the metadata check read
val reexportedModuleSources: Configuration = configurations.create("reexportedModuleSources") {
    isCanBeConsumed = false; isCanBeResolved = true; isTransitive = false
}
dependencies {
    BotToolsBuild.FEATURE_MODULES.forEach { m ->
        api(project(":$m"))
        constraints { api("${BotToolsBuild.GROUP}:$m") { version { strictly(pin) } } }   // published in dependencyConstraints[]
        reexportedModuleSources(project(path = ":$m", configuration = "sourcesElements"))
        dokka(project(":$m"))
    }
}
dokka { dokkaSourceSets.configureEach { suppress.set(true) } }      // the umbrella has no API of its own

tasks.named<VerifyReleasableMetadata>(BotToolsBuild.VERIFY_RELEASABLE_METADATA_TASK) {
    strictEdges.putAll(BotToolsBuild.FEATURE_MODULES.associate { "${BotToolsBuild.GROUP}:$it" to pin })
}

//region the umbrella's jars and their guards
tasks.named<Jar>("sourcesJar") {
    dependsOn(reexportedModuleSources)
    from(provider { reexportedModuleSources.files.map(::zipTree) })
    exclude("META-INF/**"); duplicatesStrategy = DuplicatesStrategy.EXCLUDE
}

// Each guard takes its expectation from the modules' real source files, read at execution.
val root = isolated.rootProject.projectDirectory
val moduleSourceFiles = files(BotToolsBuild.FEATURE_MODULES.map { root.dir("$it/src/main/kotlin") }).asFileTree.matching { include("**/*.kt") }
val verifyUmbrellaSourcesJar = tasks.register<VerifyUmbrellaSourcesJar>("verifyUmbrellaSourcesJar") {
    archive.set(tasks.named<Jar>("sourcesJar").flatMap { it.archiveFile })
    modules.set(BotToolsBuild.FEATURE_MODULES)
    rootDirectory.set(root)
    sourceFiles.from(moduleSourceFiles)
    report.set(layout.buildDirectory.file("reports/umbrella-jars/verifyUmbrellaSourcesJar.txt"))
}
// vanniktech's javadoc jar task is a JavadocJar, which extends org.gradle.jvm.tasks.Jar, not the bundling Jar.
val verifyUmbrellaJavadocJar = tasks.register<VerifyUmbrellaJavadocJar>("verifyUmbrellaJavadocJar") {
    archive.set(tasks.named<org.gradle.jvm.tasks.Jar>("dokkaJavadocJar").flatMap { it.archiveFile })
    modules.set(BotToolsBuild.FEATURE_MODULES)
    rootDirectory.set(root)
    sourceFiles.from(moduleSourceFiles)
    report.set(layout.buildDirectory.file("reports/umbrella-jars/verifyUmbrellaJavadocJar.txt"))
}
tasks.named("check") { dependsOn(verifyUmbrellaSourcesJar, verifyUmbrellaJavadocJar) }
//endregion

mavenPublishing { pom { name.set("BotTools"); description.set("Umbrella: re-exports every BotTools module.") } }
