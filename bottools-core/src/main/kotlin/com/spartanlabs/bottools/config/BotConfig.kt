package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.time.Duration
import kotlin.time.Duration.Companion.minutes
import kotlin.time.Duration.Companion.seconds
//endregion

/**
 * What every bot is started with: its token, its shards, its privileged intents, its timeouts and its switches.
 *
 * [load] reads one from the environment and a properties file, and a [Builder] makes one in code. A configuration
 * exists only when every rule holds: both return a [ConfigFailure] with every problem otherwise.
 *
 * ```kotlin
 * val config = BotConfig.load("MYBOT").getOrElse { failure ->
 *     System.err.println(failure.message)
 *     exitProcess(1)
 * }
 * ```
 *
 * Equality is by every property. A configuration is immutable. Printing one shows every property and masks the token.
 *
 * @param builder the values to take over.
 */
public class BotConfig private constructor(builder: Builder) {

    //region The properties
    /**
     * The bot's token. It is never empty and holds no whitespace. As a [Secret] it is masked when it is printed. Its
     * key is `token`, and it has no default.
     */
    public val token: Secret = builder.token

    /**
     * How many shards the bot has, over all its processes. Its key is `sharding.total`, and its default
     * [ShardTotal.Recommended].
     */
    public val shardTotal: ShardTotal = builder.shardTotal

    /**
     * Which of the bot's shards this process runs. Its key is `sharding.range`, and its default [ShardSelection.All].
     */
    public val shardSelection: ShardSelection = builder.shardSelection

    /**
     * The names of the [PrivilegedIntents] the bot may ask Discord for. The set cannot be changed. Its key is
     * `intents.privileged`, and its default is empty.
     */
    public val allowedPrivilegedIntents: Set<String> =
        Collections.unmodifiableSet(builder.allowedPrivilegedIntents.toSet())

    /**
     * Whether a message in a guild can start a command with the prefix alone, which needs the
     * [MESSAGE_CONTENT][PrivilegedIntents.MESSAGE_CONTENT] intent. A mention, and the prefix in a direct message,
     * always can. Its key is `typed.guild-prefix`, and its default `false`.
     */
    public val barePrefixInGuilds: Boolean = builder.barePrefixInGuilds

    /**
     * Where the slash commands are registered. Its key is `commands.registration`, and its default
     * [CommandRegistration.Global].
     */
    public val commandRegistration: CommandRegistration = builder.commandRegistration

    /**
     * How long a stop lets running work finish, from 1 ms to 1 day. Its key is `shutdown.grace`, and its default 10
     * seconds.
     */
    public val shutdownGrace: Duration = builder.shutdownGrace

    /**
     * How long a stop then waits for the work it cancelled, from 1 ms to 1 day. Its key is `shutdown.cancel-timeout`,
     * and its default 5 seconds.
     */
    public val cancelTimeout: Duration = builder.cancelTimeout

    /**
     * How long a stop waits for JDA to shut down, from 1 ms to 1 day. Its key is `shutdown.jda-timeout`, and its
     * default 10 seconds.
     */
    public val jdaShutdownTimeout: Duration = builder.jdaShutdownTimeout

    /**
     * How long a start waits until every shard is ready, from 1 ms to 1 day. Its key is `startup.ready-timeout`, and
     * its default 2 minutes.
     */
    public val readyTimeout: Duration = builder.readyTimeout

    /** Whether this process runs the background jobs. Its key is `jobs.enabled`, and its default `true`. */
    public val jobsEnabled: Boolean = builder.jobsEnabled

    /**
     * Whether a guild's stored data is erased when the bot leaves it. Its key is `erasure.on-guild-leave`, and its
     * default `false`.
     */
    public val eraseOnGuildLeave: Boolean = builder.eraseOnGuildLeave
    //endregion

    //region Equality and text
    // Every property, in the order they are declared: what equals and hashCode compare.
    private val fields: List<Any> = listOf(
        token, shardTotal, shardSelection, allowedPrivilegedIntents, barePrefixInGuilds, commandRegistration,
        shutdownGrace, cancelTimeout, jdaShutdownTimeout, readyTimeout, jobsEnabled, eraseOnGuildLeave,
    )

