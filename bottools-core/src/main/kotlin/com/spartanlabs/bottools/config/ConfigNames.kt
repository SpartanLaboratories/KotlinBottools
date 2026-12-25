package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

/**
 * The names a key has under one prefix. The mapping does not depend on the default locale.
 *
 * For the prefix `MYBOT`, the key `shutdown.grace` is the variable `MYBOT_SHUTDOWN_GRACE` and the property
 * `mybot.shutdown.grace`.
 *
 * @property prefix what every name starts with: words of capital letters and digits joined by single underscores, each
 *   starting with a letter.
 * @throws IllegalArgumentException if [prefix] has another form.
 */
internal class ConfigNames(val prefix: String) {

    private val variableStart = "${prefix}_"
    private val propertyStart = "${prefix.lowercase()}."

    init {
        require(PREFIX.matches(prefix)) {
            "The prefix $prefix is not valid: expected words of capital letters and digits joined by single " +
                "underscores, each starting with a letter"
        }
    }

    /**
     * The environment variable that holds the value of a key.
     *
     * @param name the key's name.
     * @return the variable's name, such as `MYBOT_SHUTDOWN_GRACE`.
     */
    fun variable(name: String): String = variableStart + variableForm(name)

    /**
     * The environment variable that holds the path of a secret's file.
     *
     * @param name the key's name.
     * @return the variable's name, such as `MYBOT_TOKEN_FILE`.
     */
    fun fileVariable(name: String): String = variableStart + fileVariableForm(name)

    /**
     * The environment variables that set a key.
     *
     * @param key the key.
     * @return one name, or two for a secret: its variable, then its `_FILE` variable.
     */
    @OptIn(ExperimentalBotToolsApi::class)
    fun variables(key: ConfigKey<*>): List<String> = variableForms(key).map { variableStart + it }

    /**
     * The name a key has in a properties file.
     *
     * @param name the key's name.
     * @return the property's name, such as `mybot.shutdown.grace`.
     */
    fun property(name: String): String = propertyStart + name

    /**
     * Whether [text] is a variable's name under the prefix, in any case.
     *
     * @param text the name of an environment variable.
     * @return `true` when it starts with the prefix and an underscore.
     */
    fun isVariable(text: String): Boolean = text.startsWith(variableStart, ignoreCase = true)

    /**
     * Whether [text] is a property's name under the prefix, in lower case.
     *
     * @param text a name in a properties file.
     * @return `true` when it starts with the prefix in lower case and a dot.
     */
    fun isProperty(text: String): Boolean = text.startsWith(propertyStart)

    /** The grammar of a key's name, and the part of the mapping that does not depend on a prefix. */
    companion object {

        // One segment of a key's name: a letter, then letters and digits, with single hyphens between runs of them.
        //language=RegExp
        private const val SEGMENT = "[a-z][a-z0-9]*(-[a-z0-9]+)*"

        // A key's name: segments joined by dots.
        //language=RegExp
        private val KEY = Regex("$SEGMENT(\\.$SEGMENT)*")

        // A prefix: words of capital letters and digits joined by single underscores, each starting with a letter.
        //language=RegExp
        private val PREFIX = Regex("[A-Z][A-Z0-9]*(_[A-Z][A-Z0-9]*)*")

        /**
         * Refuses a [name] outside the grammar of a key's name.
         *
         * @param name the name of a key, or a reserved namespace.
         * @throws IllegalArgumentException if [name] is not dot-separated segments of lowercase letters and digits,
         *   each starting with a letter, with single hyphens inside.
         */
        fun requireKeyName(name: String) {
            require(KEY.matches(name)) {
                "The key name $name is not valid: expected dot-separated segments of lowercase letters and digits, " +
                    "each starting with a letter, with single hyphens allowed inside a segment"
            }
        }

        /**
         * The environment variables that set a key, without the prefix.
         *
         * @param key the key.
         * @return one form, or two for a secret: its variable's, then its `_FILE` variable's.
         */
        @OptIn(ExperimentalBotToolsApi::class)
        fun variableForms(key: ConfigKey<*>): List<String> =
            listOfNotNull(variableForm(key.name), fileVariableForm(key.name).takeIf { key.isSecret })

        private fun variableForm(name: String): String = name.replace('.', '_').replace('-', '_').uppercase()

        private fun fileVariableForm(name: String): String = variableForm(name) + "_FILE"
    }
}
