package com.spartanlabs.bottools.annotation

/**
 * Marks the scopes a command definition is written in and the contexts its handlers receive.
 *
 * Inside a block, only the members of the innermost marked receiver are reached without a label. So a handler does not
 * reach the scope around it by accident, and a call that belongs to an outer block has to name that block, as in
 * `this@group`.
 *
 * A function that takes steps of a handler keeps the handler's own context type as the receiver of those steps. With a
 * wider type, a step in a server-only command could not read the server.
 */
@DslMarker
@Target(AnnotationTarget.CLASS)
@Retention(AnnotationRetention.BINARY)
@MustBeDocumented
public annotation class BotToolsDsl
