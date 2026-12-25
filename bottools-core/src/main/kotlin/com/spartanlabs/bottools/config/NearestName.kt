package com.spartanlabs.bottools.config

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.math.abs
//endregion

/** Finds the declared name that a misspelled one was probably meant to be. */
internal object NearestName {

    // Further apart than this, two names are more likely two names than one that was misspelled.
    private const val MAX_EDITS = 2

    /**
     * The declared name that is closest to [name] and at most two edits away from it, ignoring case.
     *
     * An edit is one character added, left out or replaced.
     *
     * @param name the name that was found.
     * @param declared the declared names.
     * @return the closest name, the first declared of equals, or `null` when none is that close.
     */
    fun of(name: String, declared: List<String>): String? {
        val folded = name.lowercase()
        return declared
            // The lengths alone rule most names out, so a very long name costs nothing.
            .filter { abs(it.length - folded.length) <= MAX_EDITS }
            .map { it to edits(folded, it.lowercase()) }
            .filter { (_, edits) -> edits <= MAX_EDITS }
            .minByOrNull { (_, edits) -> edits }
            ?.first
    }

    // The Levenshtein distance: the fewest insertions, deletions and replacements of one character.
    private fun edits(from: String, to: String): Int {
        var row = IntArray(to.length + 1) { it }
        from.forEachIndexed { index, char ->
            val next = IntArray(to.length + 1)
            next[0] = index + 1
            to.forEachIndexed { column, other ->
                val replaced = row[column] + if (char == other) 0 else 1
                next[column + 1] = minOf(replaced, row[column + 1] + 1, next[column] + 1)
            }
            row = next
        }
        return row.last()
    }
}
