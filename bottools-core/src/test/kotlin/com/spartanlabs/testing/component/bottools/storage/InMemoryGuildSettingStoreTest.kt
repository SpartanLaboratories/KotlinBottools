package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.GuildSettingStore
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.testing.support.bottools.storage.GuildSettingStoreContract
//endregion

/**
 * Component tests - [InMemoryStorage] as [GuildSettingStore], held to the port's whole contract,
 * [GuildSettingStoreContract].
 */
class InMemoryGuildSettingStoreTest : GuildSettingStoreContract() {
    override suspend fun openStore(): GuildSettingStore = InMemoryStorage()
}
