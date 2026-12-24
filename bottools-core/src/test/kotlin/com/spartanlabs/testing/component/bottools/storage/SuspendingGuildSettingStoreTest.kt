package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.GuildSettingStore
import com.spartanlabs.testing.support.bottools.storage.GuildSettingStoreContract
import com.spartanlabs.testing.support.bottools.storage.SuspendingStorage
//endregion

/**
 * Component tests - [SuspendingStorage] as [GuildSettingStore]: the port's whole contract, [GuildSettingStoreContract],
 * holds for a store that runs each call on another dispatcher.
 */
class SuspendingGuildSettingStoreTest : GuildSettingStoreContract() {
    override suspend fun openStore(): GuildSettingStore = SuspendingStorage()
}
