package com.spartanlabs.bottools.command.check

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.annotation.SupportedExtension
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.failure.BotToolsException
//endregion

//region The texts
private const val ONLY_IN_A_SERVER = "This can be used only in a server."
private const val ONLY_ITS_PERSON = "Only the person whose value it is can do this."

// The texts with a permission are made before the class's own init runs, so the check of the level stands here too.
private fun levelNotMetText(level: Access): String = "You need the ${permissionName(level)} permission to do this."

private fun grantUnknownText(level: Access): String =
    "It could not be checked whether you may do this. It needs the ${permissionName(level)} permission."

// getName() is the name that Discord's client shows. The property `name` would be the constant's own, MANAGE_SERVER.
private fun permissionName(level: Access): String =
    requireNotNull(level.level.permission) { "Everyone meets this level, so it refuses nobody" }.getName()
//endregion

/**
 * Why someone may not do something: a refusal, carried as the failure of a [Result].
 *
 * [reason] is what the person refused reads. It is also the exception's message, so a log that prints a refusal shows
 * what they read. A reason is one or two whole English sentences. It holds nothing secret and nothing a person typed.
 * What only an operator should read goes in the [cause], or in a property of the kind.
 *
 * The library's kinds are [LevelNotMet], [GrantUnknown], [GuildOnly] and [OwnValueOnly]. An application that words a
 * refusal in its own way, or in another language, does so by the kind's type and properties. A caller branches with an
 * `else`, because kinds can be added.
 *
 * A plugin adds kinds of its own by extending this class. Where nobody has to tell its refusal apart, it uses the class
 * as it is.
 *
 * ```kotlin
 * class SlowMode(val seconds: Long) : Denial("This channel is in slow mode. Try again in $seconds seconds.")
 *
 * val closed: Result<Unit> = Result.failure(Denial("The shop is closed for the season."))
 * ```
 *
 * @property reason what the person refused reads.
 * @param cause what led to the refusal, for an operator, or `null`.
 * @throws IllegalArgumentException if [reason] is blank.
 */
@SupportedExtension
public open class Denial(public val reason: String, cause: Throwable? = null) : BotToolsException(reason, cause) {

    init {
        require(reason.isNotBlank()) { "The reason must not be blank" }
    }

    /**
     * The member does not have what the level asks, and nothing granted it.
     *
     * @param level the level needed. A lock on it is left out.
     * @throws IllegalArgumentException if [level] is `Everyone`, locked or not, which everyone meets.
     */
    public class LevelNotMet(level: Access) : Denial(levelNotMetText(level)) {

        /** The level needed, without its lock. */
        public val level: Access = level.unlocked()
    }

    /**
     * It could not be checked whether the member was granted this, which is not the same as not granted: trying again
     * can pass.
     *
     * @param level the level needed. A lock on it is left out.
     * @param cause what kept the grants from answering.
     * @throws IllegalArgumentException if [level] is `Everyone`, locked or not, which everyone meets.
     */
    public class GrantUnknown(level: Access, cause: Throwable) : Denial(grantUnknownText(level), cause) {

        /** The level needed, without its lock. */
        public val level: Access = level.unlocked()
    }

    /** It can be used only in a server. */
    public class GuildOnly : Denial(ONLY_IN_A_SERVER)

    /**
     * Only the person whose value it is can do this: a value that holds in every server is theirs alone to change, and
     * to read where it is hidden.
     */
    public class OwnValueOnly : Denial(ONLY_ITS_PERSON)
}
