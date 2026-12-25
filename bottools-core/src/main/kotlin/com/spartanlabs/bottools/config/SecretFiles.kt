package com.spartanlabs.bottools.config

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.failure.ValueFormatException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.NoSuchFileException
import java.nio.file.Path
//endregion

/** The mark some editors write before the first character of a UTF-8 text. */
// Written as UTF-8 by some editors before the first character; a part of the encoding, not of the text.
internal const val BYTE_ORDER_MARK: String = "\uFEFF"

/** Reads the files that hold secrets. */
internal object SecretFiles {

    /**
     * The text of the UTF-8 file at [path], without a byte-order mark at its start.
     *
     * It reads with a blocking call on the calling thread.
     *
     * @param path where the file is.
     * @return the text, or a [ValueFormatException] with a fixed phrase, which never holds the path, when the file does
     *   not exist or cannot be read as UTF-8 text.
     */
    // Any Exception counts: a path is what an operator typed, and a file fails in as many ways as its file system.
    @Suppress("TooGenericExceptionCaught")
    fun read(path: String): Result<String> =
        try {
            Result.success(Files.readString(Path.of(path)).removePrefix(BYTE_ORDER_MARK))
        } catch (ignored: NoSuchFileException) {
            Result.failure(ValueFormatException("the path of a file that exists"))
        } catch (ignored: Exception) {
            Result.failure(ValueFormatException("the path of a UTF-8 text file that this process can read"))
        }
}
