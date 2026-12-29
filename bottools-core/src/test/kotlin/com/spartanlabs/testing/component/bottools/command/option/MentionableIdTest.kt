package com.spartanlabs.testing.component.bottools.command.option

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.command.option.MentionableId
import com.spartanlabs.bottools.id.RoleId
import com.spartanlabs.bottools.id.UserId
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals
//endregion

/** Component tests - [MentionableId]: equality, hash and text of a person and of a role. */
class MentionableIdTest {

    private val person = MentionableId.User(UserId(7))
    private val role = MentionableId.Role(RoleId(7))

    @Test
    fun `two persons or two roles of one id are equal and hash alike`() {
        assertEquals(MentionableId.User(UserId(7)), person)
        assertEquals(MentionableId.User(UserId(7)).hashCode(), person.hashCode())
        assertEquals(MentionableId.Role(RoleId(7)), role)
        assertEquals(MentionableId.Role(RoleId(7)).hashCode(), role.hashCode())
    }

    @Test
    fun `a person and a role of one number are not equal, nor are two ids`() {
        assertNotEquals<MentionableId>(role, person)
        assertNotEquals(MentionableId.User(UserId(8)), person)
        assertNotEquals(MentionableId.Role(RoleId(8)), role)
    }

    @Test
    fun `each prints the id it holds`() {
        assertEquals("User(user=7)", person.toString())
        assertEquals("Role(role=7)", role.toString())
    }
}
