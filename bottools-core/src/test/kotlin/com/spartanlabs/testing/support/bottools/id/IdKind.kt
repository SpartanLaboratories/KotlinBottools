package com.spartanlabs.testing.support.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.MessageId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
//endregion

/**
 * One of the five ids, as the tests of every set iterate them: each function builds the id inside itself, so no test
 * needs a cast, and [ALL] names every id once.
 *
 * @property typeName the id's simple class name, as its constructor's message names it.
 * @property create builds the id from a `Long`.
 * @property valueOf builds the id from a `Long` and reads its `value` back.
 * @property printed builds the id from a `Long` and returns its `toString()`.
 * @property type the id's class.
 */
internal class IdKind(
    val typeName: String,
    val create: (Long) -> Any,
    val valueOf: (Long) -> Long,
    val printed: (Long) -> String,
    val type: Class<*>,
) {

    override fun toString(): String = typeName

    companion object {

        /** The five ids, each named once. */
        val ALL: List<IdKind> = listOf(
            IdKind("GuildId", { GuildId(it) }, { GuildId(it).value }, { GuildId(it).toString() }, GuildId::class.java),
            IdKind("UserId", { UserId(it) }, { UserId(it).value }, { UserId(it).toString() }, UserId::class.java),
            IdKind(
                "ChannelId",
                { ChannelId(it) },
                { ChannelId(it).value },
                { ChannelId(it).toString() },
                ChannelId::class.java,
            ),
            IdKind("RoleId", { RoleId(it) }, { RoleId(it).value }, { RoleId(it).toString() }, RoleId::class.java),
            IdKind(
                "MessageId",
                { MessageId(it) },
                { MessageId(it).value },
                { MessageId(it).toString() },
                MessageId::class.java,
            ),
        )
    }
}
