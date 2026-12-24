package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
//endregion

/**
 * The base of every failure a store returns in a [Result].
 *
 * It has six kinds: [NotFound], [Conflict], [Busy], [SchemaTooNew], [Corrupt] and [Unexpected]. A caller branches on
 * them with an `else`, because a later release can add a kind. Only this library adds a kind directly under this type;
 * a store that has more to say refines one of the six by extending it, and its failure is then met as that kind.
 *
 * No message and no property holds a stored text: neither a key's text, nor a value, an account, a cursor, a target or
 * an error. The [cause] is the exception of the layer below, and its own message is that layer's.
 *
 * An instance is stackless, as every [BotToolsException] is, so a log of a failure with no cause shows only its type
 * and message.
 *
 * @param message the failure's message, constant text and non-sensitive fields only.
 * @param cause the lower-level exception this failure wraps, or `null` when it wraps none.
 */
// Abstract with no abstract member by design: a bare instance has no meaning, only a kind does.
@Suppress("AbstractClassCanBeConcreteClass")
public abstract class StorageException internal constructor(
    message: String,
    cause: Throwable?,
) : BotToolsException(message, cause) {

    /**
     * Nothing is stored under the key a call asked for.
     *
     * It is returned by a read of one thing, and by a change that needs a row to be there, as recording a poll of a
     * [SubscriptionStore] does. A list never returns it: a list with nothing in it is an empty list and a success.
     *
     * @property dataSet the set of data that was asked; the key itself is not named.
     * @param cause the lower-level exception this failure wraps, or `null` when it wraps none.
     */
    public open class NotFound(public val dataSet: DataSetName, cause: Throwable? = null) :
        StorageException("Nothing is stored under this key in $dataSet", cause)

    /**
     * The call would break a constraint that the store enforces, so it was not applied.
     *
     * The stores of this library have no rule beyond their key, and a write to a key that is taken replaces what is
     * there, or keeps it for a subscription. The kind is for a store that enforces more.
     *
     * @property dataSet the set of data the call was about.
     * @property reason which constraint, in words that hold no stored text.
     * @param cause the lower-level exception this failure wraps, or `null` when it wraps none.
     * @throws IllegalArgumentException if [reason] is blank.
     */
    public open class Conflict(public val dataSet: DataSetName, public val reason: String, cause: Throwable? = null) :
        StorageException("The call conflicts with $dataSet: $reason", cause) {

        init {
            require(reason.isNotBlank()) { "The reason must not be blank" }
        }
    }

    /**
     * The store was held by other work for longer than the call waits.
     *
     * It is the one kind that can pass on its own, so the same call can succeed later.
     *
     * How long a call may wait is the store's own bound, set by the store or by whoever configures it, and no store
     * interface states one. A store without a bound waits for as long as it takes and never returns this kind;
     * [InMemoryStorage] is one.
     *
     * @property waited how long the call waited before it gave up.
     * @param cause the lower-level exception this failure wraps, or `null` when it wraps none.
     */
    public open class Busy(public val waited: Duration, cause: Throwable? = null) :
        StorageException("The store was still busy after $waited", cause)

    /**
     * The stored data was written by a newer release of the library than this one, which cannot read it.
     *
     * @property found the version of the stored data.
     * @property supported the newest version this release reads.
     * @param cause the lower-level exception this failure wraps, or `null` when it wraps none.
     */
    public open class SchemaTooNew(public val found: Int, public val supported: Int, cause: Throwable? = null) :
        StorageException("The stored data has version $found and this release reads up to $supported", cause)

    /**
     * Something is stored, and it cannot be read as what it should be.
     *
     * @property detail what could not be read, never the text itself.
     * @param cause the lower-level exception this failure wraps, or `null` when it wraps none.
     * @throws IllegalArgumentException if [detail] is blank.
     */
    public open class Corrupt(public val detail: String, cause: Throwable? = null) :
        StorageException("The stored data cannot be read: $detail", cause) {

        init {
            require(detail.isNotBlank()) { "The detail must not be blank" }
        }
    }

    /**
     * Any failure of the store that is none of the other five kinds. The cause says what happened.
     *
     * @param cause the lower-level exception this failure wraps.
     */
    public open class Unexpected(cause: Throwable) : StorageException("The store failed unexpectedly", cause)
}
