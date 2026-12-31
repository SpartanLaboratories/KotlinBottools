// command-model — C4 model as code (Structurizr DSL). Source of truth for the structure shown on docs/dashboards/command-model/index.html.
// As-is at KotlinBottools feat/issue-114-command-access eb735da (2026-12-31), the command options, the command definitions, the open command classes, the registration data and the access decision inside bottools-core 1.0.0-SNAPSHOT (new, unreleased): the option keys, their eleven factory functions, the kinds, choices and mentionables, the seven kinds of ArgumentError and the internal binding of one value; the words of an invocation, Access, the two contexts of a handler, the scopes, the ready-made parts, the builder, the freeze with the model's eight rules and Discord's eight, the tree and the failure; the classes a group or a command is written as; the projection of a tree to the data that registers it; and the decision who may run a command, with the question to a server's grants and the four kinds of refusal. The other parts of the command model are planned and tagged Planned. Code is authoritative on any conflict.
workspace "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA, pre-release: six artifacts at 1.0.0-SNAPSHOT from one Gradle build, nothing published." {

    !identifiers hierarchical

    model {
        dev = person "Bot developer" "Writes a bot or a plugin on bottools-core: declares its commands once, each with its options as typed keys and its handler."

        kbt = softwareSystem "KotlinBottools" "BotTools, a Kotlin library for Discord bots on JDA; the command model is part of its artifact bottools-core." {
            commandModel = container "Command model" "Commands declared once, through a builder or as classes, and frozen into one immutable tree or a list of every fault, what Discord would refuse included; the tree as the data that registers it; the decision who may run a command; and their options, each a typed key with the reading of one given value as its type; the dispatch and the other parts are planned." "bottools-core · com.spartanlabs.bottools.command" {
                // ---- public surface ----
                optionKey = component "Option keys" "OptionKey, sealed: an Option, whose value is always there, or an OptionalOption, whose value may be absent. A key is immutable and equal to itself alone, and holds no value of an invocation." "sealed class, two final classes, one extension function" "Public"
                factories = component "Option factories" "One named function for each kind of option Discord takes, and textOption, whose value a TextParser reads. A factory throws for no fault of a definition." "11 top-level functions, ten names" "Public"
                values    = component "Kinds and values" "OptionKind, what an option's values are; Choice, one named value an option is limited to; and MentionableId, a user or a role." "enum, final class, sealed interface" "Public"
                failures  = component "ArgumentError" "What is wrong with a given argument, in seven kinds. None holds what was typed." "sealed class, internal constructors" "Public"
                words     = component "Words of an invocation" "CommandPath, the words that name a command; Invocation, one of four ways to invoke one; InvocationLocation, a server's channel or a direct message; Visibility, who sees the replies; and Acknowledgement, how a command answers Discord's deadline." "final class, three sealed interfaces, enum · command" "Public"
                access    = component "Access" "Who may run a command, as a declared value: Everyone, Manager or Administrator, each locked or not. Two of them combine to the stricter level, locked when either is. Its level names the Discord permission that meets it." "final class · command.access" "Public"
                accessGrants = component "Access grants" "AccessGrants, the question whether a server has granted something to a member who does not meet its level, and AccessRequest, what is asked. An answer can only add, and the default grants nothing. Experimental, behind an opt-in." "fun interface, final class · command.access" "Public"
                denial    = component "Denial" "A refusal, with one English text for the person refused, in four kinds: LevelNotMet, GrantUnknown, GuildOnly and OwnValueOnly. A plugin adds kinds of its own by extending it." "open class with 4 kinds · command.check" "Public"
                handlerContext = component "What a handler receives" "CommandContext, one invocation with the values of its options, and GuildCommandContext, whose server is always there. Implementing one needs an opt-in." "2 gated interfaces · command.context" "Public"
                definitions    = component "Definitions" "commandTree and CommandTreeBuilder, which take each plugin's commands as a contribution; the scopes that declare groups and commands; the settings a node states; and CommandPart, a ready-made part mounted wherever commands are declared." "final class, one function, 6 gated interfaces, fun interface · command.definition" "Public"
                classes   = component "Open command classes" "Command, the root of a group or a command written as a class: GroupCommand, LeafCommand and GuildLeafCommand, each open to a subclass, and FunctionCommand, one command with its handler in a constructor call. Each is a CommandPart, and one instance can be mounted any number of times." "4 abstract classes, 1 final class · command.definition" "Public"
                tree      = component "Command tree" "CommandTree, the commands as they were built, and CommandNode, a Group or a Leaf with its settings as they hold for it. It cannot change." "final class, sealed class · command.definition" "Public"
                definitionFailure = component "Definition failure" "CommandDefinitionFailure, a definition that cannot be used, with a CommandViolation for every fault found: the message, the plugin and, but for a fault of no command, the path." "2 final classes, internal constructors · command.definition" "Public"
                // ---- internals ----
                records   = component "Records and seal" "What each scope and each node's settings recorded, in order; and the Seal, which refuses every write once the definition has been built." "internal classes · command.definition" "Internal"
                freeze    = component "Freeze" "Runs the mounted parts, resolves each node's settings, applies the model's eight rules and then Discord's, and gives the tree or the failure." "internal class and functions · command.definition" "Internal"
                discordRules = component "Discord's rules" "Eight rules on what Discord would refuse of a definition: names and descriptions, the number of commands, groups, options and choices, the order of required options, bounds and kinds of channel, and the size of a whole command." "internal functions · command.definition" "Internal"
                registration = component "Registration data" "toCommandData(), which turns a tree into JDA's slash commands, each with its default permission and the places it can be used in. Nothing outside the tests calls it yet, and nothing is sent." "internal extension function on CommandTree · command.registration" "Internal"
                accessRule = component "Access decision" "Decides who may run a command, and who may read or change another person's value: by the place, the member's permissions in the server and, where those do not settle it, what the server has granted. It gives a success or a Denial, and logs nothing. Nothing outside the tests asks it yet." "AccessDecision, Invoker and PersonalValue, internal classes · command.check" "Internal"
                boundArguments = component "BoundArguments" "The values bound for one invocation, each by its own key. Nothing outside the tests makes one yet." "internal class · command.context" "Internal"
                binding   = component "bind" "The value of one option for what was given: what was read, a choice, what stands in for nothing, or an ArgumentError." "internal extension function on OptionKey" "Internal"
                spec      = component "OptionSpec" "What an option was declared with: its name, its description, its choices, which values it takes and how they are read (OptionValues), and what holds when nothing is given (Fallback)." "internal class, two sealed interfaces" "Internal"
                rawValue  = component "RawValue" "One given value before it is bound, as Discord sent it or as it was typed; the only type here that holds what a person typed." "internal sealed interface" "Internal"
                // ---- planned, not built ----
                checks          = component "Checks and messages" "Refuses an invocation for a reason of the command's own, and turns every refusal and failure into a message." "planned · command.check, command.message" "Public,Planned"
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

        dev -> kbt.commandModel.definitions "Declares its commands, and builds the tree once"
        dev -> kbt.commandModel.classes "Writes a group or a command as a class"
        dev -> kbt.commandModel.access "States who may run a command"
        dev -> kbt.commandModel.accessGrants "Can answer what a server has granted"
        dev -> kbt.commandModel.denial "Can add a kind of refusal"
        dev -> kbt.commandModel.handlerContext "Reads one invocation and its options in a handler"
        dev -> kbt.commandModel.tree "Reads the commands as they were built"
        dev -> kbt.commandModel.definitionFailure "Reads every fault of a definition"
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
        kbt.commandModel.definitions -> kbt.commandModel.records "Write to them"
        kbt.commandModel.definitions -> kbt.commandModel.freeze "build() closes the seal and hands the contributions over"
        kbt.commandModel.definitions -> kbt.commandModel.optionKey "A leaf declares its options by their keys"
        kbt.commandModel.definitions -> kbt.commandModel.words "State a visibility and an acknowledgement"
        kbt.commandModel.definitions -> kbt.commandModel.access "States who may run a command"
        kbt.commandModel.definitions -> kbt.commandModel.handlerContext "Type the handler of a leaf"
        kbt.commandModel.classes -> kbt.commandModel.definitions "Each is a CommandPart; states its settings, and a group adds parts"
        kbt.commandModel.classes -> kbt.commandModel.records "Hold what they declare; mounting closes the seal"
        kbt.commandModel.classes -> kbt.commandModel.optionKey "A leaf class adds its options by their keys"
        kbt.commandModel.classes -> kbt.commandModel.handlerContext "handle and the one function receive one"
        kbt.commandModel.freeze -> kbt.commandModel.records "Reads what was recorded; closes each part's scope"
        kbt.commandModel.freeze -> kbt.commandModel.definitions "Runs each mounted CommandPart"
        kbt.commandModel.freeze -> kbt.commandModel.access "Combines it with every group's above"
        kbt.commandModel.freeze -> kbt.commandModel.spec "Asks whether an option is greedy and holds its default"
        kbt.commandModel.freeze -> kbt.commandModel.discordRules "Applies them after the model's own"
        kbt.commandModel.discordRules -> kbt.commandModel.optionKey "Read each option of a command"
        kbt.commandModel.discordRules -> kbt.commandModel.spec "Read an option's bounds and choices"
        kbt.commandModel.freeze -> kbt.commandModel.tree "Makes it, when no rule is broken"
        kbt.commandModel.registration -> kbt.commandModel.tree "Projects it"
        kbt.commandModel.registration -> kbt.commandModel.access "Reads the level of each command, and its permission"
        kbt.commandModel.registration -> kbt.commandModel.optionKey "Projects each option"
        kbt.commandModel.registration -> kbt.commandModel.spec "Reads an option's bounds and choices"
        kbt.commandModel.freeze -> kbt.commandModel.definitionFailure "Fails with every fault found"
        kbt.commandModel.accessRule -> kbt.commandModel.access "Reads the level, its permission and the lock"
        kbt.commandModel.accessRule -> kbt.commandModel.accessGrants "Asks once, where the permissions do not settle it"
        kbt.commandModel.accessRule -> kbt.commandModel.denial "Fails with one"
        kbt.commandModel.accessRule -> kbt.commandModel.words "Reads the path and the place"
        kbt.commandModel.accessGrants -> kbt.commandModel.access "A request holds the access asked for"
        kbt.commandModel.accessGrants -> kbt.commandModel.words "A request holds the path and the place"
        kbt.commandModel.denial -> kbt.commandModel.access "Two kinds keep the level needed"
        kbt.commandModel.tree -> kbt.commandModel.words "Names each node by its path"
        kbt.commandModel.tree -> kbt.commandModel.access "Holds the access that applies"
        kbt.commandModel.tree -> kbt.commandModel.optionKey "A leaf holds its options"
        kbt.commandModel.definitionFailure -> kbt.commandModel.words "Names the command by its path"
        kbt.commandModel.handlerContext -> kbt.commandModel.words "Says how, where and by which words"
        kbt.commandModel.handlerContext -> kbt.commandModel.optionKey "Reads a value by its key"
        kbt.commandModel.boundArguments -> kbt.commandModel.optionKey "Holds one Result for each key"
        kbt.commandModel.words -> kbt.ids "InvocationLocation holds a GuildId and a ChannelId"
        kbt.commandModel.handlerContext -> kbt.ids "Gives the invoker as a UserId and the plugin as a PluginId"
        kbt.commandModel.definitions -> kbt.ids "A contribution is a PluginId's"
        kbt.commandModel.tree -> kbt.ids "Names the plugin of each node"
        kbt.commandModel.definitionFailure -> kbt.ids "Names the plugin of each fault"
        kbt.commandModel.definitionFailure -> kbt.failure "Extends BotToolsException"
        kbt.commandModel.accessRule -> kbt.ids "An invoker, a role and a value's owner are ids"
        kbt.commandModel.accessRule -> kbt.failure "suspendCatching lets a cancellation through"
        kbt.commandModel.accessGrants -> kbt.ids "A request names a member, their roles and a value's owner"
        kbt.commandModel.denial -> kbt.failure "Extends BotToolsException"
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
        kbt.commandModel.access -> jda "Each level has its Permission"
        kbt.commandModel.accessGrants -> jda "A request holds a member's Permissions"
        kbt.commandModel.discordRules -> kbt.text "Compare the names of choices in ASCII lower case"
        kbt.commandModel.discordRules -> jda "Take the limits it states"
        kbt.commandModel.registration -> jda "Makes its SlashCommandData"
        // ---- planned: every relationship below has a planned end ----
        kbt.commandModel.menus -> kbt.commandModel.tree "Will be entries of it"
        kbt.commandModel.typed -> kbt.commandModel.tree "Will resolve a path in it"
        kbt.commandModel.dispatcher -> kbt.commandModel.tree "Will call a leaf's handler"
        kbt.commandModel.dispatcher -> kbt.commandModel.boundArguments "Will fill one for each invocation"
        kbt.commandModel.checks -> kbt.commandModel.denial "Will refuse with kinds of its own"
        kbt.commandModel.context -> kbt.commandModel.handlerContext "Will implement it, and add the replies"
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
        kbt.commandModel.help -> kbt.commandModel.tree "Will render it"
        kbt.commandModel.settingCommands -> kbt.commandModel.definitions "Will be ready-made parts"
        kbt.commandModel.suggestions -> kbt.commandModel.optionKey "Will be declared on an option"
        kbt.commandModel.routes -> kbt.commandModel.context "Will answer a click through it"
        kbt.commandModel.fakeContext -> kbt.commandModel.dispatcher "Will drive an invocation through it"
        kbt.commandModel.settingCommands -> kbt.settings "Will read and change a setting"
        kbt.commandModel.context -> kbt.storage "Will hand a handler its stores"
        kbt.commandModel.dispatcher -> kbt.loggingEvents "Will log its events"
        kbt.runtime -> kbt.commandModel.adapters "Will hand over each event"
        kbt.runtime -> kbt.commandModel.registration "Will send what it gives to Discord"
        kbt.http -> kbt.commandModel.classes "Its online command will extend them"
        kbt.stats -> kbt.commandModel.classes "Its game command will extend them"
        kbt.plugins -> kbt.commandModel.classes "Will declare their commands on them"
    }

    views {
        systemContext kbt "Context" "KotlinBottools, the developer who declares commands and their options on it, and JDA, whose types and limits the options use." {
            include *
            autoLayout lr
        }
        container kbt "Containers" "The command model, of which the options, the definitions, the open command classes, the registration data and the access decision are built, the codecs, ids and failure model they use, and the systems its planned parts will use or serve, the planned ones dashed." {
            include *
            autoLayout lr
        }
        component kbt.commandModel "Components" "The command options, the command definitions, the open command classes, the registration data and the access decision as built at eb735da; the twelve planned parts and the planned systems are drawn dashed." {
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
