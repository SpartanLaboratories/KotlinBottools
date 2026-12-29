package com.spartanlabs.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.command.Invocation
import com.spartanlabs.bottools.command.InvocationLocation
import com.spartanlabs.bottools.command.option.Option
import com.spartanlabs.bottools.command.option.OptionalOption
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.UserId
//endregion

/**
 * What the handler of a command is given: one invocation, and the values of its options.
 *
 * A context is made for one invocation and is never shared with another. A handler runs only once every argument given
 * has been bound to its option, so an invocation with a faulty argument never reaches one.
 *
 * Calling its members needs no opt-in. Implementing it, or delegating to it with `by`, needs the opt-in of
 * [ExperimentalForInheritanceBotToolsApi], because later releases add members to it.
 */
@BotToolsDsl
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface CommandContext {

    /** How the command was invoked. */
    public val invocation: Invocation

    /** The person who invoked the command. */
    public val invoker: UserId

    /** Where the command was invoked. */
    public val location: InvocationLocation

    /** The canonical path of the command, whatever words the person used. */
    public val path: CommandPath

    /** The words the person used to name the command: an alias where one was used, and else the same as [path]. */
    public val invokedAs: CommandPath

    /** The plugin that declared the command. It is the id the command stores its data under. */
    public val plugin: PluginId

    /**
     * The value of an option that always has one.
     *
     * @param T the type of the option's value.
     * @param option an option the command declares: the very key it was declared with.
     * @return what was given, or else what stands in for it.
     * @throws IllegalArgumentException if the command does not declare [option]. The message names the option.
     */
    public operator fun <T : Any> get(option: Option<T>): T

    /**
     * The value of an option that may be absent.
     *
     * @param T the type of the option's value.
     * @param option an option the command declares: the very key it was declared with.
     * @return what was given, or a failure holding
     *   [ArgumentError.Missing][com.spartanlabs.bottools.command.option.ArgumentError.Missing] if nothing was.
     * @throws IllegalArgumentException if the command does not declare [option]. The message names the option.
     */
    public fun <T : Any> optional(option: OptionalOption<T>): Result<T>
}
