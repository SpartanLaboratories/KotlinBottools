package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

/**
 * Finds the value of a key in the inputs of a read. The places depend on the kind of key:
 *
 * - A key that is no secret is read from its environment variable, then from the properties file.
 * - A secret is read from the file its `_FILE` variable names or from its own variable, never from the properties file.
 *   Both set is a problem.
 *
 * A key of either kind that is set in none of its places has its default, if it has one.
 *
 * @param inputs where the values are.
 */
@OptIn(ExperimentalBotToolsApi::class)
internal class KeyResolver(private val inputs: ConfigInputs) {

    private val names = inputs.names

    /**
     * Finds and parses the value of [key]. It never throws for what an operator gave, nor for a parser or a file
     * reader that fails or throws an `Exception`.
     *
     * A secret's file is read through the reader of the inputs, with a blocking call on the calling thread.
     *
     * @param key the key to find.
     * @return the value with the place it came from, or the one problem of the key.
     */
    fun resolve(key: ConfigKey<*>): Resolution {
        val variable = names.variable(key.name)
        val text = inputs.environment[variable].orNullIfBlank()
        val fileVariable = names.fileVariable(key.name)
        val path = if (key.isSecret) inputs.environment[fileVariable].orNullIfBlank() else null
        val property = if (key.isSecret) null else inputs.properties[names.property(key.name)].orNullIfBlank()
        return when {
            text != null && path != null ->
                refused(key, "$variable and $fileVariable are both set: set only one of them")
            path != null -> readFile(key, path.trim(), fileVariable)
            text != null -> parse(key, text.trim(), ConfigSource.ENVIRONMENT, variable)
            property != null ->
                parse(key, property.trim(), ConfigSource.FILE, "${names.property(key.name)} in the properties file")
            key.default != null ->
                Resolution.Taken(key, key.default, ConfigSource.DEFAULT, "$variable is not set, and its default")
            else -> refused(key, missing(key))
        }
    }

    private fun readFile(key: ConfigKey<*>, path: String, fileVariable: String): Resolution =
        attempt { inputs.secretFiles(path) }.fold(
            onSuccess = { text ->
                if (text.isBlank()) {
                    invalid(key, fileVariable, "the path of a file that is not blank")
                } else {
                    // Only the line ends that an editor or a shell leaves go: a space may belong to the secret.
                    parse(key, text.trimEnd('\n', '\r'), ConfigSource.SECRET_FILE, fileVariable)
                }
            },
            onFailure = { invalid(key, fileVariable, expectedBy(it, "the path of a file that can be read")) },
        )

    private fun parse(key: ConfigKey<*>, text: String, source: ConfigSource, subject: String): Resolution =
        attempt { key.parser.parse(text) }.fold(
            onSuccess = { Resolution.Taken(key, it, source, subject) },
            onFailure = { invalid(key, subject, expectedBy(it, "a value the application can read")) },
        )

    private fun missing(key: ConfigKey<*>): String {
        val variable = names.variable(key.name)
        return when {
            key.isSecret ->
                "$variable is not set, and neither is ${names.fileVariable(key.name)}, the path of a file that holds " +
                    "it: a secret is read from the environment only"
            inputs.properties.isEmpty() -> "$variable is not set"
            else -> "$variable is not set, and neither is ${names.property(key.name)} in the properties file"
        }
    }

    private fun invalid(key: ConfigKey<*>, subject: String, expected: String): Resolution =
        refused(key, "$subject is not valid: expected $expected")

    private fun refused(key: ConfigKey<*>, message: String): Resolution =
        Resolution.Refused(ConfigProblem(key.name, message))

    private fun String?.orNullIfBlank(): String? = this?.takeUnless(String::isBlank)

    // The phrase of a failure that keeps the parsers' contract. Any other failure may hold the input, so its text is
    // never used.
    private fun expectedBy(failure: Throwable, otherwise: String): String =
        (failure as? ValueFormatException)?.expected ?: otherwise

    // An application's parser or file reader may break its contract and throw: that is a problem with its key.
    @Suppress("TooGenericExceptionCaught")
    private inline fun <T : Any> attempt(block: () -> Result<T>): Result<T> =
        try {
            block()
        } catch (failure: Exception) {
            Result.failure(failure)
        }
}
