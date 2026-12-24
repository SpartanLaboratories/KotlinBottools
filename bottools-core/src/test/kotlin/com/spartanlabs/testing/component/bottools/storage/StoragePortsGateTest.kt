package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.AccountLinkStore
import com.spartanlabs.bottools.storage.GuildSettingStore
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.JobStateStore
import com.spartanlabs.bottools.storage.PluginKvStore
import com.spartanlabs.bottools.storage.SubscriptionStore
import com.spartanlabs.bottools.storage.UserDataEraser
import com.spartanlabs.testing.support.bottools.annotation.classFileText
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

/**
 * Component tests - the gate on implementing a port: the class file of each port's interface carries
 * `@SubclassOptInRequired` with the inheritance marker, and [InMemoryStorage] carries no gate. Neither the compiler nor
 * the API dump notices when the annotation goes, so it is read from the class files.
 */
class StoragePortsGateTest {

    @Test
    fun `implementing a port needs the opt-in of the inheritance marker`() {
        listOf(
            AccountLinkStore::class.java,
            GuildSettingStore::class.java,
            JobStateStore::class.java,
            PluginKvStore::class.java,
            SubscriptionStore::class.java,
            UserDataEraser::class.java,
        ).forEach { port ->
            val text = classFileText(port)

            assertTrue(GATE in text, port.simpleName)
            assertTrue(MARKER in text, port.simpleName)
        }
    }

    @Test
    fun `the supplied store carries no gate`() {
        assertFalse(GATE in classFileText(InMemoryStorage::class.java))
    }

    private companion object {
        // Both are names as a JVM class file writes them, with slashes between the packages.
        const val GATE = "kotlin/SubclassOptInRequired"
        const val MARKER = "com/spartanlabs/bottools/annotation/ExperimentalForInheritanceBotToolsApi"
    }
}
