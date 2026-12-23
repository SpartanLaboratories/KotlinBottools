package com.spartanlabs.testing.support.bottools.logging

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
import ch.qos.logback.classic.Logger
import ch.qos.logback.classic.spi.ILoggingEvent
import ch.qos.logback.core.read.ListAppender
import org.slf4j.LoggerFactory
//endregion

/**
 * Runs [block] and returns every record the loggers under `com.spartanlabs` write meanwhile, in the order they are
 * written, on any thread. The records reach no other appender.
 *
 * It changes logback's process-wide state, the level and the additivity of that logger, and restores it when [block]
 * returns or throws. Tests that use it therefore run one after another, never in parallel.
 *
 * @param level the lowest level captured.
 * @param block the code whose records are captured.
 * @return the records, a copy that no later record changes.
 */
internal fun captureEvents(level: Level = Level.DEBUG, block: () -> Unit): List<ILoggingEvent> {
    val logger = LoggerFactory.getLogger("com.spartanlabs") as Logger
    val appender = ListAppender<ILoggingEvent>().apply { context = logger.loggerContext; start() }
    val before = logger.level
    val additive = logger.isAdditive

    logger.level = level
    logger.isAdditive = false
    logger.addAppender(appender)
    try {
        block()
    } finally {
        logger.detachAppender(appender)
        logger.isAdditive = additive
        logger.level = before
        appender.stop()
    }
    return appender.list.toList()
}

/** The record's key-values as pairs, in the order they were logged; empty for a record that has none. */
internal val ILoggingEvent.fields: List<Pair<String, Any?>>
    get() = keyValuePairs.orEmpty().map { it.key to it.value }
