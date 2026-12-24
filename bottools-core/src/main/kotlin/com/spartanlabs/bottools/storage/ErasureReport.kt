package com.spartanlabs.bottools.storage

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Collections
//endregion

/**
 * What an erasure removed: how much of each set of data. A set of data that is named with 0 was looked through and held
 * nothing to remove.
 *
 * It has no total: what a person is shown is the count of each set of data.
 *
 * @param counts how much was removed, by the name of the set of data; the report keeps a copy.
 * @throws IllegalArgumentException if a count is negative.
 */
public class ErasureReport(counts: Map<DataSetName, Int>) {

    /** How much was removed, by the name of the set of data, in the order of the names. It never changes. */
    // A sorted copy nobody can change: a report prints alike for equal counts, and [Empty] is shared.
    public val counts: Map<DataSetName, Int> = Collections.unmodifiableMap(counts.toSortedMap())

    init {
        require(counts.values.none { it < 0 }) { "A count must not be negative" }
    }

    /**
     * This report and [other] as one: the counts of each set of data are added up, and one that only one of the two
     * names is kept as it is. Neither report changes.
     *
     * A plugin that keeps data outside the stores adds its own report to theirs with it.
     *
     * @param other the report to add.
     * @return a new report that names every set of data of both.
     * @throws ArithmeticException if a sum is more than an [Int] holds.
     */
    public operator fun plus(other: ErasureReport): ErasureReport = ErasureReport(
        (counts.keys + other.counts.keys).associateWith { Math.addExact(counts[it] ?: 0, other.counts[it] ?: 0) },
    )

    /**
     * Compares by [counts].
     *
     * @param other the value to compare with.
     * @return `true` if [other] is an [ErasureReport] with the same names and the same count for each.
     */
    override fun equals(other: Any?): Boolean = other is ErasureReport && counts == other.counts

    /**
     * A hash that agrees with [equals].
     *
     * @return the hash of [counts].
     */
    override fun hashCode(): Int = counts.hashCode()

    /**
     * The report, for a log or a test.
     *
     * @return a text that holds [counts], in the order of the names.
     */
    override fun toString(): String = "ErasureReport(counts=$counts)"

    /** [Empty], the report to start adding from. */
    public companion object {

        /** The report that names no set of data. It changes nothing it is added to. */
        public val Empty: ErasureReport = ErasureReport(emptyMap())
    }
}
