// ids-and-names — C4 model as code (Structurizr DSL). Source of truth for the structure shown on docs/dashboards/ids-and-names/index.html.
// As-is at KotlinBottools feat/issue-68-logging-events 3236932 (2026-12-23), the ids and names inside bottools-core 1.0.0-SNAPSHOT (new, unreleased): five ids over a Discord snowflake, six stored names under one grammar, and the internal validator that holds the grammar. Code is authoritative on any conflict.
workspace "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA, pre-release: six artifacts at 1.0.0-SNAPSHOT from one Gradle build, nothing published." {

    !identifiers hierarchical

    model {
        dev = person "Bot developer" "Writes a bot, a plugin or a provider on bottools-core: wraps JDA's snowflakes in ids, writes names as literals and reads them from text."

        kbt = softwareSystem "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA; the ids and names are part of its artifact bottools-core." {
            ids = container "Ids and names" "GuildId, UserId, ChannelId, RoleId and MessageId over a snowflake; the six stored names SubscriptionKind, GameId, AccountKind, PluginId, JobId and SettingKey under one grammar." "bottools-core · com.spartanlabs.bottools.id" {
                // ---- public surface ----
                snowflakes = component "Snowflake ids" "GuildId, UserId, ChannelId, RoleId and MessageId: each a value class over a Long that is never 0, printed as the unsigned decimal JDA's getId() prints. No parse and no natural order." "5 value classes over Long" "Public"
                names      = component "Validated names" "SubscriptionKind, GameId, AccountKind, PluginId, JobId and SettingKey: each a value class over text in the one grammar, Comparable by its text; the constructor serves literals and throws for a text outside the grammar." "6 value classes over String" "Public"
                companions = component "Name companions" "One companion per name: parse, the way in for stored and typed text, which returns a Result and never throws; and the place where a value's owner defines its constants." "6 companion objects" "Public"
                // ---- internals ----
                syntax     = component "NameSyntax" "The one grammar: the bound of 64 characters, isValid, the constant phrase, requireValid for the constructors and parse for the companions. Holds no state, and no message holds the text." "internal object" "Internal"
            }
            failure       = container "Failure model and Result helpers" "BotToolsException, the stackless base of every expected failure, and ValueFormatException; foldFailure, flatMap, recoverFailure and suspendCatching." "bottools-core · com.spartanlabs.bottools.failure, .result" "Public"
            text          = container "Text parsing and codecs" "TextParser and TextCodec, the vocabulary that turns text into typed values and typed values into stored text, and the codecs TextCodecs supplies." "bottools-core · com.spartanlabs.bottools.text" "Public"
            loggingEvents = container "Logging events" "EventName, the catalogue a module lists its event names in, and the emitter EventLog with typed EventFields, hiding the logging library. All of it is Experimental." "bottools-core · com.spartanlabs.bottools.logging" "Public"
            // ---- planned, not built: the system that will build on the ids and names ----
            storage       = container "Storage" "The snowflake-keyed storage ports with their failure kinds, the in-memory implementation and the port contract suite in core, and SqliteStorage with migrations, backups and atomic erasure in bottools-data-sqlite." "planned · bottools-core, bottools-data-sqlite" "Public,Planned"
        }

        dev -> kbt.ids.snowflakes "Wraps JDA's getIdLong() and reads value"
        dev -> kbt.ids.names "Builds a name from a literal"
        dev -> kbt.ids.companions "Reads a name from text; defines constants"
        kbt.ids.names -> kbt.ids.syntax "Checks its text with requireValid"
        kbt.ids.companions -> kbt.ids.syntax "Parses through the one grammar"
        kbt.ids.syntax -> kbt.ids.names "Builds a valid text's name"
        kbt.ids.syntax -> kbt.failure "Fails a parse with ValueFormatException"
        kbt.text -> kbt.ids.snowflakes "Builds and prints the ids in their stored form"
        kbt.loggingEvents -> kbt.ids.syntax "Checks event names and field keys with the names' grammar"
        kbt.loggingEvents -> kbt.ids.snowflakes "Records ids in an event's fields"
        kbt.loggingEvents -> kbt.ids.names "Records ids in an event's fields"
        // ---- planned: every relationship below has a planned end ----
        kbt.storage -> kbt.ids.snowflakes "Keys every stored row by ids and validated names"
        kbt.storage -> kbt.ids.names "Keys every stored row by ids and validated names"
    }

    views {
        systemContext kbt "Context" "KotlinBottools and the developer who builds on its ids and names." {
            include *
            autoLayout lr
        }
        container kbt "Containers" "The ids and names, the failure model they fail with, the text codecs that read and print the ids, the logging events that check their names and record the ids, and the planned storage that will build on them, dashed." {
            include *
            autoLayout lr
        }
        component kbt.ids "Components" "The ids and names as built at 3236932; the planned system that will use them is drawn dashed." {
            include *
            autoLayout tb
        }
        dynamic kbt.ids "ParseName" "A stored or typed text read into a name, as built." {
            dev -> kbt.ids.companions "GameId.parse(text)"
            kbt.ids.companions -> kbt.ids.syntax "parse(text, 64): the length, then the scan"
            kbt.ids.syntax -> kbt.ids.names "valid: the constructor, which checks the text again"
            kbt.ids.syntax -> kbt.failure "not valid: ValueFormatException with the constant phrase"
            kbt.ids.companions -> dev "Result<GameId>, never a throw"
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
