package com.spartanlabs.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

/**
 * The list of one module's event names. A module extends it once, with an `object` that declares every event it
 * logs through its [EventLog]s:
 *
 * ```kotlin
 * object PollEvents : EventCatalogue() {
 *     /** INFO, once per closed poll. Fields: `guild.id`, `poll.votes`. */
 *     val CLOSED: EventName = event("poll.closed")
 * }
 * ```
 *
 * Each event is one `SCREAMING_SNAKE_CASE` constant, set by its initialiser with `event("…")`, never by a getter and
 * never lazily. The KDoc of each constant states the event's level, when it fires and its fields.
 *
 * Names are registered only while the `object` is initialised, which the JVM completes before any other thread can use
 * it, so [events] may be read from any thread. A subclass that is not an `object` registers its names while an instance
 * is constructed, and that instance may be read from another thread only once it is safely published to it.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 */
// Abstract with no abstract member: only a module's own subclass has names to list.
@Suppress("AbstractClassCanBeConcreteClass")
@ExperimentalBotToolsApi
public abstract class EventCatalogue protected constructor() {

    private val listed = LinkedHashSet<EventName>()

    /** The names of this catalogue, in the order they are declared. Each read returns a new read-only copy. */
    public val events: List<EventName>
        get() = listed.toList()

    /**
     * Adds the event [name] to this catalogue; called only from the initialiser of a constant.
     *
     * In an `object`, a failure surfaces when the object is initialised, as an [ExceptionInInitializerError] with the
     * [IllegalArgumentException] as its cause, and as a [NoClassDefFoundError] at every later use of the object.
     *
     * @param name the event's name, a literal in the grammar of [EventName].
     * @return the name, now listed in [events].
     * @throws IllegalArgumentException if [name] is outside the grammar, or is already in this catalogue.
     */
    protected fun event(name: String): EventName =
        EventName(name).also { require(listed.add(it)) { "The event name $it is already in this catalogue" } }
}
