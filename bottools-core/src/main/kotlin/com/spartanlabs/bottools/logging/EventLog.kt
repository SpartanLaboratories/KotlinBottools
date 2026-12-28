package com.spartanlabs.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
import io.github.oshai.kotlinlogging.Level
//endregion

/**
 * Logs named events: each a constant message beside the event's name, under [EventName.KEY], and its typed fields.
 *
 * It is held as a top-level value of the file that logs, so the logger is named after that file:
 *
 * ```kotlin
 * private val events = EventLog {}
 *
 * fun close(guild: GuildId, votes: Int) {
 *     events.info(PollEvents.CLOSED, "A poll closed") {
 *         guild(guild)
 *         count("poll.votes", votes)
 *     }
 * }
 * ```
 *
 * **One call.** For a level that is off, nothing happens and the block does not run. For a level that is on, the block
 * runs once, on the calling thread, and then the event is logged: its name first, then the fields in the order the
 * block added them. The message and every text field are kept to one line.
 *
 * **Failures.** Logging an event never fails its caller with an [Exception]: one of the block or of the logging backend
 * is caught. An [Error] passes through to the caller, and one thrown by the block leaves the event unlogged. What went
 * wrong is reported by plain lines at WARN on the same logger, which carry no field. Their own text names the event and
 * holds no key and no value of a field:
 *
 * - one line for each field left out because its key is wrong ([EventFields] has the rule), naming the field by its
 *   position in the block;
 * - one line for a block that threw, with its exception as the cause; the event is logged with the fields added so far;
 * - one line for an event that could not be logged, with the backend's exception as the cause, in place of the lines
 *   above. If that line fails too, nothing is reported.
 *
 * **Output.** An event goes through kotlin-logging and slf4j to the logging backend the application chooses; BotTools
 * ships none. The event's name and its fields travel as slf4j key-value pairs, and the backend's layout or encoder
 * decides how they are printed. A plain text layout may print a quote inside a value unescaped, and a JSON encoder
 * keeps a text value one string; see [EventFields.text]. From 1.6.8 on, Logback's JSON encoder writes a count or a
 * duration as a number and a flag as a boolean. The record is handed to the backend on the calling thread, so a
 * backend that writes before it returns holds the caller for that long.
 *
 * An instance holds no state but its logger and may be used from any thread concurrently.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @param source the calling file's own empty lambda, `{}`. It only names the logger and is never called.
 */
@ExperimentalBotToolsApi
public class EventLog(source: () -> Unit) {

    private val logger = KotlinLogging.logger(source)

    /**
     * Logs [event] at DEBUG. It never fails its caller with an [Exception], as the class says.
     *
     * @param event the event's name, from the module's own [EventCatalogue].
     * @param message what happened, as constant text: values go into the fields, and the event's name is not repeated.
     * @param cause the exception behind the event, or `null`. The backend prints it as it is, its message included.
     * @param fields adds the event's fields. It runs only when DEBUG is on, once, on the calling thread. It only adds
     *   fields and never waits, and its receiver serves only this call.
     */
    public fun debug(
        event: EventName,
        message: String,
        cause: Throwable? = null,
        fields: EventFields.() -> Unit = {},
    ) {
        emit(Level.DEBUG, event, message, cause, fields)
    }

    /**
     * Logs [event] at INFO. It never fails its caller with an [Exception], as the class says.
     *
     * @param event the event's name, from the module's own [EventCatalogue].
     * @param message what happened, as constant text: values go into the fields, and the event's name is not repeated.
     * @param cause the exception behind the event, or `null`. The backend prints it as it is, its message included.
     * @param fields adds the event's fields. It runs only when INFO is on, once, on the calling thread. It only adds
     *   fields and never waits, and its receiver serves only this call.
     */
    public fun info(
        event: EventName,
        message: String,
        cause: Throwable? = null,
        fields: EventFields.() -> Unit = {},
    ) {
        emit(Level.INFO, event, message, cause, fields)
    }

    /**
     * Logs [event] at WARN. It never fails its caller with an [Exception], as the class says.
     *
     * @param event the event's name, from the module's own [EventCatalogue].
     * @param message what happened, as constant text: values go into the fields, and the event's name is not repeated.
     * @param cause the exception behind the event, or `null`. The backend prints it as it is, its message included.
     * @param fields adds the event's fields. It runs only when WARN is on, once, on the calling thread. It only adds
     *   fields and never waits, and its receiver serves only this call.
     */
    public fun warn(
        event: EventName,
        message: String,
        cause: Throwable? = null,
        fields: EventFields.() -> Unit = {},
    ) {
        emit(Level.WARN, event, message, cause, fields)
    }

    /**
     * Logs [event] at ERROR. It never fails its caller with an [Exception], as the class says.
     *
     * @param event the event's name, from the module's own [EventCatalogue].
     * @param message what happened, as constant text: values go into the fields, and the event's name is not repeated.
     * @param cause the exception behind the event, or `null`. The backend prints it as it is, its message included.
     * @param fields adds the event's fields. It runs only when ERROR is on, once, on the calling thread. It only adds
     *   fields and never waits, and its receiver serves only this call.
     */
    public fun error(
        event: EventName,
        message: String,
        cause: Throwable? = null,
        fields: EventFields.() -> Unit = {},
    ) {
        emit(Level.ERROR, event, message, cause, fields)
    }

    private fun emit(
        level: Level,
        event: EventName,
        message: String,
        cause: Throwable?,
        fields: EventFields.() -> Unit,
    ) {
        val failure = failureOf {
            if (logger.isLoggingEnabledFor(level)) {
                val given = EventFields()
                // The exception of a block that fails is kept: the event is still logged, with the fields added so far,
                // and the failure is reported after it.
                val unfinished = failureOf { given.fields() }

                logger.at(level) {
                    this.message = logText(message)
                    this.cause = cause
                    payload = mapOf(EventName.KEY to event.value) + given.entries
                }
                given.mistakes.forEach { report("The event $event was logged without $it") }
                if (unfinished != null) report("The event $event was logged with only a part of its fields", unfinished)
            }
        }

        if (failure != null) report("The event $event could not be logged", failure)
    }

    // The report is guarded too: what failed may be the logger itself, and then there is nowhere left to report to.
    private fun report(mistake: String, failure: Exception? = null) {
        failureOf { logger.warn(failure) { mistake } }
    }
}

// The exception [action] threw, or null. Catching every Exception is the emitter's contract, that none reaches its
// caller; an Error is no failure of an event and passes through.
@Suppress("TooGenericExceptionCaught")
private inline fun failureOf(action: () -> Unit): Exception? =
    try {
        action()
        null
    } catch (failure: Exception) {
        failure
    }
