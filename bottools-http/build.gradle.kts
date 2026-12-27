plugins {
    id("bottools.published-library")
}

dependencies {
    api(project(":bottools-core"))
}

spartanBuild {
    pom {
        name = "BotTools HTTP"
        description = "The outbound HTTP call surface that BotTools stats providers and plugins program against."
    }
}
