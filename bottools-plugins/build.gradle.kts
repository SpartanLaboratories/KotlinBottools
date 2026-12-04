plugins {
    id("bottools.published-library")
}

dependencies {
    api(project(":bottools-core"))
    api(project(":bottools-http"))
}

mavenPublishing {
    pom {
        name.set("BotTools plugins")
        description.set("Ready-made BotTools plugins: reaction roles, math, weather, admin and feeds.")
    }
}
