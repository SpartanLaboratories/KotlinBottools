package com.spartanlabs.testing.component.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.config.PrivilegedIntents
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.requests.GatewayIntent
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/** Component tests - [PrivilegedIntents] against JDA's `GatewayIntent`. */
class PrivilegedIntentsTest {

    @Test
    fun `each constant is the name of JDA's constant for the intent`() {
        val names = listOf(
            PrivilegedIntents.GUILD_MEMBERS,
            PrivilegedIntents.GUILD_PRESENCES,
            PrivilegedIntents.MESSAGE_CONTENT,
        )

        assertEquals(
            listOf(GatewayIntent.GUILD_MEMBERS, GatewayIntent.GUILD_PRESENCES, GatewayIntent.MESSAGE_CONTENT),
            names.map(GatewayIntent::valueOf),
        )
    }
}
