# Seal.kt (stage 3)

## What

A one-way switch that closes a definition. Every write asks it first.

## Why

A handler runs long after the tree is built and can still reach its block's scope: `this@leaf.add(…)` compiles. Without the seal, that call would quietly change a definition that has already been read.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/definition/Seal.kt`
- **Integration:** one per builder, shared by every scope and setting its blocks open. Used by the builder, the declarations and the settings records (this stage), and by each mounted part (stage 5).
- **Impact:** internal. No ABI lines. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.definition

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.concurrent.atomic.AtomicBoolean
//endregion

/**
 * Whether a definition still takes writes. It is open when it is made, and once closed it stays closed. Any thread may
 * use it.
 */
internal class Seal {

    private val isClosed = AtomicBoolean()

    /**
     * Refuses a write to a definition that takes nothing more.
     *
     * @throws IllegalStateException if the seal is closed.
     */
    fun checkOpen() = check(!isClosed.get()) { FROZEN }

    /**
     * Runs [block] where the definition takes writes, and refuses what it gives where the definition no longer does
     * after it.
     *
     * @param T what the block gives.
     * @param block the work. What it throws passes through.
     * @return what [block] gives.
     * @throws IllegalStateException if the seal is closed before the block or by it.
     */
    fun <T> whileOpen(block: () -> T): T {
        checkOpen()
        return block().also { checkOpen() }
    }

    /**
     * Closes the seal.
     *
     * @return `true` if it was open, `false` if it was closed already.
     */
    fun close(): Boolean = isClosed.compareAndSet(false, true)
}

/** The message of every write that a closed [Seal] refuses. */
internal const val FROZEN = "The command definition is frozen: it takes nothing more"
```

- `AtomicBoolean`, because a late write can come from a handler on another thread.
- `checkOpen` throws `IllegalStateException` with the message of `FROZEN`.
- `whileOpen` checks before and after its block, because the block itself can call `build()`. Without the second check, what the block declared would be left out of the tree with no error.
- `close` returns whether this call was the one that closed it, and never throws.
