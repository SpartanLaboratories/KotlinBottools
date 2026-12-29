package com.spartanlabs.bottools.command.context

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
import com.spartanlabs.bottools.command.InvocationLocation
//endregion

/**
 * What the handler of a command that runs in servers alone is given: a [CommandContext] whose server is always there.
 *
 * Calling its members needs no opt-in. Implementing it, or delegating to it with `by`, needs the opt-in of
 * [ExperimentalForInheritanceBotToolsApi], because later releases add members to it.
 */
@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
public interface GuildCommandContext : CommandContext {

    /** The server's channel the command was invoked in, with the server. */
    override val location: InvocationLocation.Guild
}
