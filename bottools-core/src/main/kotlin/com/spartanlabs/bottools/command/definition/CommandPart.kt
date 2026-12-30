package com.spartanlabs.bottools.command.definition

/**
 * A ready-made part of a definition: commands that are written once and mounted wherever commands are declared, with
 * [CommandScope.add].
 *
 * It is mounted any number of times, and each place gets commands of its own, which belong to the plugin that mounts it
 * there. A part does not state the path of the group it is mounted in: a handler reads its own from its context.
 *
 * Every command written as a class is a part too: see [Command].
 *
 * ```kotlin
 * val credits = CommandPart {
 *     leaf("credits", "Who made it") {
 *         handler { println("$path, from $plugin") }
 *     }
 * }
 * ```
 */
public fun interface CommandPart {

    /**
     * Declares the commands of the part. Nothing in it can state the settings of the group the part is mounted in.
     *
     * It runs when the tree is built, once for each place the part is mounted in. Where the definition is refused for
     * its depth, it runs at most once for each. What it throws comes out of [CommandTreeBuilder.build].
     *
     * An implementation declares the same commands each time and does nothing else. It keeps nothing of the scope,
     * which refuses each write once this function has returned.
     *
     * @receiver the scope to declare the commands in.
     */
    public fun CommandScope.declare()
}
