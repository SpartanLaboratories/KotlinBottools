package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

// The message of config.unknown_key for each kind of name.
private const val UNKNOWN_VARIABLE = "An environment variable is no declared key"
private const val UNKNOWN_PROPERTY = "A name in the properties file is no declared key"
private const val SECRET_PROPERTY = "A secret in the properties file is not read"

/**
 * A name under the prefix that no declared key accounts for.
 *
 * @property name the name as it was found.
 * @property nearest the declared name it was probably meant to be, or the variable to set for a secret; `null` when
 *   there is neither.
 * @property message the message of its warning, which says what kind of name it is.
 */
internal class UnknownName(val name: String, val nearest: String?, val message: String)

/**
 * Finds the names under the prefix that no key of a schema accounts for and no reserved namespace covers.
 *
 * @param schema the declared keys and the reserved namespaces.
 * @param inputs the names that were given.
 */
@OptIn(ExperimentalBotToolsApi::class)
internal class UnknownNames(private val schema: ConfigSchema, private val inputs: ConfigInputs) {

    private val names = inputs.names

    /**
     * Every unknown name of the inputs.
     *
     * @return the environment variables, then the names of the properties file, each group in sorted order.
     */
    fun all(): List<UnknownName> = variables() + properties()

    private fun variables(): List<UnknownName> {
        val declared = schema.keys.flatMap(names::variables)
        val reserved = schema.reserved.map(names::variable)
        // Variable names are formed in upper case, so a reserved namespace covers a variable in any case. A declared
        // name accounts only for the variable that matches it letter for letter.
        return inputs.environment.keys
            .filter { names.isVariable(it) && it !in declared && !isWithin(reserved, it.uppercase(), '_') }
            .sorted()
            .map { UnknownName(it, NearestName.of(it, declared), UNKNOWN_VARIABLE) }
    }

    private fun properties(): List<UnknownName> {
        val (secrets, others) = schema.keys.partition { it.isSecret }
        val declared = others.map { names.property(it.name) }
        // The variable each secret is read from, by the name the secret would have in the properties file.
        val variables = secrets.associate { names.property(it.name) to names.variable(it.name) }
        val reserved = schema.reserved.map(names::property)
        return inputs.properties.keys
            .filter { names.isProperty(it) && it !in declared && !isWithin(reserved, it, '.') }
            .sorted()
            .map { name ->
                variables[name]?.let { variable -> UnknownName(name, variable, SECRET_PROPERTY) }
                    ?: UnknownName(name, NearestName.of(name, declared), UNKNOWN_PROPERTY)
            }
    }

    // Whether [name] is one of the [namespaces], or is below one.
    private fun isWithin(namespaces: List<String>, name: String, separator: Char): Boolean =
        namespaces.any { name == it || name.startsWith(it + separator) }
}
