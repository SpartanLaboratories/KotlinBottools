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
six validated names `SubscriptionKind`, `GameId`, `AccountKind`, `PluginId`, `JobId` and `SettingKey`; and the text parsing
vocabulary: `TextParser`, `TextCodec` and the supplied codecs of `TextCodecs` (booleans, bounded text, whole numbers, the five ids,
durations, enums and lists).

## What a consumer needs

BotTools is compiled with Kotlin 2.5, at language and API version 2.5. A consumer compiles with **Kotlin 2.4.0 or newer** and gets
`kotlin-stdlib` 2.5 at compile and run time: every module asks for it, and Gradle raises a consumer's standard library to it. The
build is on the Kotlin 2.5 release candidate (`kotlin-stdlib` 2.5.0-RC) until Kotlin 2.5.0 is released, and moves to 2.5.0 before the
first release. A compiler reads Kotlin metadata up to its own minor version plus one, so Kotlin 2.4 reads it, and Kotlin states that
reading one version ahead is preferred, not guaranteed; Kotlin 2.3 and older stop with "compiled with an incompatible version of
Kotlin".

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
