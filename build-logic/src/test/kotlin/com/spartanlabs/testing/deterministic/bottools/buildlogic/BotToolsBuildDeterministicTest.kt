package com.spartanlabs.testing.deterministic.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import BotToolsBuild
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test
//endregion

/**
 * Deterministic tests - a pure check over [BotToolsBuild]: its list of the feature modules.
 */
class BotToolsBuildDeterministicTest {

    @Test
    fun `the feature modules are the five module directory names`() {
        assertEquals(
            listOf("bottools-core", "bottools-data-sqlite", "bottools-http", "bottools-stats", "bottools-plugins"),
            BotToolsBuild.FEATURE_MODULES,
        )
    }
}
