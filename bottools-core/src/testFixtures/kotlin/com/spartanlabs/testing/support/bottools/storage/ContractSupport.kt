package com.spartanlabs.testing.support.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.StorageException
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.coroutines.cancellation.CancellationException
import kotlin.random.Random
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.cancel
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.launch
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
//endregion

/** Texts that every store refuses: each holds U+0000 or an unpaired surrogate. */
internal val UNSTORABLE_TEXTS: List<String> =
    listOf("\u0000", "a\u0000b", "\uD83D", "\uDE00", "a\uD83D", "\uDE00a", "\uDE00\uD83D", "\uD83D\uD83D\uDE00")

/** Texts that every store returns as they were given, each one that a store could trim, fold, normalize or misread. */
internal val STORABLE_TEXTS: List<String> =
    listOf("a", " ", " a ", "a\r\nb\tc", "\u0001", "\uFFFF", "\u00E9", "e\u0301", "\uD83D\uDE00", "'; --", "null")

/**
 * Asserts that [result] is the failure of a read of [dataSet] that found nothing.
 *
 * @param dataSet the set of data the failure has to name.
 * @param result what the read returned.
 */
internal fun assertNotFound(dataSet: DataSetName, result: Result<*>) {
    assertEquals(dataSet, assertIs<StorageException.NotFound>(result.exceptionOrNull()).dataSet)
}

/**
 * Asserts that [call] throws a [CancellationException] when a cancelled coroutine makes it. Only the coroutine that
 * makes the call is cancelled, never the test's.
 *
 * @param call the call to make.
 */
internal suspend fun assertCancelled(call: suspend () -> Unit) {
    coroutineScope {
        // Undispatched, so the body runs at once and cancels itself. A coroutine cancelled before it starts never runs.
        launch(start = CoroutineStart.UNDISPATCHED) {
            cancel()
            assertFailsWith<CancellationException> { call() }
        }
    }
}

/**
 * This list shuffled, the same way in every run, so that a store is not handed its data in the order it has to return.
 *
 * @return a new list of the same elements.
 */
internal fun <T> List<T>.outOfOrder(): List<T> = shuffled(Random(SEED))

// Any fixed number: it only makes each run shuffle alike.
private const val SEED = 69
