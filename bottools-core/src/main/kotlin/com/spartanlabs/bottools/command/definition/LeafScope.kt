package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.option.OptionKey
//endregion

/**
 * The block of a command with a handler: its settings, its options and its one handler.
 *
 * Calling its members needs no opt-in. Implementing it, or delegating to it with `by`, needs the opt-in of
 * [ExperimentalForInheritanceBotToolsApi], because later releases add members to it.
 *
 * @param C the context the handler gets.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface LeafScope<out C : CommandContext> : LeafSettings {

    /**
     * Declares an option of the command. The options stand in the order they are declared in.
     *
     * ```kotlin
     * val city = add(stringOption("city", "Which city"))
     * ```
     *
     * @param O the type of the option's key.
     * @param option the option. One key can serve several commands.
     * @return [option] itself, for the handler to read its value by.
     * @throws IllegalStateException if the definition has been built.
     */
    public fun <O : OptionKey<*>> add(option: O): O

    /**
     * Declares what the command does. A command has exactly one handler: with none or with two, the definition is
     * refused when it is built.
     *
     * @param block what the command does. It runs for each invocation, with the invocation's own context.
     * @throws IllegalStateException if the definition has been built.
     */
    public fun handler(block: suspend C.() -> Unit)
}
