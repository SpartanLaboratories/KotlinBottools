package com.spartanlabs.bottools.annotation

/**
 * Marks a seam of the Supported Extension tier: an extension point for a likely but non-core need,
 * which consumers may implement or call.
 *
 * A declaration that carries it has the same semantic-versioning guarantee as Stable Core: it changes
 * incompatibly only in a major release. Its shipped implementations double as worked examples of the seam.
 * It needs no opt-in.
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
public annotation class SupportedExtension
