// KotlinBottools — C4 model as code (Structurizr DSL): the repository's systems and how they interact. Source of truth for docs/dashboards/index.html.
// As-is at KotlinBottools feat/issue-114-command-access eb735da (2026-12-31): the BotTools library's six-module build at 1.0.0-SNAPSHOT, the 7.x framework's sources kept unbuilt under legacy/, the ten systems of the Phase 0 history-rewrite architecture (Repository hygiene built, the other nine planned and drawn dashed), the seven systems of the BotTools library's architecture (Build and CI skeleton built, and Storage but for its SQLite part: the keyed stores, the subscriptions, the erasure and the in-memory store; and the command model in its options, its definitions, its open command classes, its registration data and its access decision; the other four planned and drawn dashed, but for the bot runtime's configuration, which is built), and the five new systems of the core foundation's architecture (Failure model and Result helpers, Ids and names, Text parsing and codecs, Settings and Logging events), all built; the call surface's online commands and the stats framework's game commands are drawn as the command model's architecture plans them. Code is authoritative on any conflict.
workspace "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA, with its build and CI skeleton, seven library systems, the command model of them in its options, definitions, command classes, registration data and access decision, and the bot runtime's configuration built and the others planned, and the planned systems that purge the bot repositories' histories." {

    !identifiers hierarchical

    model {
        admin  = person "Organisation administrator" "Runs the phase's units from this machine; every write to GitHub or to a checkout is carried out on request and verified before the next step."
        github = softwareSystem "GitHub" "Hosts KotlinBottools, a fresh public repository holding the rewritten history, with secret scanning and push protection on, its private, archived predecessor under its legacy name, and the five other bot repositories: GKB2 and GKB public, each holding its rewritten history, BotTools public, and the private repositories. Serves an unreferenced object by id." "External"
        webtools = softwareSystem "WebTools HTTP stack" "The suspend transport with its outbound-URL policy, the response cache, the call budget with lanes, the call facade, the typed failure model and the test fakes, owned and released by WebTools; reached by the adapter in bottools-http and by nothing else." "External"
        buildFramework = softwareSystem "SpartanLabsBuildFramework" "The organization's JVM build framework: the Gradle plugins for a Kotlin library and its publication, the version catalog and the checks of what is published, taken from Maven Central." "External"

        kbt = softwareSystem "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA, pre-release: six artifacts at 1.0.0-SNAPSHOT from one Gradle build, nothing published; the 7.x framework's sources are kept, unbuilt, under legacy/, and the history rewrite's systems live outside the repository but for the hygiene files." {
            // ---- the Phase 0 history-rewrite systems (architecture section 6, 7, 9, 10): Repository hygiene built in the repository, the other nine planned ----
            toolchain = container "Toolchain" "Installs, verifies and pins git-filter-repo, gitleaks and the scripts; the canary and the fixture rehearsal prove each check is not blind." "planned · WS/tools" "Internal,Planned"
            backups   = container "Backups and manifests" "One untouched mirror per repository; the manifests of purged blob ids, the expectation rows and the positive-control scans." "planned · WS/backup, DATA/manifests" "Internal,Planned"
            dataCopy  = container "Legacy data copy" "BotData.xml and guildData/ copied byte-exactly from three revisions, verified, then marked COPY-VERIFIED." "planned · DATA" "Internal,Planned"
            pipeline  = container "Rewrite pipeline" "Per repository: list proof, pre-run checks, one filter-repo invocation, post-run checks, the push, per-ref verification, the exit tests." "planned · WS/mirror, WS/fresh, DATA/rewrite" "Internal,Planned"
            gate      = container "Privacy gate and id-reference check" "Three gate runs that count guild, member and id hits over what becomes public, and the check that nothing new cites a pre-rewrite id." "planned · WS/tools, DATA/run/gate" "Internal,Planned"
            residual  = container "Residual-exposure measurement" "Status-only probes of the old ids and the fresh-mirror reachability counts, reported as tallies." "planned · DATA/rewrite" "Internal,Planned"
            cleanup   = container "Cleanup" "Re-verifies the data folder, copies the tools into it, deletes the workspace and confirms the deletion." "planned · WS, DATA" "Internal,Planned"
            swap      = container "Repository swap" "The rehearsal, the fresh repository, the number walk, link reconciliation, the renames and archive, the visibility and scanning settings." "planned · GitHub, DATA/run/swap" "Internal,Planned"
            realign   = container "Clone realignment" "This working directory moved onto the rewritten history in place with its push-safety proof; the private repository clone replaced at the same path." "planned · this working directory, DATA/run/realign" "Internal,Planned"
            // ---- the BotTools library's systems (architecture section 6, 7): Build and CI skeleton, Storage, the command model's options, definitions, command classes, registration data and access decision and the bot runtime's configuration built, the rest planned ----
            commandModel = container "Command model" "The options of a command, each declared once as a typed key, with their factories, the failures of an argument and the reading of one given value; and commands written through a builder or as classes, open but for the one-function command, with ready-made parts, checked, against Discord's rules too, and frozen into one immutable tree or one failure that lists every fault; the tree projected to the data that registers it; and the decision who may run a command, with the question to a server's grants and the kinds of refusal. Planned: the checks and the messages; the typed form; the replies and the dispatcher; and help, suggestions, context-menu entries, component routes, commands for a setting and channel reservation." "bottools-core · com.spartanlabs.bottools.command" "Public"
            runtime      = container "Bot runtime" "Start-up and shutdown, the coroutine scope, the gateway and shard manager, the event registry and router, the plugin host, jobs and the built-in help and privacy commands; its configuration, a container of its own here, is built." "planned · bottools-core" "Public,Planned"
            configuration = container "Configuration" "BotConfig, what a bot is started with, and the Experimental reader of typed keys below it: one pass over the environment and a properties file, every problem in one failure. The first part of the bot runtime to be built." "bottools-core · com.spartanlabs.bottools.config" "Public"
            storage      = container "Storage" "Four keyed stores, the subscriptions and the erasure of a user's or a guild's data, whose operations suspend and return a Result; the six kinds of failure they return; and InMemoryStorage, which implements them all. The SQLite storage is planned." "bottools-core · com.spartanlabs.bottools.storage" "Public"
            http         = container "Outbound HTTP" "The library-owned call surface: ApiClient and its factory, endpoint descriptors, lanes, decode functions, typed failures, the Trusted and Untrusted choice and the RateSignals reader; the internal adapter onto WebTools' stack; and, in a package of its own, OnlineCommand, the base of a command that fetches and shows, the function it is written on, and the Experimental OnlineSupport for a group." "planned · bottools-http" "Public,Planned"
            stats        = container "Stats framework" "The provider SPI and capabilities, account links, the match tracker and game news sources, every call through an ApiClient; and a game's standard subcommands as ready-made parts, with GameStatsCommand, an open group built from them." "planned · bottools-stats" "Public,Planned"
            plugins      = container "Plugins" "Reaction roles, math, admin, weather and feeds, each a plugin over the runtime's contracts." "planned · bottools-plugins" "Public,Planned"
            buildCi      = container "Build and CI skeleton" "The six-module build on the organization's JVM build framework, with its one convention plugin, the skip that keeps a module's test fixtures out of every publication, the seven test-set tasks, Dokka, the ABI check, detekt with its two source guards and its check that a property is declared above the code that reads it, and the Java-floor, logging-backend, release-metadata, test-fixtures and umbrella-jar checks, the project site, and the CI, GitHub Pages and Release workflows; the strict pins on the released WebTools and the release to Maven Central are planned." "build-logic, root build, .github/workflows, website · in the repository" "Internal"
            // ---- the core foundation's new systems (its architecture section 6, 7), in bottools-core, all built ----
            failure       = container "Failure model and Result helpers" "BotToolsException, the stackless base of every expected failure, and ValueFormatException; foldFailure, flatMap, recoverFailure and suspendCatching." "bottools-core · com.spartanlabs.bottools.failure, .result" "Public"
            ids           = container "Ids and names" "GuildId, UserId, ChannelId, RoleId and MessageId over a snowflake; the six stored names SubscriptionKind, GameId, AccountKind, PluginId, JobId and SettingKey under one grammar." "bottools-core · com.spartanlabs.bottools.id" "Public"
            text          = container "Text parsing and codecs" "TextParser and TextCodec, the vocabulary that turns text into typed values and typed values into stored text, and the codecs TextCodecs supplies." "bottools-core · com.spartanlabs.bottools.text" "Public"
            settings      = container "Settings" "Setting<T>, a setting key with its codec and an optional default, and typed access to the settings a store keeps as text." "bottools-core · com.spartanlabs.bottools.setting" "Public"
            loggingEvents = container "Logging events" "EventName, the catalogue a module lists its event names in, and the emitter EventLog with typed EventFields, hiding the logging library. All of it is Experimental." "bottools-core · com.spartanlabs.bottools.logging" "Public"
            // ---- the Phase 0 repository hygiene, built ----
            hygiene   = container "Repository hygiene" "The root-anchored .gitignore, .gitleaks.toml with one scoped allowlist table, the scan wrapper, the allowlist controls and the Secret scan workflow." ".gitleaks.toml, .github/ · in the repository" "Internal"
        }

        // ---- every relationship below has a planned end, but for the Secret scan workflow's and the build's workflows on GitHub, the build's framework, the ids' failure, the text codecs' ids and failure, the logging events' ids, the storage's ids and failure, the settings' four, the configuration's four and the command model's text codecs, ids and failure ----
        admin -> kbt.toolchain "Runs the units from this machine"
        kbt.backups -> github "Mirror-clones each repository and records its refs"
        kbt.backups -> kbt.toolchain "Scans the untouched backup with the pinned gitleaks"
        kbt.dataCopy -> kbt.backups "Copies the data files from three revisions"
        kbt.pipeline -> kbt.backups "Is judged against the manifests and expectation rows"
        kbt.pipeline -> kbt.toolchain "Runs filter-repo and the scan wrapper"
        kbt.pipeline -> kbt.gate "Passes Gate 1 before KotlinBottools is pushed"
        kbt.pipeline -> github "Pushes each rewritten history on request: under a lease in place, unforced to the fresh repository"
        kbt.residual -> github "Probes the old ids, status only"
        kbt.swap -> github "Creates, walks, renames, archives and flips visibility, on request"
        kbt.swap -> kbt.gate "Passes Gate 2 before the renames, Gate 3 before the visibility change"
        kbt.realign -> kbt.pipeline "Reads commit-map and ref-map"
        kbt.realign -> github "Fetches the fresh repository, checked by id"
        kbt.hygiene -> github "Runs the Secret scan workflow on pushes and pull requests to main"
        kbt.cleanup -> kbt.dataCopy "Re-verifies the data folder before deleting the workspace"
        // ---- the BotTools library's relationships (architecture section 6), every one planned but the build's workflows on GitHub and its framework ----
        kbt.runtime -> kbt.commandModel "Will call the dispatcher per event"
        kbt.commandModel -> kbt.storage "Will read and write servers' settings and key-value entries"
        kbt.runtime -> kbt.storage "Runs jobs and the erasure fan-out"
        kbt.http -> webtools "Adapts the call surface onto the cache, the budget and the transport, internally"
        kbt.stats -> kbt.http "Steam news through a Trusted ApiClient; its profile and last match parts are online commands"
        kbt.stats -> kbt.runtime "Installs a game's jobs and settings"
        kbt.stats -> kbt.storage "Account links and subscriptions"
        kbt.plugins -> kbt.runtime "Installs its plugins"
        kbt.plugins -> kbt.http "Weather through a Trusted ApiClient, feeds through an Untrusted one"
        kbt.buildCi -> github "Runs the CI, GitHub Pages and Release workflows: ci.yml, pages.yml and release.yml, the last through the organization's shared release workflow"
        kbt.buildCi -> buildFramework "Builds every module with its plugins and its version catalog"
        // ---- the core foundation's relationships (its architecture section 5.2, 8), every one planned but the ids' failure, the text codecs' ids and failure, the logging events' ids, the storage's ids and failure, the settings' four and the configuration's four ----
        kbt.ids -> kbt.failure "Fails a parse with ValueFormatException"
        kbt.text -> kbt.ids "Builds and prints the ids in their stored form"
        kbt.text -> kbt.failure "Fails a read with ValueFormatException"
        kbt.settings -> kbt.text "Decodes and encodes each setting with its TextCodec"
        kbt.settings -> kbt.storage "Reads and writes a setting's text through GuildSettingStore"
        kbt.settings -> kbt.ids "Names each setting by a SettingKey, for a GuildId"
        kbt.settings -> kbt.failure "Refuses typed text with ValueFormatException"
        kbt.storage -> kbt.ids "Keys every stored row by ids and validated names"
        kbt.storage -> kbt.failure "Its failures extend BotToolsException"
        kbt.loggingEvents -> kbt.ids "Checks event names and field keys with the names' grammar"
        kbt.configuration -> kbt.text "Parses each key with a TextParser"
        kbt.configuration -> kbt.loggingEvents "Logs config.unknown_key and config.loaded"
        kbt.configuration -> kbt.ids "Names the one guild commands can be registered in"
        kbt.configuration -> kbt.failure "Lists every problem in one BotToolsException"
        kbt.runtime -> kbt.configuration "Will be started with a BotConfig"
        kbt.runtime -> kbt.loggingEvents "Will log its events, named in CoreEvents"
        // ---- the command model's relationships beyond the library's (its architecture sections 5.2, 9.1 and 15), every one planned but its text codecs, its ids and its failure ----
        kbt.http -> kbt.commandModel "Will write OnlineCommand on its open classes, context and messages"
        kbt.stats -> kbt.commandModel "Will write the parts and GameStatsCommand on its open classes and builder"
        kbt.commandModel -> kbt.settings "Will read, write and clear a setting for its commands"
        kbt.commandModel -> kbt.text "Reads a typed option through its parsers and codecs"
        kbt.commandModel -> kbt.ids "Gives a person, a role or a channel option its value as an id; names each contribution by a PluginId"
        kbt.commandModel -> kbt.failure "Its ArgumentError, its CommandDefinitionFailure and its Denial extend BotToolsException"
        kbt.commandModel -> kbt.loggingEvents "Will log its events, named in CoreEvents"
    }

    views {
        systemContext kbt "Context" "KotlinBottools, who runs the phase and what it talks to." {
            include *
            autoLayout lr
        }
        container kbt "Containers" "The history-rewrite systems, the BotTools library's systems and the core foundation's, the planned ones dashed, and how they depend on each other." {
            include *
            autoLayout lr
        }
        dynamic kbt "KotlinBottoolsSwap" "KotlinBottools from its rewrite to the fresh repository, as planned." {
            kbt.pipeline -> kbt.backups "Takes a fresh mirror, its backup, manifest and expectation row"
            kbt.pipeline -> kbt.gate "Gate 1 over the rewritten mirror"
            kbt.pipeline -> github "Mirror push to KotlinBottools-next"
            kbt.swap -> github "Number walk, links, renames, archive"
            kbt.swap -> kbt.gate "Gate 2 over the reproduced issues"
            kbt.realign -> github "Fetches the fresh repository, checked by id"
            autoLayout lr
        }
        styles {
            element "Person"          { shape person  background #08427b color #ffffff }
            element "Software System" { background #1168bd color #ffffff }
            element "External"        { background #999999 color #ffffff }
            element "Container"       { background #438dd5 color #ffffff }
            element "Component"       { background #85bbf0 color #000000 }
            element "Internal"        { background #c6dcf5 color #000000 }
            element "Standalone"      { background #eeeeee color #000000 border dotted }
            element "Planned"         { background #ffffff color #666666 border dashed opacity 60 }
        }
    }
}
