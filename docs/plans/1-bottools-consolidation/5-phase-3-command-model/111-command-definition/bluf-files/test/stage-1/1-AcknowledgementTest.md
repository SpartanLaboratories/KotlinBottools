# AcknowledgementTest.kt (stage 1)

## What

Component tests for `Acknowledgement`: three cases on the deadline, equality and text.

## Why

`Automatic` writes its own equality and text. A tree's default mode is compared and printed, so a slip there would mislead later tests and logs.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/AcknowledgementTest.kt`
- **Integration:** tests the three modes (stage 1). Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.Acknowledgement
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration.Companion.seconds
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals
import kotlin.test.assertNull
//endregion

/** Component tests - [Acknowledgement]: the deadline of an automatic one, equality and texts. */
class AcknowledgementTest {

    @Test
    fun `an automatic acknowledgement has no deadline unless one is stated`() {
        assertNull(Acknowledgement.Automatic().after)
        assertEquals(1.seconds, Acknowledgement.Automatic(1.seconds).after)
    }

    @Test
    fun `automatic acknowledgements are equal by their deadline`() {
        val second = Acknowledgement.Automatic(1.seconds)
        val alike = Acknowledgement.Automatic(1.seconds)

        assertEquals(second, alike)
        assertEquals(second.hashCode(), alike.hashCode())
        listOf(Acknowledgement.Automatic(2.seconds), Acknowledgement.Automatic(), Acknowledgement.Manual)
            .forEach { assertNotEquals<Acknowledgement>(second, it) }
    }

    @Test
    fun `each mode prints what it is`() {
        val modes = listOf(
            Acknowledgement.Automatic(),
            Acknowledgement.Automatic(2.seconds),
            Acknowledgement.Manual,
            Acknowledgement.Immediate,
        )

        assertEquals(
            listOf("Automatic(after=null)", "Automatic(after=2s)", "Manual", "Immediate"),
            modes.map { it.toString() },
        )
    }
}
```

- `after` is `null` unless a deadline is given.
- Automatic modes are equal by their deadline alone, and none equals `Manual`.
- The texts are `Automatic(after=null)`, `Automatic(after=2s)`, `Manual` and `Immediate`.
