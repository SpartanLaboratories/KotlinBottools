plugins {
    id("bottools.published-library")
    `java-test-fixtures`
}

dependencies {
    // JDA is a plain requirement of the catalog's version, never a range.
    api(libs.jda)
    api(libs.kotlinx.coroutines.core)
    api(libs.spartan.markers.core)
    implementation(libs.jda.ktx)
    implementation(libs.kotlin.logging)
    implementation(libs.slf4j.api)
    testImplementation(libs.kotlinx.coroutines.test)
    // The tests read what is logged, so they compile against the tests' logging backend.
    testImplementation(spartan.logback.classic)
    // The suite of the stores' contract is in the test fixtures, which are never published.
    testFixturesApi(platform(spartan.junit.bom))
    testFixturesApi("org.junit.jupiter:junit-jupiter-api")
    testFixturesApi(kotlin("test"))
    testFixturesApi(libs.kotlinx.coroutines.test)
}

spartanBuild {
    pom {
        name = "BotTools core"
        description =
            "The command model, bot runtime, storage ports, settings and failure model of the BotTools Discord-bot library."
    }
}

// What three tests meet outside the module's classes: the operator's table of logging events, which is in the root
// project's docs/, the module's own ABI dump, and a variable of the process's own environment.
tasks.withType<Test>().configureEach {
    val root = isolated.rootProject.projectDirectory
    systemProperty("bottools.root.dir", root.asFile.path)
    inputs.file(root.file("docs/logging-events.md"))
        .withPropertyName("loggingEventsTable")
        .withPathSensitivity(PathSensitivity.RELATIVE)
    inputs.file(layout.projectDirectory.file("api/bottools-core.api"))
        .withPropertyName("apiDump")
        .withPathSensitivity(PathSensitivity.RELATIVE)
    // A build that also writes the dump writes it first.
    mustRunAfter("apiDump")
    environment("BOTTOOLS_TEST_TOKEN", "process.token")
}
