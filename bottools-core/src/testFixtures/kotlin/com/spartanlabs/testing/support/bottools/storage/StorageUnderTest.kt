package com.spartanlabs.testing.support.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.AccountLinkStore
import com.spartanlabs.bottools.storage.GuildSettingStore
import com.spartanlabs.bottools.storage.JobStateStore
import com.spartanlabs.bottools.storage.PluginKvStore
import com.spartanlabs.bottools.storage.SubscriptionStore
import com.spartanlabs.bottools.storage.UserDataEraser
//endregion

/**
 * The six ports of one storage, for the tests that need more than one of them. They keep one set of data, whether one
 * object implements all of them or each has its own.
 *
 * @property links the store of account links.
 * @property settings the store of guild settings.
 * @property jobs the store of job states.
 * @property entries the store of plugins' entries.
 * @property subscriptions the store of subscriptions.
 * @property eraser the eraser of the data of all five.
 */
class StorageUnderTest(
    val links: AccountLinkStore,
    val settings: GuildSettingStore,
    val jobs: JobStateStore,
    val entries: PluginKvStore,
    val subscriptions: SubscriptionStore,
    val eraser: UserDataEraser,
)
