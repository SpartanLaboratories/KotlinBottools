package com.spartanlabs.testing.support.bottools.setting

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.cancel
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.launch
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
//endregion

/**
 * Runs [check] in a coroutine that is already cancelled, and fails when [check] fails or is cut short by the
 * cancellation. Only that coroutine is cancelled, never the test's.
 *
 * @param check the calls to make and what to assert of them.
 */
internal suspend fun asCancelledCaller(check: suspend () -> Unit) {
    var completed = false
    coroutineScope {
        // Undispatched, so the body runs at once and cancels itself. A coroutine cancelled before it starts never runs.
        launch(start = CoroutineStart.UNDISPATCHED) {
            cancel()
            check()
            completed = true
        }
    }
    // A cancelled coroutine drops a CancellationException that ends it, so one thrown by a call shows only here.
    assertTrue(completed, "a call threw the caller's CancellationException")
}
