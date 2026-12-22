package com.spartanlabs.testing.component.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.AccountKind
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.id.SubscriptionKind
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Component tests - the documented form of an owner's constant, written outside the names' package: an extension
 * property with a getter on each of the six companions reads as `X.Example` and equals what `parse` gives for its text,
 * so each companion is public and extensible from another module's package.
 */
class NameConstantTest {

    @Test
    fun `a constant on each companion reads as the parsed name`() {
        assertEquals(SubscriptionKind.parse("example").getOrThrow(), SubscriptionKind.Example)
        assertEquals(GameId.parse("example").getOrThrow(), GameId.Example)
        assertEquals(AccountKind.parse("example").getOrThrow(), AccountKind.Example)
        assertEquals(PluginId.parse("example").getOrThrow(), PluginId.Example)
        assertEquals(JobId.parse("example").getOrThrow(), JobId.Example)
        assertEquals(SettingKey.parse("example").getOrThrow(), SettingKey.Example)
    }
}

private val SubscriptionKind.Companion.Example: SubscriptionKind get() = SubscriptionKind("example")

private val GameId.Companion.Example: GameId get() = GameId("example")

private val AccountKind.Companion.Example: AccountKind get() = AccountKind("example")

private val PluginId.Companion.Example: PluginId get() = PluginId("example")

private val JobId.Companion.Example: JobId get() = JobId("example")

private val SettingKey.Companion.Example: SettingKey get() = SettingKey("example")
