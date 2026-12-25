package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

/**
 * Where a read takes its values from. Everything is given as a value, so a test needs neither an environment nor a
 * file:
 *
 * ```kotlin
 * ConfigInputs("MYBOT", environment = mapOf("MYBOT_TOKEN_FILE" to "token")) { Result.success("a.token") }
 * ```
 *
 * The maps are copied, so a later change of one does not reach the inputs. The inputs are immutable, and as thread-safe
 * as the function that reads a secret file.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @param prefix what every name starts with, such as `MYBOT`: words of capital letters and digits joined by single
 *   underscores, each starting with a letter.
 * @param environment the environment variables by name; those of the process unless given.
 * @param properties the names and texts of a properties file, as [ConfigProperties] returns them; empty unless given.
 * @param secretFiles reads the file a secret's `_FILE` variable names. It gets the path as the variable holds it,
 *   trimmed, and is called on the thread that reads the configuration. The default reads a UTF-8 file with a blocking
 *   call on that thread and drops a byte-order mark at its start. A
 *   [ValueFormatException][com.spartanlabs.bottools.failure.ValueFormatException] it fails with is shown to the
 *   operator by its phrase, which must hold neither the path nor the text; anything else it fails with or throws is
 *   shown in fixed words.
 * @throws IllegalArgumentException if [prefix] has another form.
 */
@ExperimentalBotToolsApi
public class ConfigInputs(
    prefix: String,
    environment: Map<String, String> = System.getenv(),
    properties: Map<String, String> = emptyMap(),
    /** Reads the file a secret's `_FILE` variable names. */
    internal val secretFiles: (path: String) -> Result<String> = SecretFiles::read,
) {

    /** The names a key has under the prefix. */
    internal val names: ConfigNames = ConfigNames(prefix)

    /** The environment variables, as a copy. */
    internal val environment: Map<String, String> = environment.toMap()

    /** The names and texts of the properties file, as a copy. */
    internal val properties: Map<String, String> = properties.toMap()
}
