plugins {
    id("bottools.published-library")
}

dependencies {
    api(project(":bottools-core"))
}

mavenPublishing {
    pom {
        name.set("BotTools HTTP")
        description.set("The outbound HTTP call surface that BotTools stats providers and plugins program against.")
    }
}
