package com.spartanlabs.testing.component.bottools.command.registration

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.access.Access
import com.spartanlabs.bottools.command.definition.CommandScope
import com.spartanlabs.bottools.command.definition.GroupScope
import com.spartanlabs.bottools.command.registration.toCommandData
import com.spartanlabs.testing.support.bottools.command.definition.plainLeaf
import com.spartanlabs.testing.support.bottools.command.definition.treeOf
//endregion

//region 2. Intended Function
import net.dv8tion.jda.api.Permission
import net.dv8tion.jda.api.interactions.IntegrationType
import net.dv8tion.jda.api.interactions.InteractionContextType
import net.dv8tion.jda.api.interactions.commands.build.CommandData
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotSame
import kotlin.test.assertNull
//endregion

/**
 * Component tests - the projection of a tree to JDA's data: who sees a command and where it can be used, which stand on
 * the command at the top and follow from every leaf under it.
 */
class CommandProjectionTest {

    private val CommandData.permission: Long? get() = defaultPermissions.permissionsRaw

    //region Who sees a command
    @Test
    fun `a command is shown to those who may run the least strict command under it`() {
        val open = top {
            leafFor("a", Access.Administrator)
            leafFor("b", Access.Manager)
            group("c", "d") { plainLeaf("e") }
        }
        val managed = top {
            leafFor("a", Access.Administrator)
            group("c", "d") { leafFor("e", Access.Manager) }
        }
        val administered = top {
            leafFor("a", Access.Administrator)
            leafFor("b", Access.Administrator)
        }

        assertNull(open.permission)
        assertEquals(Permission.MANAGE_SERVER.rawValue, managed.permission)
        assertEquals(Permission.ADMINISTRATOR.rawValue, administered.permission)
    }

    @Test
    fun `the level of a group counts for every command under it`() {
        val data = top {
            access(Access.Manager)
            plainLeaf("a")
        }

        assertEquals(Permission.MANAGE_SERVER.rawValue, data.permission)
    }

    @Test
    fun `a lock changes nothing of who a command is shown to`() {
        assertNull(top { leafFor("a", Access.Everyone.locked()) }.permission)
        assertEquals(
            Permission.MANAGE_SERVER.rawValue,
            top { leafFor("a", Access.Manager.locked()) }.permission,
        )
    }
    //endregion

    //region Where it can be used
    @Test
    fun `a command stands in servers alone when each command under it runs there alone or needs a level`() {
        val data = top {
            guildLeaf("a", "d") { handler { } }
            leafFor("b", Access.Manager)
            group("c", "d") { leafFor("e", Access.Administrator) }
        }

        assertEquals(setOf(InteractionContextType.GUILD), data.contexts)
    }

    @Test
    fun `one command that everyone may run anywhere opens the whole command to direct messages`() {
        val data = top {
            guildLeaf("a", "d") { handler { } }
            leafFor("b", Access.Administrator)
            group("c", "d") { plainLeaf("e") }
        }

        assertEquals(setOf(InteractionContextType.GUILD, InteractionContextType.BOT_DM), data.contexts)
    }

    @Test
    fun `every command is installed in servers alone`() {
        val data = treeOf {
            plainLeaf("a")
            group("b", "d") { guildLeaf("c", "d") { handler { } } }
        }.toCommandData()

        assertEquals(List(2) { setOf(IntegrationType.GUILD_INSTALL) }, data.map { it.integrationTypes })
    }
    //endregion

    @Test
    fun `the commands stand in the order of the tree, and each call gives data of its own`() {
        val tree = treeOf {
            plainLeaf("b")
            group("a", "d") { plainLeaf("c") }
        }
        val first = tree.toCommandData()

        assertEquals(listOf("b", "a"), first.map { it.name })
        first.zip(tree.toCommandData()).forEach { (one, other) -> assertNotSame(one, other) }
        assertEquals(emptyList(), treeOf { }.toCommandData())
    }

    // The data of a group at the top with this content.
    private fun top(block: GroupScope.() -> Unit): CommandData =
        treeOf { group("top", "d", block) }.toCommandData().single()

    private fun CommandScope.leafFor(name: String, access: Access) = leaf(name, "d") {
        access(access)
        handler { }
    }
}
