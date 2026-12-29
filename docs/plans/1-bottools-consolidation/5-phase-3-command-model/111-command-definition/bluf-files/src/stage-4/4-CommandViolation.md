# CommandViolation.kt (stage 4)

## What

One thing that is wrong with a definition: which command, which plugin declared it, and a message.

## Why

A definition error stops start-up, and whoever reads the log has to find the culprit among many plugins. A message alone would not say where: `path=movie search, plugin=mybot, message=The command has no handler`.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandViolation.kt`
- **Integration:** made by `violationsOf` and listed by `CommandDefinitionFailure` (both this stage). It uses `CommandPath` (stage 1) and `PluginId`.
- **Impact:** public, Stable Core, with an internal constructor. 9 lines of the ABI dump. No existing code changes.

## How

```kotlin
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
 * @property message what is wrong, in English and for a log. It never holds the default of an option.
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
```

- `path` is nullable: some faults belong to no command, such as parts nested too deep directly in a plugin's block.
- Equality is by all three properties, so a test can compare whole lists.
- There is no kind or code to branch on. The message is English, meant for a log.