    /**
     * Whether [other] is a configuration with the same values.
     *
     * @param other what to compare with.
     * @return `true` for a [BotConfig] whose every property is equal, the token included, else `false`.
     */
    override fun equals(other: Any?): Boolean = other is BotConfig && fields == other.fields

    /**
     * A hash of every property.
     *
     * @return the same hash for equal configurations.
     */
    override fun hashCode(): Int = fields.hashCode()

    /**
     * Every property by name, with the token masked.
     *
     * @return `BotConfig(token=Secret(***), shardTotal=<total>, …)`.
     */
    override fun toString(): String =
        "BotConfig(token=$token, shardTotal=$shardTotal, shardSelection=$shardSelection, " +
            "allowedPrivilegedIntents=$allowedPrivilegedIntents, barePrefixInGuilds=$barePrefixInGuilds, " +
            "commandRegistration=$commandRegistration, shutdownGrace=$shutdownGrace, cancelTimeout=$cancelTimeout, " +
            "jdaShutdownTimeout=$jdaShutdownTimeout, readyTimeout=$readyTimeout, jobsEnabled=$jobsEnabled, " +
            "eraseOnGuildLeave=$eraseOnGuildLeave)"
    //endregion

    //region Making one in code
    /**
     * Makes a [BotConfig] in code, such as in a test or for a bot that keeps its settings elsewhere:
     *
     * ```kotlin
     * val config = BotConfig.Builder(token).apply { shardTotal = ShardTotal.Fixed(4) }.build()
     * ```
     *
     * Each property but the token starts with the default of its key. A property takes any value; [build] is what
     * checks them.
     *
     * A builder is not thread-safe.
     *
     * @property token the bot's token: [BotConfig.token].
     */
    public class Builder(public var token: Secret) {

        /** How many shards the bot has: [BotConfig.shardTotal]. */
        public var shardTotal: ShardTotal = ShardTotal.Recommended

        /** Which of the bot's shards this process runs: [BotConfig.shardSelection]. */
        public var shardSelection: ShardSelection = ShardSelection.All

        /** The privileged intents the bot may ask for: [BotConfig.allowedPrivilegedIntents]. */
        public var allowedPrivilegedIntents: Set<String> = emptySet()

        /** Whether the prefix alone starts a command in a guild: [BotConfig.barePrefixInGuilds]. */
        public var barePrefixInGuilds: Boolean = false

        /** Where the slash commands are registered: [BotConfig.commandRegistration]. */
        public var commandRegistration: CommandRegistration = CommandRegistration.Global

        /** How long a stop lets running work finish: [BotConfig.shutdownGrace]. */
        public var shutdownGrace: Duration = 10.seconds

        /** How long a stop waits for the work it cancelled: [BotConfig.cancelTimeout]. */
        public var cancelTimeout: Duration = 5.seconds

        /** How long a stop waits for JDA to shut down: [BotConfig.jdaShutdownTimeout]. */
        public var jdaShutdownTimeout: Duration = 10.seconds

        /** How long a start waits until every shard is ready: [BotConfig.readyTimeout]. */
        public var readyTimeout: Duration = 2.minutes

        /** Whether this process runs the background jobs: [BotConfig.jobsEnabled]. */
        public var jobsEnabled: Boolean = true

        /** Whether a guild's data is erased when the bot leaves it: [BotConfig.eraseOnGuildLeave]. */
        public var eraseOnGuildLeave: Boolean = false

        /**
         * Makes the configuration, held to the rules that a loaded one is held to.
         *
         * The builder can be changed and built again. A configuration that was built does not change with it.
         *
         * @return the configuration, or a [ConfigFailure] with every problem, each under its key, such as
         *   `shutdown.grace`.
         */
        public fun build(): Result<BotConfig> {
            // The rules read the finished copy, so a later change of the builder cannot slip past them.
            val config = BotConfig(this)
            val problems = BotConfigRules.problemsIn(config)
            return if (problems.isEmpty()) Result.success(config) else Result.failure(ConfigFailure(problems))
        }
    }
    //endregion

