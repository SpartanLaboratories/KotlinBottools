package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.days
import kotlin.time.Duration.Companion.milliseconds
//endregion

/**
 * The rules of a [BotConfig], each held once: the reader's keys and [BotConfig.Builder.build] both ask here.
 *
 * A rule answers with what was expected, as it follows "expected" in a problem's message, or with `null` when the value
 * holds.
 */
internal object BotConfigRules {

    /** The range each of the four timeouts lies in, both ends included. */
    val TIMEOUTS: ClosedRange<Duration> = 1.milliseconds..1.days

    /** Every name of [PrivilegedIntents], in the order a message lists them. */
    val PRIVILEGED_INTENTS: Set<String> = linkedSetOf(
        PrivilegedIntents.GUILD_MEMBERS,
        PrivilegedIntents.GUILD_PRESENCES,
        PrivilegedIntents.MESSAGE_CONTENT,
    )

    /** What a shard total was expected to be, for a text that is no total as for a total that does not hold. */
    const val SHARD_TOTAL: String = "auto, or a positive whole number"

    /**
     * The token is text with no whitespace, and is not empty.
     *
     * @param token the bot's token.
     * @return what was expected, or `null` when the token holds.
     */
    fun token(token: Secret): String? =
        "text with no whitespace".unless(token.expose().run { isNotEmpty() && none(Char::isWhitespace) })

    /**
     * A fixed total is one or more.
     *
     * @param total how many shards the bot has.
     * @return what was expected, or `null` when the total holds.
     */
    fun shardTotal(total: ShardTotal): String? = SHARD_TOTAL.unless(total !is ShardTotal.Fixed || total.count > 0)

    /**
     * Each name is one of [PRIVILEGED_INTENTS], letter for letter.
     *
     * @param names the intents the bot may use.
     * @return what was expected, or `null` when every name holds.
     */
    fun allowedPrivilegedIntents(names: Set<String>): String? =
        "a list of any of ${PRIVILEGED_INTENTS.joinToString()}".unless(PRIVILEGED_INTENTS.containsAll(names))

    /**
     * A timeout lies in [TIMEOUTS].
     *
     * @param value the timeout.
     * @return what was expected, or `null` when the timeout holds.
     */
    fun timeout(value: Duration): String? =
        "a duration from ${TIMEOUTS.start} to ${TIMEOUTS.endInclusive}".unless(value in TIMEOUTS)

    /**
     * A range needs a fixed total and lies inside it, the lower id first.
     *
     * @param selection the shards this process runs.
     * @param total how many shards the bot has, which is itself valid.
     * @return what was expected, or `null` when the selection holds.
     */
    fun shardSelection(selection: ShardSelection, total: ShardTotal): String? = when (selection) {
        ShardSelection.All -> null
        is ShardSelection.Range -> when (total) {
            ShardTotal.Recommended ->
                "a fixed shard total beside a shard range, and ids from 0 to one below that total, the lower one first"
            is ShardTotal.Fixed ->
                "shard ids from 0 to ${total.count - 1}, the lower one first"
                    .unless(selection.first in 0..selection.last && selection.last < total.count)
        }
    }

    /**
     * Every rule that [config] breaks, each under its key.
     *
     * @param config the configuration to judge.
     * @return the problems in the order of the configuration's fields, the shard range last; empty for a valid
     *   configuration.
     */
    @OptIn(ExperimentalBotToolsApi::class)
    fun problemsIn(config: BotConfig): List<ConfigProblem> = buildList {
        fun hold(key: ConfigKey<*>, expected: String?) {
            if (expected != null) add(ConfigProblem(key.name, "${key.name} is not valid: expected $expected"))
        }
        hold(BotConfigKeys.token, token(config.token))
        val total = shardTotal(config.shardTotal)
        hold(BotConfigKeys.shardTotal, total)
        hold(BotConfigKeys.allowedPrivilegedIntents, allowedPrivilegedIntents(config.allowedPrivilegedIntents))
        hold(BotConfigKeys.shutdownGrace, timeout(config.shutdownGrace))
        hold(BotConfigKeys.cancelTimeout, timeout(config.cancelTimeout))
        hold(BotConfigKeys.jdaShutdownTimeout, timeout(config.jdaShutdownTimeout))
        hold(BotConfigKeys.readyTimeout, timeout(config.readyTimeout))
        // A range is held to a total that is itself valid, as a check of the reader is.
        if (total == null) hold(BotConfigKeys.shardSelection, shardSelection(config.shardSelection, config.shardTotal))
    }

    private fun String.unless(kept: Boolean): String? = if (kept) null else this
}
