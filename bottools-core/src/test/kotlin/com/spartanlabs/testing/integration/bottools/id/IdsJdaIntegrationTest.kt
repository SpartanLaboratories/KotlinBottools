package com.spartanlabs.testing.integration.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.id.IdKind
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.ISnowflake
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Integration tests - the five ids against JDA 6.7.0's own `ISnowflake`, implemented here by its one abstract method so
 * that `getId()` is JDA's default: an id prints what JDA prints for the same `Long`, and the one call each way between
 * JDA and an id loses nothing.
 */
class IdsJdaIntegrationTest {

    private val snowflakes = listOf(1L, 175928847299117063L, Long.MAX_VALUE, Long.MIN_VALUE, -1L, -2L)

    @Test
    fun `an id prints what JDA prints and converts both ways without loss`() {
        IdKind.ALL.forEach { kind ->
            snowflakes.forEach { idLong ->
                // ISnowflake's one abstract method is getIdLong, so the lambda is it.
                val snowflake = ISnowflake { idLong }

                assertEquals(snowflake.id, kind.printed(snowflake.idLong), "$kind of $idLong")
                assertEquals(snowflake.idLong, kind.valueOf(snowflake.idLong), "$kind of $idLong")
            }
        }
    }
}
