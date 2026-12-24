package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
import com.spartanlabs.bottools.result.foldFailure
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.StorageException
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertSame
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [StorageException] in isolation: each of its six kinds is a stackless [BotToolsException] that
 * keeps its cause and carries its own properties, a store's own kind is met as the one it refines, and a blank reason
 * or detail is refused.
 */
class StorageExceptionTest {

    private val cause = IllegalStateException("below")

    private val kinds: List<(Throwable) -> StorageException> = listOf(
        { StorageException.NotFound(DataSetName.JobStates, it) },
        { StorageException.Conflict(DataSetName.JobStates, "a reason", it) },
        { StorageException.Busy(5.seconds, it) },
        { StorageException.SchemaTooNew(found = 7, supported = 5, it) },
        { StorageException.Corrupt("a detail", it) },
        { StorageException.Unexpected(it) },
    )

    @Test
    fun `each kind is a stackless BotToolsException that keeps its cause`() {
        kinds.forEach { kind ->
            val failure = assertIs<BotToolsException>(kind(cause))

            assertSame(cause, failure.cause)
            assertTrue(failure.stackTrace.isEmpty(), failure.toString())
        }
    }

    @Test
    fun `a kind carries what it says about the failure`() {
        val conflict = StorageException.Conflict(DataSetName.AccountLinks, "a reason")
        val tooNew = StorageException.SchemaTooNew(found = 7, supported = 5)

        assertEquals(DataSetName.AccountLinks, StorageException.NotFound(DataSetName.AccountLinks).dataSet)
        assertEquals(5.seconds, StorageException.Busy(5.seconds).waited)
        assertEquals(DataSetName.AccountLinks to "a reason", conflict.dataSet to conflict.reason)
        assertEquals(7 to 5, tooNew.found to tooNew.supported)
        assertEquals("a detail", StorageException.Corrupt("a detail").detail)
    }

    @Test
    fun `a store's own kind is met as the one it refines`() {
        val result: Result<String> = Result.failure(LockedOut())

        val met = result.foldFailure({ "a value" }) { failure ->
            when (failure) {
                is StorageException.Busy -> "busy"
                else -> "another kind"
            }
        }

        assertEquals("busy", met)
    }

    @Test
    fun `a blank reason or detail is refused`() {
        listOf("", " ").forEach { text ->
            assertFailsWith<IllegalArgumentException> { StorageException.Conflict(DataSetName.JobStates, text) }
            assertFailsWith<IllegalArgumentException> { StorageException.Corrupt(text) }
        }
    }

    private class LockedOut : StorageException.Busy(5.seconds)
}
