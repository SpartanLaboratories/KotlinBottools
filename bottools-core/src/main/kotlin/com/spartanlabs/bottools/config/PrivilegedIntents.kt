package com.spartanlabs.bottools.config

/**
 * The names of Discord's privileged gateway intents, those an application has to switch on in Discord's developer
 * portal, as [BotConfig.allowedPrivilegedIntents] holds them. Each is the name of the constant of JDA's
 * `GatewayIntent`.
 */
public object PrivilegedIntents {

    /** Members joining a guild, leaving it and changing in it. */
    public const val GUILD_MEMBERS: String = "GUILD_MEMBERS"

    /** The presence of a guild's members: their status and activities. */
    public const val GUILD_PRESENCES: String = "GUILD_PRESENCES"

    /** The text of messages. */
    public const val MESSAGE_CONTENT: String = "MESSAGE_CONTENT"
}
