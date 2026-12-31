package com.spartanlabs.testing.gating.bottools.command.registration

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.option.Choice
import com.spartanlabs.bottools.command.option.stringOption
import com.spartanlabs.bottools.command.registration.toCommandData
import com.spartanlabs.testing.support.bottools.command.definition.faultsOf
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.Permission
import net.dv8tion.jda.api.interactions.InteractionContextType
import net.dv8tion.jda.api.interactions.commands.build.SlashCommandData
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertIs
//endregion

/**
 * Gating tests - the smoke cases of the registration: a definition that Discord would refuse is refused with every
 * problem, and a tree becomes the commands Discord is given.
 */
class RegistrationGatingTest {

    @Test
    fun `a definition that Discord would refuse gives every problem at once`() {
        val faults = faultsOf {
            plainLeaf("Ping")
            leaf("paint", " ") {
                add(stringOption("colour", "The colour", listOf(Choice("Red", "r"), Choice(" red ", "s"))))
                handler { }
            }
        }

        assertEquals(listOf("Ping", "paint", "paint"), faults.map { it.path.toString() })
    }

    @Test
    fun `a tree becomes one slash command for each command at the top`() {
        val data = treeOf {
            plainLeaf("ping")
            group("movie", "Films") {
                access(Access.Manager)
                leaf("search", "Finds a film") {
                    add(stringOption("title", "A part of the title"))
                    handler { }
                }
            }
        }.toCommandData()

        assertEquals(listOf("ping", "movie"), data.map { it.name })
        val movie = assertIs<SlashCommandData>(data.last())
        assertEquals(Permission.MANAGE_SERVER.rawValue, movie.defaultPermissions.permissionsRaw)
        assertEquals(setOf(InteractionContextType.GUILD), movie.contexts)
        val search = movie.subcommands.single()
        assertEquals("search" to listOf("title"), search.name to search.options.map { it.name })
    }
}
