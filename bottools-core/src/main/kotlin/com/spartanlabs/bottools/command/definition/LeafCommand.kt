package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
import com.spartanlabs.bottools.command.option.OptionKey
//endregion

/**
 * A command with a handler, written as a class. It runs in servers and in direct messages. A subclass states its
 * settings and its options while it is constructed, and overrides [handle].
 *
 * ```kotlin
 * class Forecast(private val weather: Weather) : LeafCommand("weather", "The weather at a place") {
 *
 *     private val place = add(stringOption("place", "A city or a postal code"))
 *
 *     init {
 *         settings.visibility(Visibility.PRIVATE)
 *     }
 *
 *     override suspend fun handle(context: CommandContext) {
 *         println(weather.at(context[place]))
 *     }
 * }
 * ```
 *
 * Nothing is checked before the definition is built, so a fault of the definition, such as an option declared twice,
 * throws nothing while the class is constructed. Building the tree reports it in a [CommandDefinitionFailure].
 *
 * One instance handles every invocation, and several can run at once. So what belongs to one invocation stays in its
 * context and in local variables, and never in a property.
 *
 * Kotlin sets the properties of a class from top to bottom, so a property is declared above everything that reads it.
 * Read earlier, it has no value yet. That is also so for an open property that a base reads in its `init` and a
 * subclass overrides.
 *
 * The members [name], [description], [settings], [add], [handle] and [declare] are all it has, and later releases add
 * none. A subclass gives its own members other names.
 *
 * @param name the last word of the command's path.
 * @param description what the command is for, in short.
 */
public abstract class LeafCommand(name: String, description: String) : Command(name, description) {

    private val leaf = LeafDeclaration<CommandContext>(name, description, seal, LeafFunction::AnyPlace)

    init {
        leaf.handler { handle(this) }
    }

    internal final override val declaration: NodeDeclaration get() = leaf

    /** Where the command states its help, its visibility, its access and its acknowledgement. */
    protected val settings: LeafSettings get() = leaf.settings

    /**
     * Declares an option of the command. The options stand in the order they are declared in.
     *
     * @param O the type of the option's key.
     * @param option the option. One key can serve several commands.
     * @return [option] itself, for [handle] to read its value by.
     * @throws IllegalStateException if a definition that holds the command has been built, even one that was refused.
     *   [Command] names the one exception.
     */
    protected fun <O : OptionKey<*>> add(option: O): O = leaf.add(option)

    /**
     * What the command does. It runs for each invocation, with the invocation's own context.
     *
     * What it throws, a cancellation included, passes unchanged to what runs the command.
     *
     * @param context the invocation, from which the options are read.
     */
    protected abstract suspend fun handle(context: CommandContext)
}

/**
 * A command that runs in servers alone, written as a class. It has what a [LeafCommand] has, and its handler gets the
 * server.
 *
 * ```kotlin
 * class Welcome : GuildLeafCommand("welcome", "Greets this server") {
 *
 *     override suspend fun handle(context: GuildCommandContext) {
 *         println("Hello, ${context.location.guild}")
 *     }
 * }
 * ```
 *
 * Nothing is checked before the definition is built, so a fault of the definition, such as an option declared twice,
 * throws nothing while the class is constructed. Building the tree reports it in a [CommandDefinitionFailure].
 *
 * One instance handles every invocation, and several can run at once. So what belongs to one invocation stays in its
 * context and in local variables, and never in a property.
 *
 * Kotlin sets the properties of a class from top to bottom, so a property is declared above everything that reads it.
 * Read earlier, it has no value yet. That is also so for an open property that a base reads in its `init` and a
 * subclass overrides.
 *
 * The members [name], [description], [settings], [add], [handle] and [declare] are all it has, and later releases add
 * none. A subclass gives its own members other names.
 *
 * @param name the last word of the command's path.
 * @param description what the command is for, in short.
 */
public abstract class GuildLeafCommand(name: String, description: String) : Command(name, description) {

    private val leaf = LeafDeclaration<GuildCommandContext>(name, description, seal, LeafFunction::ServerOnly)

    init {
        leaf.handler { handle(this) }
    }

    internal final override val declaration: NodeDeclaration get() = leaf

    /** Where the command states its help, its visibility, its access and its acknowledgement. */
    protected val settings: LeafSettings get() = leaf.settings

    /**
     * Declares an option of the command. The options stand in the order they are declared in.
     *
     * @param O the type of the option's key.
     * @param option the option. One key can serve several commands.
     * @return [option] itself, for [handle] to read its value by.
     * @throws IllegalStateException if a definition that holds the command has been built, even one that was refused.
     *   [Command] names the one exception.
     */
    protected fun <O : OptionKey<*>> add(option: O): O = leaf.add(option)

    /**
     * What the command does. It runs for each invocation, with the invocation's own context.
     *
     * What it throws, a cancellation included, passes unchanged to what runs the command.
     *
     * @param context the invocation, which names its server and from which the options are read.
     */
    protected abstract suspend fun handle(context: GuildCommandContext)
}
