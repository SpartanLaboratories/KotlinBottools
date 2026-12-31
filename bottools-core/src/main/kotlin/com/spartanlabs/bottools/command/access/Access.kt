package com.spartanlabs.bottools.command.access

//region 2. Intended Function
import net.dv8tion.jda.api.Permission
//endregion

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
     * The same level without the lock. This value stays as it is.
     *
     * @return a new access, equal to this one if this one is not locked.
     */
    internal fun unlocked(): Access = Access(level, isLocked = false)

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
 * @property permission the permission of Discord's that the level stands for, or `null` for [EVERYONE], which asks none.
 */
internal enum class AccessLevel(val word: String, val permission: Permission?) {
    // In order of strictness: the stricter of two levels is the greater one.

    /** Everyone. */
    EVERYONE("Everyone", permission = null),

    /** Those with Discord's Manage Server permission. */
    MANAGER("Manager", Permission.MANAGE_SERVER),

    /** Those with Discord's Administrator permission. */
    ADMINISTRATOR("Administrator", Permission.ADMINISTRATOR),
}
