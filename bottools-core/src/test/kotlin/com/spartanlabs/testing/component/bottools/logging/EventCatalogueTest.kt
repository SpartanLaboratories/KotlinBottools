package com.spartanlabs.testing.component.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.NameSyntax
import com.spartanlabs.bottools.logging.EventCatalogue
import com.spartanlabs.bottools.logging.EventName
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNotSame
//endregion

/**
 * Component tests - [EventCatalogue]: an `object` that extends it lists its names in the order they are declared, each
 * read of the list is a copy, and a name declared twice or outside the grammar fails when the object is initialised.
 */
@OptIn(ExperimentalBotToolsApi::class)
class EventCatalogueTest {

    @Test
    fun `a catalogue lists its names in the order they are declared`() {
        assertEquals(listOf(Declared.FIRST, Declared.SECOND), Declared.events)
        assertEquals("probe.first", Declared.FIRST.value)
    }

    @Test
    fun `each read of the list is a copy that cannot change the catalogue`() {
        assertNotSame(Declared.events, Declared.events)

        (Declared.events as? MutableList<EventName>)?.add(EventName("probe.extra"))
        assertEquals(listOf(Declared.FIRST, Declared.SECOND), Declared.events)
    }

    @Test
    fun `a name declared twice fails at class initialisation and at every later use`() {
        val thrown = assertFailsWith<ExceptionInInitializerError> { Twice.ONE }

        val cause = assertIs<IllegalArgumentException>(thrown.cause)
        assertEquals("The event name probe.first is already in this catalogue", cause.message)
        assertFailsWith<NoClassDefFoundError> { Twice.ONE }
    }

    @Test
    fun `a name outside the grammar fails with the names' message`() {
        val thrown = assertFailsWith<ExceptionInInitializerError> { Outside.ONE }

        val cause = assertIs<IllegalArgumentException>(thrown.cause)
        assertEquals("The name is not valid: expected ${NameSyntax.expected(64)}", cause.message)
        assertFalse("Probe" in cause.message.orEmpty())
    }

    //region Catalogues
    private object Declared : EventCatalogue() {
        val FIRST: EventName = event("probe.first")
        val SECOND: EventName = event("probe.second")
    }

    // A class initialises once, so each failing object is used by one case only.
    private object Twice : EventCatalogue() {
        val ONE: EventName = event("probe.first")
        val TWO: EventName = event("probe.first")
    }

    private object Outside : EventCatalogue() {
        val ONE: EventName = event("Probe First")
    }
    //endregion
}
