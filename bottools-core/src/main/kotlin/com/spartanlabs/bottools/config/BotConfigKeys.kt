package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.text.CodecSupport
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.bottools.text.TextParser
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
//endregion

/**
 * The library's own keys, the parsers behind them and the check across them. Each default is that of
 * [BotConfig.Builder].
 */
@OptIn(ExperimentalBotToolsApi::class)
internal object BotConfigKeys {

    // The builder is the one home of the defaults. Its token is a stand-in that nothing reads.
    private val defaults = BotConfig.Builder(Secret(""))

    //region The parsers
    private val shardId = TextCodecs.int(0..Int.MAX_VALUE)

    private val tokenText = TextParser { text -> Secret(text).heldTo(BotConfigRules::token) }

    private val shardTotalText = TextParser<ShardTotal> { text ->
        val count = shardId.parse(text).getOrNull()
        when {
            CodecSupport.asciiLowercase(text) == "auto" -> Result.success(ShardTotal.Recommended)
            count != null -> ShardTotal.Fixed(count).heldTo(BotConfigRules::shardTotal)
            else -> CodecSupport.failure(BotConfigRules.SHARD_TOTAL)
        }
    }

    private val shardSelectionText = TextParser<ShardSelection> { text ->
        val ends = text.split('-').map { shardId.parse(it).getOrNull() }
        val first = ends.first()
        val last = ends.last()
        if (ends.size > 2 || first == null || last == null) {
            CodecSupport.failure("two shard ids written first-last, or one shard id")
        } else {
            Result.success(ShardSelection.Range(first, last))
        }
    }

    private val intentsText = TextParser { text ->
        text.split(',')
            .map { item -> named(item.trim()) }
            .toSet()
            .heldTo(BotConfigRules::allowedPrivilegedIntents)
    }

    private val registrationText = TextParser<CommandRegistration> { text ->
        val guild = TextCodecs.guildId.parse(text).getOrNull()
        when {
            CodecSupport.asciiLowercase(text) == "global" -> Result.success(CommandRegistration.Global)
            guild != null -> Result.success(CommandRegistration.Guild(guild))
            else -> CodecSupport.failure("global, or a guild id")
        }
    }

    private val timeoutText: TextParser<Duration> = TextCodecs.duration(BotConfigRules.TIMEOUTS)
    //endregion

    //region The keys
    /** `token`: the bot's token, a secret that must be set. */
    val token: ConfigKey<Secret> = ConfigKey.secret("token", tokenText)

    /** `sharding.total`: how many shards the bot has, `auto` or a positive whole number. */
    val shardTotal: ConfigKey<ShardTotal> = ConfigKey.defaulted("sharding.total", shardTotalText, defaults.shardTotal)

    /** `sharding.range`: the shards this process runs, `first-last` or one id. */
    val shardSelection: ConfigKey<ShardSelection> =
        ConfigKey.defaulted("sharding.range", shardSelectionText, defaults.shardSelection)

    /** `intents.privileged`: the privileged intents the bot may use, a comma-separated list. */
    val allowedPrivilegedIntents: ConfigKey<Set<String>> =
        ConfigKey.defaulted("intents.privileged", intentsText, defaults.allowedPrivilegedIntents)

    /** `typed.guild-prefix`: whether the prefix alone starts a command in a guild. */
    val barePrefixInGuilds: ConfigKey<Boolean> =
        ConfigKey.defaulted("typed.guild-prefix", TextCodecs.boolean, defaults.barePrefixInGuilds)

    /** `commands.registration`: where the slash commands are registered, `global` or a guild's id. */
    val commandRegistration: ConfigKey<CommandRegistration> =
        ConfigKey.defaulted("commands.registration", registrationText, defaults.commandRegistration)

    /** `shutdown.grace`: how long a stop lets running work finish. */
    val shutdownGrace: ConfigKey<Duration> =
        ConfigKey.defaulted("shutdown.grace", timeoutText, defaults.shutdownGrace)

    /** `shutdown.cancel-timeout`: how long a stop then waits for the work it cancelled. */
    val cancelTimeout: ConfigKey<Duration> =
        ConfigKey.defaulted("shutdown.cancel-timeout", timeoutText, defaults.cancelTimeout)

    /** `shutdown.jda-timeout`: how long a stop waits for JDA to shut down. */
    val jdaShutdownTimeout: ConfigKey<Duration> =
        ConfigKey.defaulted("shutdown.jda-timeout", timeoutText, defaults.jdaShutdownTimeout)

    /** `startup.ready-timeout`: how long a start waits until every shard is ready. */
    val readyTimeout: ConfigKey<Duration> =
        ConfigKey.defaulted("startup.ready-timeout", timeoutText, defaults.readyTimeout)

    /** `jobs.enabled`: whether this process runs the background jobs. */
    val jobsEnabled: ConfigKey<Boolean> =
        ConfigKey.defaulted("jobs.enabled", TextCodecs.boolean, defaults.jobsEnabled)

    /** `erasure.on-guild-leave`: whether a guild's data is erased when the bot leaves it. */
    val eraseOnGuildLeave: ConfigKey<Boolean> =
        ConfigKey.defaulted("erasure.on-guild-leave", TextCodecs.boolean, defaults.eraseOnGuildLeave)
    //endregion

    /** The twelve keys, in the order their problems are listed, with the check of the shard range against its total. */
    val schema: ConfigSchema = ConfigSchema.of(
        token, shardTotal, shardSelection, allowedPrivilegedIntents, barePrefixInGuilds, commandRegistration,
        shutdownGrace, cancelTimeout, jdaShutdownTimeout, readyTimeout, jobsEnabled, eraseOnGuildLeave,
    ).checking(shardTotal, shardSelection) { values ->
        val expected = BotConfigRules.shardSelection(values[shardSelection], values[shardTotal])
        if (expected != null) problem(shardSelection, "expected $expected")
    }

    // The library's own spelling of [name] when it names an intent in any ASCII case, else [name] as it is.
    private fun named(name: String): String =
        BotConfigRules.PRIVILEGED_INTENTS
            .find { CodecSupport.asciiLowercase(it) == CodecSupport.asciiLowercase(name) } ?: name

    // This value, or the failure of what [rule] says was expected.
    private fun <T : Any> T.heldTo(rule: (T) -> String?): Result<T> =
        rule(this)?.let { CodecSupport.failure(it) } ?: Result.success(this)
}
