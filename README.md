# KotlinBottools

BotTools: a Kotlin library for Discord bots, built on [JDA](https://github.com/discord-jda/JDA). It is **pre-release**: the build is
`1.0.0-SNAPSHOT` and nothing is published yet.

## Artifacts

Six artifacts under `io.github.spartanlaboratories`, one version:

| Artifact | Contents |
|---|---|
| `bottools-core` | the command model, bot runtime, storage ports and the stability markers |
| `bottools-data-sqlite` | the SQLite storage implementation |
| `bottools-http` | the outbound HTTP call surface |
| `bottools-stats` | the game-statistics framework |
| `bottools-plugins` | the built-in plugins |
| `bottools` | the umbrella: re-exports the five |

This describes the planned shape; each module's code arrives phase by phase ([roadmap](docs/plans/1-bottools-consolidation/roadmap.md)). Today
`bottools-core` holds the three stability markers, `@SupportedExtension`, `@ExperimentalBotToolsApi` and
`ExperimentalForInheritanceBotToolsApi`, the failure model: `BotToolsException`, `ValueFormatException`, `foldFailure`, `flatMap`,
`recoverFailure` and `suspendCatching`; the five snowflake ids `GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId`; the
six validated names `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey`; the text parsing
vocabulary: `TextParser`, `TextCodec` and the supplied codecs of `TextCodecs` (booleans, bounded text, whole numbers, the five ids,
durations, enums and lists); the named logging events: `EventName`, `EventCatalogue`, `EventLog` and `EventFields`; and the keyed
stores: `AccountLinkStore`, `GuildSettingStore`, `JobStateStore`, `PluginKvStore` and `SubscriptionStore`, the failures they return
(`StorageException`), the names of their data (`DataSetName`), `UserDataEraser`, which removes everything the stores hold of a person
or a guild and reports what went (`ErasureReport`), and `InMemoryStorage`, which implements them all in memory. Extension functions
read the paged lists as a `Flow` and are Experimental. Typed settings work over `GuildSettingStore`: a `Setting` holds a key, a
`TextCodec` and an optional default, and `read`, `write`, `readFormatted` and `writeParsed` read and change a guild's value in the
setting's type or as a person's text.

## What a consumer needs

BotTools is compiled with Kotlin 2.5, at language and API version 2.5. A consumer compiles with **Kotlin 2.4.0 or newer** and gets
`kotlin-stdlib` 2.5 at compile and run time: every module asks for it, and Gradle raises a consumer's standard library to it. The
build is on the Kotlin 2.5 release candidate (`kotlin-stdlib` 2.5.0-RC) until Kotlin 2.5.0 is released, and moves to 2.5.0 before the
first release. A compiler reads Kotlin metadata up to its own minor version plus one, so Kotlin 2.4 reads it, and Kotlin states that
reading one version ahead is preferred, not guaranteed; Kotlin 2.3 and older stop with "compiled with an incompatible version of
Kotlin".

## Logging

BotTools logs through slf4j 2 and brings no logging backend: the application chooses one and configures it.

A named event carries its name under the key `event.name`, and its data as slf4j key-values beside a constant message.
Logback's default output and its `JsonEncoder` print key-values. A pattern of your own prints them only where it holds
`%kvp`, for example:

```xml
<pattern>%d{HH:mm:ss.SSS} %-5level %logger{36} -- %kvp %msg%n</pattern>
```

kotlin-logging, which BotTools logs with, prints one line to standard output at first use. The system property
`kotlin-logging.logStartupMessage=false`, or the environment variable `KOTLIN_LOGGING_STARTUP_MESSAGE=false`, turns it off.

The library logs no event of its own yet. A module or a bot logs its events with the API below. It is Experimental, behind the
opt-in `@ExperimentalBotToolsApi`: it may change incompatibly in a feature release until it graduates.

```kotlin
@file:OptIn(ExperimentalBotToolsApi::class)

import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.logging.EventCatalogue
import com.spartanlabs.bottools.logging.EventLog
import com.spartanlabs.bottools.logging.EventName

private val events = EventLog {}

object PollEvents : EventCatalogue() {
    /** INFO, once per closed poll. Fields: `guild.id`, `poll.votes`. */
    val CLOSED: EventName = event("poll.closed")
}

fun close(guild: GuildId, votes: Int) {
    events.info(PollEvents.CLOSED, "A poll closed") {
        guild(guild)
        count("poll.votes", votes)
    }
}
```

## The old framework

The 7.x framework this repository used to hold is in [`legacy/`](legacy/). It is not built, tested or documented, and it is deleted in
Phase 17 ([#16](https://github.com/SpartanLaboratories/KotlinBottools/issues/16)). Do not build on it.

## Build

JDK 21 or newer runs Gradle; the toolchain and the Java floor are 21; the Kotlin Gradle plugin is 2.5.0-RC.

    ./gradlew build

See [CONTRIBUTING.md](CONTRIBUTING.md) for the commands, the module layout and publishing. Every push and pull request to `main` runs the
`Secret scan` workflow (`.github/workflows/secret-scan.yml`), which scans the full history and the working tree with gitleaks and the
rules in `.gitleaks.toml`, and the `CI` workflow.

## Documentation

- [Project site](https://spartanlaboratories.github.io/KotlinBottools/) and its [API reference](https://spartanlaboratories.github.io/KotlinBottools/api/)
- [`docs/dashboards/`](docs/dashboards/index.html): the state boards
- [`docs/plans/`](docs/plans/index.html): the plans and the work boards

## License

Apache-2.0. See [LICENSE](LICENSE).
