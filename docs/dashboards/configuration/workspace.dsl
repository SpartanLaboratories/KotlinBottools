// configuration — C4 model as code (Structurizr DSL). Source of truth for the structure shown on docs/dashboards/configuration/index.html.
// As-is at KotlinBottools feat/issue-72-configuration e0445c3 (2026-12-25), the configuration inside bottools-core 1.0.0-SNAPSHOT (new, unreleased): the start-up configuration of a bot with its values and its secret token, the reader of typed keys below it, and the failure that lists every problem of a read. Code is authoritative on any conflict.
workspace "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA, pre-release: six artifacts at 1.0.0-SNAPSHOT from one Gradle build, nothing published." {

    !identifiers hierarchical

    model {
        dev      = person "Bot developer" "Writes a bot on bottools-core: loads its configuration, and declares keys of its own."
        operator = person "Operator" "Sets the environment variables, the secret files and the properties file a bot starts with, and reads the problems and the warnings."

        places = softwareSystem "Environment and files" "The process's environment variables, the file a _FILE variable names, and an optional properties file." "External"

        kbt = softwareSystem "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA; the configuration is part of its artifact bottools-core." {
            configuration = container "Configuration" "BotConfig, what a bot is started with, and the reader of typed keys below it: one pass over the environment and a properties file, every problem in one failure." "bottools-core · com.spartanlabs.bottools.config" {
                // ---- public surface: what a bot is started with ----
                botConfig  = component "BotConfig" "The start-up configuration of a bot: twelve properties, made by load or by Builder.build, which hold one set of rules." "final class with a Builder and a companion" "Public"
                values     = component "Configuration values" "ShardTotal, ShardSelection and CommandRegistration, each a closed choice, and the three names in PrivilegedIntents." "sealed interfaces · object" "Public"
                secret     = component "Secret" "A text that must not be shown, such as a token: it prints as Secret(***), and expose() is the only way to its text." "final class" "Public"
                failed     = component "ConfigFailure" "Every problem of a read in one failure, each a ConfigProblem that names what to set and what was expected." "exception over BotToolsException · final class" "Public"
                // ---- public surface: the reader, Experimental ----
                key        = component "ConfigKey" "One key: its name, the parser of its value, an optional default, and whether it is a secret." "final class · Experimental" "Public"
                schema     = component "ConfigSchema" "The keys, the checks across them and the reserved namespaces; read resolves them all in one pass." "final class · Experimental" "Public"
                inputs     = component "ConfigInputs" "The prefix, the environment, the properties and the function that reads a secret file." "final class · Experimental" "Public"
                properties = component "ConfigProperties" "Reads a properties file into a map, from a path or an open reader." "object · Experimental" "Public"
                readValues = component "ConfigValues and ConfigReport" "The values of a read, each by its key, and what a check reports a problem with." "final classes · Experimental" "Public"
                // ---- internals ----
                botKeys    = component "BotConfigKeys and BotConfigRules" "The twelve keys with their parsers, and each rule of a configuration once, for a read and for a configuration made in code." "internal objects" "Internal"
                resolver   = component "KeyResolver" "Takes one key from the first place that sets it and parses it, or says what is wrong." "internal class" "Internal"
                names      = component "ConfigNames" "Makes a key's name its variable, its _FILE variable and its property under the prefix." "internal class" "Internal"
                files      = component "SecretFiles" "Reads the file a _FILE variable names, as UTF-8." "internal object" "Internal"
                unknown    = component "UnknownNames" "Finds the names under the prefix that no declared key accounts for, each with the closest declared name." "internal classes" "Internal"
            }
            text          = container "Text parsing and codecs" "TextParser and TextCodec, the vocabulary that turns text into typed values, and the codecs TextCodecs supplies." "bottools-core · com.spartanlabs.bottools.text" "Public"
            loggingEvents = container "Logging events" "EventLog, and CoreEvents with the names of the two events a read logs." "bottools-core · com.spartanlabs.bottools.logging" "Public"
            ids           = container "Ids and names" "GuildId, which names the one guild the slash commands can be registered in, beside the other ids and names." "bottools-core · com.spartanlabs.bottools.id" "Public"
            failure       = container "Failure model and Result helpers" "BotToolsException, the stackless base of every expected failure, and ValueFormatException, whose phrase says what was expected." "bottools-core · com.spartanlabs.bottools.failure, .result" "Public"
            // ---- planned, not built: the system that will be started with a configuration ----
            runtime       = container "Bot runtime" "Start-up and shutdown, the coroutine scope, the gateway, the event router, the plugin host and jobs." "planned · bottools-core" "Public,Planned"
        }

        operator -> places "Sets the variables and writes the files"
        dev -> kbt.configuration.botConfig "Loads one, or builds one in code"
        dev -> kbt.configuration.key "Declares keys of its own"
        dev -> kbt.configuration.schema "Reads its keys and the library's in one pass"
        dev -> kbt.configuration.properties "Reads its properties file"
        kbt.configuration.botConfig -> kbt.configuration.botKeys "Takes its keys, and holds a built one to their rules"
        kbt.configuration.botConfig -> kbt.configuration.schema "load reads the keys"
        kbt.configuration.botConfig -> kbt.configuration.inputs "load makes the inputs"
        kbt.configuration.botConfig -> kbt.configuration.readValues "from takes its properties"
        kbt.configuration.botConfig -> kbt.configuration.secret "Holds the token"
        kbt.configuration.botConfig -> kbt.configuration.values "Holds the shards and where commands are registered"
        kbt.configuration.botConfig -> kbt.configuration.failed "build returns every broken rule"
        kbt.configuration.values -> kbt.ids "Names one guild by its GuildId"
        kbt.configuration.botKeys -> kbt.configuration.key "Declares the twelve keys"
        kbt.configuration.botKeys -> kbt.configuration.schema "Joins them, with the check of the shard range"
        kbt.configuration.botKeys -> kbt.text "Parses with the supplied codecs and parsers of its own"
        kbt.configuration.key -> kbt.text "Holds the TextParser of its value"
        kbt.configuration.key -> kbt.configuration.secret "secret(name) gives a Secret"
        kbt.configuration.schema -> kbt.configuration.resolver "Resolves each key"
        kbt.configuration.schema -> kbt.configuration.readValues "Gives the values, and a check its report"
        kbt.configuration.schema -> kbt.configuration.unknown "Asks for the unknown names"
        kbt.configuration.schema -> kbt.configuration.failed "Returns every problem"
        kbt.configuration.schema -> kbt.loggingEvents "Logs config.unknown_key and config.loaded"
        kbt.configuration.resolver -> kbt.configuration.names "Asks for a key's names"
        kbt.configuration.resolver -> kbt.configuration.inputs "Looks in the environment, then in the properties"
        kbt.configuration.resolver -> kbt.failure "Shows the phrase of a ValueFormatException, no other failure's text"
        kbt.configuration.inputs -> kbt.configuration.files "Reads a secret file with it, unless it is given another function"
        kbt.configuration.inputs -> places "Copies the process's environment by default"
        kbt.configuration.files -> places "Reads one secret file"
        kbt.configuration.properties -> places "Reads the properties file"
        kbt.configuration.properties -> kbt.configuration.failed "Returns a file it cannot read as one problem"
        kbt.configuration.unknown -> kbt.configuration.names "Tells which names are under the prefix"
        kbt.configuration.failed -> kbt.failure "Is a BotToolsException"
        // ---- planned: the relationship below has a planned end ----
        kbt.runtime -> kbt.configuration "Will be started with a BotConfig"
    }

    views {
        systemContext kbt "Context" "KotlinBottools, the developer who loads a configuration, the operator who sets it, and the places it is read from." {
            include *
            autoLayout lr
        }
        container kbt "Containers" "The configuration, the codecs, the logging events, the ids and the failure model it builds on, and the planned bot runtime that will use it, dashed." {
            include *
            autoLayout lr
        }
        component kbt.configuration "Components" "The configuration as built at e0445c3; the planned bot runtime that will use it is drawn dashed." {
            include *
            autoLayout tb
        }
        dynamic kbt.configuration "Load" "BotConfig.load, as built." {
            dev -> kbt.configuration.botConfig "load(prefix)"
            kbt.configuration.botConfig -> kbt.configuration.inputs "The prefix and copies of the two maps"
            kbt.configuration.botConfig -> kbt.configuration.schema "read(inputs)"
            kbt.configuration.schema -> kbt.configuration.resolver "resolve(key), for each of the twelve"
            kbt.configuration.schema -> kbt.configuration.unknown "The names no key accounts for"
            kbt.configuration.schema -> kbt.loggingEvents "One warning per unknown name, then config.loaded"
            kbt.configuration.botConfig -> kbt.configuration.readValues "from(values)"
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
