package com.spartanlabs.testing.support.bottools.buildlogic

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.streams.asSequence
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import javax.xml.parsers.DocumentBuilderFactory
import org.w3c.dom.Element
//endregion

/**
 * Reads which test classes a nested build's test task ran, from the JUnit XML reports it wrote.
 *
 * The XML files, not task outcomes, are the evidence of test selection: a test set's task whose
 * package matches nothing may still end `SUCCESS`. Each class name is read from the `classname`
 * attribute of the report's `<testcase>` elements, which holds the package-qualified name. Neither
 * the report's file name nor `<testsuite name>` is relied on.
 */
object TestReports {

    /**
     * The package-qualified names of the test classes that [taskName] of the project in
     * [projectDir] wrote a report for: the result of [resultClasses] for
     * `<projectDir>/build/test-results/<taskName>` in [workspace].
     *
     * @param workspace the generated project.
     * @param taskName the test task's name, for example `componentTest` or `test`.
     * @param projectDir the project's directory relative to [workspace], with forward slashes; empty
     *   for the root project.
     * @return the class names, as a read-only set; an empty set when the report directory is absent
     *   (a test set that matched nothing may leave no directory).
     * @throws java.io.IOException if a report cannot be read.
     * @throws org.xml.sax.SAXException if a report is not well-formed XML or declares a DOCTYPE.
     */
    fun resultClasses(workspace: ProjectWorkspace, taskName: String, projectDir: String = ""): Set<String> =
        resultClasses(
            workspace.resolve(
                if (projectDir.isEmpty()) "build/test-results/$taskName" else "$projectDir/build/test-results/$taskName",
            ),
        )

    /**
     * The package-qualified names of the test classes with a report in [reportDir]: the `classname`
     * attribute of every `<testcase>` element of each `TEST-*.xml` directly in it. Other files and
     * sub-directories are ignored.
     *
     * @param reportDir a test task's report directory, `build/test-results/<taskName>` of its project.
     * @return the class names, as a read-only set; an empty set when [reportDir] is not a directory
     *   or holds no report.
     * @throws java.io.IOException if a report cannot be read.
     * @throws org.xml.sax.SAXException if a report is not well-formed XML or declares a DOCTYPE; a
     *   broken report means a broken nested build, so the calling test fails.
     */
    fun resultClasses(reportDir: Path): Set<String> =
        if (!Files.isDirectory(reportDir)) emptySet()
        else Files.list(reportDir).use { entries ->
            entries.asSequence()
                .filter { report -> report.fileName.toString().let { it.startsWith("TEST-") && it.endsWith(".xml") } }
                .flatMap { report -> testCaseClassNames(report).asSequence() }
                .toSet()
        }

    // Every <testcase classname="<package-qualified class name>" ...> of a JUnit XML report. Gradle
    // writes these reports itself; a DOCTYPE declaration is refused all the same.
    private fun testCaseClassNames(report: Path): List<String> {
        val testCases = DocumentBuilderFactory.newInstance()
            .apply { setFeature("http://apache.org/xml/features/disallow-doctype-decl", true) }
            .newDocumentBuilder()
            .parse(report.toFile())
            .getElementsByTagName("testcase")
        return (0 until testCases.length).map { (testCases.item(it) as Element).getAttribute("classname") }
    }
}
