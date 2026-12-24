package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.PluginKvStore
import com.spartanlabs.testing.support.bottools.storage.PluginKvStoreContract
import com.spartanlabs.testing.support.bottools.storage.SuspendingStorage
//endregion

/**
 * Component tests - [SuspendingStorage] as [PluginKvStore]: the port's whole contract, [PluginKvStoreContract], holds
 * for a store that runs each call on another dispatcher.
 */
class SuspendingPluginKvStoreTest : PluginKvStoreContract() {
    override suspend fun openStore(): PluginKvStore = SuspendingStorage()
}
