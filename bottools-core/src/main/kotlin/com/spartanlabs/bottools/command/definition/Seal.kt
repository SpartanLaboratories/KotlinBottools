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
