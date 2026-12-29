# Access.kt (stage 1)

## What

Who may run a command: everyone, a manager (Discord's Manage Server permission) or an administrator. Any of them can be `locked()`, which means a server cannot loosen it.

## Why

A definition has to declare this, and a group's rule must hold for everything under it. If a group says `access(Access.Manager.locked())` and a command inside says `access(Access.Everyone)`, the command is still for managers and still locked. Without the combination, any nested command or ready-made part could open what encloses it.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/command/access/Access.kt`
- **Integration:** stated through `NodeSettings.access` and combined down the tree (stage 3); read from `CommandNode.access`. It uses nothing else of the command model. Nothing enforces it yet.
- **Impact:** public, Stable Core. 14 lines of the ABI dump. No existing code changes.

## How

```kotlin
package com.spartanlabs.bottools.command.access

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Objects
//endregion

/**
 * Who may run a command: [Everyone], [Manager] or [Administrator], each of them [locked] or not.
 *
 * A server cannot loosen a locked access.
 *
 * An access combines with those of the groups above its command: the stricter level holds, and the result is locked when
 * either is. So nothing below opens what is closed above.
 *
 * Equality is by the level and the lock. An access is immutable.
 *
 * @property level who may run the command.
 * @property isLocked whether a server cannot loosen it.
 */
public class Access private constructor(internal val level: AccessLevel, internal val isLocked: Boolean) {

    /**
     * The same level, which a server cannot loosen. This value stays as it is.
     *
     * @return a new access, equal to this one if this one is locked already.
     */
    public fun locked(): Access = Access(level, isLocked = true)

    /**
     * This access and [other] together: the stricter level, locked when either is. It is the same in either order.
     *
     * @param other the access to combine with.
     * @return a new access. Both stay as they are.
     */
    internal fun combinedWith(other: Access): Access =
        Access(maxOf(level, other.level), isLocked = isLocked || other.isLocked)

    /**
     * Compares by the level and the lock.
     *
     * @param other the value to compare with.
     * @return `true` if [other] is an [Access] of the same level, and both are locked or neither is.
     */
    override fun equals(other: Any?): Boolean =
        other is Access && level == other.level && isLocked == other.isLocked

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of the level and the lock.
     */
    override fun hashCode(): Int = Objects.hash(level, isLocked)

    /**
     * The access, for a log or a test.
     *
     * @return `Access(<level>)`, or `Access(<level>, locked)` for a locked one.
     */
    override fun toString(): String = if (isLocked) "Access(${level.word}, locked)" else "Access(${level.word})"

    /** The three levels, none of them locked. */
    public companion object {

        /** Everyone may run the command. */
        public val Everyone: Access = Access(AccessLevel.EVERYONE, isLocked = false)

        /** Those with Discord's Manage Server permission may run the command. */
        public val Manager: Access = Access(AccessLevel.MANAGER, isLocked = false)

        /** Those with Discord's Administrator permission may run the command. */
        public val Administrator: Access = Access(AccessLevel.ADMINISTRATOR, isLocked = false)
    }
}

/**
 * The levels of an [Access], from the least strict to the strictest.
 *
 * @property word the level as the text of an [Access] writes it.
 */
internal enum class AccessLevel(val word: String) {
    // In order of strictness: the stricter of two levels is the greater one.

    /** Everyone. */
    EVERYONE("Everyone"),

    /** Those with Discord's Manage Server permission. */
    MANAGER("Manager"),

    /** Those with Discord's Administrator permission. */
    ADMINISTRATOR("Administrator"),
}
```

- A final class with a private constructor, so a level added later breaks no `when` in a consumer's code.
- The three values are companion properties in PascalCase, to read well in a definition: `Access.Manager.locked()`.
- `combinedWith` takes the stricter level and locks if either is locked. The order of the two does not matter.
- `AccessLevel` is declared from weakest to strictest, which is what lets `maxOf` pick the stricter one.
- `locked()` returns a new value; the three shared ones never change.
