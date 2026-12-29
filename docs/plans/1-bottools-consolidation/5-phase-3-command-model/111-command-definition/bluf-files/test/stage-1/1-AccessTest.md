# AccessTest.kt (stage 1)

## What

Component tests for `Access`: three cases on locking, equality and text.

## Why

The three values are shared by every definition. If `locked()` changed `Access.Manager` itself, one command's lock would lock every command for managers.

## Where

- **Location:** `bottools-core/src/test/kotlin/com/spartanlabs/testing/component/bottools/command/access/AccessTest.kt`
- **Integration:** tests `Access` (stage 1), reading its internal `level` and `isLocked`. Run by `:bottools-core:componentTest` and by `check`.
- **Impact:** test code only. No ABI lines. No existing test changes.

## How

```kotlin
package com.spartanlabs.testing.component.bottools.command.access

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.access.Access
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotEquals
import kotlin.test.assertNotSame
import kotlin.test.assertTrue
//endregion

/** Component tests - [Access]: locking, equality and texts. */
class AccessTest {

    @Test
    fun `locked returns a new value and leaves the old one`() {
        val locked = Access.Manager.locked()

        assertNotSame(Access.Manager, locked)
        assertTrue(locked.isLocked)
        assertFalse(Access.Manager.isLocked)
        assertEquals(Access.Manager.level, locked.level)
    }

    @Test
    fun `accesses are equal by level and lock`() {
        val locked = Access.Manager.locked()
        val alike = Access.Manager.locked()

        assertEquals(locked, alike)
        assertEquals(locked.hashCode(), alike.hashCode())
        assertNotEquals(locked, Access.Manager)
        assertNotEquals(locked, Access.Administrator.locked())
        assertEquals(locked, locked.locked())
    }

    @Test
    fun `an access prints its level and its lock`() {
        assertEquals(
            listOf("Access(Everyone)", "Access(Manager)", "Access(Administrator)", "Access(Manager, locked)"),
            listOf(Access.Everyone, Access.Manager, Access.Administrator, Access.Manager.locked())
                .map { it.toString() },
        )
    }
}
```

- `locked()` gives another value of the same level and leaves the original unlocked.
- Accesses are equal by level and lock; locking twice changes nothing.
- The texts name the level, and `locked` where it applies.
