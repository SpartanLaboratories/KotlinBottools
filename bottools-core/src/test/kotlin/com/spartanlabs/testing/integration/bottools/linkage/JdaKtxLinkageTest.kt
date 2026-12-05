package com.spartanlabs.testing.integration.bottools.linkage

//region 2. Intended Function
import dev.minn.jda.ktx.coroutines.await
import dev.minn.jda.ktx.jdabuilder.injectKTX
import kotlinx.coroutines.CoroutineScope
import net.dv8tion.jda.api.JDABuilder
import net.dv8tion.jda.api.JDAInfo
import net.dv8tion.jda.api.hooks.IEventManager
import net.dv8tion.jda.api.requests.RestAction
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertTrue
//endregion

/**
 * Integration tests - the library set links: jda-ktx 0.15.0, built against JDA 6.5.0, compiles and loads
 * against the JDA 6.7.0 the build resolves, with kotlinx-coroutines 1.11.0. There is no production class
 * under test; the compile itself is half the check.
 */
class JdaKtxLinkageTest {

    @Test
    fun `await on a RestAction and injectKTX on a JDABuilder resolve against JDA`() {
        // Compiling these references is the check: each resolves only if jda-ktx's extensions match JDA's types.
        val await: suspend RestAction<*>.() -> Any? = { await() }
        val inject: JDABuilder.() -> JDABuilder = { injectKTX() }

        assertTrue(listOf<Any>(await, inject).all { it is Function<*> })
    }

    @Test
    fun `jda-ktx's coroutine event manager loads and is a JDA event manager`() {
        val eventManager = Class.forName("dev.minn.jda.ktx.events.CoroutineEventManager")

        assertTrue(IEventManager::class.java.isAssignableFrom(eventManager))
    }

    @Test
    fun `the JDA on the classpath is 6_7_0, above the version jda-ktx asks for`() {
        assertTrue(JDAInfo.VERSION.startsWith("6.7.0"), "JDA ${JDAInfo.VERSION}")
    }

    @Test
    fun `the kotlinx-coroutines on the classpath is 1_11_0`() {
        val location = CoroutineScope::class.java.protectionDomain.codeSource.location.path

        assertTrue("kotlinx-coroutines-core-jvm-1.11.0" in location, location)
    }
}
