// storage — C4 model as code (Structurizr DSL). Source of truth for the structure shown on docs/dashboards/storage/index.html.
// As-is at KotlinBottools feat/issue-69-keyed-stores b52bade (2026-12-24), the keyed stores inside bottools-core 1.0.0-SNAPSHOT (new, unreleased): four stores behind an opt-in for their implementers, the failures they return, the names and values they take, the in-memory storage and the unpublished contract suite. The subscriptions, the erasure and the SQLite storage are planned. Code is authoritative on any conflict.
workspace "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA, pre-release: six artifacts at 1.0.0-SNAPSHOT from one Gradle build, nothing published." {

    !identifiers hierarchical

    model {
        dev = person "Bot developer" "Writes a bot, a plugin or a provider on bottools-core: makes a storage, passes its stores on and calls them, or implements one."

        kbt = softwareSystem "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA; the keyed stores are part of its artifact bottools-core." {
            storage = container "Storage" "Four keyed stores whose operations suspend and return a Result, the six kinds of failure they return, and InMemoryStorage, which implements the four." "bottools-core · com.spartanlabs.bottools.storage" {
                // ---- public surface ----
                links         = component "AccountLinkStore" "The game accounts users linked, at most one for each user and game." "interface · Stable Core to call, Experimental to implement" "Public"
                guildSettings = component "GuildSettingStore" "The settings of guilds, one text for each guild and setting key." "interface · Stable Core to call, Experimental to implement" "Public"
                jobStates     = component "JobStateStore" "Where each background job stands: its due time, last start, last success, failures in a row and cursor." "interface · Stable Core to call, Experimental to implement" "Public"
                pluginKv      = component "PluginKvStore" "The entries of plugins: read, put, remove, an update in one step and two paged scans." "interface · Stable Core to call, Experimental to implement" "Public"
                memory        = component "InMemoryStorage" "Implements the four stores over sorted maps and one lock. It never suspends, and nothing outlives the process." "final class" "Public"
                failures      = component "StorageException" "The base of every failure a store returns, with six open kinds: NotFound, Conflict, Busy, SchemaTooNew, Corrupt and Unexpected." "abstract class, internal constructor" "Public"
                dataSet       = component "DataSetName" "The logical name of a set of stored data, in the names' grammar at 67 characters at most." "value class" "Public"
                values        = component "Keys and values" "AccountLink, GuildSetting, JobState with RecordedTime, and KvKey with KvOwner and KvEntry; their printed forms leave out every stored text." "final classes and two sealed interfaces" "Public"
                paging        = component "MAX_PAGE_LIMIT" "The most entries one page may ask for, 1000; its check is internal." "constant" "Public"
                // ---- internals ----
                textRule      = component "StoredText" "Refuses a text a store could not return as it was given: U+0000 or an unpaired surrogate, and a key or an account outside 1 to 256 characters." "internal object" "Internal"
                // ---- unpublished: the test fixtures ----
                contract      = component "The contract suite" "One abstract test class for each store, 65 cases in all, run over any implementation a subclass supplies. No publication carries it." "test fixtures · unpublished" "Standalone"
                // ---- planned, not built ----
                subscriptions = component "SubscriptionStore" "Which guild channel follows which source, with its cursor and its health." "planned · interface" "Public,Planned"
                eraser        = component "UserDataEraser" "Erases what every store holds of a user or of a guild, in one atomic operation." "planned · interface" "Public,Planned"
                sqlite        = component "SqliteStorage" "The durable implementation over SQLite, with migrations and backups." "planned · bottools-data-sqlite" "Public,Planned"
            }
            ids      = container "Ids and names" "GuildId, UserId, ChannelId, RoleId and MessageId over a snowflake; the six stored names SubscriptionKind, GameId, AccountKind, PluginId, JobId and SettingKey under one grammar." "bottools-core · com.spartanlabs.bottools.id" "Public"
            failure  = container "Failure model and Result" "BotToolsException, the stackless base of every expected failure, and the helpers over kotlin.Result." "bottools-core · com.spartanlabs.bottools.failure, .result" "Public"
            // ---- planned, not built: the systems that will store through it ----
            settings     = container "Settings" "Typed access to guild settings: a setting key with its codec and an optional default." "planned · bottools-core" "Public,Planned"
            commandModel = container "Command model" "One immutable command definition turned into a slash registration, a typed parser and generated help." "planned · bottools-core" "Public,Planned"
            runtime      = container "Bot runtime" "Start-up and shutdown, the coroutine scope, the gateway, the event router, the plugin host, jobs and configuration." "planned · bottools-core" "Public,Planned"
            stats        = container "Stats framework" "The provider SPI, account links, the match tracker and game news." "planned · bottools-stats" "Public,Planned"
        }

        dev -> kbt.storage.memory "Makes one for a bot or a test"
        dev -> kbt.storage.pluginKv "Keeps a plugin's entries"
        dev -> kbt.storage.guildSettings "Reads and sets a guild's settings"
        dev -> kbt.storage.links "Links accounts and reads them"
        dev -> kbt.storage.jobStates "Records a job's runs"
        kbt.storage.memory -> kbt.storage.links "Implements"
        kbt.storage.memory -> kbt.storage.guildSettings "Implements"
        kbt.storage.memory -> kbt.storage.jobStates "Implements"
        kbt.storage.memory -> kbt.storage.pluginKv "Implements"
        kbt.storage.memory -> kbt.storage.failures "Returns NotFound"
        kbt.storage.memory -> kbt.storage.paging "Checks a page's limit"
        kbt.storage.links -> kbt.storage.values "Takes and returns an AccountLink"
        kbt.storage.guildSettings -> kbt.storage.values "Lists GuildSettings"
        kbt.storage.jobStates -> kbt.storage.values "Returns a JobState"
        kbt.storage.pluginKv -> kbt.storage.values "Keyed by KvKey, pages of KvEntry"
        kbt.storage.failures -> kbt.storage.dataSet "NotFound and Conflict name one"
        kbt.storage.values -> kbt.storage.textRule "Check every stored text as they are built"
        kbt.storage.contract -> kbt.storage.memory "Runs its cases over it"
        kbt.storage.values -> kbt.ids "Hold ids and names"
        kbt.storage.dataSet -> kbt.ids "Uses the names' grammar"
        kbt.storage.failures -> kbt.failure "Extends BotToolsException"
        // ---- planned: every relationship below has a planned end ----
        kbt.storage.memory -> kbt.storage.subscriptions "Will implement"
        kbt.storage.memory -> kbt.storage.eraser "Will implement"
        kbt.storage.sqlite -> kbt.storage.links "Will implement, with the other stores"
        kbt.storage.contract -> kbt.storage.sqlite "Will run its cases over it"
        kbt.settings -> kbt.storage.guildSettings "Typed reads and writes of a guild's settings"
        kbt.commandModel -> kbt.storage "Guild settings and a command's entries"
        kbt.runtime -> kbt.storage "Job states, a plugin's entries and erasure"
        kbt.stats -> kbt.storage "Account links and subscriptions"
    }

    views {
        systemContext kbt "Context" "KotlinBottools and the developer who stores through it." {
            include *
            autoLayout lr
        }
        container kbt "Containers" "Storage, the ids and names that key its rows, the failure model its failures extend, and the planned systems that will store through it, dashed." {
            include *
            autoLayout lr
        }
        component kbt.storage "Components" "The keyed stores as built at b52bade; the planned stores, the SQLite storage and the systems that will use them are drawn dashed." {
            include *
            autoLayout tb
        }
        dynamic kbt.storage "Update" "One entry of a plugin updated in one step, as built." {
            dev -> kbt.storage.pluginKv "update(key) { transform }"
            kbt.storage.memory -> kbt.storage.pluginKv "answers it, under its one lock"
            kbt.storage.pluginKv -> kbt.storage.values "the transform's text, built into a KvEntry"
            kbt.storage.values -> kbt.storage.textRule "refused when it could not be read back as given"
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
