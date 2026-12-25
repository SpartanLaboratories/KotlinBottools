plugins {
    id("bottools.published-library")
    `java-test-fixtures`
}

dependencies {
    // JDA is a plain requirement of the catalog's version, never a range.
    api(libs.jda)
    api(libs.kotlinx.coroutines.core)
    implementation(libs.jda.ktx)
    implementation(libs.kotlin.logging)
    implementation(libs.slf4j.api)
    testImplementation(libs.kotlinx.coroutines.test)
    // The suite of the stores' contract is in the test fixtures, which are never published.
    testFixturesApi(platform("org.junit:junit-bom:${BotToolsBuild.JUNIT_BOM_VERSION}"))
    testFixturesApi("org.junit.jupiter:junit-jupiter-api")
    testFixturesApi(kotlin("test"))
    testFixturesApi(libs.kotlinx.coroutines.test)
}

mavenPublishing {
    pom {
        name.set("BotTools core")
        description.set(
            "The command model, bot runtime, storage ports, settings and failure model of the BotTools Discord-bot library.",
        )
    }
}

// What two tests meet outside the module: the operator's table of logging events, which is in the root project's docs/,
// and a variable of the process's own environment.
tasks.withType<Test>().configureEach {
    val root = isolated.rootProject.projectDirectory
    systemProperty("bottools.root.dir", root.asFile.path)
    inputs.file(root.file("docs/logging-events.md"))
        .withPropertyName("loggingEventsTable")
        .withPathSensitivity(PathSensitivity.RELATIVE)
    environment("BOTTOOLS_TEST_TOKEN", "process.token")
}
