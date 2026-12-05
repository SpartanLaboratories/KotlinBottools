package com.spartanlabs.bottools.annotation

/**
 * Marks an Experimental seam: an API that is not yet proven and may change incompatibly in a feature
 * release until it graduates to a stable tier.
 *
 * Using a declaration that carries it is a compile error until the consumer opts in, at the narrowest
 * scope that needs it, with `@OptIn(ExperimentalBotToolsApi::class)`, or for a whole module with the
 * compiler option `-opt-in=com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi`. Declarations
 * that carry it are left out of the published API dumps.
 *
 * The annotation itself is never deleted, because a consumer's `@OptIn` of it would stop compiling.
 */
@MustBeDocumented
@Retention(AnnotationRetention.BINARY)
@Target(
    AnnotationTarget.CLASS,
    AnnotationTarget.FUNCTION,
    AnnotationTarget.PROPERTY,
    AnnotationTarget.CONSTRUCTOR,
    AnnotationTarget.TYPEALIAS,
)
@RequiresOptIn(
    level = RequiresOptIn.Level.ERROR,
    message = "This declaration is Experimental: it may change incompatibly in a feature release until it graduates.",
)
public annotation class ExperimentalBotToolsApi
