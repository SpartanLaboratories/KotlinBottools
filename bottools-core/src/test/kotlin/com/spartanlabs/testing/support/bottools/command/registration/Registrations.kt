package com.spartanlabs.testing.support.bottools.command.registration

//region 2. Intended Function
import net.dv8tion.jda.api.interactions.commands.Command
import net.dv8tion.jda.api.interactions.commands.build.CommandData
//endregion

/**
 * What Discord is sent for each command. The keys of an object are written in one sorted order, so two texts are equal
 * when the commands are.
 *
 * @receiver the commands to register.
 * @return the JSON of each command, by its type and name. Of two commands with one type and name, it holds the later.
 */
internal fun List<CommandData>.sent(): Map<Pair<Command.Type, String>, String> =
    associate { (it.type to it.name) to it.toData().toPrettyString() }
