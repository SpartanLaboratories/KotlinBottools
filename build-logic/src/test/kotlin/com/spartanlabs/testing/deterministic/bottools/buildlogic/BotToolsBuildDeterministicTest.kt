package com.spartanlabs.testing.deterministic.bottools.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import BotToolsBuild
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
//endregion

/**
 * Deterministic tests - pure input-to-output checks over [BotToolsBuild]: the mapping from a Java
 * release to its class-file major version, the test sets with their derived task names and package
 * patterns, the feature modules, and the Java floor and JDK toolchain constants.
 */
class BotToolsBuildDeterministicTest {

    private val testSetIds = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

    @Test
    fun `a Java release maps to its class-file major version`() {
        // The values the JVM specification gives: Java 8 is 52 and Java 21 is 65.
        assertEquals(65, BotToolsBuild.classFileMajor(21))
        assertEquals(52, BotToolsBuild.classFileMajor(8))
    }

    @Test
    fun `release 5 is the oldest the mapping takes, and an older one is rejected`() {
        assertEquals(49, BotToolsBuild.classFileMajor(5))
        assertFailsWith<IllegalArgumentException> { BotToolsBuild.classFileMajor(4) }
    }

    @Test
    fun `the test set ids are the seven sets in order with no duplicates`() {
        assertEquals(testSetIds.size, testSetIds.toSet().size)

        val ids = BotToolsBuild.TEST_SETS.map { it.id }
        // The expected list has no duplicates, so equality with it also rules them out.
        assertEquals(testSetIds, ids)
    }

    @Test
    fun `the test set task names are the ids followed by Test, in order`() {
        assertEquals(testSetIds.map { "${it}Test" }, BotToolsBuild.TEST_SETS.map { it.taskName })
    }

    @Test
    fun `the test set package patterns are the bottools packages under com spartanlabs testing, in order`() {
        assertEquals(
            testSetIds.map { "com.spartanlabs.testing.$it.bottools.*" },
            BotToolsBuild.TEST_SETS.map { it.packagePattern },
        )
    }

    @Test
    fun `the feature modules are the five module directory names`() {
        assertEquals(
            listOf("bottools-core", "bottools-data-sqlite", "bottools-http", "bottools-stats", "bottools-plugins"),
            BotToolsBuild.FEATURE_MODULES,
        )
    }

    @Test
    fun `the Java floor and the JDK toolchain are both 21 and are separate constants`() {
        assertEquals(21, BotToolsBuild.JAVA_FLOOR)
        assertEquals(21, BotToolsBuild.JDK_TOOLCHAIN)

        // Each is a constant of its own, so one can move without the other.
        val constants = BotToolsBuild::class.java.declaredFields.map { it.name }
        assertTrue("JAVA_FLOOR" in constants, "JAVA_FLOOR is declared")
        assertTrue("JDK_TOOLCHAIN" in constants, "JDK_TOOLCHAIN is declared")
    }
}
