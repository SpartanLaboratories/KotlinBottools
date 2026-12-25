package com.spartanlabs.testing.component.bottools.setting

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.setting.Setting
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.setting.LoosePercentCodec
import com.spartanlabs.testing.support.bottools.storage.assertNotFound
import com.spartanlabs.testing.support.bottools.text.CodecCase
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertNotEquals
import kotlin.test.assertSame
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - [Setting]: it gives back its key and codec, says whether it has a default and gives it, refuses
 * a default that its codec cannot hold or cannot read back, and is equal to itself alone.
 */
class SettingTest {

    @Test
    fun `a setting gives back its key and its codec`() {
        assertEquals(KEY, Setting(KEY, TextCodecs.int(0..9)).key)
        assertEquals(KEY, Setting(KEY, TextCodecs.int(0..9), 1).key)
        assertSame(TextCodecs.roleId, Setting(KEY, TextCodecs.roleId).codec)
        assertSame(LoosePercentCodec, Setting(KEY, LoosePercentCodec).codec)
    }

    @Test
    fun `a setting without a default has none`() {
        val setting = Setting(KEY, TextCodecs.roleId)

        assertFalse(setting.hasDefault)
        assertNotFound(DataSetName.GuildSettings, setting.defaultValue())
    }

    @Test
    fun `a setting with a default gives that instance at every read`() {
        val default = listOf(1, 2)
        val setting = Setting(KEY, TextCodecs.list(TextCodecs.int(1..9), 0..3), default)

        assertTrue(setting.hasDefault)
        repeat(2) { assertSame(default, setting.defaultValue().getOrThrow()) }
    }

    @Test
    fun `false, zero and an empty list are defaults`() {
        val ofFalse = Setting(KEY, TextCodecs.boolean, false)
        val ofZero = Setting(KEY, TextCodecs.int(0..9), 0)
        val ofEmpty = Setting(KEY, TextCodecs.list(TextCodecs.int(1..9), 0..3), emptyList())

        listOf(ofFalse, ofZero, ofEmpty).forEach { assertTrue(it.hasDefault) }
        assertEquals(Result.success(false), ofFalse.defaultValue())
        assertEquals(Result.success(0), ofZero.defaultValue())
        assertEquals(Result.success(emptyList()), ofEmpty.defaultValue())
    }

    @Test
    fun `every value of every codec case can be a default`() {
        CodecCase.ALL.forEach { assertHoldsAsDefault(it) }
    }

    @Test
    fun `a default that the codec cannot hold is refused`() {
        CodecCase.ALL.forEach { assertRefusesAsDefault(it) }
    }

    @Test
    fun `a default that encodes and does not decode is refused`() {
        assertEquals("101", LoosePercentCodec.encode(101))
        assertFailsWith<IllegalArgumentException> { Setting(KEY, LoosePercentCodec, 101) }
        assertEquals(Result.success(100), Setting(KEY, LoosePercentCodec, 100).defaultValue())
    }

    @Test
    fun `two settings of one key and codec are not equal`() {
        val one = Setting(KEY, TextCodecs.boolean)
        val other = Setting(KEY, TextCodecs.boolean)

        assertEquals(one, one)
        assertNotEquals(one, other)
        assertEquals(2, setOf(one, other).size)
    }

    private fun <T : Any> assertHoldsAsDefault(case: CodecCase<T>) {
        case.values.forEach {
            assertEquals(Result.success(it), Setting(KEY, case.codec, it).defaultValue(), "$case of $it")
        }
    }

    private fun <T : Any> assertRefusesAsDefault(case: CodecCase<T>) {
        case.unheld.forEach {
            assertFailsWith<IllegalArgumentException>("$case of $it") { Setting(KEY, case.codec, it) }
        }
    }

    private companion object {
        val KEY: SettingKey = SettingKey("sample")
    }
}
