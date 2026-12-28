// text-codecs — C4 model as code (Structurizr DSL). Source of truth for the structure shown on docs/dashboards/text-codecs/index.html.
// As-is at KotlinBottools feat/issue-89-library-on-the-framework 3da4a10 (2026-12-27), the text parsing vocabulary inside bottools-core 1.0.0-SNAPSHOT (new, unreleased): the interfaces TextParser and TextCodec, the object TextCodecs that supplies the codecs, their seven internal classes and the internal helpers they share. Code is authoritative on any conflict.
workspace "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA, pre-release: six artifacts at 1.0.0-SNAPSHOT from one Gradle build, nothing published." {

    !identifiers hierarchical

    model {
        dev = person "Bot developer" "Writes a bot, a plugin or a provider on bottools-core: takes the supplied codecs, and writes parsers and codecs for types of its own."

        kbt = softwareSystem "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA; the text parsing vocabulary is part of its artifact bottools-core." {
            text = container "Text parsing and codecs" "TextParser and TextCodec, the vocabulary that turns text into typed values and typed values into stored text, and the codecs TextCodecs supplies." "bottools-core · com.spartanlabs.bottools.text" {
                // ---- public surface ----
                parser   = component "TextParser" "Reads a typed value from text: one method, parse, which returns a Result and never throws. A lambda is a parser, and the member set is final." "fun interface · @SupportedExtension" "Public"
                codec    = component "TextCodec" "A parser that also writes: encode and decode for the one stored text of a value, parse for what a person types, format for what a person reads, and expects, the phrase every failure carries." "interface · @SupportedExtension" "Public"
                supplied = component "TextCodecs" "The supplied codecs: a boolean, the five ids, a bounded text, whole numbers, durations, enum constants and lists. Every codec it gives is immutable." "object · 6 properties, 7 functions" "Public"
                // ---- internals ----
                classes  = component "The codec classes" "BooleanCodec, IdCodec, BoundedTextCodec, WholeNumberCodec, DurationCodec, EnumCodec and ListCodec: one grammar per kind of value." "7 internal classes" "Internal"
                support  = component "CodecSupport" "What the codecs share: the one place a failure is built, the message of a refused value, ASCII lower-casing, the ASCII digit test and the canonical unsigned decimal." "internal object" "Internal"
            }
            failure  = container "Failure model and Result helpers" "BotToolsException, the stackless base of every expected failure, and ValueFormatException; foldFailure, flatMap, recoverFailure and suspendCatching." "bottools-core · com.spartanlabs.bottools.failure, .result" "Public"
            ids      = container "Ids and names" "GuildId, UserId, ChannelId, RoleId and MessageId over a snowflake; the six stored names SubscriptionKind, GameId, AccountKind, PluginId, JobId and SettingKey under one grammar." "bottools-core · com.spartanlabs.bottools.id" "Public"
            settings = container "Settings" "Setting<T>, a setting key with its codec and an optional default, and typed access to the settings a store keeps as text." "bottools-core · com.spartanlabs.bottools.setting" "Public"
            // ---- planned, not built: the system that will read text through the vocabulary ----
            runtime  = container "Bot runtime" "Start-up and shutdown, the coroutine scope, the gateway and shard manager, the event registry and router, the plugin host, jobs, configuration and the built-in help and privacy commands." "planned · bottools-core" "Public,Planned"
        }

        dev -> kbt.text.supplied "Takes a codec, by property or factory"
        dev -> kbt.text.parser "Writes a parser, a lambda will do"
        dev -> kbt.text.codec "Reads and writes values; writes a codec"
        kbt.text.codec -> kbt.text.parser "Is a parser: parse defaults to decode"
        kbt.text.supplied -> kbt.text.classes "Builds each codec"
        kbt.text.supplied -> kbt.ids "Builds and prints the ids in their stored form"
        kbt.text.classes -> kbt.text.codec "Implement"
        kbt.text.classes -> kbt.text.support "Build failures and read digits and case"
        kbt.text.classes -> kbt.failure "Chain the check of a typed list item with flatMap"
        kbt.text.support -> kbt.failure "Fails a read with ValueFormatException"
        kbt.settings -> kbt.text.codec "Decodes and encodes each setting with its TextCodec"
        kbt.settings -> kbt.text.support "Words the refusal of a value"
        // ---- planned: every relationship below has a planned end ----
        kbt.runtime -> kbt.text.parser "Configuration parses each key with a TextParser"
    }

    views {
        systemContext kbt "Context" "KotlinBottools and the developer who builds on its text parsing vocabulary." {
            include *
            autoLayout lr
        }
        container kbt "Containers" "The text parsing vocabulary, the failure model it fails with and the ids it reads, and the settings that store through it, and the planned system that will build on it, dashed." {
            include *
            autoLayout lr
        }
        component kbt.text "Components" "The text parsing vocabulary as built at 3da4a10; the planned system that will use it is drawn dashed." {
            include *
            autoLayout tb
        }
        dynamic kbt.text "ParseTyped" "A typed text read into a value by a supplied codec, as built." {
            dev -> kbt.text.supplied "TextCodecs.userId"
            kbt.text.supplied -> kbt.text.classes "an IdCodec with its phrase and mention openers"
            dev -> kbt.text.codec "parse(input)"
            kbt.text.classes -> kbt.text.support "canonicalUnsigned(text), else failure(expects)"
            kbt.text.support -> kbt.failure "not valid: ValueFormatException with the codec's phrase"
            kbt.text.codec -> dev "Result<UserId>, never a throw"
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
