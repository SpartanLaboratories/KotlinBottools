// command-model — C4 model as code (Structurizr DSL). Source of truth for the structure shown on docs/dashboards/command-model/index.html.
// As-is at KotlinBottools feat/issue-110-command-options a2d2018 (2026-12-29), the command options inside bottools-core 1.0.0-SNAPSHOT (new, unreleased): the option keys, their eleven factory functions, the kinds, choices and mentionables, the seven kinds of ArgumentError and the internal binding of one value. The other parts of the command model are planned and tagged Planned. Code is authoritative on any conflict.
workspace "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA, pre-release: six artifacts at 1.0.0-SNAPSHOT from one Gradle build, nothing published." {

    !identifiers hierarchical

    model {
        dev = person "Bot developer" "Writes a bot or a plugin on bottools-core: declares the options of its commands once, each as a typed key."

        kbt = softwareSystem "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA; the command model is part of its artifact bottools-core." {
            commandModel = container "Command model" "The options of a command, each declared once as a typed key, and the reading of one given value as its type; the definitions, the dispatch and the other parts are planned." "bottools-core · com.spartanlabs.bottools.command" {
                // ---- public surface ----
                optionKey = component "Option keys" "OptionKey, sealed: an Option, whose value is always there, or an OptionalOption, whose value may be absent. A key is immutable and equal to itself alone, and holds no value of an invocation." "sealed class, two final classes, one extension function" "Public"
                factories = component "Option factories" "One named function for each kind of option Discord takes, and textOption, whose value a TextParser reads. A factory throws for no fault of a definition." "11 top-level functions, ten names" "Public"
                values    = component "Kinds and values" "OptionKind, what an option's values are; Choice, one named value an option is limited to; and MentionableId, a user or a role." "enum, final class, sealed interface" "Public"
                failures  = component "ArgumentError" "What is wrong with a given argument, in seven kinds. None holds what was typed." "sealed class, internal constructors" "Public"
                // ---- internals ----
                binding   = component "bind" "The value of one option for what was given: what was read, a choice, what stands in for nothing, or an ArgumentError." "internal extension function on OptionKey" "Internal"
                spec      = component "OptionSpec" "What an option was declared with: its name, its description, its choices, which values it takes and how they are read (OptionValues), and what holds when nothing is given (Fallback)." "internal data class, two sealed interfaces" "Internal"
                rawValue  = component "RawValue" "One given value before it is bound, as Discord sent it or as it was typed; the only type here that holds what a person typed." "internal sealed interface" "Internal"
                // ---- planned, not built ----
                definitions     = component "Definitions" "The words the rest shares, such as a command's path and an invocation; commandTree, the builder's scopes and parts; and the freeze of one description into an immutable tree or a list of every violation." "planned · command, command.definition" "Public,Planned"
                classes         = component "Open command classes" "Command, GroupCommand, LeafCommand and the other classes a command can be written with, on the description the builder writes." "planned · command.definition" "Public,Planned"
                registration    = component "Registration" "Discord's rules held against a tree, and the tree projected to JDA's registration data." "planned · command.registration" "Internal,Planned"
                accessRule      = component "Access" "Decides who may run a command from two levels, a lock and one replaceable question." "planned · command.access" "Public,Planned"
                checks          = component "Checks and messages" "Refuses an invocation for a reason other than access, and turns every refusal and failure into a message." "planned · command.check, command.message" "Public,Planned"
                typed           = component "Typed invocation" "The prefix, the aliases, the path and the parser: a message turned into a command path and bound arguments." "planned · command.typed" "Public,Planned"
                context         = component "Context and replies" "Carries one invocation, acknowledges it on a deadline and turns each reply into the right call for the state it is in." "planned · command.context" "Public,Planned"
                dispatcher      = component "Dispatcher" "Takes one invocation from its arrival to its handler and its answer, along one path." "planned · command.dispatch" "Internal,Planned"
                adapters        = component "JDA adapters" "Translate JDA's events into invocations, and replies into JDA's requests." "planned · command.jda" "Internal,Planned"
                help            = component "Help" "Renders what a person may use, from the tree." "planned · command.help" "Public,Planned"
                settingCommands = component "Commands for a setting" "Gives a setting, a server's or a person's own, its ready-made subcommands." "planned · command.setting" "Public,Planned"
                suggestions     = component "Suggestions" "Answers Discord's requests for suggestions from a source declared on an option." "planned · command.option, command.dispatch" "Public,Planned"
                menus           = component "Context-menu entries" "Offers a command in the menu of a person or of a message." "planned · command.definition" "Public,Planned"
                routes          = component "Component routes" "Routes a click on a button or a select menu to a handler registered at start-up." "planned · command.component" "Public,Planned"
                reservation     = component "Channel reservation" "Lets a server make one group the meaning of a short typed word in one channel." "planned · command.reservation" "Public,Planned"
                fakeContext     = component "Fake context" "Runs a handler, a request for suggestions or a click without Discord, on the library's own context." "planned · test fixtures, unpublished" "Standalone,Planned"
            }
            text          = container "Text parsing and codecs" "TextParser and TextCodec, the vocabulary that turns text into typed values and typed values into stored text, and the codecs TextCodecs supplies." "bottools-core · com.spartanlabs.bottools.text" "Public"
            ids           = container "Ids and names" "GuildId, UserId, ChannelId, RoleId and MessageId over a snowflake; the six stored names SubscriptionKind, GameId, AccountKind, PluginId, JobId and SettingKey under one grammar." "bottools-core · com.spartanlabs.bottools.id" "Public"
            failure       = container "Failure model and Result helpers" "BotToolsException, the stackless base of every expected failure, and ValueFormatException; foldFailure, flatMap, recoverFailure and suspendCatching." "bottools-core · com.spartanlabs.bottools.failure, .result" "Public"
            settings      = container "Settings" "Setting<T>, a setting key with its codec and an optional default, and typed access to the settings a store keeps as text." "bottools-core · com.spartanlabs.bottools.setting" "Public"
            storage       = container "Storage" "Four keyed stores, the subscriptions and the erasure of a user's or a guild's data, whose operations suspend and return a Result, and InMemoryStorage, which implements them all." "bottools-core · com.spartanlabs.bottools.storage" "Public"
            loggingEvents = container "Logging events" "EventName, EventCatalogue and the emitter EventLog; CoreEvents, the library's own catalogue. All Experimental." "bottools-core · com.spartanlabs.bottools.logging" "Public"
            // ---- planned, not built: the systems that will stand on the command model ----
            runtime       = container "Bot runtime" "Start-up and shutdown, the coroutine scope, the gateway, the event router, the plugin host and jobs." "planned · bottools-core" "Public,Planned"
            http          = container "Outbound HTTP" "The call surface for a remote API, and the base of a command that answers from one." "planned · bottools-http" "Public,Planned"
            stats         = container "Stats framework" "The provider SPI, account links, the match tracker, game news and the ready-made parts of a game's command." "planned · bottools-stats" "Public,Planned"
            plugins       = container "Plugins" "Reaction roles, math, admin, weather and feeds, each a plugin over the runtime's contracts." "planned · bottools-plugins" "Public,Planned"
        }
        jda = softwareSystem "JDA" "The Java library the bots reach Discord through; the options use its types and its limits, and call nothing of Discord." "External"

        dev -> kbt.commandModel.factories "Declares each option once"
        dev -> kbt.commandModel.optionKey "Says what holds when nothing is given"
        dev -> kbt.commandModel.values "Lists an option's choices"
        kbt.commandModel.factories -> kbt.commandModel.optionKey "Make an Option"
        kbt.commandModel.factories -> kbt.commandModel.spec "Record what was declared"
        kbt.commandModel.factories -> kbt.commandModel.values "Take choices"
        kbt.commandModel.optionKey -> kbt.commandModel.spec "Holds it, and copies it for a new key"
        kbt.commandModel.optionKey -> kbt.commandModel.values "Names its OptionKind"
        kbt.commandModel.binding -> kbt.commandModel.optionKey "Binds one"
        kbt.commandModel.binding -> kbt.commandModel.rawValue "Takes one, or nothing"
        kbt.commandModel.binding -> kbt.commandModel.spec "Asks its values, its choices and its fallback"
        kbt.commandModel.binding -> kbt.commandModel.failures "Fails with Missing or NotAChoice"
        kbt.commandModel.spec -> kbt.commandModel.rawValue "Reads one as a typed value"
        kbt.commandModel.spec -> kbt.commandModel.failures "Fails with Unparseable or OutOfRange"
        kbt.commandModel.failures -> kbt.commandModel.optionKey "Names the option"
        kbt.commandModel.factories -> kbt.text "textOption takes a TextParser"
        kbt.commandModel.spec -> kbt.text "Reads typed text through TextParser and the codecs of TextCodecs"
        kbt.commandModel.binding -> kbt.text "Compares a choice's text in ASCII lower case"
        kbt.commandModel.optionKey -> kbt.ids "orInvoker stands a UserId in"
        kbt.commandModel.values -> kbt.ids "A mentionable is a UserId or a RoleId"
        kbt.commandModel.rawValue -> kbt.ids "Holds the id Discord sent"
        kbt.commandModel.spec -> kbt.failure "Takes the phrase of a parser's ValueFormatException"
        kbt.commandModel.failures -> kbt.failure "Extends BotToolsException"
        kbt.commandModel.factories -> jda "Takes ChannelType, gives Message.Attachment"
        kbt.commandModel.values -> jda "Each kind has its OptionType"
        kbt.commandModel.spec -> jda "Takes OptionData's limits where none are declared"
        // ---- planned: every relationship below has a planned end ----
        kbt.commandModel.definitions -> kbt.commandModel.optionKey "Will give a leaf its options"
        kbt.commandModel.classes -> kbt.commandModel.definitions "Will write the same description"
        kbt.commandModel.menus -> kbt.commandModel.definitions "Will be entries of a tree"
        kbt.commandModel.registration -> kbt.commandModel.definitions "Will read the tree"
        kbt.commandModel.typed -> kbt.commandModel.binding "Will bind each word of a message"
        kbt.commandModel.dispatcher -> kbt.commandModel.binding "Will bind the options of an invocation"
        kbt.commandModel.dispatcher -> kbt.commandModel.typed "Will resolve a typed command"
        kbt.commandModel.dispatcher -> kbt.commandModel.accessRule "Will ask who may run it"
        kbt.commandModel.dispatcher -> kbt.commandModel.checks "Will ask each check"
        kbt.commandModel.dispatcher -> kbt.commandModel.context "Will make one for each invocation"
        kbt.commandModel.dispatcher -> kbt.commandModel.help "Will answer with a help page"
        kbt.commandModel.dispatcher -> kbt.commandModel.reservation "Will look up a channel's group"
        kbt.commandModel.adapters -> kbt.commandModel.dispatcher "Will hand each event over"
        kbt.commandModel.adapters -> kbt.commandModel.rawValue "Will make one from each value Discord sends"
        kbt.commandModel.help -> kbt.commandModel.definitions "Will read the tree"
        kbt.commandModel.settingCommands -> kbt.commandModel.definitions "Will be parts of a command"
        kbt.commandModel.suggestions -> kbt.commandModel.optionKey "Will be declared on an option"
        kbt.commandModel.routes -> kbt.commandModel.context "Will answer a click through it"
        kbt.commandModel.fakeContext -> kbt.commandModel.dispatcher "Will drive an invocation through it"
        kbt.commandModel.settingCommands -> kbt.settings "Will read and change a setting"
        kbt.commandModel.context -> kbt.storage "Will hand a handler its stores"
        kbt.commandModel.dispatcher -> kbt.loggingEvents "Will log its events"
        kbt.runtime -> kbt.commandModel.adapters "Will hand over each event"
        kbt.http -> kbt.commandModel.classes "Its online command will extend them"
        kbt.stats -> kbt.commandModel.classes "Its game command will extend them"
        kbt.plugins -> kbt.commandModel.classes "Will declare their commands on them"
    }

    views {
        systemContext kbt "Context" "KotlinBottools, the developer who declares a command's options on it, and JDA, whose types and limits the options use." {
            include *
            autoLayout lr
        }
        container kbt "Containers" "The command model, of which the options are built, the codecs, ids and failure model they use, and the systems its planned parts will use or serve, the planned ones dashed." {
            include *
            autoLayout lr
        }
        component kbt.commandModel "Components" "The command options as built at a2d2018; the sixteen planned parts and the planned systems are drawn dashed." {
            include *
            autoLayout tb
        }
        dynamic kbt.commandModel "BindTyped" "One typed value bound to an option, as built." {
            dev -> kbt.commandModel.factories "integerOption with the range 1 to 10"
            kbt.commandModel.factories -> kbt.commandModel.optionKey "a key over what was declared"
            kbt.commandModel.binding -> kbt.commandModel.rawValue "the text +7, which goes into no message"
            kbt.commandModel.binding -> kbt.commandModel.spec "read it as a whole number"
            kbt.commandModel.spec -> kbt.text "TextCodecs.long over every Long"
            kbt.commandModel.spec -> kbt.commandModel.failures "outside 1 to 10: OutOfRange"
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
