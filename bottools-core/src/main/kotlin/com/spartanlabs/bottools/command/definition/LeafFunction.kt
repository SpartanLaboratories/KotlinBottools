package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.context.CommandContext
import com.spartanlabs.bottools.command.context.GuildCommandContext
//endregion

/** The handler of a command, with the type of the context it gets. */
internal sealed interface LeafFunction {

    /**
     * The handler of a command that runs in servers and in direct messages.
     *
     * @property handle the handler.
     */
    class AnyPlace(val handle: suspend CommandContext.() -> Unit) : LeafFunction

    /**
     * The handler of a command that runs in servers alone.
     *
     * @property handle the handler.
     */
    class ServerOnly(val handle: suspend GuildCommandContext.() -> Unit) : LeafFunction
}
