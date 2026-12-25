package com.spartanlabs.bottools.logging

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

/**
 * The names of the events `bottools-core` logs. `docs/logging-events.md` lists them for an operator.
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 */
@ExperimentalBotToolsApi
public object CoreEvents : EventCatalogue() {

    /**
     * INFO, once per read of the configuration, with problems or without. Fields: `config.prefix`,
     * `config.from_environment`, `config.from_secret_file`, `config.from_file`, `config.from_default`,
     * `config.problems`. Each of the four `config.from_` fields lists the keys whose value came from that place, and is
     * left out when there is none.
     */
    public val CONFIG_LOADED: EventName = event("config.loaded")

    /**
     * WARN, once per name under the prefix that no declared key accounts for, before [CONFIG_LOADED]. Fields:
     * `config.unknown_name`, `config.nearest_name`. The second is left out when there is no hint.
     */
    public val CONFIG_UNKNOWN_KEY: EventName = event("config.unknown_key")
}
