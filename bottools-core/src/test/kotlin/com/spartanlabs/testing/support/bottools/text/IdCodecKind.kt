package com.spartanlabs.testing.support.bottools.text

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.ChannelId
import com.spartanlabs.bottools.id.GuildId
import com.spartanlabs.bottools.id.MessageId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.text.TextCodecs
//endregion

/**
 * One of the five id codecs of [TextCodecs], as the tests of every set iterate them: each function builds its codec
 * call inside itself, so no test needs a cast, and [ALL] names every id codec once.
 *
 * @property typeName the id's simple class name.
 * @property decode the codec's `decode`.
 * @property parse the codec's `parse`.
 * @property create builds the id from a `Long`.
 * @property encoded builds the id from a `Long` and returns the codec's `encode` of it.
 * @property expects the codec's phrase.
 * @property mentions the mention shapes the codec reads, each a format with `%s` where the decimal goes.
 */
// One parameter per view of the codec a test reads, so each test reads its id codec without a cast.
@Suppress("LongParameterList")
internal class IdCodecKind(
    val typeName: String,
    val decode: (String) -> Result<Any>,
    val parse: (String) -> Result<Any>,
    val create: (Long) -> Any,
    val encoded: (Long) -> String,
    val expects: String,
    val mentions: List<String>,
) {

    override fun toString(): String = typeName

    companion object {

        /** The five id codecs, each named once. */
        val ALL: List<IdCodecKind> = listOf(
            IdCodecKind(
                "GuildId",
                { TextCodecs.guildId.decode(it) },
                { TextCodecs.guildId.parse(it) },
                { GuildId(it) },
                { TextCodecs.guildId.encode(GuildId(it)) },
                "a guild id",
                emptyList(),
            ),
            IdCodecKind(
                "UserId",
                { TextCodecs.userId.decode(it) },
                { TextCodecs.userId.parse(it) },
                { UserId(it) },
                { TextCodecs.userId.encode(UserId(it)) },
                "a user id or mention",
                listOf("<@%s>", "<@!%s>"),
            ),
            IdCodecKind(
                "ChannelId",
                { TextCodecs.channelId.decode(it) },
                { TextCodecs.channelId.parse(it) },
                { ChannelId(it) },
                { TextCodecs.channelId.encode(ChannelId(it)) },
                "a channel id or mention",
                listOf("<#%s>"),
            ),
            IdCodecKind(
                "RoleId",
                { TextCodecs.roleId.decode(it) },
                { TextCodecs.roleId.parse(it) },
                { RoleId(it) },
                { TextCodecs.roleId.encode(RoleId(it)) },
                "a role id or mention",
                listOf("<@&%s>"),
            ),
            IdCodecKind(
                "MessageId",
                { TextCodecs.messageId.decode(it) },
                { TextCodecs.messageId.parse(it) },
                { MessageId(it) },
                { TextCodecs.messageId.encode(MessageId(it)) },
                "a message id",
                emptyList(),
            ),
        )
    }
}
