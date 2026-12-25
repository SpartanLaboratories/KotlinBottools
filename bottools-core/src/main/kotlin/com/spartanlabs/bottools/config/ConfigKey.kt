package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.text.TextParser
//endregion

/**
 * One key an application declares: its name, how its text is read, and what holds when it is not set.
 *
 * **Declare it once and share it,** as a `val` with an initializer:
 *
 * ```kotlin
 * private val dailyCalls = ConfigKey.defaulted("tracker.daily-calls", TextCodecs.int(1..50_000), 2_000)
 * ```
 *
 * A value is looked up in [ConfigValues] by the key itself, and another key of the same name is another key.
 *
 * A key is immutable, and as thread-safe as its parser.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 *
 * @param T the type of the key's value.
 * @property name the dotted name the key was declared with, such as `shutdown.grace`.
 * @property parser reads the text of a value that was set.
 * @property default what holds when the key is not set, or `null` for a key that must be set.
 * @property isSecret whether the value comes from the environment only, by the key's variable or its `_FILE` variable.
 */
@ExperimentalBotToolsApi
public class ConfigKey<out T : Any> private constructor(
    public val name: String,
    internal val parser: TextParser<T>,
    internal val default: T?,
    internal val isSecret: Boolean,
) {

    init {
        ConfigNames.requireKeyName(name)
    }

    /**
     * The key's name, with the default left out.
     *
     * @return `ConfigKey(<name>)`.
     */
    override fun toString(): String = "ConfigKey($name)"

    /**
     * Makes keys: [required], [defaulted] and [secret].
     *
     * It is Experimental: it may change incompatibly in a feature release until it graduates.
     */
    @ExperimentalBotToolsApi
    public companion object {

        /**
         * A key that must be set.
         *
         * @param T the type of the key's value.
         * @param name dot-separated segments of lowercase letters and digits, each starting with a letter, with single
         *   hyphens allowed inside a segment, such as `status.port`.
         * @param parser reads the trimmed text. The phrase of its failure is shown to the operator.
         * @return the key.
         * @throws IllegalArgumentException if [name] has another form.
         */
        public fun <T : Any> required(name: String, parser: TextParser<T>): ConfigKey<T> =
            ConfigKey(name, parser, default = null, isSecret = false)

        /**
         * A key that has a value when it is not set.
         *
         * @param T the type of the key's value.
         * @param name dot-separated segments of lowercase letters and digits, each starting with a letter, with single
         *   hyphens allowed inside a segment, such as `status.port`.
         * @param parser reads the trimmed text. The phrase of its failure is shown to the operator.
         * @param default an immutable value, given as it is to every read that does not find the key set. It is never
         *   parsed.
         * @return the key.
         * @throws IllegalArgumentException if [name] has another form.
         */
        public fun <T : Any> defaulted(name: String, parser: TextParser<T>, default: T): ConfigKey<T> =
            ConfigKey(name, parser, default, isSecret = false)

        /**
         * A key that must be set and whose value is kept as a [Secret].
         *
         * The value is read from the file its `_FILE` variable names or from its own variable, never from a properties
         * file. Both set is a problem, and so is a file that holds nothing but blank text.
         *
         * The variable's text is trimmed. The file's text loses only its trailing line ends, so any other space in it
         * belongs to the secret.
         *
         * @param name dot-separated segments of lowercase letters and digits, each starting with a letter, with single
         *   hyphens allowed inside a segment, such as `tracker.key`.
         * @return the key.
         * @throws IllegalArgumentException if [name] has another form.
         */
        public fun secret(name: String): ConfigKey<Secret> = secret(name) { Result.success(Secret(it)) }

        /**
         * A key that must be set and whose value is a secret an application reads into a type of its own.
         *
         * The value is read from the file its `_FILE` variable names or from its own variable, never from a properties
         * file. Both set is a problem, and so is a file that holds nothing but blank text.
         *
         * @param T the type of the key's value. It must not print the text.
         * @param name dot-separated segments of lowercase letters and digits, each starting with a letter, with single
         *   hyphens allowed inside a segment, such as `tracker.key`.
         * @param parser reads the text, trimmed when it comes from the variable, and without its trailing line ends
         *   when it comes from the file. The phrase of its failure is shown to the operator and must never hold the
         *   text.
         * @return the key.
         * @throws IllegalArgumentException if [name] has another form.
         */
        public fun <T : Any> secret(name: String, parser: TextParser<T>): ConfigKey<T> =
            ConfigKey(name, parser, default = null, isSecret = true)

        /**
         * A key whose value is a secret that may be missing.
         *
         * The value is read from the file its `_FILE` variable names or from its own variable, never from a properties
         * file. Both set is a problem, and so is a file that holds nothing but blank text.
         *
         * @param T the type of the key's value. It must not print the text.
         * @param name dot-separated segments of lowercase letters and digits, each starting with a letter, with single
         *   hyphens allowed inside a segment, such as `tracker.key`.
         * @param parser reads the text, trimmed when it comes from the variable, and without its trailing line ends
         *   when it comes from the file. The phrase of its failure is shown to the operator and must never hold the
         *   text.
         * @param default an immutable value that stands for the missing secret, such as a case of a sealed type. It is
         *   given as it is and never parsed.
         * @return the key.
         * @throws IllegalArgumentException if [name] has another form.
         */
        public fun <T : Any> secret(name: String, parser: TextParser<T>, default: T): ConfigKey<T> =
            ConfigKey(name, parser, default, isSecret = true)
    }
}
