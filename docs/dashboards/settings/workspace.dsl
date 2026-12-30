// settings — C4 model as code (Structurizr DSL). Source of truth for the structure shown on docs/dashboards/settings/index.html.
// As-is at KotlinBottools feat/issue-112-command-classes 91a2003 (2026-12-30), the typed settings inside bottools-core 1.0.0-SNAPSHOT (new, unreleased): the class Setting, the four extension functions on GuildSettingStore that read and change a guild's value, and the internal check of a typed value. Code is authoritative on any conflict.
workspace "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA, pre-release: six artifacts at 1.0.0-SNAPSHOT from one Gradle build, nothing published." {

    !identifiers hierarchical

    model {
        dev = person "Bot developer" "Writes a bot, a plugin or a provider on bottools-core: declares its settings once, and reads and changes a guild's values through them."

        kbt = softwareSystem "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA; the typed settings are part of its artifact bottools-core." {
            settings = container "Settings" "Setting<T>, a setting key with its codec and an optional default, and typed access to the settings a store keeps as text." "bottools-core · com.spartanlabs.bottools.setting" {
                // ---- public surface ----
                setting = component "Setting" "One setting of a guild: its key, the codec of its value and an optional default, checked when the setting is made. It holds no value of a guild, and is equal to itself alone." "final class" "Public"
                access  = component "Typed access" "read and write in the setting's own type, readFormatted and writeParsed as a person's text: each makes at most one call of the store." "4 suspend extension functions on GuildSettingStore" "Public"
                // ---- internals ----
                check   = component "encodeChecked" "The stored text of a value, given only when the codec's own decode reads it back; every default and every typed write goes through it." "internal extension function on TextCodec" "Internal"
            }
            text     = container "Text parsing and codecs" "TextParser and TextCodec, the vocabulary that turns text into typed values and typed values into stored text, and the codecs TextCodecs supplies." "bottools-core · com.spartanlabs.bottools.text" "Public"
            storage  = container "Storage" "GuildSettingStore, which keeps one text for each guild and setting key, beside the other stores; the failures they return; and InMemoryStorage, which implements them all." "bottools-core · com.spartanlabs.bottools.storage" "Public"
            ids      = container "Ids and names" "GuildId, UserId, ChannelId, RoleId and MessageId over a snowflake; the six stored names SubscriptionKind, GameId, AccountKind, PluginId, JobId and SettingKey under one grammar." "bottools-core · com.spartanlabs.bottools.id" "Public"
            failure  = container "Failure model and Result helpers" "BotToolsException, the stackless base of every expected failure, and ValueFormatException; foldFailure, flatMap, recoverFailure and suspendCatching." "bottools-core · com.spartanlabs.bottools.failure, .result" "Public"
            // ---- built in part; the part that will use this system is planned ----
            commandModel = container "Command model" "Commands declared once, through a builder or as classes, and frozen into one immutable tree, and their options, each a typed key; the dispatch and the commands over a setting are planned." "bottools-core · com.spartanlabs.bottools.command" "Public"
            // ---- planned, not built: the systems that will declare settings and use them ----
            runtime      = container "Bot runtime" "Start-up and shutdown, the coroutine scope, the gateway, the event router, the plugin host, jobs and configuration." "planned · bottools-core" "Public,Planned"
            plugins      = container "Plugins" "Reaction roles, math, admin, weather and feeds, each a plugin over the runtime's contracts." "planned · bottools-plugins" "Public,Planned"
        }

        dev -> kbt.settings.setting "Declares each setting once and shares it"
        dev -> kbt.settings.access "Reads and changes a guild's value"
        kbt.settings.access -> kbt.settings.setting "Takes its key, its codec and its default"
        kbt.settings.access -> kbt.settings.check "Checks a value before it is stored"
        kbt.settings.setting -> kbt.settings.check "Checks its default as it is made"
        kbt.settings.setting -> kbt.ids "Is named by a SettingKey"
        kbt.settings.setting -> kbt.text "Holds the TextCodec of its value"
        kbt.settings.setting -> kbt.storage "Without a default, answers with the store's NotFound"
        kbt.settings.access -> kbt.storage "Reads and sets one text through GuildSettingStore"
        kbt.settings.access -> kbt.text "Decodes, parses and formats with the setting's codec"
        kbt.settings.access -> kbt.ids "Takes the guild as a GuildId"
        kbt.settings.access -> kbt.failure "Refuses typed text with ValueFormatException, and chains with flatMap"
        kbt.settings.check -> kbt.text "Encodes a value and decodes it again"
        // ---- planned: every relationship below ----
        kbt.commandModel -> kbt.settings "Will read a property's setting and each guild's prefix"
        kbt.runtime -> kbt.settings "Will hold the registry of settings and refuse a key declared twice"
        kbt.plugins -> kbt.settings "Will declare settings, and show and change any of them"
    }

    views {
        systemContext kbt "Context" "KotlinBottools and the developer who declares settings on it." {
            include *
            autoLayout lr
        }
        container kbt "Containers" "The typed settings, the codecs, the stores, the ids and names and the failure model they build on, and the planned systems that will use them, dashed." {
            include *
            autoLayout lr
        }
        component kbt.settings "Components" "The typed settings as built at 91a2003; the planned systems that will use them are drawn dashed." {
            include *
            autoLayout tb
        }
        dynamic kbt.settings "WriteTyped" "What a person typed, stored as a guild's setting, as built." {
            dev -> kbt.settings.access "writeParsed(guild, setting, input)"
            kbt.settings.access -> kbt.text "parse(input), a failure returned as it came"
            kbt.settings.access -> kbt.settings.check "encodeChecked(value)"
            kbt.settings.check -> kbt.text "encode, then decode the text again"
            kbt.settings.access -> kbt.storage "set(guild, key, text), once"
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
