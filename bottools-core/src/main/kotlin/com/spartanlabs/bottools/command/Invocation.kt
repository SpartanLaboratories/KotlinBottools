package com.spartanlabs.bottools.command

/**
 * How a command was invoked: by a slash command ([Slash]), by a typed message ([Typed]), from a person's menu
 * ([UserMenu]) or from a message's menu ([MessageMenu]). These four are all there are.
 */
public sealed interface Invocation {

    /** By a slash command. */
    public data object Slash : Invocation

    /** By a typed message. */
    public data object Typed : Invocation

    /** From the menu of a person. */
    public data object UserMenu : Invocation

    /** From the menu of a message. */
    public data object MessageMenu : Invocation
}
