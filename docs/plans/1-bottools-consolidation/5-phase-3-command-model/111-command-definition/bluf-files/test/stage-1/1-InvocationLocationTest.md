# InvocationLocationTest.kt (stage 1)

## What

Component tests for `InvocationLocation`: three cases on what each place holds, equality and text.

## Why

The equality is written by hand. Without a test, a slip such as a direct message equalling a server's channel of the same id would go unnoticed.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/InvocationLocationTest.kt`
- **Integration:** tests `Guild` and `DirectMessage` (stage 1). Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.InvocationLocation
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals
//endregion

/** Component tests - [InvocationLocation]: what each place holds, its equality and its text. */
class InvocationLocationTest {

    private val server = InvocationLocation.Guild(GuildId(1), ChannelId(2))
    private val direct = InvocationLocation.DirectMessage(ChannelId(2))

    @Test
    fun `each place holds what it was made with`() {
        val places: List<InvocationLocation> = listOf(server, direct)

        assertEquals(List(2) { ChannelId(2) }, places.map { it.channel })
        assertEquals(GuildId(1), server.guild)
    }

    @Test
    fun `places are equal by their ids, and a direct message never equals a server's channel`() {
        val sameServer = InvocationLocation.Guild(GuildId(1), ChannelId(2))
        val sameDirect = InvocationLocation.DirectMessage(ChannelId(2))

        assertEquals(server, sameServer)
        assertEquals(server.hashCode(), sameServer.hashCode())
        assertEquals(direct, sameDirect)
        assertEquals(direct.hashCode(), sameDirect.hashCode())

        assertNotEquals(server, InvocationLocation.Guild(GuildId(3), ChannelId(2)))
        assertNotEquals(server, InvocationLocation.Guild(GuildId(1), ChannelId(3)))
        assertNotEquals(direct, InvocationLocation.DirectMessage(ChannelId(3)))
        assertNotEquals<InvocationLocation>(server, direct)
        assertNotEquals<InvocationLocation>(direct, server)
    }

    @Test
    fun `each place prints its ids`() {
        assertEquals("Guild(guild=1, channel=2)", server.toString())
        assertEquals("DirectMessage(channel=2)", direct.toString())
    }
}
```

- Both places give their channel through the common type; a server's also gives its server.
- Equal ids give equal places with one hash. Another server, another channel or the other kind is not equal.
- The texts are `Guild(guild=1, channel=2)` and `DirectMessage(channel=2)`.
