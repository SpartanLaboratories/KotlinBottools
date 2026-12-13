package com.spartanlabs.bottools.failure

/**
 * The base of every expected failure: an outcome the caller handles, carried as the failure of a [Result]. Each failure
 * kind extends it.
 *
 * An instance is stackless: its `stackTrace` is empty before and after a throw, and `fillInStackTrace` keeps it empty.
 * A log of a failure with no cause therefore shows only its type and message, so a kind that wraps lower-level
 * behaviour passes that behaviour's exception as the [cause], which keeps its own frames and prints them.
 *
 * Suppression stays on, so the failures of closing a resource in `use {}` attach to the instance.
 *
 * A message carries constant text and named, non-sensitive fields, never a secret or a key's text.
 *
 * The message and the cause are fixed at construction. The suppressed list grows as failures are attached; it is the
 * JDK's own and is safe to read from any thread.
 *
 * @param message the failure's message, constant text and non-sensitive fields only, or `null` when it has none.
 * @param cause the lower-level exception this failure wraps, or `null` when it wraps none.
 */
// Abstract with no abstract member by design: a bare instance has no meaning, only a kind does.
@Suppress("AbstractClassCanBeConcreteClass")
public abstract class BotToolsException protected constructor(
    message: String?,
    cause: Throwable? = null,
) : Exception(message, cause, true, false)
