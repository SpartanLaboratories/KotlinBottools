package com.spartanlabs.testing.deterministic.bottools.command.registration

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.definition.ContributionScope
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.attachmentOption
import com.spartanlabs.bottools.command.option.booleanOption
import com.spartanlabs.bottools.command.option.channelOption
import com.spartanlabs.bottools.command.option.integerOption
import com.spartanlabs.bottools.command.option.mentionableOption
import com.spartanlabs.bottools.command.option.numberOption
import com.spartanlabs.bottools.command.option.orInvoker
import com.spartanlabs.bottools.command.option.roleOption
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.command.option.textOption
import com.spartanlabs.bottools.command.option.userOption
import com.spartanlabs.bottools.command.registration.toCommandData
import com.spartanlabs.bottools.text.TextCodecs
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
import com.spartanlabs.testing.support.bottools.command.registration.sent
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.entities.channel.ChannelType
import net.dv8tion.jda.api.interactions.commands.build.Commands
import net.dv8tion.jda.api.utils.data.DataArray
import net.dv8tion.jda.api.utils.data.DataObject
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
//endregion

/**
 * Deterministic tests - what Discord is sent to register a tree, against the expected JSON in the test resources, each
 * file written by hand from Discord's documentation. Both sides pass through JDA, so the order of keys and of commands
 * does not count, and that of options, of choices and of the commands in a group does.
 */
class RegistrationJsonDeterministicTest {

    @Test
    fun `options of every kind, with bounds and with choices`() = assertRegistered("options.json") {
        leaf("options", "Every kind of option") {
            add(stringOption("text", "A text"))
            add(textOption("parsed", "A text that is read", TextCodecs.boolean))
            add(integerOption("whole", "A whole number"))
            add(numberOption("number", "A number"))
            add(booleanOption("flag", "Yes or no"))
            add(userOption("person", "A person"))
            add(roleOption("role", "A role"))
            add(channelOption("channel", "A channel"))
            add(mentionableOption("mentionable", "A person or a role"))
            add(attachmentOption("file", "A file"))
            add(stringOption("optional", "A text that may be absent").optional())
            add(integerOption("default", "A whole number with a default").default(3L))
            add(userOption("invoker", "A person, or else you").orInvoker())
            handler { }
        }
        leaf("bounds", "Options with bounds") {
            add(stringOption("length", "2 to 30 characters", length = 2..30))
            add(stringOption("longest", "Up to 30 characters", length = 0..30))
            add(integerOption("whole", "A whole number from -5 to 10", -5..10))
            add(numberOption("number", "A number from 0.5 to 2", 0.5..2.0))
            add(
                channelOption(
                    "channel",
                    "A text or an announcement channel",
                    setOf(ChannelType.TEXT, ChannelType.NEWS),
                ),
            )
            handler { }
        }
        leaf("choices", "Options with choices") {
            val answers = listOf(Choice("Certainly", true), Choice("Never", false))
            add(stringOption("text", "A size", listOf(Choice("Small", "s"), Choice("Large", "l"))))
            add(textOption("parsed", "An answer", TextCodecs.boolean, answers))
            add(integerOption("whole", "How many", 1..9, listOf(Choice("Two", 2), Choice("One", 1))))
            add(numberOption("number", "How much", 0.0..9.0, listOf(Choice("Half", 0.5), Choice("Double", 2.0))))
            handler { }
        }
    }

    @Test
    fun `the commands and groups of a group, in the order they were declared in`() = assertRegistered("groups.json") {
        group("movie", "Films") {
            leaf("search", "Finds a film") {
                add(stringOption("title", "A part of the title"))
                add(integerOption("year", "The year it came out").optional())
                handler { }
            }
            group("list", "Your list of films") {
                leaf("show", "Shows the list") { handler { } }
                leaf("add", "Adds a film") {
                    add(stringOption("title", "The whole title"))
                    handler { }
                }
            }
            leaf("credits", "Who made the films") { handler { } }
        }
    }

    @Test
    fun `the contexts and the default permission of each access`() = assertRegistered("access.json") {
        leaf("everyone", "For everyone") { handler { } }
        guildLeaf("server", "For everyone in a server") { handler { } }
        leaf("manager", "For those with Manage Server") {
            access(Access.Manager)
            handler { }
        }
        leaf("administrator", "For those with Administrator") {
            access(Access.Administrator)
            handler { }
        }
    }

    // JDA fills in what a file leaves out, drops a key it does not know, and the maps hold one command of each name. So
    // each of these mistakes in a file is looked for before the two sides are compared.
    private fun assertRegistered(file: String, block: ContributionScope.() -> Unit) {
        val text = assertNotNull(javaClass.getResource("/registration/$file"), "No file $file").readText()
        val read = Commands.fromList(DataArray.fromJson(text))
        val stated = DataArray.fromJson(text).toList()

        stated.zip(read).forEach { (command, data) ->
            val keys = assertNotNull(command as? Map<*, *>).keys
            assertTrue(keys.containsAll(STATED), "${data.name} states $keys")
            // Written and parsed again, so that every object is a map and every array a list, as in the file.
            assertKnown(command, DataObject.fromJson(data.toData().toString()).toMap(), data.name)
        }
        assertEquals(stated.size, read.sent().size, "Two commands of $file have one type and name")
        assertEquals(read.sent(), treeOf(block).toCommandData().sent())
    }

    // Every key that is stated, at any depth, is one that JDA writes at that place.
    private fun assertKnown(stated: Any?, written: Any?, place: String) {
        when (stated) {
            is Map<*, *> -> stated.forEach { (key, value) ->
                val known = assertNotNull(written as? Map<*, *>, "No object at $place")
                assertTrue(key in known, "JDA knows no $key at $place")
                assertKnown(value, known[key], "$place $key")
            }
            is List<*> -> {
                val known = assertNotNull(written as? List<*>, "No array at $place")
                assertEquals(stated.size, known.size, "The length of $place")
                stated.zip(known).forEachIndexed { index, (one, other) -> assertKnown(one, other, "$place $index") }
            }
        }
    }
}

// The keys that JDA would fill in with a default of its own.
private val STATED = setOf("contexts", "integration_types", "default_member_permissions")
