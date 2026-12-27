plugins {
    id("bottools.published-library")
}

dependencies {
    api(project(":bottools-core"))
    api(project(":bottools-http"))
}

spartanBuild {
    pom {
        name = "BotTools plugins"
        description = "Ready-made BotTools plugins: reaction roles, math, weather, admin and feeds."
    }
}
