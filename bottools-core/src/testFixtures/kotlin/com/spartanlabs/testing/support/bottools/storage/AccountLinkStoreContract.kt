package com.spartanlabs.testing.support.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.id.AccountKind
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.UserId
import com.spartanlabs.bottools.storage.AccountLink
import com.spartanlabs.bottools.storage.AccountLinkStore
import com.spartanlabs.bottools.storage.DataSetName
import com.spartanlabs.bottools.storage.MAX_PAGE_LIMIT
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlinx.coroutines.test.runTest
import org.junit.jupiter.api.Test
//endregion

/**
 * The contract of [AccountLinkStore], as tests that every implementation passes: a link is stored, replaced, read and
 * removed; two users can link one account; an account comes back as it was given; the lists are whole, in their order
 * and copies; and a cancelled caller changes nothing.
 *
 * An implementation runs it with a subclass that overrides [openStore]. Each test opens its own store and none waits
 * for time to pass. The subclass closes what it opened.
 */
abstract class AccountLinkStoreContract {

    /**
     * Opens the store under test, empty. Each test calls it once.
     *
     * @return a store that holds nothing.
     */
    protected abstract suspend fun openStore(): AccountLinkStore

    //region link and read
    @Test
    fun `a link is read back`() = runTest {
        val store = openStore()

        assertEquals(Result.success(Unit), store.link(dota))
        assertEquals(Result.success(dota), store.read(ALICE, DOTA))
    }

    @Test
    fun `a link takes the place of the one before it`() = runTest {
        val store = openStore()
        val second = AccountLink(ALICE, DOTA, AccountKind("epic"), "alice")
        store.link(dota).getOrThrow()

        assertEquals(Result.success(Unit), store.link(second))
        assertEquals(Result.success(second), store.read(ALICE, DOTA))
        assertEquals(Result.success(listOf(second)), store.linksOf(ALICE))
    }

    @Test
    fun `reading a link that is not there is NotFound`() = runTest {
        val store = openStore()
        store.link(dota).getOrThrow()

        assertNotFound(DataSetName.AccountLinks, store.read(ALICE, LEAGUE))
        assertNotFound(DataSetName.AccountLinks, store.read(BOB, DOTA))
    }

    @Test
    fun `two users link one account`() = runTest {
        val store = openStore()
        val same = AccountLink(BOB, DOTA, dota.kind, dota.account)
        store.link(dota).getOrThrow()
        store.link(same).getOrThrow()

        assertEquals(Result.success(listOf(dota, same)), store.linksFor(setOf(ALICE, BOB), DOTA))
    }

    @Test
    fun `an account is returned as it was given`() = runTest {
        val store = openStore()

        // The pair is one character of two UTF-16 units, so this is the longest account, at twice its limit in units.
        (STORABLE_TEXTS + "\uD83D\uDE00".repeat(256)).forEach { account ->
            val link = AccountLink(ALICE, DOTA, STEAM, account)
            store.link(link).getOrThrow()

            assertEquals(Result.success(link), store.read(ALICE, DOTA))
        }
    }
    //endregion

    //region unlink
    @Test
    fun `unlink says whether there was a link`() = runTest {
        val store = openStore()
        store.link(dota).getOrThrow()

        assertEquals(Result.success(true), store.unlink(ALICE, DOTA))
        assertEquals(Result.success(false), store.unlink(ALICE, DOTA))
        assertNotFound(DataSetName.AccountLinks, store.read(ALICE, DOTA))
    }

    @Test
    fun `unlink for a user who never linked an account removes nothing`() = runTest {
        assertEquals(Result.success(false), openStore().unlink(ALICE, DOTA))
    }

    @Test
    fun `unlink leaves every other link`() = runTest {
        val store = openStore()
        val others = listOf(link(ALICE, LEAGUE), link(BOB, DOTA))
        (others + dota).forEach { store.link(it).getOrThrow() }

        assertEquals(Result.success(true), store.unlink(ALICE, DOTA))
        others.forEach { assertEquals(Result.success(it), store.read(it.user, it.game)) }
    }
    //endregion

    //region lists
    @Test
    fun `the links of a user come in the order of their games`() = runTest {
        val store = openStore()
        val games = listOf("dota2", "dota2.beta", "dota2_beta", "dota3", "league")
        games.outOfOrder().forEach { store.link(link(ALICE, GameId(it))).getOrThrow() }
        store.link(link(BOB, DOTA)).getOrThrow()

        assertEquals(games.map { link(ALICE, GameId(it)) }, store.linksOf(ALICE).getOrThrow())
    }

    @Test
    fun `a user without links has an empty list`() = runTest {
        assertEquals(Result.success(emptyList()), openStore().linksOf(ALICE))
    }

    @Test
    fun `the links for a game come in the order of their users' ids and leave out who has none`() = runTest {
        val store = openStore()
        // An id is ordered by the signed Long it is stored as, so one with the highest bit set comes first.
        val users = listOf(Long.MIN_VALUE, -1, 1, 9, 10, Long.MAX_VALUE).map { UserId(it) }
        val without = UserId(5)
        users.outOfOrder().forEach { store.link(link(it, DOTA)).getOrThrow() }
        store.link(link(without, LEAGUE)).getOrThrow()
        store.link(link(UserId(7), DOTA)).getOrThrow()

        val links = store.linksFor((users + without).outOfOrder().toSet(), DOTA).getOrThrow()

        assertEquals(users.map { link(it, DOTA) }, links)
    }

    @Test
    fun `the links for no user are an empty list`() = runTest {
        val store = openStore()
        store.link(dota).getOrThrow()

        assertEquals(Result.success(emptyList()), store.linksFor(emptySet(), DOTA))
    }

    @Test
    fun `a list returned before a write does not change with it`() = runTest {
        val store = openStore()
        store.link(dota).getOrThrow()
        val ofUser = store.linksOf(ALICE).getOrThrow()
        val forGame = store.linksFor(setOf(ALICE), DOTA).getOrThrow()

        store.link(link(ALICE, LEAGUE)).getOrThrow()
        assertEquals(Result.success(true), store.unlink(ALICE, DOTA))

        assertEquals(listOf(dota), ofUser)
        assertEquals(listOf(dota), forGame)
    }

    @Test
    fun `the links for more users than a page holds come whole`() = runTest {
        val store = openStore()
        val users = List(MAX_PAGE_LIMIT + 1) { UserId(it + 1L) }
        users.forEach { store.link(link(it, DOTA)).getOrThrow() }

        assertEquals(users.map { link(it, DOTA) }, store.linksFor(users.toSet(), DOTA).getOrThrow())
    }
    //endregion

    //region cancellation
    @Test
    fun `a cancelled caller reads nothing and changes nothing`() = runTest {
        val store = openStore()
        store.link(dota).getOrThrow()

        assertCancelled { store.link(link(ALICE, LEAGUE)) }
        assertCancelled { store.unlink(ALICE, DOTA) }
        assertCancelled { store.read(ALICE, DOTA) }
        assertCancelled { store.linksOf(ALICE) }
        assertCancelled { store.linksFor(setOf(ALICE), DOTA) }

        assertEquals(Result.success(listOf(dota)), store.linksOf(ALICE))
    }
    //endregion

    private companion object {
        val ALICE = UserId(1)
        val BOB = UserId(2)
        val DOTA = GameId("dota2")
        val LEAGUE = GameId("league")
        val STEAM = AccountKind("steam")

        val dota = AccountLink(ALICE, DOTA, STEAM, "76561197960265728")

        fun link(user: UserId, game: GameId): AccountLink = AccountLink(user, game, STEAM, "account of $user")
    }
}
