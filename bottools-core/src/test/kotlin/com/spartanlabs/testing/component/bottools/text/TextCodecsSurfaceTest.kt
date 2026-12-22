package com.spartanlabs.testing.component.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.text.TextCodec
import com.spartanlabs.bottools.text.TextCodecs
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.reflect.Modifier
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertSame
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - the public surface of [TextCodecs]: exactly the six getters and the seven factories, by name and
 * parameter types, with no `$default` method and no public field other than `INSTANCE`, in a final class; every getter
 * returns a [TextCodec], and each of the six properties is the same instance on two reads.
 */
class TextCodecsSurfaceTest {

    private val type = TextCodecs::class.java

    @Test
    fun `the public methods are exactly the six getters and the seven factories`() {
        // Each entry is the method's name followed by the simple names of its erased parameter types.
        val methods = type.declaredMethods.filter { Modifier.isPublic(it.modifiers) }
            .map { method -> method.name + method.parameterTypes.joinToString(", ", "(", ")") { it.simpleName } }
            .toSet()

        assertEquals(
            setOf(
                "getBoolean()",
                "getGuildId()",
                "getUserId()",
                "getChannelId()",
                "getRoleId()",
                "getMessageId()",
                "text(int)",
                "int(IntRange)",
                "long(LongRange)",
                "duration(ClosedRange)",
                "enumeration(List)",
                "enumeration(List, Function1)",
                "list(TextCodec, IntRange)",
            ),
            methods,
        )
    }

    @Test
    fun `there is no default-argument method, no public field but INSTANCE, and the class is final`() {
        assertTrue(type.declaredMethods.none { it.name.endsWith("\$default") })
        assertEquals(
            listOf("INSTANCE"),
            type.declaredFields.filter { Modifier.isPublic(it.modifiers) }.map { it.name },
        )
        assertTrue(Modifier.isFinal(type.modifiers))
    }

    @Test
    fun `every getter returns TextCodec`() {
        type.declaredMethods.filter { Modifier.isPublic(it.modifiers) && it.name.startsWith("get") }.forEach {
            assertEquals(TextCodec::class.java, it.returnType, it.name)
        }
    }

    @Test
    fun `each property is the same instance on two reads`() {
        assertSame(TextCodecs.boolean, TextCodecs.boolean)
        assertSame(TextCodecs.guildId, TextCodecs.guildId)
        assertSame(TextCodecs.userId, TextCodecs.userId)
        assertSame(TextCodecs.channelId, TextCodecs.channelId)
        assertSame(TextCodecs.roleId, TextCodecs.roleId)
        assertSame(TextCodecs.messageId, TextCodecs.messageId)
    }
}
