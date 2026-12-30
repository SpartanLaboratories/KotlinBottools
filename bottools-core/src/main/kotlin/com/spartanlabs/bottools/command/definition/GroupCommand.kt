package com.spartanlabs.bottools.command.definition

/**
 * A group of commands written as a class. A subclass states its settings and adds its commands while it is constructed.
 *
 * ```kotlin
 * class Music(player: Player) : GroupCommand("music", "Plays music") {
 *     init {
 *         settings.visibility(Visibility.PRIVATE)
 *         add(Play(player), Stop(player))
 *     }
 * }
 * ```
 *
 * Kotlin sets the properties of a class from top to bottom, so a property is declared above everything that reads it.
 * Read earlier, it has no value yet. That is also so for an open property that a base reads in its `init` and a
 * subclass overrides.
 *
 * The members [name], [description], [settings], [add] and [declare] are all it has, and later releases add none. A
 * subclass gives its own members other names.
 *
 * @param name the last word of the group's path.
 * @param description what the group is for, in short.
 */
// Abstract with no abstract member: a group that adds no command is a fault of the definition.
@Suppress("AbstractClassCanBeConcreteClass")
public abstract class GroupCommand(name: String, description: String) : Command(name, description) {

    private val group = GroupDeclaration(name, description, seal)

    internal final override val declaration: NodeDeclaration get() = group

    /** Where the group states its help, its visibility and its access. */
    protected val settings: NodeSettings get() = group.settings

    /**
     * Adds commands to the group, in order: other commands written as classes, and any ready-made part.
     *
     * @param parts the commands and the parts. Each can also be added elsewhere.
     * @throws IllegalStateException if a tree that holds the group has been built.
     */
    protected fun add(vararg parts: CommandPart) {
        group.add(*parts)
    }
}
