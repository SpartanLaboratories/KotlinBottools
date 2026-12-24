package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.storage.DataSetName
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [DataSetName] in isolation: every plugin id has a dataset, the constructor and `parse` accept and
 * refuse the same texts, and a name prints as its text and sorts as it.
 */
class DataSetNameTest {

    @Test
    fun `the longest plugin id has a dataset`() {
        val longest = "a".repeat(64)

        assertEquals("kv.$longest", DataSetName.ofPlugin(PluginId(longest)).value)
    }

    @Test
    fun `the constructor and parse hold one rule`() {
        listOf("a", "core.account_links", "kv." + "a".repeat(64)).forEach { text ->
            assertEquals(Result.success(DataSetName(text)), DataSetName.parse(text))
        }
        listOf("", "Core", "core..links", " core", "a".repeat(68), "\uD83D").forEach { text ->
            assertFailsWith<IllegalArgumentException> { DataSetName(text) }
            assertIs<ValueFormatException>(DataSetName.parse(text).exceptionOrNull())
        }
    }

    @Test
    fun `a name prints as its text and sorts as it`() {
        val names = listOf(DataSetName.JobStates, DataSetName.ofPlugin(PluginId("trivia")), DataSetName.AccountLinks)

        assertEquals(
            listOf("core.account_links", "core.job_states", "kv.trivia"),
            names.sorted().map { it.toString() },
        )
        assertTrue(DataSetName.AccountLinks < DataSetName.GuildSettings)
    }
}
