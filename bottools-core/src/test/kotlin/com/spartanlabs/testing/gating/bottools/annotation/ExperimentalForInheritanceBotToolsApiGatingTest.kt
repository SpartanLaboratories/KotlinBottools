package com.spartanlabs.testing.gating.bottools.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalForInheritanceBotToolsApi
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Gating tests - the smoke case of [ExperimentalForInheritanceBotToolsApi]: a seam gated by the marker is implemented
 * under an opt-in and called through the seam's type. The file compiles only if the marker serves as the gate's
 * argument. The component tests hold the rest of the marker's shape.
 */
class ExperimentalForInheritanceBotToolsApiGatingTest {

    @Test
    fun `a seam gated by the marker is implemented under an opt-in`() {
        val port: GatedPort = OptedInPort()

        assertEquals(7, port.value())
    }
}

@SubclassOptInRequired(ExperimentalForInheritanceBotToolsApi::class)
private interface GatedPort {
    fun value(): Int
}

@OptIn(ExperimentalForInheritanceBotToolsApi::class)
private class OptedInPort : GatedPort {
    override fun value(): Int = 7
}
