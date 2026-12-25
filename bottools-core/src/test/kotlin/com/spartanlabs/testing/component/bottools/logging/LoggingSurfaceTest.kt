package com.spartanlabs.testing.component.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.logging.CoreEvents
import com.spartanlabs.bottools.logging.EventCatalogue
import com.spartanlabs.bottools.logging.EventFields
import com.spartanlabs.bottools.logging.EventLog
import com.spartanlabs.bottools.logging.EventName
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.reflect.Member
import java.lang.reflect.Modifier
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

// Compiles only while the key is a constant.
@OptIn(ExperimentalBotToolsApi::class)
private const val PINNED_KEY: String = EventName.KEY

/**
 * Component tests - the surface of the package `logging`, by reflection: the public and protected methods of
 * [EventCatalogue], [EventLog] and [EventFields], their modifiers and constructors, the constant [EventName.KEY], and
 * no type of a logging library in any signature or supertype.
 */
@OptIn(ExperimentalBotToolsApi::class)
class LoggingSurfaceTest {

    @Test
    fun `the three classes declare exactly these public and protected methods`() {
        assertEquals(listOf("event(String)", "getEvents()"), methodsOf(EventCatalogue::class.java))
        assertEquals(
            listOf("debug", "error", "info", "warn").map { "$it(String, String, Throwable, Function1)" },
            methodsOf(EventLog::class.java),
        )
        assertEquals(
            listOf(
                "channel(long, String)",
                "count(String, int)",
                "count(String, long)",
                "duration(String, long)",
                "flag(String, boolean)",
                "guild(long, String)",
                "job(String, String)",
                "message(long, String)",
                "plugin(String, String)",
                "role(long, String)",
                "text(String, String, int)",
                "user(long, String)",
            ),
            methodsOf(EventFields::class.java),
        )
    }

    @Test
    fun `the emitter and the field set are final and the catalogue is abstract`() {
        assertTrue(Modifier.isFinal(EventLog::class.java.modifiers))
        assertTrue(Modifier.isFinal(EventFields::class.java.modifiers))
        assertTrue(Modifier.isAbstract(EventCatalogue::class.java.modifiers))

        val emitter = EventLog::class.java.declaredConstructors.single { Modifier.isPublic(it.modifiers) }
        assertEquals(listOf("Function0"), emitter.parameterTypes.map { it.simpleName })
        val catalogue = EventCatalogue::class.java.declaredConstructors.single()
        assertTrue(Modifier.isProtected(catalogue.modifiers))
        assertEquals(0, catalogue.parameterCount)

        listOf(EventCatalogue::class.java, EventLog::class.java, EventFields::class.java).forEach { type ->
            assertEquals(emptyList(), type.declaredFields.filter { isExposed(it) }.map { it.name }, type.simpleName)
        }
    }

    @Test
    fun `the event-name key is a constant`() {
        assertEquals("event.name", PINNED_KEY)
    }

    @Test
    fun `no signature or supertype of the package names a logging library`() {
        val types = listOf(
            EventName::class.java,
            EventName.Companion::class.java,
            EventCatalogue::class.java,
            EventLog::class.java,
            EventFields::class.java,
            CoreEvents::class.java,
        )

        types.forEach { type ->
            val named = typeNamesOf(type)

            assertTrue(named.isNotEmpty(), type.name)
            named.forEach { name -> LIBRARIES.forEach { assertFalse(it in name, "${type.name}: $name") } }
        }
    }

    //region Helpers
    private fun isExposed(member: Member): Boolean =
        Modifier.isPublic(member.modifiers) || Modifier.isProtected(member.modifiers)

    // Each public or protected method as its name and its parameter types' simple names, sorted. The name of a function
    // that takes or returns a value class is mangled after a `-`, and a name that holds `$` is the compiler's own.
    private fun methodsOf(type: Class<*>): List<String> =
        type.declaredMethods.filter { isExposed(it) && '$' !in it.name }
            .map { method ->
                method.name.substringBefore('-') + method.parameterTypes.joinToString(", ", "(", ")") { it.simpleName }
            }
            .sorted()

    // The supertypes of the class, and every type its public and protected members name, with their type arguments.
    private fun typeNamesOf(type: Class<*>): List<String> {
        val supertypes = listOfNotNull(type.genericSuperclass) + type.genericInterfaces
        val methods = type.declaredMethods.filter { isExposed(it) }
            .flatMap { it.genericParameterTypes.toList() + it.genericReturnType }
        val constructors = type.declaredConstructors.filter { isExposed(it) }
            .flatMap { it.genericParameterTypes.toList() }
        val fields = type.declaredFields.filter { isExposed(it) }.map { it.genericType }

        return (supertypes + methods + constructors + fields).map { it.typeName }
    }

    private companion object {
        // The packages of the libraries BotTools logs with and of the tests' backend.
        val LIBRARIES: List<String> = listOf("io.github.oshai", "org.slf4j", "ch.qos.logback")
    }
    //endregion
}
