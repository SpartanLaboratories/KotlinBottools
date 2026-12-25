package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

/**
 * Where a value came from.
 *
 * @property field the field of `config.loaded` that lists the keys of this source. The entries are in the order of the
 *   fields.
 */
internal enum class ConfigSource(val field: String) {

    /** The key's environment variable. */
    ENVIRONMENT("config.from_environment"),

    /** The file that a secret's `_FILE` variable names. */
    SECRET_FILE("config.from_secret_file"),

    /** The properties file. */
    FILE("config.from_file"),

    /** The key's default. */
    DEFAULT("config.from_default"),
}

/** What became of one key in a read. */
@OptIn(ExperimentalBotToolsApi::class)
internal sealed interface Resolution {

    /**
     * The key has a value.
     *
     * @property key the key.
     * @property value what the key's parser made of the text, or the key's default.
     * @property source where the value came from.
     * @property subject what a message calls the value, such as `MYBOT_SHUTDOWN_GRACE`.
     */
    class Taken(val key: ConfigKey<*>, val value: Any, val source: ConfigSource, val subject: String) : Resolution

    /**
     * The key has no value.
     *
     * @property problem why.
     */
    class Refused(val problem: ConfigProblem) : Resolution
}
