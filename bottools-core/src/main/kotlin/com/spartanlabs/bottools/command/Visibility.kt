package com.spartanlabs.bottools.command

/** Who sees what a command replies. */
public enum class Visibility {

    /** Everyone in the channel. */
    PUBLIC,

    /** The person who invoked the command, and nobody else. */
    PRIVATE,
}
