package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.Reader
import java.nio.file.Files
import java.nio.file.NoSuchFileException
import java.nio.file.Path
import java.util.Properties
//endregion

/**
 * Reads Java's properties format into the map that [ConfigInputs] and [BotConfig.load] take. Where the file is kept is
 * the application's to say:
 *
 * ```kotlin
 * val properties = ConfigProperties.read(Path.of("mybot.properties")).getOrElse { return Result.failure(it) }
 * ```
 *
 * It is Experimental: it may change incompatibly in a feature release until it graduates.
 */
@ExperimentalBotToolsApi
public object ConfigProperties {

    /**
     * Reads the names and texts of [reader], in the format of [Properties.load]. A later line of the same name wins,
     * and a byte-order mark at the start is dropped.
     *
     * It reads to the end and leaves the reader open. It blocks the calling thread while it reads.
     *
     * @param reader the text to read.
     * @return the texts by name, or a [ConfigFailure] of one problem without a key, which holds no text of the input,
     *   when the reader fails or a `\u` escape is broken.
     */
    public fun parse(reader: Reader): Result<Map<String, String>> = parsed("The properties text") { reader.readText() }

    /**
     * Reads the names and texts of the UTF-8 file at [path], in the same way as [parse].
     *
     * It blocks the calling thread while it reads.
     *
     * @param path where the file is.
     * @return the texts by name, or a [ConfigFailure] of one problem without a key, when the file does not exist,
     *   cannot be read as UTF-8 text or holds a broken `\u` escape. The problem names the path and holds no text of the
     *   file.
     */
    public fun read(path: Path): Result<Map<String, String>> =
        parsed("The properties file $path") { Files.readString(path) }

    // Any Exception counts: a reader is the application's, and a file fails in as many ways as its file system.
    @Suppress("TooGenericExceptionCaught")
    private inline fun parsed(what: String, text: () -> String): Result<Map<String, String>> =
        try {
            // The whole text is read before it is parsed: what the reader throws says nothing about an escape.
            entries(what, text())
        } catch (ignored: NoSuchFileException) {
            failure("$what does not exist")
        } catch (ignored: Exception) {
            failure("$what cannot be read as UTF-8 text")
        }

    private fun entries(what: String, text: String): Result<Map<String, String>> =
        try {
            val entries = Properties()
            entries.load(text.removePrefix(BYTE_ORDER_MARK).reader())
            Result.success(entries.stringPropertyNames().associateWith(entries::getProperty))
        // Properties.load throws this for a \u escape that four hexadecimal digits do not follow.
        } catch (ignored: IllegalArgumentException) {
            failure("$what holds a \\u escape that is not followed by four hexadecimal digits")
        }

    private fun failure(message: String): Result<Map<String, String>> =
        Result.failure(ConfigFailure(listOf(ConfigProblem(key = null, message))))
}
