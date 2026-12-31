package com.spartanlabs.bottools.command.registration

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.access.AccessLevel
import com.spartanlabs.bottools.command.definition.CommandNode
import com.spartanlabs.bottools.command.definition.CommandTree
import com.spartanlabs.bottools.command.option.OptionKey
import com.spartanlabs.bottools.command.option.OptionValues
import com.spartanlabs.bottools.command.option.discordType
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.Permission
import net.dv8tion.jda.api.interactions.IntegrationType
import net.dv8tion.jda.api.interactions.InteractionContextType
import net.dv8tion.jda.api.interactions.commands.DefaultMemberPermissions
import net.dv8tion.jda.api.interactions.commands.build.CommandData
import net.dv8tion.jda.api.interactions.commands.build.Commands
import net.dv8tion.jda.api.interactions.commands.build.OptionData
import net.dv8tion.jda.api.interactions.commands.build.SlashCommandData
import net.dv8tion.jda.api.interactions.commands.build.SubcommandData
import net.dv8tion.jda.api.interactions.commands.build.SubcommandGroupData
//endregion

private val IN_SERVERS: Set<InteractionContextType> = setOf(InteractionContextType.GUILD)
private val IN_SERVERS_AND_DIRECT_MESSAGES: Set<InteractionContextType> =
    setOf(InteractionContextType.GUILD, InteractionContextType.BOT_DM)

/**
 * What Discord is given to register the commands of a tree: a slash command for each command and group at the top.
 *
 * A tree is built only of what Discord takes, so JDA refuses nothing of it. Nothing is sent to Discord.
 *
 * Every slash command can be installed in servers alone. Its default permission is that of the least strict command in
 * it. It is offered in direct messages with the bot only if a command in it runs there and is open to everyone.
 *
 * @receiver the tree.
 * @return the data, in the order of the tree. Each call makes its own, since JDA's data can be changed.
 */
internal fun CommandTree.toCommandData(): List<CommandData> = commands.map { slashCommand(it) }

//region Commands and groups
private fun slashCommand(node: CommandNode): SlashCommandData {
    val leaves = leavesOf(node)
    val data = Commands.slash(node.name, node.description)
        .setDefaultPermissions(defaultPermission(leaves))
        .setContexts(contexts(leaves))
        .setIntegrationTypes(IntegrationType.GUILD_INSTALL)
    when (node) {
        is CommandNode.Leaf -> data.addOptions(node.options.map { optionData(it) })
        // One at a time, so that commands and groups keep the order they were declared in.
        is CommandNode.Group -> node.children.forEach { data.addChild(it) }
    }
    return data
}

private fun SlashCommandData.addChild(child: CommandNode) {
    when (child) {
        is CommandNode.Leaf -> addSubcommands(subcommand(child))
        // Below a group at the second level stand commands alone, so its leaves are its children.
        is CommandNode.Group -> addSubcommandGroups(
            SubcommandGroupData(child.name, child.description).addSubcommands(leavesOf(child).map { subcommand(it) }),
        )
    }
}

private fun subcommand(leaf: CommandNode.Leaf): SubcommandData =
    SubcommandData(leaf.name, leaf.description).addOptions(leaf.options.map { optionData(it) })

private val CommandNode.name: String get() = path.words.last()

private fun leavesOf(node: CommandNode): List<CommandNode.Leaf> = when (node) {
    is CommandNode.Leaf -> listOf(node)
    is CommandNode.Group -> node.children.flatMap { leavesOf(it) }
}
//endregion

//region Who sees a command, and where
// Discord hides a command from everyone who has not the permission, and states it for a whole command at the top. So it
// is that of the least strict command. A tree has no empty group, so there is always one.
private fun defaultPermission(leaves: List<CommandNode.Leaf>): DefaultMemberPermissions =
    when (leaves.minOf { it.access.level }) {
        AccessLevel.EVERYONE -> DefaultMemberPermissions.ENABLED
        AccessLevel.MANAGER -> DefaultMemberPermissions.enabledFor(Permission.MANAGE_SERVER)
        AccessLevel.ADMINISTRATOR -> DefaultMemberPermissions.enabledFor(Permission.ADMINISTRATOR)
    }

// A level is one of a server, so a command that needs one has no use in a direct message.
private fun contexts(leaves: List<CommandNode.Leaf>): Set<InteractionContextType> =
    if (leaves.all { it.isServerOnly || it.access.level > AccessLevel.EVERYONE }) {
        IN_SERVERS
    } else {
        IN_SERVERS_AND_DIRECT_MESSAGES
    }
//endregion

//region Options
private fun optionData(option: OptionKey<*>): OptionData =
    OptionData(option.kind.discordType, option.name, option.description, option.isRequired)
        .also { it.addLimits(option) }

private fun <T : Any> OptionData.addLimits(option: OptionKey<T>) {
    val values = option.spec.values
    // A person picks one of the choices, and each is inside the bounds, so the bounds are not stated beside them.
    if (option.spec.choices.isEmpty()) addBounds(values)
    option.spec.choices.forEach { choice ->
        // Only the options of texts and of numbers take choices, so a value is of no other type.
        when (val value: Any = values.textOf(choice) ?: choice.value) {
            is String -> addChoice(choice.name, value)
            is Double -> addChoice(choice.name, value)
            is Number -> addChoice(choice.name, value.toLong())
        }
    }
}

private fun OptionData.addBounds(values: OptionValues<*>) {
    when (values) {
        is OptionValues.Text -> values.length?.let { length ->
            // JDA takes no shortest length of 0, which is what holds where none is stated.
            if (length.first > 0) setMinLength(length.first)
            setMaxLength(length.last)
        }
        is OptionValues.WholeNumber<*> -> values.range?.let { setRequiredRange(it.first, it.last) }
        is OptionValues.Decimal -> values.range?.let { setRequiredRange(it.start, it.endInclusive) }
        is OptionValues.Channel -> setChannelTypes(values.types)
        is OptionValues.Parsed<*>,
        OptionValues.YesNo,
        OptionValues.User,
        OptionValues.Role,
        OptionValues.Mentionable,
        OptionValues.Attachment,
        -> Unit
    }
}
//endregion
