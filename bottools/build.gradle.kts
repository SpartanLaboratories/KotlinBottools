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
        constraints { api("$group:$m") { version { strictly(pin) } } }   // published in dependencyConstraints[]
        reexportedModuleSources(project(path = ":$m", configuration = "sourcesElements"))
        dokka(project(":$m"))
    }
}
dokka { dokkaSourceSets.configureEach { suppress.set(true) } }      // the umbrella has no API of its own

//region the umbrella's jars and their guards
tasks.named<Jar>("sourcesJar") {
    dependsOn(reexportedModuleSources)
    from(provider { reexportedModuleSources.files.map(::zipTree) })
    exclude("META-INF/**"); duplicatesStrategy = DuplicatesStrategy.EXCLUDE
}

spartanBuild {
    pom {
        name = "BotTools"
        description = "Umbrella: re-exports every BotTools module."
    }
    checks {
        releaseMetadata { strictPins.putAll(BotToolsBuild.FEATURE_MODULES.associate { "$group:$it" to pin }) }
        // Each guard takes its expectation from the modules' real source files.
        umbrellaJars { modules.addAll(BotToolsBuild.FEATURE_MODULES) }
    }
}
//endregion
