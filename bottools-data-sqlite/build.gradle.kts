plugins {
    id("bottools.published-library")
}

dependencies {
    api(project(":bottools-core"))
    testImplementation(libs.kotlinx.coroutines.test)
}

spartanBuild {
    pom {
        name = "BotTools SQLite storage"
        description =
            "SQLite storage for BotTools: every storage port on sqlite-jdbc, with migrations, backups and erasure."
    }
}
