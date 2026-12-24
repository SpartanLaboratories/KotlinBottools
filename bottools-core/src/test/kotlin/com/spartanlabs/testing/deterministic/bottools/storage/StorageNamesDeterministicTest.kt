package com.spartanlabs.testing.deterministic.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.PluginId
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
//endregion

/**
 * Deterministic tests - the exact texts of [DataSetName] and [StorageException]: the names of the library's own data
 * and of a plugin's entries, the texts `parse` reads and refuses, the order of names, the phrase of a refused name, and
 * the message of each failure kind.
 */
class StorageNamesDeterministicTest {

    private val phrase =
        "one or more dot-separated segments of lowercase letters and digits, each starting with a letter, " +
            "with single underscores allowed inside a segment, at most 67 characters in all"

    @Test
    fun `the dataset names`() {
        assertEquals("core.account_links", DataSetName.AccountLinks.value)
        assertEquals("core.guild_settings", DataSetName.GuildSettings.value)
        assertEquals("core.job_states", DataSetName.JobStates.value)
        assertEquals("core.subscriptions", DataSetName.Subscriptions.value)
        assertEquals("kv.trivia", DataSetName.ofPlugin(PluginId("trivia")).value)
    }

    @Test
    fun `parse reads a name of up to 67 characters and refuses any other text`() {
        listOf("a", "core.account_links", "kv.trivia", "a".repeat(67)).forEach { text ->
            assertEquals(text, DataSetName.parse(text).getOrThrow().value)
        }
        listOf("", "Kv.trivia", " kv.trivia", "kv..trivia", "kv_", "2kv", "a".repeat(68)).forEach { text ->
            assertIs<ValueFormatException>(DataSetName.parse(text).exceptionOrNull())
        }
    }

    @Test
    fun `names compare by their text`() {
        val names = listOf("core", "core.a", "core2", "core_a", "kv.trivia").map { DataSetName(it) }

        names.forEachIndexed { index, name ->
            names.forEachIndexed { otherIndex, other ->
                // Only the sign of a comparison is promised, never its size.
                assertEquals(index.compareTo(otherIndex), name.compareTo(other).coerceIn(-1, 1), "$name, $other")
            }
        }
    }

    @Test
    fun `the phrase of a refused name`() {
        val thrown = assertFailsWith<IllegalArgumentException> { DataSetName("A") }

        assertEquals("The name is not valid: expected $phrase", thrown.message)
        assertEquals("The text is not valid: expected $phrase", DataSetName.parse("A").exceptionOrNull()?.message)
    }

    @Test
    fun `the message of each failure kind`() {
        val messages = mapOf(
            StorageException.NotFound(DataSetName.AccountLinks) to
                "Nothing is stored under this key in core.account_links",
            StorageException.Conflict(DataSetName.AccountLinks, "a reason") to
                "The call conflicts with core.account_links: a reason",
            StorageException.Busy(5.seconds) to "The store was still busy after 5s",
            StorageException.SchemaTooNew(found = 7, supported = 5) to
                "The stored data has version 7 and this release reads up to 5",
            StorageException.Corrupt("a detail") to "The stored data cannot be read: a detail",
            StorageException.Unexpected(IllegalStateException("below")) to "The store failed unexpectedly",
        )

        messages.forEach { (failure, message) -> assertEquals(message, failure.message) }
    }
}
