plugins {
    id("bottools.published-library")
    id("org.jetbrains.kotlin.plugin.serialization")
}

dependencies {
    api(project(":bottools-core"))
    api(project(":bottools-http"))
    implementation(libs.kotlinx.serialization.json)
}

mavenPublishing {
    pom {
        name.set("BotTools stats")
        description.set("The BotTools game-statistics framework: provider SPI, account links, match tracker and game news.")
    }
}
