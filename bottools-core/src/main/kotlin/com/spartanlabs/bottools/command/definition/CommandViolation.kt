package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.CommandPath
import com.spartanlabs.bottools.id.PluginId
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * One thing that is wrong with a definition of commands, for whoever wrote it to put right.
 *
 * Violations come in a [CommandDefinitionFailure]. Equality is by the path, the plugin and the message. A violation is
 * immutable.
 *
 * @property path the command or group it is about, or `null` for a fault of no command.
 * @property plugin the plugin that declared it.
 * @property message what is wrong, in English and for a log. It never holds the default of an option or the
 *   value of a choice.
 */
public class CommandViolation internal constructor(
    public val path: CommandPath?,
    public val plugin: PluginId,
    public val message: String,
) {

    /**
     * Whether [other] is a violation of the same command and plugin with the same message.
     *
     * @param other what to compare with.
     * @return `true` for a [CommandViolation] with an equal [path], [plugin] and [message], else `false`.
     */
    override fun equals(other: Any?): Boolean =
        other is CommandViolation && path == other.path && plugin == other.plugin && message == other.message

    /**
     * A hash of the path, the plugin and the message.
     *
     * @return the same hash for equal violations.
     */
    override fun hashCode(): Int = Objects.hash(path, plugin, message)

    /**
     * The violation's path, plugin and message.
     *
     * @return `CommandViolation(path=<path>, plugin=<plugin>, message=<message>)`.
     */
    override fun toString(): String = "CommandViolation(path=$path, plugin=$plugin, message=$message)"
}
