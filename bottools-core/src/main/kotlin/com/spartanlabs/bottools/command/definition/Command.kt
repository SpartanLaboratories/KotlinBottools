package com.spartanlabs.bottools.command.definition

/**
 * A command or a group written as a class: the root of [GroupCommand], [LeafCommand], [GuildLeafCommand] and
 * [FunctionCommand]. Only the library's own classes extend it directly.
 *
 * It is a [CommandPart], so [CommandScope.add] mounts it and a [GroupCommand] takes it. One instance can be mounted any
 * number of times, and each place gets a command of its own, which belongs to the plugin that mounts it there.
 *
 * Once a definition that holds it has been built, it takes nothing more. That is also so when the definition was
 * refused, except for a command that a fault of depth cut off, which stays open.
 *
 * @property name the last word of the command's path.
 * @property description what the command is for, in short.
 */
public abstract class Command internal constructor(
    public val name: String,
    public val description: String,
) : CommandPart {

    /** Refuses each write to the command once it is closed. */
    internal val seal: Seal = Seal()

    /** What the class states, as a builder's block would have recorded it. */
    internal abstract val declaration: NodeDeclaration

    /**
     * Mounts the command in a scope, as [CommandScope.add] does.
     *
     * @receiver the scope to mount it in.
     * @throws IllegalStateException if the definition of that scope has been built.
     */
    final override fun CommandScope.declare() {
        // The freeze runs a part on a bare record. Any other scope mounts the command, for the freeze to read later.
        if (this is ScopeRecord) {
            record(declaration)
            seal.close()
        } else {
            add(this@Command)
        }
    }
}
