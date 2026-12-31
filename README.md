# KotlinBottools

BotTools: a Kotlin library for Discord bots, built on [JDA](https://github.com/discord-jda/JDA). It is **pre-release**: the build is
`1.0.0-SNAPSHOT` and nothing is published yet.

## Artifacts

Six artifacts under `io.github.spartanlaboratories`, one version:

| Artifact | Contents |
|---|---|
| `bottools-core` | the command model, bot runtime, storage ports and the experimental markers |
| `bottools-data-sqlite` | the SQLite storage implementation |
| `bottools-http` | the outbound HTTP call surface |
| `bottools-stats` | the game-statistics framework |
| `bottools-plugins` | the built-in plugins |
| `bottools` | the umbrella: re-exports the five |

This describes the planned shape; each module's code arrives phase by phase ([roadmap](docs/plans/1-bottools-consolidation/roadmap.md)).
Today `bottools-core` holds the two experimental markers, `@ExperimentalBotToolsApi` and `ExperimentalForInheritanceBotToolsApi`, the
failure model: `BotToolsException`, `ValueFormatException`, `foldFailure`, `flatMap`, `recoverFailure` and `suspendCatching`; the five
snowflake ids `GuildId`, `UserId`, `ChannelId`, `RoleId` and `MessageId`; the six validated names `SubscriptionKind`, `GameId`,
`AccountKind`, `PluginId`, `JobId` and `SettingKey`; the text parsing vocabulary: `TextParser`, `TextCodec` and the supplied codecs of
`TextCodecs` (booleans, bounded text, whole numbers, the five ids, durations, enums and lists); the named logging events: `EventName`,
`EventCatalogue`, `EventLog` and `EventFields`; and the keyed stores: `AccountLinkStore`, `GuildSettingStore`, `JobStateStore`,
`PluginKvStore` and `SubscriptionStore`, the failures they return (`StorageException`), the names of their data (`DataSetName`),
`UserDataEraser`, which removes everything the stores hold of a person or a guild and reports what went (`ErasureReport`), and
`InMemoryStorage`, which implements them all in memory. Extension functions read the paged lists as a `Flow` and are Experimental. Typed
settings work over `GuildSettingStore`: a `Setting` holds a key, a `TextCodec` and an optional default, and `read`, `write`,
`readFormatted` and `writeParsed` read and change a guild's value in the setting's type or as a person's text. `BotConfig` holds what a
bot is started with, read from environment variables and from a properties file; [Configuring a bot](#configuring-a-bot) has its keys.
Commands can be declared and checked, and nothing registers or runs them yet. `com.spartanlabs.bottools.command.option` holds their
options: an option of a command is declared once as a typed key, by `stringOption`, `textOption`, `integerOption`, `numberOption`,
`booleanOption`, `userOption`, `roleOption`, `channelOption`, `mentionableOption` or `attachmentOption`; its value is always there
(`Option`) or may be absent (`OptionalOption`), and what is wrong with a given argument is an `ArgumentError`.
`com.spartanlabs.bottools.command.definition` holds their definitions: `commandTree` takes the commands each plugin contributes,
declared as groups and leaves, written as classes over `GroupCommand`, `LeafCommand` and `GuildLeafCommand`, made from one function with
`FunctionCommand`, or mounted as ready-made `CommandPart`s, and gives one immutable `CommandTree`, or one `CommandDefinitionFailure`
with every problem found, what Discord itself would refuse included. A command can state its long help, its `Visibility` and its
`Access`; a leaf also has its options, its `Acknowledgement` and its handler, which receives a `CommandContext`, or a
`GuildCommandContext` in a server-only leaf. `com.spartanlabs.bottools.command.check` holds `Denial`, an open failure that says why
someone may not do something, in a text for the person refused. `AccessGrants`, in `com.spartanlabs.bottools.command.access`, asks whether
a server has granted a command to a member who does not meet its level, and can only add to who may run it. It is Experimental, and
nothing asks it yet. A seam an application may implement carries the organization's `@SupportedExtension`, from `markers-core`, which
`bottools-core` brings.

## What a consumer needs

BotTools is compiled with Kotlin 2.5, at language and API version 2.5. A consumer compiles with **Kotlin 2.4.0 or newer** and gets
`kotlin-stdlib` 2.5 at compile and run time: every module asks for it, and Gradle raises a consumer's standard library to it. A compiler
reads Kotlin metadata up to its own minor version plus one, so Kotlin 2.4 reads it, and Kotlin states that reading one version ahead is
preferred, not guaranteed; Kotlin 2.3 and older stop with "compiled with an incompatible version of Kotlin".

## Configuring a bot

`BotConfig.load` reads what every bot needs, under a prefix you choose. The bot runtime, which takes a `BotConfig`, arrives in a later
phase.

```kotlin
import com.spartanlabs.bottools.config.BotConfig
import kotlin.system.exitProcess

fun main() {
    val config = BotConfig.load("MYBOT").getOrElse { failure ->
        System.err.println(failure.message)
        exitProcess(1)
    }
}
```

A load that fails lists every problem at once, each with the name to set and never with the text read for a key:

```text
The configuration has 2 problems:
- MYBOT_TOKEN is not set, and neither is MYBOT_TOKEN_FILE, the path of a file that holds it: a secret is read from the environment only
- MYBOT_SHUTDOWN_GRACE is not valid: expected a duration from 1ms to 1d
```

| Key | Environment variable | Accepts | Default |
|---|---|---|---|
| `token` | `MYBOT_TOKEN_FILE`, the path of a file that holds it, or `MYBOT_TOKEN` | the bot's token, with no whitespace | none: it is required |
| `sharding.total` | `MYBOT_SHARDING_TOTAL` | how many shards the bot has: `auto`, the number Discord recommends, or a positive whole number | `auto` |
| `sharding.range` | `MYBOT_SHARDING_RANGE` | the shards this process runs, as `first-last` or one id; needs a fixed `sharding.total` | every shard |
| `intents.privileged` | `MYBOT_INTENTS_PRIVILEGED` | the privileged intents the bot may use: a comma-separated list of `GUILD_MEMBERS`, `GUILD_PRESENCES` and `MESSAGE_CONTENT` | none of them |
| `typed.guild-prefix` | `MYBOT_TYPED_GUILD_PREFIX` | whether a message in a server can start a command with the prefix alone, which needs `MESSAGE_CONTENT`: `true` or `false` | `false` |
| `commands.registration` | `MYBOT_COMMANDS_REGISTRATION` | where the slash commands are registered: `global`, or one server's id | `global` |
| `shutdown.grace` | `MYBOT_SHUTDOWN_GRACE` | how long a stop lets running work finish: a duration from `1ms` to `1d` | `10s` |
| `shutdown.cancel-timeout` | `MYBOT_SHUTDOWN_CANCEL_TIMEOUT` | how long it then waits for the work it cancelled: the same | `5s` |
| `shutdown.jda-timeout` | `MYBOT_SHUTDOWN_JDA_TIMEOUT` | how long it waits for JDA to shut down: the same | `10s` |
| `startup.ready-timeout` | `MYBOT_STARTUP_READY_TIMEOUT` | how long a start waits until every shard is ready: the same | `2m` |
| `jobs.enabled` | `MYBOT_JOBS_ENABLED` | whether this process runs the background jobs: `true` or `false` | `true` |
| `erasure.on-guild-leave` | `MYBOT_ERASURE_ON_GUILD_LEAVE` | whether a server's data is erased when the bot leaves it: `true` or `false` | `false` |

The environment wins over a properties file, and the file over the default. A name in the file is the prefix in lower case, a dot and the
key, such as `mybot.shutdown.grace`. A blank value counts as not set. A secret is never read from the file. A name under the prefix that is
no declared key is logged as a warning, [`config.unknown_key`](docs/logging-events.md), and is no problem.

An application declares its own keys, adds them to the library's and reads all of them in one pass, so one failure lists the problems of
both. Put yours under a namespace of your own, as `tracker` is below: a later release can add keys to the library's, and a schema refuses
two keys of one name. This part is Experimental, behind the opt-in `@ExperimentalBotToolsApi`: it may change incompatibly in a feature
release until it graduates.

```kotlin
@file:OptIn(ExperimentalBotToolsApi::class)

import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.BotConfig
import com.spartanlabs.bottools.config.ConfigInputs
import com.spartanlabs.bottools.config.ConfigKey
import com.spartanlabs.bottools.config.ConfigProperties
import com.spartanlabs.bottools.config.ConfigSchema
import com.spartanlabs.bottools.config.Secret
import com.spartanlabs.bottools.text.TextCodecs
import java.nio.file.Path

private val dailyCalls = ConfigKey.defaulted("tracker.daily-calls", TextCodecs.int(1..50_000), 2_000)
private val trackerKey = ConfigKey.secret("tracker.key")

class AppConfig(val bot: BotConfig, val dailyCalls: Int, val trackerKey: Secret)

fun load(file: Path): Result<AppConfig> {
    val properties = ConfigProperties.read(file).getOrElse { return Result.failure(it) }
    val schema = BotConfig.keys + ConfigSchema.of(dailyCalls, trackerKey)
    return schema.read(ConfigInputs("MYBOT", properties = properties))
        .map { AppConfig(BotConfig.from(it), it[dailyCalls], it[trackerKey]) }
}
```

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

[`docs/logging-events.md`](docs/logging-events.md) lists the events BotTools logs. A module or a bot logs its own with the API below,
which is behind the opt-in `@ExperimentalBotToolsApi`. The events and the API are Experimental: they may change incompatibly in a feature
release until they graduate.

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

JDK 21 or newer runs Gradle; the toolchain and the Java floor are 21. The build runs on the organization's
[JVM build framework](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework), which sets the versions of
Kotlin, Dokka and detekt.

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
