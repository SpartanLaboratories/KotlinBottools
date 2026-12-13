plugins {
    id("bottools.published-library")
}

dependencies {
    api(project(":bottools-core"))
    testImplementation(libs.kotlinx.coroutines.test)
}

mavenPublishing {
    pom {
        name.set("BotTools SQLite storage")
        description.set("SQLite storage for BotTools: every storage port on sqlite-jdbc, with migrations, backups and erasure.")
    }
}
