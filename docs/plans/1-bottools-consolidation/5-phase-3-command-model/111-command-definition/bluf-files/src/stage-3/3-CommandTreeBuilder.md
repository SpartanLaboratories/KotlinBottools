# CommandTreeBuilder.kt (stage 3)

## What

The entry point. A builder takes each plugin's commands through `contribute` and `build()` turns them into the tree; `commandTree { }` does both in one call.

## Why

Commands come from several plugins and have to end up in one checked whole. The builder is where they are collected, and where each command is marked with the plugin that declared it, the id under which it later stores its data.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/CommandTreeBuilder.kt`
- **Integration:** uses `Seal`, `ContributionDeclaration` and `freeze` (this stage) and `PluginId`. The bot runtime, built later, calls `contribute` once for each plugin; small bots and tests use `commandTree`.
- **Impact:** public, Stable Core. 13 lines of the ABI dump. The file name fixes the JVM class `CommandTreeBuilderKt`, so it is not renamed after a release. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.BotToolsDsl
import com.spartanlabs.bottools.command.Acknowledgement
import com.spartanlabs.bottools.id.PluginId
//endregion

/**
 * Collects the commands of the plugins and builds one [CommandTree] of them, once.
 *
 * One thread at a time writes a definition. After [build], whatever it returned, the builder and every scope of its
 * blocks refuse each further write.
 *
 * @param acknowledgement the mode of every command that states none.
 */
@BotToolsDsl
public class CommandTreeBuilder(acknowledgement: Acknowledgement = Acknowledgement.Automatic()) {

    private val defaultMode = acknowledgement
    private val seal = Seal()
    private val contributions = mutableListOf<ContributionDeclaration>()

    /**
     * Takes the commands of one plugin. A plugin may contribute more than once, and the commands stand in the order
     * they were contributed in.
     *
     * @param plugin the plugin the commands belong to.
     * @param block declares the commands. It runs at once. If it throws, nothing of it is kept, and what it threw
     *   passes through.
     * @throws IllegalStateException if the definition has been built, or if [block] builds it.
     */
    public fun contribute(plugin: PluginId, block: ContributionScope.() -> Unit) {
        contributions += seal.whileOpen { ContributionDeclaration(plugin, ScopeRecord(seal)).apply(block) }
    }

    /**
     * Checks the definition and builds its tree. A definition with no contribution gives an empty tree.
     *
     * A definition with faults gives every problem found, at once. What a fault of depth cuts off is checked once that
     * fault is gone.
     *
     * The mounted parts declare their commands in this call, and what one of them throws passes through.
     *
     * @return the tree, or a failure holding a [CommandDefinitionFailure] with every problem found.
     * @throws IllegalStateException if it was called before, or if a part writes outside its own scope.
     */
    public fun build(): Result<CommandTree> {
        check(seal.close()) { FROZEN }
        return freeze(contributions, defaultMode)
    }
}

/**
 * Opens a [CommandTreeBuilder], runs [block] on it and builds the tree.
 *
 * ```kotlin
 * val tree = commandTree {
 *     contribute(PluginId("mybot")) {
 *         leaf("ping", "Says that the bot is up") {
 *             handler { println("pong, for $invoker") }
 *         }
 *     }
 * }.getOrThrow()
 * ```
 *
 * @param acknowledgement the mode of every command that states none.
 * @param block contributes the commands. What it or a part throws passes through.
 * @return the tree, or a failure holding a [CommandDefinitionFailure] with every problem found, as
 *   [CommandTreeBuilder.build] gives it.
 * @throws IllegalStateException if [block] builds the definition itself, or if a part writes outside its own scope.
 */
public fun commandTree(
    acknowledgement: Acknowledgement = Acknowledgement.Automatic(),
    block: CommandTreeBuilder.() -> Unit,
): Result<CommandTree> = CommandTreeBuilder(acknowledgement).apply(block).build()
```

- The constructor's `acknowledgement` is the mode of every leaf that states none.
- `contribute` records the contribution only when its block has returned, so a block that throws leaves nothing behind.
- `seal.whileOpen` refuses the call if the definition is already built, also when the block built it itself.
- `build` closes the seal in one atomic step: of two calls, one wins and the other throws `IllegalStateException`.
- The private property is not called `acknowledgement`, so that the compiler's message for that call on a group stays clear.
- `build` returns a `Result`. In this stage it is always a success; refusing comes in stage 4.
