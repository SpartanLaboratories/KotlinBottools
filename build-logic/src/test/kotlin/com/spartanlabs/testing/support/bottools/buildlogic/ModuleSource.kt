package com.spartanlabs.testing.support.bottools.buildlogic

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.NoSuchFileException
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import org.slf4j.Logger
import org.slf4j.LoggerFactory
//endregion

/**
 * Reads the repository root's own files, so that a generated build can run the real root scripts, or the
 * parts of them a test needs, rather than a copy written into the test.
 *
 * The root directory comes from the system property [ROOT_PROPERTY], which build-logic's `e2eTest`,
 * `gatingTest`, `nonfunctionalTest` and `test` set to the repository root, the parent of this build's
 * directory. Nothing is written there.
 */
object ModuleSource {
    /** The system property naming the repository root. */
    const val ROOT_PROPERTY: String = "bottools.root.dir"

    private val log: Logger = LoggerFactory.getLogger(ModuleSource::class.java)

    /**
     * The text of the repository-root file [fileName].
     *
     * @param fileName the file's path relative to the repository root, with forward slashes, for example
     *   `build.gradle.kts`.
     * @return the file's text, or a failure: an [IllegalStateException] when [ROOT_PROPERTY] is unset (the
     *   class was not run through a test task of build-logic that sets it), a [NoSuchFileException] when
     *   the file is missing, or the I/O error.
     */
    fun rootFile(fileName: String): Result<String> =
        rootDir()
            .mapCatching { root ->
                val file = root.resolve(fileName).normalize()
                if (!Files.isRegularFile(file)) throw NoSuchFileException(file.toString())
                Files.readString(file)
            }
            .onSuccess { log.debug("read {} of the repository root ({} chars)", fileName, it.length) }

    /**
     * The text of the top-level block `blockName { ... }` of the repository-root file [fileName]: from the line
     * that starts with `blockName {` at column 0 to the first line that is a lone `}` at column 0, both
     * included.
     *
     * @param fileName the root file, for example `settings.gradle.kts`.
     * @param blockName the block's name, for example `pluginManagement`.
     * @return the block's text, or a failure: an [IllegalStateException] when [ROOT_PROPERTY] is unset or the
     *   file has no such block (the root file lost the block's shape), a [NoSuchFileException] when the file
     *   is missing, or the I/O error.
     */
    fun rootBlock(fileName: String, blockName: String): Result<String> =
        rootFile(fileName).mapCatching { text ->
            //language=RegExp
            Regex("""(?ms)^${Regex.escape(blockName)} \{.*?^\}$""").find(text.replace("\r\n", "\n"))?.value
                ?: throw IllegalStateException("$fileName has no top-level block '$blockName { ... }' closed at column 0")
        }

    private fun rootDir(): Result<Path> =
        System.getProperty(ROOT_PROPERTY)
            ?.let { Result.success(Path.of(it)) }
            ?: Result.failure(IllegalStateException("System property $ROOT_PROPERTY is not set; run through a test task of build-logic that sets it"))
}
