// logging-events — C4 model as code (Structurizr DSL). Source of truth for the structure shown on docs/dashboards/logging-events/index.html.
// As-is at KotlinBottools feat/issue-89-library-on-the-framework 3da4a10 (2026-12-27), the named logging events inside bottools-core 1.0.0-SNAPSHOT (new, unreleased, Experimental): the name of an event, a module's catalogue of names, the library's own catalogue CoreEvents, the emitter EventLog, its typed fields and the internal treatment of a text. Code is authoritative on any conflict.
workspace "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA, pre-release: six artifacts at 1.0.0-SNAPSHOT from one Gradle build, nothing published." {

    !identifiers hierarchical

    model {
        dev     = person "Bot developer" "Writes a bot, a plugin or a provider on bottools-core: declares a catalogue of event names and logs each event with typed fields."
        klog    = softwareSystem "kotlin-logging and slf4j" "kotlin-logging 8.0.7 over slf4j-api 2.0.19, implementation dependencies of bottools-core: no type of theirs is in a public signature." "External"
        backend = softwareSystem "Logging backend" "The slf4j 2 backend the application chooses and configures; BotTools ships none. Its layout or encoder decides how the key-values are printed." "External"

        kbt = softwareSystem "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA; the named logging events are part of its artifact bottools-core." {
            loggingEvents = container "Logging events" "EventName, the catalogue a module lists its event names in, and the emitter EventLog with typed EventFields, hiding the logging library. All of it is Experimental." "bottools-core · com.spartanlabs.bottools.logging" {
                // ---- public surface ----
                eventName = component "EventName" "The name of an event, in the grammar every BotTools name shares: the constructor serves literals and throws, parse reads data and returns a Result, and KEY is event.name." "value class · Experimental" "Public"
                catalogue = component "EventCatalogue" "The list of one module's event names: a module extends it once with an object, whose constants register their names as the object is initialised. A name declared twice fails." "abstract class · Experimental" "Public"
                coreEvents = component "CoreEvents" "The library's own catalogue, with the names of the two events its configuration logs: config.loaded and config.unknown_key." "object, extends EventCatalogue · Experimental" "Public"
                log       = component "EventLog" "The emitter: debug, info, warn and error log a name, a constant message, an optional cause and the fields a block adds. No Exception of the block or the backend reaches the caller." "final class · Experimental" "Public"
                fields    = component "EventFields" "The typed fields of one event: seven kinds of id, counts, flags, durations and texts. A field with a wrong key is left out and reported, and the first use of a key wins." "final class, internal constructor · Experimental" "Public"
                // ---- internals ----
                treatment = component "logText" "Keeps a text to one line that is safe to log, and cuts it at a limit of code points. Pure; it never throws." "internal function" "Internal"
            }
            ids      = container "Ids and names" "GuildId, UserId, ChannelId, RoleId and MessageId over a snowflake; the six stored names SubscriptionKind, GameId, AccountKind, PluginId, JobId and SettingKey under one grammar." "bottools-core · com.spartanlabs.bottools.id" "Public"
            configuration = container "Configuration" "BotConfig, what a bot is started with, and the reader of typed keys below it, which logs the first two events of the library." "bottools-core · com.spartanlabs.bottools.config" "Public"
            // ---- planned, not built: the next system that will log its events ----
            runtime  = container "Bot runtime" "Start-up and shutdown, the coroutine scope, the gateway and shard manager, the event registry and router, the plugin host, jobs and the built-in help and privacy commands." "planned · bottools-core" "Public,Planned"
        }

        dev -> kbt.loggingEvents.catalogue "Extends it once, with an object"
        dev -> kbt.loggingEvents.log "Logs an event at a level"
        dev -> kbt.loggingEvents.fields "Adds the event's fields in the block"
        kbt.loggingEvents.catalogue -> kbt.loggingEvents.eventName "Builds and lists each name"
        kbt.loggingEvents.coreEvents -> kbt.loggingEvents.catalogue "Extends it, and lists the library's names"
        kbt.loggingEvents.log -> kbt.loggingEvents.eventName "Logs its text under event.name"
        kbt.loggingEvents.log -> kbt.loggingEvents.fields "Makes one for each event and runs the block on it"
        kbt.loggingEvents.log -> kbt.loggingEvents.treatment "Keeps the message to one line"
        kbt.loggingEvents.fields -> kbt.loggingEvents.treatment "Keeps a text field to one line and its limit"
        kbt.loggingEvents.eventName -> kbt.ids "Checks event names with the names' grammar"
        kbt.loggingEvents.fields -> kbt.ids "Checks field keys with the names' grammar, and records ids"
        kbt.loggingEvents.log -> klog "Hands over the record with its key-values"
        klog -> backend "Passes the record on, on the calling thread"
        kbt.configuration -> kbt.loggingEvents.coreEvents "Names the event each record is of"
        kbt.configuration -> kbt.loggingEvents.log "Logs config.unknown_key and config.loaded, once per read"
        kbt.configuration -> kbt.loggingEvents.fields "Adds the prefix, the keys and the counts"
        // ---- planned: every relationship below has a planned end ----
        kbt.runtime -> kbt.loggingEvents.coreEvents "Will add the names of its events"
        kbt.runtime -> kbt.loggingEvents.log "Will log its events"
    }

    views {
        systemContext kbt "Context" "KotlinBottools, the developer who logs through its events, and the logging library and backend under them." {
            include *
            autoLayout lr
        }
        container kbt "Containers" "The logging events, the ids and names they check their names and keys with, the logging library they hide, the configuration that logs through them, and the planned runtime that will, dashed." {
            include *
            autoLayout lr
        }
        component kbt.loggingEvents "Components" "The logging events as built at 3da4a10; the planned system that will use them is drawn dashed." {
            include *
            autoLayout tb
        }
        dynamic kbt.loggingEvents "LogEvent" "One event at a level that is on, as built." {
            dev -> kbt.loggingEvents.log "info(PollEvents.CLOSED, message) { fields }"
            kbt.loggingEvents.log -> klog "is INFO on?"
            kbt.loggingEvents.log -> kbt.loggingEvents.fields "a new one, on which the block runs once"
            kbt.loggingEvents.fields -> kbt.ids "each key checked in the names' grammar"
            kbt.loggingEvents.log -> kbt.loggingEvents.treatment "the message, kept to one line"
            kbt.loggingEvents.log -> klog "the message, the cause, event.name, then the fields"
            klog -> backend "the record with its key-values"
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
