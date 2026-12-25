package com.spartanlabs.testing.gating.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.config.ConfigInputs
import com.spartanlabs.bottools.config.ConfigKey
import com.spartanlabs.bottools.config.ConfigSchema
import com.spartanlabs.bottools.logging.CoreEvents
import com.spartanlabs.bottools.logging.EventName
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.logging.captureEvents
import com.spartanlabs.testing.support.bottools.logging.fields
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue
//endregion

/**
 * Gating tests - the operator's table of logging events, `docs/logging-events.md`, says what the code logs: every event
 * of the catalogue, and the level and the fields each one is logged with.
 */
@OptIn(ExperimentalBotToolsApi::class)
class LoggingEventsTableGatingTest {

    // The build's test task sets bottools.root.dir to the root of the repository, where docs/logging-events.md is read.
    private val root = Path.of(checkNotNull(System.getProperty(ROOT_PROPERTY)) { "$ROOT_PROPERTY is not set" })
    private val lines: List<String> = Files.readAllLines(root.resolve("docs/logging-events.md"))

    @Test
    fun `the table lists every event of the catalogue and no other, in its order`() {
        val listed = rowsUnder("| Event |").map { row -> namesIn(row.first()).single() }

        assertEquals(CoreEvents.events.map { it.value }, listed)
    }

    @Test
    fun `each row says the level and the fields its event is logged with`() {
        val declared = rowsUnder("| Event |").associate { row ->
            namesIn(row.first()).single() to (row[1] to namesIn(row.last()).toSet())
        }

        val logged = captureEvents { readThatLogsEveryField() }
            .groupBy { record -> record.fields.first { (key, _) -> key == EventName.KEY }.second }
            .mapValues { (_, records) ->
                val fields = records.flatMap { it.fields }.map { (key, _) -> key }.toSet() - EventName.KEY
                records.map { it.level.toString() }.distinct().single() to fields
            }

        assertEquals<Map<out Any?, Pair<String, Set<String>>>>(declared, logged)
    }

    @Test
    fun `each field of the events has its own row`() {
        assertEquals(
            rowsUnder("| Event |").flatMap { row -> namesIn(row.last()) }.distinct(),
            rowsUnder("| Field |").map { row -> namesIn(row.first()).single() },
        )
    }

    //region Helpers
    // One key from each place a value comes from, and one name that is close to a declared one.
    private fun readThatLogsEveryField() {
        val schema = ConfigSchema.of(
            ConfigKey.secret("token"),
            ConfigKey.required("region", TextCodecs.text(20)),
            ConfigKey.required("colour", TextCodecs.text(20)),
            ConfigKey.defaulted("retries", TextCodecs.int(0..9), 3),
        )
        val environment = mapOf("BOT_TOKEN_FILE" to "token.txt", "BOT_REGION" to "north", "BOT_REGIO" to "north")
        val inputs = ConfigInputs("BOT", environment, mapOf("bot.colour" to "red")) { Result.success("a.token") }
        assertTrue(schema.read(inputs).isSuccess)
    }

    // The cells of the rows of the table whose heading starts with [heading], down to the first line outside it.
    private fun rowsUnder(heading: String): List<List<String>> =
        lines.dropWhile { !it.startsWith(heading) }
            .drop(2)
            .takeWhile { it.startsWith("|") }
            .map { row -> row.trim('|', ' ').split('|').map(String::trim) }

    private fun namesIn(cell: String): List<String> = NAME.findAll(cell).map { it.groupValues[1] }.toList()

    private companion object {
        const val ROOT_PROPERTY = "bottools.root.dir"

        // A name in code marks.
        //language=RegExp
        val NAME = Regex("`([^`]+)`")
    }
    //endregion
}
