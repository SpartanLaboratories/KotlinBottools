plugins {
    id("bottools.published-library")
    id("org.jetbrains.kotlin.plugin.serialization")
}

dependencies {
    api(project(":bottools-core"))
    api(project(":bottools-http"))
    implementation(libs.kotlinx.serialization.json)
}

spartanBuild {
    pom {
        name = "BotTools stats"
        description =
            "The BotTools game-statistics framework: provider SPI, account links, match tracker and game news."
    }
}
