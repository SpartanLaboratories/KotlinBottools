package com.spartanlabs.bottools.annotation

/**
 * Marks a seam whose implementation is Experimental: the library adds members to its ports and base types in feature
 * releases, so a type that implements one may stop compiling when it moves to a newer release.
 *
 * It is never applied to a declaration directly. It appears in two places only:
 * - as the argument of `@SubclassOptInRequired` on a gated type;
 * - as the argument of `@OptIn` where a gated type is implemented, delegated to with `by`, or subclassed.
 *
 * Calling, passing and matching a gated type need no opt-in, and neither does using an implementation the library
 * supplies. Opt in at the narrowest scope that needs it, with `@OptIn(ExperimentalForInheritanceBotToolsApi::class)`.
 *
 * It is separate from [ExperimentalBotToolsApi]: opting in to one does not opt in to the other.
 *
 * The annotation itself is never deleted, because a consumer's `@OptIn` of it would stop compiling.
 */
@RequiresOptIn(
    level = RequiresOptIn.Level.ERROR,
    message = "Implementing or delegating to this BotTools seam is Experimental and may change in a minor release. " +
        "Using the supplied implementations needs no opt-in. " +
        "Opt in with @OptIn(ExperimentalForInheritanceBotToolsApi::class).",
)
@Target()
@Retention(AnnotationRetention.BINARY)
@MustBeDocumented
public annotation class ExperimentalForInheritanceBotToolsApi
