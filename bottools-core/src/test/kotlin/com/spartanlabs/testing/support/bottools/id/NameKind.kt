package com.spartanlabs.testing.support.bottools.id

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi
import com.spartanlabs.bottools.id.AccountKind
import com.spartanlabs.bottools.id.GameId
import com.spartanlabs.bottools.id.JobId
import com.spartanlabs.bottools.id.PluginId
import com.spartanlabs.bottools.id.SettingKey
import com.spartanlabs.bottools.id.SubscriptionKind
import com.spartanlabs.bottools.logging.EventName
//endregion

/**
 * One of the seven names, as the tests of every set iterate them: each function builds or parses the name inside
 * itself, so no test needs a cast, and [ALL] names every name once.
 *
 * @property typeName the name's simple class name.
 * @property create builds the name from a text through its constructor.
 * @property parse reads the name from a text through its companion's `parse`.
 * @property compare builds two names through the constructor and returns their `compareTo`.
 * @property printed builds the name through the constructor and returns its `toString()`.
 * @property type the name's class.
 */
internal class NameKind(
    val typeName: String,
    val create: (String) -> Any,
    val parse: (String) -> Result<Any>,
    val compare: (String, String) -> Int,
    val printed: (String) -> String,
    val type: Class<*>,
) {

    override fun toString(): String = typeName

    companion object {

        /** The seven names, each named once. */
        @OptIn(ExperimentalBotToolsApi::class)
        val ALL: List<NameKind> = listOf(
            row(SubscriptionKind::class.java, { SubscriptionKind(it) }, { SubscriptionKind.parse(it) }),
            row(GameId::class.java, { GameId(it) }, { GameId.parse(it) }),
            row(AccountKind::class.java, { AccountKind(it) }, { AccountKind.parse(it) }),
            row(PluginId::class.java, { PluginId(it) }, { PluginId.parse(it) }),
            row(JobId::class.java, { JobId(it) }, { JobId.parse(it) }),
            row(SettingKey::class.java, { SettingKey(it) }, { SettingKey.parse(it) }),
            row(EventName::class.java, { EventName(it) }, { EventName.parse(it) }),
        )

        // Builds a row from the name's constructor and its parse; the comparison and the print go through the
        // constructor.
        private fun <T : Comparable<T>> row(
            type: Class<T>,
            create: (String) -> T,
            parse: (String) -> Result<T>,
        ): NameKind = NameKind(
            typeName = type.simpleName,
            create = create,
            parse = parse,
            compare = { first, second -> create(first).compareTo(create(second)) },
            printed = { create(it).toString() },
            type = type,
        )
    }
}
