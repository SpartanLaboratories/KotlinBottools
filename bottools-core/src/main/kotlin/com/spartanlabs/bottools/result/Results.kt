package com.spartanlabs.bottools.result

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.coroutines.cancellation.CancellationException
// 3.2.2 Kotlinx extensions
import kotlinx.coroutines.currentCoroutineContext
import kotlinx.coroutines.ensureActive
//endregion

/**
 * Ends a chain of results: turns a success or an expected failure into one value.
 *
 * A failure that is not a [BotToolsException] is thrown: it is a programming error, or something a port should not
 * have returned, and this function has no [Result] to carry it in.
 * - A captured [CancellationException] is thrown as the cause of an [IllegalStateException], so that the coroutine that
 *   folds it fails instead of ending as if it had been cancelled. The wrap reads no coroutine state, so a coroutine
 *   that is itself being cancelled fails with it too. Map a captured cancellation, such as an inner timeout's, to a
 *   failure kind before the chain ends.
 * - Any other is rethrown, the same instance.
 *
 * [recoverFailure] differs: it returns a [Result], so it passes such a failure through as a value.
 *
 * An exception thrown by [onSuccess] or [onFailure] is not captured; it propagates.
 *
 * ```kotlin
 * val reply: String = parseCount(text).foldFailure(
 *     onSuccess = { count -> "Counted $count" },
 *     onFailure = { failure -> failure.message ?: "That did not work" },
 * )
 * ```
 *
 * @param T the type of the success value.
 * @param R the type both branches produce.
 * @param onSuccess maps the success value.
 * @param onFailure maps the expected failure.
 * @return what [onSuccess] or [onFailure] returned.
 * @throws IllegalStateException if the failure is a [CancellationException], which is its cause.
 * @throws Throwable the failure itself, if it is neither a [BotToolsException] nor a [CancellationException].
 */
public inline fun <T, R> Result<T>.foldFailure(
    onSuccess: (T) -> R,
    onFailure: (BotToolsException) -> R,
): R = fold(onSuccess) { e ->
    when (e) {
        is BotToolsException -> onFailure(e)
        is CancellationException -> throw IllegalStateException(
            "A captured CancellationException reached foldFailure as a failure; map it to a failure kind instead.",
            e,
        )
        else -> throw e
    }
}

/**
 * Chains a second step that can itself fail.
 *
 * On a success, [transform] runs and its result is returned as it is. On a failure, [transform] is skipped and the
 * result returned holds the same exception instance this one held.
 *
 * An exception thrown by [transform] is not captured; it propagates.
 *
 * ```kotlin
 * val reserved: Result<Reservation> = parseCount(text).flatMap { count -> reserve(count) }
 * ```
 *
 * @param T the type of this result's success value.
 * @param R the type of the success value [transform] produces.
 * @param transform the next step, run on a success only.
 * @return the result of [transform], or this failure.
 */
public inline fun <T, R> Result<T>.flatMap(transform: (T) -> Result<R>): Result<R> =
    fold({ transform(it) }, { Result.failure(it) })

/**
 * Recovers one kind of expected failure with a value.
 *
 * A failure that is an [F], an instance of a subclass included, becomes the success [transform] returns. Every other
 * failure is passed through as a value: the result returned holds the same exception instance this one held. That
 * includes one that is not a [BotToolsException], a captured [CancellationException] among them. [foldFailure]
 * differs: it returns a plain value, so it hands a [BotToolsException] to its `onFailure` and throws any other
 * failure: the same instance, or, for a captured [CancellationException], wrapped in an [IllegalStateException].
 *
 * An exception thrown by [transform] is not captured; it propagates.
 *
 * Give the kind through the lambda's parameter, because a call that names [F] must name [T] too:
 *
 * ```kotlin
 * val count: Result<Int> = parseCount(text).recoverFailure { _: ValueFormatException -> 1 }
 * ```
 *
 * @param F the kind of failure to recover.
 * @param T the type of the success value.
 * @param transform produces the replacement value from the failure.
 * @return this success, the recovered success, or any other failure unchanged.
 */
public inline fun <reified F : BotToolsException, T> Result<T>.recoverFailure(transform: (F) -> T): Result<T> =
    fold({ Result.success(it) }, { e -> if (e is F) Result.success(transform(e)) else Result.failure(e) })

/**
 * Runs [block] and captures its outcome as a [Result], without swallowing the calling coroutine's cancellation.
 *
 * | The block ... | `suspendCatching` returns or throws |
 * |---|---|
 * | returns a value | `Result.success(value)`; a [Result] the block returns is not flattened |
 * | throws an [Exception] other than a [CancellationException], [InterruptedException] included | `Result.failure(e)`, the same instance |
 * | throws a [CancellationException] while the calling coroutine is no longer active | the caller's own cancellation is thrown; the instance may differ from the one the block threw |
 * | throws a [CancellationException] while the caller is still active (an inner `withTimeout`, the `await` of a cancelled `Deferred`, one thrown with nothing cancelled) | `Result.failure`, unchanged |
 * | throws an [Error] | never caught; it propagates |
 * | returns normally, or throws a non-cancellation exception, while the caller is cancelled | the value or the failure; the cancellation is seen at the caller's next suspension point |
 *
 * The function reads only the calling coroutine's own job state.
 *
 * Two limits:
 * - Never wrap the `emit` of a `Flow`. A downstream operator's abort is a [CancellationException], and this function
 *   would capture it.
 * - Never rethrow a captured [CancellationException] without `ensureActive()`. Map it to a failure kind instead:
 *   [foldFailure] throws one that reaches it wrapped in an [IllegalStateException], which fails the calling coroutine.
 *
 * @param T the type of the value [block] returns.
 * @param block the work to run.
 * @return the block's value as a success, or the exception it threw as a failure.
 * @throws CancellationException the caller's own, when the block throws one and the calling coroutine is no longer
 *   active.
 */
// Catching every Exception is this function's contract. The catch's first statement stays exactly as written:
// detekt's SuspendFunSwallowedCancellation rule compares its text.
@Suppress("TooGenericExceptionCaught")
public suspend fun <T> suspendCatching(block: suspend () -> T): Result<T> =
    try {
        Result.success(block())
    } catch (e: Exception) {
        if (e is CancellationException) currentCoroutineContext().ensureActive()
        Result.failure(e)
    }
