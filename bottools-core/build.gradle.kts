plugins {
    id("bottools.published-library")
}

dependencies {
    // JDA is a plain requirement of the catalog's version, never a range.
    api(libs.jda)
    api(libs.kotlinx.coroutines.core)
    implementation(libs.jda.ktx)
    implementation(libs.kotlin.logging)
    implementation(libs.slf4j.api)
    testImplementation(libs.kotlinx.coroutines.test)
}

mavenPublishing {
    pom {
        name.set("BotTools core")
        description.set(
            "The command model, bot runtime, storage ports, settings and failure model of the BotTools Discord-bot library.",
        )
    }
}
