package com.spartanlabs.testing.support.bottools.annotation

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertNotNull
//endregion

/**
 * The class file of [type] with its bytes read as text, so that its constant pool can be searched for names that
 * reflection does not show.
 *
 * ISO-8859-1 maps each byte to one char, so a search of the text is an exact search of the bytes.
 *
 * @param type the class whose file to read.
 * @return the whole file, one char for each byte.
 */
internal fun classFileText(type: Class<*>): String =
    assertNotNull(type.getResourceAsStream("${type.simpleName}.class"))
        .use { String(it.readBytes(), Charsets.ISO_8859_1) }
