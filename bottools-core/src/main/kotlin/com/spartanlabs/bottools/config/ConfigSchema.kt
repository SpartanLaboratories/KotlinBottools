package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.logging.CoreEvents
import com.spartanlabs.bottools.logging.EventLog
//endregion

@OptIn(ExperimentalBotToolsApi::class)
private val events = EventLog {}

// Room for the names of some two hundred keys; a longer list is cut, as any text field is.
private const val KEY_LIST_MAX_LENGTH = 4096

/**
 * The keys of one configuration, the checks across them and the namespaces that are not its own.
 *
 * Each function returns a new schema and leaves this one as it is:
 *
 * ```kotlin
 * val schema = ConfigSchema.of(low, high)
 *     .checking(low, high) { if (it[low] > it[high]) problem(high, "expected a value that is not below the low one") }
 * val values = schema.read(ConfigInputs("MYBOT"))
 * ```
 *
 * **Read a prefix once, with one schema that holds every key:** a read warns of each name under the prefix that its
 * schema does not declare.
 *
 * A schema is immutable, and as thread-safe as the parsers of its keys and the rules of its checks.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @property keys the keys, in the order they are read and their problems are listed.
 * @param checks the rules across the keys, in the order they run.
 * @property reserved the namespaces a read does not warn of.
 */
@ExperimentalBotToolsApi
public class ConfigSchema private constructor(
    internal val keys: List<ConfigKey<*>>,
    private val checks: List<ConfigCheck>,
    internal val reserved: List<String>,
) {

    init {
        val takenBy = mutableMapOf<String, ConfigKey<*>>()
        keys.forEach { key ->
            ConfigNames.variableForms(key).forEach { form ->
                val other = takenBy.put(form, key)
                require(other == null) { "The keys ${other?.name} and ${key.name} are both set by the variable $form" }
            }
        }
    }

    //region Making a larger schema
    /**
     * A schema of the keys, the checks and the reserved namespaces of both, this schema's first.
     *
     * @param other the schema to join with this one.
     * @return the joined schema.
     * @throws IllegalArgumentException if one variable would set two of the keys, the same key in both schemas
     *   included.
     */
    public operator fun plus(other: ConfigSchema): ConfigSchema =
        ConfigSchema(keys + other.keys, checks + other.checks, reserved + other.reserved)

    /**
     * A schema that also holds [rule] to the values of [keys].
     *
     * The rule runs only when each of the keys has a value, a default included. It sees those keys alone, and reports
     * what does not hold through its receiver. An exception it throws leaves [read].
     *
     * @param keys the keys the rule is about, one or more of this schema's.
     * @param rule reports each problem with [ConfigReport.problem]; it is given the values of [keys].
     * @return the schema with the check.
     * @throws IllegalArgumentException if no key is given, or if this schema does not hold one of them.
     */
    public fun checking(vararg keys: ConfigKey<*>, rule: ConfigReport.(ConfigValues) -> Unit): ConfigSchema {
        require(keys.isNotEmpty()) { "A check names at least one key" }
        keys.forEach { require(it in this.keys) { "The schema does not hold the key ${it.name} that a check names" } }
        return ConfigSchema(this.keys, checks + ConfigCheck(keys.toSet(), rule), reserved)
    }

    /**
     * A schema that does not warn of [namespace] or of anything below it, because something else reads those names.
     *
     * A declared key in the namespace is still read.
     *
     * @param namespace the start of the names, in the form of a key's name, such as `tracker`.
     * @return the schema with the namespace.
     * @throws IllegalArgumentException if [namespace] is not in the form of a key's name.
     */
    public fun reserving(namespace: String): ConfigSchema {
        ConfigNames.requireKeyName(namespace)
        return ConfigSchema(keys, checks, reserved + namespace)
    }
    //endregion

    //region Reading
    /**
     * Reads every key, then runs each check.
     *
     * A value comes from the environment, then from the properties file, then from the key's default; a blank one
     * counts as not set. A secret comes from the environment only: from the file its `_FILE` variable names, or from
     * its variable.
     *
     * After that it logs one `config.unknown_key` for each name under the prefix that no key accounts for, and one
     * `config.loaded`, with problems or without. An unknown name is no problem.
     *
     * It blocks the calling thread while it reads secret files. Nothing is kept between reads. What a check throws
     * leaves this function as it is.
     *
     * @param inputs the prefix and the places to read from.
     * @return the value of every key, or a [ConfigFailure] with every problem: those of the keys in the order they are
     *   declared, then those of the checks.
     * @throws Exception what the rule of a check throws, as it is.
     */
    public fun read(inputs: ConfigInputs): Result<ConfigValues> {
        val resolutions = keys.map(KeyResolver(inputs)::resolve)
        val taken = resolutions.filterIsInstance<Resolution.Taken>().associateBy { it.key }
        val problems = resolutions.filterIsInstance<Resolution.Refused>().map { it.problem } +
            checks.flatMap { it.problemsIn(taken) }

        UnknownNames(this, inputs).all().forEach(::warnOf)
        logLoaded(inputs.names.prefix, taken.values, problems.size)

        return if (problems.isEmpty()) {
            Result.success(ConfigValues(taken.mapValues { (_, resolution) -> resolution.value }))
        } else {
            Result.failure(ConfigFailure(problems))
        }
    }

    private fun warnOf(unknown: UnknownName) {
        events.warn(CoreEvents.CONFIG_UNKNOWN_KEY, unknown.message) {
            text("config.unknown_name", unknown.name)
            if (unknown.nearest != null) text("config.nearest_name", unknown.nearest)
        }
    }

    private fun logLoaded(prefix: String, taken: Collection<Resolution.Taken>, problems: Int) {
        events.info(CoreEvents.CONFIG_LOADED, "The configuration was read") {
            text("config.prefix", prefix)
            ConfigSource.entries.forEach { source ->
                val from = taken.filter { it.source == source }
                if (from.isNotEmpty()) text(source.field, from.joinToString { it.key.name }, KEY_LIST_MAX_LENGTH)
            }
            count("config.problems", problems)
        }
    }
    //endregion

    //region Making the first schema
    /**
     * Makes a schema, with [of].
     *
     * It is Experimental: it may change incompatibly in a feature release until it graduates.
     */
    @ExperimentalBotToolsApi
    public companion object {

        /**
         * A schema of [keys], without a check.
         *
         * @param keys the keys, in the order they are read and their problems are listed.
         * @return the schema.
         * @throws IllegalArgumentException if one variable would set two of the keys. The same key twice is such a
         *   pair, and so is a secret beside a key named after its `_FILE` variable.
         */
        public fun of(vararg keys: ConfigKey<*>): ConfigSchema = ConfigSchema(keys.toList(), emptyList(), emptyList())
    }
    //endregion
}
