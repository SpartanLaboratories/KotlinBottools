package com.spartanlabs.testing.component.bottools.buildlogic

import com.spartanlabs.testing.support.bottools.buildlogic.TestReports
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
import org.xml.sax.SAXException
import java.io.File

/**
 * Component tests - [TestReports] in isolation, on JUnit XML reports the test writes itself into a
 * report directory: the class names of the reports, where a class name is read from, the files that
 * are not reports, a directory with no report, and a report that cannot be parsed. It starts no
 * nested build and creates no generated project.
 */
class TestReportsComponentTest {

    @TempDir
    lateinit var dir: File

    // A report as a Gradle test task writes it: one <testcase> per test, each naming its class.
    private fun report(fileName: String, suite: String, vararg testCases: Pair<String, String>) {
        val cases = testCases.joinToString("\n") { (className, test) -> """  <testcase name="$test" classname="$className" time="0.001"/>""" }
        File(dir, fileName).writeText(
            """<?xml version="1.0" encoding="UTF-8"?>
<testsuite name="$suite" tests="${testCases.size}" skipped="0" failures="0" errors="0" timestamp="2026-01-01T00:00:00" hostname="host" time="0.001">
  <properties/>
$cases
  <system-out><![CDATA[]]></system-out>
  <system-err><![CDATA[]]></system-err>
</testsuite>
""",
        )
    }

    @Test
    fun `the classes of every report in the directory are returned`() {
        report("TEST-com.example.component.AComponentTest.xml", "com.example.component.AComponentTest", "com.example.component.AComponentTest" to "a test")
        report("TEST-com.example.component.BComponentTest.xml", "com.example.component.BComponentTest", "com.example.component.BComponentTest" to "a test")

        assertEquals(setOf("com.example.component.AComponentTest", "com.example.component.BComponentTest"), TestReports.resultClasses(dir.toPath()))
    }

    @Test
    fun `a class with several tests is returned once`() {
        report(
            "TEST-com.example.component.AComponentTest.xml",
            "com.example.component.AComponentTest",
            "com.example.component.AComponentTest" to "a first test",
            "com.example.component.AComponentTest" to "a second test",
            "com.example.component.AComponentTest" to "a third test",
        )

        assertEquals(setOf("com.example.component.AComponentTest"), TestReports.resultClasses(dir.toPath()))
    }

    @Test
    fun `the class name is read from each test case, not from the file name or the suite's name`() {
        report(
            "TEST-shortened-1a2b3c.xml",
            "ASuite",
            "com.example.component.AComponentTest" to "a test",
            "com.example.component.AComponentTest\$Nested" to "a nested test",
        )

        assertEquals(
            setOf("com.example.component.AComponentTest", "com.example.component.AComponentTest\$Nested"),
            TestReports.resultClasses(dir.toPath()),
        )
    }

    @Test
    fun `a file that is not named as a report is ignored`() {
        report("TEST-com.example.component.AComponentTest.xml", "com.example.component.AComponentTest", "com.example.component.AComponentTest" to "a test")
        report("summary.xml", "com.example.component.BComponentTest", "com.example.component.BComponentTest" to "a test")
        report("TEST-com.example.component.CComponentTest.txt", "com.example.component.CComponentTest", "com.example.component.CComponentTest" to "a test")
        File(dir, "binary").mkdir()
        File(dir, "binary/results.bin").writeText("not a report")

        assertEquals(setOf("com.example.component.AComponentTest"), TestReports.resultClasses(dir.toPath()))
    }

    @Test
    fun `a directory that does not exist and an empty one have no class`() {
        assertTrue(TestReports.resultClasses(File(dir, "missing").toPath()).isEmpty())
        assertTrue(TestReports.resultClasses(dir.toPath()).isEmpty())
    }

    @Test
    fun `a report that is not well-formed XML throws`() {
        File(dir, "TEST-com.example.component.AComponentTest.xml").writeText("<testsuite><testcase classname=\"com.example.A\"></testsuite>")

        assertFailsWith<SAXException> { TestReports.resultClasses(dir.toPath()) }
    }

    @Test
    fun `a report with a DOCTYPE declaration is refused`() {
        File(dir, "TEST-com.example.component.AComponentTest.xml").writeText(
            """<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE testsuite [ <!ENTITY name "com.example.component.AComponentTest"> ]>
<testsuite name="suite"><testcase name="a test" classname="&name;"/></testsuite>
""",
        )

        assertFailsWith<SAXException> { TestReports.resultClasses(dir.toPath()) }
    }
}