    //region Reading one
    /**
     * Reads a configuration: [load] reads the library's keys alone, and [keys] and [from] are for reading them
     * together with an application's own keys.
     */
    public companion object {

        /**
         * The library's keys with the check across them, to be joined with an application's own by `+` and read in one
         * pass:
         *
         * ```kotlin
         * val schema = BotConfig.keys + ConfigSchema.of(dailyCalls, trackerKey)
         * val values = schema.read(ConfigInputs("MYBOT")).getOrThrow()
         * val config = BotConfig.from(values)
         * ```
         *
         * It is the same schema at every call.
         *
         * A later release can add keys to it, so an application keeps its own under a namespace of its own, such as
         * `tracker`: [plus][ConfigSchema.plus] throws when one variable would set two keys.
         *
         * It is Experimental: it may change incompatibly in a feature release until it graduates.
         */
        @ExperimentalBotToolsApi
        public val keys: ConfigSchema
            get() = BotConfigKeys.schema

        /**
         * The configuration in what a read of [keys] took.
         *
         * It is Experimental: it may change incompatibly in a feature release until it graduates.
         *
         * @param values what a read of [keys], alone or joined with an application's own, returned.
         * @return the configuration, which that read has already held to every rule.
         * @throws IllegalArgumentException if the schema that was read did not hold [keys].
         */
        @ExperimentalBotToolsApi
        public fun from(values: ConfigValues): BotConfig = BotConfig(
            Builder(values[BotConfigKeys.token]).apply {
                shardTotal = values[BotConfigKeys.shardTotal]
                shardSelection = values[BotConfigKeys.shardSelection]
                allowedPrivilegedIntents = values[BotConfigKeys.allowedPrivilegedIntents]
                barePrefixInGuilds = values[BotConfigKeys.barePrefixInGuilds]
                commandRegistration = values[BotConfigKeys.commandRegistration]
                shutdownGrace = values[BotConfigKeys.shutdownGrace]
                cancelTimeout = values[BotConfigKeys.cancelTimeout]
                jdaShutdownTimeout = values[BotConfigKeys.jdaShutdownTimeout]
                readyTimeout = values[BotConfigKeys.readyTimeout]
                jobsEnabled = values[BotConfigKeys.jobsEnabled]
                eraseOnGuildLeave = values[BotConfigKeys.eraseOnGuildLeave]
            },
        )

        /**
         * Reads a bot's configuration.
         *
         * The names of a key follow from [prefix]. For `MYBOT`, the key `shutdown.grace` is the environment variable
         * `MYBOT_SHUTDOWN_GRACE` and the name `mybot.shutdown.grace` in a properties file. A name counts letter for
         * letter, on Windows too. The key of each value is stated at the property that holds it.
         *
         * A value comes from the environment, then from the properties file, then from the key's default. A blank value
         * counts as not set. The token comes from the file whose path `MYBOT_TOKEN_FILE` holds or from `MYBOT_TOKEN`,
         * never from the properties file; both set is a problem.
         *
         * One failure holds every problem: each key that is missing, each value that is not valid, and values that do
         * not fit together. The key names, their mapping to the names above, the order of the places and the problems
         * that are reported are part of this function's promise.
         *
         * It logs `config.loaded` once, and `config.unknown_key` for each name under the prefix that is no key, which
         * is no problem. It reads the token's file on the calling thread.
         *
         * An application with keys of its own reads them together with [keys] in one pass instead.
         *
         * @param prefix what every name starts with, such as `MYBOT`: words of capital letters and digits joined by
         *   single underscores, each starting with a letter.
         * @param environment the environment variables by name; those of the process unless given.
         * @param properties the names and texts of a properties file, as [ConfigProperties] returns them; empty unless
         *   given.
         * @return the configuration, or a [ConfigFailure] with every problem.
         * @throws IllegalArgumentException if [prefix] has another form.
         */
        @OptIn(ExperimentalBotToolsApi::class)
        public fun load(
            prefix: String,
            environment: Map<String, String> = System.getenv(),
            properties: Map<String, String> = emptyMap(),
        ): Result<BotConfig> = keys.read(ConfigInputs(prefix, environment, properties)).map(::from)
    }
    //endregion
}
