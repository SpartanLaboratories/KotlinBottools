package com.spartanlabs.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
import com.spartanlabs.bottools.id.NameSyntax
import com.spartanlabs.bottools.id.PluginId
//endregion

/**
 * The logical name of a set of stored data, such as `core.guild_settings`: a name in the grammar every BotTools name
 * shares.
 *
 * It is never a table's name, so a name that a person sees stays the same when a table is renamed. The names of this
 * library's own data are [AccountLinks], [GuildSettings], [JobStates] and [Subscriptions], and [ofPlugin] gives the
 * name of a plugin's entries.
 *
 * The grammar: one or more segments joined by `.`, each a lowercase letter followed by lowercase letters and digits,
 * with single underscores allowed inside a segment, and the whole text at most 67 characters, dots included: the 64 of
 * a [PluginId] and the prefix `kv.`, so every plugin id has a dataset name. The grammar may loosen in a later release
 * and never tighten.
 *
 * The constructor serves literals in code and throws [IllegalArgumentException] for a text outside the grammar. Data,
 * such as a stored row, a typed command or an import, enters only through [parse], never through the constructor.
 * The grammar is guaranteed for values made by those two; one made around them, by reflection, a mock or generated
 * code, is unchecked.
 *
 * @property value the text, in the grammar.
 * @throws IllegalArgumentException if [value] is outside the grammar; the message holds the grammar's phrase, never
 *   [value].
 */
@JvmInline
public value class DataSetName(public val value: String) : Comparable<DataSetName> {

    init {
        NameSyntax.requireValid(value, MAX_LENGTH)
    }

    /**
     * Orders by [value]; for the grammar's ASCII-only text that is also the order of the text's UTF-8 bytes, so a store
     * that sorts names by their bytes sorts them the same way.
     *
     * @param other the name to compare with.
     * @return a negative number, zero or a positive number as this name sorts before, with or after [other].
     */
    override fun compareTo(other: DataSetName): Int = value.compareTo(other.value)

    /**
     * The text alone.
     *
     * @return [value], with nothing added.
     */
    override fun toString(): String = value

    /** The names of this library's own data, [ofPlugin] for a plugin's entries, and [parse], the way in for data. */
    public companion object {

        // Longer than the names' 64 by the prefix, so that every PluginId has a dataset name.
        private const val PLUGIN_PREFIX = "kv."
        private const val MAX_LENGTH = NameSyntax.NAME_MAX_LENGTH + PLUGIN_PREFIX.length

        /** `core.account_links`: the game accounts that users linked, kept by an [AccountLinkStore]. */
        public val AccountLinks: DataSetName = DataSetName("core.account_links")

        /** `core.guild_settings`: the settings of guilds, kept by a [GuildSettingStore]. */
        public val GuildSettings: DataSetName = DataSetName("core.guild_settings")

        /** `core.job_states`: where each background job stands, kept by a [JobStateStore]. */
        public val JobStates: DataSetName = DataSetName("core.job_states")

        /** `core.subscriptions`: what the channels of guilds follow, kept by a [SubscriptionStore]. */
        public val Subscriptions: DataSetName = DataSetName("core.subscriptions")

        /**
         * The name of the entries that a [PluginKvStore] keeps for [plugin]: `kv.` followed by the plugin's id.
         *
         * @param plugin the plugin that owns the entries.
         * @return the name, such as `kv.trivia`; every plugin id has one.
         */
        public fun ofPlugin(plugin: PluginId): DataSetName = DataSetName(PLUGIN_PREFIX + plugin.value)

        /**
         * Returns a [Result] holding the [DataSetName] for [text], or a failure; it never throws, for any [text].
         *
         * This is the only way in for stored or typed data. It does not trim and does not fold case: `" core"` and
         * `"Core"` fail. A text outside the grammar is a [Result.failure] holding a [ValueFormatException] whose
         * `expected` is the grammar's phrase, the same one the constructor's message carries and never the text.
         *
         * The call is pure: it holds no state and may be called from any thread concurrently.
         *
         * @param text the text to read, as stored or typed.
         * @return `Result.success` of the name, or `Result.failure` of a [ValueFormatException].
         */
        public fun parse(text: String): Result<DataSetName> = NameSyntax.parse(text, MAX_LENGTH) { DataSetName(it) }
    }
}
