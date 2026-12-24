package com.spartanlabs.bottools.storage

/** The most entries one page can hold: the largest `limit` a paged read accepts. */
public const val MAX_PAGE_LIMIT: Int = 1000

/**
 * Throws [IllegalArgumentException] when [limit] is not from 1 to [MAX_PAGE_LIMIT].
 *
 * @param limit the most entries a page may hold, as the caller gave it.
 * @throws IllegalArgumentException if [limit] is out of range; the message holds [limit] and no stored text.
 */
internal fun requirePageLimit(limit: Int) {
    require(limit in 1..MAX_PAGE_LIMIT) { "A page's limit is from 1 to $MAX_PAGE_LIMIT, not $limit" }
}
